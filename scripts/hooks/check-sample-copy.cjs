// Checks on-screen sample copy added by a commit (.agents/rules/config-local.md):
//
// 1. Deterministic: rejects copyright markings anywhere, and URLs, e-mail
//    addresses, phone numbers, and denylisted names (copy-denylist.txt) in
//    sample copy.
// 2. Review: sends every newly added copy string to Claude (`claude -p`) and
//    rejects the commit if any string reproduces, paraphrases, or depends on
//    an existing work or names a real person or brand. Strings approved once
//    are remembered in .git/sample-copy-reviewed.json.
//
// Sample copy = string literals added to src/**/*.schema.ts, src/**/*.tsx,
// and config/local/composition-text.example.json. config/local/*.local.json
// is never committed and never checked.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync, spawnSync } = require("node:child_process");
const { addedLines } = require("./lib/staged.cjs");

const HOOK_DIR = __dirname;
const COPY_FILE = /^(src\/.*\.(schema\.ts|tsx)|config\/local\/composition-text\.example\.json)$/;
// Files that define these checks or test them may contain the patterns.
const EXEMPT = /^(scripts\/hooks\/|tests\/hooks)/;
// The rule docs quote the markings they forbid.
const MARKINGS_EXEMPT = /^\.agents\/rules\//;

const MARKINGS = [
  [/\u00a9|\u2122|\u00ae/, "copyright or trademark sign"],
  [/\ball rights reserved\b/i, '"All rights reserved"'],
  [/\bcopyright\s*(\(c\)|\d{4})|\(c\)\s*\d{4}/i, "copyright notice"],
];
const COPY_PATTERNS = [
  [/\bhttps?:\/\/|\bwww\.[a-z0-9-]+\.[a-z]/i, "URL"],
  [/[\w.+-]+@[\w-]+\.[\w.-]+/, "e-mail address"],
  [/(\+\d{1,3}[ -]?)?\(?\d{2,4}\)?[ -]\d{2,4}[ -]\d{3,4}\b/, "phone number"],
  [/\blyrics?\b|\bfeat\.\s/i, "song reference"],
];

function readList(name) {
  const file = path.join(HOOK_DIR, name);
  if (!fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, "utf8")
    .split("\n")
    .map((l) => l.replace(/#.*/, "").trim())
    .filter(Boolean);
}

/** String literals in a line that look like on-screen text (not ids, colors, paths, CSS). */
function copyStrings(text) {
  const out = [];
  // Debug labels and error messages never appear on screen.
  if (/\b(delayRender|continueRender|console\.\w+)\(|\bnew Error\(|\bthrow\b/.test(text)) return out;
  const re = /"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|`((?:[^`\\$]|\\.)*)`/g;
  for (const m of text.matchAll(re)) {
    const value = (m[1] ?? m[2] ?? m[3] ?? "").replace(/\\(.)/g, "$1").trim();
    if (!/\p{L}/u.test(value)) continue;
    // Colors, CSS/SVG functions ("matrix(...)", "translate(...)"), paths, MIME types.
    if (/^(#|[a-z-]+\(|\.{0,2}\/|@|[a-z-]+\/)/i.test(value)) continue;
    // Multi-word text or any non-ASCII text is copy; single ASCII tokens are identifiers.
    if (!/\s/.test(value) && !/[^\x00-\x7f]/.test(value)) continue;
    // CSS values such as "0 0 12px rgba(...)" or "bold 32px Oswald".
    if (/^[\d\s.,%a-z()-]*\d(px|em|rem|%|deg|ms|s)\b/i.test(value)) continue;
    out.push(value);
  }
  return out;
}

function deterministicProblems(lines) {
  const denylist = readList("copy-denylist.txt").map((term) => ({
    term,
    re: new RegExp(`(^|[^\\p{L}])${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^\\p{L}])`, "iu"),
  }));
  const allowlist = new Set(readList("copy-allowlist.txt"));
  const problems = [];
  const candidates = [];
  for (const { file, line, text } of lines) {
    if (EXEMPT.test(file)) continue;
    if (!MARKINGS_EXEMPT.test(file))
      for (const [re, what] of MARKINGS)
      if (re.test(text)) problems.push(`${file}:${line}: ${what} (committed files carry no copyright markings)`);
    if (!COPY_FILE.test(file)) continue;
    for (const value of copyStrings(text)) {
      if (allowlist.has(value)) continue;
      for (const [re, what] of COPY_PATTERNS)
        if (re.test(value)) problems.push(`${file}:${line}: ${what} in sample copy: "${value}"`);
      for (const { term, re } of denylist)
        if (re.test(value)) problems.push(`${file}:${line}: "${term}" (denylisted name) in sample copy: "${value}"`);
      candidates.push({ file, line, value });
    }
  }
  return { problems, candidates };
}

const PROMPT = `You review on-screen sample text for a video template library before it is committed to a repository.
Sample text must be generic placeholder copy written for the library. Reject a string if it:
- names a real person, company, brand, product, business, team, or event;
- quotes, closely paraphrases, translates, or recognizably alludes to an existing work: song lyrics, film/TV/game/anime/book titles, character names, catchphrases, slogans, famous quotes or dialogue;
- would only make sense as a reference to an existing work.
Generic words, invented names, generic place names (cities, regions), and UI labels are fine. Judge each string on its own; Japanese strings are judged the same way.
Answer with JSON only, no prose: {"rejected":[{"text":"<the string>","reason":"<short reason>"}]}. Use an empty array if every string is acceptable.

Strings (JSON array):
`;

function reviewWithClaude(values) {
  // Run outside any surrounding Claude Code session.
  const env = { ...process.env };
  delete env.CLAUDECODE;
  const result = spawnSync("claude", ["-p", "--output-format", "text"], {
    input: PROMPT + JSON.stringify(values, null, 1),
    encoding: "utf8",
    timeout: 180000,
    env,
  });
  if (result.error || result.status !== 0)
    throw new Error(`claude -p failed: ${result.error?.message || result.stderr.trim().split("\n").pop()}`);
  const json = result.stdout.slice(result.stdout.indexOf("{"), result.stdout.lastIndexOf("}") + 1);
  const parsed = JSON.parse(json);
  if (!Array.isArray(parsed.rejected)) throw new Error("claude -p returned no verdict");
  return parsed.rejected;
}

function cacheFile() {
  const gitDir = execFileSync("git", ["rev-parse", "--git-dir"], { encoding: "utf8" }).trim();
  return path.join(gitDir, "sample-copy-reviewed.json");
}
const hash = (value) => crypto.createHash("sha256").update(value).digest("hex").slice(0, 16);

function checkSampleCopy(lines = addedLines(), review = reviewWithClaude) {
  const { problems, candidates } = deterministicProblems(lines);
  if (problems.length) return problems;
  const cachePath = cacheFile();
  const cache = fs.existsSync(cachePath) ? JSON.parse(fs.readFileSync(cachePath, "utf8")) : {};
  const pending = [...new Set(candidates.map((c) => c.value))].filter((v) => !cache[hash(v)]);
  if (!pending.length) return [];
  let rejected;
  try {
    rejected = review(pending);
  } catch (error) {
    return [`Sample copy review could not run (${error.message}). ${pending.length} new strings need review; fix the review (e.g. "claude auth login") and commit again.`];
  }
  const rejectedTexts = new Set(rejected.map((r) => r.text));
  for (const value of pending) if (!rejectedTexts.has(value)) cache[hash(value)] = true;
  fs.writeFileSync(cachePath, JSON.stringify(cache));
  return rejected.map((r) => {
    const where = candidates.find((c) => c.value === r.text);
    return `${where ? `${where.file}:${where.line}: ` : ""}"${r.text}": ${r.reason}`;
  });
}

module.exports = { checkSampleCopy, copyStrings, deterministicProblems, reviewWithClaude };

if (require.main === module) {
  const problems = checkSampleCopy();
  if (problems.length) {
    console.error(
      "✗ Sample copy check failed (see .agents/rules/config-local.md):\n  " +
        problems.join("\n  ") +
        "\n  Replace the text with generic sample copy; real copy belongs in config/local/composition-text.local.json.",
    );
    process.exit(1);
  }
}

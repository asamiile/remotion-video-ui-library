// The commit checks and the Claude Code guard (.agents/rules/hooks.md).
// Token fixtures are assembled at runtime so this file never contains one.
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { findSecrets } = require("../scripts/hooks/check-secrets.cjs");
const { findJapanese, commentPart } = require("../scripts/hooks/check-language.cjs");
const { copyStrings, deterministicProblems, checkSampleCopy } = require("../scripts/hooks/check-sample-copy.cjs");
const { decide } = require("../scripts/hooks/claude-guard.cjs");

const root = path.join(__dirname, "..");
const line = (file, text) => ({ file, line: 1, text });
const rep = (s, n) => s.repeat(n);

test("secret check blocks secret files and token-shaped strings", () => {
  const files = [".env", ".env.production", "config/local/composition-text.local.json", "rclone.conf", "a/key.pem", ".loop/config.local.json"];
  assert.equal(findSecrets(files, []).length, files.length);
  assert.deepEqual(findSecrets([".env.example", "config/local/composition-text.example.json"], []), []);
  const tokens = [
    "pk." + "eyJ" + rep("a", 30) + "." + rep("b", 20),
    "AI" + "za" + rep("c", 35),
    "GOC" + "SPX-" + rep("d", 20),
    "-----BEGIN " + "PRIVATE KEY-----",
    "gh" + "p_" + rep("e", 36),
    "sk-" + "ant-" + rep("f", 30),
    "sk_" + "live_" + rep("g", 20),
    '"client' + '_secret": "' + rep("h", 20) + '"',
  ];
  for (const t of tokens) assert.equal(findSecrets([], [line("src/a.ts", `const x = ${t};`)]).length, 1, t);
  assert.deepEqual(findSecrets([], [line("README.md", "Set REMOTION_MAPBOX_TOKEN in .env (a pk. token)")]), []);
});

test("language check allows Japanese only in sample copy", () => {
  const jp = "\u30b5\u30f3\u30d7\u30eb"; // katakana "sample"
  assert.deepEqual(findJapanese([line("src/Text/A/a.schema.ts", `  text: "${jp}",`)]), []);
  assert.deepEqual(findJapanese([line("config/local/composition-text.example.json", `"text": "${jp}"`)]), []);
  assert.equal(findJapanese([line("src/Text/A/ATemplate.tsx", `const a = 1; // ${jp}`)]).length, 1);
  assert.equal(findJapanese([line("src/Text/A/ATemplate.tsx", `{/* ${jp} */}`)]).length, 1);
  assert.equal(findJapanese([line(".agents/rules/x.md", jp)]).length, 1);
  assert.equal(findJapanese([line("scripts/x.cjs", `// ${jp}`)]).length, 1);
  assert.equal(commentPart('const url = "http://x"; // note'), "// note");
});

test("sample copy extraction keeps on-screen text and skips code values", () => {
  assert.deepEqual(copyStrings('text: "Signal Lost Now", color: "#ff0000"'), ["Signal Lost Now"]);
  assert.deepEqual(copyStrings('transform="matrix(0 1 1 0 0 0)" style="0 0 12px rgba(0,0,0,.5)"'), []);
  assert.deepEqual(copyStrings('delayRender("Loading map tiles...")'), []);
  assert.deepEqual(copyStrings("fontFamily: 'Oswald', mode: 'sweep'"), []);
  assert.deepEqual(copyStrings('text: "\u7dcf\u653b\u6483"'), ["\u7dcf\u653b\u6483"]);
});

test("sample copy deterministic checks", () => {
  const copy = (value) => [line("src/Text/A/a.schema.ts", `  text: "${value}",`)];
  for (const bad of ["Visit https://example.com now", "Mail me at a@b.co today", "Call +1 555 123 4567 now", "New Disney Night", "Pokemon Battle Time"])
    assert.ok(deterministicProblems(copy(bad)).problems.length > 0, bad);
  assert.equal(deterministicProblems([line("src/a.ts", "// " + "©" + " 2026")]).problems.length, 1);
  assert.equal(deterministicProblems([line("README.md", "All rights " + "reserved.")]).problems.length, 1);
  assert.equal(deterministicProblems([line("src/a.ts", "// Copyright 2026 Someone")]).problems.length, 1);
  assert.deepEqual(deterministicProblems([line("README.md", "Avoid copyright-infringing copy.")]).problems, []);
  assert.deepEqual(deterministicProblems(copy("Signal Lost Now")).problems, []);
});

test("sample copy review rejects what the reviewer rejects and fails closed", () => {
  const lines = [line("src/Text/A/a.schema.ts", `  text: "Unreviewed Test String ${Date.now()}",`)];
  const rejected = checkSampleCopy(lines, (values) => values.map((text) => ({ text, reason: "test" })));
  assert.equal(rejected.length, 1);
  const failed = checkSampleCopy(lines, () => {
    throw new Error("offline");
  });
  assert.match(failed[0], /could not run/);
});

test("Claude guard decisions", () => {
  const bash = (command) => decide({ tool_name: "Bash", tool_input: { command } }, root)?.[0] ?? "none";
  const file = (tool, rel) => decide({ tool_name: tool, tool_input: { file_path: path.join(root, rel) } }, root)?.[0] ?? "none";
  assert.equal(bash("git commit -m x --no-verify"), "deny");
  assert.equal(bash("git commit -nm x"), "deny");
  assert.equal(bash("git config core.hooksPath /dev/null"), "deny");
  assert.equal(bash("cat .env"), "deny");
  assert.equal(bash("cat .env.example"), "none");
  assert.equal(bash("rclone config show"), "deny");
  assert.equal(bash("./render.sh check"), "none");
  assert.equal(bash("./render.sh migrate-layout"), "none");
  assert.equal(bash("./render.sh migrate-layout --apply"), "ask");
  assert.equal(bash("./render.sh NeonText-Blue"), "ask");
  assert.equal(bash("rclone move a b"), "ask");
  assert.equal(bash("rclone lsf remote:x"), "none");
  assert.equal(bash("echo x > config/local/composition-text.local.json"), "ask");
  assert.equal(bash("node scripts/catalog/build.cjs --out x"), "none");
  assert.equal(bash("git push -f origin HEAD:catalog"), "ask");
  assert.equal(file("Read", ".env"), "deny");
  assert.equal(file("Read", "config/local/composition-text.local.json"), "none");
  assert.equal(file("Edit", "config/local/composition-text.local.json"), "ask");
  assert.equal(file("Write", "tests/new.test.cjs"), "none"); // new test files are additions
  assert.equal(file("Edit", "scripts/hooks/copy-allowlist.txt"), "ask");
  assert.equal(file("Edit", "src/root-text.tsx"), "none");
  const test = path.join(root, "tests/hooks.test.cjs");
  const edit = (old_string, new_string) => decide({ tool_name: "Edit", tool_input: { file_path: test, old_string, new_string } }, root)?.[0] ?? "none";
  assert.equal(edit("a\n", "a\nb\n"), "none");
  assert.equal(edit("assert.equal(x, 1);", "assert.equal(x, 2);"), "ask");
  assert.equal(edit("assert.ok(x);", ""), "ask");
  assert.equal(decide({ tool_name: "MultiEdit", tool_input: { file_path: test, edits: [{ old_string: "a", new_string: "ab" }, { old_string: "c", new_string: "" }] } }, root)[0], "ask");
  assert.equal(file("Write", "tests/hooks.test.cjs"), "ask");
  assert.equal(file("Edit", "scripts/hooks/claude-guard.cjs"), "ask");
});

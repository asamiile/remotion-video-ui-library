// Claude Code Stop hook (wired in .claude/settings.json; see
// .agents/rules/hooks.md). When source, scripts, or tests changed since the
// last passing run, runs the fast checks and keeps Claude working until they
// pass: tsc, check:layout, and the repository tests. Rendering and
// `./render.sh check` (needs a bundle) are not part of it.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync, spawnSync } = require("node:child_process");

const WATCHED = ["src", "scripts", "tests", "render.sh", "package.json", "tsconfig.json"];

const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");
if (input.stop_hook_active) process.exit(0);
const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
const git = (args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });

// Fingerprint of the working tree for the watched paths (tracked diff + untracked files).
const diff = git(["diff", "HEAD", "--", ...WATCHED]);
const untracked = git(["ls-files", "--others", "--exclude-standard", "--", ...WATCHED]).split("\n").filter(Boolean);
if (!diff && !untracked.length) process.exit(0);
const hash = crypto.createHash("sha256").update(diff);
for (const file of untracked) {
  hash.update(file);
  try { hash.update(fs.readFileSync(path.join(root, file))); } catch { /* removed meanwhile */ }
}
const fingerprint = hash.digest("hex");
const stamp = path.join(root, git(["rev-parse", "--git-dir"]).trim(), "claude-stop-check");
if (fs.existsSync(stamp) && fs.readFileSync(stamp, "utf8") === fingerprint) process.exit(0);

const checks = [
  ["tsc", "npx", ["tsc", "--noEmit", "-p", "."]],
  ["check:layout", "node", ["scripts/check-composition-layout.cjs"]],
  ...(fs.existsSync(path.join(root, "tests")) ? [["tests", "node", ["--test", "tests/"]]] : []),
];
const failures = [];
for (const [name, cmd, args] of checks) {
  const r = spawnSync(cmd, args, { cwd: root, encoding: "utf8", timeout: 240000 });
  if (r.status !== 0) {
    const output = `${r.stdout || ""}${r.stderr || ""}`.trim().split("\n");
    failures.push(`${name} failed:\n${output.slice(-30).join("\n")}`);
  }
}
if (failures.length) {
  process.stdout.write(JSON.stringify({
    decision: "block",
    reason: `Repository checks fail on the current changes. Fix them (do not loosen checks or tests):\n\n${failures.join("\n\n")}`,
  }));
} else {
  fs.writeFileSync(stamp, fingerprint);
}

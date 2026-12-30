// Studio folder tree (check:layout) and relative links in the docs agents read.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const root = path.join(__dirname, "..");

test("Studio folders: at most 3 levels, alphabetical siblings", () => {
  execFileSync("node", ["scripts/check-composition-layout.cjs"], { cwd: root, stdio: "pipe" });
});

test("relative links in AGENTS.md, README.md, .agents/rules, .agents/design, and .loop resolve", () => {
  const docs = execFileSync("git", ["ls-files", "AGENTS.md", "README.md", ".agents/rules", ".agents/design", ".loop"], {
    cwd: root,
    encoding: "utf8",
  })
    .split("\n")
    .filter((f) => f.endsWith(".md"));
  // Include docs not yet committed so new files are checked too.
  for (const dir of [".agents/rules", ".agents/design"])
    for (const f of fs.readdirSync(path.join(root, dir)))
      if (f.endsWith(".md") && !docs.includes(`${dir}/${f}`)) docs.push(`${dir}/${f}`);
  const broken = [];
  for (const doc of docs) {
    if (!fs.existsSync(path.join(root, doc))) continue;
    const text = fs.readFileSync(path.join(root, doc), "utf8").replace(/```[\s\S]*?```/g, "");
    for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^[a-z]+:|^#/.test(target)) continue;
      const file = target.split("#")[0];
      if (!fs.existsSync(path.join(root, path.dirname(doc), file))) broken.push(`${doc}: ${target}`);
    }
  }
  assert.deepEqual(broken, []);
});

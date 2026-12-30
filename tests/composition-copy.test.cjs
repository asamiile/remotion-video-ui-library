// .agents/rules/config-local.md: the example copy file and the generated
// merged pattern files stay consistent with their sources.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const { execFileSync } = require("node:child_process");

const root = path.join(__dirname, "..");

function compositionTextLocalKeys() {
  const file = path.join(root, "src/composition/composition-text-local.ts");
  const source = ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
  let keys = null;
  source.forEachChild((node) => {
    if (ts.isTypeAliasDeclaration(node) && node.name.text === "CompositionTextLocal" && ts.isTypeLiteralNode(node.type))
      keys = node.type.members.map((m) => m.name.getText(source));
  });
  assert(keys, "CompositionTextLocal type literal not found");
  return keys;
}

test("every top-level key of composition-text.example.json is typed in CompositionTextLocal", () => {
  const example = JSON.parse(fs.readFileSync(path.join(root, "config/local/composition-text.example.json"), "utf8"));
  const typed = new Set(compositionTextLocalKeys());
  assert.deepEqual(Object.keys(example).filter((k) => !typed.has(k)), []);
});

test("generated composition-merged-*.ts files are up to date", () => {
  const dir = path.join(root, "src/composition");
  const generated = fs.readdirSync(dir).filter((f) => /^composition-merged-.+\.ts$/.test(f));
  assert(generated.length >= 4);
  const before = new Map(generated.map((f) => [f, fs.readFileSync(path.join(dir, f), "utf8")]));
  execFileSync("node", ["scripts/generate-composition-merged.cjs"], { cwd: root, stdio: "ignore" });
  const stale = [];
  for (const [f, content] of before) {
    const after = fs.readFileSync(path.join(dir, f), "utf8");
    if (after !== content) {
      stale.push(f);
      fs.writeFileSync(path.join(dir, f), content); // leave the working tree as it was
    }
  }
  assert.deepEqual(stale, [], "Run `npm run generate:merged-composition` and commit the result");
});

// .agents/rules/composition-schema-unification.md: file names and exports of
// every src/**/*.schema.ts. Existing exceptions are listed in
// schema-exceptions.json; that list may only shrink.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const { execFileSync } = require("node:child_process");
const exceptions = require("./schema-exceptions.json");

const tracked = execFileSync("git", ["ls-files", "src"], { encoding: "utf8" }).split("\n").filter(Boolean);
const schemaFiles = tracked.filter((f) => f.endsWith(".schema.ts"));

function exportedNames(file) {
  const source = ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
  const names = [];
  source.forEachChild((node) => {
    if (ts.isVariableStatement(node) && node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword))
      for (const d of node.declarationList.declarations) names.push(d.name.getText(source));
  });
  return names;
}

test("no -schema.ts or -config.ts files", () => {
  assert.deepEqual(tracked.filter((f) => /-(schema|config)\.ts$/.test(f)), []);
});

test("schema files use kebab-case names", () => {
  assert.deepEqual(schemaFiles.filter((f) => !/\/[a-z0-9]+(-[a-z0-9]+)*\.schema\.ts$/.test(f)), []);
});

for (const [suffix, listed] of [
  ["Patterns", exceptions.withoutPatterns],
  ["DurationFrames", exceptions.withoutDurationFrames],
]) {
  test(`every schema file exports *${suffix} (except the listed legacy files)`, () => {
    const missing = schemaFiles.filter((f) => !exportedNames(f).some((n) => n.endsWith(suffix)));
    assert.deepEqual(
      missing.filter((f) => !listed.includes(f)),
      [],
      `New schema files must export *${suffix}`,
    );
    assert.deepEqual(
      listed.filter((f) => !missing.includes(f)),
      [],
      "These files are fixed or gone: remove them from tests/schema-exceptions.json",
    );
  });
}

// Composition selection shared by render-all.cjs and catalog/build.cjs:
// comma-separated patterns, "folder:<Studio path>" or an ID glob ("*"),
// "!" to exclude. Matched on the base ID (without the -5s suffix).
const assert = require("node:assert/strict");
const { paddedSuffix } = require("../../src/composition/duration-variant-config.json");

function parseSelect(spec) {
  const toTest = (pattern) => {
    if (pattern.startsWith("folder:")) {
      const prefix = pattern.slice("folder:".length);
      return (id, folder) => folder === prefix || folder.startsWith(prefix + "/");
    }
    const re = new RegExp(
      "^" + pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$",
    );
    return (id) => re.test(id);
  };
  const parts = spec.split(",").map((s) => s.trim()).filter(Boolean);
  const include = parts.filter((p) => !p.startsWith("!")).map(toTest);
  const exclude = parts.filter((p) => p.startsWith("!")).map((p) => toTest(p.slice(1)));
  assert(include.length, `--select needs at least one pattern: ${spec}`);
  return (id, folder) => {
    const base = id.endsWith(paddedSuffix) ? id.slice(0, -paddedSuffix.length) : id;
    return include.some((t) => t(base, folder)) && !exclude.some((t) => t(base, folder));
  };
}

module.exports = { parseSelect };

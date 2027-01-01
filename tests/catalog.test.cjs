// Catalog pages (scripts/catalog/pages.cjs) and composition selection
// (scripts/lib/select.cjs).
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { writePages } = require("../scripts/catalog/pages.cjs");
const { parseSelect } = require("../scripts/lib/select.cjs");

const item = (folder, extra = {}) => ({ folder, width: 1920, height: 1080, seconds: 4, fingerprint: "abc", bytes: 1, ...extra });

test("catalog pages group by the first two Studio folders and list every composition", () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "catalog-test-"));
  const items = {
    "NeonText-Blue": item("Text/Glow/NeonText"),
    "NeonText-Red": item("Text/Glow/NeonText"),
    "Tall-One": item("Text/Glow/Tall", { width: 1080, height: 1920 }),
    "Burst": item("Effect/Stylize/Burst", { fingerprint: null }),
    "Intro": item("Intro"),
  };
  assert.equal(writePages(out, items), 3);
  assert.deepEqual(fs.readdirSync(path.join(out, "pages")).sort(), ["Effect-Stylize.md", "Intro.md", "Text-Glow.md"]);
  const glow = fs.readFileSync(path.join(out, "pages/Text-Glow.md"), "utf8");
  for (const id of ["NeonText-Blue", "NeonText-Red", "Tall-One"]) assert.match(glow, new RegExp(`previews/${id}\\.webp`));
  assert.match(glow, /\(#textglowneontext\)/);
  assert.match(glow, /Tall-One\.webp" width="113"/);
  assert.match(fs.readFileSync(path.join(out, "pages/Effect-Stylize.md"), "utf8"), /preview pending/);
  const readme = fs.readFileSync(path.join(out, "README.md"), "utf8");
  assert.match(readme, /5 compositions \(1 previews pending\)/);
  assert.match(readme, /\| \[Text\/Glow\]\(pages\/Text-Glow\.md\) \| 3 \|/);
  fs.rmSync(out, { recursive: true });
});

test("selection matches folders and ID globs on the base ID", () => {
  const select = parseSelect("folder:Loading,NeonText-*,!LoadingIcon-*");
  assert.equal(select("Dots-A", "Loading/Dots"), true);
  assert.equal(select("LoadingIcon-X", "Loading/Icon"), false);
  assert.equal(select("NeonText-Blue-5s", "Text/Glow/NeonText"), true);
  assert.equal(select("GlitchText-A", "Text/Glitch/GlitchText"), false);
  assert.equal(select("LoadingX", "LoadingX"), false);
});

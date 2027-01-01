// Markdown pages of the catalog branch: README.md (index) and one page per
// Studio group (the first two folder levels, e.g. "Text/Glow"), listing every
// composition with its animated preview. Used by build.cjs.
const fs = require("node:fs");
const path = require("node:path");

const COLUMNS = 4;
const THUMB = 200;

const pageKey = (folder) => folder.split("/").slice(0, 2).join("/");
const pageFile = (key) => `pages/${key.replace(/\//g, "-")}.md`;
const byName = (a, b) => a.localeCompare(b, "en", { sensitivity: "base" });

function cell(id, item) {
  if (!item.fingerprint) return `<td align="center"><sub>${id}</sub><br><sub><i>preview pending</i></sub></td>`;
  const width = Math.round((THUMB * item.width) / Math.max(item.width, item.height));
  const meta = `${item.width}×${item.height} · ${item.seconds}s`;
  return (
    `<td align="center" valign="top"><img src="../previews/${id}.webp" width="${width}" alt="${id}" loading="lazy">` +
    `<br><sub><code>${id}</code></sub><br><sub>${meta}</sub></td>`
  );
}

function grid(entries) {
  const rows = [];
  for (let i = 0; i < entries.length; i += COLUMNS)
    rows.push(`<tr>${entries.slice(i, i + COLUMNS).map(([id, item]) => cell(id, item)).join("")}</tr>`);
  return `<table>\n${rows.join("\n")}\n</table>`;
}

function writePages(outDir, items) {
  const pages = new Map();
  for (const [id, item] of Object.entries(items)) {
    const key = pageKey(item.folder);
    if (!pages.has(key)) pages.set(key, new Map());
    const sections = pages.get(key);
    if (!sections.has(item.folder)) sections.set(item.folder, []);
    sections.get(item.folder).push([id, item]);
  }

  const pagesDir = path.join(outDir, "pages");
  fs.rmSync(pagesDir, { recursive: true, force: true });
  fs.mkdirSync(pagesDir, { recursive: true });

  const index = [];
  for (const key of [...pages.keys()].sort(byName)) {
    const sections = pages.get(key);
    let count = 0;
    const body = [];
    for (const folder of [...sections.keys()].sort(byName)) {
      const entries = sections.get(folder).sort(([a], [b]) => byName(a, b));
      count += entries.length;
      body.push(`## ${folder}\n\n${entries.length} compositions\n\n${grid(entries)}\n`);
    }
    const toc = [...sections.keys()]
      .sort(byName)
      .map((f) => `- [${f}](#${f.toLowerCase().replace(/[^a-z0-9 -]/g, "").replace(/ /g, "-")}) (${sections.get(f).length})`)
      .join("\n");
    fs.writeFileSync(
      path.join(outDir, pageFile(key)),
      `# ${key}\n\n[← Catalog](../README.md) · ${count} compositions\n\n${toc}\n\n${body.join("\n")}`,
    );
    index.push(`| [${key}](${pageFile(key)}) | ${count} |`);
  }

  const total = Object.keys(items).length;
  const pending = Object.values(items).filter((x) => !x.fingerprint).length;
  fs.writeFileSync(
    path.join(outDir, "README.md"),
    [
      "# Composition catalog",
      "",
      `Every composition of [remotion-video-ui-library](../../tree/dev) with a short preview, grouped by Remotion Studio folder. ${total} compositions${pending ? ` (${pending} previews pending)` : ""}.`,
      "",
      "Previews are watermarked, 320 px, 15 fps, and at most 4 seconds long, and show sample copy only. They are generated automatically from the `dev` branch by `.github/workflows/catalog.yml`; this branch is rewritten on every update.",
      "",
      "| Group | Compositions |",
      "|---|---|",
      ...index,
      "",
    ].join("\n"),
  );
  return pages.size;
}

module.exports = { writePages };

// Builds the public composition catalog: a watermarked, low-resolution
// animated WebP preview of every composition (except -5s variants) plus
// Markdown pages grouped by Studio folder. The output directory is the
// working tree of the `catalog` branch (.github/workflows/catalog.yml).
//
//   node scripts/catalog/build.cjs --out <dir> [--select <spec>] [--force]
//        [--max-minutes <n>] [--plan]
//
// Previews are re-rendered only when a composition's fingerprint changes:
// its props, size, duration, and the files of its source folder (the folder
// under src/ named like its Studio leaf folder). Changes to shared code
// (src/helpers, src/composition) need --force or a selection.
//
// Exit codes: 0 = all previews rendered, 1 = some previews failed (the
// catalog is still written), 2 = the build failed before writing it.
//
// Previews use sample copy only (the personal copy file is ignored), show a
// burned-in PREVIEW watermark, and are 320 px, 15 fps, at most 4 seconds.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { renderer, paddedSuffix, openBrowser, loadCompositions, contentFrame, needsOwnBrowser } = require("../lib/runtime-compositions.cjs");
const { parseSelect } = require("../lib/select.cjs");
const { root } = require("../lib/output-dir.cjs");
const { writePages } = require("./pages.cjs");

// Bump when the preview format changes so every preview is rebuilt.
const PREVIEW_VERSION = 1;
const MAX_SIDE = 320;
const PREVIEW_FPS = 15;
const MAX_SECONDS = 4;
const WEBP_QUALITY = "50";
// Compositions that are not works of their own (test and placeholder material).
const EXCLUDED = new Set(["PlaceholderImage"]);

const ENV = {
  REMOTION_CATALOG_PREVIEW: "1",
  REMOTION_CANVAS_BACKGROUND: "1",
  REMOTION_COMPOSITION_TEXT_EXAMPLE_ONLY: "1",
};

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const outDir = path.resolve(option("--out") || path.join(root, "out/.catalog"));
const select = option("--select") ? parseSelect(option("--select")) : null;
const force = flag("--force");
const planOnly = flag("--plan");
const maxMinutes = Number(option("--max-minutes") || 0);
const started = Date.now();

const log = (msg) => console.log(`[catalog] ${msg}`);

// ---- fingerprints -------------------------------------------------------

const sourceDirCache = new Map();
function listSourceDirs(name) {
  const found = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const full = path.join(dir, entry.name);
      if (entry.name === name) found.push(full);
      walk(full);
    }
  };
  walk(path.join(root, "src"));
  return found;
}
function sourceHash(folder) {
  const leaf = folder.split("/").pop();
  if (!sourceDirCache.has(leaf)) {
    const hash = crypto.createHash("sha256");
    for (const dir of listSourceDirs(leaf)) {
      const files = [];
      const walk = (d) => {
        for (const e of fs.readdirSync(d, { withFileTypes: true })) {
          const full = path.join(d, e.name);
          if (e.isDirectory()) walk(full);
          else if (e.isFile() && !e.name.startsWith(".")) files.push(full);
        }
      };
      walk(dir);
      for (const file of files.sort()) {
        hash.update(path.relative(root, file));
        hash.update(fs.readFileSync(file));
      }
    }
    sourceDirCache.set(leaf, hash.digest("hex"));
  }
  return sourceDirCache.get(leaf);
}
function fingerprint(c, folder) {
  return crypto
    .createHash("sha256")
    .update(
      JSON.stringify({
        v: PREVIEW_VERSION,
        props: c.props,
        size: [c.width, c.height, c.fps, c.durationInFrames],
        source: sourceHash(folder),
      }),
    )
    .digest("hex")
    .slice(0, 20);
}

// ---- preview window -----------------------------------------------------

function previewRange(c) {
  const maxFrames = Math.round(MAX_SECONDS * c.fps);
  if (c.durationInFrames <= Math.round((MAX_SECONDS + 1) * c.fps))
    return [0, Math.min(c.durationInFrames, maxFrames) - 1];
  const start = Math.max(0, Math.min(contentFrame(c) - Math.floor(maxFrames / 2), c.durationInFrames - maxFrames));
  return [start, start + maxFrames - 1];
}

// ---- rendering ----------------------------------------------------------

function bundle(serveUrl) {
  fs.rmSync(serveUrl, { recursive: true, force: true });
  execFileSync("npx", ["remotion", "bundle", "src/export-index.ts", "--out-dir=" + serveUrl], {
    cwd: root,
    stdio: ["ignore", "ignore", "inherit"],
    env: { ...process.env, ...ENV },
  });
}

async function renderPreview(c, browser, serveUrl, file) {
  const frames = fs.mkdtempSync(path.join(os.tmpdir(), "catalog-frames-"));
  try {
    const [start, end] = previewRange(c);
    const nth = Math.max(1, Math.round(c.fps / PREVIEW_FPS));
    const isMap = needsOwnBrowser(c);
    const renderBrowser = isMap ? await openBrowser() : browser;
    try {
      await renderer.renderFrames({
        serveUrl,
        composition: c,
        inputProps: c.props,
        outputDir: frames,
        imageFormat: "jpeg",
        jpegQuality: 85,
        scale: MAX_SIDE / Math.max(c.width, c.height),
        frameRange: start === end ? start : [start, end],
        everyNthFrame: nth,
        envVariables: ENV,
        puppeteerInstance: renderBrowser,
        concurrency: isMap ? 1 : 4,
        ...(isMap ? { timeoutInMilliseconds: 120000 } : {}),
        logLevel: "error",
        onBrowserLog: () => {},
        onStart: () => {},
        onFrameUpdate: () => {},
      });
    } finally {
      if (isMap) await renderBrowser.close({ silent: true });
    }
    const images = fs
      .readdirSync(frames)
      .filter((f) => /\.jpe?g$/.test(f))
      .sort()
      .map((f) => path.join(frames, f));
    assert(images.length > 0, `no frames rendered for ${c.id}`);
    const delay = String(Math.round((1000 * nth) / c.fps));
    const temp = file + ".partial.webp";
    execFileSync(
      "img2webp",
      ["-loop", "0", "-lossy", "-q", WEBP_QUALITY, "-m", "4", "-d", delay, ...images, "-o", temp],
      { stdio: ["ignore", "ignore", "pipe"] },
    );
    fs.renameSync(temp, file);
    return { frames: images.length, bytes: fs.statSync(file).size };
  } finally {
    fs.rmSync(frames, { recursive: true, force: true });
  }
}

// ---- main ---------------------------------------------------------------

(async () => {
  execFileSync("img2webp", ["-version"], { stdio: "ignore" });
  const previewsDir = path.join(outDir, "previews");
  fs.mkdirSync(previewsDir, { recursive: true });
  const indexFile = path.join(outDir, "index.json");
  const previous = fs.existsSync(indexFile) ? JSON.parse(fs.readFileSync(indexFile, "utf8")).items : {};

  const serveUrl = path.join(root, "out", ".catalog-bundle");
  log("bundling (sample copy, watermark)");
  bundle(serveUrl);
  const browser = await openBrowser();
  let failed = 0;
  try {
    const { comps, folderById } = await loadCompositions(serveUrl, browser);
    const all = comps.filter((c) => !c.id.endsWith(paddedSuffix) && !EXCLUDED.has(c.id));
    const items = {};
    const pending = [];
    for (const c of all) {
      const folder = folderById.get(c.id) || "Unsorted";
      const fp = fingerprint(c, folder);
      const old = previous[c.id];
      const file = path.join(previewsDir, `${c.id}.webp`);
      items[c.id] = {
        folder,
        width: c.width,
        height: c.height,
        seconds: Math.round((c.durationInFrames / c.fps) * 10) / 10,
        fingerprint: old?.fingerprint ?? null,
        bytes: old?.bytes ?? 0,
      };
      const selected = select ? select(c.id, folder) : true;
      const stale = !old || old.fingerprint !== fp || !fs.existsSync(file);
      if (selected && (force || stale)) pending.push({ c, fp, file });
    }
    log(`${all.length} compositions, ${pending.length} previews to render`);
    if (planOnly) {
      for (const { c } of pending.slice(0, 50)) log(`  ${c.id}`);
      if (pending.length > 50) log(`  ... and ${pending.length - 50} more`);
      return;
    }

    let done = 0;
    for (const { c, fp, file } of pending) {
      if (maxMinutes && Date.now() - started > maxMinutes * 60000) {
        log(`time budget of ${maxMinutes} min reached; ${pending.length - done} previews left for the next run`);
        break;
      }
      try {
        const { frames, bytes } = await renderPreview(c, browser, serveUrl, file);
        items[c.id].fingerprint = fp;
        items[c.id].bytes = bytes;
        log(`${++done}/${pending.length} ${c.id} (${frames} frames, ${Math.round(bytes / 1024)} KB)`);
      } catch (error) {
        failed++;
        done++;
        log(`FAILED ${c.id}: ${error.message.split("\n")[0]}`);
      }
    }

    // Drop previews of compositions that no longer exist.
    for (const f of fs.readdirSync(previewsDir)) {
      const id = f.replace(/\.webp$/, "");
      if (!items[id]) fs.rmSync(path.join(previewsDir, f));
    }
    fs.writeFileSync(
      indexFile,
      JSON.stringify({ version: PREVIEW_VERSION, generated: new Date().toISOString(), items }, null, 1) + "\n",
    );
    const pages = writePages(outDir, items);
    const total = Object.values(items).reduce((sum, x) => sum + x.bytes, 0);
    log(`${pages} pages written; previews total ${Math.round(total / 1048576)} MB; ${failed} failed`);
  } finally {
    await browser.close({ silent: true });
    fs.rmSync(serveUrl, { recursive: true, force: true });
  }
  if (failed) process.exitCode = 1;
})().catch((error) => {
  // Exit code 2 = the build itself failed (nothing trustworthy to publish);
  // 1 = some previews failed but the catalog was written.
  console.error(error);
  process.exit(2);
});

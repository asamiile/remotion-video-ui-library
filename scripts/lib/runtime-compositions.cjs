// Shared runtime-registration helpers for the batch exporter (render-all.cjs):
// one bundle of src/export-index.ts, one GL-enabled browser, and the real
// Studio folder of every composition read from window.getExportFolders().
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { createRequire } = require("node:module");
const renderer = createRequire(require.resolve("@remotion/cli"))(
  "@remotion/renderer",
);
const {
  paddedSuffix,
} = require("../../src/composition/duration-variant-config.json");
const { root } = require("./output-dir.cjs");

function ensureBundle(serveUrl) {
  if (fs.existsSync(path.join(serveUrl, "index.html"))) return;
  execFileSync(
    "npx",
    ["remotion", "bundle", "src/export-index.ts", "--out-dir=" + serveUrl],
    { cwd: root, stdio: "inherit" },
  );
}

// GL must be selected when launching the browser, not per render. ANGLE uses
// the Mac's GPU; CI runners without a GPU set REMOTION_GL=swangle.
function openBrowser() {
  return renderer.openBrowser("chrome", {
    chromiumOptions: { gl: process.env.REMOTION_GL || "angle" },
  });
}

// Map compositions need a browser of their own for stills.
function needsOwnBrowser(c) {
  return c.id.startsWith("MiniMap-");
}

// Returns every composition plus a Map of id -> Studio folder path.
async function loadCompositions(serveUrl, browser) {
  let folders = null;
  let finishFolders;
  const folderPromise = new Promise((resolve) => {
    finishFolders = resolve;
  });
  const original = browser.newPage.bind(browser);
  browser.newPage = async (options) => {
    const page = await original(options);
    const close = page.close.bind(page);
    page.close = async (...args) => {
      if (!folders) {
        try {
          const value = await page.evaluate(() => window.getExportFolders?.());
          if (value?.length) {
            folders = value;
            finishFolders(value);
          }
        } catch {
          /* Metadata errors are reported by getCompositions. */
        }
      }
      return close(...args);
    };
    return page;
  };
  const comps = await renderer.getCompositions(serveUrl, {
    puppeteerInstance: browser,
    logLevel: "error",
    onBrowserLog: () => {},
  });
  if (!folders)
    await Promise.race([
      folderPromise,
      new Promise((_, reject) => {
        const timer = setTimeout(
          () => reject(Error("No runtime folder manifest")),
          30000,
        );
        timer.unref();
      }),
    ]);
  assert(folders?.length, "No runtime folder manifest");
  return { comps, folderById: new Map(folders.map((x) => [x.id, x.folder])) };
}

// A frame where the composition's content is clearly visible
// (mid-transition for transitions, 40% in for everything else).
function contentFrame(c) {
  const p = c.props,
    id = c.id.endsWith(paddedSuffix)
      ? c.id.slice(0, -paddedSuffix.length)
      : c.id;
  if (id.startsWith("BloomFlashTransition-"))
    return Math.max(1, Math.floor(p.peakFrame - p.flashFrames * 0.5));
  if (id === "RackFocusBokehTransition") return Math.floor(p.rampFrames);
  const active =
    id.startsWith("ScanEchoTransition-") ||
    id.startsWith("DistressTransition-") ||
    (p.effectType && id.endsWith("Transition"))
      ? p.durationFrames
      : id.startsWith("HologramFragmentTransition-")
        ? 90
        : id === "ZoomBlurTransition"
          ? 22
          : id.startsWith("VolumetricSmokeTransition-")
            ? 54
            : id.startsWith("InkBleedTransition-")
              ? 60
              : id.startsWith("SuminagashiTransition-")
                ? 72
                : id.startsWith("CodecCorruptTransition-")
                  ? 48
                  : id.startsWith("CrtPowerOffTransition-")
                    ? 36
                    : id.startsWith("PixelSortTransition-") ||
                        id.startsWith("DryBrushTransition-") ||
                        id.startsWith("TornPaperTransition-") ||
                        id.startsWith("GrungeTransition-") ||
                        id.startsWith("WaterRippleTransition-")
                      ? 60
                      : null;
  if (active)
    return (
      Math.floor(c.durationInFrames / 2) -
      Math.floor(active / 2) +
      Math.floor(active * 0.28)
    );
  return Math.floor(c.durationInFrames * 0.4);
}

module.exports = {
  renderer,
  paddedSuffix,
  ensureBundle,
  openBrowser,
  loadCompositions,
  contentFrame,
  needsOwnBrowser,
};

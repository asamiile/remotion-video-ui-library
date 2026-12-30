// Moves existing renders into their composition's current Studio folder, so
// render.sh still finds (and skips) them after Studio folders are reorganized.
//
//   ./render.sh migrate-layout [--apply]
//
// Each output lives in <Studio folder>/<BaseId>/ (see scripts/render-all.cjs).
// This reads the current Studio folder of every composition from the bundle,
// finds every <BaseId>/ output folder in the output folder (REMOTION_OUTPUT_DIR)
// and on Drive (REMOTION_UPLOAD_REMOTE), and moves the ones that are elsewhere.
// Folders of compositions that no longer exist are reported and left alone.
// Without --apply it only prints the plan. Existing files are never overwritten;
// Drive moves are server-side, so file and folder IDs (and shortcuts) are kept.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const {
  paddedSuffix,
  ensureBundle,
  openBrowser,
  loadCompositions,
} = require("./lib/runtime-compositions.cjs");
const { outDir } = require("./lib/output-dir.cjs");
const drive = require("./lib/drive-upload.cjs");

const apply = process.argv.includes("--apply");

async function currentFolders() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "remotion-layout-"));
  const serveUrl = path.join(tmp, "bundle");
  ensureBundle(serveUrl);
  const browser = await openBrowser();
  try {
    const { comps, folderById } = await loadCompositions(serveUrl, browser);
    const byBase = new Map();
    for (const c of comps) {
      const base = c.id.endsWith(paddedSuffix)
        ? c.id.slice(0, -paddedSuffix.length)
        : c.id;
      byBase.set(base, folderById.get(c.id));
    }
    return byBase;
  } finally {
    await browser.close({ silent: true });
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

/**
 * The composition folder ("a/b/<BaseId>") an output file belongs to, or null:
 * <BaseId>/<BaseId>[-5s].mp4, <BaseId>/<BaseId>[-5s]-alpha.mov, <BaseId>/png[-5s]/*.png
 */
function compositionDir(file) {
  const parts = file.split("/");
  if (parts.length < 2) return null;
  const name = parts[parts.length - 1];
  const parent = parts[parts.length - 2];
  if (/^png(-.+)?$/.test(parent) && parts.length >= 3)
    return parts.slice(0, -2).join("/");
  if (name.startsWith(parent)) return parts.slice(0, -1).join("/");
  return null;
}

/** Planned moves (from -> to, relative paths) for a list of output files. */
function plan(files, byBase) {
  const moves = new Map();
  const unknown = new Set();
  for (const file of files) {
    const dir = compositionDir(file);
    if (!dir) continue;
    const base = path.posix.basename(dir);
    if (!byBase.has(base)) {
      unknown.add(dir);
      continue;
    }
    const target = `${byBase.get(base)}/${base}`;
    if (dir !== target) moves.set(dir, target);
  }
  return { moves, unknown };
}

function listLocal(dir = outDir, prefix = "") {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue; // .export runs, .DS_Store
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory())
      files.push(...listLocal(path.join(dir, entry.name), relative));
    else files.push(relative);
  }
  return files;
}

/** Merge-moves a local directory; refuses to overwrite existing files. */
function moveLocal(from, to) {
  if (!fs.existsSync(to)) {
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.renameSync(from, to);
    return;
  }
  for (const name of fs.readdirSync(from)) {
    const source = path.join(from, name);
    const target = path.join(to, name);
    if (fs.statSync(source).isDirectory()) moveLocal(source, target);
    else {
      assert(!fs.existsSync(target), `Already exists, not overwritten: ${target}`);
      fs.renameSync(source, target);
    }
  }
  fs.rmdirSync(from);
}

function removeEmptyParents(dir) {
  for (let d = dir; d.startsWith(outDir + path.sep); d = path.dirname(d)) {
    if (!fs.existsSync(d) || fs.readdirSync(d).length) return;
    fs.rmdirSync(d);
  }
}

function report(label, { moves, unknown }) {
  console.log(`\n${label}: ${moves.size} to move`);
  for (const [from, to] of moves) console.log(`  ${from} -> ${to}`);
  if (unknown.size)
    console.log(
      `  (${unknown.size} folders of compositions that no longer exist, left alone: ${[...unknown].slice(0, 5).join(", ")}${unknown.size > 5 ? ", …" : ""})`,
    );
}

(async () => {
  const byBase = await currentFolders();
  console.log(
    `${byBase.size} compositions${apply ? "" : " (dry run; pass --apply to move)"}`,
  );

  const local = plan(listLocal(), byBase);
  report(`Output folder ${outDir}`, local);
  if (apply)
    for (const [from, to] of local.moves) {
      moveLocal(path.join(outDir, from), path.join(outDir, to));
      removeEmptyParents(path.dirname(path.join(outDir, from)));
    }

  if (!drive.isEnabled()) {
    console.log("\nDrive: upload not configured, skipped");
    return;
  }
  const remote = plan([...drive.listRemote()], byBase);
  report(`Drive ${drive.remote}`, remote);
  if (!apply) return;
  for (const [from, to] of remote.moves) {
    // Server-side directory move (keeps Drive IDs). If the target already
    // exists, rclone falls back to per-file moves; --ignore-existing keeps any
    // file already there and --delete-empty-src-dirs removes emptied folders.
    const result = drive.rclone(
      [
        "move",
        `${drive.remote}/${from}`,
        `${drive.remote}/${to}`,
        "--ignore-existing",
        "--delete-empty-src-dirs",
      ],
      { stdio: ["ignore", "inherit", "inherit"] },
    );
    assert.equal(result.status, 0, `rclone move failed: ${from}`);
  }
  if (remote.moves.size) {
    const left = plan([...drive.listRemote()], byBase).moves;
    if (left.size)
      console.log(
        `\n${left.size} folders still outside their Studio folder (files already present at the target): ${[...left.keys()].slice(0, 10).join(", ")}`,
      );
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});

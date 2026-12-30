// Full-library export from the runtime registration, with resumable, verified outputs.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const drive = require("./lib/drive-upload.cjs");
const {
  renderer,
  paddedSuffix,
  ensureBundle,
  openBrowser,
  loadCompositions,
  contentFrame,
  needsOwnBrowser,
} = require("./lib/runtime-compositions.cjs");
const { root, outDir } = require("./lib/output-dir.cjs");
const format = process.argv[2] || "mp4";
const planOnly = process.argv.includes("--plan");
const overlaysOnly = process.argv.includes("--overlays");
// --ids <file>: render only the composition IDs listed in the file (one per
// line) with a single bundle and browser, instead of the whole library.
const idsFlag = process.argv.indexOf("--ids");
const idsFile = idsFlag > 0 ? process.argv[idsFlag + 1] : null;
const onlyIds = idsFile
  ? new Set(
      fs
        .readFileSync(idsFile, "utf8")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    )
  : null;
// --select <spec>: comma-separated patterns, each a Studio folder prefix
// ("folder:Effect/Transition") or an ID glob ("NeonText-*"); "!" excludes.
// Patterns match the base ID, so `-5s` variants follow their base.
const selectFlag = process.argv.indexOf("--select");
const selectSpec = selectFlag > 0 ? process.argv[selectFlag + 1] : null;
const select = selectSpec ? parseSelect(selectSpec) : null;
// Selected/listed renders skip an MP4 that already exists locally or on Drive
// (the full-library run re-renders instead). --force re-renders it anyway.
const skipExisting = (select || onlyIds) && !process.argv.includes("--force");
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
const alphaFormat = format === "alpha";
if (overlaysOnly) assert(alphaFormat, "Use --alpha with overlays");
assert(["mp4", "alpha", "png"].includes(format));
const run = path.resolve(
  process.env.REMOTION_EXPORT_RUN ||
    path.join(
      outDir,
      ".export",
      new Date().toISOString().replace(/[:.]/g, "-"),
    ),
);
fs.mkdirSync(run, { recursive: true });
const statusFile = path.join(run, "status.json");
const serveUrl = path.join(run, "bundle");
const state = {
  status: "preparing",
  format,
  total: 0,
  completed: [],
  failed: [],
  skipped: [],
  pid: process.pid,
  active: null,
};
function save() {
  fs.writeFileSync(statusFile + ".tmp", JSON.stringify(state, null, 2));
  fs.renameSync(statusFile + ".tmp", statusFile);
}
function log(message) {
  console.log(new Date().toISOString() + " " + message);
}
function verify(file, c) {
  const info = JSON.parse(
    execFileSync(
      "ffprobe",
      [
        "-v",
        "error",
        "-select_streams",
        "v:0",
        "-show_entries",
        "stream=codec_name,profile,width,height,avg_frame_rate,nb_frames,pix_fmt:format=duration",
        "-of",
        "json",
        file,
      ],
      { encoding: "utf8" },
    ),
  );
  const v = info.streams[0];
  assert(v, `${c.id}: missing video stream`);
  assert.equal(v.width, c.width);
  assert.equal(v.height, c.height);
  const [a, b] = v.avg_frame_rate.split("/").map(Number);
  assert(Math.abs(a / b - c.fps) < 0.001);
  assert(
    Math.abs(Number(info.format.duration) - c.durationInFrames / c.fps) < 0.1,
    `${c.id}: incorrect duration`,
  );
  if (v.nb_frames) assert.equal(Number(v.nb_frames), c.durationInFrames);
  if (format === "mp4") assert.equal(v.codec_name, "h264");
  if (alphaFormat) {
    assert.equal(v.codec_name, "prores");
    assert(v.pix_fmt.startsWith("yuva"));
    assert.equal(v.profile, "4444");
  }
  return fs.statSync(file).size;
}
// A PNG sequence must hold exactly one frame per composition frame.
function verifyPngSequence(dir, c) {
  const frames = fs.readdirSync(dir).filter((f) => f.endsWith(".png"));
  assert.equal(frames.length, c.durationInFrames, `${c.id}: frame count`);
  return frames.reduce((n, f) => n + fs.statSync(path.join(dir, f)).size, 0);
}
function verifyOutput(file, c) {
  return format === "png" ? verifyPngSequence(file, c) : verify(file, c);
}
async function inspectAlpha(c, browser) {
  const previewDir = path.join(run, "alpha-previews");
  fs.mkdirSync(previewDir, { recursive: true });
  const samples = [
    contentFrame(c),
    Math.floor(c.durationInFrames * 0.7),
    Math.floor(c.durationInFrames * 0.2),
  ];
  let visible = false;
  for (const frame of [...new Set(samples)]) {
    const output = path.join(previewDir, `${c.id}-${frame}.png`);
    const isMap = needsOwnBrowser(c);
    const previewBrowser = isMap ? await openBrowser() : browser;
    try {
      await renderer.renderStill({
        serveUrl,
        composition: c,
        frame,
        output,
        imageFormat: "png",
        scale: 0.125,
        puppeteerInstance: previewBrowser,
        logLevel: "error",
        onBrowserLog: () => {},
      });
    } finally {
      if (isMap) await previewBrowser.close({ silent: true });
    }
    const pixels = execFileSync("ffmpeg", [
      "-v",
      "error",
      "-i",
      output,
      "-vf",
      "format=rgba,alphaextract",
      "-f",
      "rawvideo",
      "-pix_fmt",
      "gray",
      "-",
    ]);
    let min = 255,
      max = 0;
    for (const a of pixels) {
      min = Math.min(min, a);
      max = Math.max(max, a);
    }
    visible ||= max > 0;
    if (min < 255 && max > 0)
      return { usable: true, frame, minAlpha: min, maxAlpha: max };
  }
  return {
    usable: false,
    reason: visible
      ? "Fully opaque at content samples"
      : "No visible overlay at content samples",
  };
}
(async () => {
  save();
  ensureBundle(serveUrl);
  const browser = await openBrowser();
  try {
    const { comps: allComps, folderById: byId } = await loadCompositions(
      serveUrl,
      browser,
    );
    const comps = overlaysOnly
      ? allComps.filter(
          (c) =>
            !["Intro", "Placeholder", "Motion"].includes(
              byId.get(c.id)?.split("/")[0],
            ),
        )
      : onlyIds
        ? allComps.filter((c) => onlyIds.has(c.id))
        : select
          ? allComps.filter((c) => select(c.id, byId.get(c.id) ?? ""))
          : allComps;
    assert(comps.length > 0, `Nothing selected${selectSpec ? `: ${selectSpec}` : ""}`);
    if (onlyIds) {
      const found = new Set(comps.map((c) => c.id));
      const missing = [...onlyIds].filter((id) => !found.has(id));
      assert(
        missing.length === 0,
        `Unknown composition IDs: ${missing.join(", ")}`,
      );
    }
    const manifest = comps.map((c) => {
      const folder = byId.get(c.id);
      assert(folder !== undefined, c.id);
      assert(folder.split("/").length <= 3 && !folder.includes(".."));
      // Padded variants share the base composition's directory.
      const padded = c.id.endsWith(paddedSuffix);
      const baseId = padded ? c.id.slice(0, -paddedSuffix.length) : c.id;
      const directory = path.join(outDir, folder, baseId);
      const file =
        format === "png"
          ? path.join(directory, "png" + (padded ? paddedSuffix : ""))
          : path.join(directory, c.id + (alphaFormat ? "-alpha.mov" : ".mp4"));
      return {
        id: c.id,
        folder,
        width: c.width,
        height: c.height,
        fps: c.fps,
        frames: c.durationInFrames,
        file,
      };
    });
    fs.writeFileSync(
      path.join(run, "manifest.json"),
      JSON.stringify(manifest, null, 2),
    );
    state.total = comps.length;
    state.status = planOnly ? "planned" : "rendering";
    save();
    log(
      `${comps.length} compositions, ${Math.round(comps.reduce((n, c) => n + c.durationInFrames / c.fps, 0) / 60)} minutes of video; manifest ${run}`,
    );
    if (planOnly) return;
    const archiveMarker = path.join(run, "archive.json");
    // A full mp4 run replaces the library, so it sets the previous one aside first.
    if (
      !fs.existsSync(archiveMarker) &&
      format === "mp4" &&
      !overlaysOnly &&
      !onlyIds &&
      !select
    ) {
      const archive = path.join(run, "previous-library");
      fs.mkdirSync(archive, { recursive: true });
      const moved = [];
      for (const name of fs.readdirSync(outDir)) {
        if (name === ".export") continue;
        const destination = path.join(archive, name);
        assert(!fs.existsSync(destination), `Archive collision: ${name}`);
        fs.renameSync(path.join(outDir, name), destination);
        moved.push(name);
      }
      fs.writeFileSync(
        archiveMarker,
        JSON.stringify({ archive, moved }, null, 2),
      );
      log(`Preserved previous outputs in ${archive}`);
    }

    // Outputs already moved to Google Drive count as existing; this run's
    // verified outputs are moved there at the end (see drive-upload.cjs).
    const uploadEnabled = drive.isEnabled();
    const remoteFiles = uploadEnabled ? drive.listRemote() : null;
    const toUpload = [];

    const completedFile = path.join(run, "completed.json");
    const skippedFile = path.join(run, "skipped.json");
    const skipped = fs.existsSync(skippedFile)
      ? JSON.parse(fs.readFileSync(skippedFile))
      : {};
    const completed = fs.existsSync(completedFile)
      ? JSON.parse(fs.readFileSync(completedFile))
      : {};
    for (let i = 0; i < comps.length; i++) {
      const c = comps[i],
        m = manifest[i];
      if (skipped[c.id]) {
        state.skipped.push({ id: c.id, ...skipped[c.id] });
        save();
        continue;
      }
      if (
        format === "mp4" &&
        drive.outputExists(
          path.join(path.dirname(m.file), c.id + "-alpha.mov"),
          remoteFiles,
        )
      ) {
        log(
          `SKIPPED ${c.id}: transparent overlay already covers this composition, mp4 no longer maintained`,
        );
        state.skipped.push({
          id: c.id,
          reason: "Transparent overlay already covers this composition",
        });
        save();
        continue;
      }
      if (
        skipExisting &&
        format === "mp4" &&
        !completed[c.id] &&
        drive.outputExists(m.file, remoteFiles)
      ) {
        log(`SKIPPED ${c.id}: already exists (pass --force to re-render)`);
        state.skipped.push({ id: c.id, reason: "Already exists" });
        save();
        continue;
      }
      if (
        completed[c.id] &&
        !fs.existsSync(m.file) &&
        drive.outputExists(m.file, remoteFiles)
      ) {
        // Verified before being uploaded to Drive.
        state.completed.push(c.id);
        save();
        continue;
      }
      if (completed[c.id] && fs.existsSync(m.file)) {
        try {
          verifyOutput(m.file, c);
          state.completed.push(c.id);
          save();
          continue;
        } catch {
          /* Re-render invalid output. */
        }
      }
      state.active = { id: c.id, index: i + 1, progress: 0 };
      save();
      log(`[${i + 1}/${comps.length}] ${c.id}`);
      try {
        const available = fs.statfsSync(root);
        assert(
          available.bavail * available.bsize > 5 * 1024 ** 3,
          "Less than 5 GB of disk space remains",
        );
        if (overlaysOnly) {
          state.active.phase = "alpha-preflight";
          save();
          const result = await inspectAlpha(c, browser);
          if (!result.usable) {
            skipped[c.id] = result;
            fs.writeFileSync(skippedFile, JSON.stringify(skipped, null, 2));
            state.skipped.push({ id: c.id, ...result });
            log(`SKIPPED ${c.id}: ${result.reason}`);
            save();
            continue;
          }
          state.active.alpha = result;
          state.active.phase = "rendering";
          save();
        }
        fs.mkdirSync(path.dirname(m.file), { recursive: true });
        if (fs.existsSync(m.file)) {
          const backup = path.join(
            run,
            "previous",
            path.relative(outDir, m.file),
          );
          fs.mkdirSync(path.dirname(backup), { recursive: true });
          if (!fs.existsSync(backup)) fs.renameSync(m.file, backup);
        }
        const temp =
          format === "png"
            ? m.file + ".partial"
            : m.file.replace(/\.(mp4|mov)$/, ".partial.$1");
        let lastSave = 0;
        const progress = (value) => {
          if (Date.now() - lastSave > 5000) {
            state.active.progress = value;
            save();
            lastSave = Date.now();
          }
        };
        const isMap = needsOwnBrowser(c);
        const renderBrowser = isMap ? await openBrowser() : browser;
        const common = {
          serveUrl,
          composition: c,
          puppeteerInstance: renderBrowser,
          ...(isMap ? { timeoutInMilliseconds: 120000 } : {}),
          concurrency: isMap ? 1 : 4,
          logLevel: "error",
          onBrowserLog: () => {},
        };
        try {
          if (format === "png") {
            fs.rmSync(temp, { recursive: true, force: true });
            await renderer.renderFrames({
              ...common,
              inputProps: c.props,
              outputDir: temp,
              imageFormat: "png",
              onStart: () => {},
              onFrameUpdate: (n) => progress(n / c.durationInFrames),
            });
          } else {
            await renderer.renderMedia({
              ...common,
              outputLocation: temp,
              codec: format === "mp4" ? "h264" : "prores",
              pixelFormat: format === "mp4" ? "yuv420p" : "yuva444p10le",
              ...(format === "mp4"
                ? {}
                : {
                    proResProfile: "4444",
                    muted: true,
                  }),
              ...(c.id.startsWith("AudioSpectrum-") ? { muted: true } : {}),
              imageFormat: alphaFormat ? "png" : "jpeg",
              overwrite: true,
              onProgress: (p) => progress(p.progress),
            });
          }
        } finally {
          if (isMap) await renderBrowser.close({ silent: true });
        }
        const bytes = verifyOutput(temp, c);
        fs.renameSync(temp, m.file);
        toUpload.push(m.file);
        completed[c.id] = { bytes, finished: new Date().toISOString() };
        fs.writeFileSync(completedFile, JSON.stringify(completed, null, 2));
        state.completed.push(c.id);
        log(`verified ${c.id} (${Math.round(bytes / 1024)} KB)`);
      } catch (error) {
        state.failed.push({ id: c.id, error: error.message });
        log(`FAILED ${c.id}: ${error.message}`);
      }
      save();
    }
    state.active = null;
    state.status = state.failed.length ? "incomplete" : "complete";
    save();
    log(
      `${state.completed.length} verified, ${state.skipped.length} non-overlay compositions skipped, ${state.failed.length} failed`,
    );
    if (uploadEnabled && toUpload.length) {
      log(`uploading ${toUpload.length} verified outputs to ${drive.remote}`);
      const { moved, kept } = drive.upload(toUpload);
      log(`moved ${moved.length} to Drive, ${kept.length} kept in ${outDir}`);
      if (kept.length) process.exitCode = 1;
    }
    if (state.failed.length) process.exitCode = 1;
  } finally {
    await browser.close({ silent: true });
    // A plan-only run keeps its manifest but not the 30+ MB bundle.
    if (planOnly) fs.rmSync(serveUrl, { recursive: true, force: true });
  }
})().catch((error) => {
  state.status = "failed";
  state.error = error.message;
  save();
  console.error(error);
  process.exitCode = 1;
});

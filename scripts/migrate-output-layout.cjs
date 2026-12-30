// Moves existing renders after Studio folders were reorganized, so render.sh
// still finds them (and skips them) at their new paths.
//
//   ./render.sh migrate-layout [--from <git-rev>] [--apply]
//
// Old and new paths come from resolve_output_subdir() in render.sh: each
// `case` pattern is evaluated at <git-rev> (default HEAD) and in the working
// tree, and every folder whose target changed is moved as a whole, both in the
// output folder (REMOTION_OUTPUT_DIR) and on Drive (REMOTION_UPLOAD_REMOTE).
// Without --apply it only prints the plan. Existing files are never overwritten.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { root, outDir } = require("./lib/output-dir.cjs");
const drive = require("./lib/drive-upload.cjs");

const apply = process.argv.includes("--apply");
const fromIndex = process.argv.indexOf("--from");
const fromRev = fromIndex > 0 ? process.argv[fromIndex + 1] : "HEAD";
assert(fromRev, "--from needs a git revision");

/** case pattern -> output subdir, from resolve_output_subdir() in a render.sh source. */
function parseMapping(source) {
  const body = source.match(/resolve_output_subdir\(\) \{([\s\S]*?)\n\}/)?.[1];
  assert(body, "resolve_output_subdir() not found in render.sh");
  const mapping = new Map();
  for (const [, pattern, dir] of body.matchAll(
    /^\s*([^\s#][^)]*)\)\s*echo "([^"]*)"\s*;;/gm,
  ))
    mapping.set(pattern.trim(), dir);
  return mapping;
}

function planMoves() {
  const before = parseMapping(
    execFileSync("git", ["show", `${fromRev}:render.sh`], {
      cwd: root,
      encoding: "utf8",
    }),
  );
  const after = parseMapping(
    fs.readFileSync(path.join(root, "render.sh"), "utf8"),
  );
  const moves = new Map();
  for (const [pattern, from] of before) {
    const to = after.get(pattern);
    if (to === undefined) {
      console.log(`  (pattern removed, nothing to move: ${pattern} ${from})`);
      continue;
    }
    if (to === from || !from || !to) continue;
    assert(
      !moves.has(from) || moves.get(from) === to,
      `${from} would move to both ${moves.get(from)} and ${to}`,
    );
    moves.set(from, to);
  }
  for (const from of moves.keys())
    for (const other of [...moves.keys(), ...moves.values()])
      assert(
        !other.startsWith(from + "/"),
        `Nested move not supported: ${from} and ${other}`,
      );
  return moves;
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
    if (!fs.existsSync(d)) continue;
    if (fs.readdirSync(d).length) return;
    fs.rmdirSync(d);
  }
}

const moves = planMoves();
console.log(
  `${moves.size} folders changed between ${fromRev} and the working tree${apply ? "" : " (dry run; pass --apply to move)"}`,
);

// Local output folder.
const local = [...moves].filter(([from]) =>
  fs.existsSync(path.join(outDir, from)),
);
console.log(`\nOutput folder ${outDir}: ${local.length} to move`);
for (const [from, to] of local) {
  console.log(`  ${from} -> ${to}`);
  if (apply) {
    moveLocal(path.join(outDir, from), path.join(outDir, to));
    removeEmptyParents(path.dirname(path.join(outDir, from)));
  }
}

// Drive.
if (!drive.isEnabled()) {
  console.log("\nDrive: upload not configured, skipped");
} else {
  const files = [...drive.listRemote()];
  const remote = [...moves]
    .map(([from, to]) => [
      from,
      to,
      files.filter((f) => f.startsWith(from + "/")).length,
    ])
    .filter(([, , count]) => count > 0);
  console.log(`\nDrive ${drive.remote}: ${remote.length} to move`);
  for (const [from, to, count] of remote) {
    console.log(`  ${from} -> ${to} (${count} files)`);
    if (!apply) continue;
    // Server-side directory move (keeps Drive file and folder IDs, so shortcuts
    // and shared links survive). If the target already exists, rclone falls back
    // to per-file moves; --ignore-existing keeps any file already at the target
    // and --delete-empty-src-dirs removes the emptied source folders.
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
  if (apply && remote.length) {
    const left = [...drive.listRemote()].filter((f) =>
      remote.some(([from]) => f.startsWith(from + "/")),
    );
    if (left.length)
      console.log(
        `\n${left.length} files left at old Drive paths (already present at the target): ${left.slice(0, 10).join(", ")}${left.length > 10 ? ", …" : ""}`,
      );
  }
}

// Staged changes for the commit checks: file paths and added lines only.
const { execFileSync } = require("node:child_process");

const git = (args) =>
  execFileSync("git", args, { encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });

/** Paths added, copied, modified, or renamed in the index. */
function stagedFiles() {
  return git(["diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z"])
    .split("\0")
    .filter(Boolean);
}

/** Added lines in the index: [{ file, line, text }]. */
function addedLines() {
  const out = [];
  let file = null;
  let line = 0;
  for (const row of git([
    "diff",
    "--cached",
    "--unified=0",
    "--no-color",
    "--no-ext-diff",
    "--diff-filter=ACMR",
  ]).split("\n")) {
    if (row.startsWith("+++ ")) {
      file = row.startsWith("+++ b/") ? row.slice(6) : null;
    } else if (row.startsWith("@@")) {
      line = Number(/\+(\d+)/.exec(row)[1]);
    } else if (file && row.startsWith("+")) {
      out.push({ file, line, text: row.slice(1) });
      line++;
    }
  }
  return out;
}

module.exports = { stagedFiles, addedLines };

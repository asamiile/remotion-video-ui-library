// Rejects Japanese text added outside on-screen sample copy (AGENTS.md
// "Language"): anywhere outside src/ and the example copy file, and in
// comments inside src/. String literals in src/ are sample copy and are
// reviewed by check-sample-copy.cjs instead.
const { addedLines } = require("./lib/staged.cjs");

const JAPANESE = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff66-\uff9f]/;
const EXAMPLE_COPY = "config/local/composition-text.example.json";

/** The comment part of a source line, ignoring "//" inside strings. */
function commentPart(text) {
  let quote = null;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (ch === "\\") i++;
      else if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'" || ch === "`") quote = ch;
    else if (text.startsWith("//", i) || text.startsWith("/*", i)) return text.slice(i);
  }
  return /^\s*\*/.test(text) ? text : "";
}

function findJapanese(lines = addedLines()) {
  const problems = [];
  for (const { file, line, text } of lines) {
    if (!JAPANESE.test(text) || file === EXAMPLE_COPY) continue;
    if (/^src\/.*\.(ts|tsx)$/.test(file)) {
      if (JAPANESE.test(commentPart(text)))
        problems.push(`${file}:${line}: Japanese in a comment; write comments in English`);
    } else {
      problems.push(`${file}:${line}: Japanese outside sample copy; repository content is English`);
    }
  }
  return problems;
}

module.exports = { findJapanese, commentPart };

if (require.main === module) {
  const problems = findJapanese();
  if (problems.length) {
    console.error("✗ Language check failed:\n  " + problems.join("\n  "));
    process.exit(1);
  }
}

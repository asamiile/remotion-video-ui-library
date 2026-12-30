// git pre-commit: secrets, language, and sample-copy checks on the staged
// changes (.agents/rules/hooks.md). Enabled per clone by `npm run hooks:install`.
const { findSecrets } = require("./check-secrets.cjs");
const { findJapanese } = require("./check-language.cjs");
const { checkSampleCopy } = require("./check-sample-copy.cjs");

const sections = [
  ["Secret check", findSecrets],
  ["Language check", findJapanese],
  ["Sample copy check (see .agents/rules/config-local.md)", checkSampleCopy],
];
let failed = false;
for (const [name, check] of sections) {
  const problems = check();
  if (problems.length) {
    failed = true;
    console.error(`✗ ${name}:\n  ${problems.join("\n  ")}`);
  }
}
if (failed) {
  console.error("\nCommit rejected. Fix the staged changes and commit again (do not bypass with --no-verify).");
  process.exit(1);
}

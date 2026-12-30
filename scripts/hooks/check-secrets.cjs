// Rejects commits that would add secrets: files that hold them (.env,
// personal *.local.json, rclone config, keys) and token-shaped strings in any
// added line. See .agents/rules/hooks.md.
const { stagedFiles, addedLines } = require("./lib/staged.cjs");

const FORBIDDEN_PATHS = [
  [/(^|\/)\.env$/, ".env holds secrets"],
  [/(^|\/)\.env\.(?!example$)[^/]+$/, ".env variants hold secrets (only .env.example is committed)"],
  [/^config\/local\/[^/]+\.local\.json$/, "personal copy file (gitignored)"],
  [/^\.loop\/config\.local\.json$/, "personal loop config (gitignored)"],
  [/^\.claude\/settings\.local\.json$/, "personal Claude Code settings"],
  [/(^|\/)rclone\.conf$/, "rclone config holds Drive tokens"],
  [/\.(pem|key|p12|pfx)$/, "private key file"],
];

// Each pattern matches a credential, not a mention of one.
const SECRET_PATTERNS = [
  [/\b[ps]k\.eyJ[\w-]{20,}\.[\w-]{10,}/, "Mapbox token"],
  [/\bAIza[\w-]{35}\b/, "Google API key"],
  [/\bGOCSPX-[\w-]{10,}/, "Google OAuth client secret"],
  [/\bya29\.[\w-]{20,}/, "Google OAuth access token"],
  [/\b1\/\/0[\w-]{30,}/, "Google OAuth refresh token"],
  [/\b\d{6,}-[a-z0-9]{32}\.apps\.googleusercontent\.com/, "Google OAuth client ID"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key"],
  [/\bAKIA[0-9A-Z]{16}\b/, "AWS access key"],
  [/\bgh[pousr]_[A-Za-z0-9]{36}\b/, "GitHub token"],
  [/\bgithub_pat_[\w]{20,}/, "GitHub token"],
  [/\bsk-ant-[\w-]{20,}/, "Anthropic API key"],
  [/\bsk-[A-Za-z0-9]{32,}\b/, "API secret key"],
  [/\bsk_live_[A-Za-z0-9]{16,}/, "Stripe live key"],
  [/["']?(client_secret|refresh_token|access_token)["']?\s*[:=]\s*["'][^"'\s]{10,}["']/, "OAuth credential"],
  [/^\s*token\s*=\s*\{"access_token"/, "rclone token"],
];

function findSecrets(files = stagedFiles(), lines = addedLines()) {
  const problems = [];
  for (const file of files)
    for (const [re, why] of FORBIDDEN_PATHS)
      if (re.test(file)) problems.push(`${file}: ${why}; unstage it (git restore --staged ${file})`);
  for (const { file, line, text } of lines)
    for (const [re, what] of SECRET_PATTERNS)
      if (re.test(text)) problems.push(`${file}:${line}: looks like a ${what}`);
  return problems;
}

module.exports = { findSecrets, FORBIDDEN_PATHS, SECRET_PATTERNS };

if (require.main === module) {
  const problems = findSecrets();
  if (problems.length) {
    console.error("✗ Secret check failed:\n  " + problems.join("\n  "));
    process.exit(1);
  }
}

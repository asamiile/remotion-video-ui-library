// Claude Code PreToolUse guard (wired in .claude/settings.json; see
// .agents/rules/hooks.md). Reads the hook input on stdin and answers with a
// permission decision:
//   deny: reading secrets, bypassing or switching off the git hooks
//   ask:  writing the user's personal files, changing checks/tests/hooks,
//         rendering, and anything that changes Google Drive
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const SECRET_FILE = /(^|\/)(\.env(\.(?!example$)[^/]+)?|rclone\.conf|[^/]+\.(pem|key|p12|pfx))$/;
const PERSONAL_FILE = /^(config\/local\/[^/]+\.local\.json|\.loop\/config\.local\.json)$/;
const PROTECTED_FILE = /^(scripts\/hooks\/|\.githooks\/|tests\/|\.claude\/settings\.json$)/;

// Adding tests cannot weaken them: a new file, or edits that keep every
// replaced text intact (pure insertions), go through without asking.
function addsOnly(tool, ti, file) {
  if (tool === "Write") return !fs.existsSync(file);
  const edits = tool === "MultiEdit" ? ti.edits || [] : tool === "Edit" ? [ti] : [];
  return (
    edits.length > 0 &&
    edits.every((e) => typeof e.old_string === "string" && e.old_string.length > 0 && (e.new_string || "").includes(e.old_string))
  );
}

function decide(input, projectDir) {
  const tool = input.tool_name;
  const ti = input.tool_input || {};
  if (tool === "Bash") return decideBash(ti.command || "", projectDir);
  const file = ti.file_path || ti.notebook_path;
  if (!file) return null;
  const rel = path.relative(projectDir, file).split(path.sep).join("/");
  const inRepo = !rel.startsWith("..") && !path.isAbsolute(rel);
  if (SECRET_FILE.test(inRepo ? rel : file) || /\/\.config\/rclone\//.test(file))
    return ["deny", `${file} holds secrets; agents do not read or edit it. Ask the user for the value you need, without the secret.`];
  if (tool === "Read" || !inRepo) return null;
  if (PERSONAL_FILE.test(rel))
    return ["ask", `${rel} is the user's personal file. Approve only if you asked for this exact change (.agents/rules/config-local.md).`];
  if (/^tests\//.test(rel) && addsOnly(tool, ti, file)) return null;
  if (PROTECTED_FILE.test(rel))
    return ["ask", `${rel} is a check, test, or hook. Approve only if you asked for this change; checks must not be loosened (.agents/rules/hooks.md).`];
  return null;
}

function decideBash(command, projectDir) {
  const c = command;
  if (/\bgit\b[^;&|]*\s--no-verify\b/.test(c) || /\bgit\b[^;&|]*\bcommit\b[^;&|]*\s-[a-zA-Z]*n[a-zA-Z]*\b/.test(c))
    return ["deny", "Commits must run the repository checks; --no-verify / -n is not allowed. Fix what the check reports."];
  // Reading the setting is fine; setting it to anything but .githooks, unsetting
  // it, or overriding it per command is not.
  if (/--unset(-all)?\s+core\.hooksPath|-c\s+core\.hooksPath=|\bconfig\b(?![^;&|]*--get)[^;&|]*core\.hooksPath\s+(?!\.githooks\b)\S/.test(c))
    return ["deny", "Do not change core.hooksPath; the repository checks run from .githooks (npm run hooks:install)."];
  if (/(^|[\s;&|(])(cat|less|more|head|tail|grep|rg|sed|awk|bat|xxd|strings|cp|source|\.)\s([^;&|]*[\s/'"=])?\.env(?!\.example)(?![\w-])/.test(c) ||
      /rclone\.conf|rclone\s+config\s+(show|dump|file|redacted)|\bprintenv\b/.test(c))
    return ["deny", "This reads secrets (.env, rclone config, environment); agents do not read them."];
  if (/\bgit\b[^;&|]*\bcommit\b/.test(c)) {
    let hooksPath = "";
    try {
      hooksPath = execFileSync("git", ["config", "--get", "core.hooksPath"], { cwd: projectDir, encoding: "utf8" }).trim();
    } catch { /* unset */ }
    if (hooksPath !== ".githooks")
      return ["deny", "The repository commit checks are not enabled in this clone. Ask the user to run `npm run hooks:install`, then commit again."];
  }
  if (/(>>?|\btee\b|\bsed\s+-i|\bperl\s+-[a-z]*i|\b(cp|mv|rm|truncate)\b)[^;&|]*(\.local\.json|scripts\/hooks\/|\.githooks\/|\.claude\/settings\.json|(^|[\s'"])tests\/)/.test(c) ||
      /\bgit\s+(rm|checkout|restore)\b[^;&|]*(\.local\.json|scripts\/hooks\/|\.githooks\/|(^|\s)tests\/)/.test(c))
    return ["ask", "This changes a personal file, a check, a test, or a hook. Approve only if you asked for it."];
  if (/\brclone\s+(move|moveto|copy|copyto|sync|bisync|delete|deletefile|purge|rmdir|rmdirs|mkdir|dedupe|touch)\b/.test(c))
    return ["ask", "This changes files on Google Drive."];
  const render = /\brender\.sh\b([^;&|]*)/.exec(c);
  if (render) {
    const args = render[1].trim().split(/\s+/).filter((a) => a && !a.startsWith("--") || a === "--apply");
    const readOnly =
      args.length > 0 &&
      (["help", "-h", "check", "manifest"].includes(args[0]) || (args[0] === "migrate-layout" && !args.includes("--apply")));
    if (!readOnly)
      return ["ask", `render.sh ${render[1].trim() || "all"} renders (and uploads to Drive when configured). Approve only if you asked for this render.`];
  }
  if (/\brender-all\.cjs\b/.test(c) && !/--plan\b/.test(c))
    return ["ask", "render-all.cjs renders (and uploads to Drive when configured)."];
  if (/\bgit\b[^;&|]*\bpush\b[^;&|]*\bcatalog\b/.test(c))
    return ["ask", "This publishes the catalog branch on GitHub."];
  if (/\bupload-renders\.cjs\b/.test(c) && !/--(enabled|list-remote)\b/.test(c))
    return ["ask", "This uploads to Google Drive."];
  return null;
}

module.exports = { decide };

if (require.main === module) {
  const input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");
  const projectDir = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const result = decide(input, projectDir);
  if (result) {
    const [permissionDecision, permissionDecisionReason] = result;
    process.stdout.write(JSON.stringify({
      hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision, permissionDecisionReason },
    }));
  }
}

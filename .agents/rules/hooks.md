# Hooks and checks

Mechanical rules are enforced by hooks instead of by reading. The scripts live in `scripts/hooks/`; their tests are in `tests/hooks.test.cjs`.

## git pre-commit (`.githooks/pre-commit` → `scripts/hooks/pre-commit.cjs`)

Enabled once per clone with `npm run hooks:install` (sets `core.hooksPath` to `.githooks`). Runs on the staged changes only:

| Check | Rejects |
|---|---|
| `check-secrets.cjs` | Staging `.env` (any variant except `.env.example`), `config/local/*.local.json`, `.loop/config.local.json`, `.claude/settings.local.json`, `rclone.conf`, key files; added lines that look like tokens (Mapbox, Google, GitHub, AWS, Anthropic, Stripe, OAuth secrets, private keys). |
| `check-language.cjs` | Japanese in added lines outside sample copy: anywhere outside `src/` and `config/local/composition-text.example.json`, and in comments inside `src/`. |
| `check-sample-copy.cjs` | Copyright or trademark markings in any added line. In added sample copy (string literals in `src/**/*.schema.ts`, `src/**/*.tsx`, the example copy file): URLs, e-mail addresses, phone numbers, song references, and names in `copy-denylist.txt`. Then every new copy string is reviewed by Claude (`claude -p`) against [config-local.md](./config-local.md); a rejected string, or a review that cannot run, rejects the commit. Approved strings are remembered in `.git/sample-copy-reviewed.json`. |

## Claude Code (`.claude/settings.json`)

- **PreToolUse guard** (`claude-guard.cjs`):
  - deny: reading or editing `.env`, rclone config, or key files, and `printenv`; `git commit --no-verify` / `-n`; changing `core.hooksPath`; `git commit` while the git hook is not enabled.
  - ask the user: writing `config/local/*.local.json` or `.loop/config.local.json`; writing `scripts/hooks/`, `.githooks/`, or `.claude/settings.json`; changing or deleting anything in `tests/` (new test files and pure insertions into existing ones go through); `render.sh` except `help`, `check`, `manifest`, and `migrate-layout` without `--apply`; `render-all.cjs` without `--plan`; `git push` of the `catalog` branch; `upload-renders.cjs`; `rclone` commands that change Drive.
- **Stop hook** (`claude-stop.cjs`): when `src/`, `scripts/`, `tests/`, `render.sh`, `package.json`, or `tsconfig.json` changed since the last passing run, runs `tsc --noEmit`, `check:layout`, and `node --test tests/`, and keeps Claude working until they pass.

## Rules for agents

- Never bypass a check: no `--no-verify`, no `-n`, no `core.hooksPath` changes, no edits to `scripts/hooks/`, `.githooks/`, `tests/`, or `.claude/settings.json` unless the user asked for that exact change.
- Never weaken a check or test to make it pass: do not delete or relax assertions, skip tests, add entries to `copy-allowlist.txt` or `tests/schema-exceptions.json`, or remove names from `copy-denylist.txt`. Fix the code or the copy; if a check is wrong, tell the user and let them change it.
- When a check rejects sample copy, replace the text with generic sample copy; put real copy in `config/local/composition-text.local.json` (the user's file).
- `tests/schema-exceptions.json` may only shrink.

# Remotion Video UI Library

A library of video assets built with Remotion.

**[Browse all compositions →](https://github.com/asamiile/remotion-video-ui-library/tree/catalog)** (watermarked animated previews, grouped by Studio folder)

## Finding compositions

- GitHub: the [catalog](https://github.com/asamiile/remotion-video-ui-library/tree/catalog) lists every composition with a short preview.
- Studio: run `pnpm run dev` and press `Cmd+K` to search compositions by name. Folders are grouped by look (`Text/Glow/NeonText`) and sorted alphabetically.

## Setup

Requirements: Node.js, pnpm, ffmpeg, rclone, and macOS with a GPU

```console
brew install ffmpeg rclone
pnpm i
cp .env.example .env
rclone config create gdrive drive scope=drive   # Log in to Google Drive in the browser
```

Set the output and upload destinations in `.env`.

| Variable | Description |
|---|---|
| `REMOTION_OUTPUT_DIR` | Output folder (defaults to `out/`) |
| `REMOTION_UPLOAD_REMOTE` | Upload destination (e.g. `gdrive:Videos/remotion`). No upload if unset |
| `REMOTION_UPLOAD` | Set to `0` to skip uploading |
| `REMOTION_UPLOAD_TRANSFERS` | Parallel uploads (default `8`) |
| `REMOTION_UPLOAD_CHUNK_SIZE` | Drive upload chunk size (default `64M`; uses this much memory per parallel upload) |

rclone's shared client ID is being retired in 2026. Create [your own client ID](https://rclone.org/drive/#making-your-own-client-id) and set it with `rclone config update gdrive client_id=... client_secret=...`.

## Working with Claude

Rules for agents live in [AGENTS.md](AGENTS.md) and [.agents/rules/](.agents/rules/). Repository skills in [.agents/skills/](.agents/skills/) (`add-composition`, `add-pattern-variant`, `render-and-verify`, `drive-maintenance`) load automatically when a request matches.

### New video

```mermaid
flowchart LR
  A["Ask Claude for a composition"] --> B["Claude adds template + schema<br>with sample copy"]
  B --> C["Write real copy in<br>config/local/composition-text.local.json"]
  C --> D["Check in Studio<br>pnpm run dev"]
  D --> E{Export?}
  E -- Yes --> F["Ask Claude to render<br>(MP4 / --alpha / PNG)"]
  F --> G["Verified files move<br>to Google Drive"]
  E -- No --> H[Keep iterating]
```

1. Ask for the look: *"Add a neon sign text effect in Text/Glow, with blue and pink variants."* Claude follows the matching design spec in `.agents/design/`, registers the composition in Studio, and uses only generic sample copy.
2. Put your own copy in `config/local/composition-text.local.json` (gitignored, never committed, never edited by Claude unless you ask). Studio picks it up on reload.
3. Check it in Studio at http://localhost:3000.
4. When it is right, ask: *"Render NeonSign-Blue and NeonSign-Pink as MP4."* Claude renders, checks every file with ffprobe, and reports. Rendering and Drive changes always ask for your approval first.

### Common requests

| Ask | What happens |
|---|---|
| "Add coral and sky variants of ScanLine" | New patterns in the existing schema (`add-pattern-variant`) |
| "Add a vertical version of X" | 1080×1920 patterns registered next to the existing ones |
| "Render folder Effect/Transition with --alpha" | `./render.sh --alpha select 'folder:Effect/Transition'` |
| "Re-render X, it changed" | `./render.sh --force X` |
| "Studio folders changed; tidy Drive" | `./render.sh migrate-layout`, then `--apply` after you approve (`drive-maintenance`) |
| "Upgrade Remotion" | `pnpm run upgrade` plus the `remotion-upgrade` skill |

## Render

```mermaid
flowchart LR
  A[Create with an agent] --> B["Preview in Studio<br>pnpm run dev"]
  B --> C{Transparent?}
  C -- No --> D["./render.sh ID<br>MP4"]
  C -- Yes --> E["./render.sh --alpha ID<br>ProRes 4444 MOV"]
  D --> F[Auto-move to Google Drive]
  E --> F
  F --> G[Submit to Adobe Stock]
```

| Command | Description |
|---|---|
| `./render.sh <CompositionId>...` | Render the given compositions |
| `./render.sh --alpha <CompositionId>...` | Render as transparent ProRes 4444 MOV |
| `./render.sh --png-sequence [--transparent-bg] <CompositionId>` | Render as a PNG sequence |
| `./render.sh select 'folder:Effect/Transition,!*-5s'` | Render a Studio folder or ID glob (`!` excludes) |
| `./render.sh list ids.txt` | Render the IDs in a file, one per line |
| `./render.sh all` | Render all compositions |
| `./render.sh check` | Check Studio folders and output paths (no rendering) |
| `./render.sh upload` | Move videos left in the output folder to Drive |
| `./render.sh migrate-layout [--apply]` | After reorganizing Studio folders, move existing renders (output folder and Drive); dry run without `--apply` |
| `./render.sh help` | All commands and group shortcuts |

Output: `<output folder>/<Studio folder>/<CompositionId>/` (`-5s` variants go into the base composition's folder). Already-rendered MP4s (including those on Drive) are skipped; add `--force` to re-render.

## Catalog

The [catalog branch](https://github.com/asamiile/remotion-video-ui-library/tree/catalog) holds a watermarked animated preview of every composition (320 px, 15 fps, up to 4 s, sample copy only) and one page per Studio group. [catalog.yml](.github/workflows/catalog.yml) updates it after each push to `dev`, re-rendering only changed compositions. After changes to shared code, run it by hand (Actions → Catalog) with `select` or `force`.

Locally: `pnpm run catalog -- --out out/.catalog [--select <spec>] [--plan]`.

## Checks and hooks

Run `npm run hooks:install` once per clone. After that:

- **Every commit** rejects secrets (`.env`, local copy files, tokens), Japanese outside sample copy, and sample copy that names real people, brands, or works or reproduces existing text. New copy strings are reviewed by `claude -p`, so the Claude CLI must be signed in.
- **Claude Code** cannot read `.env` or the rclone config, cannot bypass the commit checks, and asks before it renders, changes Drive, or edits your local files, tests, or hooks.
- **When Claude finishes** a turn that changed code, `tsc`, `check:layout`, and `npm test` must pass.
- **Every pull request** (not from forks) is reviewed by Claude in GitHub Actions ([claude-review.yml](.github/workflows/claude-review.yml)). It uses the `CLAUDE_CODE_OAUTH_TOKEN` secret from `claude setup-token`, so reviews count against the Claude plan, not API billing.

Details: [.agents/rules/hooks.md](.agents/rules/hooks.md).

| Command | Checks |
|---|---|
| `npm run lint` | ESLint and TypeScript |
| `npm test` | Schema conventions, generated files, example copy keys, folder layout, doc links, hooks |
| `npm run check:layout` | Studio folder depth and alphabetical order |

## Other operations

- **Drive space**: ask Claude to re-encode large videos; originals are deleted only after the smaller copy is synced.
- **Autonomous runs**: goals and policies for unattended work are in [.loop/README.md](.loop/README.md).

## License

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Support

If you find this helpful, consider supporting the work:

[![BuyMeACoffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/asamiile)

## Author

[Asami.K](https://asami.tokyo/)

# Remotion Video UI Library

A library of video assets built with Remotion.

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
| `./render.sh --alpha <CompositionId>...` | Render as transparent MOV |
| `./render.sh --png-sequence [--transparent-bg] <CompositionId>` | Render as a PNG sequence |
| `./render.sh all` | Render all compositions |
| `./render.sh upload` | Move videos left in the output folder to Drive |
| `./render.sh migrate-layout [--from <rev>] [--apply]` | After reorganizing Studio folders, move existing renders (output folder and Drive); dry run without `--apply` |
| `./render.sh help` | Other commands |

Output: `<output folder>/<Studio folder>/<CompositionId>/` (`-5s` variants go into the base composition's folder). Already-rendered compositions (including those on Drive) are skipped.

## Finding compositions

- Studio: press `Cmd+K` to search compositions by name. Folders are grouped by look (`Text/Glow/NeonText`) and sorted alphabetically.

## Licence

[MIT](https://opensource.org/licenses/MIT)

## Author

[Asami.K](https://asami.tokyo/)

# render-and-verify reference

## Commands

| Goal | Command |
|---|---|
| Specific IDs | `./render.sh NeonText-LchikaOrangeJp ScanEchoTransition-CyanSweep-5s` |
| Many IDs | `./render.sh list ids.txt` (one ID per line) |
| A Studio folder | `./render.sh select 'folder:Background/Overlay'` |
| ID glob with exclusion | `./render.sh select 'folder:Loading,!LoadingIcon-*'` |
| Named group | `./render.sh ScanEchoTransition` (see `./render.sh help`) |
| Transparent | `--alpha` (ProRes 4444 MOV), or `--png-sequence --transparent-bg` (PNG frames with alpha); MP4 has no alpha channel |
| Re-render existing MP4 | add `--force` |
| Plan only | `./render.sh manifest` → `out/.export/<run>/manifest.json` |

Outputs: `<output folder>/<Studio folder>/<BaseId>/` with `<ID>.mp4`, `<ID>-alpha.mov`, `png/`, `png-5s/`. Run state: `out/.export/<run>/status.json`.

## ffprobe checks

```sh
ffprobe -v error -select_streams v:0 \
  -show_entries stream=codec_name,profile,width,height,avg_frame_rate,pix_fmt:format=duration \
  -of default=nw=1 "<file>"
```

- MP4: `codec_name=h264`, `pix_fmt=yuv420p`.
- MOV: `codec_name=prores`, `profile=4444`, `pix_fmt=yuva444p10le`.
- `-5s`: `duration=5.000000`.
- PNG: `ls <dir>/png | wc -l` equals `durationInFrames` from the manifest.

`scripts/render-all.cjs` already verifies duration, size, fps, and codec before moving a file into place; a failed check leaves the ID in `failed` in `status.json`.

## Drive

- `REMOTION_UPLOAD_REMOTE` in `.env` sets the destination; `REMOTION_UPLOAD=0` keeps files local.
- `./render.sh upload` moves everything left in the output folder.
- Never read `.env` or the rclone config; the hooks block it.

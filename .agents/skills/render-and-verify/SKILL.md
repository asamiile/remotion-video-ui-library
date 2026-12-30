---
name: render-and-verify
description: Export compositions (MP4, transparent ProRes MOV, PNG sequence), verify the files with ffprobe, and move them to Google Drive. Use when the user asks to render, export, or re-export specific compositions or groups.
---

# Render and verify

Rules: [rendering.md](../../rules/rendering.md). Details: [reference.md](./reference.md).

1. Render only what the user asked for. Confirm the format: background → MP4, overlay → `--alpha`, frames → `--png-sequence`; short transitions also have `-5s` versions.
2. Pre-checks: `npm run lint`, `./render.sh check`, `git diff --check`.
3. Render without uploading so the files can be inspected: `REMOTION_UPLOAD=0 ./render.sh [--alpha|--png-sequence] <ID…>` (or `list <file>`, `select <spec>`, a group name).
4. Verify every output (reference.md): duration, size, fps, codec, pixel format; `-5s` is exactly 5.000000 s; MOVs are prores 4444 `yuva`; PNG frame counts.
5. For Adobe Stock, check MOV sizes against the 3.9 GB limit (rendering.md).
6. Report each ID with its path, result, size, and every render warning marked "affects output" or "harmless".
7. After the user confirms, `./render.sh upload` moves the files to Drive.

---
name: drive-maintenance
description: Maintain renders on Google Drive and in the output folder - upload leftovers, move renders after Studio folders were reorganized, and find misplaced or orphaned output folders. Use when the user asks to tidy, move, or sync renders on Drive.
---

# Drive maintenance

Drive changes need the user's approval for each step (the Claude Code guard asks).

1. **Leftovers in the output folder**: `./render.sh upload` moves them to `REMOTION_UPLOAD_REMOTE` (verified by checksum, local copy removed after success).
2. **After Studio folders changed**: `./render.sh migrate-layout` (dry run) lists every `<BaseId>/` folder that is not in its composition's current Studio folder, locally and on Drive. Show the list; after approval run `./render.sh migrate-layout --apply`. Drive moves are server-side, so file IDs, shortcuts, and shared links keep working.
3. **Orphans**: the dry run also lists folders of compositions that no longer exist; it never deletes them. Ask the user what to do.
4. **Rate limits**: Drive listings are slow and rate-limited (`RATE_LIMIT_EXCEEDED`). Do not repeat a listing right away; one dry run per change is enough.
5. **Large videos**: re-encoding to save Drive space is a separate, explicit request; delete an original only after its re-encoded copy is synced and the user agreed.
6. Report what moved, what was skipped (already present at the target), and what is left.

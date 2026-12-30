---
name: add-composition
description: Add a new composition family to this repository (template, schema, Studio registration, sample copy) and pass the repository checks. Use when asked to create a new background, text effect, transition, overlay, or UI composition.
---

# Add a composition family

Follow [composition-update-runbook.md](../../rules/composition-update-runbook.md) section B. Details and examples: [reference.md](./reference.md).

1. Read the design spec for the look in `.agents/design/` (index: `README.md`) and `catalog.md`, and pick the Studio group (`root-<category>.tsx`).
2. Create `src/<Category>/<Family>/<Family>Template.tsx` and `<family>.schema.ts` ([composition-schema-unification.md](../../rules/composition-schema-unification.md)).
3. Write sample copy only ([config-local.md](../../rules/config-local.md)); never edit `config/local/*.local.json`.
4. Register with `renderPatternFamily` or `renderComposition` in the right `<Folder>`, alphabetically.
5. Under 5 seconds: add the ID or prefix to `src/composition/duration-variants.json`.
6. Run `npm run lint`, `npm test`, `./render.sh check`, `git diff --check`. Check stills in Studio (`npm run dev`); do not render videos unless the user asks.
7. Report: Studio path, composition IDs, and the user's next step (add real copy to their local file, decide on export).

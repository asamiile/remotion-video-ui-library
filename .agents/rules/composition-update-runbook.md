---
description: Procedure for adding or updating compositions and patterns (shared by humans and agents)
alwaysApply: false
---

# Composition Update Runbook

## Terms

- **Family**: one template with its `.schema.ts`, registered as one Studio folder (e.g. `Text/Glow/NeonText`).
- **Pattern**: one entry of the family's `*Patterns` object. `renderPatternFamily` registers it as `<idPrefix><PatternKey with first letter capitalized>` (e.g. `pinkPulse` → `NeonText-PinkPulse`).
- **Sample copy / local copy**: see [config-local.md](./config-local.md).

## A. Add a pattern to an existing family

1. Add an entry to `*Patterns` in `src/<Category>/<Family>/<family>.schema.ts`. Reuse an existing pattern with a spread (`...basePattern`) and change only what differs.
2. If the pattern has on-screen copy, add the same key with the sample copy to `config/local/composition-text.example.json`.
3. Patterns whose key ends in `Jp` may use Japanese sample copy; all other patterns use English.
4. Run the checks in section D. The pattern renders and exports without any other change.

## B. Add a family

1. Read the design spec for the look in `.agents/design/` (index: `.agents/design/README.md`).
2. Create `src/<Category>/<Family>/<Family>Template.tsx` and `<family>.schema.ts` following [composition-schema-unification.md](./composition-schema-unification.md).
3. If users should be able to override its copy locally, add the family to `families` in `scripts/generate-composition-merged.cjs`, run `npm run generate:merged-composition`, add its key to `CompositionTextLocal` in `src/composition/composition-text-local.ts`, and add sample copy to `composition-text.example.json`.
4. Register it in `src/root-<category>.tsx` inside the right `<Folder>` (alphabetical among its siblings):
   - patterns: `renderPatternFamily({ patterns, idPrefix, Template, schema, durationInFrames })`
   - a single composition: `renderComposition({ id, Template, schema, props, durationInFrames })`
   - pass `width: 1080, height: 1920` for vertical versions.
   Both helpers wrap the component with the preview canvas and add the `-5s` version when the ID is listed in `src/composition/duration-variants.json`.
5. If the animation is shorter than 5 seconds, add the ID or prefix to `duration-variants.json` (see [repository.md](./repository.md#composition-duration)).
6. Run the checks in section D. Output folders, `render.sh` groups, and `./render.sh all` pick the family up from the Studio tree; nothing in `render.sh` changes.

## C. Locations (Location / MiniMap)

1. Add the location ID and `locationName` under `location` in `composition-text.example.json` (sample) — the user adds real ones to their local file.
2. For a MiniMap, add the same ID with latitude and longitude under `mapLocationPoints`; only IDs with both values are registered.

## D. Checks (run all of them)

```bash
npm run lint                 # eslint + tsc
npm run check:layout         # Studio folders: depth ≤ 3, alphabetical siblings
./render.sh check            # check:layout + every composition resolves to an output path (no rendering)
npm test                     # repository tests (tests/)
git diff --check
```

`./render.sh manifest` writes every composition with its output path to `out/.export/<run>/manifest.json`. For exporting, see [rendering.md](./rendering.md).

## E. Transparent backdrop (isolating causes)

- Preview canvas (`src/config/composition-canvas-preview.ts`, applied by `src/composition/with-canvas-preview.tsx`): only in Studio, or in renders with `--with-canvas-bg`.
- A composition's own background color (e.g. NeonText's `backgroundColor`): the template's `<AbsoluteFill style={{ backgroundColor }}>`, made transparent by `--transparent-bg` or `--alpha` (`REMOTION_TRANSPARENT_COMPOSITION_BACKDROP=1`).

## Related files

| Content | Path |
|---|---|
| Registration helpers | `src/helpers/composition-helpers.tsx`, `src/helpers/duration-variant-compositions.tsx` |
| Merged copy (generated) | `src/composition/composition-merged-*.ts`, `scripts/generate-composition-merged.cjs` |
| Copy types | `src/composition/composition-text-local.ts` |
| Render engine | `scripts/render-all.cjs`, `scripts/lib/runtime-compositions.cjs` |
| Render commands | `./render.sh help` |

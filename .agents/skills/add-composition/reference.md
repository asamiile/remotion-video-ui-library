# add-composition reference

## Registration examples (`src/root-<category>.tsx`)

```tsx
<Folder name="Overlay">
  <Folder name="ScanLine">
    {renderPatternFamily({
      patterns: mergedScanLinePatterns,      // or scanLinePatterns if not in generate-composition-merged.cjs
      idPrefix: "Background-ScanLine-",
      Template: ScanLineTemplate,
      schema: scanLineSchema,
      durationInFrames: scanLineDurationFrames,
    })}
  </Folder>
</Folder>
```

Single composition: `renderComposition({ id: "Burst", Template: BurstTemplate, schema: burstSchema, props: { ...defaultBurstProps }, durationInFrames: burstDurationFrames })`. Vertical: add `width: 1080, height: 1920` and a `Vertical` pattern key.

IDs: `idPrefix` + pattern key with the first letter capitalized. Background families use the `Background-` prefix. Never rename existing IDs.

## Local copy override (only if the family shows editable text)

1. Add `{ type: "pattern", file: "<Category>/<Family>/<family>.schema", export: "<family>Patterns", category: "<text|background|ui|other>" }` to `families` in `scripts/generate-composition-merged.cjs` (`localName` if the JSON key differs).
2. `npm run generate:merged-composition` and register `merged<Family>Patterns`.
3. Add `<family>Patterns?: Record<string, Record<string, unknown>>;` to `CompositionTextLocal` (`src/composition/composition-text-local.ts`).
4. Add sample copy under the same key in `config/local/composition-text.example.json` (tests check the key is typed).

## Checks that catch common mistakes

| Mistake | Caught by |
|---|---|
| Folder deeper than 3 or out of order | `npm run check:layout`, `npm test` |
| Schema without `*Patterns` / `*DurationFrames` | `npm test` (schema-conventions) |
| Example JSON key without a type | `npm test` (composition-copy) |
| Generated merged files stale | `npm test` (composition-copy) |
| Composition with no output folder | `./render.sh check` |
| Copyrighted or real-world sample copy, Japanese comments | git pre-commit |

## Shader compositions

Use `ShaderCanvas` (`src/helpers/shader/`), derive time from `useCurrentFrame()`, output premultiplied RGBA. Rendering always uses ANGLE; nothing to register. See [repository.md](../../rules/repository.md#webgl--shader-compositions).

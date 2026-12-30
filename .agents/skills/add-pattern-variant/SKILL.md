---
name: add-pattern-variant
description: Add color, copy, or layout variants (patterns) to an existing composition family, e.g. "add coral/sky/white versions of X" or "add a vertical version". Use for new entries in an existing *Patterns object.
---

# Add pattern variants

Follow [composition-update-runbook.md](../../rules/composition-update-runbook.md) section A.

1. Open the family's `<family>.schema.ts` and find the closest existing pattern.
2. Add each variant as `newKey: { ...closestPattern, changedField: value }`. Keep keys camelCase; `*Jp` keys may hold Japanese sample copy, all others English.
3. Colors follow the family's design spec in `.agents/design/` (palettes and color roles); do not invent palettes the spec rules out.
4. If the family is in `scripts/generate-composition-merged.cjs` and the variant has on-screen text, add the same key with sample copy to `config/local/composition-text.example.json`.
5. Vertical variants: register a second `renderPatternFamily` call with `width: 1080, height: 1920` if the family has none yet.
6. Run `npm run lint`, `npm test`, `./render.sh check`, `git diff --check`.
7. Report the new composition IDs (`<idPrefix><Key>`), e.g. `NeonText-CoralPulse`.

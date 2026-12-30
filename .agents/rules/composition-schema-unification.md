---
description: Standard file structure for new compositions: unified .schema.ts combining schema, types, duration, and defaults
alwaysApply: true
---

# Composition Schema Unification

Each component keeps its schema, types, duration constant, default props, and patterns in one `.schema.ts` file.

## Standard structure for each component

File: `src/<Category>/<Feature>/<component-name>.schema.ts`

```typescript
import { z } from "zod";
import { zColor } from "@remotion/zod-types";
// ... other imports as needed

// 1. Zod schema definition
export const componentSchema = z.object({
  prop1: z.string().default("default value"),
  prop2: z.number().min(0).max(100).default(50),
  // ... all props with sensible Zod validators and defaults
});

// 2. TypeScript type export
export type ComponentSchemaType = z.infer<typeof componentSchema>;

// 3. Duration constant (frames, typically at 30fps)
export const componentDurationFrames = 3000;

// 4. Default props (plain JS object matching schema)
export const defaultComponentProps = {
  prop1: "default value",
  prop2: 50,
  // ... copy all schema field defaults
} as const;

// 5. Pattern family (if multiple variants exist)
// Single variant (most common):
export const componentPatterns = {
  default: defaultComponentProps,
} as const;

// Multiple variants (e.g., CodeStream horizontal/vertical):
export const codeStreamPatterns = {
  horizontal: defaultCodeStreamHorizontalProps,
  vertical: defaultCodeStreamVerticalProps,
} as const;
```

## Key rules

- **File name:** `<component-name>.schema.ts` (kebab-case). Do not use `-schema.ts` / `-config.ts` names.
- **Patterns:** every schema file exports a `*Patterns` object. A single-variant component exports `{ default: defaultComponentProps }`; a multi-variant one lists every variant as a key.
- **Duration:** export it as an integer `*DurationFrames` constant, not inside the schema. Registration and scripts look for this name.
- **Default props:** declare them `as const`, with the same field names and order as the zod schema.
- Don't add re-export shims for old file paths.

## Wiring into the merged pattern files

1. Add the family to the `families` array in `scripts/generate-composition-merged.cjs`, with the path relative to `src/` and without `.ts`:
   ```js
   { type: "pattern", file: "Text/ComponentName/component-name.schema", export: "componentNamePatterns", category: "text" }
   ```
   If the local override key differs from the export name, also pass `localName`.
2. Run `npm run generate:merged-composition`.
3. Check that `src/composition/composition-merged-<category>.ts` exports `merged<ComponentName>Patterns`.

## Related

- [composition-update-runbook.md](./composition-update-runbook.md): the full add-a-family procedure.
- [config-local.md](./config-local.md): sample copy vs local copy.

# Repository Structure

## Directory layout

```
/src
  Root.tsx               … Imports the per-category registration files below
  root-<category>.tsx    … Registers compositions and the Studio <Folder> tree (text, background, effect, ui, other, onetake)
  Text/ Background/ Effects/ UI/ Loading/ Audio/ Map/ Intro/ Placeholder/ OneTake/ Logo/
                         … One folder per composition family: src/<Category>/<Family>/
  composition/           … Shared composition infrastructure (merging, duration variants, preview canvas)
  helpers/               … Shared utilities (fonts, shaders, text layers, registration helpers)
  config/                … Preview-canvas backdrop settings
/config/local            … Composition copy: example (committed) and local (personal); see config-local.md
/scripts                 … Render, merge-generation, check, and verify scripts
/loaders                 … Webpack loader that injects config/local copy at build time
/public                  … Static assets (audio, images)
render.sh                … Render entry point (see ./render.sh help)
remotion.config.ts       … Build configuration
```

## Studio folders and source folders

- Studio folders are declared in `src/root-<category>.tsx` and are at most 3 levels deep: `<Category>/<Group>/<Family>` (e.g. `Text/Glow/NeonText`, `Effect/Transition/ScanEchoTransition`). `npm run check:layout` enforces the depth and alphabetical order of sibling folders.
- Source folders are `src/<Category>/<Family>/`. The `<Group>` level (Glow, Glitch, Overlay, …) exists only in Studio. To find a family's source, search for its name under `src/`.
- Output folders follow the Studio tree automatically (`scripts/render-all.cjs` reads it at runtime). Moving a family to another Studio folder changes its output path; run `./render.sh migrate-layout` (dry run) and then `--apply` with the user's approval to move existing renders.
- Never change a Composition ID when reorganizing folders.

## Files of one family

```
src/<Category>/<Family>/
  <Family>Template.tsx      … The Remotion component
  <family>.schema.ts        … zod schema, defaults, *Patterns, *DurationFrames (see composition-schema-unification.md)
```

## Where a new family goes

| Location | Use for | Examples |
|---|---|---|
| `src/Text/<Family>/` | Text looks and text animation | `Text/NeonText/` |
| `src/Background/<Family>/` | Full-frame backgrounds, textures, overlays layered over footage | `Background/ScanLine/` |
| `src/Effects/<Group>/<Family>/` | Transitions and production effects | `Effects/Transition/ScanEchoTransition/` |
| `src/UI/<Family>/` | UI chrome mockups (panels, banners, frames) | `UI/WatchlistMatrixPanel/` |
| `src/Loading/<Family>/` | Loading indicators | `Loading/LoadingIcon/` |
| `src/<Feature>/` | A standalone feature with no siblings | `Intro/`, `Map/`, `Audio/` |
| `src/OneTake/`, `src/Logo/OneTake/` | Assets for the OneTake product only | `OneTake/Onboarding/` |

- If nothing fits, create a new category folder in both `src/` and the matching `root-<category>.tsx`; keep category names short and singular.
- Put anything generally reusable in a generic category, even if a client project was the trigger.
- `src/composition/` is shared infrastructure, not a place for compositions.
- Choose the Studio `<Group>` from the existing groups of that category; add a new group only when at least 3 families share it.

## Development notes

- Language: see AGENTS.md ("Language").
- Committed files must not contain copyright notices or markings (`©`, "Copyright", "All rights reserved", attribution lines), and code must not reference the work, video, article, tutorial, or project a composition was modeled on.
- On-screen copy rules (sample copy vs personal copy) are in [config-local.md](./config-local.md).
- The procedure for adding a composition or pattern is in [composition-update-runbook.md](./composition-update-runbook.md).
- **Still text over an animated background** (e.g. `Text/HazeBloomLeak/`, `Text/HalftoneDots/`) uses the shared text layer in `src/helpers/centered-text-layer.tsx`: spread `centeredTextFields` into the schema and `defaultCenteredTextProps` into the defaults, then render `<CenteredTextLayer {...textProps} />` above the background. Add new text options there, not in one composition. Text effects whose look comes from how the text itself is drawn (LedText, NeonText, TypewriterText, …) keep their own text props.
- `.claude/skills/<name>` are symlinks to `.agents/skills/<name>`; do not move either.

## WebGL / shader compositions

- Shader-based work uses three.js via `@remotion/three`. Draw full-frame fragment shaders with `ShaderCanvas` from `src/helpers/shader/` (auto-injects `uResolution` / `uTime` / `uFrame` / `vUv`); share GLSL snippets from `src/helpers/shader/glsl/`.
- Derive all animation from `useCurrentFrame()` and pass it as uniforms. Never use react-three-fiber's `useFrame`, or renders flicker.
- Transitions with padded (`-5s`) variants must pass time measured from the animation start (e.g. `animationFrame / fps`), not the built-in `uTime` (seconds since frame 0), or the base and `-5s` versions render different frames. Loops derive motion from `frame / durationInFrames` with `loopOffset` (`src/helpers/shader/glsl/noise.ts`).
- Clip-to-clip (blend) transitions take `fromSrc`/`toSrc` (path under `public/`, URL, or `""` for a built-in placeholder) via `mediaBlendFields` and render with `BlendShaderCanvas` (`src/helpers/shader/BlendShaderCanvas.tsx`); sample them in GLSL with `mediaSamplingGlsl`. Use `useCenteredTransition` for timing.
- Output premultiplied RGBA so `--alpha` / `--transparent-bg` exports keep transparency.
- Renders always launch Chrome with `--gl=angle` (`scripts/lib/runtime-compositions.cjs`); nothing needs to be registered per shader composition.

## Composition duration

- An animation shorter than 5 seconds (e.g. a short transition) gets two Compositions: the base-duration one with the unsuffixed ID, and an exactly-5-second one with `-5s` appended (150 frames at 30fps), e.g. `ScanEchoTransition-CyanSweep` / `ScanEchoTransition-CyanSweep-5s`. List the base ID or prefix in `src/composition/duration-variants.json`; `renderPatternFamily` / `renderComposition` then register both. Seconds and suffix are in `src/composition/duration-variant-config.json`.
- Keep the base duration as is; never extend it to reach 5 seconds. The `-5s` version keeps the animation speed and centers it with transparent margins.
- Both versions live in the same Studio folder and the same output folder.
- When props change the duration, `calculateMetadata` computes both durations (`src/helpers/duration-variant-compositions.tsx`).
- Every other Composition is at least 10 seconds long (`scripts/verify-duration-variants.cjs`).

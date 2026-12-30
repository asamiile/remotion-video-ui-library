#!/usr/bin/env node
/**
 * Auto-generates composition-merged-*.ts files split by category.
 *
 * This script reads the families array below and generates 4 separate files:
 * - composition-merged-text.ts
 * - composition-merged-background.ts
 * - composition-merged-ui.ts
 * - composition-merged-other.ts
 *
 * Each file is self-contained and imports only the helper functions it needs.
 */

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "src");
const COMPOSITION_DIR = path.join(SRC, "composition");

// ============================================================================
// Family definitions (order-controlled, with category assignment)
// ============================================================================

const families = [
  // Special: intro (goes to 'other')
  { type: "intro", file: "Intro/Intro/intro.schema", export: "defaultIntroProps", category: "other" },

  // Text compositions
  { type: "pattern", file: "Text/LedText/led-text.schema", export: "ledTextPatterns", category: "text" },
  { type: "pattern", file: "Text/NeonText/neon-text.schema", export: "neonTextPatterns", category: "text" },
  { type: "pattern", file: "Text/SlideInCaption/slide-in-caption.schema", export: "slideInCaptionPatterns", category: "text" },
  { type: "pattern", file: "Text/GlitchText/glitch-text.schema", export: "glitchTextPatterns", category: "text" },
  { type: "pattern", file: "Text/GlitchText/glitch-text-random.schema", export: "glitchTextRandomPatterns", category: "text" },
  { type: "pattern", file: "Text/WireText/wire-text.schema", export: "wireTextPatterns", category: "text" },
  { type: "pattern", file: "Text/NeonTextRainbow/neon-text-rainbow.schema", export: "neonTextRainbowPatterns", category: "text" },
  { type: "pattern", file: "Text/LightSweepText/light-sweep-text.schema", export: "lightSweepTextPatterns", category: "text" },
  { type: "pattern", file: "Text/DottedLineMarkerText/dotted-line-marker-text.schema", export: "dottedLineMarkerPatterns", localName: "dottedLineMarkerTextPatterns", category: "text" },
  { type: "pattern", file: "Text/TypewriterText/typewriter-text.schema", export: "typewriterTextPatterns", category: "text" },
  { type: "pattern", file: "Text/ShakeText/shake-text.schema", export: "shakeTextPatterns", category: "text" },
  { type: "pattern", file: "Text/ConfettiPopText/confetti-pop-text.schema", export: "confettiPopTextPatterns", category: "text" },
  { type: "pattern", file: "Text/CodeStream/code-stream.schema", export: "codeStreamPatterns", category: "text" },
  { type: "pattern", file: "Text/StackedRevealText/stacked-reveal-text.schema", export: "stackedRevealTextPatterns", category: "text" },
  { type: "pattern", file: "Text/TornNoteCaption/torn-note-caption.schema", export: "tornNoteCaptionPatterns", category: "text" },
  { type: "pattern", file: "Text/DistressedTitleCard/distressed-title-card.schema", export: "distressedTitleCardPatterns", category: "text" },
  { type: "pattern", file: "Text/SprayPaintText/spray-paint-text.schema", export: "sprayPaintTextPatterns", category: "text" },
  { type: "pattern", file: "Text/StampText/stamp-text.schema", export: "stampTextPatterns", category: "text" },
  { type: "pattern", file: "Text/GrungeText/grunge-text.schema", export: "grungeTextPatterns", category: "text" },
  { type: "pattern", file: "Text/ChromaticLogoText/chromatic-logo-text.schema", export: "chromaticLogoTextPatterns", category: "text" },
  { type: "pattern", file: "Text/RubyWordplayText/ruby-wordplay-text.schema", export: "rubyWordplayTextPatterns", category: "text" },
  { type: "pattern", file: "Text/PedigreeCreditText/pedigree-credit-text.schema", export: "pedigreeCreditTextPatterns", category: "text" },
  { type: "pattern", file: "Text/ChapterTitleCard/chapter-title-card.schema", export: "chapterTitleCardPatterns", category: "text" },
  { type: "pattern", file: "Text/DiegeticMaterialCredit/diegetic-material-credit.schema", export: "diegeticMaterialCreditPatterns", category: "text" },
  { type: "pattern", file: "Text/CinematicPresentsCredit/cinematic-presents-credit.schema", export: "cinematicPresentsCreditPatterns", category: "text" },
  { type: "pattern", file: "Text/InterviewQuestionCaption/interview-question-caption.schema", export: "interviewQuestionCaptionPatterns", category: "text" },
  { type: "pattern", file: "Text/AnnouncementEndCard/announcement-end-card.schema", export: "announcementEndCardPatterns", category: "text" },
  { type: "pattern", file: "Text/EmergingNoiseTitle/emerging-noise-title.schema", export: "emergingNoiseTitlePatterns", category: "text" },
  { type: "pattern", file: "Text/FocusPullCredit/focus-pull-credit.schema", export: "focusPullCreditPatterns", category: "text" },
  { type: "pattern", file: "Text/KerningRevealCredit/kerning-reveal-credit.schema", export: "kerningRevealCreditPatterns", category: "text" },
  { type: "pattern", file: "Text/FeatherWipeCredit/feather-wipe-credit.schema", export: "featherWipeCreditPatterns", category: "text" },
  { type: "pattern", file: "Text/ExposureFlashCredit/exposure-flash-credit.schema", export: "exposureFlashCreditPatterns", category: "text" },
  { type: "pattern", file: "Text/DepthDollyCredit/depth-dolly-credit.schema", export: "depthDollyCreditPatterns", category: "text" },
  { type: "pattern", file: "Text/SignalLockCredit/signal-lock-credit.schema", export: "signalLockCreditPatterns", category: "text" },
  { type: "pattern", file: "Text/HazeBloomLeak/haze-bloom-leak.schema", export: "hazeBloomLeakTextPatterns", category: "text" },
  { type: "pattern", file: "Text/HalftoneDots/halftone-dots.schema", export: "halftoneDotsTextPatterns", category: "text" },
  { type: "pattern", file: "Text/FlickerTitle/flicker-title.schema", export: "flickerTitlePatterns", category: "text" },
  { type: "pattern", file: "Text/TextGrid/text-grid.schema", export: "textGridPatterns", category: "text" },
  { type: "pattern", file: "Text/PunchCard/punch-card.schema", export: "punchCardPatterns", category: "text" },
  { type: "pattern", file: "Text/RetroTvText/retro-tv-text.schema", export: "retroTvTextPatterns", category: "text" },
  { type: "pattern", file: "Text/TvScreenText/tv-screen-text.schema", export: "tvScreenTextPatterns", category: "text" },
  { type: "pattern", file: "Text/KineticType/kinetic-type.schema", export: "kineticTypePatterns", category: "text" },
  { type: "pattern", file: "Text/DotMatrixSubtitle/dot-matrix-subtitle.schema", export: "dotMatrixSubtitlePatterns", category: "text" },
  { type: "pattern", file: "Text/HeadlineCounter/headline-counter.schema", export: "headlineCounterPatterns", category: "text" },
  { type: "pattern", file: "Text/WordSwapCard/word-swap-card.schema", export: "wordSwapCardPatterns", category: "text" },

  { type: "pattern", file: "Background/HalftoneDots/halftone-dots.schema", export: "halftoneDotsPatterns", category: "background" },

  // Background composition
  { type: "pattern", file: "Background/RandomLinesBackground/random-lines.schema", export: "randomLinesPatterns", localName: "randomLinesBackgroundPatterns", category: "background" },
  { type: "pattern", file: "Background/SegmentCounterWall/segment-counter-wall.schema", export: "segmentCounterWallPatterns", category: "background" },
  { type: "pattern", file: "Background/SparseGlyphField/sparse-glyph-field.schema", export: "sparseGlyphFieldPatterns", category: "background" },

  // UI compositions
  { type: "pattern", file: "UI/BattleCalloutBanner/battle-callout-banner.schema", export: "battleCalloutBannerPatterns", category: "ui" },
  { type: "pattern", file: "UI/AsymmetricStatusPanel/asymmetric-status-panel.schema", export: "asymmetricStatusPanelPatterns", category: "ui" },
  { type: "pattern", file: "UI/FramedFootageWindow/framed-footage-window.schema", export: "framedFootageWindowPatterns", category: "ui" },
  { type: "pattern", file: "UI/LowerThirdTopicLabel/lower-third-topic-label.schema", export: "lowerThirdTopicLabelPatterns", category: "ui" },
  { type: "pattern", file: "UI/CircularNeonLogoFrame/circular-neon-logo-frame.schema", export: "circularNeonLogoFramePatterns", category: "ui" },
  { type: "pattern", file: "UI/WaveAnnouncementBanner/wave-announcement-banner.schema", export: "waveAnnouncementBannerPatterns", category: "ui" },
  { type: "pattern", file: "UI/WatchlistMatrixPanel/watchlist-matrix-panel.schema", export: "watchlistMatrixPanelPatterns", category: "ui" },

  { type: "pattern", file: "Effects/Transition/DistressTransition/distress-transition.schema", export: "distressTransitionPatterns", category: "other" },
  { type: "pattern", file: "Effects/Transition/ScanEchoTransition/scan-echo-transition.schema", export: "scanEchoTransitionPatterns", category: "other" },

  // Other compositions
  { type: "pattern", file: "Loading/LoadingIcon/loading-icon.schema", export: "loadingIconPatterns", category: "other" },
  { type: "pattern", file: "Loading/DotsLoader/dots-loader.schema", export: "dotsLoaderPatterns", category: "other" },
  { type: "pattern", file: "Loading/ProgressBar/progress-bar.schema", export: "progressBarPatterns", category: "other" },
  { type: "pattern", file: "Loading/PulseCircle/pulse-circle.schema", export: "pulseCirclePatterns", category: "other" },
  { type: "pattern", file: "Loading/SkeletonScreen/skeleton-screen.schema", export: "skeletonScreenPatterns", category: "other" },
  { type: "pattern", file: "Loading/RadialSpinner/radial-spinner.schema", export: "radialSpinnerPatterns", category: "other" },
  { type: "pattern", file: "Loading/RadialGlowSpinner/radial-glow-spinner.schema", export: "radialGlowSpinnerPatterns", category: "other" },

  // Location & Map (go to 'other' since root-other.tsx uses them)
  // Note: these are not generated separately; they're built from Location keys
];

// ============================================================================
// Generate files by category
// ============================================================================

// Group families by category
const byCategory = {
  text: [],
  background: [],
  ui: [],
  other: [],
};

for (const family of families) {
  const cat = family.category || "other";
  byCategory[cat].push(family);
}

// Special handling: merge location/map handling into 'text' category (Location is a Text composition)
byCategory.text.push({
  type: "locationAndMap",
  category: "text",
});

// Validation
for (const family of families) {
  if (family.type === "intro" || family.type === "pattern") {
    const fullPath = path.join(SRC, family.file + ".ts");
    if (!fs.existsSync(fullPath)) {
      throw new Error(`File not found: ${fullPath}`);
    }
  }
}

// Generate each category file
function generateCategoryFile(categoryName, categorizedFamilies) {
  const imports = [];
  const exportLines = [];
  const needsLocationHelper = false;

  // Collect imports
  for (const family of categorizedFamilies) {
    if (family.type === "intro" || family.type === "pattern") {
      const importPath = `../${family.file}`;
      imports.push(`import { ${family.export} } from "${importPath}";`);
    }
  }

  // Add merge helpers import if any pattern exists
  const hasPattern = categorizedFamilies.some(f => f.type === "pattern");
  const hasIntro = categorizedFamilies.some(f => f.type === "intro");
  const hasLocationAndMap = categorizedFamilies.some(f => f.type === "locationAndMap");

  if (hasPattern || hasIntro || hasLocationAndMap) {
    const helperImports = [];
    if (hasPattern || hasIntro) {
      helperImports.push("getEffectiveCompositionText");
      helperImports.push("shallowMergePatternRecord");
    }
    if (hasLocationAndMap) {
      helperImports.push("buildLocationConfigsFromCompositionKeys");
      helperImports.push("buildMapLocationPointsFromCompositionKeys");
      helperImports.push("getLocationCompositionKeys");
    }

    imports.push(
      `import {
  ${helperImports.join(",\n  ")},
} from "./merge-composition-local";`
    );
  }

  // Local setup
  const localSetup = [];
  if (hasPattern || hasIntro) {
    localSetup.push("const local = getEffectiveCompositionText();");
  }
  if (hasLocationAndMap) {
    if (!localSetup.length) {
      localSetup.push("const local = getEffectiveCompositionText();");
    }
    localSetup.push("const locationCompositionKeys = getLocationCompositionKeys();");
  }

  // Generate exports
  for (const family of categorizedFamilies) {
    if (family.type === "intro") {
      exportLines.push("export const mergedDefaultIntroProps = {");
      exportLines.push("  ...defaultIntroProps,");
      exportLines.push("  ...local.intro,");
      exportLines.push("};");
      exportLines.push("");
    } else if (family.type === "pattern") {
      const identifier = family.export.replace(/Patterns$/, "");
      const localName = family.localName || identifier + "Patterns";
      const mergedName = `merged${identifier.charAt(0).toUpperCase() + identifier.slice(1)}Patterns`;

      exportLines.push(`export const ${mergedName} = shallowMergePatternRecord(`);
      exportLines.push(`  ${family.export},`);
      exportLines.push(`  local.${localName},`);
      exportLines.push(`) as typeof ${family.export};`);
      exportLines.push("");
    } else if (family.type === "locationAndMap") {
      // Location and Map exports
      exportLines.push("export const mergedLocationConfigs =");
      exportLines.push("  buildLocationConfigsFromCompositionKeys(local, locationCompositionKeys);");
      exportLines.push("");
      exportLines.push("export const mergedMapLocationPoints =");
      exportLines.push("  buildMapLocationPointsFromCompositionKeys(local, locationCompositionKeys);");
      exportLines.push("");
    }
  }

  const output = [
    ...imports,
    ...localSetup.map(line => line),
    "",
    ...exportLines,
  ].filter(line => line !== undefined).join("\n");

  return output + "\n";
}

// Write files
const categories = ["text", "background", "ui", "other"];

for (const cat of categories) {
  if (byCategory[cat].length > 0) {
    const filename = `composition-merged-${cat}.ts`;
    const filepath = path.join(COMPOSITION_DIR, filename);
    const content = generateCategoryFile(cat, byCategory[cat]);
    fs.writeFileSync(filepath, content, "utf8");
    console.error(`✅ Generated ${filename}`);
  }
}

console.error("✅ All composition-merged-*.ts files generated");

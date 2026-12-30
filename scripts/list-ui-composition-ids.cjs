// UI composition IDs (uses the same capPattern as Root.tsx). Enumerated
// from each .schema.ts, the same approach as list-text-composition-ids.cjs.
const path = require("node:path");
const { capPattern, requirePatternKeys } = require("./lib/ts-config-ast.cjs");

const root = path.join(__dirname, "..");

const families = [
  {
    idPrefix: "BattleCalloutBanner",
    file: "src/UI/BattleCalloutBanner/battle-callout-banner.schema.ts",
    exportName: "battleCalloutBannerPatterns",
  },
  {
    idPrefix: "AsymmetricStatusPanel",
    file: "src/UI/AsymmetricStatusPanel/asymmetric-status-panel.schema.ts",
    exportName: "asymmetricStatusPanelPatterns",
  },
  {
    idPrefix: "FramedFootageWindow",
    file: "src/UI/FramedFootageWindow/framed-footage-window.schema.ts",
    exportName: "framedFootageWindowPatterns",
  },
  {
    idPrefix: "LowerThirdTopicLabel",
    file: "src/UI/LowerThirdTopicLabel/lower-third-topic-label.schema.ts",
    exportName: "lowerThirdTopicLabelPatterns",
  },
  {
    idPrefix: "CircularNeonLogoFrame",
    file: "src/UI/CircularNeonLogoFrame/circular-neon-logo-frame.schema.ts",
    exportName: "circularNeonLogoFramePatterns",
  },
  {
    idPrefix: "WaveAnnouncementBanner",
    file: "src/UI/WaveAnnouncementBanner/wave-announcement-banner.schema.ts",
    exportName: "waveAnnouncementBannerPatterns",
  },
  {idPrefix: "RadialAnalysisHUD", file: "src/UI/RadialAnalysisHUD/radial-analysis-hud.schema.ts", exportName: "radialAnalysisHUDPatterns"},
  {idPrefix: "SplitScreenEcho", file: "src/UI/SplitScreenEcho/split-screen-echo.schema.ts", exportName: "splitScreenEchoPatterns"},
  {idPrefix:"ParallaxAnalysisStack",file:"src/UI/ParallaxAnalysisStack/parallax-analysis-stack.schema.ts",exportName:"parallaxAnalysisStackPatterns"},
  {idPrefix: "WatchlistMatrixPanel", file: "src/UI/WatchlistMatrixPanel/watchlist-matrix-panel.schema.ts", exportName: "watchlistMatrixPanelPatterns"},
];

for (const fam of families) {
  const full = path.join(root, fam.file);
  const keys = requirePatternKeys(full, fam.exportName);
  for (const patternId of keys) {
    process.stdout.write(`${fam.idPrefix}-${capPattern(patternId)}\n`);
  }
}

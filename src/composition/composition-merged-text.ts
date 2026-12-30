import { ledTextPatterns } from "../Text/LedText/led-text.schema";
import { neonTextPatterns } from "../Text/NeonText/neon-text.schema";
import { slideInCaptionPatterns } from "../Text/SlideInCaption/slide-in-caption.schema";
import { glitchTextPatterns } from "../Text/GlitchText/glitch-text.schema";
import { glitchTextRandomPatterns } from "../Text/GlitchText/glitch-text-random.schema";
import { wireTextPatterns } from "../Text/WireText/wire-text.schema";
import { neonTextRainbowPatterns } from "../Text/NeonTextRainbow/neon-text-rainbow.schema";
import { lightSweepTextPatterns } from "../Text/LightSweepText/light-sweep-text.schema";
import { dottedLineMarkerPatterns } from "../Text/DottedLineMarkerText/dotted-line-marker-text.schema";
import { typewriterTextPatterns } from "../Text/TypewriterText/typewriter-text.schema";
import { shakeTextPatterns } from "../Text/ShakeText/shake-text.schema";
import { confettiPopTextPatterns } from "../Text/ConfettiPopText/confetti-pop-text.schema";
import { codeStreamPatterns } from "../Text/CodeStream/code-stream.schema";
import { stackedRevealTextPatterns } from "../Text/StackedRevealText/stacked-reveal-text.schema";
import { tornNoteCaptionPatterns } from "../Text/TornNoteCaption/torn-note-caption.schema";
import { distressedTitleCardPatterns } from "../Text/DistressedTitleCard/distressed-title-card.schema";
import { sprayPaintTextPatterns } from "../Text/SprayPaintText/spray-paint-text.schema";
import { stampTextPatterns } from "../Text/StampText/stamp-text.schema";
import { grungeTextPatterns } from "../Text/GrungeText/grunge-text.schema";
import { chromaticLogoTextPatterns } from "../Text/ChromaticLogoText/chromatic-logo-text.schema";
import { rubyWordplayTextPatterns } from "../Text/RubyWordplayText/ruby-wordplay-text.schema";
import { pedigreeCreditTextPatterns } from "../Text/PedigreeCreditText/pedigree-credit-text.schema";
import { chapterTitleCardPatterns } from "../Text/ChapterTitleCard/chapter-title-card.schema";
import { diegeticMaterialCreditPatterns } from "../Text/DiegeticMaterialCredit/diegetic-material-credit.schema";
import { cinematicPresentsCreditPatterns } from "../Text/CinematicPresentsCredit/cinematic-presents-credit.schema";
import { interviewQuestionCaptionPatterns } from "../Text/InterviewQuestionCaption/interview-question-caption.schema";
import { announcementEndCardPatterns } from "../Text/AnnouncementEndCard/announcement-end-card.schema";
import { emergingNoiseTitlePatterns } from "../Text/EmergingNoiseTitle/emerging-noise-title.schema";
import { focusPullCreditPatterns } from "../Text/FocusPullCredit/focus-pull-credit.schema";
import { kerningRevealCreditPatterns } from "../Text/KerningRevealCredit/kerning-reveal-credit.schema";
import { featherWipeCreditPatterns } from "../Text/FeatherWipeCredit/feather-wipe-credit.schema";
import { exposureFlashCreditPatterns } from "../Text/ExposureFlashCredit/exposure-flash-credit.schema";
import { depthDollyCreditPatterns } from "../Text/DepthDollyCredit/depth-dolly-credit.schema";
import { signalLockCreditPatterns } from "../Text/SignalLockCredit/signal-lock-credit.schema";
import { hazeBloomLeakTextPatterns } from "../Text/HazeBloomLeak/haze-bloom-leak.schema";
import { halftoneDotsTextPatterns } from "../Text/HalftoneDots/halftone-dots.schema";
import { flickerTitlePatterns } from "../Text/FlickerTitle/flicker-title.schema";
import { textGridPatterns } from "../Text/TextGrid/text-grid.schema";
import { punchCardPatterns } from "../Text/PunchCard/punch-card.schema";
import { retroTvTextPatterns } from "../Text/RetroTvText/retro-tv-text.schema";
import { tvScreenTextPatterns } from "../Text/TvScreenText/tv-screen-text.schema";
import { kineticTypePatterns } from "../Text/KineticType/kinetic-type.schema";
import { dotMatrixSubtitlePatterns } from "../Text/DotMatrixSubtitle/dot-matrix-subtitle.schema";
import { headlineCounterPatterns } from "../Text/HeadlineCounter/headline-counter.schema";
import { wordSwapCardPatterns } from "../Text/WordSwapCard/word-swap-card.schema";
import {
  getEffectiveCompositionText,
  shallowMergePatternRecord,
  buildLocationConfigsFromCompositionKeys,
  buildMapLocationPointsFromCompositionKeys,
  getLocationCompositionKeys,
} from "./merge-composition-local";
const local = getEffectiveCompositionText();
const locationCompositionKeys = getLocationCompositionKeys();

export const mergedLedTextPatterns = shallowMergePatternRecord(
  ledTextPatterns,
  local.ledTextPatterns,
) as typeof ledTextPatterns;

export const mergedNeonTextPatterns = shallowMergePatternRecord(
  neonTextPatterns,
  local.neonTextPatterns,
) as typeof neonTextPatterns;

export const mergedSlideInCaptionPatterns = shallowMergePatternRecord(
  slideInCaptionPatterns,
  local.slideInCaptionPatterns,
) as typeof slideInCaptionPatterns;

export const mergedGlitchTextPatterns = shallowMergePatternRecord(
  glitchTextPatterns,
  local.glitchTextPatterns,
) as typeof glitchTextPatterns;

export const mergedGlitchTextRandomPatterns = shallowMergePatternRecord(
  glitchTextRandomPatterns,
  local.glitchTextRandomPatterns,
) as typeof glitchTextRandomPatterns;

export const mergedWireTextPatterns = shallowMergePatternRecord(
  wireTextPatterns,
  local.wireTextPatterns,
) as typeof wireTextPatterns;

export const mergedNeonTextRainbowPatterns = shallowMergePatternRecord(
  neonTextRainbowPatterns,
  local.neonTextRainbowPatterns,
) as typeof neonTextRainbowPatterns;

export const mergedLightSweepTextPatterns = shallowMergePatternRecord(
  lightSweepTextPatterns,
  local.lightSweepTextPatterns,
) as typeof lightSweepTextPatterns;

export const mergedDottedLineMarkerPatterns = shallowMergePatternRecord(
  dottedLineMarkerPatterns,
  local.dottedLineMarkerTextPatterns,
) as typeof dottedLineMarkerPatterns;

export const mergedTypewriterTextPatterns = shallowMergePatternRecord(
  typewriterTextPatterns,
  local.typewriterTextPatterns,
) as typeof typewriterTextPatterns;

export const mergedShakeTextPatterns = shallowMergePatternRecord(
  shakeTextPatterns,
  local.shakeTextPatterns,
) as typeof shakeTextPatterns;

export const mergedConfettiPopTextPatterns = shallowMergePatternRecord(
  confettiPopTextPatterns,
  local.confettiPopTextPatterns,
) as typeof confettiPopTextPatterns;

export const mergedCodeStreamPatterns = shallowMergePatternRecord(
  codeStreamPatterns,
  local.codeStreamPatterns,
) as typeof codeStreamPatterns;

export const mergedStackedRevealTextPatterns = shallowMergePatternRecord(
  stackedRevealTextPatterns,
  local.stackedRevealTextPatterns,
) as typeof stackedRevealTextPatterns;

export const mergedTornNoteCaptionPatterns = shallowMergePatternRecord(
  tornNoteCaptionPatterns,
  local.tornNoteCaptionPatterns,
) as typeof tornNoteCaptionPatterns;

export const mergedDistressedTitleCardPatterns = shallowMergePatternRecord(
  distressedTitleCardPatterns,
  local.distressedTitleCardPatterns,
) as typeof distressedTitleCardPatterns;

export const mergedSprayPaintTextPatterns = shallowMergePatternRecord(
  sprayPaintTextPatterns,
  local.sprayPaintTextPatterns,
) as typeof sprayPaintTextPatterns;

export const mergedStampTextPatterns = shallowMergePatternRecord(
  stampTextPatterns,
  local.stampTextPatterns,
) as typeof stampTextPatterns;

export const mergedGrungeTextPatterns = shallowMergePatternRecord(
  grungeTextPatterns,
  local.grungeTextPatterns,
) as typeof grungeTextPatterns;

export const mergedChromaticLogoTextPatterns = shallowMergePatternRecord(
  chromaticLogoTextPatterns,
  local.chromaticLogoTextPatterns,
) as typeof chromaticLogoTextPatterns;

export const mergedRubyWordplayTextPatterns = shallowMergePatternRecord(
  rubyWordplayTextPatterns,
  local.rubyWordplayTextPatterns,
) as typeof rubyWordplayTextPatterns;

export const mergedPedigreeCreditTextPatterns = shallowMergePatternRecord(
  pedigreeCreditTextPatterns,
  local.pedigreeCreditTextPatterns,
) as typeof pedigreeCreditTextPatterns;

export const mergedChapterTitleCardPatterns = shallowMergePatternRecord(
  chapterTitleCardPatterns,
  local.chapterTitleCardPatterns,
) as typeof chapterTitleCardPatterns;

export const mergedDiegeticMaterialCreditPatterns = shallowMergePatternRecord(
  diegeticMaterialCreditPatterns,
  local.diegeticMaterialCreditPatterns,
) as typeof diegeticMaterialCreditPatterns;

export const mergedCinematicPresentsCreditPatterns = shallowMergePatternRecord(
  cinematicPresentsCreditPatterns,
  local.cinematicPresentsCreditPatterns,
) as typeof cinematicPresentsCreditPatterns;

export const mergedInterviewQuestionCaptionPatterns = shallowMergePatternRecord(
  interviewQuestionCaptionPatterns,
  local.interviewQuestionCaptionPatterns,
) as typeof interviewQuestionCaptionPatterns;

export const mergedAnnouncementEndCardPatterns = shallowMergePatternRecord(
  announcementEndCardPatterns,
  local.announcementEndCardPatterns,
) as typeof announcementEndCardPatterns;

export const mergedEmergingNoiseTitlePatterns = shallowMergePatternRecord(
  emergingNoiseTitlePatterns,
  local.emergingNoiseTitlePatterns,
) as typeof emergingNoiseTitlePatterns;

export const mergedFocusPullCreditPatterns = shallowMergePatternRecord(
  focusPullCreditPatterns,
  local.focusPullCreditPatterns,
) as typeof focusPullCreditPatterns;

export const mergedKerningRevealCreditPatterns = shallowMergePatternRecord(
  kerningRevealCreditPatterns,
  local.kerningRevealCreditPatterns,
) as typeof kerningRevealCreditPatterns;

export const mergedFeatherWipeCreditPatterns = shallowMergePatternRecord(
  featherWipeCreditPatterns,
  local.featherWipeCreditPatterns,
) as typeof featherWipeCreditPatterns;

export const mergedExposureFlashCreditPatterns = shallowMergePatternRecord(
  exposureFlashCreditPatterns,
  local.exposureFlashCreditPatterns,
) as typeof exposureFlashCreditPatterns;

export const mergedDepthDollyCreditPatterns = shallowMergePatternRecord(
  depthDollyCreditPatterns,
  local.depthDollyCreditPatterns,
) as typeof depthDollyCreditPatterns;

export const mergedSignalLockCreditPatterns = shallowMergePatternRecord(
  signalLockCreditPatterns,
  local.signalLockCreditPatterns,
) as typeof signalLockCreditPatterns;

export const mergedHazeBloomLeakTextPatterns = shallowMergePatternRecord(
  hazeBloomLeakTextPatterns,
  local.hazeBloomLeakTextPatterns,
) as typeof hazeBloomLeakTextPatterns;

export const mergedHalftoneDotsTextPatterns = shallowMergePatternRecord(
  halftoneDotsTextPatterns,
  local.halftoneDotsTextPatterns,
) as typeof halftoneDotsTextPatterns;

export const mergedFlickerTitlePatterns = shallowMergePatternRecord(
  flickerTitlePatterns,
  local.flickerTitlePatterns,
) as typeof flickerTitlePatterns;

export const mergedTextGridPatterns = shallowMergePatternRecord(
  textGridPatterns,
  local.textGridPatterns,
) as typeof textGridPatterns;

export const mergedPunchCardPatterns = shallowMergePatternRecord(
  punchCardPatterns,
  local.punchCardPatterns,
) as typeof punchCardPatterns;

export const mergedRetroTvTextPatterns = shallowMergePatternRecord(
  retroTvTextPatterns,
  local.retroTvTextPatterns,
) as typeof retroTvTextPatterns;

export const mergedTvScreenTextPatterns = shallowMergePatternRecord(
  tvScreenTextPatterns,
  local.tvScreenTextPatterns,
) as typeof tvScreenTextPatterns;

export const mergedKineticTypePatterns = shallowMergePatternRecord(
  kineticTypePatterns,
  local.kineticTypePatterns,
) as typeof kineticTypePatterns;

export const mergedDotMatrixSubtitlePatterns = shallowMergePatternRecord(
  dotMatrixSubtitlePatterns,
  local.dotMatrixSubtitlePatterns,
) as typeof dotMatrixSubtitlePatterns;

export const mergedHeadlineCounterPatterns = shallowMergePatternRecord(
  headlineCounterPatterns,
  local.headlineCounterPatterns,
) as typeof headlineCounterPatterns;

export const mergedWordSwapCardPatterns = shallowMergePatternRecord(
  wordSwapCardPatterns,
  local.wordSwapCardPatterns,
) as typeof wordSwapCardPatterns;

export const mergedLocationConfigs =
  buildLocationConfigsFromCompositionKeys(local, locationCompositionKeys);

export const mergedMapLocationPoints =
  buildMapLocationPointsFromCompositionKeys(local, locationCompositionKeys);


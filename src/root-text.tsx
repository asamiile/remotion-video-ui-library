import { minimumCompositionFrames } from "./composition/composition-duration";
import { Composition, Folder } from "remotion";
import { CodeStreamTemplate } from "./Text/CodeStream/CodeStreamTemplate";
import { codeStreamSchema } from "./Text/CodeStream/code-stream.schema";
import {
  defaultCodeStreamHorizontalProps,
  defaultCodeStreamVerticalProps,
} from "./Text/CodeStream/code-stream.schema";
import { LocationTemplate } from "./Text/Location/LocationTemplate";
import { locationSchema } from "./Text/Location/location.schema";
import { defaultLocationProps } from "./Text/Location/location.schema";
import { LedTextTemplate } from "./Text/LedText/LedTextTemplate";
import { ledTextSchema } from "./Text/LedText/led-text.schema";
import { NeonTextTemplate } from "./Text/NeonText/NeonTextTemplate";
import { neonTextSchema } from "./Text/NeonText/neon-text.schema";
import { SlideInCaptionTemplate } from "./Text/SlideInCaption/SlideInCaptionTemplate";
import { slideInCaptionSchema } from "./Text/SlideInCaption/slide-in-caption.schema";
import { slideInCaptionDurationFrames } from "./Text/SlideInCaption/slide-in-caption.schema";
import { GlitchTextTemplate } from "./Text/GlitchText/GlitchTextTemplate";
import { glitchTextSchema } from "./Text/GlitchText/glitch-text.schema";
import { glitchTextDurationFrames } from "./Text/GlitchText/glitch-text.schema";
import { GlitchTextRandomTemplate } from "./Text/GlitchText/GlitchTextRandomTemplate";
import { glitchTextRandomSchema } from "./Text/GlitchText/glitch-text-random.schema";
import { glitchTextRandomDurationFrames } from "./Text/GlitchText/glitch-text-random.schema";
import { WireTextTemplate } from "./Text/WireText/WireTextTemplate";
import { wireTextSchema } from "./Text/WireText/wire-text.schema";
import { wireTextDurationFrames } from "./Text/WireText/wire-text.schema";
import { NeonTextRainbowTemplate } from "./Text/NeonTextRainbow/NeonTextRainbowTemplate";
import { neonTextRainbowSchema } from "./Text/NeonTextRainbow/neon-text-rainbow.schema";
import { neonTextRainbowDurationFrames } from "./Text/NeonTextRainbow/neon-text-rainbow.schema";
import { LightSweepTextTemplate } from "./Text/LightSweepText/LightSweepTextTemplate";
import { lightSweepTextSchema } from "./Text/LightSweepText/light-sweep-text.schema";
import { lightSweepTextDurationFrames } from "./Text/LightSweepText/light-sweep-text.schema";
import { DottedLineMarkerText } from "./Text/DottedLineMarkerText/DottedLineMarkerText";
import { dottedLineMarkerTextSchema, dottedLineMarkerTextDurationFrames } from "./Text/DottedLineMarkerText/dotted-line-marker-text.schema";
import { DottedLineMarkerTextTransitionTemplate } from "./Text/DottedLineMarkerText/DottedLineMarkerTextTransitionTemplate";
import {
  dottedLineMarkerTextTransitionSchema,
  dottedLineMarkerTextTransitionDurationFrames,
  defaultDottedLineMarkerTextTransitionProps,
} from "./Text/DottedLineMarkerText/dotted-line-marker-text-transition.schema";
import { TypewriterTextTemplate } from "./Text/TypewriterText/TypewriterTextTemplate";
import { typewriterTextSchema, typewriterTextDurationFrames } from "./Text/TypewriterText/typewriter-text.schema";
import { ShakeTextTemplate } from "./Text/ShakeText/ShakeTextTemplate";
import { shakeTextSchema } from "./Text/ShakeText/shake-text.schema";
import { shakeTextDurationFrames } from "./Text/ShakeText/shake-text.schema";
import { ConfettiPopTextTemplate } from "./Text/ConfettiPopText/ConfettiPopTextTemplate";
import { confettiPopTextSchema } from "./Text/ConfettiPopText/confetti-pop-text.schema";
import { confettiPopTextDurationFrames } from "./Text/ConfettiPopText/confetti-pop-text.schema";
import { FlickerTitleTemplate } from "./Text/FlickerTitle/FlickerTitleTemplate";
import { flickerTitleDurationFrames, flickerTitleSchema } from "./Text/FlickerTitle/flicker-title.schema";
import { StackedRevealTextTemplate } from "./Text/StackedRevealText/StackedRevealTextTemplate";
import { stackedRevealTextSchema } from "./Text/StackedRevealText/stacked-reveal-text.schema";
import { stackedRevealTextDurationFrames } from "./Text/StackedRevealText/stacked-reveal-text.schema";
import { TornNoteCaptionTemplate } from "./Text/TornNoteCaption/TornNoteCaptionTemplate";
import { tornNoteCaptionSchema } from "./Text/TornNoteCaption/torn-note-caption.schema";
import { tornNoteCaptionDurationFrames } from "./Text/TornNoteCaption/torn-note-caption.schema";
import { DistressedTitleCardTemplate } from "./Text/DistressedTitleCard/DistressedTitleCardTemplate";
import { distressedTitleCardSchema } from "./Text/DistressedTitleCard/distressed-title-card.schema";
import { distressedTitleCardDurationFrames } from "./Text/DistressedTitleCard/distressed-title-card.schema";
import { SprayPaintTextTemplate } from "./Text/SprayPaintText/SprayPaintTextTemplate";
import { sprayPaintTextSchema } from "./Text/SprayPaintText/spray-paint-text.schema";
import { sprayPaintTextDurationFrames } from "./Text/SprayPaintText/spray-paint-text.schema";
import { StampTextTemplate } from "./Text/StampText/StampTextTemplate";
import { stampTextDurationFrames, stampTextSchema } from "./Text/StampText/stamp-text.schema";
import { GrungeTextTemplate } from "./Text/GrungeText/GrungeTextTemplate";
import { grungeTextDurationFrames, grungeTextSchema } from "./Text/GrungeText/grunge-text.schema";
import { ChromaticLogoTextTemplate } from "./Text/ChromaticLogoText/ChromaticLogoTextTemplate";
import { chromaticLogoTextSchema } from "./Text/ChromaticLogoText/chromatic-logo-text.schema";
import { chromaticLogoTextDurationFrames } from "./Text/ChromaticLogoText/chromatic-logo-text.schema";
import { RubyWordplayTextTemplate } from "./Text/RubyWordplayText/RubyWordplayTextTemplate";
import { rubyWordplayTextSchema } from "./Text/RubyWordplayText/ruby-wordplay-text.schema";
import { rubyWordplayTextDurationFrames } from "./Text/RubyWordplayText/ruby-wordplay-text.schema";
import { PedigreeCreditTextTemplate } from "./Text/PedigreeCreditText/PedigreeCreditTextTemplate";
import { pedigreeCreditTextSchema } from "./Text/PedigreeCreditText/pedigree-credit-text.schema";
import { pedigreeCreditTextDurationFrames } from "./Text/PedigreeCreditText/pedigree-credit-text.schema";
import { ChapterTitleCardTemplate } from "./Text/ChapterTitleCard/ChapterTitleCardTemplate";
import { chapterTitleCardSchema } from "./Text/ChapterTitleCard/chapter-title-card.schema";
import { chapterTitleCardDurationFrames } from "./Text/ChapterTitleCard/chapter-title-card.schema";
import { DiegeticMaterialCreditTemplate } from "./Text/DiegeticMaterialCredit/DiegeticMaterialCreditTemplate";
import { diegeticMaterialCreditSchema } from "./Text/DiegeticMaterialCredit/diegetic-material-credit.schema";
import { diegeticMaterialCreditDurationFrames } from "./Text/DiegeticMaterialCredit/diegetic-material-credit.schema";
import { CinematicPresentsCreditTemplate } from "./Text/CinematicPresentsCredit/CinematicPresentsCreditTemplate";
import { cinematicPresentsCreditSchema } from "./Text/CinematicPresentsCredit/cinematic-presents-credit.schema";
import { InterviewQuestionCaptionTemplate } from "./Text/InterviewQuestionCaption/InterviewQuestionCaptionTemplate";
import { interviewQuestionCaptionSchema } from "./Text/InterviewQuestionCaption/interview-question-caption.schema";
import { interviewQuestionCaptionDurationFrames } from "./Text/InterviewQuestionCaption/interview-question-caption.schema";
import { AnnouncementEndCardTemplate } from "./Text/AnnouncementEndCard/AnnouncementEndCardTemplate";
import { announcementEndCardSchema } from "./Text/AnnouncementEndCard/announcement-end-card.schema";
import { announcementEndCardDurationFrames } from "./Text/AnnouncementEndCard/announcement-end-card.schema";
import { EmergingNoiseTitleTemplate } from "./Text/EmergingNoiseTitle/EmergingNoiseTitleTemplate";
import { emergingNoiseTitleSchema } from "./Text/EmergingNoiseTitle/emerging-noise-title.schema";
import { emergingNoiseTitleDurationFrames } from "./Text/EmergingNoiseTitle/emerging-noise-title.schema";
import { FocusPullCreditTemplate } from "./Text/FocusPullCredit/FocusPullCreditTemplate";
import { focusPullCreditSchema } from "./Text/FocusPullCredit/focus-pull-credit.schema";
import { focusPullCreditDurationFrames } from "./Text/FocusPullCredit/focus-pull-credit.schema";
import { KerningRevealCreditTemplate } from "./Text/KerningRevealCredit/KerningRevealCreditTemplate";
import { kerningRevealCreditSchema } from "./Text/KerningRevealCredit/kerning-reveal-credit.schema";
import { kerningRevealCreditDurationFrames } from "./Text/KerningRevealCredit/kerning-reveal-credit.schema";
import { FeatherWipeCreditTemplate } from "./Text/FeatherWipeCredit/FeatherWipeCreditTemplate";
import { featherWipeCreditSchema } from "./Text/FeatherWipeCredit/feather-wipe-credit.schema";
import { featherWipeCreditDurationFrames } from "./Text/FeatherWipeCredit/feather-wipe-credit.schema";
import { ExposureFlashCreditTemplate } from "./Text/ExposureFlashCredit/ExposureFlashCreditTemplate";
import { exposureFlashCreditSchema } from "./Text/ExposureFlashCredit/exposure-flash-credit.schema";
import { exposureFlashCreditDurationFrames } from "./Text/ExposureFlashCredit/exposure-flash-credit.schema";
import { DepthDollyCreditTemplate } from "./Text/DepthDollyCredit/DepthDollyCreditTemplate";
import { depthDollyCreditSchema } from "./Text/DepthDollyCredit/depth-dolly-credit.schema";
import { depthDollyCreditDurationFrames } from "./Text/DepthDollyCredit/depth-dolly-credit.schema";
import { SignalLockCreditTemplate } from "./Text/SignalLockCredit/SignalLockCreditTemplate";
import { signalLockCreditSchema } from "./Text/SignalLockCredit/signal-lock-credit.schema";
import { signalLockCreditDurationFrames } from "./Text/SignalLockCredit/signal-lock-credit.schema";
import { HazeBloomLeakTextTemplate } from "./Text/HazeBloomLeak/HazeBloomLeakTemplate";
import { hazeBloomLeakTextDurationFrames, hazeBloomLeakTextSchema } from "./Text/HazeBloomLeak/haze-bloom-leak.schema";
import { HalftoneDotsTextTemplate } from "./Text/HalftoneDots/HalftoneDotsTemplate";
import { halftoneDotsTextDurationFrames, halftoneDotsTextSchema } from "./Text/HalftoneDots/halftone-dots.schema";
import { TextGridTemplate } from "./Text/TextGrid/TextGridTemplate";
import { textGridDurationFrames, textGridSchema } from "./Text/TextGrid/text-grid.schema";
import { PunchCardTemplate } from "./Text/PunchCard/PunchCardTemplate";
import { punchCardDurationFrames, punchCardSchema } from "./Text/PunchCard/punch-card.schema";
import { RetroTvTextTemplate } from "./Text/RetroTvText/RetroTvTextTemplate";
import { retroTvTextDurationFrames, retroTvTextSchema } from "./Text/RetroTvText/retro-tv-text.schema";
import { TvScreenTextTemplate } from "./Text/TvScreenText/TvScreenTextTemplate";
import { tvScreenTextDurationFrames, tvScreenTextSchema } from "./Text/TvScreenText/tv-screen-text.schema";
import { KineticTypeTemplate } from "./Text/KineticType/KineticTypeTemplate";
import { kineticTypeDurationFrames, kineticTypeSchema } from "./Text/KineticType/kinetic-type.schema";
import { DotMatrixSubtitleTemplate } from "./Text/DotMatrixSubtitle/DotMatrixSubtitleTemplate";
import { dotMatrixSubtitleDurationFrames, dotMatrixSubtitleSchema } from "./Text/DotMatrixSubtitle/dot-matrix-subtitle.schema";
import { HeadlineCounterTemplate } from "./Text/HeadlineCounter/HeadlineCounterTemplate";
import { headlineCounterDurationFrames, headlineCounterSchema } from "./Text/HeadlineCounter/headline-counter.schema";
import { WordSwapCardTemplate } from "./Text/WordSwapCard/WordSwapCardTemplate";
import { wordSwapCardDurationFrames, wordSwapCardSchema } from "./Text/WordSwapCard/word-swap-card.schema";
import {
  mergedLocationConfigs,
  mergedLedTextPatterns,
  mergedNeonTextPatterns,
  mergedSlideInCaptionPatterns,
  mergedGlitchTextPatterns,
  mergedGlitchTextRandomPatterns,
  mergedWireTextPatterns,
  mergedNeonTextRainbowPatterns,
  mergedLightSweepTextPatterns,
  mergedDottedLineMarkerPatterns,
  mergedTypewriterTextPatterns,
  mergedShakeTextPatterns,
  mergedConfettiPopTextPatterns,
  mergedCodeStreamPatterns,
  mergedStackedRevealTextPatterns,
  mergedTornNoteCaptionPatterns,
  mergedDistressedTitleCardPatterns,
  mergedSprayPaintTextPatterns,
  mergedStampTextPatterns,
  mergedGrungeTextPatterns,
  mergedChromaticLogoTextPatterns,
  mergedRubyWordplayTextPatterns,
  mergedPedigreeCreditTextPatterns,
  mergedChapterTitleCardPatterns,
  mergedDiegeticMaterialCreditPatterns,
  mergedCinematicPresentsCreditPatterns,
  mergedInterviewQuestionCaptionPatterns,
  mergedAnnouncementEndCardPatterns,
  mergedEmergingNoiseTitlePatterns,
  mergedFocusPullCreditPatterns,
  mergedKerningRevealCreditPatterns,
  mergedFeatherWipeCreditPatterns,
  mergedExposureFlashCreditPatterns,
  mergedDepthDollyCreditPatterns,
  mergedSignalLockCreditPatterns,
  mergedHazeBloomLeakTextPatterns,
  mergedHalftoneDotsTextPatterns,
  mergedTextGridPatterns,
  mergedPunchCardPatterns,
  mergedRetroTvTextPatterns,
  mergedTvScreenTextPatterns,
  mergedKineticTypePatterns,
  mergedFlickerTitlePatterns,
  mergedDotMatrixSubtitlePatterns,
  mergedHeadlineCounterPatterns,
  mergedWordSwapCardPatterns,
} from "./composition/composition-merged-text";
import { renderPatternFamily, withCanvasPreview } from "./helpers/composition-helpers";

const FPS = 30;

/** `default` keeps the plain `FlickerTitle` ID; the rest become `FlickerTitle-<Pattern>`. */
const { default: flickerTitleDefaultProps, ...flickerTitleVariantPatterns } =
  mergedFlickerTitlePatterns;

export function TextFolder() {
  return (
    <Folder name="Text">
      <Folder name="Caption">
        <Folder name="HeadlineCounter">
          {renderPatternFamily({
            patterns: mergedHeadlineCounterPatterns,
            idPrefix: "HeadlineCounter-",
            Template: HeadlineCounterTemplate,
            schema: headlineCounterSchema,
            durationInFrames: headlineCounterDurationFrames,
          })}
        </Folder>

        <Folder name="InterviewQuestionCaption">
          {renderPatternFamily({
            patterns: mergedInterviewQuestionCaptionPatterns,
            idPrefix: "InterviewQuestionCaption-",
            Template: InterviewQuestionCaptionTemplate,
            schema: interviewQuestionCaptionSchema,
            durationInFrames: interviewQuestionCaptionDurationFrames,
          })}
        </Folder>

        <Folder name="Location">
          {mergedLocationConfigs.map((config) => (
            <Composition
              key={config.id}
              id={`Location-${config.id}`}
              component={withCanvasPreview(
                `Location-${config.id}`,
                LocationTemplate,
              )}
              width={1920}
              height={1080}
              fps={FPS}
              durationInFrames={minimumCompositionFrames(1800, FPS)}
              schema={locationSchema}
              defaultProps={{
                ...defaultLocationProps,
                locationName: config.locationName,
              }}
            />
          ))}
        </Folder>

        <Folder name="SlideInCaption">
          {renderPatternFamily({
            patterns: mergedSlideInCaptionPatterns,
            idPrefix: "SlideInCaption-",
            Template: SlideInCaptionTemplate,
            schema: slideInCaptionSchema,
            durationInFrames: slideInCaptionDurationFrames,
          })}
        </Folder>

        <Folder name="WordSwapCard">
          {renderPatternFamily({
            patterns: mergedWordSwapCardPatterns,
            idPrefix: "WordSwapCard-",
            Template: WordSwapCardTemplate,
            schema: wordSwapCardSchema,
            durationInFrames: wordSwapCardDurationFrames,
          })}
        </Folder>
      </Folder>

      <Folder name="Credit">
        <Folder name="AnnouncementEndCard">
          {renderPatternFamily({
            patterns: mergedAnnouncementEndCardPatterns,
            idPrefix: "AnnouncementEndCard-",
            Template: AnnouncementEndCardTemplate,
            schema: announcementEndCardSchema,
            durationInFrames: announcementEndCardDurationFrames,
          })}
        </Folder>

        <Folder name="ChapterTitleCard">
          {renderPatternFamily({
            patterns: mergedChapterTitleCardPatterns,
            idPrefix: "ChapterTitleCard-",
            Template: ChapterTitleCardTemplate,
            schema: chapterTitleCardSchema,
            durationInFrames: chapterTitleCardDurationFrames,
          })}
        </Folder>

        <Folder name="CinematicPresentsCredit">
          {renderPatternFamily({
            patterns: mergedCinematicPresentsCreditPatterns,
            idPrefix: "CinematicPresentsCredit-",
            Template: CinematicPresentsCreditTemplate,
            schema: cinematicPresentsCreditSchema,
            durationInFrames: (patternProps) =>
              patternProps.lines.length * patternProps.perLineHoldFrames,
          })}
        </Folder>

        <Folder name="DepthDollyCredit">
          {renderPatternFamily({
            patterns: mergedDepthDollyCreditPatterns,
            idPrefix: "DepthDollyCredit-",
            Template: DepthDollyCreditTemplate,
            schema: depthDollyCreditSchema,
            durationInFrames: depthDollyCreditDurationFrames,
          })}
        </Folder>

        <Folder name="DiegeticMaterialCredit">
          {renderPatternFamily({
            patterns: mergedDiegeticMaterialCreditPatterns,
            idPrefix: "DiegeticMaterialCredit-",
            Template: DiegeticMaterialCreditTemplate,
            schema: diegeticMaterialCreditSchema,
            durationInFrames: diegeticMaterialCreditDurationFrames,
          })}
        </Folder>

        <Folder name="ExposureFlashCredit">
          {renderPatternFamily({
            patterns: mergedExposureFlashCreditPatterns,
            idPrefix: "ExposureFlashCredit-",
            Template: ExposureFlashCreditTemplate,
            schema: exposureFlashCreditSchema,
            durationInFrames: exposureFlashCreditDurationFrames,
          })}
        </Folder>

        <Folder name="FeatherWipeCredit">
          {renderPatternFamily({
            patterns: mergedFeatherWipeCreditPatterns,
            idPrefix: "FeatherWipeCredit-",
            Template: FeatherWipeCreditTemplate,
            schema: featherWipeCreditSchema,
            durationInFrames: featherWipeCreditDurationFrames,
          })}
        </Folder>

        <Folder name="FocusPullCredit">
          {renderPatternFamily({
            patterns: mergedFocusPullCreditPatterns,
            idPrefix: "FocusPullCredit-",
            Template: FocusPullCreditTemplate,
            schema: focusPullCreditSchema,
            durationInFrames: focusPullCreditDurationFrames,
          })}
        </Folder>

        <Folder name="KerningRevealCredit">
          {renderPatternFamily({
            patterns: mergedKerningRevealCreditPatterns,
            idPrefix: "KerningRevealCredit-",
            Template: KerningRevealCreditTemplate,
            schema: kerningRevealCreditSchema,
            durationInFrames: (patternProps) =>
              Math.max(
                kerningRevealCreditDurationFrames,
                patternProps.delayFrames +
                  Array.from(patternProps.text).length * patternProps.staggerFrames +
                  patternProps.convergeFrames +
                  30,
              ),
          })}
        </Folder>

        <Folder name="PedigreeCreditText">
          {renderPatternFamily({
            patterns: mergedPedigreeCreditTextPatterns,
            idPrefix: "PedigreeCreditText-",
            Template: PedigreeCreditTextTemplate,
            schema: pedigreeCreditTextSchema,
            durationInFrames: pedigreeCreditTextDurationFrames,
          })}
        </Folder>
      </Folder>

      <Folder name="Glitch">
        <Folder name="CodeStream">
          <Composition
            id="CodeStreamHorizontal"
            component={withCanvasPreview("CodeStreamHorizontal", CodeStreamTemplate)}
            width={1920}
            height={1080}
            fps={FPS}
            durationInFrames={minimumCompositionFrames(1800, FPS)}
            schema={codeStreamSchema}
            defaultProps={mergedCodeStreamPatterns.horizontal ?? defaultCodeStreamHorizontalProps}
          />

          <Composition
            id="CodeStreamVertical"
            component={withCanvasPreview("CodeStreamVertical", CodeStreamTemplate)}
            width={1920}
            height={1080}
            fps={FPS}
            durationInFrames={minimumCompositionFrames(2100, FPS)}
            schema={codeStreamSchema}
            defaultProps={mergedCodeStreamPatterns.vertical ?? defaultCodeStreamVerticalProps}
          />
        </Folder>

        <Folder name="DotMatrixSubtitle">
          {renderPatternFamily({
            patterns: mergedDotMatrixSubtitlePatterns,
            idPrefix: "DotMatrixSubtitle-",
            Template: DotMatrixSubtitleTemplate,
            schema: dotMatrixSubtitleSchema,
            durationInFrames: dotMatrixSubtitleDurationFrames,
          })}
        </Folder>

        <Folder name="EmergingNoiseTitle">
          {renderPatternFamily({
            patterns: mergedEmergingNoiseTitlePatterns,
            idPrefix: "EmergingNoiseTitle-",
            Template: EmergingNoiseTitleTemplate,
            schema: emergingNoiseTitleSchema,
            durationInFrames: emergingNoiseTitleDurationFrames,
          })}
        </Folder>

        <Folder name="FlickerTitle">
          <Composition
            id="FlickerTitle"
            component={withCanvasPreview(
              "FlickerTitle",
              FlickerTitleTemplate,
            )}
            width={1920}
            height={1080}
            fps={FPS}
            durationInFrames={minimumCompositionFrames(flickerTitleDurationFrames, FPS)}
            schema={flickerTitleSchema}
            defaultProps={{ ...flickerTitleDefaultProps }}
          />
          {renderPatternFamily({
            patterns: flickerTitleVariantPatterns,
            idPrefix: "FlickerTitle-",
            Template: FlickerTitleTemplate,
            schema: flickerTitleSchema,
            durationInFrames: flickerTitleDurationFrames,
          })}
        </Folder>

        <Folder name="GlitchText">
          {renderPatternFamily({
            patterns: mergedGlitchTextPatterns,
            idPrefix: "GlitchText-",
            Template: GlitchTextTemplate,
            schema: glitchTextSchema,
            durationInFrames: glitchTextDurationFrames,
          })}
          {renderPatternFamily({
            patterns: mergedGlitchTextRandomPatterns,
            idPrefix: "GlitchTextRandom-",
            Template: GlitchTextRandomTemplate,
            schema: glitchTextRandomSchema,
            width: 1080,
            height: 1080,
            durationInFrames: glitchTextRandomDurationFrames,
          })}
        </Folder>

        <Folder name="SignalLockCredit">
          {renderPatternFamily({
            patterns: mergedSignalLockCreditPatterns,
            idPrefix: "SignalLockCredit-",
            Template: SignalLockCreditTemplate,
            schema: signalLockCreditSchema,
            durationInFrames: signalLockCreditDurationFrames,
          })}
        </Folder>

        <Folder name="TextGrid">
          {renderPatternFamily({
            patterns: mergedTextGridPatterns,
            idPrefix: "TextGrid-",
            Template: TextGridTemplate,
            schema: textGridSchema,
            durationInFrames: textGridDurationFrames,
          })}
        </Folder>

        <Folder name="WireText">
          {renderPatternFamily({
            patterns: mergedWireTextPatterns,
            idPrefix: "WireText-",
            Template: WireTextTemplate,
            schema: wireTextSchema,
            durationInFrames: wireTextDurationFrames,
          })}
        </Folder>
      </Folder>

      <Folder name="Glow">
        <Folder name="ChromaticLogoText">
          {renderPatternFamily({
            patterns: mergedChromaticLogoTextPatterns,
            idPrefix: "ChromaticLogoText-",
            Template: ChromaticLogoTextTemplate,
            schema: chromaticLogoTextSchema,
            durationInFrames: chromaticLogoTextDurationFrames,
          })}
        </Folder>

        <Folder name="HazeBloomLeak">
          {renderPatternFamily({
            patterns: mergedHazeBloomLeakTextPatterns,
            idPrefix: "HazeBloomLeak-",
            Template: HazeBloomLeakTextTemplate,
            schema: hazeBloomLeakTextSchema,
            durationInFrames: hazeBloomLeakTextDurationFrames,
          })}
        </Folder>

        <Folder name="LedText">
          {renderPatternFamily({
            patterns: mergedLedTextPatterns,
            idPrefix: "LedText-",
            Template: LedTextTemplate,
            schema: ledTextSchema,
            durationInFrames: 540,
          })}
        </Folder>

        <Folder name="LightSweepText">
          {renderPatternFamily({
            patterns: mergedLightSweepTextPatterns,
            idPrefix: "LightSweepText-",
            Template: LightSweepTextTemplate,
            schema: lightSweepTextSchema,
            durationInFrames: lightSweepTextDurationFrames,
          })}
        </Folder>

        <Folder name="NeonText">
          {renderPatternFamily({
            patterns: mergedNeonTextPatterns,
            idPrefix: "NeonText-",
            Template: NeonTextTemplate,
            schema: neonTextSchema,
            durationInFrames: 480,
          })}
        </Folder>

        <Folder name="NeonTextRainbow">
          {renderPatternFamily({
            patterns: mergedNeonTextRainbowPatterns,
            idPrefix: "NeonText-Rainbow",
            Template: NeonTextRainbowTemplate,
            schema: neonTextRainbowSchema,
            durationInFrames: neonTextRainbowDurationFrames,
          })}
        </Folder>
      </Folder>

      <Folder name="Grunge">
        <Folder name="DistressedTitleCard">
          {renderPatternFamily({
            patterns: mergedDistressedTitleCardPatterns,
            idPrefix: "DistressedTitleCard-",
            Template: DistressedTitleCardTemplate,
            schema: distressedTitleCardSchema,
            durationInFrames: distressedTitleCardDurationFrames,
          })}
        </Folder>

        <Folder name="DottedLineMarkerText">
          {Object.entries(mergedDottedLineMarkerPatterns).map(
            ([patternName, props]) => (
              <Composition
                key={patternName}
                id={`DottedLineMarkerText-${patternName}`}
                component={DottedLineMarkerText}
                durationInFrames={minimumCompositionFrames(dottedLineMarkerTextDurationFrames, 30)}
                width={1920}
                height={1080}
                fps={30}
                schema={dottedLineMarkerTextSchema}
                defaultProps={props}
              />
            )
          )}

          <Composition
            id="DottedLineMarkerText-GlitchHandover"
            component={DottedLineMarkerTextTransitionTemplate}
            durationInFrames={minimumCompositionFrames(dottedLineMarkerTextTransitionDurationFrames, 30)}
            width={1920}
            height={1080}
            fps={30}
            schema={dottedLineMarkerTextTransitionSchema}
            defaultProps={{
              ...defaultDottedLineMarkerTextTransitionProps,
              fontSize: mergedDottedLineMarkerPatterns["01"].fontSize,
              textColor: mergedDottedLineMarkerPatterns["01"].textColor,
              backgroundColor: mergedDottedLineMarkerPatterns["01"].backgroundColor,
              itemsA: mergedDottedLineMarkerPatterns["01"].items,
              itemsB: mergedDottedLineMarkerPatterns["02"].items,
            }}
          />
        </Folder>

        <Folder name="GrungeText">
          {renderPatternFamily({
            patterns: mergedGrungeTextPatterns,
            idPrefix: "GrungeText-",
            Template: GrungeTextTemplate,
            schema: grungeTextSchema,
            durationInFrames: grungeTextDurationFrames,
          })}
        </Folder>

        <Folder name="SprayPaintText">
          {renderPatternFamily({
            patterns: mergedSprayPaintTextPatterns,
            idPrefix: "SprayPaintText-",
            Template: SprayPaintTextTemplate,
            schema: sprayPaintTextSchema,
            durationInFrames: sprayPaintTextDurationFrames,
          })}
        </Folder>

        <Folder name="StampText">
          {renderPatternFamily({
            patterns: mergedStampTextPatterns,
            idPrefix: "StampText-",
            Template: StampTextTemplate,
            schema: stampTextSchema,
            durationInFrames: stampTextDurationFrames,
          })}
        </Folder>

        <Folder name="TornNoteCaption">
          {renderPatternFamily({
            patterns: mergedTornNoteCaptionPatterns,
            idPrefix: "TornNoteCaption-",
            Template: TornNoteCaptionTemplate,
            schema: tornNoteCaptionSchema,
            durationInFrames: tornNoteCaptionDurationFrames,
          })}
        </Folder>
      </Folder>

      <Folder name="Kinetic">
        <Folder name="ConfettiPopText">
          {renderPatternFamily({
            patterns: mergedConfettiPopTextPatterns,
            idPrefix: "ConfettiPopText-",
            Template: ConfettiPopTextTemplate,
            schema: confettiPopTextSchema,
            durationInFrames: confettiPopTextDurationFrames,
          })}
        </Folder>

        <Folder name="KineticType">
          {renderPatternFamily({
            patterns: mergedKineticTypePatterns,
            idPrefix: "KineticType-",
            Template: KineticTypeTemplate,
            schema: kineticTypeSchema,
            durationInFrames: kineticTypeDurationFrames,
          })}
        </Folder>

        <Folder name="RubyWordplayText">
          {renderPatternFamily({
            patterns: mergedRubyWordplayTextPatterns,
            idPrefix: "RubyWordplayText-",
            Template: RubyWordplayTextTemplate,
            schema: rubyWordplayTextSchema,
            durationInFrames: rubyWordplayTextDurationFrames,
          })}
        </Folder>

        <Folder name="ShakeText">
          {renderPatternFamily({
            patterns: mergedShakeTextPatterns,
            idPrefix: "ShakeText-",
            Template: ShakeTextTemplate,
            schema: shakeTextSchema,
            durationInFrames: shakeTextDurationFrames,
          })}
        </Folder>

        <Folder name="StackedRevealText">
          {renderPatternFamily({
            patterns: mergedStackedRevealTextPatterns,
            idPrefix: "StackedRevealText-",
            Template: StackedRevealTextTemplate,
            schema: stackedRevealTextSchema,
            durationInFrames: stackedRevealTextDurationFrames,
          })}
        </Folder>
      </Folder>

      <Folder name="Retro">
        <Folder name="HalftoneDots">
          {renderPatternFamily({
            patterns: mergedHalftoneDotsTextPatterns,
            idPrefix: "HalftoneDots-",
            Template: HalftoneDotsTextTemplate,
            schema: halftoneDotsTextSchema,
            durationInFrames: halftoneDotsTextDurationFrames,
          })}
        </Folder>

        <Folder name="PunchCard">
          {renderPatternFamily({
            patterns: mergedPunchCardPatterns,
            idPrefix: "PunchCard-",
            Template: PunchCardTemplate,
            schema: punchCardSchema,
            durationInFrames: punchCardDurationFrames,
          })}
        </Folder>

        <Folder name="RetroTvText">
          {renderPatternFamily({
            patterns: mergedRetroTvTextPatterns,
            idPrefix: "RetroTvText-",
            Template: RetroTvTextTemplate,
            schema: retroTvTextSchema,
            durationInFrames: retroTvTextDurationFrames,
          })}
        </Folder>

        <Folder name="TvScreenText">
          {renderPatternFamily({
            patterns: mergedTvScreenTextPatterns,
            idPrefix: "TvScreenText-",
            Template: TvScreenTextTemplate,
            schema: tvScreenTextSchema,
            durationInFrames: tvScreenTextDurationFrames,
          })}
        </Folder>

        <Folder name="TypewriterText">
          {renderPatternFamily({
            patterns: mergedTypewriterTextPatterns,
            idPrefix: "TypewriterText-",
            Template: TypewriterTextTemplate,
            schema: typewriterTextSchema,
            durationInFrames: typewriterTextDurationFrames,
          })}
        </Folder>
      </Folder>
    </Folder>
  );
}

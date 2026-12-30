import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { LINE_SEED_JP_FONT_FAMILY } from "../../helpers/font-line-seed-jp";

export const dotMatrixSubtitleSchema = z.object({
  /** Shown one after another; each is typed out, held, then cut away */
  sentences: z.array(z.string()).min(1),
  fontFamily: z.string(),
  fontWeight: z.enum(["400", "700"]),
  /** Font size in pixels before the text is reduced to dots */
  fontSize: z.number().min(12).max(400),
  /** Pixel size of one dot cell */
  cellSize: z.number().min(2).max(40),
  dotRadiusRatio: z.number().min(0.1).max(0.5),

  onColor: zColor(),
  /** Opacity of the unlit dots across the whole display strip (0 hides them) */
  offOpacity: z.number().min(0).max(1),
  glowPx: z.number().min(0).max(40),
  backgroundColor: zColor(),

  charsPerSecond: z.number().min(1).max(60),
  holdFrames: z.number().int().min(0),
  gapFrames: z.number().int().min(0),
  cursorEnabled: z.boolean(),

  /** Vertical center of the strip, as a percent of the frame height */
  positionYPercent: z.number().min(0).max(100),
  /** Left edge of the text, as a percent of the frame width */
  marginXPercent: z.number().min(0).max(40),
});

export type DotMatrixSubtitleProps = z.infer<typeof dotMatrixSubtitleSchema>;

const FPS = 30;

/** Frames each sentence occupies: typing, holding, then the blank gap. */
export function dotMatrixSentenceFrames(
  sentence: string,
  charsPerSecond: number,
  holdFrames: number,
  gapFrames: number,
): number {
  const typing = Math.ceil((Array.from(sentence).length / charsPerSecond) * FPS);
  return typing + holdFrames + gapFrames;
}

export function dotMatrixSubtitleDurationFrames(props: DotMatrixSubtitleProps): number {
  return Math.max(
    30,
    props.sentences.reduce(
      (sum, s) => sum + dotMatrixSentenceFrames(s, props.charsPerSecond, props.holdFrames, props.gapFrames),
      0,
    ),
  );
}

export const defaultDotMatrixSubtitleProps = {
  sentences: [
    "THE TRANSLATION LAYER IS NOW READING EVERY SENTENCE BEFORE YOU DO",
    "YOUR LAST THREE SEARCHES HAVE BEEN FILED UNDER INTEREST",
  ],
  fontFamily: LINE_SEED_JP_FONT_FAMILY,
  fontWeight: "700" as const,
  fontSize: 96,
  cellSize: 7,
  dotRadiusRatio: 0.42,

  onColor: "#f4f4f4",
  offOpacity: 0,
  glowPx: 6,
  backgroundColor: "#000000",

  charsPerSecond: 14,
  holdFrames: 45,
  gapFrames: 8,
  cursorEnabled: true,

  positionYPercent: 50,
  marginXPercent: 5,
} as const;

export const dotMatrixSubtitlePatterns = {
  /** White dots on black, English */
  white: {
    ...defaultDotMatrixSubtitleProps,
  },

  /** Amber dots with the unlit grid visible, like a station display */
  amberBoard: {
    ...defaultDotMatrixSubtitleProps,
    onColor: "#ffb02e",
    offOpacity: 0.08,
    backgroundColor: "#060402",
    cellSize: 9,
    fontSize: 110,
  },
};

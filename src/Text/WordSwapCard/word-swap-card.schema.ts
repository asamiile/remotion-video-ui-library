import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { LINE_SEED_JP_FONT_FAMILY } from "../../helpers/font-line-seed-jp";

export const wordSwapCardSchema = z.object({
  /** One word fills the frame at a time, cut on a fixed beat */
  words: z.array(z.string()).min(1),
  framesPerWord: z.number().int().min(1),

  fontFamily: z.string(),
  fontWeight: z.enum(["400", "700"]),
  /** Word is scaled to fit inside this share of the frame */
  maxWidthPercent: z.number().min(10).max(100),
  maxHeightPercent: z.number().min(10).max(100),
  letterSpacingEm: z.number().min(-0.2).max(0.5),

  backgroundColor: zColor(),
  textColor: zColor(),
  /** Swap background and text colors on every Nth word (0 never swaps) */
  invertEvery: z.number().int().min(0),
  /** Frames of solid text color flashed at each cut (0 for a clean cut) */
  cutFlashFrames: z.number().int().min(0).max(10),
  /** Random offset of each word from the center, as a percent of the frame */
  jitterPercent: z.number().min(0).max(20),
  randomSeed: z.string(),
});

export type WordSwapCardProps = z.infer<typeof wordSwapCardSchema>;

export function wordSwapCardDurationFrames(props: WordSwapCardProps): number {
  return Math.max(1, props.words.length * props.framesPerWord);
}

export const defaultWordSwapCardProps = {
  words: ["LOOK", "AWAY", "NOW", "STILL", "HERE", "LISTEN"],
  framesPerWord: 15,

  fontFamily: LINE_SEED_JP_FONT_FAMILY,
  fontWeight: "700" as const,
  maxWidthPercent: 72,
  maxHeightPercent: 46,
  letterSpacingEm: -0.02,

  backgroundColor: "#ff5a1f",
  textColor: "#0a0a0a",
  invertEvery: 0,
  cutFlashFrames: 0,
  jitterPercent: 0,
  randomSeed: "word-swap-card",
} as const;

export const wordSwapCardPatterns = {
  /** Black word on flat orange, a word every half second */
  orange: {
    ...defaultWordSwapCardProps,
  },

  /** Black and white, inverting on every other word with a one-frame flash */
  monoInvert: {
    ...defaultWordSwapCardProps,
    backgroundColor: "#f2f2f2",
    textColor: "#000000",
    invertEvery: 2,
    cutFlashFrames: 1,
    framesPerWord: 10,
    randomSeed: "word-swap-card-mono",
  },

  /** Red on black with words thrown slightly off center */
  redJitter: {
    ...defaultWordSwapCardProps,
    backgroundColor: "#000000",
    textColor: "#ff2a1f",
    jitterPercent: 8,
    maxWidthPercent: 56,
    framesPerWord: 8,
    randomSeed: "word-swap-card-red",
  },
};

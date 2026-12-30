import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { LINE_SEED_JP_FONT_FAMILY } from "../../helpers/font-line-seed-jp";

export const headlineCounterSchema = z.object({
  /** One-line headline drawn in LED dots above the number */
  headline: z.string(),
  fontFamily: z.string(),
  fontWeight: z.enum(["400", "700"]),
  headlineFontSize: z.number().min(12).max(300),
  /** Pixel size of one headline dot cell */
  cellSize: z.number().min(2).max(30),
  dotRadiusRatio: z.number().min(0.1).max(0.5),
  headlineCharsPerSecond: z.number().min(1).max(80),

  /** Seven-segment counter below the headline */
  digitCount: z.number().int().min(1).max(16),
  digitHeight: z.number().min(16).max(400),
  startValue: z.number().int().min(0),
  targetValue: z.number().int().min(0),
  /** Frame the count starts on */
  countDelayFrames: z.number().int().min(0),
  /** Frames to run from start to target */
  countFrames: z.number().int().min(1),
  /** Keeps climbing by this much per second after reaching the target (0 stops it) */
  tickPerSecond: z.number().min(0),

  headlineColor: zColor(),
  digitColor: zColor(),
  ghostOpacity: z.number().min(0).max(1),
  glowPx: z.number().min(0).max(40),
  backgroundColor: zColor(),

  positionXPercent: z.number().min(0).max(90),
  positionYPercent: z.number().min(0).max(90),
});

export type HeadlineCounterProps = z.infer<typeof headlineCounterSchema>;

export const headlineCounterDurationFrames = 240;

export const defaultHeadlineCounterProps = {
  headline: "SINCE THIS SET BEGAN, THE NETWORK HAS LOGGED",
  fontFamily: LINE_SEED_JP_FONT_FAMILY,
  fontWeight: "700" as const,
  headlineFontSize: 52,
  cellSize: 4,
  dotRadiusRatio: 0.42,
  headlineCharsPerSecond: 30,

  digitCount: 8,
  digitHeight: 120,
  startValue: 0,
  targetValue: 850000,
  countDelayFrames: 30,
  countFrames: 90,
  tickPerSecond: 37,

  headlineColor: "#f4f4f4",
  digitColor: "#ff2a1f",
  ghostOpacity: 0.12,
  glowPx: 8,
  backgroundColor: "#000000",

  positionXPercent: 8,
  positionYPercent: 34,
} as const;

export const headlineCounterPatterns = {
  /** White dot headline over a red seven-segment count */
  tally: {
    ...defaultHeadlineCounterProps,
  },

  /** Amber count with a slow, endless climb */
  amberClimb: {
    ...defaultHeadlineCounterProps,
    headline: "PACKETS ROUTED THROUGH THIS VENUE TONIGHT",
    digitColor: "#ffb02e",
    targetValue: 1200000,
    countFrames: 150,
    tickPerSecond: 420,
    digitCount: 10,
  },
};

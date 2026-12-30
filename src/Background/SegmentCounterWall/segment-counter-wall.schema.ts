import { zColor } from "@remotion/zod-types";
import { z } from "zod";

export const segmentCounterWallSchema = z.object({
  backgroundColor: zColor().default("#000000"),
  /** Lit seven-segment color */
  segmentColor: zColor().default("#ff2a1f"),
  /** Opacity of the unlit "8" segments drawn behind every digit */
  ghostOpacity: z.number().min(0).max(1).default(0.16),
  /** Small uppercase captions and hairlines between the counters */
  captionColor: zColor().default("#f2f2f2"),
  glowPx: z.number().min(0).max(30).default(10),

  /** Number of horizontal lanes stacked down the frame */
  rowCount: z.number().int().min(4).max(30).default(14),
  /** Height of one digit in pixels */
  digitHeight: z.number().min(12).max(140).default(40),
  /** Share of each lane given to counters (the rest is captions and gaps) */
  counterDensity: z.number().min(0.1).max(1).default(0.55),

  /** Multiplier on how fast every counter climbs */
  countSpeed: z.number().min(0).max(10).default(1),
  /** Counters and captions switch on at random times within this many frames */
  staggerFrames: z.number().int().min(0).max(600).default(90),
  /** Chance per lane item of a brief blackout while the wall is running */
  dropoutChance: z.number().min(0).max(1).default(0.25),

  captions: z.array(z.string()).default([]),

  /** Subtle 3D perspective tilt of the whole wall (degrees) */
  perspectiveTiltDeg: z.number().min(-40).max(40).default(0),
  randomSeed: z.string().default("segment-counter-wall"),
});

export type SegmentCounterWallSchemaType = z.infer<typeof segmentCounterWallSchema>;

export const segmentCounterWallDurationFrames = 300;

const defaultCaptions = [
  "UNITS LOGGED SINCE MIDNIGHT",
  "SIGNALS INTERCEPTED THIS HOUR",
  "PROFILES MATCHED",
  "TRANSACTIONS FLAGGED",
  "PACKETS ROUTED OFFSHORE",
  "SENSORS ONLINE",
  "IMPRESSIONS SERVED",
  "QUERIES ANSWERED BY MODEL",
  "CAMERAS IN RANGE",
  "RECORDS RETAINED",
  "LITRES OF COOLING WATER",
  "KILOWATT HOURS DRAWN",
] as const;

export const defaultSegmentCounterWallProps = {
  backgroundColor: "#000000",
  segmentColor: "#ff2a1f",
  ghostOpacity: 0.16,
  captionColor: "#f2f2f2",
  glowPx: 10,

  rowCount: 14,
  digitHeight: 40,
  counterDensity: 0.55,

  countSpeed: 1,
  staggerFrames: 90,
  dropoutChance: 0.25,

  captions: defaultCaptions,

  perspectiveTiltDeg: 0,
  randomSeed: "segment-counter-wall",
} as const;

export const segmentCounterWallPatterns = {
  /** Red seven-segment counters with white captions on black */
  redLedger: {
    ...defaultSegmentCounterWallProps,
  },

  /** Amber counters, warmer and dimmer */
  amberLedger: {
    ...defaultSegmentCounterWallProps,
    segmentColor: "#ffb02e",
    captionColor: "#fff1d6",
    backgroundColor: "#050302",
    randomSeed: "segment-counter-wall-amber",
  },

  /** White counters with red captions */
  whiteLedger: {
    ...defaultSegmentCounterWallProps,
    segmentColor: "#f2f2f2",
    captionColor: "#ff3b30",
    ghostOpacity: 0.1,
    randomSeed: "segment-counter-wall-white",
  },

  /** Fewer, larger counters on a tilted wall */
  sparseTilt: {
    ...defaultSegmentCounterWallProps,
    rowCount: 7,
    digitHeight: 76,
    counterDensity: 0.7,
    staggerFrames: 150,
    perspectiveTiltDeg: 16,
    randomSeed: "segment-counter-wall-sparse",
  },
};

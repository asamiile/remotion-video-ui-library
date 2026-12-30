import { zColor } from "@remotion/zod-types";
import { z } from "zod";

const chainSchema = z.object({
  /** Header of the upper cell, followed by a dashed rule */
  header: z.string(),
  matched: z.number().int().min(0),
  watchlist: z.number().int().min(0),
  /** Confidence in percent */
  confidence: z.number().min(0).max(100),
  /** Label of the lower cell */
  agent: z.string(),
  /** Status shown once the agent finishes; before that it reads `pendingStatus` */
  status: z.string(),
  /** Log line typed into the lower cell */
  log: z.string(),
  model: z.string(),
});

export const watchlistMatrixPanelSchema = z.object({
  title: z.string(),
  chains: z.array(chainSchema).min(1).max(4),
  pendingStatus: z.string(),

  primaryColor: zColor(),
  backgroundColor: zColor(),
  /** Opacity of the translucent fill behind each cell */
  cellFillOpacity: z.number().min(0).max(1),
  glowPx: z.number().min(0).max(30),

  /** Panel width as a share of the frame width */
  widthRatio: z.number().min(0.4).max(1),
  /** Frame at which each chain switches from pending to its final status */
  resolveFrame: z.number().int().min(0),
  /** Frames between one chain and the next resolving */
  resolveStagger: z.number().int().min(0),
  randomSeed: z.string(),
});

export type WatchlistMatrixPanelProps = z.infer<typeof watchlistMatrixPanelSchema>;

export const watchlistMatrixPanelDurationFrames = 300;

export const defaultWatchlistMatrixPanelProps = {
  title: "CROSSREF ENGINE 3",
  chains: [
    {
      header: "IDENTITY CHAIN",
      matched: 141,
      watchlist: 993,
      confidence: 57.6,
      agent: "ID_OP-AGENT",
      status: "COMPLETE",
      log: "MATCHING IDENTITY TO MAIDEN NAME RECORDS",
      model: "PRED-7",
    },
    {
      header: "BEHAVIOURAL CHAIN",
      matched: 474,
      watchlist: 69,
      confidence: 14.1,
      agent: "BH_TGT-SCAN",
      status: "FLAGGED",
      log: "LOGGING DAYS SINCE SUBJECT LAST SMILED AT A CAMERA",
      model: "NEURAL-V4.2",
    },
    {
      header: "MOVEMENT CHAIN",
      matched: 734,
      watchlist: 28,
      confidence: 28.5,
      agent: "MV_SIG-INT",
      status: "IDENTIFIED",
      log: "LOGGING CHANGE IN COMMUTE ORIGIN OVER 90 DAYS",
      model: "NEURAL-V4.2",
    },
  ],
  pendingStatus: "INITIALIZING",

  primaryColor: "#ff3b1f",
  backgroundColor: "#000000",
  cellFillOpacity: 0.08,
  glowPx: 8,

  widthRatio: 0.86,
  resolveFrame: 120,
  resolveStagger: 30,
  randomSeed: "watchlist-matrix-panel",
} as const;

export const watchlistMatrixPanelPatterns = {
  /** Red line-work terminal on black */
  red: {
    ...defaultWatchlistMatrixPanelProps,
  },

  /** White line-work terminal on black */
  white: {
    ...defaultWatchlistMatrixPanelProps,
    primaryColor: "#f4f4f4",
    randomSeed: "watchlist-matrix-panel-white",
  },

  /** Amber terminal */
  amber: {
    ...defaultWatchlistMatrixPanelProps,
    primaryColor: "#ffb02e",
    backgroundColor: "#060402",
    randomSeed: "watchlist-matrix-panel-amber",
  },

  /** Two-chain green terminal on a transparent backdrop for overlays */
  greenOverlay: {
    ...defaultWatchlistMatrixPanelProps,
    title: "SIGNAL AUDIT",
    chains: [
      {
        header: "DEVICE CHAIN",
        matched: 2210,
        watchlist: 37,
        confidence: 81.2,
        agent: "DV_MESH-TRACE",
        status: "LOCATED",
        log: "PAIRING HANDSET TO HOME ROUTER BY SLEEP PATTERN",
        model: "GRAPH-2.0",
      },
      {
        header: "SPEECH CHAIN",
        matched: 96,
        watchlist: 12,
        confidence: 43.9,
        agent: "SP_KEY-WORD",
        status: "ARCHIVED",
        log: "TRANSCRIBING AMBIENT AUDIO NEAR SMART SPEAKER",
        model: "ASR-11",
      },
    ],
    primaryColor: "#39ff88",
    backgroundColor: "#00000000",
    widthRatio: 0.66,
    randomSeed: "watchlist-matrix-panel-green",
  },
};

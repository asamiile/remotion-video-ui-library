import { zColor } from "@remotion/zod-types";
import { z } from "zod";

export const sparseGlyphFieldSchema = z.object({
  backgroundColor: zColor(),
  glyphColor: zColor(),
  /** Color of the highlighted runs (often the same hue, brighter) */
  highlightColor: zColor(),
  glowPx: z.number().min(0).max(30),

  columns: z.number().int().min(8).max(200),
  rows: z.number().int().min(2).max(60),
  /** Share of cells lit at any moment */
  density: z.number().min(0).max(1),
  /** Characters the cells draw from */
  glyphs: z.string().min(1),

  /** Frames between a row re-rolling its characters (rows are out of phase) */
  regenerateEveryFrames: z.number().int().min(1),
  /** Number of bright runs on screen at once */
  highlightCount: z.number().int().min(0).max(20),
  /** Frames each set of bright runs holds before moving */
  highlightEveryFrames: z.number().int().min(1),

  /** Field area as a share of the frame (centered) */
  coveragePercent: z.number().min(20).max(100),
  randomSeed: z.string(),
});

export type SparseGlyphFieldProps = z.infer<typeof sparseGlyphFieldSchema>;

export const sparseGlyphFieldDurationFrames = 600;

export const defaultSparseGlyphFieldProps = {
  backgroundColor: "#000000",
  glyphColor: "#d8261c",
  highlightColor: "#ff6a4a",
  glowPx: 6,

  columns: 72,
  rows: 16,
  density: 0.32,
  glyphs: "0123456789ABCDEF",

  regenerateEveryFrames: 20,
  highlightCount: 3,
  highlightEveryFrames: 24,

  coveragePercent: 90,
  randomSeed: "sparse-glyph-field",
} as const;

export const sparseGlyphFieldPatterns = {
  /** Red hex characters on black, a few bright runs */
  redHex: {
    ...defaultSparseGlyphFieldProps,
  },

  /** Denser amber field with letters and symbols */
  amberDense: {
    ...defaultSparseGlyphFieldProps,
    glyphColor: "#c8811a",
    highlightColor: "#ffd27a",
    backgroundColor: "#050302",
    glyphs: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-/:.",
    density: 0.5,
    columns: 96,
    rows: 22,
    randomSeed: "sparse-glyph-field-amber",
  },

  /** Very sparse white binary digits */
  whiteBinary: {
    ...defaultSparseGlyphFieldProps,
    glyphColor: "#9a9a9a",
    highlightColor: "#ffffff",
    glyphs: "01",
    density: 0.14,
    highlightCount: 2,
    regenerateEveryFrames: 30,
    randomSeed: "sparse-glyph-field-white",
  },
};

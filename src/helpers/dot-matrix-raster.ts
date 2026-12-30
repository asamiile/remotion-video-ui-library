import { useEffect, useState } from "react";
import { continueRender, delayRender } from "remotion";
import { waitForFonts } from "./font-loading";

/**
 * Text rasterized onto an LED dot grid, with the column where each
 * character ends so text can be revealed one character at a time.
 */
export type DotGrid = {
  cols: number;
  rows: number;
  /** Row-major on/off cells */
  on: Uint8Array;
  /** charEndCols[i] = first column after the first i characters */
  charEndCols: number[];
  charCount: number;
};

export type RasterizeDotTextOptions = {
  text: string;
  fontFamily: string;
  fontWeight: string;
  /** Font size in pixels before it is reduced to dots */
  fontSize: number;
  /** Pixel size of one dot cell */
  cellSize: number;
  /** Brightness (0-255) above which a cell lights */
  threshold?: number;
  paddingCells?: number;
};

const EMPTY: DotGrid = { cols: 1, rows: 1, on: new Uint8Array(1), charEndCols: [0], charCount: 0 };

export function rasterizeDotText({
  text,
  fontFamily,
  fontWeight,
  fontSize,
  cellSize,
  threshold = 110,
  paddingCells = 1,
}: RasterizeDotTextOptions): DotGrid {
  if (!text || typeof document === "undefined") return EMPTY;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return EMPTY;

  const font = `${fontWeight} ${fontSize}px ${fontFamily}`;
  ctx.font = font;
  const chars = Array.from(text);
  const pad = paddingCells * cellSize;
  const prefixWidths = chars.map((_, i) => ctx.measureText(chars.slice(0, i + 1).join("")).width);
  const textWidth = prefixWidths[prefixWidths.length - 1] ?? 0;

  const cols = Math.max(1, Math.ceil((textWidth + pad * 2) / cellSize));
  const rows = Math.max(1, Math.ceil((fontSize * 1.25 + pad * 2) / cellSize));
  const w = cols * cellSize;
  const h = rows * cellSize;
  canvas.width = w;
  canvas.height = h;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.font = font;
  ctx.fillStyle = "#fff";
  ctx.textBaseline = "middle";
  ctx.fillText(text, pad, h / 2);

  const data = ctx.getImageData(0, 0, w, h).data;
  const on = new Uint8Array(cols * rows);
  for (let gy = 0; gy < rows; gy++) {
    const cy = Math.min(h - 1, gy * cellSize + Math.floor(cellSize / 2));
    for (let gx = 0; gx < cols; gx++) {
      const cx = Math.min(w - 1, gx * cellSize + Math.floor(cellSize / 2));
      const idx = (cy * w + cx) * 4;
      on[gy * cols + gx] = (data[idx] + data[idx + 1] + data[idx + 2]) / 3 > threshold ? 1 : 0;
    }
  }

  const charEndCols = [paddingCells, ...prefixWidths.map((pw) => Math.ceil((pad + pw) / cellSize))];
  return { cols, rows, on, charEndCols, charCount: chars.length };
}

/** One SVG path containing a circle for every cell where `include` returns true. */
export function dotsPath(
  cols: number,
  rows: number,
  include: (col: number, row: number) => boolean,
  x0: number,
  y0: number,
  cellSize: number,
  radius: number,
  colFrom = 0,
  colTo = cols,
): string {
  const parts: string[] = [];
  const d = radius * 2;
  for (let row = 0; row < rows; row++) {
    const cy = y0 + row * cellSize + cellSize / 2;
    for (let col = Math.max(0, colFrom); col < Math.min(cols, colTo); col++) {
      if (!include(col, row)) continue;
      const cx = x0 + col * cellSize + cellSize / 2;
      parts.push(`M${cx - radius} ${cy}a${radius} ${radius} 0 1 0 ${d} 0a${radius} ${radius} 0 1 0 ${-d} 0`);
    }
  }
  return parts.join("");
}

/**
 * True once the given font is ready for canvas drawing. Holds the render
 * until then, so rasterized dots never come from a fallback font.
 */
export function useCanvasFontReady(fontFamily: string, fontWeight: string, sample: string): boolean {
  const [ready, setReady] = useState(false);
  // Held until the component has re-rendered with the loaded font.
  const [handle] = useState(() => delayRender(`Canvas font ${fontFamily}`));

  useEffect(() => {
    if (typeof document === "undefined" || !document.fonts) {
      setReady(true);
      return;
    }
    let cancelled = false;
    waitForFonts(`${fontWeight} 32px ${fontFamily}`, sample || "A")
      .catch(() => undefined)
      .then(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, [fontFamily, fontWeight, sample]);

  useEffect(() => {
    if (ready) continueRender(handle);
  }, [ready, handle]);

  return ready;
}

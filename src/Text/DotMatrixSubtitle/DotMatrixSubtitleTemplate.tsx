import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import "../../helpers/font-line-seed-jp";
import { dotsPath, rasterizeDotText, useCanvasFontReady } from "../../helpers/dot-matrix-raster";
import { resolveCompositionBackdropColor } from "../../helpers/transparent-composition-backdrop";
import { dotMatrixSentenceFrames, type DotMatrixSubtitleProps } from "./dot-matrix-subtitle.schema";

export const DotMatrixSubtitleTemplate: React.FC<DotMatrixSubtitleProps> = ({
  sentences,
  fontFamily,
  fontWeight,
  fontSize,
  cellSize,
  dotRadiusRatio,
  onColor,
  offOpacity,
  glowPx,
  backgroundColor,
  charsPerSecond,
  holdFrames,
  gapFrames,
  cursorEnabled,
  positionYPercent,
  marginXPercent,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const fontReady = useCanvasFontReady(fontFamily, fontWeight, sentences.join(""));

  const grids = useMemo(
    () =>
      sentences.map((text) =>
        fontReady ? rasterizeDotText({ text, fontFamily, fontWeight, fontSize, cellSize }) : null,
      ),
    [fontReady, sentences, fontFamily, fontWeight, fontSize, cellSize],
  );

  // Which sentence is on screen, and how far into it we are.
  let index = 0;
  let local = frame;
  while (index < sentences.length) {
    const span = dotMatrixSentenceFrames(sentences[index], charsPerSecond, holdFrames, gapFrames);
    if (local < span) break;
    local -= span;
    index++;
  }
  const grid = grids[Math.min(index, sentences.length - 1)];
  const rows = grid?.rows ?? Math.ceil((fontSize * 1.25) / cellSize) + 2;
  const radius = cellSize * dotRadiusRatio;

  // Everything snaps to the dot grid, as on a real LED board.
  const marginPx = Math.round((width * marginXPercent) / 100 / cellSize) * cellSize;
  const y0 = Math.round(((height * positionYPercent) / 100 - (rows * cellSize) / 2) / cellSize) * cellSize;
  const boardCols = Math.ceil(width / cellSize);

  const offPath = useMemo(
    () => (offOpacity > 0 ? dotsPath(boardCols, rows, () => true, 0, y0, cellSize, radius) : ""),
    [offOpacity, boardCols, rows, y0, cellSize, radius],
  );

  let litPath = "";
  if (grid && index < sentences.length) {
    const sentence = sentences[index];
    const typingFrames = Math.ceil((Array.from(sentence).length / charsPerSecond) * fps);
    const inGap = local >= typingFrames + holdFrames;
    if (!inGap) {
      const shown = Math.min(grid.charCount, Math.floor((local * charsPerSecond) / fps));
      const revealCol = grid.charEndCols[shown];
      const cursorCols = Math.max(2, Math.round((fontSize * 0.5) / cellSize));
      const cursorStart = revealCol + 1;
      const cursorEnd = cursorStart + cursorCols;
      const typing = local < typingFrames;
      const cursorVisible = cursorEnabled && (typing || Math.floor((local - typingFrames) / 12) % 2 === 0);

      // Scroll left in whole columns once the cursor would pass the right margin.
      const viewportCols = Math.floor((width - marginPx * 2) / cellSize);
      const shift = Math.max(0, (cursorEnabled ? cursorEnd : revealCol) - viewportCols);
      const x0 = marginPx - shift * cellSize;
      const firstVisible = shift - Math.ceil(marginPx / cellSize);

      litPath = dotsPath(
        grid.cols,
        grid.rows,
        (c, r) => grid.on[r * grid.cols + c] === 1,
        x0,
        y0,
        cellSize,
        radius,
        firstVisible,
        revealCol,
      );

      if (cursorVisible) {
        const top = Math.floor(rows * 0.2);
        const bottom = Math.ceil(rows * 0.8);
        litPath += dotsPath(
          cursorEnd,
          rows,
          (c, r) => c >= cursorStart && r >= top && r < bottom,
          x0,
          y0,
          cellSize,
          radius,
          cursorStart,
          cursorEnd,
        );
      }
    }
  }

  return (
    <AbsoluteFill style={{ backgroundColor: resolveCompositionBackdropColor(backgroundColor) }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <filter id="dot-matrix-glow" x="-5%" y="-50%" width="110%" height="200%">
            <feGaussianBlur stdDeviation={glowPx / 2} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {offPath ? <path d={offPath} fill={onColor} opacity={offOpacity} /> : null}
        {litPath ? (
          <path d={litPath} fill={onColor} filter={glowPx > 0 ? "url(#dot-matrix-glow)" : undefined} />
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};

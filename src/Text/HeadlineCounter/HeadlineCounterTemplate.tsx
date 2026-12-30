import React, { useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import "../../helpers/font-line-seed-jp";
import { dotsPath, rasterizeDotText, useCanvasFontReady } from "../../helpers/dot-matrix-raster";
import { counterPaths } from "../../helpers/seven-segment";
import { resolveCompositionBackdropColor } from "../../helpers/transparent-composition-backdrop";
import type { HeadlineCounterProps } from "./headline-counter.schema";

export const HeadlineCounterTemplate: React.FC<HeadlineCounterProps> = ({
  headline,
  fontFamily,
  fontWeight,
  headlineFontSize,
  cellSize,
  dotRadiusRatio,
  headlineCharsPerSecond,
  digitCount,
  digitHeight,
  startValue,
  targetValue,
  countDelayFrames,
  countFrames,
  tickPerSecond,
  headlineColor,
  digitColor,
  ghostOpacity,
  glowPx,
  backgroundColor,
  positionXPercent,
  positionYPercent,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const fontReady = useCanvasFontReady(fontFamily, fontWeight, headline);

  const grid = useMemo(
    () =>
      fontReady
        ? rasterizeDotText({ text: headline, fontFamily, fontWeight, fontSize: headlineFontSize, cellSize, paddingCells: 0 })
        : null,
    [fontReady, headline, fontFamily, fontWeight, headlineFontSize, cellSize],
  );

  const x = Math.round((width * positionXPercent) / 100);
  const y = Math.round((height * positionYPercent) / 100);

  // Headline types on character by character, ahead of the count.
  let headlinePath = "";
  if (grid) {
    const shown = Math.min(grid.charCount, Math.floor((frame * headlineCharsPerSecond) / fps));
    headlinePath = dotsPath(
      grid.cols,
      grid.rows,
      (c, r) => grid.on[r * grid.cols + c] === 1,
      x,
      y,
      cellSize,
      cellSize * dotRadiusRatio,
      0,
      grid.charEndCols[shown],
    );
  }

  const progress = interpolate(frame, [countDelayFrames, countDelayFrames + countFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const afterTarget = Math.max(0, frame - countDelayFrames - countFrames) / fps;
  const value = Math.floor(startValue + (targetValue - startValue) * progress + tickPerSecond * afterTarget);
  const numberY = y + (grid ? grid.rows * cellSize : headlineFontSize * 1.25) + digitHeight * 0.35;
  const { lit, ghost } = counterPaths(
    frame >= countDelayFrames ? String(value) : "",
    digitCount,
    x,
    numberY,
    digitHeight,
  );

  return (
    <AbsoluteFill style={{ backgroundColor: resolveCompositionBackdropColor(backgroundColor) }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <filter id="headline-counter-glow" x="-10%" y="-50%" width="120%" height="200%">
            <feGaussianBlur stdDeviation={glowPx / 2} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {headlinePath ? (
          <path d={headlinePath} fill={headlineColor} filter={glowPx > 0 ? "url(#headline-counter-glow)" : undefined} />
        ) : null}
        <path d={ghost} fill={digitColor} opacity={ghostOpacity} />
        {lit ? <path d={lit} fill={digitColor} filter={glowPx > 0 ? "url(#headline-counter-glow)" : undefined} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

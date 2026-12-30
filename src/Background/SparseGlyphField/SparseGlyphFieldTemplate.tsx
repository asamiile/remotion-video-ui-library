import React from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { JETBRAINS_MONO_FONT_FAMILY } from "../../helpers/font-jetbrains-mono";
import { resolveCompositionBackdropColor } from "../../helpers/transparent-composition-backdrop";
import type { SparseGlyphFieldProps } from "./sparse-glyph-field.schema";

type Run = { row: number; start: number; length: number };

export const SparseGlyphFieldTemplate: React.FC<SparseGlyphFieldProps> = ({
  backgroundColor,
  glyphColor,
  highlightColor,
  glowPx,
  columns,
  rows,
  density,
  glyphs,
  regenerateEveryFrames,
  highlightCount,
  highlightEveryFrames,
  coveragePercent,
  randomSeed,
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const fieldW = (width * coveragePercent) / 100;
  const fieldH = (height * coveragePercent) / 100;
  const left = (width - fieldW) / 2;
  const top = (height - fieldH) / 2;
  const cellW = fieldW / columns;
  const cellH = fieldH / rows;
  const fontSize = Math.min(cellW / 0.6, cellH * 0.55);
  const pool = Array.from(glyphs);

  // Generations wrap over the composition, so the field loops.
  const wrap = (gen: number, every: number) => {
    const count = Math.max(1, Math.floor(durationInFrames / every));
    return ((gen % count) + count) % count;
  };

  const highlightGen = wrap(Math.floor(frame / highlightEveryFrames), highlightEveryFrames);
  const runs: Run[] = Array.from({ length: highlightCount }, (_, i) => {
    const s = `${randomSeed}-hl-${highlightGen}-${i}`;
    const length = 3 + Math.floor(random(`${s}-len`) * 6);
    return {
      row: Math.floor(random(`${s}-row`) * rows),
      start: Math.floor(random(`${s}-col`) * Math.max(1, columns - length)),
      length,
    };
  });
  const highlighted = (row: number, col: number) =>
    runs.some((r) => r.row === row && col >= r.start && col < r.start + r.length);

  const cells: React.ReactNode[] = [];
  for (let row = 0; row < rows; row++) {
    // Each row re-rolls on its own phase so the field never changes all at once.
    const phase = Math.floor(random(`${randomSeed}-phase-${row}`) * regenerateEveryFrames);
    const gen = wrap(Math.floor((frame + phase) / regenerateEveryFrames), regenerateEveryFrames);
    for (let col = 0; col < columns; col++) {
      const s = `${randomSeed}-${row}-${col}-${gen}`;
      const hl = highlighted(row, col);
      if (!hl && random(`${s}-on`) >= density) continue;
      const ch = pool[Math.floor(random(`${s}-ch`) * pool.length)];
      cells.push(
        <text
          key={`${row}-${col}`}
          x={left + col * cellW + cellW / 2}
          y={top + row * cellH + cellH / 2}
          fill={hl ? highlightColor : glyphColor}
          opacity={hl ? 1 : 0.55 + random(`${s}-a`) * 0.45}
          filter={hl && glowPx > 0 ? "url(#sparse-glyph-glow)" : undefined}
        >
          {ch}
        </text>,
      );
    }
  }

  return (
    <AbsoluteFill style={{ backgroundColor: resolveCompositionBackdropColor(backgroundColor) }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <filter id="sparse-glyph-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation={glowPx / 2} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {runs.map((r, i) => (
          <rect
            key={i}
            x={left + r.start * cellW}
            y={top + r.row * cellH + cellH * 0.18}
            width={r.length * cellW}
            height={cellH * 0.64}
            fill={highlightColor}
            opacity={0.12}
          />
        ))}
        <g
          fontFamily={JETBRAINS_MONO_FONT_FAMILY}
          fontWeight={700}
          fontSize={fontSize}
          textAnchor="middle"
          dominantBaseline="central"
          style={{ filter: glowPx > 0 ? `drop-shadow(0 0 ${glowPx / 3}px ${glyphColor})` : undefined }}
        >
          {cells}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

import React, { useMemo } from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import "../../helpers/font-line-seed-jp";
import { useCanvasFontReady } from "../../helpers/dot-matrix-raster";
import { resolveCompositionBackdropColor } from "../../helpers/transparent-composition-backdrop";
import type { WordSwapCardProps } from "./word-swap-card.schema";

const MEASURE_SIZE = 200;

export const WordSwapCardTemplate: React.FC<WordSwapCardProps> = ({
  words,
  framesPerWord,
  fontFamily,
  fontWeight,
  maxWidthPercent,
  maxHeightPercent,
  letterSpacingEm,
  backgroundColor,
  textColor,
  invertEvery,
  cutFlashFrames,
  jitterPercent,
  randomSeed,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const fontReady = useCanvasFontReady(fontFamily, fontWeight, words.join(""));

  // Each word gets its own size so it fills the same box.
  const sizes = useMemo(() => {
    if (!fontReady || typeof document === "undefined") return words.map(() => height * 0.3);
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return words.map(() => height * 0.3);
    ctx.font = `${fontWeight} ${MEASURE_SIZE}px ${fontFamily}`;
    return words.map((word) => {
      const chars = Array.from(word).length;
      const measured = ctx.measureText(word).width + letterSpacingEm * MEASURE_SIZE * Math.max(0, chars - 1);
      const byWidth = ((width * maxWidthPercent) / 100 / Math.max(1, measured)) * MEASURE_SIZE;
      const byHeight = (height * maxHeightPercent) / 100;
      return Math.min(byWidth, byHeight);
    });
  }, [fontReady, words, fontFamily, fontWeight, width, height, maxWidthPercent, maxHeightPercent, letterSpacingEm]);

  const index = Math.min(words.length - 1, Math.floor(frame / framesPerWord));
  const inWord = frame - index * framesPerWord;
  const inverted = invertEvery > 0 && (index + 1) % invertEvery === 0;
  const bg = inverted ? textColor : backgroundColor;
  const fg = inverted ? backgroundColor : textColor;
  const flashing = index > 0 && inWord < cutFlashFrames;

  const dx = jitterPercent > 0 ? (random(`${randomSeed}-x-${index}`) - 0.5) * 2 * (width * jitterPercent) / 100 : 0;
  const dy = jitterPercent > 0 ? (random(`${randomSeed}-y-${index}`) - 0.5) * 2 * (height * jitterPercent) / 100 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: resolveCompositionBackdropColor(flashing ? fg : bg),
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {flashing ? null : (
        <div
          style={{
            fontFamily,
            fontWeight: Number(fontWeight),
            fontSize: sizes[index],
            letterSpacing: `${letterSpacingEm}em`,
            lineHeight: 1,
            color: fg,
            whiteSpace: "nowrap",
            transform: `translate(${dx}px, ${dy}px)`,
          }}
        >
          {words[index]}
        </div>
      )}
    </AbsoluteFill>
  );
};

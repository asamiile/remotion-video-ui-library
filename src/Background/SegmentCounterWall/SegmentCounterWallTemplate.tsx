import React, { useMemo } from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { JETBRAINS_MONO_FONT_FAMILY } from "../../helpers/font-jetbrains-mono";
import { resolveCompositionBackdropColor } from "../../helpers/transparent-composition-backdrop";
import type { SegmentCounterWallSchemaType } from "./segment-counter-wall.schema";
import { counterPaths, counterWidth } from "../../helpers/seven-segment";

type CounterItem = {
  kind: "counter";
  x: number;
  y: number;
  digits: number;
  base: number;
  /** Units added per frame */
  rate: number;
  onset: number;
  ghost: string;
  dropoutAt: number;
  dropoutLength: number;
};

type CaptionItem = {
  kind: "caption";
  x: number;
  y: number;
  width: number;
  lines: string[];
  onset: number;
  dropoutAt: number;
  dropoutLength: number;
};

type Item = CounterItem | CaptionItem;

const FLICKER_FRAMES = 8;

/** Seeded on/off flicker while an item powers up, then steady. */
function powerOn(frame: number, onset: number, seed: string): number {
  const t = frame - onset;
  if (t < 0) return 0;
  if (t >= FLICKER_FRAMES) return 1;
  return random(`${seed}-${t}`) > 0.45 ? 1 : 0.15;
}

export const SegmentCounterWallTemplate: React.FC<SegmentCounterWallSchemaType> = ({
  backgroundColor,
  segmentColor,
  ghostOpacity,
  captionColor,
  glowPx,
  rowCount,
  digitHeight,
  counterDensity,
  countSpeed,
  staggerFrames,
  dropoutChance,
  captions,
  perspectiveTiltDeg,
  randomSeed,
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const items = useMemo<Item[]>(() => {
    const marginX = width * 0.04;
    const marginY = height * 0.07;
    const pitch = (height - marginY * 2) / rowCount;
    const captionPool = captions.length > 0 ? captions : ["DATA"];
    const out: Item[] = [];

    for (let r = 0; r < rowCount; r++) {
      const rowY = marginY + pitch * r + (pitch - digitHeight) / 2;
      let x = marginX + random(`${randomSeed}-row-${r}-indent`) * width * 0.08;
      let i = 0;
      while (x < width - marginX) {
        const s = `${randomSeed}-${r}-${i}`;
        const roll = random(`${s}-kind`);
        const onset = Math.floor(random(`${s}-onset`) * staggerFrames);
        const dropout = random(`${s}-drop`) < dropoutChance;
        const dropoutAt = dropout
          ? onset + FLICKER_FRAMES + Math.floor(random(`${s}-dropAt`) * (durationInFrames - onset))
          : Infinity;
        const dropoutLength = 4 + Math.floor(random(`${s}-dropLen`) * 18);

        if (roll < counterDensity) {
          const digits = 9 + Math.floor(random(`${s}-digits`) * 7);
          const w = counterWidth(digits, digitHeight);
          if (x + w > width - marginX) break;
          // Lit part covers between 3 digits and nearly the whole counter.
          const litDigits = 3 + Math.floor(random(`${s}-lit`) * (digits - 4));
          const base = Math.floor(random(`${s}-base`) * 10 ** litDigits);
          const rate = 10 ** (random(`${s}-rate`) * 3.2) * (0.4 + random(`${s}-rateJ`));
          out.push({
            kind: "counter",
            x,
            y: rowY,
            digits,
            base,
            rate,
            onset,
            ghost: counterPaths("", digits, x, rowY, digitHeight).ghost,
            dropoutAt,
            dropoutLength,
          });
          x += w + digitHeight * (0.4 + random(`${s}-gap`) * 1.2);
        } else if (roll < counterDensity + (1 - counterDensity) * 0.65) {
          const w = width * (0.1 + random(`${s}-cw`) * 0.2);
          if (x + w > width - marginX) break;
          const lineCount = random(`${s}-lines`) < 0.35 ? 2 : 1;
          const first = Math.floor(random(`${s}-cap`) * captionPool.length);
          // A second line takes the next caption so a block never repeats itself.
          const lines = Array.from(
            { length: Math.min(lineCount, captionPool.length) },
            (_, l) => captionPool[(first + l) % captionPool.length],
          );
          out.push({ kind: "caption", x, y: rowY, width: w, lines, onset, dropoutAt, dropoutLength });
          x += w + digitHeight * (0.5 + random(`${s}-gap`));
        } else {
          x += width * (0.03 + random(`${s}-skip`) * 0.08);
        }
        i++;
      }
    }
    return out;
  }, [
    width,
    height,
    durationInFrames,
    rowCount,
    digitHeight,
    counterDensity,
    staggerFrames,
    dropoutChance,
    captions,
    randomSeed,
  ]);

  const captionSize = Math.max(9, digitHeight * 0.3);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: resolveCompositionBackdropColor(backgroundColor),
        overflow: "hidden",
        perspective: 1400,
      }}
    >
      <AbsoluteFill style={{ transform: `rotateY(${perspectiveTiltDeg}deg)` }}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <defs>
            <filter id="segment-glow" x="-10%" y="-50%" width="120%" height="200%">
              <feGaussianBlur stdDeviation={glowPx / 2} result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {items.map((item, idx) => {
            const seed = `${randomSeed}-item-${idx}`;
            let on = powerOn(frame, item.onset, seed);
            if (frame >= item.dropoutAt && frame < item.dropoutAt + item.dropoutLength) {
              on = 0;
            }
            if (on === 0) return null;

            if (item.kind === "counter") {
              const elapsed = Math.max(0, frame - item.onset);
              const value = Math.floor(item.base + item.rate * countSpeed * elapsed);
              const { lit } = counterPaths(String(value), item.digits, item.x, item.y, digitHeight);
              return (
                <g key={idx} opacity={on}>
                  <path d={item.ghost} fill={segmentColor} opacity={ghostOpacity} />
                  <path d={lit} fill={segmentColor} filter={glowPx > 0 ? "url(#segment-glow)" : undefined} />
                </g>
              );
            }

            // Captions type on, then sit as small uppercase lines with a hairline.
            const typed = Math.max(0, frame - item.onset) * 2.5;
            const lineGap = captionSize * 1.35;
            const blockTop = item.y + digitHeight / 2 - ((item.lines.length - 1) * lineGap) / 2;
            return (
              <g key={idx} opacity={on}>
                {item.lines.map((fullLine, l) => {
                  const ty = blockTop + l * lineGap;
                  // JetBrains Mono advances 0.6em per glyph, plus letter spacing.
                  const advance = captionSize * 0.68;
                  const line = fullLine.slice(0, Math.floor((item.width * 0.8) / advance));
                  const shown = line.slice(0, Math.floor(typed));
                  const hairStart = item.x + line.length * advance + captionSize;
                  return (
                    <g key={l}>
                      <text
                        x={item.x}
                        y={ty}
                        dominantBaseline="middle"
                        fill={captionColor}
                        fontFamily={JETBRAINS_MONO_FONT_FAMILY}
                        fontSize={captionSize}
                        fontWeight={700}
                        letterSpacing={captionSize * 0.08}
                        style={{ textTransform: "uppercase" }}
                      >
                        {shown}
                      </text>
                      {hairStart < item.x + item.width && typed > line.length ? (
                        <line
                          x1={hairStart}
                          x2={item.x + item.width}
                          y1={ty}
                          y2={ty}
                          stroke={captionColor}
                          strokeWidth={Math.max(1, captionSize * 0.14)}
                          opacity={0.85}
                        />
                      ) : null}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

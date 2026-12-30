import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { JETBRAINS_MONO_FONT_FAMILY } from "../../helpers/font-jetbrains-mono";
import { resolveCompositionBackdropColor } from "../../helpers/transparent-composition-backdrop";
import type { WatchlistMatrixPanelProps } from "./watchlist-matrix-panel.schema";

const CELL_IN = 22;
const CELL_STAGGER = 7;
const FLICKER_FRAMES = 7;

function flickerOn(frame: number, start: number, seed: string): number {
  const t = frame - start;
  if (t < 0) return 0;
  if (t >= FLICKER_FRAMES) return 1;
  return random(`${seed}-${t}`) > 0.4 ? 1 : 0.2;
}

/** Counts up to `target`, then wanders slightly so the readout never looks frozen. */
function liveNumber(frame: number, start: number, target: number, seed: string, jitter: number): number {
  const grow = interpolate(frame, [start, start + 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  if (grow < 1) return target * grow;
  const step = Math.floor((frame - start) / 6);
  return Math.max(0, target + (random(`${seed}-${step}`) - 0.5) * 2 * jitter);
}

function wrap(text: string, maxChars: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export const WatchlistMatrixPanelTemplate: React.FC<WatchlistMatrixPanelProps> = ({
  title,
  chains,
  pendingStatus,
  primaryColor,
  backgroundColor,
  cellFillOpacity,
  glowPx,
  widthRatio,
  resolveFrame,
  resolveStagger,
  randomSeed,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const panelW = width * widthRatio;
  const u = panelW / 1650; // layout unit, tuned at 1650 px wide
  const barH = 46 * u;
  const upperH = 118 * u;
  const lowerH = 168 * u;
  const pad = 14 * u;
  const panelH = barH + upperH + lowerH;
  const left = (width - panelW) / 2;
  const top = (height - panelH) / 2;
  const colW = panelW / chains.length;
  const fontS = 21 * u;
  const fontM = 25 * u;
  const stroke = Math.max(1.5, 2.4 * u);
  const fill = `color-mix(in srgb, ${primaryColor} ${Math.round(cellFillOpacity * 100)}%, transparent)`;

  const glow = glowPx > 0 ? `0 0 ${glowPx}px ${primaryColor}` : "none";
  const text: React.CSSProperties = {
    position: "absolute",
    fontFamily: JETBRAINS_MONO_FONT_FAMILY,
    fontWeight: 700,
    color: primaryColor,
    textShadow: glow,
    whiteSpace: "pre",
    lineHeight: 1.15,
    letterSpacing: 0.5 * u,
  };
  const box: React.CSSProperties = {
    position: "absolute",
    border: `${stroke}px solid ${primaryColor}`,
    boxShadow: glowPx > 0 ? `0 0 ${glowPx}px ${primaryColor}, inset 0 0 ${glowPx}px ${primaryColor}55` : "none",
    background: fill,
    boxSizing: "border-box",
  };

  // Title bar draws out from the left, then the body drops open below it.
  const barGrow = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const barOn = flickerOn(frame, 0, `${randomSeed}-bar`);
  const titleChars = Math.floor(Math.max(0, frame - 10) * 1.5);

  return (
    <AbsoluteFill style={{ backgroundColor: resolveCompositionBackdropColor(backgroundColor) }}>
      <div style={{ ...box, left, top, width: panelW * barGrow, height: barH, opacity: barOn, overflow: "hidden" }}>
        <div style={{ ...text, left: pad, top: (barH - fontM * 1.15) / 2 - stroke, fontSize: fontM }}>
          {title.slice(0, titleChars)}
        </div>
        <div style={{ ...text, right: pad, top: (barH - fontM * 1.15) / 2 - stroke, fontSize: fontM }}>
          {barGrow >= 1 ? "-  ×" : ""}
        </div>
      </div>

      {chains.map((chain, i) => {
        const seed = `${randomSeed}-chain-${i}`;
        const inAt = CELL_IN + i * CELL_STAGGER;
        const on = flickerOn(frame, inAt, seed);
        if (on === 0) return null;
        const x = left + colW * i;
        const upperTop = top + barH;
        const lowerTop = upperTop + upperH;

        // Header followed by a dashed rule that runs out to the cell edge.
        const ruleChars = Math.max(0, Math.floor((colW - pad * 2) / (fontS * 0.62)) - chain.header.length - 2);
        const ruleShown = Math.floor(interpolate(frame, [inAt, inAt + 18], [0, ruleChars], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
        const matched = Math.round(liveNumber(frame, inAt + 6, chain.matched, `${seed}-m`, chain.matched * 0.01 + 1));
        const watchlist = Math.round(liveNumber(frame, inAt + 6, chain.watchlist, `${seed}-w`, 0));
        const conf = liveNumber(frame, inAt + 6, chain.confidence, `${seed}-c`, 0.6);

        const resolveAt = resolveFrame + i * resolveStagger;
        const resolved = frame >= resolveAt;
        const pendingBlink = Math.floor(frame / 10) % 3 !== 2;
        const inverse = resolved && frame < resolveAt + 10;
        const status = resolved ? chain.status : pendingStatus;

        const maxChars = Math.floor((colW - pad * 2) / (fontS * 0.64));
        const logLines = wrap(chain.log, maxChars);
        let typed = Math.max(0, Math.floor((frame - inAt - 20) * 1.3));
        const cursorOn = Math.floor(frame / 8) % 2 === 0;
        const typedLines = logLines.map((line) => {
          const shown = line.slice(0, typed);
          typed = Math.max(0, typed - line.length - 1);
          return shown;
        });
        const unfinished = typedLines.findIndex((l, k) => l.length < logLines[k].length);
        const cursorLine = unfinished === -1 ? logLines.length - 1 : unfinished;

        const numberRow = (value: string, label: string, col: number) => (
          <div style={{ ...text, left: pad + col * (colW * 0.28), top: pad + fontS * 1.6, fontSize: fontS }}>
            {`${value}\n${label}`}
          </div>
        );

        return (
          <React.Fragment key={i}>
            <div style={{ ...box, left: x, top: upperTop, width: colW, height: upperH, opacity: on }}>
              <div style={{ ...text, left: pad, top: pad * 0.6, fontSize: fontS }}>
                {`${chain.header} ${"-".repeat(ruleShown)}`}
              </div>
              {numberRow(String(matched), "MATCHED", 0)}
              {numberRow(String(watchlist), "WATCHLIST", 1)}
              {numberRow(`${conf.toFixed(1)}%`, "CONF", 2)}
            </div>

            <div style={{ ...box, left: x, top: lowerTop, width: colW, height: lowerH, opacity: on }}>
              <div style={{ ...text, left: pad, top: pad * 0.6, fontSize: fontS }}>{chain.agent}</div>
              <div
                style={{
                  ...text,
                  right: pad,
                  top: pad * 0.6,
                  fontSize: fontS,
                  padding: `0 ${4 * u}px`,
                  opacity: resolved || pendingBlink ? 1 : 0.15,
                  color: inverse ? "#000000" : primaryColor,
                  background: inverse ? primaryColor : "transparent",
                  textShadow: inverse ? "none" : glow,
                }}
              >
                {status}
              </div>
              <div style={{ ...text, left: pad, top: pad * 0.6 + fontS * 2.2, fontSize: fontS }}>
                {typedLines.map((line, k) => (
                  <div key={k} style={{ height: fontS * 1.2 }}>
                    {line}
                    {k === cursorLine && cursorOn ? (
                      <span style={{ display: "inline-block", width: fontS * 0.6, height: fontS * 0.95, background: primaryColor, verticalAlign: "text-bottom", marginLeft: 2 * u }} />
                    ) : null}
                  </div>
                ))}
              </div>
              <div style={{ ...text, left: pad, bottom: pad * 0.6, fontSize: fontS }}>{chain.model}</div>
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

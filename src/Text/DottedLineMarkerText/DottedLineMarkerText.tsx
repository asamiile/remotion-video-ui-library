import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { DottedLineMarkerTextSchemaType } from "./dotted-line-marker-text.schema";
import { JETBRAINS_MONO_FONT_FAMILY } from "../../helpers/font-jetbrains-mono";
import { resolveCompositionBackdropColor } from "../../helpers/transparent-composition-backdrop";

export const DottedLineRow: React.FC<{
  leftText: string;
  rightText: string;
  fontSize: number;
  textColor: string;
  /** Overrides the rendered left-text node (e.g. a glitch effect) while keeping `leftText` for width estimation. */
  leftContent?: React.ReactNode;
  /** Overrides the rendered right-text node (e.g. a glitch effect) while keeping `rightText` for layout. */
  rightContent?: React.ReactNode;
}> = ({
  leftText,
  rightText,
  fontSize,
  textColor,
  leftContent,
  rightContent,
}) => {
  const frame = useCurrentFrame();

  const containerWidth = 1610;
  // widths of each element
  const marginPx = 40; // left/right margin
  const rightTextWidth = 60; // fixed width of the right text (number)
  const leftTextWidthEstimate = leftText.length * (fontSize * 0.5); // estimated width of the left text

  // dashed line: moves one character left per second and blinks
  // 1 second = 30 frames (30fps)
  const charWidth = fontSize * 0.5; // width of one character
  const dotScrollDurationFrames = 30; // one character per second

  // scroll offset
  const dotScrollOffset = interpolate(
    frame % dotScrollDurationFrames,
    [0, dotScrollDurationFrames],
    [0, -charWidth],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // blink (0.3s period)
  const blinkDuration = 9; // 0.3s = 9 frames (30fps)
  const blinkPhase = frame % blinkDuration;
  const dotOpacity = interpolate(
    blinkPhase,
    [0, blinkDuration / 2, blinkDuration],
    [1, 1, 0.15],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // dashed line length depends on the available width
  const availableWidth = containerWidth - marginPx * 2 - leftTextWidthEstimate - rightTextWidth - 40; // 40px: gaps beside the dashes

  // build the dash string for that width
  const dotsCount = Math.max(
    Math.floor(availableWidth / (fontSize * 0.5)),
    10
  );
  const dotPattern = "·".repeat(dotsCount);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        fontFamily: JETBRAINS_MONO_FONT_FAMILY,
        fontSize: `${fontSize}px`,
        fontWeight: 400,
        color: textColor,
        letterSpacing: "0.02em",
        whiteSpace: "nowrap",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* left margin */}
      <div style={{ width: `${marginPx}px`, flexShrink: 0 }} />

      {/* left text */}
      <div
        style={{
          flexShrink: 0,
        }}
      >
        {leftContent ?? leftText}
      </div>

      {/* gap between left text and dashes */}
      <div style={{ width: "20px", flexShrink: 0 }} />

      {/* dashes: blink + scroll */}
      <div
        style={{
          flex: "1 1 auto",
          overflow: "hidden",
          fontSize: `${fontSize}px`,
          lineHeight: "1",
          textAlign: "center",
          minWidth: "100px",
        }}
      >
        <div
          style={{
            opacity: dotOpacity,
            transform: `translateX(${dotScrollOffset}px)`,
          }}
        >
          {dotPattern}
        </div>
      </div>

      {/* gap between dashes and right text */}
      <div style={{ width: "20px", flexShrink: 0 }} />

      {/* right text, fixed width */}
      <div
        style={{
          flexShrink: 0,
          width: "60px",
          textAlign: "right",
        }}
      >
        {rightContent ?? rightText}
      </div>

      {/* right margin */}
      <div style={{ width: `${marginPx}px`, flexShrink: 0 }} />
    </div>
  );
};

export const DottedLineMarkerText: React.FC<DottedLineMarkerTextSchemaType> =
  ({
    fontSize,
    textColor,
    backgroundColor,
    items,
  }) => {

    return (
      <AbsoluteFill
        style={{
          backgroundColor: resolveCompositionBackdropColor(backgroundColor),
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "1610px",
            height: "950px",
            display: "flex",
            flexDirection: "column",
            gap: "40px",
          }}
        >
          {/* only the configured items */}
          {items.map((item, itemIndex) => (
            <DottedLineRow
              key={`item-${itemIndex}`}
              leftText={item.leftText}
              rightText={item.rightText}
              fontSize={fontSize}
              textColor={textColor}
            />
          ))}
        </div>
      </AbsoluteFill>
    );
  };

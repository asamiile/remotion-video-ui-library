import React from "react";
import {
  AbsoluteFill,
  getRemotionEnvironment,
  Img,
  staticFile,
} from "remotion";
import {
  resolveCanvasPreviewLayer,
  type CanvasPreviewLayer,
} from "../config/composition-canvas-preview";

function shouldShowCanvasPreviewLayer(): boolean {
  return (
    getRemotionEnvironment().isStudio ||
    process.env.REMOTION_CANVAS_BACKGROUND === "1"
  );
}

function PreviewBackdrop({ layer }: { layer: CanvasPreviewLayer }) {
  if (layer.kind === "color") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: layer.color,
        }}
      />
    );
  }
  const fit = layer.objectFit ?? "cover";
  return (
    <Img
      src={staticFile(layer.src)}
      style={{
        width: "100%",
        height: "100%",
        objectFit: fit,
        objectPosition: "50% 50%",
      }}
    />
  );
}

// Catalog previews (scripts/catalog/build.cjs) are rendered with a burned-in
// watermark so the published previews cannot stand in for the real renders.
function shouldShowCatalogWatermark(): boolean {
  return process.env.REMOTION_CATALOG_PREVIEW === "1";
}

const CatalogWatermark: React.FC = () => (
  <AbsoluteFill
    style={{
      zIndex: 2,
      pointerEvents: "none",
      overflow: "hidden",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        transform: "rotate(-24deg)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "4vh",
      }}
    >
      {[0, 1, 2].map((row) => (
        <div
          key={row}
          style={{
            fontFamily: "Arial, Helvetica, sans-serif",
            fontWeight: 900,
            fontSize: "16vh",
            letterSpacing: "0.12em",
            whiteSpace: "nowrap",
            color: "rgba(255, 255, 255, 0.24)",
            WebkitTextStroke: "0.3vh rgba(0, 0, 0, 0.25)",
            marginLeft: row === 1 ? "30vh" : 0,
          }}
        >
          PREVIEW PREVIEW PREVIEW
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

export const CanvasPreviewShell: React.FC<{
  compositionId: string;
  children: React.ReactNode;
}> = ({ compositionId, children }) => {
  const layer = resolveCanvasPreviewLayer(compositionId);
  const showBackdrop = shouldShowCanvasPreviewLayer() && layer !== undefined;

  if (shouldShowCatalogWatermark()) {
    return (
      <AbsoluteFill>
        {showBackdrop ? (
          <AbsoluteFill style={{ zIndex: 0, pointerEvents: "none" }}>
            <PreviewBackdrop layer={layer} />
          </AbsoluteFill>
        ) : null}
        <AbsoluteFill style={{ zIndex: 1 }}>{children}</AbsoluteFill>
        <CatalogWatermark />
      </AbsoluteFill>
    );
  }

  if (!showBackdrop) {
    return <>{children}</>;
  }

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ zIndex: 0, pointerEvents: "none" }}>
        <PreviewBackdrop layer={layer} />
      </AbsoluteFill>
      <AbsoluteFill style={{ zIndex: 1 }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

export function withCanvasPreview<P extends object>(
  compositionId: string,
  Inner: React.FC<P>,
): React.FC<P> {
  const Wrapped: React.FC<P> = (props) => (
    <CanvasPreviewShell compositionId={compositionId}>
      <Inner {...props} />
    </CanvasPreviewShell>
  );
  Wrapped.displayName = `CanvasPreview(${compositionId})`;
  return Wrapped;
}

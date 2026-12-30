#!/bin/bash

# Remotion composition rendering script.
#
# Every render goes through scripts/render-all.cjs: one bundle, one browser,
# and output folders taken from the real Studio <Folder> tree (no hand-kept
# mapping). Outputs: <output folder>/<Studio folder>/<BaseId>/ (see
# .agents/rules/rendering.md). Verified outputs move to Google Drive when
# REMOTION_UPLOAD_REMOTE is set.
#
# Usage: ./render.sh help (the subcommand list there is authoritative).
#
#   ./render.sh NeonText-LchikaOrangeJp            # specific composition ID(s)
#   ./render.sh --alpha ScanEchoTransition         # a family, as transparent ProRes
#   ./render.sh select 'folder:Background/Overlay' # any Studio folder or ID glob
#   ./render.sh --png-sequence CodeStreamVertical  # PNG frames instead of MP4

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# Load .env (see .env.example). Values already set in the environment, e.g.
# `REMOTION_UPLOAD=0 ./render.sh ...`, take precedence. Plain KEY=VALUE lines
# only; nothing is evaluated.
if [ -f "$SCRIPT_DIR/.env" ]; then
  while IFS= read -r line || [ -n "$line" ]; do
    line="${line%$'\r'}"
    case "$line" in ''|'#'*) continue ;; esac
    key="${line%%=*}"
    value="${line#*=}"
    [[ "$key" =~ ^[A-Za-z_][A-Za-z0-9_]*$ ]] || continue
    value="${value#\"}"; value="${value%\"}"
    value="${value#\'}"; value="${value%\'}"
    [ -n "${!key+set}" ] || export "$key=$value"
  done < "$SCRIPT_DIR/.env"
fi

# Output folder: REMOTION_OUTPUT_DIR (absolute, "~/...", or relative to the
# repository root), default <repo>/out. Same rules as scripts/lib/output-dir.cjs.
OUTPUT_DIR="${REMOTION_OUTPUT_DIR:-$SCRIPT_DIR/out}"
case "$OUTPUT_DIR" in
  "~") OUTPUT_DIR="$HOME" ;;
  "~/"*) OUTPUT_DIR="$HOME/${OUTPUT_DIR#"~/"}" ;;
  /*) ;;
  *) OUTPUT_DIR="$SCRIPT_DIR/$OUTPUT_DIR" ;;
esac
export REMOTION_OUTPUT_DIR="$OUTPUT_DIR"
mkdir -p "$OUTPUT_DIR"

# The preview-only canvas background is not baked into renders unless
# --with-canvas-bg is passed; the full-screen backdrop stays opaque unless
# --transparent-bg or --alpha is passed. Both are read at bundle time.
export REMOTION_CANVAS_BACKGROUND=0
export REMOTION_TRANSPARENT_COMPOSITION_BACKDROP=0
export REMOTION_STANDARD_EXPORT=1

OUTPUT_FORMAT="mp4"
EXTRA_ARGS=()
ARGS=()
for arg in "$@"; do
  case "$arg" in
    --with-canvas-bg) export REMOTION_CANVAS_BACKGROUND=1 ;;
    --transparent-bg) export REMOTION_TRANSPARENT_COMPOSITION_BACKDROP=1 ;;
    --png-sequence) OUTPUT_FORMAT="png" ;;
    --alpha) OUTPUT_FORMAT="alpha"; export REMOTION_TRANSPARENT_COMPOSITION_BACKDROP=1 ;;
    --force) EXTRA_ARGS+=(--force) ;;
    *) ARGS+=("$arg") ;;
  esac
done
set -- ${ARGS[@]+"${ARGS[@]}"}

RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

render_all() {
  node "$SCRIPT_DIR/scripts/render-all.cjs" "$OUTPUT_FORMAT" "$@" ${EXTRA_ARGS[@]+"${EXTRA_ARGS[@]}"}
}

# Render a selection: Studio folder prefixes ("folder:Text") and/or ID globs,
# comma-separated, "!" to exclude. `-5s` variants follow their base ID.
render_select() {
  echo -e "${YELLOW}🎬 Rendering: $1${NC}"
  render_all --select "$1"
}

# Render exact composition IDs with a single bundle.
render_ids() {
  local list
  list="$(mktemp -t remotion-ids)"
  printf '%s\n' "$@" > "$list"
  echo -e "${YELLOW}🎬 Rendering $# composition ID(s)${NC}"
  local status=0
  render_all --ids "$list" || status=$?
  rm -f "$list"
  return "$status"
}

# Named groups kept for convenience. Each is only a selection; adding a
# composition never requires editing this file.
group_spec() {
  case "$1" in
    Intro|intro) echo "Intro" ;;
    LoadingIcon|loadingicon) echo "LoadingIcon-*" ;;
    Loading|loading) echo "folder:Loading,!LoadingIcon-*" ;;
    Location|location) echo "Location-*" ;;
    MiniMap|minimap) echo "MiniMap-*" ;;
    AudioSpectrum|audiospectrum) echo "AudioSpectrum-*" ;;
    TextEffects|texteffects|text-effects) echo "folder:Text,!Location-*" ;;
    TextEffectsJp|texteffectsjp|jp-text-effects|text-effects-jp)
      echo "NeonText-LchikaOrangeJp,SlideInCaption-RefWhiteJp,GlitchText-HarshSignalJp,WireText-TraceJp,NeonText-RainbowRoundedTubeJp,LightSweepText-RapidJp,TypewriterText-JpComment,ShakeText-TrialJp,ConfettiPopText-RichPopJp" ;;
    OneTake|onetake) echo "OneTake-*" ;;
    Background|background) echo "folder:Background" ;;
    UI|ui) echo "folder:UI" ;;
    FlickerTitle|flickertitle) echo "FlickerTitle,FlickerTitle-*" ;;
    GlitchTransitionBridge|glitchtransitionbridge) echo "GlitchTransitionBridge" ;;
    DottedLineMarkerTextTransition|dottedlinemarkertexttransition) echo "DottedLineMarkerText-GlitchHandover" ;;
    InkRippleTransition|inkrippletransition) echo "InkRippleTransition" ;;
    RackFocusBokehTransition|rackfocusbokehtransition) echo "RackFocusBokehTransition" ;;
    Burst|burst) echo "Burst" ;;
    ShatterCrackTransition|shattercracktransition) echo "ShatterCrackTransition" ;;
    ZoomBlurTransition|zoomblurtransition) echo "ZoomBlurTransition" ;;
    InkBleedTransition|inkbleedtransition) echo "InkBleedTransition-*" ;;
    VolumetricSmokeTransition|volumetricsmoketransition) echo "VolumetricSmokeTransition-*" ;;
    DistressTransition|distresstransition) echo "DistressTransition-*" ;;
    ScanEchoTransition|scanechotransition) echo "ScanEchoTransition-*" ;;
    GlitchShaderTransition|glitchshadertransition)
      echo "CodecCorruptTransition-*,PixelSortTransition-*,CrtPowerOffTransition-*" ;;
    MaterialTransition|materialtransition)
      echo "SuminagashiTransition-*,DryBrushTransition-*,WaterRippleTransition-*,TornPaperTransition-*,GrungeTransition-*" ;;
    ShaderSciFi|shaderscifi)
      echo "*ShaderTransition,PlasmaEdgeArcShader,VolumetricLightScanShader,EnergyContourLinesShader" ;;
    SciFiOverlay|scifioverlay)
      echo "TacticalScanOverlay,SignalInterferenceOverlay,DataAcquisitionLines,HolographicNoiseOverlay,ReticleTrackingOverlay,CinematicDiagnosticFrame,VolumetricGridOverlay,DigitalDebrisOverlay,BiometricScanOverlay,QuantumParticleOverlay" ;;
    TextlessSciFiOverlay|textlessscifioverlay)
      echo "ScannerSweepOverlay,ChromaticSignalTear,CircuitTracePulse,HologramDepthSlices,TargetBracketSwarm,PerspectiveGridPulse,EnergyContourLines,GlitchBlockDisplacement,ParticleConnectionField,LensSensorArtifacts,VolumetricLightScan,DigitalFragmentDrift,PlasmaEdgeArc,RadialInterfacePulse,CompressionNoiseBurst,SyntheticFilmGrain,RefractiveWaveDistortion,ApertureIrisOverlay" ;;
    *) return 1 ;;
  esac
}

show_help() {
  cat <<EOF
Usage: $0 [--png-sequence|--alpha] [--transparent-bg] [--with-canvas-bg] [--force] <command|CompositionId...>

Formats (default: H.264 MP4)
  --alpha            Transparent ProRes 4444 MOV
  --png-sequence     PNG frames
  --transparent-bg   Transparent full-screen backdrop and vignette
  --with-canvas-bg   Include the preview-only background layer
  --force            Re-render MP4s that already exist (locally or on Drive)

Commands
  <CompositionId>... Render these IDs (as shown in Studio)
  list <file>        Render the IDs listed in <file>, one per line
  select <spec>      Render a selection: "folder:Effect/Transition", "NeonText-*",
                     comma-separated, "!" to exclude (e.g. "folder:Loading,!LoadingIcon-*")
  all                Render every composition (default)
  overlays           Export overlay candidates after checking transparency (use --alpha)
  manifest           Print every composition and its output path (no rendering)
  check              Verify the Studio folder layout and output paths (no rendering)
  upload             Move everything left in the output folder to Google Drive
  migrate-layout     Move existing renders to their current Studio folders
                     (output folder and Drive); dry run unless --apply

Groups (shortcuts for select)
  Intro LoadingIcon Loading Location MiniMap AudioSpectrum TextEffects TextEffectsJp
  OneTake Background UI FlickerTitle GlitchTransitionBridge DottedLineMarkerTextTransition
  InkRippleTransition RackFocusBokehTransition Burst ShatterCrackTransition ZoomBlurTransition
  InkBleedTransition VolumetricSmokeTransition DistressTransition ScanEchoTransition
  GlitchShaderTransition MaterialTransition ShaderSciFi SciFiOverlay TextlessSciFiOverlay
EOF
}

main() {
  local command="${1:-all}"
  case "$command" in
    help|-h|--help) show_help ;;
    all) render_all ;;
    overlays) render_all --overlays ;;
    manifest) render_all --plan ;;
    check)
      node "$SCRIPT_DIR/scripts/check-composition-layout.cjs"
      render_all --plan
      ;;
    upload) node "$SCRIPT_DIR/scripts/upload-renders.cjs" --all ;;
    migrate-layout) shift; node "$SCRIPT_DIR/scripts/migrate-output-layout.cjs" "$@" ;;
    list)
      if [ -z "${2:-}" ] || [ ! -f "$2" ]; then
        echo -e "${RED}✗ Usage: $0 [--alpha] list <file with one CompositionId per line>${NC}" >&2
        exit 1
      fi
      render_all --ids "$2"
      ;;
    select)
      if [ -z "${2:-}" ]; then
        echo -e "${RED}✗ Usage: $0 select <spec>${NC}" >&2
        exit 1
      fi
      render_select "$2"
      ;;
    *)
      local spec
      if [ "$#" -eq 1 ] && spec="$(group_spec "$command")"; then
        render_select "$spec"
      else
        render_ids "$@"
      fi
      ;;
  esac
}

echo -e "${YELLOW}🎬 Remotion Composition Rendering Script${NC}"
echo "Output directory: $OUTPUT_DIR"
echo ""
main "$@"

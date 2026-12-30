import { LidarPointCloudTemplate } from "./Background/LidarPointCloud/LidarPointCloudTemplate";
import {
  lidarPointCloudDurationFrames,
  lidarPointCloudPatterns,
  lidarPointCloudSchema,
} from "./Background/LidarPointCloud/lidar-point-cloud.schema";
import { SceneUnderstandingTemplate } from "./Background/SceneUnderstanding/SceneUnderstandingTemplate";
import {
  sceneUnderstandingDurationFrames,
  sceneUnderstandingPatterns,
  sceneUnderstandingSchema,
} from "./Background/SceneUnderstanding/scene-understanding.schema";
import { OpticalFlowTemplate } from "./Background/OpticalFlow/OpticalFlowTemplate";
import {
  opticalFlowDurationFrames,
  opticalFlowPatterns,
  opticalFlowSchema,
} from "./Background/OpticalFlow/optical-flow.schema";
import { ThermalDroneTemplate } from "./Background/ThermalDrone/ThermalDroneTemplate";
import {
  thermalDroneDurationFrames,
  thermalDronePatterns,
  thermalDroneSchema,
} from "./Background/ThermalDrone/thermal-drone.schema";
import { PoseEstimationTemplate } from "./Background/PoseEstimation/PoseEstimationTemplate";
import {
  poseEstimationDurationFrames,
  poseEstimationPatterns,
  poseEstimationSchema,
} from "./Background/PoseEstimation/pose-estimation.schema";
import {
  mergedHalftoneDotsPatterns,
  mergedSegmentCounterWallPatterns,
  mergedSparseGlyphFieldPatterns,
} from "./composition/composition-merged-background";
import { Folder } from "remotion";
import { AmbientBlurOrbsTemplate } from "./Background/AmbientBlurOrbs/AmbientBlurOrbsTemplate";
import { ambientBlurOrbsSchema } from "./Background/AmbientBlurOrbs/ambient-blur-orbs.schema";
import {
  defaultAmbientBlurOrbsProps,
  ambientBlurOrbsDurationFrames,
} from "./Background/AmbientBlurOrbs/ambient-blur-orbs.schema";
import { ScanLineTemplate } from "./Background/ScanLine/ScanLineTemplate";
import { scanLineSchema } from "./Background/ScanLine/scan-line.schema";
import { scanLinePatterns } from "./Background/ScanLine/scan-line.schema";
import { DuotoneGradeOverlayTemplate } from "./Background/DuotoneGradeOverlay/DuotoneGradeOverlayTemplate";
import { duotoneGradeOverlaySchema } from "./Background/DuotoneGradeOverlay/duotone-grade-overlay.schema";
import { duotoneGradeOverlayPatterns } from "./Background/DuotoneGradeOverlay/duotone-grade-overlay.schema";
import { FilmGrainOverlayTemplate } from "./Background/FilmGrainOverlay/FilmGrainOverlayTemplate";
import { filmGrainOverlaySchema } from "./Background/FilmGrainOverlay/film-grain-overlay.schema";
import { filmGrainOverlayPatterns } from "./Background/FilmGrainOverlay/film-grain-overlay.schema";
import { LetterboxOverlayTemplate } from "./Background/LetterboxOverlay/LetterboxOverlayTemplate";
import { letterboxOverlaySchema } from "./Background/LetterboxOverlay/letterbox-overlay.schema";
import { letterboxOverlayPatterns } from "./Background/LetterboxOverlay/letterbox-overlay.schema";
import { PosterizeGradeOverlayTemplate } from "./Background/PosterizeGradeOverlay/PosterizeGradeOverlayTemplate";
import { posterizeGradeOverlaySchema } from "./Background/PosterizeGradeOverlay/posterize-grade-overlay.schema";
import { posterizeGradeOverlayPatterns } from "./Background/PosterizeGradeOverlay/posterize-grade-overlay.schema";
import { EmblemMontageBlurTemplate } from "./Background/EmblemMontageBlur/EmblemMontageBlurTemplate";
import { emblemMontageBlurSchema } from "./Background/EmblemMontageBlur/emblem-montage-blur.schema";
import { emblemMontageBlurPatterns } from "./Background/EmblemMontageBlur/emblem-montage-blur.schema";
import { SunsetLensFlareOverlayTemplate } from "./Background/SunsetLensFlareOverlay/SunsetLensFlareOverlayTemplate";
import { sunsetLensFlareOverlaySchema } from "./Background/SunsetLensFlareOverlay/sunset-lens-flare-overlay.schema";
import { sunsetLensFlareOverlayPatterns } from "./Background/SunsetLensFlareOverlay/sunset-lens-flare-overlay.schema";
import { AgedParchmentOverlayTemplate } from "./Background/AgedParchmentOverlay/AgedParchmentOverlayTemplate";
import { agedParchmentOverlaySchema } from "./Background/AgedParchmentOverlay/aged-parchment-overlay.schema";
import { agedParchmentOverlayPatterns } from "./Background/AgedParchmentOverlay/aged-parchment-overlay.schema";
import { StarfieldPlanetSilhouetteTemplate } from "./Background/StarfieldPlanetSilhouette/StarfieldPlanetSilhouetteTemplate";
import { starfieldPlanetSilhouetteSchema } from "./Background/StarfieldPlanetSilhouette/starfield-planet-silhouette.schema";
import { starfieldPlanetSilhouettePatterns } from "./Background/StarfieldPlanetSilhouette/starfield-planet-silhouette.schema";
import { SilhouetteDreamBackdropTemplate } from "./Background/SilhouetteDreamBackdrop/SilhouetteDreamBackdropTemplate";
import { silhouetteDreamBackdropSchema } from "./Background/SilhouetteDreamBackdrop/silhouette-dream-backdrop.schema";
import { silhouetteDreamBackdropPatterns } from "./Background/SilhouetteDreamBackdrop/silhouette-dream-backdrop.schema";
import { CodeNoiseWallTemplate } from "./Background/CodeNoiseWall/CodeNoiseWallTemplate";
import { SparseGlyphFieldTemplate } from "./Background/SparseGlyphField/SparseGlyphFieldTemplate";
import {
  sparseGlyphFieldDurationFrames,
  sparseGlyphFieldSchema,
} from "./Background/SparseGlyphField/sparse-glyph-field.schema";
import { SegmentCounterWallTemplate } from "./Background/SegmentCounterWall/SegmentCounterWallTemplate";
import {
  segmentCounterWallDurationFrames,
  segmentCounterWallSchema,
} from "./Background/SegmentCounterWall/segment-counter-wall.schema";
import { codeNoiseWallSchema } from "./Background/CodeNoiseWall/code-noise-wall.schema";
import { codeNoiseWallPatterns } from "./Background/CodeNoiseWall/code-noise-wall.schema";
import { ParticleTerrainMeshTemplate } from "./Background/ParticleTerrainMesh/ParticleTerrainMeshTemplate";
import { particleTerrainMeshSchema } from "./Background/ParticleTerrainMesh/particle-terrain-mesh.schema";
import { particleTerrainMeshPatterns } from "./Background/ParticleTerrainMesh/particle-terrain-mesh.schema";
import { InterlaceGlowBandTemplate } from "./Background/InterlaceGlowBand/InterlaceGlowBandTemplate";
import { interlaceGlowBandSchema } from "./Background/InterlaceGlowBand/interlace-glow-band.schema";
import { interlaceGlowBandPatterns } from "./Background/InterlaceGlowBand/interlace-glow-band.schema";
import { WaveInterferenceLinesTemplate } from "./Background/WaveInterferenceLines/WaveInterferenceLinesTemplate";
import { waveInterferenceLinesSchema } from "./Background/WaveInterferenceLines/wave-interference-lines.schema";
import { waveInterferenceLinesPatterns } from "./Background/WaveInterferenceLines/wave-interference-lines.schema";
import { StripeWaveFieldTemplate } from "./Background/StripeWaveField/StripeWaveFieldTemplate";
import { stripeWaveFieldSchema } from "./Background/StripeWaveField/stripe-wave-field.schema";
import { stripeWaveFieldPatterns } from "./Background/StripeWaveField/stripe-wave-field.schema";
import { HalftoneWaveformTemplate } from "./Background/HalftoneWaveform/HalftoneWaveformTemplate";
import { halftoneWaveformSchema } from "./Background/HalftoneWaveform/halftone-waveform.schema";
import { halftoneWaveformPatterns } from "./Background/HalftoneWaveform/halftone-waveform.schema";
import { HolographicDepthGridTemplate } from "./Background/HolographicDepthGrid/HolographicDepthGridTemplate";
import {
  holographicDepthGridDurationFrames,
  holographicDepthGridPatterns,
  holographicDepthGridSchema,
} from "./Background/HolographicDepthGrid/holographic-depth-grid.schema";
import { SignalInterferenceOverlayTemplate } from "./Background/SignalInterferenceOverlay/SignalInterferenceOverlayTemplate";
import {
  signalInterferenceOverlayDurationFrames,
  signalInterferenceOverlayPatterns,
  signalInterferenceOverlaySchema,
} from "./Background/SignalInterferenceOverlay/signal-interference-overlay.schema";
import { WireframeBuildTemplate } from "./Background/WireframeBuild/WireframeBuildTemplate";
import {
  wireframeBuildDurationFrames,
  wireframeBuildPatterns,
  wireframeBuildSchema,
} from "./Background/WireframeBuild/wireframe-build.schema";
import { DigitalFogTemplate } from "./Background/DigitalFog/DigitalFogTemplate";
import { TvStaticTemplate } from "./Background/TvStatic/TvStaticTemplate";
import {
  tvStaticDurationFrames,
  tvStaticPatterns,
  tvStaticSchema,
} from "./Background/TvStatic/tv-static.schema";
import { AuroraTemplate } from "./Background/Aurora/AuroraTemplate";
import {
  auroraDurationFrames,
  auroraPatterns,
  auroraSchema,
} from "./Background/Aurora/aurora.schema";
import { MarbleFlowTemplate } from "./Background/MarbleFlow/MarbleFlowTemplate";
import {
  marbleFlowDurationFrames,
  marbleFlowPatterns,
  marbleFlowSchema,
} from "./Background/MarbleFlow/marble-flow.schema";
import { FireFlamesTemplate } from "./Background/FireFlames/FireFlamesTemplate";
import {
  fireFlamesDurationFrames,
  fireFlamesPatterns,
  fireFlamesSchema,
} from "./Background/FireFlames/fire-flames.schema";
import { CausticsTemplate } from "./Background/Caustics/CausticsTemplate";
import {
  causticsDurationFrames,
  causticsPatterns,
  causticsSchema,
} from "./Background/Caustics/caustics.schema";
import { NebulaTemplate } from "./Background/Nebula/NebulaTemplate";
import {
  nebulaDurationFrames,
  nebulaPatterns,
  nebulaSchema,
} from "./Background/Nebula/nebula.schema";
import { GradientTemplate } from "./Background/Gradient/GradientTemplate";
import { GeometricTemplate } from "./Background/Geometric/GeometricTemplate";
import {
  geometricDurationFrames,
  geometricFloatPatterns,
  geometricFramePatterns,
  geometricGridPatterns,
  geometricMemphisPatterns,
  geometricOrbitPatterns,
  geometricSchema,
  geometricStripePatterns,
} from "./Background/Geometric/geometric.schema";
import {
  gradientDurationFrames,
  gradientLinearPatterns,
  gradientMarblePatterns,
  gradientMeshPatterns,
  gradientSchema,
  gradientScoopPatterns,
  gradientWavesPatterns,
} from "./Background/Gradient/gradient.schema";
import { RippleRingsTemplate } from "./Background/RippleRings/RippleRingsTemplate";
import {
  rippleRingsDurationFrames,
  rippleRingsPatterns,
  rippleRingsSchema,
} from "./Background/RippleRings/ripple-rings.schema";
import { SpeedLinesTemplate } from "./Background/SpeedLines/SpeedLinesTemplate";
import {
  speedLinesDurationFrames,
  speedLinesPatterns,
  speedLinesSchema,
} from "./Background/SpeedLines/speed-lines.schema";
import { SynthGridTemplate } from "./Background/SynthGrid/SynthGridTemplate";
import {
  synthGridDurationFrames,
  synthGridPatterns,
  synthGridSchema,
} from "./Background/SynthGrid/synth-grid.schema";
import { HalftoneDotsTemplate } from "./Background/HalftoneDots/HalftoneDotsTemplate";
import { HalftoneOverlayTemplate } from "./Background/HalftoneOverlay/HalftoneOverlayTemplate";
import { GrungeOverlayTemplate } from "./Background/GrungeOverlay/GrungeOverlayTemplate";
import { GrungeSurfaceTemplate } from "./Background/GrungeSurface/GrungeSurfaceTemplate";
import {
  grungeSurfaceDurationFrames,
  grungeSurfacePatterns,
  grungeSurfaceSchema,
} from "./Background/GrungeSurface/grunge-surface.schema";
import {
  grungeOverlayDurationFrames,
  grungeOverlayPatterns,
  grungeOverlaySchema,
} from "./Background/GrungeOverlay/grunge-overlay.schema";
import { SprayTextureTemplate } from "./Background/SprayTexture/SprayTextureTemplate";
import {
  sprayTextureDurationFrames,
  sprayTexturePatterns,
  sprayTextureSchema,
} from "./Background/SprayTexture/spray-texture.schema";
import { InkTextureTemplate } from "./Background/InkTexture/InkTextureTemplate";
import {
  inkTextureDurationFrames,
  inkTexturePatterns,
  inkTextureSchema,
} from "./Background/InkTexture/ink-texture.schema";
import { HazeBloomLeakTemplate } from "./Background/HazeBloomLeak/HazeBloomLeakTemplate";
import {
  hazeBloomLeakDurationFrames,
  hazeBloomLeakPatterns,
  hazeBloomLeakSchema,
  hazeBloomLeakVerticalPatterns,
} from "./Background/HazeBloomLeak/haze-bloom-leak.schema";
import { DubEchoTrailsTemplate } from "./Background/DubEchoTrails/DubEchoTrailsTemplate";
import {
  dubEchoTrailsDurationFrames,
  dubEchoTrailsPatterns,
  dubEchoTrailsSchema,
  dubEchoTrailsVerticalPatterns,
} from "./Background/DubEchoTrails/dub-echo-trails.schema";
import { SpectralLinesTemplate } from "./Background/SpectralLines/SpectralLinesTemplate";
import { LaserBeamsTemplate } from "./Background/LaserBeams/LaserBeamsTemplate";
import { WaveShapesTemplate } from "./Background/WaveShapes/WaveShapesTemplate";
import {
  waveShapesDurationFrames,
  waveShapesPatterns,
  waveShapesSchema,
  waveShapesVerticalPatterns,
} from "./Background/WaveShapes/wave-shapes.schema";
import {
  laserBeamsDurationFrames,
  laserBeamsPatterns,
  laserBeamsSchema,
  laserBeamsVerticalPatterns,
} from "./Background/LaserBeams/laser-beams.schema";
import {
  spectralLinesDurationFrames,
  spectralLinesPatterns,
  spectralLinesSchema,
  spectralLinesVerticalPatterns,
} from "./Background/SpectralLines/spectral-lines.schema";
import {
  halftoneOverlayDurationFrames,
  halftoneOverlayPatterns,
  halftoneOverlaySchema,
} from "./Background/HalftoneOverlay/halftone-overlay.schema";
import {
  halftoneDotsDurationFrames,
  halftoneDotsSchema,
} from "./Background/HalftoneDots/halftone-dots.schema";
import { StarfieldTemplate } from "./Background/Starfield/StarfieldTemplate";
import {
  starfieldDurationFrames,
  starfieldPatterns,
  starfieldSchema,
} from "./Background/Starfield/starfield.schema";
import { KaleidoscopeTemplate } from "./Background/Kaleidoscope/KaleidoscopeTemplate";
import {
  kaleidoscopeDurationFrames,
  kaleidoscopePatterns,
  kaleidoscopeSchema,
} from "./Background/Kaleidoscope/kaleidoscope.schema";
import { VoronoiCellsTemplate } from "./Background/VoronoiCells/VoronoiCellsTemplate";
import {
  voronoiCellsDurationFrames,
  voronoiCellsPatterns,
  voronoiCellsSchema,
} from "./Background/VoronoiCells/voronoi-cells.schema";
import { DigitalFogShaderTemplate } from "./Background/DigitalFogShader/DigitalFogShaderTemplate";
import {
  digitalFogShaderDurationFrames,
  digitalFogShaderPatterns,
  digitalFogShaderSchema,
} from "./Background/DigitalFogShader/digital-fog-shader.schema";
import { VolumetricSmokeTemplate } from "./Background/VolumetricSmoke/VolumetricSmokeTemplate";
import {
  volumetricSmokeDurationFrames,
  volumetricSmokePatterns,
  volumetricSmokeSchema,
} from "./Background/VolumetricSmoke/volumetric-smoke.schema";
import {
  digitalFogDurationFrames,
  digitalFogPatterns,
  digitalFogSchema,
} from "./Background/DigitalFog/digital-fog.schema";
import { RandomLinesBackground } from "./Background/RandomLinesBackground/RandomLinesBackground";
import { randomLinesSchema } from "./Background/RandomLinesBackground/random-lines.schema";
import { randomLinesDurationFrames } from "./Background/RandomLinesBackground/random-lines.schema";
import { AngstAnimationTemplate } from "./Background/AngstAnimation/AngstAnimationTemplate";
import {
  angstAnimationSchema,
  defaultAngstAnimationProps,
} from "./Background/AngstAnimation/angst-animation.schema";
import { AngstAnimationMultiShapeTemplate } from "./Background/AngstAnimation/AngstAnimationMultiShapeTemplate";
import {
  angstAnimationMultiShapeSchema,
  defaultAngstAnimationMultiShapeProps,
} from "./Background/AngstAnimation/angst-animation-multi-shape.schema";
import {
  renderComposition,
  renderPatternFamily,
} from "./helpers/composition-helpers";
import { mergedRandomLinesPatterns } from "./composition/composition-merged-background";

export function BackgroundFolder() {
  return (
    <Folder name="Background">
      {renderComposition({
        id: "Background-AmbientBlurOrbs",
        Template: AmbientBlurOrbsTemplate,
        schema: ambientBlurOrbsSchema,
        props: { ...defaultAmbientBlurOrbsProps },
        durationInFrames: ambientBlurOrbsDurationFrames,
      })}

      <Folder name="Atmosphere">
        <Folder name="Caustics">
          {renderPatternFamily({
            patterns: causticsPatterns,
            idPrefix: "Background-Caustics-",
            Template: CausticsTemplate,
            schema: causticsSchema,
            durationInFrames: causticsDurationFrames,
          })}
        </Folder>

        <Folder name="DigitalFog">
          {renderPatternFamily({
            patterns: digitalFogPatterns,
            idPrefix: "Background-DigitalFog-",
            Template: DigitalFogTemplate,
            schema: digitalFogSchema,
            durationInFrames: digitalFogDurationFrames,
          })}
        </Folder>

        <Folder name="DigitalFogShader">
          {renderPatternFamily({
            patterns: digitalFogShaderPatterns,
            idPrefix: "Background-DigitalFogShader-",
            Template: DigitalFogShaderTemplate,
            schema: digitalFogShaderSchema,
            durationInFrames: digitalFogShaderDurationFrames,
          })}
        </Folder>

        <Folder name="FireFlames">
          {renderPatternFamily({
            patterns: fireFlamesPatterns,
            idPrefix: "Background-FireFlames-",
            Template: FireFlamesTemplate,
            schema: fireFlamesSchema,
            durationInFrames: fireFlamesDurationFrames,
          })}
        </Folder>

        <Folder name="Nebula">
          {renderPatternFamily({
            patterns: nebulaPatterns,
            idPrefix: "Background-Nebula-",
            Template: NebulaTemplate,
            schema: nebulaSchema,
            durationInFrames: nebulaDurationFrames,
          })}
        </Folder>

        <Folder name="SilhouetteDreamBackdrop">
          {renderPatternFamily({
            patterns: silhouetteDreamBackdropPatterns,
            idPrefix: "Background-SilhouetteDreamBackdrop-",
            Template: SilhouetteDreamBackdropTemplate,
            schema: silhouetteDreamBackdropSchema,
            durationInFrames: 150,
          })}
        </Folder>

        <Folder name="Starfield">
          {renderPatternFamily({
            patterns: starfieldPatterns,
            idPrefix: "Background-Starfield-",
            Template: StarfieldTemplate,
            schema: starfieldSchema,
            durationInFrames: starfieldDurationFrames,
          })}
        </Folder>

        <Folder name="StarfieldPlanetSilhouette">
          {renderPatternFamily({
            patterns: starfieldPlanetSilhouettePatterns,
            idPrefix: "Background-StarfieldPlanetSilhouette-",
            Template: StarfieldPlanetSilhouetteTemplate,
            schema: starfieldPlanetSilhouetteSchema,
            durationInFrames: 150,
          })}
        </Folder>

        <Folder name="VolumetricSmoke">
          {renderPatternFamily({
            patterns: volumetricSmokePatterns,
            idPrefix: "Background-VolumetricSmoke-",
            Template: VolumetricSmokeTemplate,
            schema: volumetricSmokeSchema,
            durationInFrames: volumetricSmokeDurationFrames,
          })}
        </Folder>
      </Folder>

      <Folder name="Digital">
        <Folder name="CodeNoiseWall">
          {renderPatternFamily({
            patterns: codeNoiseWallPatterns,
            idPrefix: "Background-CodeNoiseWall-",
            Template: CodeNoiseWallTemplate,
            schema: codeNoiseWallSchema,
            durationInFrames: 150,
          })}
        </Folder>

        <Folder name="HolographicDepthGrid">
          {renderPatternFamily({
            patterns: holographicDepthGridPatterns,
            idPrefix: "Background-HolographicDepthGrid-",
            Template: HolographicDepthGridTemplate,
            schema: holographicDepthGridSchema,
            durationInFrames: holographicDepthGridDurationFrames,
          })}
        </Folder>

        <Folder name="ParticleTerrainMesh">
          {renderPatternFamily({
            patterns: particleTerrainMeshPatterns,
            idPrefix: "Background-ParticleTerrainMesh-",
            Template: ParticleTerrainMeshTemplate,
            schema: particleTerrainMeshSchema,
            durationInFrames: 150,
          })}
        </Folder>

        <Folder name="SegmentCounterWall">
          {renderPatternFamily({
            patterns: mergedSegmentCounterWallPatterns,
            idPrefix: "Background-SegmentCounterWall-",
            Template: SegmentCounterWallTemplate,
            schema: segmentCounterWallSchema,
            durationInFrames: segmentCounterWallDurationFrames,
          })}
        </Folder>

        <Folder name="SparseGlyphField">
          {renderPatternFamily({
            patterns: mergedSparseGlyphFieldPatterns,
            idPrefix: "Background-SparseGlyphField-",
            Template: SparseGlyphFieldTemplate,
            schema: sparseGlyphFieldSchema,
            durationInFrames: sparseGlyphFieldDurationFrames,
          })}
        </Folder>

        <Folder name="SynthGrid">
          {renderPatternFamily({
            patterns: synthGridPatterns,
            idPrefix: "Background-SynthGrid-",
            Template: SynthGridTemplate,
            schema: synthGridSchema,
            durationInFrames: synthGridDurationFrames,
          })}
        </Folder>

        <Folder name="WireframeBuild">
          {renderPatternFamily({
            patterns: wireframeBuildPatterns,
            idPrefix: "Background-WireframeBuild-",
            Template: WireframeBuildTemplate,
            schema: wireframeBuildSchema,
            durationInFrames: wireframeBuildDurationFrames,
          })}
        </Folder>
      </Folder>

      <Folder name="Geometric">
        <Folder name="Float">
          {renderPatternFamily({
            patterns: geometricFloatPatterns,
            idPrefix: "Background-Geometric-",
            Template: GeometricTemplate,
            schema: geometricSchema,
            durationInFrames: geometricDurationFrames,
          })}
        </Folder>

        <Folder name="Frame">
          {renderPatternFamily({
            patterns: geometricFramePatterns,
            idPrefix: "Background-Geometric-",
            Template: GeometricTemplate,
            schema: geometricSchema,
            durationInFrames: geometricDurationFrames,
          })}
        </Folder>

        <Folder name="Grid">
          {renderPatternFamily({
            patterns: geometricGridPatterns,
            idPrefix: "Background-Geometric-",
            Template: GeometricTemplate,
            schema: geometricSchema,
            durationInFrames: geometricDurationFrames,
          })}
        </Folder>

        <Folder name="Kaleidoscope">
          {renderPatternFamily({
            patterns: kaleidoscopePatterns,
            idPrefix: "Background-Kaleidoscope-",
            Template: KaleidoscopeTemplate,
            schema: kaleidoscopeSchema,
            durationInFrames: kaleidoscopeDurationFrames,
          })}
        </Folder>

        <Folder name="Memphis">
          {renderPatternFamily({
            patterns: geometricMemphisPatterns,
            idPrefix: "Background-Geometric-",
            Template: GeometricTemplate,
            schema: geometricSchema,
            durationInFrames: geometricDurationFrames,
          })}
        </Folder>

        <Folder name="Orbit">
          {renderPatternFamily({
            patterns: geometricOrbitPatterns,
            idPrefix: "Background-Geometric-",
            Template: GeometricTemplate,
            schema: geometricSchema,
            durationInFrames: geometricDurationFrames,
          })}
        </Folder>

        <Folder name="Stripe">
          {renderPatternFamily({
            patterns: geometricStripePatterns,
            idPrefix: "Background-Geometric-",
            Template: GeometricTemplate,
            schema: geometricSchema,
            durationInFrames: geometricDurationFrames,
          })}
        </Folder>

        <Folder name="VoronoiCells">
          {renderPatternFamily({
            patterns: voronoiCellsPatterns,
            idPrefix: "Background-VoronoiCells-",
            Template: VoronoiCellsTemplate,
            schema: voronoiCellsSchema,
            durationInFrames: voronoiCellsDurationFrames,
          })}
        </Folder>

        <Folder name="WaveShapes">
          {renderPatternFamily({
            patterns: waveShapesPatterns,
            idPrefix: "Background-WaveShapes-",
            Template: WaveShapesTemplate,
            schema: waveShapesSchema,
            durationInFrames: waveShapesDurationFrames,
          })}
          {renderPatternFamily({
            patterns: waveShapesVerticalPatterns,
            idPrefix: "Background-WaveShapes-",
            Template: WaveShapesTemplate,
            schema: waveShapesSchema,
            width: 1080,
            height: 1920,
            durationInFrames: waveShapesDurationFrames,
          })}
        </Folder>
      </Folder>

      <Folder name="Gradient">
        <Folder name="Aurora">
          {renderPatternFamily({
            patterns: auroraPatterns,
            idPrefix: "Background-Aurora-",
            Template: AuroraTemplate,
            schema: auroraSchema,
            durationInFrames: auroraDurationFrames,
          })}
        </Folder>

        <Folder name="Linear">
          {renderPatternFamily({
            patterns: gradientLinearPatterns,
            idPrefix: "Background-Gradient-",
            Template: GradientTemplate,
            schema: gradientSchema,
            durationInFrames: gradientDurationFrames,
          })}
        </Folder>

        <Folder name="Marble">
          {renderPatternFamily({
            patterns: gradientMarblePatterns,
            idPrefix: "Background-Gradient-",
            Template: GradientTemplate,
            schema: gradientSchema,
            durationInFrames: gradientDurationFrames,
          })}
        </Folder>

        <Folder name="MarbleFlow">
          {renderPatternFamily({
            patterns: marbleFlowPatterns,
            idPrefix: "Background-MarbleFlow-",
            Template: MarbleFlowTemplate,
            schema: marbleFlowSchema,
            durationInFrames: marbleFlowDurationFrames,
          })}
        </Folder>

        <Folder name="Mesh">
          {renderPatternFamily({
            patterns: gradientMeshPatterns,
            idPrefix: "Background-Gradient-",
            Template: GradientTemplate,
            schema: gradientSchema,
            durationInFrames: gradientDurationFrames,
          })}
        </Folder>

        <Folder name="Scoop">
          {renderPatternFamily({
            patterns: gradientScoopPatterns,
            idPrefix: "Background-Gradient-",
            Template: GradientTemplate,
            schema: gradientSchema,
            durationInFrames: gradientDurationFrames,
          })}
        </Folder>

        <Folder name="Waves">
          {renderPatternFamily({
            patterns: gradientWavesPatterns,
            idPrefix: "Background-Gradient-",
            Template: GradientTemplate,
            schema: gradientSchema,
            durationInFrames: gradientDurationFrames,
          })}
        </Folder>
      </Folder>

      <Folder name="Lines">
        <Folder name="AngstAnimation">
          {renderComposition({
            id: "AngstAnimation",
            Template: AngstAnimationTemplate,
            schema: angstAnimationSchema,
            props: defaultAngstAnimationProps,
            durationInFrames: 900,
          })}
          {renderComposition({
            id: "AngstAnimationMultiShape",
            Template: AngstAnimationMultiShapeTemplate,
            schema: angstAnimationMultiShapeSchema,
            props: defaultAngstAnimationMultiShapeProps,
            durationInFrames: 900,
          })}
        </Folder>

        <Folder name="LaserBeams">
          {renderPatternFamily({
            patterns: laserBeamsPatterns,
            idPrefix: "Background-LaserBeams-",
            Template: LaserBeamsTemplate,
            schema: laserBeamsSchema,
            durationInFrames: laserBeamsDurationFrames,
          })}
          {renderPatternFamily({
            patterns: laserBeamsVerticalPatterns,
            idPrefix: "Background-LaserBeams-",
            Template: LaserBeamsTemplate,
            schema: laserBeamsSchema,
            width: 1080,
            height: 1920,
            durationInFrames: laserBeamsDurationFrames,
          })}
        </Folder>

        <Folder name="RandomLines">
          {Object.entries(mergedRandomLinesPatterns).map(
            ([patternName, props]) =>
              renderComposition({
                id: `RandomLinesBackground-${patternName}`,
                Template: RandomLinesBackground,
                schema: randomLinesSchema,
                props: props,
                durationInFrames: randomLinesDurationFrames,
              }),
          )}
        </Folder>

        <Folder name="RippleRings">
          {renderPatternFamily({
            patterns: rippleRingsPatterns,
            idPrefix: "Background-RippleRings-",
            Template: RippleRingsTemplate,
            schema: rippleRingsSchema,
            durationInFrames: rippleRingsDurationFrames,
          })}
        </Folder>

        <Folder name="SpectralLines">
          {renderPatternFamily({
            patterns: spectralLinesPatterns,
            idPrefix: "Background-SpectralLines-",
            Template: SpectralLinesTemplate,
            schema: spectralLinesSchema,
            durationInFrames: spectralLinesDurationFrames,
          })}
          {renderPatternFamily({
            patterns: spectralLinesVerticalPatterns,
            idPrefix: "Background-SpectralLines-",
            Template: SpectralLinesTemplate,
            schema: spectralLinesSchema,
            width: 1080,
            height: 1920,
            durationInFrames: spectralLinesDurationFrames,
          })}
        </Folder>

        <Folder name="SpeedLines">
          {renderPatternFamily({
            patterns: speedLinesPatterns,
            idPrefix: "Background-SpeedLines-",
            Template: SpeedLinesTemplate,
            schema: speedLinesSchema,
            durationInFrames: speedLinesDurationFrames,
          })}
        </Folder>

        <Folder name="StripeWaveField">
          {renderPatternFamily({
            patterns: stripeWaveFieldPatterns,
            idPrefix: "Background-StripeWaveField-",
            Template: StripeWaveFieldTemplate,
            schema: stripeWaveFieldSchema,
            durationInFrames: 200,
          })}
        </Folder>

        <Folder name="WaveInterferenceLines">
          {renderPatternFamily({
            patterns: waveInterferenceLinesPatterns,
            idPrefix: "Background-WaveInterferenceLines-",
            Template: WaveInterferenceLinesTemplate,
            schema: waveInterferenceLinesSchema,
            durationInFrames: 150,
          })}
        </Folder>
      </Folder>

      <Folder name="Overlay">
        <Folder name="AgedParchmentOverlay">
          {renderPatternFamily({
            patterns: agedParchmentOverlayPatterns,
            idPrefix: "Background-AgedParchmentOverlay-",
            Template: AgedParchmentOverlayTemplate,
            schema: agedParchmentOverlaySchema,
            durationInFrames: 150,
          })}
        </Folder>

        <Folder name="DubEchoTrails">
          {renderPatternFamily({
            patterns: dubEchoTrailsPatterns,
            idPrefix: "Background-DubEchoTrails-",
            Template: DubEchoTrailsTemplate,
            schema: dubEchoTrailsSchema,
            durationInFrames: dubEchoTrailsDurationFrames,
          })}
          {renderPatternFamily({
            patterns: dubEchoTrailsVerticalPatterns,
            idPrefix: "Background-DubEchoTrails-",
            Template: DubEchoTrailsTemplate,
            schema: dubEchoTrailsSchema,
            width: 1080,
            height: 1920,
            durationInFrames: dubEchoTrailsDurationFrames,
          })}
        </Folder>

        <Folder name="DuotoneGradeOverlay">
          {renderPatternFamily({
            patterns: duotoneGradeOverlayPatterns,
            idPrefix: "Background-DuotoneGradeOverlay-",
            Template: DuotoneGradeOverlayTemplate,
            schema: duotoneGradeOverlaySchema,
            durationInFrames: 150,
          })}
        </Folder>

        <Folder name="EmblemMontageBlur">
          {renderPatternFamily({
            patterns: emblemMontageBlurPatterns,
            idPrefix: "Background-EmblemMontageBlur-",
            Template: EmblemMontageBlurTemplate,
            schema: emblemMontageBlurSchema,
            durationInFrames: 60,
          })}
        </Folder>

        <Folder name="FilmGrainOverlay">
          {renderPatternFamily({
            patterns: filmGrainOverlayPatterns,
            idPrefix: "Background-FilmGrainOverlay-",
            Template: FilmGrainOverlayTemplate,
            schema: filmGrainOverlaySchema,
            durationInFrames: 150,
          })}
        </Folder>

        <Folder name="HazeBloomLeak">
          {renderPatternFamily({
            patterns: hazeBloomLeakPatterns,
            idPrefix: "Background-HazeBloomLeak-",
            Template: HazeBloomLeakTemplate,
            schema: hazeBloomLeakSchema,
            durationInFrames: hazeBloomLeakDurationFrames,
          })}
          {renderPatternFamily({
            patterns: hazeBloomLeakVerticalPatterns,
            idPrefix: "Background-HazeBloomLeak-",
            Template: HazeBloomLeakTemplate,
            schema: hazeBloomLeakSchema,
            width: 1080,
            height: 1920,
            durationInFrames: hazeBloomLeakDurationFrames,
          })}
        </Folder>

        <Folder name="InterlaceGlowBand">
          {renderPatternFamily({
            patterns: interlaceGlowBandPatterns,
            idPrefix: "Background-InterlaceGlowBand-",
            Template: InterlaceGlowBandTemplate,
            schema: interlaceGlowBandSchema,
            durationInFrames: 150,
          })}
        </Folder>

        <Folder name="LetterboxOverlay">
          {renderPatternFamily({
            patterns: letterboxOverlayPatterns,
            idPrefix: "Background-LetterboxOverlay-",
            Template: LetterboxOverlayTemplate,
            schema: letterboxOverlaySchema,
            durationInFrames: 90,
          })}
        </Folder>

        <Folder name="PosterizeGradeOverlay">
          {renderPatternFamily({
            patterns: posterizeGradeOverlayPatterns,
            idPrefix: "Background-PosterizeGradeOverlay-",
            Template: PosterizeGradeOverlayTemplate,
            schema: posterizeGradeOverlaySchema,
            durationInFrames: 150,
          })}
        </Folder>

        <Folder name="ScanLine">
          {renderPatternFamily({
            patterns: scanLinePatterns,
            idPrefix: "Background-ScanLine-",
            Template: ScanLineTemplate,
            schema: scanLineSchema,
            durationInFrames: (patternProps) => patternProps.scanPeriodFrames,
          })}
        </Folder>

        <Folder name="SignalInterferenceOverlay">
          {renderPatternFamily({
            patterns: signalInterferenceOverlayPatterns,
            idPrefix: "Background-SignalInterferenceOverlay-",
            Template: SignalInterferenceOverlayTemplate,
            schema: signalInterferenceOverlaySchema,
            durationInFrames: signalInterferenceOverlayDurationFrames,
          })}
        </Folder>

        <Folder name="SunsetLensFlareOverlay">
          {renderPatternFamily({
            patterns: sunsetLensFlareOverlayPatterns,
            idPrefix: "Background-SunsetLensFlareOverlay-",
            Template: SunsetLensFlareOverlayTemplate,
            schema: sunsetLensFlareOverlaySchema,
            durationInFrames: 60,
          })}
        </Folder>

        <Folder name="TvStatic">
          {renderPatternFamily({
            patterns: tvStaticPatterns,
            idPrefix: "Background-TvStatic-",
            Template: TvStaticTemplate,
            schema: tvStaticSchema,
            durationInFrames: tvStaticDurationFrames,
          })}
        </Folder>
      </Folder>

      <Folder name="Texture">
        <Folder name="GrungeOverlay">
          {renderPatternFamily({
            patterns: grungeOverlayPatterns,
            idPrefix: "Background-GrungeOverlay-",
            Template: GrungeOverlayTemplate,
            schema: grungeOverlaySchema,
            durationInFrames: grungeOverlayDurationFrames,
          })}
        </Folder>

        <Folder name="GrungeSurface">
          {renderPatternFamily({
            patterns: grungeSurfacePatterns,
            idPrefix: "Background-GrungeSurface-",
            Template: GrungeSurfaceTemplate,
            schema: grungeSurfaceSchema,
            durationInFrames: grungeSurfaceDurationFrames,
          })}
        </Folder>

        <Folder name="HalftoneDots">
          {renderPatternFamily({
            patterns: mergedHalftoneDotsPatterns,
            idPrefix: "Background-HalftoneDots-",
            Template: HalftoneDotsTemplate,
            schema: halftoneDotsSchema,
            durationInFrames: halftoneDotsDurationFrames,
          })}
        </Folder>

        <Folder name="HalftoneOverlay">
          {renderPatternFamily({
            patterns: halftoneOverlayPatterns,
            idPrefix: "Background-HalftoneOverlay-",
            Template: HalftoneOverlayTemplate,
            schema: halftoneOverlaySchema,
            durationInFrames: halftoneOverlayDurationFrames,
          })}
        </Folder>

        <Folder name="HalftoneWaveform">
          {renderPatternFamily({
            patterns: halftoneWaveformPatterns,
            idPrefix: "Background-HalftoneWaveform-",
            Template: HalftoneWaveformTemplate,
            schema: halftoneWaveformSchema,
            durationInFrames: 150,
          })}
        </Folder>

        <Folder name="InkTexture">
          {renderPatternFamily({
            patterns: inkTexturePatterns,
            idPrefix: "Background-InkTexture-",
            Template: InkTextureTemplate,
            schema: inkTextureSchema,
            durationInFrames: inkTextureDurationFrames,
          })}
        </Folder>

        <Folder name="SprayTexture">
          {renderPatternFamily({
            patterns: sprayTexturePatterns,
            idPrefix: "Background-SprayTexture-",
            Template: SprayTextureTemplate,
            schema: sprayTextureSchema,
            durationInFrames: sprayTextureDurationFrames,
          })}
        </Folder>
      </Folder>

      <Folder name="Vision">
        <Folder name="LidarPointCloud">
          {renderPatternFamily({
            patterns: lidarPointCloudPatterns,
            idPrefix: "Background-LidarPointCloud-",
            Template: LidarPointCloudTemplate,
            schema: lidarPointCloudSchema,
            durationInFrames: lidarPointCloudDurationFrames,
          })}
        </Folder>

        <Folder name="OpticalFlow">
          {renderPatternFamily({
            patterns: opticalFlowPatterns,
            idPrefix: "Background-OpticalFlow-",
            Template: OpticalFlowTemplate,
            schema: opticalFlowSchema,
            durationInFrames: opticalFlowDurationFrames,
          })}
        </Folder>

        <Folder name="PoseEstimation">
          {renderPatternFamily({
            patterns: poseEstimationPatterns,
            idPrefix: "Background-PoseEstimation-",
            Template: PoseEstimationTemplate,
            schema: poseEstimationSchema,
            durationInFrames: poseEstimationDurationFrames,
          })}
        </Folder>

        <Folder name="SceneUnderstanding">
          {renderPatternFamily({
            patterns: sceneUnderstandingPatterns,
            idPrefix: "Background-SceneUnderstanding-",
            Template: SceneUnderstandingTemplate,
            schema: sceneUnderstandingSchema,
            durationInFrames: sceneUnderstandingDurationFrames,
          })}
        </Folder>

        <Folder name="ThermalDrone">
          {renderPatternFamily({
            patterns: thermalDronePatterns,
            idPrefix: "Background-ThermalDrone-",
            Template: ThermalDroneTemplate,
            schema: thermalDroneSchema,
            durationInFrames: thermalDroneDurationFrames,
          })}
        </Folder>
      </Folder>
    </Folder>
  );
}

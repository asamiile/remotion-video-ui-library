import { halftoneDotsPatterns } from "../Background/HalftoneDots/halftone-dots.schema";
import { randomLinesPatterns } from "../Background/RandomLinesBackground/random-lines.schema";
import { segmentCounterWallPatterns } from "../Background/SegmentCounterWall/segment-counter-wall.schema";
import { sparseGlyphFieldPatterns } from "../Background/SparseGlyphField/sparse-glyph-field.schema";
import {
  getEffectiveCompositionText,
  shallowMergePatternRecord,
} from "./merge-composition-local";
const local = getEffectiveCompositionText();

export const mergedHalftoneDotsPatterns = shallowMergePatternRecord(
  halftoneDotsPatterns,
  local.halftoneDotsPatterns,
) as typeof halftoneDotsPatterns;

export const mergedRandomLinesPatterns = shallowMergePatternRecord(
  randomLinesPatterns,
  local.randomLinesBackgroundPatterns,
) as typeof randomLinesPatterns;

export const mergedSegmentCounterWallPatterns = shallowMergePatternRecord(
  segmentCounterWallPatterns,
  local.segmentCounterWallPatterns,
) as typeof segmentCounterWallPatterns;

export const mergedSparseGlyphFieldPatterns = shallowMergePatternRecord(
  sparseGlyphFieldPatterns,
  local.sparseGlyphFieldPatterns,
) as typeof sparseGlyphFieldPatterns;


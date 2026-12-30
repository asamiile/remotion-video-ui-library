const fontLoads: Promise<unknown>[] = [];

/** Registers a font load so that canvas code can wait for it with `waitForFonts`. */
export function trackFontLoad<T>(load: Promise<T>): Promise<T> {
  fontLoads.push(load);
  return load;
}

/**
 * Resolves once every imported font is registered and `font` is ready to draw `sample`.
 * `document.fonts.load` alone is not enough: before `loadFont` registers the font it
 * resolves at once with no match, and the canvas would draw a fallback font.
 */
export async function waitForFonts(
  font: string,
  sample: string,
): Promise<void> {
  await Promise.all(fontLoads);
  await document.fonts.load(font, sample);
}

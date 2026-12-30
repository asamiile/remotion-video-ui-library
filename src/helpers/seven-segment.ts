/**
 * Seven-segment digit geometry as SVG path data, so a whole counter can be
 * drawn as one lit path plus one unlit ("ghost 8") path.
 *
 *   aaa
 *  f   b
 *   ggg
 *  e   c
 *   ddd
 */

const SEGMENTS_BY_DIGIT: Record<string, string> = {
  "0": "abcdef",
  "1": "bc",
  "2": "abged",
  "3": "abgcd",
  "4": "fgbc",
  "5": "afgcd",
  "6": "afgedc",
  "7": "abc",
  "8": "abcdefg",
  "9": "abcdfg",
  "-": "g",
  " ": "",
};

export const DIGIT_ASPECT = 0.56;
const SKEW = 0.1;

function hexH(x: number, y: number, len: number, t: number): string {
  const h = t / 2;
  return `M${x} ${y}L${x + h} ${y - h}L${x + len - h} ${y - h}L${x + len} ${y}L${x + len - h} ${y + h}L${x + h} ${y + h}Z`;
}

function hexV(x: number, y: number, len: number, t: number): string {
  const h = t / 2;
  return `M${x} ${y}L${x + h} ${y + h}L${x + h} ${y + len - h}L${x} ${y + len}L${x - h} ${y + len - h}L${x - h} ${y + h}Z`;
}

/** Path data for the given segment letters of one digit whose box starts at (x, y). */
function segmentPath(segments: string, x: number, y: number, height: number): string {
  const w = height * DIGIT_ASPECT;
  const t = height * 0.12;
  const gap = t * 0.28;
  const inset = t * 0.5;
  const left = x + inset;
  const right = x + w - inset;
  const top = y + inset;
  const mid = y + height / 2;
  const bottom = y + height - inset;
  const hLen = right - left - gap * 2;
  const vLen = mid - top - gap * 2;

  // Lean the digit like a real LED display: shift by y.
  const lean = (py: number) => (y + height - py) * SKEW;

  let d = "";
  for (const s of segments) {
    switch (s) {
      case "a":
        d += hexH(left + gap + lean(top), top, hLen, t);
        break;
      case "g":
        d += hexH(left + gap + lean(mid), mid, hLen, t);
        break;
      case "d":
        d += hexH(left + gap + lean(bottom), bottom, hLen, t);
        break;
      case "f":
        d += hexV(left + lean(mid), top + gap, vLen, t);
        break;
      case "b":
        d += hexV(right + lean(mid), top + gap, vLen, t);
        break;
      case "e":
        d += hexV(left + lean(bottom), mid + gap, vLen, t);
        break;
      case "c":
        d += hexV(right + lean(bottom), mid + gap, vLen, t);
        break;
    }
  }
  return d;
}

/**
 * Path data for a row of digits. `text` is right-aligned into `digitCount`
 * cells; cells to the left of it stay blank (only the ghost shows there).
 */
export function counterPaths(
  text: string,
  digitCount: number,
  x: number,
  y: number,
  height: number,
  spacing = 1.04,
): { lit: string; ghost: string } {
  const pitch = height * DIGIT_ASPECT * spacing;
  const padded = text.slice(-digitCount).padStart(digitCount, " ");
  let lit = "";
  let ghost = "";
  for (let i = 0; i < digitCount; i++) {
    const cx = x + i * pitch;
    ghost += segmentPath(SEGMENTS_BY_DIGIT["8"], cx, y, height);
    const segs = SEGMENTS_BY_DIGIT[padded[i]] ?? "";
    if (segs) lit += segmentPath(segs, cx, y, height);
  }
  return { lit, ghost };
}

export function counterWidth(digitCount: number, height: number, spacing = 1.04): number {
  return digitCount * height * DIGIT_ASPECT * spacing;
}

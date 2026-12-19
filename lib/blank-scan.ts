/** Conservative visual candidate. Do not crop away edge marks or delete pages automatically. */
export function looksBlank(pixels: Uint8ClampedArray, width: number, height: number) {
  if (!width || !height || pixels.length !== width * height * 4) return false;
  let marks = 0;
  const gray = new Uint8Array(width * height);
  for (let i = 0; i < gray.length; i++) {
    const j = i * 4;
    const luma = (pixels[j] * 54 + pixels[j + 1] * 183 + pixels[j + 2] * 19) / 256;
    gray[i] = (luma * pixels[j + 3] + 255 * (255 - pixels[j + 3])) / 255;
    if (gray[i] < 232) marks++;
  }
  if (marks > Math.min(12, Math.floor(gray.length * 0.0001))) return false;
  for (let y = 0; y < height - 1; y++) {
    for (let x = 0; x < width - 1; x++) {
      const i = y * width + x;
      if (gray[i] < 247 && gray[i + 1] < 247 && gray[i + width] < 247 && gray[i + width + 1] < 247)
        return false;
    }
  }
  return true;
}

export function planScanParts(count: number, marked: ReadonlySet<number>, mode: 'remove' | 'split') {
  const parts: number[][] = [];
  let part: number[] = [];
  for (let index = 0; index < count; index++) {
    if (marked.has(index)) {
      if (mode === 'split' && part.length) { parts.push(part); part = []; }
    } else part.push(index);
  }
  if (part.length) parts.push(part);
  return parts;
}

export function validSize(width: number, height: number, maxKB: number) {
  return [width, height].every(n => Number.isInteger(n) && n >= 16 && n <= 3000)
    && Number.isInteger(maxKB) && maxKB >= 1 && maxKB <= 10000;
}

// Fit always preserves all pixels. Fill clips the margins without stretching.
export function drawBox(w: number, h: number, width: number, height: number,
  fill: boolean, left: number, top: number) {
  const scale = (fill ? Math.max : Math.min)(width / w, height / h);
  return { x: (width - w * scale) * left / 100, y: (height - h * scale) * top / 100,
    w: w * scale, h: h * scale };
}

export async function jpegUnderLimit(encode: (quality: number) => Promise<Blob>, maxBytes: number) {
  let lo = 10;
  let hi = 100;
  let best: Blob | null = null;
  while (lo <= hi) {
    const quality = Math.floor((lo + hi) / 2);
    const blob = await encode(quality / 100);
    if (blob.type !== 'image/jpeg' || !blob.size) throw new Error('This browser could not create a JPG.');
    if (blob.size <= maxBytes) {
      best = blob;
      lo = quality + 1;
    } else {
      hi = quality - 1;
    }
  }
  if (!best) throw new Error('This pixel size needs more space. Check the KB limit or use a simpler source image.');
  return best;
}

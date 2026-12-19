export type PhotoFormat = 'JPEG' | 'PNG' | 'WebP' | 'AVIF' | 'GIF' | 'BMP';
export type PhotoFacts = { width: number; height: number; bytes: number; format: PhotoFormat };
export type PhotoRules = { width?: number; height?: number; minKb?: string; maxKb?: string; jpegOnly?: boolean };

export const ibpsSource = 'https://www.ibps.in/wp-content/uploads/DetailedNotification_CRP_CSA_XV_Final_for_Website_12.9.2025.pdf#page=55';
// Dated reference examples. Pixel dimensions are preferred, not a claim of portal rejection.
export const referencePhotoRules = {
  photo: { name: 'Photograph', width: 200, height: 230, minKb: '20', maxKb: '50', jpegOnly: true },
  signature: { name: 'Signature', width: 140, height: 60, minKb: '10', maxKb: '20', jpegOnly: true },
  thumb: { name: 'Thumb impression', width: 240, height: 240, minKb: '20', maxKb: '50', jpegOnly: true },
  declaration: { name: 'Handwritten declaration', width: 800, height: 400, minKb: '50', maxKb: '100', jpegOnly: true },
} satisfies Record<string, PhotoRules & { name: string }>;

export function identifyPhoto(bytes: Uint8Array): PhotoFormat | null {
  const has = (offset: number, ...match: number[]) => match.every((n, i) => bytes[offset + i] === n);
  const text = (offset: number, count: number) => String.fromCharCode(...bytes.slice(offset, offset + count));
  if (has(0, 255, 216, 255)) return 'JPEG';
  if (has(0, 137, 80, 78, 71, 13, 10, 26, 10)) return 'PNG';
  if (text(0, 4) === 'RIFF' && text(8, 4) === 'WEBP') return 'WebP';
  if (text(0, 6) === 'GIF87a' || text(0, 6) === 'GIF89a') return 'GIF';
  if (text(0, 2) === 'BM') return 'BMP';
  if (text(4, 4) === 'ftyp' && /^(avif|avis)$/.test(text(8, 4))) return 'AVIF';
  return null;
}

export function kbAsBytes(kb: string | undefined) {
  if (kb === undefined || kb === '') return undefined;
  const match = /^(\d{1,6})(?:\.(\d{1,3}))?$/.exec(kb);
  return match ? Number(match[1]) * 1000 + Number((match[2] || '').padEnd(3, '0')) : NaN;
}

export function checkPhoto(facts: PhotoFacts, rules: PhotoRules) {
  const min = kbAsBytes(rules.minKb);
  const max = kbAsBytes(rules.maxKb);
  const badRange = Number.isNaN(min) || Number.isNaN(max) || (min != null && max != null && min > max);
  return {
    badRange,
    formatMatches: !rules.jpegOnly || facts.format === 'JPEG',
    dimensionsMatch: (!rules.width || rules.width === facts.width) && (!rules.height || rules.height === facts.height),
    size: badRange ? 'invalid' : min != null && facts.bytes < min ? 'small' : max != null && facts.bytes > max ? 'large' : 'within',
  } as const;
}

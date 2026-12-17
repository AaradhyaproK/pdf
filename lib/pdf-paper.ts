import type { PDFDocument, PDFPage } from 'pdf-lib';

export const outputSizes = ['A4', 'Letter', 'Legal', 'A3', 'A5', 'Tabloid'] as const;
export type OutputSize = typeof outputSizes[number];
export type PaperMode = 'check' | 'split' | 'resize';
export type ResizeOptions = {
  size: OutputSize;
  orientation: 'auto' | 'portrait' | 'landscape';
  margin: number;
  enlarge: boolean;
};

export const pointsPerMm = 72 / 25.4;
const paperMM: Record<string, [number, number]> = {
  A0: [841, 1189], A1: [594, 841], A2: [420, 594], A3: [297, 420],
  A4: [210, 297], A5: [148, 210], A6: [105, 148],
  Letter: [215.9, 279.4], Legal: [215.9, 355.6], Tabloid: [279.4, 431.8],
  'Half Letter': [139.7, 215.9], Folio: [215.9, 330.2],
};

export interface PaperPage {
  number: number;
  paper: string;
  orientation: 'Portrait' | 'Landscape' | 'Square';
  // Displayed dimensions in physical points, including rotation and UserUnit.
  width: number;
  height: number;
  rotation: number;
  cropped: boolean;
  box: { left: number; bottom: number; right: number; top: number };
}

export interface PaperGroup {
  name: string;
  filename: string;
  pages: PaperPage[];
}

function paperName(width: number, height: number) {
  const short = Math.min(width, height) / pointsPerMm;
  const long = Math.max(width, height) / pointsPerMm;
  for (const [name, [w, h]] of Object.entries(paperMM)) {
    if (Math.abs(w - short) <= 0.5 && Math.abs(h - long) <= 0.5) return name;
  }
  return 'Custom ' + short.toFixed(1) + ' x ' + long.toFixed(1) + ' mm';
}

function bounds({ x, y, width, height }: ReturnType<PDFPage['getMediaBox']>) {
  return {
    left: Math.min(x, x + width), bottom: Math.min(y, y + height),
    right: Math.max(x, x + width), top: Math.max(y, y + height),
  };
}

export async function inspectPaper(bytes: ArrayBuffer | Uint8Array) {
  const { PDFDocument, PDFName, PDFNumber } = await import('pdf-lib');
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  const pages = doc.getPages().map((page, index): PaperPage => {
    const media = bounds(page.getMediaBox());
    const crop = bounds(page.getCropBox());
    const box = {
      left: Math.max(media.left, crop.left), bottom: Math.max(media.bottom, crop.bottom),
      right: Math.min(media.right, crop.right), top: Math.min(media.top, crop.top),
    };
    const unit = page.node.lookupMaybe(PDFName.of('UserUnit'), PDFNumber)?.asNumber() ?? 1;
    const rotation = ((page.getRotation().angle % 360) + 360) % 360;
    const w = (box.right - box.left) * unit;
    const h = (box.top - box.bottom) * unit;
    if (unit <= 0 || w <= 0 || h <= 0 || !Number.isFinite(w + h) || rotation % 90 !== 0) {
      throw new Error('Invalid page dimensions');
    }
    const [width, height] = rotation % 180 ? [h, w] : [w, h];
    const cropped = box.left !== media.left || box.bottom !== media.bottom ||
      box.right !== media.right || box.top !== media.top;
    return {
      number: index + 1, paper: paperName(width, height), width, height, rotation, cropped, box,
      orientation: width === height ? 'Square' : width > height ? 'Landscape' : 'Portrait',
    };
  });
  if (!pages.length) throw new Error('Empty PDF');
  return { doc, pages };
}

export function groupPaper(pages: PaperPage[], byOrientation = false): PaperGroup[] {
  const groups = new Map<string, PaperGroup>();
  for (const page of pages) {
    const name = page.paper + (byOrientation ? ' ' + page.orientation : '');
    if (!groups.has(name)) {
      groups.set(name, { name, filename: name.replaceAll(' ', '-') + '.pdf', pages: [] });
    }
    groups.get(name)!.pages.push(page);
  }
  return [...groups.values()];
}

export function pageRanges(pages: PaperPage[]) {
  const ranges = [];
  for (let i = 0; i < pages.length; i++) {
    const start = pages[i].number;
    while (pages[i + 1]?.number === pages[i].number + 1) i++;
    const end = pages[i].number;
    ranges.push(start === end ? String(start) : start + '-' + end);
  }
  return ranges.join(', ');
}

// All text cells are generated here. Never interpolate file names or PDF metadata into CSV.
export function paperReport(groups: PaperGroup[]) {
  const rows: string[] = [];
  for (const group of groups) {
    group.pages.forEach((page, index) => {
      rows[page.number - 1] = [
        page.number, group.filename, index + 1, page.paper, page.orientation,
        (page.width / pointsPerMm).toFixed(2), (page.height / pointsPerMm).toFixed(2),
        (page.width / 72).toFixed(3), (page.height / 72).toFixed(3),
        page.width.toFixed(2), page.height.toFixed(2), page.rotation, page.cropped,
      ].join(',');
    });
  }
  return ['Original page,Group file,Page in group,Paper,Orientation,Width mm,Height mm,Width in,Height in,Width pt,Height pt,Rotation degrees,Cropped', ...rows].join('\r\n');
}

export async function extractGroup(doc: PDFDocument, group: PaperGroup) {
  const { PDFDocument } = await import('pdf-lib');
  const result = await PDFDocument.create();
  const copies = await result.copyPages(doc, group.pages.map(p => p.number - 1));
  copies.forEach(page => result.addPage(page));
  return result.save();
}

export async function zipGroups(doc: PDFDocument, groups: PaperGroup[]) {
  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  for (const group of groups) {
    zip.file(group.filename, await extractGroup(doc, group));
  }
  zip.file('print-order.csv', paperReport(groups));
  return zip.generateAsync({ type: 'uint8array' });
}

export function fitPage(page: PaperPage, options: ResizeOptions) {
  const landscape = options.orientation === 'auto'
    ? page.orientation === 'Landscape' : options.orientation === 'landscape';
  const [short, long] = paperMM[options.size];
  const width = (landscape ? long : short) * pointsPerMm;
  const height = (landscape ? short : long) * pointsPerMm;
  const inset = options.margin * pointsPerMm;
  const scale = Math.min((width - 2 * inset) / page.width, (height - 2 * inset) / page.height,
    options.enlarge ? Infinity : 1);
  if (inset < 0 || !Number.isFinite(scale) || scale <= 0) throw new Error('Invalid margins');
  return { width, height, scale };
}

export async function resizePaper(doc: PDFDocument, pages: PaperPage[], options: ResizeOptions) {
  const { PDFDocument, degrees } = await import('pdf-lib');
  const result = await PDFDocument.create();
  // Embed each page as vector content. Keep the source rotation and center in
  // unrotated page coordinates so offset CropBoxes and sideways scans align.
  const sources = doc.getPages();
  const nonBlank = pages.filter(p => sources[p.number - 1].node.Contents());
  const embedded = nonBlank.length ? await result.embedPages(
    nonBlank.map(p => sources[p.number - 1]), nonBlank.map(p => p.box),
  ) : [];
  let index = 0;
  for (const page of pages) {
    const fit = fitPage(page, options);
    const sideways = page.rotation % 180 !== 0;
    const w = sideways ? fit.height : fit.width;
    const h = sideways ? fit.width : fit.height;
    const out = result.addPage([w, h]);
    out.setRotation(degrees(page.rotation));
    if (!sources[page.number - 1].node.Contents()) continue;
    const width = (sideways ? page.height : page.width) * fit.scale;
    const height = (sideways ? page.width : page.height) * fit.scale;
    out.drawPage(embedded[index++], { x: (w - width) / 2, y: (h - height) / 2, width, height });
  }
  return result.save();
}

export async function samplePaper() {
  const { PDFDocument, PageSizes, rgb } = await import('pdf-lib');
  const sample = await PDFDocument.create();
  const sizes = ['A4', 'A4', 'A3', 'A4', 'Letter', 'Legal', 'Letter', 'A3'] as const;
  sizes.forEach((size, i) => {
    const [w, h] = PageSizes[size];
    const page = sample.addPage(i === 2 ? [h, w] : [w, h]);
    const ink = rgb(0.14, 0.14, 0.13);
    const top = page.getHeight() - 80;
    page.drawRectangle({
      x: 24, y: 24, width: page.getWidth() - 48, height: page.getHeight() - 48,
      borderWidth: 1, borderColor: rgb(0.7, 0.7, 0.66),
    });
    page.drawText('FileZenith   /   Mixed paper sizes', { x: 54, y: top, size: 14, color: ink });
    page.drawText(size, { x: 54, y: top - 110, size: 72, color: ink });
    page.drawText('Page ' + (i + 1) + ' of ' + sizes.length, { x: 54, y: top - 158, size: 24, color: ink });
    page.drawText('100 mm at actual size', { x: 54, y: 124, size: 14, color: ink });
    const end = 54 + 100 * pointsPerMm;
    page.drawLine({ start: { x: 54, y: 96 }, end: { x: end, y: 96 }, color: ink });
    for (const x of [54, end]) {
      page.drawLine({ start: { x, y: 90 }, end: { x, y: 102 }, color: ink });
    }
  });
  return sample.save();
}

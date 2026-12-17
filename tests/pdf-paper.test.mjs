import test from 'node:test';
import assert from 'node:assert/strict';
import { PDFDocument, PDFName, PDFNumber, PageSizes, degrees } from 'pdf-lib';
import JSZip from 'jszip';
import { loadTsModule } from './load-ts-module.mjs';

const {
  inspectPaper, samplePaper, groupPaper, pageRanges, paperReport,
  zipGroups, resizePaper, fitPage, pointsPerMm,
} = loadTsModule('lib/pdf-paper.ts');

test('paper sample matches the printed example, including nonconsecutive and rotated sheets', async () => {
  const { pages } = await inspectPaper(await samplePaper());
  const groups = groupPaper(pages);
  assert.deepEqual(groups.map(g => [g.name, pageRanges(g.pages)]), [
    ['A4', '1-2, 4'], ['A3', '3, 8'], ['Letter', '5, 7'], ['Legal', '6'],
  ]);
  assert.equal(groupPaper(pages, true).length, 5);
  const report = paperReport(groups).split('\r\n');
  assert.equal(report.length, 9);
  assert.match(report[4], /^4,A4.pdf,3,A4,Portrait,/);
  assert.match(report[8], /^8,A3.pdf,2,A3,Portrait,/);
});

test('each print run in the ZIP is a readable PDF and all pages are accounted for', async () => {
  const { doc, pages } = await inspectPaper(await samplePaper());
  const groups = groupPaper(pages);
  const zip = await JSZip.loadAsync(await zipGroups(doc, groups));
  assert.equal(Object.keys(zip.files).length, 5);
  assert.equal(await zip.file('print-order.csv').async('string'), paperReport(groups));
  for (const group of groups) {
    const result = await inspectPaper(await zip.file(group.filename).async('uint8array'));
    assert.deepEqual(result.pages.map(p => [p.paper, p.orientation]),
      group.pages.map(p => [p.paper, p.orientation]));
  }
});

test('measurement uses intersected crop box, user units and normalized rotation', async () => {
  const input = await PDFDocument.create();
  const page = input.addPage([500, 500]);
  page.setCropBox(194, 104, 310, 396);
  page.setRotation(degrees(-90));
  page.node.set(PDFName.of('UserUnit'), PDFNumber.of(2));
  page.drawText('Offset', { x: 225, y: 140 });
  input.addPage([333, 217]);
  const { doc, pages } = await inspectPaper(await input.save());
  assert.equal(pages[0].paper, 'Letter');
  assert.equal(pages[0].cropped, true);
  assert.equal(pages[0].rotation, 270);
  assert.equal(pages[0].width, 792);
  assert.equal(pages[0].height, 612);
  assert.match(pages[1].paper, /^Custom /);
  const result = await inspectPaper(await resizePaper(doc, pages, {
    size: 'A4', orientation: 'portrait', margin: 5, enlarge: false,
  }));
  assert.deepEqual(result.pages.map(p => [p.paper, p.orientation]), [['A4', 'Portrait'], ['A4', 'Portrait']]);
  assert.equal(result.pages[0].rotation, 270);
  assert.ok(result.doc.getPage(0).node.Contents());
});

test('resizing fits the full page within margins, preserving orientation and blank pages', async () => {
  const input = await PDFDocument.create();
  input.addPage(PageSizes.Legal);
  input.addPage([300, 200]);
  const { doc, pages } = await inspectPaper(await input.save());
  const options = { size: 'Letter', orientation: 'auto', margin: 0, enlarge: false };
  assert.equal(fitPage(pages[0], options).scale, 11 / 14);
  assert.equal(fitPage(pages[1], options).scale, 1);
  const inset = { ...options, margin: 10, enlarge: true };
  assert.ok(fitPage(pages[1], inset).scale > 1);
  const fit = fitPage(pages[0], inset);
  assert.ok(Math.abs(fit.scale * pages[0].height + 20 * pointsPerMm - fit.height) < 0.001);
  const result = await inspectPaper(await resizePaper(doc, pages, inset));
  assert.deepEqual(result.pages.map(p => [p.paper, p.orientation]), [['Letter', 'Portrait'], ['Letter', 'Landscape']]);
});

test('bad input and nonvisible page boxes are rejected', async () => {
  await assert.rejects(inspectPaper(new Uint8Array([1, 2, 3])));
  const input = await PDFDocument.create();
  input.addPage([100, 100]).setCropBox(150, 150, 10, 10);
  await assert.rejects(inspectPaper(await input.save()), /Invalid page dimensions/);
});

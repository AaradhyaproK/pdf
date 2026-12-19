import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTsModule } from './load-ts-module.mjs';

const { looksBlank, planScanParts } = loadTsModule('lib/blank-scan.ts');
const { identifyPhoto, kbAsBytes, checkPhoto, referencePhotoRules } = loadTsModule('lib/photo-spec.ts');

test('white preview and isolated speck qualify for review; faint and edge marks do not', () => {
  const side = 200;
  const pixels = new Uint8ClampedArray(side * side * 4).fill(255);
  const shade = (x, y, v) => pixels.fill(v, (y * side + x) * 4, (y * side + x) * 4 + 3);
  assert.equal(looksBlank(pixels, side, side), true);
  shade(10, 10, 45);
  assert.equal(looksBlank(pixels, side, side), true);
  shade(0, 0, 243); shade(1, 0, 243); shade(0, 1, 243); shade(1, 1, 243);
  assert.equal(looksBlank(pixels, side, side), false);
  assert.equal(looksBlank(new Uint8ClampedArray(0), side, side), false);
});

test('blank separators do not export empty documents or reorder the kept pages', () => {
  const marks = new Set([0, 2, 3, 6]);
  assert.deepEqual(planScanParts(7, marks, 'split'), [[1], [4, 5]]);
  assert.deepEqual(planScanParts(7, marks, 'remove'), [[1, 4, 5]]);
  assert.deepEqual(planScanParts(1, new Set([0]), 'split'), []);
});

test('format is detected from bytes, not declared MIME or a filename', () => {
  assert.equal(identifyPhoto(Uint8Array.of(255, 216, 255, 238)), 'JPEG');
  assert.equal(identifyPhoto(Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10)), 'PNG');
  assert.equal(identifyPhoto(new TextEncoder().encode('RIFF0000WEBP')), 'WebP');
  assert.equal(identifyPhoto(new TextEncoder().encode('file.jpg')), null);
});

test('photo size boundaries compare bytes without rounding', () => {
  const props = { width: 140, height: 60, bytes: 20000, format: 'JPEG' };
  const rules = referencePhotoRules.signature;
  assert.deepEqual(checkPhoto(props, rules), { badRange: false, formatMatches: true, dimensionsMatch: true, size: 'within' });
  assert.equal(checkPhoto({ ...props, bytes: 20001 }, rules).size, 'large');
  assert.equal(checkPhoto({ ...props, bytes: 9999 }, rules).size, 'small');
  assert.equal(checkPhoto({ ...props, width: 141, format: 'PNG' }, rules).dimensionsMatch, false);
  assert.equal(checkPhoto({ ...props, format: 'PNG' }, rules).formatMatches, false);
  assert.equal(checkPhoto(props, { minKb: '30', maxKb: '10' }).badRange, true);
  assert.equal(kbAsBytes('20.001'), 20001);
});

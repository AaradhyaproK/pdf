import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTsModule } from './load-ts-module.mjs';

const { formatBytes, formatsFor, validateSelection, uniqueName, outputName, imageFilename } =
  loadTsModule('lib/file-selection.ts');

test('file intake supports mixed merges and enforces the actual single-file and format limits', () => {
  const pdf = new File(['pdf'], 'document.PDF');
  const jpg = new File(['jpg'], 'scan.jpg');
  const zip = new File(['zip'], 'input.zip', { type: 'application/zip' });
  const word = new File(['zip'], 'letter.DOCX', { type: 'application/zip' });
  assert.equal(validateSelection('document', [pdf, jpg], true), '');
  assert.match(validateSelection('pdf', [pdf, pdf], false), /one file/);
  assert.match(validateSelection('image', [pdf], false), /unsupported/);
  assert.match(validateSelection('pdf', [new File([], 'empty.pdf')], false), /empty/);
  assert.equal(validateSelection('word', [word], false), '');
  assert.match(validateSelection('word', [zip], false), /unsupported/);
  assert.equal(formatsFor('heic'), 'HEIC, HEIF');
  assert.equal(formatBytes(50 * 1024), '50 KB');
  assert.equal(formatBytes(1.25 * 1024 * 1024), '1.25 MB');
});

test('download names preserve the output type and duplicate ZIP entries survive', () => {
  const taken = new Set();
  assert.deepEqual(['scan.png', 'SCAN.webp', 'scan (2).jpg', 'scan.jpeg'].map(name =>
    uniqueName(imageFilename(name, 'image/jpeg'), taken)),
    ['scan.jpg', 'SCAN (2).jpg', 'scan (2) (2).jpg', 'scan (3).jpg']);
  assert.equal(imageFilename('annual.report.jpg', 'image/png'), 'annual.report.png');
  assert.equal(outputName('My scan/2026', '.pdf'), 'My scan-2026.pdf');
  assert.equal(outputName('...', '.pdf'), 'download.pdf');
});

test('every built tool includes the shared workspace and accessible shortcuts', async () => {
  const { readFile } = await import('node:fs/promises');
  const { TOOLS_NAV_LIST } = loadTsModule('lib/tools-nav-list.ts');
  const editors = new Set([
    '/tools/online-signature-maker',
    '/tools/html-to-pdf',
    '/utility/age-calculator',
    '/utility/invoice-generator',
    '/social/youtube-thumbnail-downloader',
    '/utility/password-generator',
  ]);
  await Promise.all(TOOLS_NAV_LIST.map(async ({ slug }) => {
    const html = (await readFile('.next/server/app' + slug + '.html', 'utf8')).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    assert.ok(html.includes('data-tool="' + slug + '"'), slug);
    assert.equal(html.match(/<h1\b/g)?.length, 1, slug);
    for (const text of ['aria-label="Save tool"', 'aria-label="Copy tool link"', 'href="#faq"', 'id="faq"']) {
      assert.ok(html.includes(text), slug + ' missing ' + text);
    }
    if (!editors.has(slug)) assert.ok(html.includes('class="fz-pick-target"'), slug);
  }));
});

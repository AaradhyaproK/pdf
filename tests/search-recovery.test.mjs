import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTsModule } from './load-ts-module.mjs';
import { readFileSync } from 'node:fs';

const { extractYouTubeId, getThumbnailJpeg } = loadTsModule('lib/youtube-thumbnail.ts');
const { wordHtmlToRtf } = loadTsModule('lib/word-rtf.ts');
const { drawBox, validSize, jpegUnderLimit } = loadTsModule('lib/application-photo.ts');

test('YouTube links are parsed by host and exact ID', () => {
  const id = 'abcDEF0_9-1';
  for (const link of [id, 'youtu.be/' + id + '?t=2', 'https://youtube.com/shorts/' + id,
    'https://m.youtube.com/watch?list=x&v=' + id, 'https://www.youtube-nocookie.com/embed/' + id]) {
    assert.equal(extractYouTubeId(link), id);
  }
  for (const link of ['https://example.com/watch?v=' + id, id + '2', 'youtu.be/' + id + '4', 'a']) {
    assert.equal(extractYouTubeId(link), null);
  }
});

test('download returns image bytes and rejects proxy errors and text masquerading as JPG', async t => {
  const bytes = new Uint8Array([255, 216, 255, 224, 255, 217]);
  const headers = { 'content-type': 'image/jpeg' };
  const url = 'https://img.youtube.com/vi/abcDEF0_9-1/hqdefault.jpg';
  const request = t.mock.method(globalThis, 'fetch', async path => {
    assert.equal(path, '/api/download-image?url=' + encodeURIComponent(url));
    return new Response(bytes, { headers });
  });
  const image = await getThumbnailJpeg(url);
  assert.deepEqual(new Uint8Array(await image.arrayBuffer()), bytes);
  for (const res of [new Response('not found', {status: 404}), new Response(url, {headers}), new Response('html')]) {
    request.mock.mockImplementation(async () => res);
    await assert.rejects(getThumbnailJpeg(url));
  }
});

test('Word recovery preserves text, Unicode, bullet commands and inline formatting', () => {
  const rtf = wordHtmlToRtf('<h1>A &amp; B</h1><ul><li>नमस्ते <strong>Hi!</strong></li></ul><p>@@B_ON@@ {a}\\b</p><img src="data:...">');
  assert.ok(rtf.includes('\\bullet\\tab '));
  assert.ok(!rtf.includes('\\\\bullet'));
  assert.ok(rtf.includes('A & B'));
  assert.ok(rtf.includes('\\u2344?'));
  assert.ok(rtf.includes('{\\b Hi!}'));
  assert.ok(rtf.includes('@@B_ON@@ \\{a\\}\\\\b'));
  assert.throws(() => wordHtmlToRtf('<img src="unavailable">'), /No readable text/);
});

test('photo fit, crop and file size use the requested dimensions and maximum bytes', async () => {
  assert.equal(validSize(200, 230, 50), true);
  assert.equal(validSize(0, 230, 50), false);
  assert.equal(validSize(200.5, 230, 50), false);
  assert.deepEqual(drawBox(400, 200, 100, 100, false, 50, 50), { x: 0, y: 25, w: 100, h: 50 });
  assert.deepEqual(drawBox(400, 200, 100, 100, true, 100, 50), { x: -100, y: 0, w: 200, h: 100 });
  const encode = async q => new Blob([new Uint8Array(Math.round(q * 100000))], {type:'image/jpeg'});
  assert.equal((await jpegUnderLimit(encode, 50000)).size, 50000);
  await assert.rejects(jpegUnderLimit(encode, 1000), /more space/);
});

test('retired exam photo tools lead to one indexable destination', async () => {
  const { default: config } = loadTsModule('next.config.ts');
  const redirects = await config.redirects();
  const { SEO_REGISTRY, generateToolMetadata } = loadTsModule('lib/seo-config.ts');
  const proxy = readFileSync('proxy.ts', 'utf8');
  const slug = '/tools/exam-photo-resizer';
  const photos = redirects.filter(r => r.destination === slug);
  assert.equal(photos.length, 16);
  for (const route of photos) {
    assert.ok(route.permanent);
    assert.ok(!proxy.includes("'" + route.source + "'"));
    assert.ok(!SEO_REGISTRY[route.source]);
  }
  for (const path of [slug, '/utility/word-to-pages', '/social/youtube-thumbnail-downloader']) {
    const metadata = generateToolMetadata(path);
    assert.equal(metadata.alternates.canonical, 'https://www.filezenith.com' + path);
    assert.equal(metadata.robots.index, true);
    assert.ok(!redirects.some(r => r.source === path));
  }
});

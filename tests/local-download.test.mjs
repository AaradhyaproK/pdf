import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTsModule } from './load-ts-module.mjs';

const { isAppleMobile, loadLocalDownload, saveLocalFile } = loadTsModule('lib/save-local-file.ts');

test('detects iPhone and desktop-mode iPad without treating desktop Mac as iOS', () => {
  assert.equal(isAppleMobile({ userAgent: 'iPhone', maxTouchPoints: 5 }), true);
  assert.equal(isAppleMobile({ userAgent: 'Macintosh Safari', maxTouchPoints: 5 }), true);
  assert.equal(isAppleMobile({ userAgent: 'Macintosh Safari', maxTouchPoints: 0 }), false);
  assert.equal(isAppleMobile({ userAgent: 'Android', maxTouchPoints: 5 }), false);
});

test('prepares only local result data', async () => {
  const signal = new AbortController().signal;
  const blob = await loadLocalDownload('data:application/pdf;base64,JVBERi0=', signal);
  assert.equal(blob.type, 'application/pdf');
  assert.equal(await blob.text(), '%PDF-');
  await assert.rejects(loadLocalDownload('https://example.com/private.pdf', signal), /Not a local file/);
});

test('iPhone share receives the named PDF bytes on the initial click', async (t) => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  t.after(() => Object.defineProperty(globalThis, 'navigator', original));
  let shared;
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: {
    userAgent: 'iPhone', maxTouchPoints: 5, canShare: ({ files }) => files.length === 1,
    share: payload => { shared = payload; return Promise.resolve(); },
  } });
  const done = saveLocalFile(new Blob(['%PDF-'], { type: 'application/pdf' }), 'photos.pdf');
  assert.equal(shared.files[0].name, 'photos.pdf');
  assert.equal(shared.files[0].type, 'application/pdf');
  assert.equal(await shared.files[0].text(), '%PDF-');
  await done;
});

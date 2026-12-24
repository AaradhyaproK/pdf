import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
const origin = 'https://www.filezenith.com';

function setup() {
  const handlers = {};
  let calls = 0;
  const oldResponse = new Response('old-release cache');
  const currentResponse = new Response('current-release network');
  const cache = {
    match: async () => oldResponse.clone(),
    open: async () => ({ put: async () => {} }),
  };
  vm.runInNewContext(source, {
    URL, Response, caches: cache,
    self: { location: { origin }, addEventListener: (name, handler) => { handlers[name] = handler; } },
    fetch: async () => { calls++; return currentResponse.clone(); },
  });
  return {
    fetchEvent(path, headers = {}) {
      let handled;
      handlers.fetch({
        request: new Request(origin + path, { headers }),
        respondWith: (promise) => { handled = promise; },
      });
      return handled;
    },
    get calls() { return calls; },
  };
}

test('Next router and Flight requests do not receive a stale previous-release cache response', () => {
  const sw = setup();
  const variants = [
    ['/pdf/merge?_rsc=5yz', {}],
    ['/pdf/merge', { RSC: '1' }],
    ['/pdf/merge', { 'Next-Router-State-Tree': 'fixture' }],
    ['/pdf/merge', { 'Next-Router-Prefetch': '1' }],
    ['/pdf/merge', { 'Next-Router-Segment-Prefetch': 'fixture' }],
    ['/pdf/merge', { 'Next-Url': '/' }],
    ['/pdf/merge', { Accept: 'text/x-component' }],
  ];
  for (const [path, headers] of variants) {
    assert.equal(sw.fetchEvent(path, headers), undefined, JSON.stringify([path, headers]));
  }
  assert.equal(sw.calls, 0);
});

test('existing offline immutable asset cache still responds to hashed JS chunks', async () => {
  const sw = setup();
  const response = await sw.fetchEvent('/_next/static/chunks/a1b2c3.js');
  assert.equal(await response.text(), 'old-release cache');
  assert.equal(sw.calls, 0);
});

test('normal document requests remain network first', async () => {
  const sw = setup();
  const response = await sw.fetchEvent('/pdf/merge', { Accept: 'text/html' });
  assert.equal(await response.text(), 'current-release network');
  assert.equal(sw.calls, 1);
});

test('service worker updates are not stored in the CDN static asset cache', () => {
  const headers = fs.readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');
  const block = headers.split('/sw.js\n')[1];
  assert.ok(block, 'service-worker path should have a dedicated cache policy');
  assert.match(block, /Cache-Control: no-store/);
  assert.match(block, /Cloudflare-CDN-Cache-Control: no-store/);
});

test('Cloudflare wrapper does not edge-cache service-worker updates or Flight requests', async (t) => {
  const workerSource = fs.readFileSync(new URL('../cloudflare/worker.mjs', import.meta.url), 'utf8');
  // Substitute a minimal generated OpenNext worker; the wrapper itself is unchanged.
  const stubSource = `export const DOQueueHandler = null, DOShardedTagCache = null, BucketCachePurge = null;
    export default { fetch: async () => new Response('origin') };`;
  const toModuleUrl = (input) => 'data:text/javascript;base64,' + Buffer.from(input).toString('base64');
  const wrapper = workerSource.replace("'../.open-next/worker.js'", JSON.stringify(toModuleUrl(stubSource)));
  assert.notEqual(wrapper, workerSource);
  const { default: worker } = await import(toModuleUrl(wrapper));
  const previousCaches = globalThis.caches;
  let cacheMatches = 0;
  globalThis.caches = { default: { match: async () => { cacheMatches++; return new Response('edge'); } } };
  t.after(() => { if (previousCaches === undefined) delete globalThis.caches; else globalThis.caches = previousCaches; });

  for (const [path, headers] of [
    ['/sw.js', {}],
    ['/pdf/merge?_rsc=fixture', {}],
    ['/pdf/merge', { RSC: '1' }],
    ['/pdf/merge', { 'Next-Router-Prefetch': '1' }],
  ]) {
    const response = await worker.fetch(new Request(origin + path, { headers }), {}, {});
    assert.equal(await response.text(), 'origin', path);
  }
  assert.equal(cacheMatches, 0);
  const normal = await worker.fetch(new Request(origin + '/pdf/merge'), {}, {});
  assert.equal(await normal.text(), 'edge');
  assert.equal(cacheMatches, 1);
});

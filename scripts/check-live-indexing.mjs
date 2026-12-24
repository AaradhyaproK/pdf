// Read-only smoke test for FileZenith's public search entry points. Run with Node 22+.
import assert from 'node:assert/strict';

const base = 'https://www.filezenith.com';
const primary = ['/utility/word-to-pages', '/social/youtube-thumbnail-downloader', '/image/resize', '/tools/photo-signature-joiner'];
const failures = [];
const get = async (url) => {
  const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
  console.log(res.status, url, res.headers.get('location') || '', res.headers.get('x-robots-tag') || '', res.headers.get('x-fz-edge-cache') || '');
  return res;
};
async function check(label, fn) {
  try { await fn(); } catch (err) {
    failures.push(label + ' ' + err.message.slice(0, 200));
    console.warn(failures.at(-1));
  }
}
await check('apex', async () => {
  const r = await get('https://filezenith.com/utility/word-to-pages');
  assert.ok([301, 308].includes(r.status));
  assert.equal(r.headers.get('location'), base + primary[0]);
});
await check('robots', async () => {
  const r = await get(base + '/robots.txt');
  assert.equal(r.status, 200);
  const robots = await r.text();
  console.log(robots.slice(0, 1600));
  assert.ok(robots.includes('Sitemap: ' + base + '/sitemap.xml'));
  const googlebot = robots.split(/\n\s*\n/).filter(g => /User-agent:\s*Googlebot\s*$/im.test(g));
  for (const group of googlebot) assert.doesNotMatch(group, /^Disallow:\s*\/\s*$/im);
});
const pages = new Set(['/', ...primary]);
await check('sitemap', async () => {
  const r = await get(base + '/sitemap.xml');
  assert.equal(r.status, 200);
  const xml = await r.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  console.log('Sitemap URLs:', urls.length);
  assert.equal(new Set(urls).size, urls.length);
  for (const url of urls) {
    const u = new URL(url);
    assert.equal(u.origin, base);
    assert.equal(u.search + u.hash, '');
    pages.add(u.pathname);
  }
  for (const path of primary) assert.ok(urls.includes(base + path), 'missing ' + path);
});
const readAttr = (tag, name) => tag.match(new RegExp('\\s' + name + '=["\u0027]([^"\u0027]+)', 'i'))?.[1];
const queue = [...pages];
const titles = new Set();
async function visit() {
  while (queue.length) {
    const path = queue.shift();
    await check(path, async () => {
      const r = await get(base + path);
      assert.equal(r.status, 200);
      assert.doesNotMatch(r.headers.get('x-robots-tag') ?? '', /noindex|\bnone\b/i);
      assert.ok(r.headers.get('content-type')?.includes('text/html'), 'Expected HTML');
      const doc = (await r.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
      const canonical = (doc.match(/<link\b[^>]*>/gi) ?? []).filter(t => readAttr(t, 'rel') === 'canonical');
      assert.equal(canonical.length, 1, 'Need one canonical');
      assert.equal(new URL(readAttr(canonical[0], 'href'), base + path).href, base + path);
      for (const tag of doc.match(/<meta\b[^>]*>/gi) ?? []) {
        if (/^(googlebot|robots)$/i.test(readAttr(tag, 'name'))) assert.doesNotMatch(readAttr(tag, 'content') || '', /noindex|\bnone\b/i);
      }
      const title = doc.match(/<title>([^<]+)<\/title>/i)?.[1];
      assert.ok(title && !titles.has(title), 'Missing or duplicate title');
      titles.add(title);
      assert.equal((doc.match(/<h1\b/gi) ?? []).length, 1, 'Need one H1');
      if (primary.includes(path)) console.log('Title', title);
      if (path === '/' || path === '/sitemap') {
        for (const p of primary) assert.ok(doc.includes('href="' + p + '"'), 'Missing link to ' + p);
      }
    });
    await new Promise(resolve => setTimeout(resolve, 300));
  }
}
await Promise.all([visit(), visit()]);
console.log('Checked', pages.size, 'pages');
assert.deepEqual(failures, []);

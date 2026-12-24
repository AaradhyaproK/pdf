import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadTsModule } from './load-ts-module.mjs';
import {
  extractRedirectSources,
  extractSitemapPaths,
  stripHtmlTags,
  validateBuiltSite,
} from '../scripts/validate-seo.mjs';

const ROOT = process.cwd();

test('lib/seo-title normalizes titles within 65 chars without dropping keyword stems', () => {
  const { stripBrandSuffix, normalizeTitle, metadataTitle } = loadTsModule('lib/seo-title.ts');

  assert.equal(stripBrandSuffix('Edit PDF Online | FileZenith | FileZenith'), 'Edit PDF Online');

  const shortStem = normalizeTitle('PDF to Word Converter — Free Private DOCX');
  assert.ok(shortStem.length >= 42 && shortStem.length <= 65, `Unexpected length: ${shortStem}`);
  assert.ok(shortStem.includes('Free Private DOCX'), `Keyword stem clipped prematurely: ${shortStem}`);

  const plain = metadataTitle('Short Utility Title');
  assert.equal(plain, 'Short Utility Title');

  const abs = metadataTitle('A Very Long Descriptive Tool Title With Detailed Specs And Guides For Exam Forms');
  assert.equal(typeof abs, 'object');
  assert.ok(abs.absolute.endsWith('| FileZenith'));
  assert.ok(abs.absolute.length <= 65);
});

test('lib/tool-processing-modes accurately classifies local, CDN-assisted, and server-assisted tools', () => {
  const { getToolProcessingProfile } = loadTsModule('lib/tool-processing-modes.ts');

  assert.equal(getToolProcessingProfile('/pdf/merge').mode, 'local');
  assert.equal(getToolProcessingProfile('/pdf/ocr').mode, 'local-with-cdn-assets');
  assert.equal(getToolProcessingProfile('/image/remove-background').mode, 'local-with-cdn-assets');
  assert.equal(getToolProcessingProfile('/image/compress-to-50kb').mode, 'local');
  assert.equal(getToolProcessingProfile('/utility/invoice-generator').mode, 'local');
  assert.equal(getToolProcessingProfile('/tools/html-to-pdf').mode, 'server-assisted');
});

test('registries contain zero redirected orphan slugs, valid hubs, and no self-links', () => {
  const { SEO_REGISTRY } = loadTsModule('lib/seo-config.ts');
  const { TOOL_DEEP_DIVES } = loadTsModule('lib/tool-deep-dives.ts');
  const { CATEGORY_REGISTRY } = loadTsModule('lib/categories-data.ts');
  const { TOOLS_NAV_LIST } = loadTsModule('lib/tools-nav-list.ts');
  const redirectSources = extractRedirectSources(ROOT);

  for (const slug of Object.keys(SEO_REGISTRY)) {
    assert.ok(!redirectSources.has(slug), `Redirected slug found in SEO_REGISTRY: ${slug}`);
  }
  for (const slug of Object.keys(TOOL_DEEP_DIVES)) {
    assert.ok(!redirectSources.has(slug), `Redirected slug found in TOOL_DEEP_DIVES: ${slug}`);
  }

  assert.ok(SEO_REGISTRY['/utility/word-to-pages'], 'SEO_REGISTRY must include /utility/word-to-pages');
  assert.ok(SEO_REGISTRY['/image/pics-to-pdf'], 'SEO_REGISTRY must include /image/pics-to-pdf');
  assert.ok(!SEO_REGISTRY['/pdf/mask-aadhaar'], 'Retired /pdf/mask-aadhaar must not remain in SEO_REGISTRY');
  assert.equal(Object.keys(CATEGORY_REGISTRY).length, 3, 'Exactly 3 core category hubs expected');

  const navSlugs = new Set(TOOLS_NAV_LIST.map((t) => t.slug));
  for (const tool of TOOLS_NAV_LIST) {
    assert.ok(!redirectSources.has(tool.slug), `Redirected slug in TOOLS_NAV_LIST: ${tool.slug}`);
  }
  assert.ok(navSlugs.has('/utility/word-to-pages'), 'TOOLS_NAV_LIST must include /utility/word-to-pages');
  assert.ok(navSlugs.has('/image/pics-to-pdf'), 'TOOLS_NAV_LIST must include /image/pics-to-pdf');
});

test('PWA manifest and sitemap cover canonical hubs and trust routes without broken files', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'manifest.json'), 'utf8'));
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
  for (const icon of manifest.icons) {
    assert.notEqual(icon.purpose, 'any maskable', 'Mask and standard icons must not share combined purpose');
    assert.ok(
      fs.existsSync(path.join(ROOT, 'public', icon.src.replace(/^\//, ''))),
      `Missing PWA icon on disk: ${icon.src}`
    );
  }

  const sitemapPaths = extractSitemapPaths(ROOT);
  for (const required of [
    '/data-processing',
    '/pdf-tools',
    '/image-tools',
    '/utility-tools',
    '/sitemap',
    '/privacy',
    '/security',
    '/utility/word-to-pages',
    '/image/pics-to-pdf',
    '/blog/jpg-to-pdf-guide',
    '/blog/word-to-apple-pages-guide',
  ]) {
    assert.ok(sitemapPaths.has(required), `Sitemap is missing required route ${required}`);
  }
  for (const retired of ['/govt-job-tools', '/csc-cyber-cafe-tools', '/hi', '/mr', '/tools/aadhaar-card-print']) {
    assert.ok(!sitemapPaths.has(retired), `Sitemap must not include retired route ${retired}`);
  }
  for (const p of sitemapPaths) {
    assert.ok(!p.includes('#'), `Hash fragment must never appear in sitemap: ${p}`);
  }
});

test('built static site passes full SEO, JSON-LD, canonical, internal-link, and compliance validator', () => {
  const { errors, stats } = validateBuiltSite({ root: ROOT });
  assert.ok(
    stats && stats.indexableRoutes >= 45 && stats.indexableRoutes <= 66,
    `Expected 45..66 focused indexable HTML routes, got ${stats?.indexableRoutes}`
  );
  assert.deepEqual(errors, []);
});

test('paper tools and the printing guide are linked from server-rendered pages', () => {
  const tools = ['/pdf/page-size-checker', '/pdf/split-by-paper-size', '/pdf/resize-pages'];
  const guide = '/blog/print-mixed-page-sizes-pdf';
  const sitemap = extractSitemapPaths(ROOT);
  const { TOOLS_NAV_LIST } = loadTsModule('lib/tools-nav-list.ts');
  const read = name => fs.readFileSync(path.join(ROOT, '.next/server/app', name + '.html'), 'utf8')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  for (const slug of tools) {
    assert.ok(TOOLS_NAV_LIST.some(t => t.slug === slug));
    assert.ok(read(slug).includes('href="' + guide + '"'));
    for (const page of ['index', 'pdf-tools', 'sitemap', guide]) {
      assert.ok(read(page).includes('href="' + slug + '"'), page + ' must link to ' + slug);
    }
  }
  for (const slug of [...tools, guide]) assert.ok(sitemap.has(slug), 'Missing ' + slug);
});

test('directory search finds the right paper tool for specific tasks', () => {
  const { TOOLS_NAV_LIST } = loadTsModule('lib/tools-nav-list.ts');
  const { matchTool, rankToolsForSearch } = loadTsModule('lib/tool-search.ts');
  for (const [query, slug] of [
    ['separate A3 pages', '/pdf/split-by-paper-size'],
    ['extract A3 pages', '/pdf/split-by-paper-size'],
    ['letter legal', '/pdf/split-by-paper-size'],
    ['split PDF by orientation', '/pdf/split-by-paper-size'],
    ['resize PDF to A4', '/pdf/resize-pages'],
    ['PDF page size checker', '/pdf/page-size-checker'],
  ]) {
    const matches = TOOLS_NAV_LIST.filter(t => matchTool(t, query));
    assert.equal(rankToolsForSearch(matches, query)[0]?.slug, slug, query);
  }
});

test('all tools are reachable directly from the homepage without JavaScript', () => {
  const { TOOLS_NAV_LIST } = loadTsModule('lib/tools-nav-list.ts');
  const html = fs.readFileSync(path.join(ROOT, '.next/server/app/index.html'), 'utf8')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const directory = html.match(/<div[^>]+id="directory-results"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(directory, 'Server HTML should include the tool directory');
  const links = [...directory.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(links.sort(), TOOLS_NAV_LIST.map(tool => tool.slug).sort());
  assert.doesNotMatch(directory, /<a\b[^>]*>(?:(?!<\/a>)[\s\S])*?<button\b/);
});

test('search distinguishes conversion direction and matches everyday phrases', () => {
  const { TOOLS_NAV_LIST } = loadTsModule('lib/tools-nav-list.ts');
  const { matchTool, rankToolsForSearch } = loadTsModule('lib/tool-search.ts');
  for (const [query, id] of [
    ['Apple Pages to Word', 'pages-to-word'],
    ['Word to Pages', 'word-to-pages'],
    ['PNG to PDF', 'pics-to-pdf'],
    ['PDF to JPG', 'pdf-to-image'],
    ['PDF to Word', 'pdf-to-word'],
    ['Word to PDF', 'word-to-pdf'],
    ['resize photo', 'resize-image'],
    ['photo under 50 KB', 'compress-image-50kb'],
    ['20 KB', 'compress-image-20kb'],
    ['PDF 200 KB', 'compress-pdf-200kb'],
    ['edit and sign', 'edit-pdf'],
    ['compress PDF to 200KB', 'compress-pdf-200kb'],
  ]) {
    const results = TOOLS_NAV_LIST.filter(t => matchTool(t, query));
    assert.equal(rankToolsForSearch(results, query)[0]?.id, id, query);
  }
});

test('every tool FAQ is rendered in HTML with the right answer and next-step link', () => {
  const { SEO_REGISTRY, getCompleteToolFaqs, generateToolSchemas } = loadTsModule('lib/seo-config.ts');
  const { getToolSeoPayload } = loadTsModule('lib/seo-tool-payload.ts');
  for (const [route, tool] of Object.entries(SEO_REGISTRY)) {
    const items = getCompleteToolFaqs(tool);
    const schemas = generateToolSchemas(route).filter(doc => doc['@type'] === 'FAQPage');
    assert.equal(schemas.length, 1, route);
    assert.equal(schemas[0].mainEntity.length, items.length);
    const payload = getToolSeoPayload(route);
    assert.deepEqual(payload.tool.faqs, items);
    assert.ok(!payload.schemas.some(schema => schema['@type'] === 'FAQPage'), 'Avoid shipping duplicate FAQs ' + route);

    const html = fs.readFileSync(path.join(ROOT, '.next/server/app', route + '.html'), 'utf8')
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    const block = html.match(/<section\b[^>]*id="faq"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(block, 'No server-rendered FAQ section for ' + route);
    const details = [...block.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/g)];
    assert.equal(details.length, items.length, route);
    for (const [idx, item] of items.entries()) {
      const body = details[idx][1];
      assert.equal(stripHtmlTags(body.match(/<summary>([\s\S]*?)<\/summary>/)?.[1] ?? ''), item.question);
      assert.equal(stripHtmlTags(body.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? ''), item.answer);
      if (item.related) {
        assert.notEqual(item.related.href, route);
        assert.ok(body.includes('href="' + item.related.href + '"'), 'Missing related link for ' + route);
      }
    }
  }
});

test('FAQ JSON-LD escapes closing tags while preserving the displayed answer', () => {
  const { serializeFaqs } = loadTsModule('lib/faq.ts');
  const answer = 'Use a <table> or paste the literal </script> text.';
  const json = serializeFaqs([{ question: 'What text is supported?', answer }]);
  assert.ok(!json.includes('</script>'));
  assert.equal(JSON.parse(json).mainEntity[0].acceptedAnswer.text, answer);
});

test('HTML directory covers all active tools and the application resizer is discoverable', () => {
  const { TOOLS_NAV_LIST } = loadTsModule('lib/tools-nav-list.ts');
  const sitemap = extractSitemapPaths(ROOT);
  const directory = fs.readFileSync('.next/server/app/sitemap.html', 'utf8')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  for (const { slug } of TOOLS_NAV_LIST) {
    assert.ok(directory.includes('href="' + slug + '"'), 'HTML sitemap missing ' + slug);
    assert.ok(sitemap.has(slug), 'XML sitemap missing ' + slug);
  }
});

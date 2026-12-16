import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { createRequire } from 'node:module';
import {
  extractRedirectSources,
  extractSitemapPaths,
  validateBuiltSite,
} from '../scripts/validate-seo.mjs';

const require = createRequire(import.meta.url);
const ROOT = process.cwd();

function loadTsModule(relPath) {
  const absPath = path.join(ROOT, relPath);
  const src = fs.readFileSync(absPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
    fileName: absPath,
  }).outputText;

  const mod = { exports: {} };
  const fn = new Function('require', 'module', 'exports', '__filename', '__dirname', (transpiled));
  const localRequire = (spec) => {
    if (spec.startsWith('@/')) {
      const target = path.join(ROOT, spec.slice(2));
      if (fs.existsSync(target + '.ts')) return loadTsModule(spec.slice(2) + '.ts');
    }
    if (spec.startsWith('./') || spec.startsWith('../')) {
      const resolved = path.resolve(path.dirname(absPath), spec);
      if (fs.existsSync(resolved + '.ts')) {
        return loadTsModule(path.relative(ROOT, resolved + '.ts'));
      }
    }
    return require(spec);
  };
  fn(localRequire, mod, mod.exports, absPath, path.dirname(absPath));
  return mod.exports;
}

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
  assert.equal(getToolProcessingProfile('/utility/text-to-speech').mode, 'local');
  assert.equal(getToolProcessingProfile('/tools/html-to-pdf').mode, 'server-assisted');
  assert.equal(getToolProcessingProfile('/social/youtube-thumbnail-downloader').mode, 'server-assisted');
  assert.equal(getToolProcessingProfile('/social/youtube-tag-extractor').mode, 'server-assisted');
});

test('registries contain zero redirected orphan slugs, valid portals, and no self-links', () => {
  const { SEO_REGISTRY } = loadTsModule('lib/seo-config.ts');
  const { TOOL_DEEP_DIVES } = loadTsModule('lib/tool-deep-dives.ts');
  const { PRESET_REGISTRY } = loadTsModule('lib/presets-data.ts');
  const redirectSources = extractRedirectSources(ROOT);

  for (const slug of Object.keys(SEO_REGISTRY)) {
    assert.ok(!redirectSources.has(slug), `Redirected slug found in SEO_REGISTRY: ${slug}`);
  }
  for (const slug of Object.keys(TOOL_DEEP_DIVES)) {
    assert.ok(!redirectSources.has(slug), `Redirected slug found in TOOL_DEEP_DIVES: ${slug}`);
  }

  for (const [slug, preset] of Object.entries(PRESET_REGISTRY)) {
    const fullSlug = `/tools/${slug}`;
    if (Array.isArray(preset.relatedTools)) {
      for (const rel of preset.relatedTools) {
        assert.notEqual(rel.slug, fullSlug, `Self-link detected in preset ${slug}`);
      }
    }
  }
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
  for (const required of ['/data-processing', '/private-file-tools', '/sitemap', '/govt-job-tools', '/privacy', '/security', '/hi', '/mr', '/mr/satbara-utara-pdf', '/hi/pdf-compress-200kb']) {
    assert.ok(sitemapPaths.has(required), `Sitemap is missing required route ${required}`);
  }
  for (const p of sitemapPaths) {
    assert.ok(!p.includes('#'), `Hash fragment must never appear in sitemap: ${p}`);
  }
});

test('built static site passes full SEO, JSON-LD, canonical, internal-link, and compliance validator', () => {
  const { errors, stats } = validateBuiltSite({ root: ROOT });
  assert.ok(stats && stats.indexableRoutes >= 165, `Expected >=165 indexable HTML routes, got ${stats?.indexableRoutes}`);
  assert.deepEqual(errors, []);
});

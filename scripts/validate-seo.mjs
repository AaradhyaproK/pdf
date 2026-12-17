import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const APP_HTML_DIR = path.join(ROOT, '.next', 'server', 'app');

const LEGACY_HASH_LINKS = [
  '/pdf/compress#100kb',
  '/pdf/compress#200kb',
  '/pdf/compress#300kb',
  '/pdf/compress#500kb',
  '/pdf/compress#1mb',
  '/image/compress#20kb',
  '/image/compress#50kb',
  '/image/compress#100kb',
  '/tools/online-signature-maker#resize',
];

const FORBIDDEN_CLAIMS = [
  { label: 'GDPR/HIPAA compliance claim', re: /\b(?:GDPR\s*\/\s*HIPAA|HIPAA\s*(?:&|and)\s*GDPR|GDPR\s+Compliant|HIPAA\s+Compliant|adheres strictly to GDPR|compliance with\s+\*?\*?GDPR|\*\*HIPAA\*\*)/i },
  { label: 'Unverified guarantee claim', re: /\b(?:300 DPI Guaranteed|Zero-Server Privacy Guarantee|100% Zero-Server Privacy Guarantee|100% Client-Side Privacy Guarantee|Guaranteed Embassy Biometric Sizing)\b/i },
  { label: 'False offline/count boast', re: /\b(?:Works 100% Offline Anytime|100% Offline Execution|All 100\+ Tools Included)\b/i },
  { label: 'Fake badge/social-proof claim', re: /(?:★\s*(?:Popular|Trending|Top Rated)|Thousands of creators use our tool)/i },
  { label: 'ESIGN/eIDAS legal validity claim', re: /under the ESIGN Act and UETA.*eIDAS Regulation/i },
  { label: 'Deprecated AI hype/template token', re: /\b(?:Magic B&W|High RPM|AI Wasm|Free Forever|Goldmine)\b/i },
];

export function extractNoindexSlugs(root = ROOT) {
  const txt = fs.readFileSync(path.join(root, 'lib', 'noindex-slugs.ts'), 'utf8');
  const slugs = new Set();
  for (const m of txt.matchAll(/'(\/[^']+)'/g)) {
    slugs.add(m[1]);
  }
  return slugs;
}

const PUBLIC_STATIC_ALLOW = new Set([
  '/robots.txt',
  '/sitemap.xml',
  '/feed.xml',
  '/ads.txt',
  '/app-ads.txt',
  '/llm.txt',
  '/llms.txt',
  '/llms-full.txt',
  '/manifest.json',
  '/.well-known/security.txt',
]);

export function decodeEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

export function stripHtmlTags(html) {
  return decodeEntities(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

export function walkHtmlFiles(dir = APP_HTML_DIR) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

export function extractRedirectSources(root = ROOT) {
  const cfg = fs.readFileSync(path.join(root, 'next.config.ts'), 'utf8');
  const redirStart = cfg.indexOf('async redirects()');
  if (redirStart === -1) return new Set();
  const block = cfg.slice(redirStart);
  const sources = new Set();
  for (const m of block.matchAll(/source:\s*['"]([^'"]+)['"]/g)) {
    sources.add(m[1]);
  }
  return sources;
}

export function extractSitemapPaths(root = ROOT) {
  const paths = new Set();
  const builtSitemap = path.join(root, '.next', 'server', 'app', 'sitemap.xml.body');
  if (fs.existsSync(builtSitemap)) {
    const xml = fs.readFileSync(builtSitemap, 'utf8');
    for (const m of xml.matchAll(/<loc>https:\/\/www\.filezenith\.com([^<]*)<\/loc>/g)) {
      paths.add(m[1] === '' ? '/' : m[1]);
    }
    return paths;
  }
  return paths;
}

export function validateBuiltSite({ root = ROOT } = {}) {
  const errors = [];
  const warnings = [];
  const htmlDir = path.join(root, '.next', 'server', 'app');

  if (!fs.existsSync(htmlDir)) {
    errors.push('Missing .next/server/app build output. Run `npm run build` before validating.');
    return { errors, warnings, stats: null };
  }

  const allHtmlFiles = walkHtmlFiles(htmlDir);
  const redirectSources = extractRedirectSources(root);
  const noindexSlugs = extractNoindexSlugs(root);

  const faqPages = new Set();
  const questionOwners = new Map();
  const publicRoutes = new Set();
  const indexableRoutes = new Set();
  const inboundLinks = new Map();
  const pageTitleMap = new Map();
  const pageDescMap = new Map();

  for (const file of allHtmlFiles) {
    const rel = path.relative(htmlDir, file);
    if (rel === '_not-found.html' || rel === '_global-error.html' || rel === 'global-not-found.html') continue;
    const route =
      rel === 'index.html'
        ? '/'
        : '/' + rel.replace(/\/index\.html$/, '').replace(/\.html$/, '');
    publicRoutes.add(route);
    if (!noindexSlugs.has(route)) {
      indexableRoutes.add(route);
      inboundLinks.set(route, new Set());
    }
  }

  // Homepage size budget preserved from Phase 2B.1
  const indexHtmlPath = path.join(htmlDir, 'index.html');
  const indexBytes = fs.statSync(indexHtmlPath).size;
  if (indexBytes >= 250000) {
    errors.push(`Homepage HTML bloat: ${indexBytes} bytes >= 250,000 byte budget`);
  }

  for (const file of allHtmlFiles) {
    const rel = path.relative(htmlDir, file);
    const isErrorTemplate =
      rel === '_not-found.html' || rel === '_global-error.html' || rel === 'global-not-found.html';
    const route = isErrorTemplate
      ? `/${rel}`
      : rel === 'index.html'
      ? '/'
      : '/' + rel.replace(/\/index\.html$/, '').replace(/\.html$/, '');
    const isIntentionalNoindex = noindexSlugs.has(route);
    const html = fs.readFileSync(file, 'utf8');

    if (route === '/hi' || route.startsWith('/hi/')) {
      if (!/<html\b[^>]*lang="hi"/i.test(html)) {
        errors.push(`${route}: missing <html lang="hi">`);
      }
    } else if (route === '/mr' || route.startsWith('/mr/')) {
      if (!/<html\b[^>]*lang="mr"/i.test(html)) {
        errors.push(`${route}: missing <html lang="mr">`);
      }
    }

    // Check robots directive matches indexability expectation
    if (!isErrorTemplate) {
      const hasNoindexMeta = /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html);
      if (isIntentionalNoindex && !hasNoindexMeta) {
        errors.push(`${route}: listed in NOINDEX_SLUGS but missing noindex meta tag`);
      } else if (!isIntentionalNoindex && hasNoindexMeta) {
        errors.push(`${route}: unexpected noindex meta tag on public indexable route`);
      }
    }

    // 1. Metadata & canonicals on all public routes
    if (!isErrorTemplate) {
      const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
      const title = titleMatch ? decodeEntities(titleMatch[1]).trim() : '';
      if (!title) {
        errors.push(`${route}: missing <title>`);
      } else {
        if (/\|\s*FileZenith\s*\|\s*FileZenith/i.test(title)) {
          errors.push(`${route}: duplicated brand suffix in title "${title}"`);
        }
        if (title.length < 40 || title.length > 65) {
          errors.push(`${route}: <title> length ${title.length} outside [40..65]: "${title}"`);
        }
        const titleStem = title.replace(/\s*\|\s*FileZenith\s*$/i, '').trim();
        if (/\b(?:to|for|of|in|with|and|or|the|a|an|live|zero|apple|official)\s*$/i.test(titleStem) || /[&:—-]\s*$/.test(titleStem)) {
          errors.push(`${route}: title appears clipped mid-phrase: "${title}"`);
        }
        if (pageTitleMap.has(title)) {
          errors.push(`${route}: duplicate <title> with ${pageTitleMap.get(title)}: "${title}"`);
        } else {
          pageTitleMap.set(title, route);
        }
      }

      const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
      const desc = descMatch ? decodeEntities(descMatch[1]).trim() : '';
      if (!desc) {
        errors.push(`${route}: missing meta description`);
      } else {
        if (desc.length < 115 || desc.length > 160) {
          errors.push(`${route}: meta description length ${desc.length} outside [115..160]`);
        }
        if (pageDescMap.has(desc)) {
          errors.push(`${route}: duplicate meta description with ${pageDescMap.get(desc)}`);
        } else {
          pageDescMap.set(desc, route);
        }
      }

      const expectedCanonical = `https://www.filezenith.com${route === '/' ? '' : route}`;
      const canMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
      const canonical = canMatch ? canMatch[1].trim() : '';
      if (!canonical) {
        errors.push(`${route}: missing canonical link`);
      } else if (canonical !== expectedCanonical) {
        errors.push(`${route}: canonical "${canonical}" !== expected "${expectedCanonical}"`);
      }

      const ogUrl = html.match(/<meta\s+property="og:url"\s+content="([^"]+)"/i)?.[1];
      if (ogUrl !== expectedCanonical) {
        errors.push(`${route}: og:url must match canonical "${expectedCanonical}"`);
      }
      if (!/property="og:image"/i.test(html)) {
        errors.push(`${route}: missing og:image`);
      }
      if (!/name="twitter:image"/i.test(html)) {
        errors.push(`${route}: missing twitter:image`);
      }
    }

    // 2. Single <h1> + no <button> containing <h2..h6>
    const h1Count = (html.match(/<h1\b/gi) || []).length;
    if (h1Count !== 1 && rel !== '_global-error.html') {
      errors.push(`${route}: expected 1 <h1>, found ${h1Count}`);
    }
    for (const btnMatch of html.matchAll(/<button\b[\s\S]*?<\/button>/gi)) {
      if (/<h[1-6]\b/i.test(btnMatch[0])) {
        errors.push(`${route}: found heading element nested inside <button>`);
        break;
      }
    }

    // 3. JSON-LD syntax, duplicate @type, breadcrumb integrity & visible FAQ parity
    const jsonLdMatches = [
      ...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
    ];
    const seenSchemaTypes = new Set();
    const pageText = stripHtmlTags(html);
    const visibleText = pageText.toLowerCase();

    for (const jm of jsonLdMatches) {
      let parsed;
      try {
        parsed = JSON.parse(jm[1]);
      } catch (err) {
        errors.push(`${route}: invalid JSON-LD (${err.message})`);
        continue;
      }
      const docs = Array.isArray(parsed) ? parsed : [parsed];
      for (const doc of docs) {
        if (!doc || typeof doc !== 'object') continue;
        const types = Array.isArray(doc['@type']) ? doc['@type'] : doc['@type'] ? [doc['@type']] : [];
        for (const t of types) {
          if (['FAQPage', 'BreadcrumbList', 'WebApplication', 'HowTo', 'BlogPosting', 'Organization'].includes(t)) {
            if (seenSchemaTypes.has(t)) {
              errors.push(`${route}: duplicate JSON-LD @type "${t}"`);
            }
            seenSchemaTypes.add(t);
          }
        }
        if (types.includes('BreadcrumbList') && Array.isArray(doc.itemListElement)) {
          for (const item of doc.itemListElement) {
            const url = item?.item;
            if (typeof url === 'string' && url.startsWith('https://www.filezenith.com/')) {
              const p = url.replace('https://www.filezenith.com', '') || '/';
              if (redirectSources.has(p)) {
                errors.push(`${route}: BreadcrumbList links to redirected URL "${p}"`);
              }
            }
          }
        }
        if (types.includes('FAQPage')) {
          faqPages.add(route);
          const entities = Array.isArray(doc.mainEntity) ? doc.mainEntity : [];
          if (!entities.length) errors.push(`${route}: empty FAQPage schema`);
          // Closing inline links can introduce a space before punctuation in stripHtmlTags.
          const normalize = text => text.replace(/\s+/g, ' ').replace(/ +([.,?!])/g, '$1').trim();
          const pageCopy = normalize(pageText);
          for (const item of entities) {
            const question = normalize(typeof item?.name === 'string' ? item.name : '');
            const answer = normalize(typeof item?.acceptedAnswer?.text === 'string' ? item.acceptedAnswer.text : '');
            if (item?.['@type'] !== 'Question' || !question || item?.acceptedAnswer?.['@type'] !== 'Answer' || !answer) {
              errors.push(`${route}: invalid FAQ question or answer`);
              continue;
            }
            const key = question.toLowerCase();
            if (questionOwners.has(key)) {
              errors.push(`${route}: duplicate FAQ question also on ${questionOwners.get(key)}: "${question}"`);
            }
            questionOwners.set(key, route);
            if (!pageCopy.includes(question + ' ' + answer)) {
              errors.push(`${route}: FAQ question and answer do not match the rendered text: "${question}"`);
            }
          }
        }
      }
    }

    if (indexableRoutes.has(route)) {
      if (!faqPages.has(route)) errors.push(`${route}: missing FAQ schema on an indexable page`);
      const faqHeadings = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)]
        .filter(match => /\b(?:FAQs?|frequently asked questions)\b/i.test(stripHtmlTags(match[1])));
      if (faqHeadings.length !== 1) {
        errors.push(`${route}: expected one visible FAQ heading, found ${faqHeadings.length}`);
      }
    }

    // 4. Compliance claims & legacy hash/redirected internal links
    if (!isErrorTemplate) {
      for (const rule of FORBIDDEN_CLAIMS) {
        if (rule.re.test(visibleText)) {
          errors.push(`${route}: forbidden claim (${rule.label})`);
        }
      }

      for (const hashHref of LEGACY_HASH_LINKS) {
        if (html.includes(`href="${hashHref}"`)) {
          errors.push(`${route}: forbidden legacy hash link "${hashHref}"`);
        }
      }

      for (const am of html.matchAll(/<a\b[^>]*href="([^"]+)"/gi)) {
        const rawHref = decodeEntities(am[1]).trim();
        if (!rawHref.startsWith('/') || rawHref.startsWith('//')) continue;
        const cleanPath = rawHref.split('#')[0].split('?')[0] || '/';
        if (PUBLIC_STATIC_ALLOW.has(cleanPath)) continue;
        if (cleanPath.startsWith('/_next/') || cleanPath.startsWith('/api/')) continue;
        if (/\.(png|jpe?g|webp|svg|ico|xml|txt|json|pdf|mjs|wasm)$/i.test(cleanPath)) {
          if (cleanPath === '/manifest.json' || fs.existsSync(path.join(root, 'public', cleanPath.slice(1)))) {
            continue;
          }
        }
        if (redirectSources.has(cleanPath)) {
          errors.push(`${route}: internal link points to redirected route "${cleanPath}"`);
          continue;
        }
        if (!isIntentionalNoindex && noindexSlugs.has(cleanPath)) {
          errors.push(`${route}: indexable page links to noindex toy route "${cleanPath}"`);
          continue;
        }
        if (!publicRoutes.has(cleanPath)) {
          errors.push(`${route}: broken internal link "${rawHref}"`);
          continue;
        }
        if (!isIntentionalNoindex && cleanPath !== route && inboundLinks.has(cleanPath)) {
          inboundLinks.get(cleanPath).add(route);
        }
      }
    }
  }

  // 5. Zero orphan pages check (every indexable route has >= 1 inbound internal link from another indexable page)
  const orphans = [];
  for (const route of indexableRoutes) {
    if (route === '/') continue;
    const sources = inboundLinks.get(route);
    if (!sources || sources.size === 0) {
      orphans.push(route);
    }
  }
  if (orphans.length > 0) {
    errors.push(`Orphan indexable routes with 0 inbound internal links: ${orphans.join(', ')}`);
  }

  // 6. Check public/llm*.txt for forbidden claims or redirected links
  for (const llmFile of ['public/llm.txt', 'public/llms.txt', 'public/llms-full.txt']) {
    const abs = path.join(root, llmFile);
    if (fs.existsSync(abs)) {
      const txt = fs.readFileSync(abs, 'utf8');
      if (/\bGDPR,\s*and\s*HIPAA|HIPAA\s+privacy\s+workflows|256-bit\s+AES/i.test(txt)) {
        errors.push(`${llmFile}: contains inaccurate compliance/cipher claim`);
      }
      if (txt.includes('https://www.filezenith.com/image/png-to-pdf')) {
        errors.push(`${llmFile}: contains redirected /image/png-to-pdf URL`);
      }
    }
  }

  // 7. Check robots.ts includes Googlebot, Bingbot, and Sitemap
  const robotsTxt = fs.readFileSync(path.join(root, 'app', 'robots.ts'), 'utf8');
  if (!robotsTxt.includes('Googlebot') || !robotsTxt.includes('Bingbot') || !robotsTxt.includes('sitemap.xml')) {
    errors.push('app/robots.ts must explicitly declare Googlebot, Bingbot, and sitemap.xml');
  }

  // 8. Check API route handlers do not log raw request payloads or file contents
  const contactRoute = fs.readFileSync(path.join(root, 'app', 'api', 'contact', 'route.ts'), 'utf8');
  if (/console\.(?:log|error)\([^)]*(?:body|email|message)\b/.test(contactRoute)) {
    errors.push('app/api/contact/route.ts logs potentially sensitive contact payload fields');
  }

  // 9. Ensure sitemap contains no redirected routes, hash fragments, or invalid XML entities
  const builtSitemapPath = path.join(root, '.next', 'server', 'app', 'sitemap.xml.body');
  if (fs.existsSync(builtSitemapPath)) {
    const rawXml = fs.readFileSync(builtSitemapPath, 'utf8');
    const locations = [...rawXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    if (new Set(locations).size !== locations.length) errors.push('sitemap.xml contains duplicate URLs');
    for (const url of locations) {
      if (!/^https:\/\/www\.filezenith\.com(?:\/[^?#]*)?$/.test(url)) {
        errors.push(`sitemap.xml contains a noncanonical URL "${url}"`);
      }
    }
    const lines = rawXml.split(/\r?\n/);
    for (let idx = 0; idx < lines.length; idx++) {
      const m = lines[idx].match(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/);
      if (m) {
        errors.push(`sitemap.xml contains unescaped '&' at line ${idx + 1}, col ${(m.index ?? 0) + 1}`);
        break;
      }
    }
    if (!rawXml.includes('<urlset ') || !rawXml.trim().endsWith('</urlset>')) {
      errors.push('sitemap.xml is missing valid <urlset> root element');
    }
  }
  const sitemapPaths = extractSitemapPaths(root);
  for (const route of indexableRoutes) {
    if (!sitemapPaths.has(route)) errors.push(`sitemap.xml is missing indexable route "${route}"`);
  }
  for (const p of sitemapPaths) {
    if (!publicRoutes.has(p)) errors.push(`sitemap.xml contains unknown route "${p}"`);
    if (p.includes('#')) {
      errors.push(`sitemap.xml contains hash fragment route "${p}"`);
    }
    if (redirectSources.has(p)) {
      errors.push(`sitemap.xml contains redirected route "${p}"`);
    }
    if (noindexSlugs.has(p)) {
      errors.push(`sitemap.xml contains noindex route "${p}"`);
    }
  }

  // 10. Ensure blog bundle JSON stays in sync with content/blog/*.mdx for Cloudflare Workers runtime
  const blogDir = path.join(root, 'content', 'blog');
  const bundledBlogPath = path.join(root, 'lib', 'blog-data.generated.json');
  const mdxCount = fs.existsSync(blogDir)
    ? fs.readdirSync(blogDir).filter((f) => f.endsWith('.mdx')).length
    : 0;
  if (!fs.existsSync(bundledBlogPath)) {
    errors.push('Missing lib/blog-data.generated.json. Run `node scripts/generate-blog-data.mjs`.');
  } else {
    try {
      const bundled = JSON.parse(fs.readFileSync(bundledBlogPath, 'utf8'));
      if (!Array.isArray(bundled) || bundled.length !== mdxCount) {
        errors.push(`lib/blog-data.generated.json has ${Array.isArray(bundled) ? bundled.length : 0} posts !== ${mdxCount} MDX files`);
      }
    } catch (err) {
      errors.push(`Invalid JSON in lib/blog-data.generated.json (${err.message})`);
    }
  }
  const builtBlogIndex = path.join(htmlDir, 'blog.html');
  if (fs.existsSync(builtBlogIndex)) {
    const blogHtml = fs.readFileSync(builtBlogIndex, 'utf8');
    const plainBlog = stripHtmlTags(blogHtml.replace(/<!--[\s\S]*?-->/g, ''));
    if (plainBlog.includes('0 Reference Guides') || !plainBlog.includes(`${mdxCount}`)) {
      errors.push(`/blog rendered empty or missing post count ${mdxCount}`);
    }
  }

  return {
    errors,
    warnings,
    stats: {
      totalHtmlRoutes: publicRoutes.size,
      indexableRoutes: indexableRoutes.size,
      sitemapRoutes: sitemapPaths.size,
      faqPages: faqPages.size,
      uniqueQuestions: questionOwners.size,
      indexHtmlBytes: indexBytes,
      orphansCount: orphans.length,
    },
  };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errors, warnings, stats } = validateBuiltSite();
  console.log('SEO Validator Summary:', JSON.stringify(stats));
  if (warnings.length > 0) {
    console.warn(`Warnings (${warnings.length}):\n` + warnings.map((w) => `  - ${w}`).join('\n'));
  }
  if (errors.length > 0) {
    console.error(`Validation FAILED with ${errors.length} error(s):\n` + errors.map((e) => `  - ${e}`).join('\n'));
    process.exit(1);
  }
  console.log('ALL SEO, JSON-LD, CANONICAL, LINK & COMPLIANCE CHECKS PASSED.');
}

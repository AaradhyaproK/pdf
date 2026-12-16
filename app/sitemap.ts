import fs from 'node:fs';
import path from 'node:path';
import { MetadataRoute } from 'next';
import { SEO_REGISTRY, NOINDEX_SLUGS } from '@/lib/seo-config';
import { PRESET_REGISTRY } from '@/lib/presets-data';
import { CATEGORY_REGISTRY } from '@/lib/categories-data';
import { getAllPosts } from '@/lib/blog';
import { getAllRegionalPages } from '@/lib/regional-pages';

const FALLBACK_DATE = new Date('2026-12-08T00:00:00.000Z');

// Next.js injects URL and <image:loc> strings directly into XML templates without escaping '&'
function escapeXmlUrl(url: string): string {
  return url
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getFileMtime(relPath: string, fallback = FALLBACK_DATE): Date {
  try {
    const direct = path.join(/*turbopackIgnore: true*/ process.cwd(), relPath);
    if (fs.existsSync(direct)) {
      return fs.statSync(direct).mtime;
    }
    if (relPath.startsWith('app/')) {
      const grouped = path.join(/*turbopackIgnore: true*/ process.cwd(), 'app/(en)', relPath.slice(4));
      if (fs.existsSync(grouped)) {
        return fs.statSync(grouped).mtime;
      }
    }
  } catch {
    // Fallback if inspected outside standard filesystem context
  }
  return fallback;
}

function getToolLastModified(slug: string, configMtime: Date): Date {
  const clean = slug.replace(/^\/+/, '');
  const candidates = [
    path.join(/*turbopackIgnore: true*/ process.cwd(), 'app', clean, 'page.tsx'),
    path.join(/*turbopackIgnore: true*/ process.cwd(), 'app', '(en)', clean, 'page.tsx'),
  ];
  for (const candidate of candidates) {
    try {
      if (fs.existsSync(candidate)) {
        const mtime = fs.statSync(candidate).mtime;
        return mtime > configMtime ? mtime : configMtime;
      }
    } catch {
      // Ignore fs errors
    }
  }
  return configMtime;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com';
  const defaultOgImage = `${baseUrl}/filezenith-og.png`;
  const categoryMtime = getFileMtime('lib/categories-data.ts');
  const seoConfigMtime = getFileMtime('lib/seo-config.ts');
  const presetMtime = getFileMtime('lib/presets-data.ts');

  const categoryRoutes = Object.keys(CATEGORY_REGISTRY).map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: getFileMtime(`app/${slug}/page.tsx`, categoryMtime),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
    images: [defaultOgImage],
  }));

  const toolRoutes = Object.entries(SEO_REGISTRY).map(([slug, tool]) => ({
    url: `${baseUrl}${slug}`,
    lastModified: getToolLastModified(slug, seoConfigMtime),
    changeFrequency: 'weekly' as const,
    priority:
      slug.includes('compress') || slug.includes('edit') || slug.includes('pics-to-pdf') || slug.includes('excel') || slug.includes('azw3')
        ? 0.95
        : 0.85,
    images: [
      `${baseUrl}/api/og?title=${encodeURIComponent(tool.title)}&category=${encodeURIComponent(tool.category.toUpperCase())}&badge=${encodeURIComponent('Browser Tool')}`,
    ],
  }));

  const presetRoutes = Object.keys(PRESET_REGISTRY).map((slug) => ({
    url: `${baseUrl}/tools/${slug}`,
    lastModified: presetMtime,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
    images: [defaultOgImage],
  }));

  const staticRouteMap: Array<{ route: string; file: string; priority: number }> = [
    { route: '', file: 'app/page.tsx', priority: 1.0 },
    { route: '/about', file: 'app/about/page.tsx', priority: 0.7 },
    { route: '/affiliate-disclosure', file: 'app/affiliate-disclosure/page.tsx', priority: 0.6 },
    { route: '/blog', file: 'app/blog/page.tsx', priority: 0.9 },
    { route: '/contact', file: 'app/contact/page.tsx', priority: 0.7 },
    { route: '/csc-cyber-cafe-tools', file: 'app/csc-cyber-cafe-tools/page.tsx', priority: 0.9 },
    { route: '/data-processing', file: 'app/data-processing/page.tsx', priority: 0.7 },
    { route: '/download-app', file: 'app/download-app/page.tsx', priority: 0.7 },
    { route: '/editorial-policy', file: 'app/editorial-policy/page.tsx', priority: 0.6 },
    { route: '/privacy', file: 'app/privacy/page.tsx', priority: 0.7 },
    { route: '/private-file-tools', file: 'app/private-file-tools/page.tsx', priority: 0.9 },
    { route: '/security', file: 'app/security/page.tsx', priority: 0.7 },
    { route: '/sitemap', file: 'app/sitemap/page.tsx', priority: 0.6 },
    { route: '/studio', file: 'app/studio/page.tsx', priority: 0.85 },
    { route: '/terms', file: 'app/terms/page.tsx', priority: 0.7 },
    { route: '/tools/online-signature-maker', file: 'app/tools/online-signature-maker/page.tsx', priority: 0.95 },
    { route: '/tools/pan-card-photo-resizer', file: 'app/tools/pan-card-photo-resizer/page.tsx', priority: 0.95 },
    { route: '/tools/aadhaar-card-print', file: 'app/tools/aadhaar-card-print/page.tsx', priority: 0.95 },
    { route: '/tools/html-to-pdf', file: 'app/tools/html-to-pdf/page.tsx', priority: 0.9 },
  ];

  const staticRoutes = staticRouteMap.map(({ route, file, priority }) => ({
    url: `${baseUrl}${route}`,
    lastModified: getFileMtime(file),
    changeFrequency: 'weekly' as const,
    priority,
    images: [defaultOgImage],
  }));

  const blogPosts = getAllPosts();
  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
    images: [post.image ? `${baseUrl}${post.image}` : defaultOgImage],
  }));

  const regionalMtime = getFileMtime('lib/regional-pages.ts');
  const regionalRoutes = [
    {
      url: `${baseUrl}/hi`,
      lastModified: regionalMtime,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      images: [defaultOgImage],
    },
    {
      url: `${baseUrl}/mr`,
      lastModified: regionalMtime,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      images: [defaultOgImage],
    },
    ...getAllRegionalPages().map((rp) => ({
      url: `${baseUrl}${rp.path}`,
      lastModified: regionalMtime,
      changeFrequency: 'weekly' as const,
      priority: 0.88,
      images: [defaultOgImage],
    })),
  ];

  const REDIRECTED_SLUGS = new Set([
    '/pdf',
    '/image',
    '/utility',
    '/social',
    '/ai-tools',
    '/developer-tools',
    '/text-tools',
    '/productivity-tools',
    '/social-tools',
    '/pdf/compress-to-50kb',
    '/tools/railway-rrb-photo-resizer',
    '/tools/ibps-photo-resizer',
    '/tools/sbi-po-photo-resizer',
    '/tools/ssc-cgl-photo-signature-resizer',
    '/tools/upsc-otr-photo-resizer',
    '/tools/jee-photo-resizer',
    '/tools/cuet-photo-resizer',
    '/utility/roll-the-dice',
    '/social/youtube-downloader',
    '/social/youtube-shorts-downloader',
    '/social/twitter-downloader',
    '/social/linkedin-downloader',
    '/social/instagram-downloader',
    '/social/instagram-reels-downloader',
    '/image/to-pdf',
    '/image/png-to-pdf',
    '/image/heic-to-jpg',
    '/image/passport-photo-maker',
    '/image/resize-signature',
    '/image/convert',
    '/tools/compress-image-to-20kb',
    '/tools/compress-image-to-50kb',
    '/tools/compress-image-to-100kb',
    '/blog/income-tax-slabs-fy-2025-26',
    '/utility/love-calculator',
    '/presets/ssc-pdf-200kb',
    '/presets/upsc-pdf-300kb',
  ]);

  const allRoutes = [...staticRoutes, ...categoryRoutes, ...toolRoutes, ...presetRoutes, ...blogRoutes, ...regionalRoutes].filter((item) => {
    const slug = item.url.replace(baseUrl, '');
    return !REDIRECTED_SLUGS.has(slug) && !NOINDEX_SLUGS.has(slug);
  });

  const routeMap = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const item of allRoutes) {
    const existing = routeMap.get(item.url);
    if (!existing || (item.priority ?? 0) > (existing.priority ?? 0)) {
      routeMap.set(item.url, item);
    }
  }

  return Array.from(routeMap.values()).map((entry) => ({
    ...entry,
    url: escapeXmlUrl(entry.url),
    images: entry.images?.map((img) => escapeXmlUrl(img)),
  }));
}

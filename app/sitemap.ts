import fs from 'node:fs';
import path from 'node:path';
import { MetadataRoute } from 'next';
import { SEO_REGISTRY, NOINDEX_SLUGS } from '@/lib/seo-config';
import { CATEGORY_REGISTRY } from '@/lib/categories-data';
import { getAllPosts } from '@/lib/blog';

const FALLBACK_DATE = new Date('2026-12-08T00:00:00.000Z');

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
    // Ignore outside fs context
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
      slug.includes('compress') ||
      slug.includes('pics-to-pdf') ||
      slug.includes('pages') ||
      slug.includes('numbers') ||
      slug.includes('excel') ||
      slug.includes('edit') ||
      slug.includes('azw3')
        ? 0.95
        : 0.85,
    images: [
      `${baseUrl}/api/og?title=${encodeURIComponent(tool.title)}&category=${encodeURIComponent(tool.category.toUpperCase())}&badge=${encodeURIComponent('Browser Tool')}`,
    ],
  }));

  const staticRouteMap: Array<{ route: string; file: string; priority: number }> = [
    { route: '', file: 'app/page.tsx', priority: 1.0 },
    { route: '/about', file: 'app/about/page.tsx', priority: 0.7 },
    { route: '/blog', file: 'app/blog/page.tsx', priority: 0.85 },
    { route: '/contact', file: 'app/contact/page.tsx', priority: 0.7 },
    { route: '/data-processing', file: 'app/data-processing/page.tsx', priority: 0.7 },
    { route: '/privacy', file: 'app/privacy/page.tsx', priority: 0.7 },
    { route: '/security', file: 'app/security/page.tsx', priority: 0.7 },
    { route: '/sitemap', file: 'app/sitemap/page.tsx', priority: 0.6 },
    { route: '/terms', file: 'app/terms/page.tsx', priority: 0.7 },
    { route: '/tools/online-signature-maker', file: 'app/tools/online-signature-maker/page.tsx', priority: 0.9 },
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

  const allRoutes = [...staticRoutes, ...categoryRoutes, ...toolRoutes, ...blogRoutes].filter((item) => {
    const slug = item.url.replace(baseUrl, '');
    return !NOINDEX_SLUGS.has(slug);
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

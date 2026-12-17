import type { MetadataRoute } from 'next';
import { SEO_REGISTRY, NOINDEX_SLUGS } from '@/lib/seo-config';
import { CATEGORY_REGISTRY } from '@/lib/categories-data';
import { getAllPostSummaries } from '@/lib/blog';

const staticPaths = [
  '', '/about', '/blog', '/contact', '/data-processing', '/privacy', '/security',
  '/sitemap', '/terms', '/tools/online-signature-maker', '/tools/html-to-pdf',
];

// A fresh checkout changes mtimes for the entire site. Only supply lastModified
// for pages with a known content date, never the deployment or registry mtime.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com').replace(/\/+$/, '');
  const paths = new Set([
    ...staticPaths,
    ...Object.keys(CATEGORY_REGISTRY).map(slug => '/' + slug),
    ...Object.keys(SEO_REGISTRY),
  ]);
  const routes: MetadataRoute.Sitemap = [...paths]
    .filter(path => !NOINDEX_SLUGS.has(path || '/'))
    .map(path => ({ url: base + path }));

  for (const post of getAllPostSummaries()) {
    const path = '/blog/' + post.slug;
    if (NOINDEX_SLUGS.has(path)) continue;
    routes.push({
      url: base + path,
      lastModified: post.updated ?? post.date,
      images: post.image ? [base + post.image] : undefined,
    });
  }
  return routes;
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MARATHI_PAGES } from '@/lib/regional-pages';
import { normalizeTitle, metadataTitle } from '@/lib/seo-title';
import { RegionalToolPageTemplate } from '@/components/regional/RegionalToolPageTemplate';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(MARATHI_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = MARATHI_PAGES[slug];
  if (!page) return {};

  const siteUrl = 'https://www.filezenith.com';
  const url = `${siteUrl}${page.path}`;
  const ogImageUrl = `${siteUrl}/api/og?title=${encodeURIComponent(page.name)}&category=Marathi+Tools&badge=No+Upload`;

  return {
    title: metadataTitle(page.metaTitle),
    description: page.metaDescription,
    alternates: {
      canonical: url,
      languages: {
        'en-IN': `${siteUrl}${page.enPath}`,
        ...(page.altLocalePath ? { 'hi-IN': `${siteUrl}${page.altLocalePath}` } : {}),
        'mr-IN': url,
        'x-default': `${siteUrl}${page.enPath}`,
      },
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: normalizeTitle(page.metaTitle),
      description: page.metaDescription,
      url,
      siteName: 'FileZenith',
      locale: 'mr_IN',
      type: 'website',
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: page.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: normalizeTitle(page.metaTitle),
      description: page.metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function MarathiToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = MARATHI_PAGES[slug];
  if (!page) notFound();

  return <RegionalToolPageTemplate page={page} />;
}

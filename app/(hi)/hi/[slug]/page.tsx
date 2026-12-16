import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HINDI_PAGES } from '@/lib/regional-pages';
import { normalizeTitle, metadataTitle } from '@/lib/seo-title';
import { RegionalToolPageTemplate } from '@/components/regional/RegionalToolPageTemplate';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(HINDI_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = HINDI_PAGES[slug];
  if (!page) return {};

  const siteUrl = 'https://www.filezenith.com';
  const url = `${siteUrl}${page.path}`;
  const ogImageUrl = `${siteUrl}/api/og?title=${encodeURIComponent(page.name)}&category=Hindi+Tools&badge=No+Upload`;

  return {
    title: metadataTitle(page.metaTitle),
    description: page.metaDescription,
    alternates: {
      canonical: url,
      languages: {
        'en-IN': `${siteUrl}${page.enPath}`,
        'hi-IN': url,
        ...(page.altLocalePath ? { 'mr-IN': `${siteUrl}${page.altLocalePath}` } : {}),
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
      locale: 'hi_IN',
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

export default async function HindiToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = HINDI_PAGES[slug];
  if (!page) notFound();

  return <RegionalToolPageTemplate page={page} />;
}

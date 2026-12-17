import { FaqSection } from '@/components/FaqSection';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SEO_REGISTRY, NOINDEX_SLUGS } from '@/lib/seo-config';
import { CATEGORY_REGISTRY } from '@/lib/categories-data';
import { getAllPostSummaries } from '@/lib/blog';
import { getToolProcessingProfile } from '@/lib/tool-processing-modes';
import { ChevronRight, FolderTree } from 'lucide-react';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com';
const CANONICAL = `${SITE_URL}/sitemap`;
const OG_IMAGE = `${SITE_URL}/api/og?title=${encodeURIComponent('HTML Sitemap & Tool Directory')}&category=${encodeURIComponent('Directory')}&desc=${encodeURIComponent('Browse every PDF, Image, Apple Office, Utility, Trust Page, and Guide on FileZenith.')}&badge=${encodeURIComponent('Directory')}`;

export const metadata: Metadata = {
  title: 'HTML Sitemap & All Browser Tool Directory',
  description:
    'Complete directory of FileZenith browser-based PDF, JPG to PDF, image, Apple Pages/Numbers, utility tools, trust pages, and guides.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'HTML Sitemap & Tool Directory | FileZenith',
    description: 'Browse every canonical tool, hub, trust page, and guide on FileZenith.',
    url: CANONICAL,
    siteName: 'FileZenith',
    type: 'website',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'FileZenith Tool Directory' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HTML Sitemap & Tool Directory | FileZenith',
    description: 'Browse every canonical tool, hub, trust page, and guide on FileZenith.',
    images: [OG_IMAGE],
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'FileZenith HTML Sitemap & Tool Directory',
  url: CANONICAL,
  description: 'Crawlable directory of all FileZenith tools, category hubs, trust policies, and guides.',
};

const questions = [
  {
    question: "How do I find a tool when I only know the file extension?",
    answer: "Use the homepage search with a term such as HEIC, DOCX or WebP. If you know the output format, include it in the search, for example “HEIC to JPG”.",
    related: { href: "/", label: "Search all tools" },
  },
  {
    question: "Where can I find tools for printing or separating PDF pages?",
    answer: "The PDF directory groups page size checks, paper-size splitting and page resizing with the other document tools. Use the checker first if you do not know the sheet sizes.",
    related: { href: "/pdf-tools", label: "Open the PDF directory" },
  },
  {
    question: "Where are the step-by-step instructions for the tools?",
    answer: "Each tool page includes instructions for that task. The guides cover longer workflows, such as preparing photos for a PDF or printing a mixed-size document.",
    related: { href: "/blog", label: "Browse the guides" },
  },
];

export default function HtmlSitemapPage() {
  const hubs = Object.entries(CATEGORY_REGISTRY).map(([slug, cfg]) => ({
    href: `/${slug}`,
    label: cfg.h1 || cfg.title,
  }));

  const tools = Object.values(SEO_REGISTRY).filter((t) => !NOINDEX_SLUGS.has(t.slug));
  const pdfTools = tools.filter((t) => t.category === 'pdf');
  const imageTools = tools.filter((t) => t.category === 'image' && !t.slug.startsWith('/tools/'));
  const utilityTools = tools.filter((t) => t.category === 'utility');
  const dedicatedTools = [
    { href: '/tools/online-signature-maker', label: 'Online Signature Maker (Draw & PNG/JPG Export)' },
    { href: '/tools/html-to-pdf', label: 'HTML & URL to PDF Converter' },
  ];

  const trustPages = [
    { href: '/about', label: 'About FileZenith & Standards' },
    { href: '/contact', label: 'Contact & Support' },
    { href: '/privacy', label: 'Privacy & Ad Disclosure' },
    { href: '/security', label: 'Security Architecture' },
    { href: '/data-processing', label: 'Data Processing Transparency' },
    { href: '/terms', label: 'Terms of Service' },
  ];

  const posts = getAllPostSummaries();

  const renderGroup = (title: string, items: Array<{ href: string; label: string }>) => (
    <section className="p-5 sm:p-6 rounded-[14px] bg-white border border-[#e6e3dd] space-y-3">
      <h2 className="fz-display text-base sm:text-lg text-[#242322] border-b border-[#e6e3dd] pb-2">
        {title} <span className="text-xs font-medium text-[#5c5955]">({items.length})</span>
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs sm:text-sm">
        {items.map((item) => {
          const profile = getToolProcessingProfile(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                prefetch={false}
                className="text-[#242322] hover:underline font-medium flex items-center justify-between gap-2 py-1"
              >
                <span className="truncate">{item.label}</span>
                {item.href.startsWith('/pdf') || item.href.startsWith('/image') || item.href.startsWith('/tools') || item.href.startsWith('/utility') ? (
                  <span className="text-[10px] font-mono font-semibold text-[#474542] bg-[#f5f4f1] border border-[#e6e3dd] px-1.5 py-0.5 rounded-[6px] shrink-0">
                    {profile.mode === 'local' ? 'Local' : profile.mode === 'local-with-cdn-assets' ? 'Local+CDN' : 'Network'}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6 text-[#474542]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#5c5955]">
        <Link href="/" className="hover:text-[#242322] transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#5c5955]" aria-hidden="true" />
        <span className="text-[#242322] font-semibold">HTML Sitemap</span>
      </nav>

      <header className="p-6 sm:p-8 rounded-[16px] bg-white border border-[#e6e3dd] space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#f5f4f1] text-[#242322] text-xs font-semibold border border-[#e6e3dd]">
          <FolderTree className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
          <span>Complete Site Directory</span>
        </div>
        <span className="fz-eyebrow block">Crawlable Index</span>
        <h1 className="fz-display text-2xl sm:text-4xl text-[#242322]">
          FileZenith HTML Sitemap &amp; Tool Directory
        </h1>
        <p className="text-sm text-[#474542] leading-relaxed">
          Browse every canonical PDF, JPG-to-PDF, image, Apple iWork, and utility tool, guide, and transparency policy page on FileZenith, or view our{' '}
          <a href="/sitemap.xml" className="text-[#242322] font-semibold underline underline-offset-4">XML Sitemap</a>.
        </p>
      </header>

      {renderGroup('Category Hubs', hubs)}
      {renderGroup('Document & Signature Studio Tools', dedicatedTools)}
      {renderGroup('PDF Tools', pdfTools.map((t) => ({ href: t.slug, label: t.title })))}
      {renderGroup('Image & JPG to PDF Tools', imageTools.map((t) => ({ href: t.slug, label: t.title })))}
      {renderGroup('Office, Apple iWork & Utility Tools', utilityTools.map((t) => ({ href: t.slug, label: t.title })))}
      {renderGroup('Trust, Privacy & Info Pages', trustPages)}
      {renderGroup('Practical Guides & Documentation', posts.map((p) => ({ href: `/blog/${p.slug}`, label: p.title })))}
      <FaqSection items={questions} />
    </main>
  );
}

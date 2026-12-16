import type { Metadata } from 'next';
import Link from 'next/link';
import { SEO_REGISTRY, NOINDEX_SLUGS } from '@/lib/seo-config';
import { CATEGORY_REGISTRY } from '@/lib/categories-data';
import { PRESET_REGISTRY } from '@/lib/presets-data';
import { getAllPostSummaries } from '@/lib/blog';
import { getToolProcessingProfile } from '@/lib/tool-processing-modes';
import { HINDI_PAGES, MARATHI_PAGES } from '@/lib/regional-pages';
import { ChevronRight, FolderTree } from 'lucide-react';

const CONSOLIDATED_PRESET_SLUGS = new Set([
  'aadhaar-card-print',
  'pan-card-photo-resizer',
  'online-signature-maker',
  'railway-rrb-photo-resizer',
  'ibps-photo-resizer',
  'sbi-po-photo-resizer',
  'ssc-cgl-photo-signature-resizer',
  'upsc-otr-photo-resizer',
  'jee-photo-resizer',
  'cuet-photo-resizer',
]);

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com';
const CANONICAL = `${SITE_URL}/sitemap`;
const OG_IMAGE = `${SITE_URL}/api/og?title=${encodeURIComponent('HTML Sitemap & Tool Directory')}&category=${encodeURIComponent('Directory')}&desc=${encodeURIComponent('Browse every PDF, Image, Government Exam, Utility, Trust Page, and Guide on FileZenith.')}&badge=${encodeURIComponent('Full Directory')}`;

export const metadata: Metadata = {
  title: 'HTML Sitemap & All Browser Tool Directory',
  description:
    'Complete directory of FileZenith browser-based PDF, image, exam photo, utility tools, category hubs, trust policies, and guides.',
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

const REDIRECTED_TOOL_SLUGS = new Set([
  '/image/to-pdf',
  '/image/png-to-pdf',
  '/tools/railway-rrb-photo-resizer',
  '/tools/ibps-photo-resizer',
  '/tools/sbi-po-photo-resizer',
  '/tools/ssc-cgl-photo-signature-resizer',
  '/tools/upsc-otr-photo-resizer',
  '/tools/jee-photo-resizer',
  '/tools/cuet-photo-resizer',
]);

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'FileZenith HTML Sitemap & Tool Directory',
  url: CANONICAL,
  description: 'Crawlable directory of all FileZenith tools, category hubs, trust policies, and guides.',
};

export default function HtmlSitemapPage() {
  const hubs = Object.entries(CATEGORY_REGISTRY).map(([slug, cfg]) => ({
    href: `/${slug}`,
    label: cfg.h1 || cfg.title,
  }));

  const tools = Object.values(SEO_REGISTRY).filter(
    (t) => !REDIRECTED_TOOL_SLUGS.has(t.slug) && !NOINDEX_SLUGS.has(t.slug)
  );
  const pdfTools = tools.filter((t) => t.category === 'pdf');
  const imageTools = tools.filter((t) => t.category === 'image' && !t.slug.startsWith('/tools/'));
  const utilityTools = tools.filter((t) => t.category === 'utility');
  const socialTools = tools.filter((t) => t.category === 'social');
  const examTools = Object.keys(PRESET_REGISTRY)
    .filter((k) => !CONSOLIDATED_PRESET_SLUGS.has(k))
    .map((k) => ({
      href: `/tools/${k}`,
      label: PRESET_REGISTRY[k].title.split('|')[0].trim(),
    }));
  const dedicatedTools = [
    { href: '/tools/pan-card-photo-resizer', label: 'PAN Card Photo & Signature Resizer (213×213 px)' },
    { href: '/tools/aadhaar-card-print', label: 'Aadhaar Card Print Layout Maker (A4 & PVC)' },
    { href: '/tools/online-signature-maker', label: 'Online Signature Maker (Draw & Type)' },
    { href: '/tools/html-to-pdf', label: 'HTML & URL to PDF Converter' },
    { href: '/studio', label: 'All-in-One Studio Workspace' },
  ];

  const trustPages = [
    { href: '/about', label: 'About FileZenith & Team' },
    { href: '/contact', label: 'Contact & Support' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/security', label: 'Security Architecture' },
    { href: '/data-processing', label: 'Data Processing Transparency' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/editorial-policy', label: 'Editorial Policy' },
    { href: '/affiliate-disclosure', label: 'Affiliate Disclosure' },
    { href: '/download-app', label: 'Install Web App (PWA)' },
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
                {item.href.startsWith('/pdf') || item.href.startsWith('/image') || item.href.startsWith('/tools') || item.href.startsWith('/social') ? (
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
          Browse every canonical tool, category hub, exam preset, guide, and transparency policy page on FileZenith, or inspect our machine-readable{' '}
          <a href="/sitemap.xml" className="text-[#242322] font-semibold underline underline-offset-4">XML Sitemap</a>.
        </p>
      </header>

      {renderGroup('Category Hubs', hubs)}
      {renderGroup('Dedicated Document, Exam & Studio Tools', dedicatedTools)}
      {renderGroup('Exam & Portal Photo Resizers', examTools)}
      {renderGroup('PDF Tools', pdfTools.map((t) => ({ href: t.slug, label: t.title })))}
      {renderGroup('Image Tools', imageTools.map((t) => ({ href: t.slug, label: t.title })))}
      {renderGroup('Utility Tools & Calculators', utilityTools.map((t) => ({ href: t.slug, label: t.title })))}
      {renderGroup('Social & Creator Tools', socialTools.map((t) => ({ href: t.slug, label: t.title })))}
      {renderGroup('Regional Tools: हिंदी (Hindi) & मराठी (Marathi)', [
        { href: '/hi', label: 'हिंदी सरकारी व PDF टूल्स हब (Hindi Hub)' },
        ...Object.values(HINDI_PAGES).map((p) => ({ href: p.path, label: p.name })),
        { href: '/mr', label: 'मराठी MPSC, ७/१२ व शासकीय फॉर्म हब (Marathi Hub)' },
        ...Object.values(MARATHI_PAGES).map((p) => ({ href: p.path, label: p.name })),
      ])}
      {renderGroup('Trust, Privacy & Info Pages', trustPages)}
      {renderGroup('Step-by-Step Guides & Exam Tutorials', posts.map((p) => ({ href: `/blog/${p.slug}`, label: p.title })))}
    </main>
  );
}

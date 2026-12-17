'use client';

import { ReactNode, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { LazyAdSlot } from './LazyAdSlot';
import { SEOContent } from './SEOContent';

const RelatedToolsSection = dynamic(
  () => import('./RelatedToolsSection').then((mod) => mod.RelatedToolsSection),
  { ssr: true }
);
import { trackVisitorHeartbeat } from '@/lib/usage-store';
import { NOINDEX_SLUGS } from '@/lib/noindex-slugs';
import { getToolProcessingProfile } from '@/lib/tool-processing-modes';
import {
  ShieldCheck,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  ChevronRight,
  Cpu,
  Layers,
} from 'lucide-react';

export interface ToolLayoutProps {
  slug: string;
  title?: string;
  subtitle?: string;
  badgeText?: string;
  noCardWrapper?: boolean;
  hideTitle?: boolean;
  hideSidebar?: boolean;
  children: ReactNode;
}

function getSidebarTools(slug: string, currentPath: string = '') {
  const normSlug = slug ? slug.trim().replace(/^\/+|\/+$/g, '').toLowerCase() : '';
  const normPath = currentPath ? currentPath.trim().replace(/^\/+|\/+$/g, '').toLowerCase() : '';
  const norm = normSlug || normPath;

  let pool: Array<{ name: string; href: string; desc: string; badge?: string }> = [];

  if (norm.startsWith('image') || norm.includes('photo') || norm.includes('signature')) {
    pool = [
      { name: 'JPG to PDF Converter', href: '/image/pics-to-pdf', desc: 'Convert JPG to PDF free online in custom page order', badge: 'Popular' },
      { name: 'Compress Image to 50KB', href: '/image/compress-to-50kb', desc: 'Target KB limit for profile & form photos', badge: '50KB' },
      { name: 'Compress Image to 20KB', href: '/image/compress-to-20kb', desc: 'Strict limit for signatures & thumbnails', badge: '20KB' },
      { name: 'Online Signature Maker', href: '/tools/online-signature-maker', desc: 'Draw clean transparent PNG, SVG & white JPG', badge: 'Sign' },
      { name: 'WebP to JPG Converter', href: '/image/webp-to-jpg', desc: 'Convert WebP photos with white fill', badge: 'JPG' },
      { name: 'PNG to JPG Converter', href: '/image/png-to-jpg', desc: 'Convert transparent PNGs to JPG', badge: 'JPG' },
      { name: 'Passport Photo Maker', href: '/image/passport-maker', desc: 'US, UK, Schengen & international print sheets', badge: 'Print' },
      { name: 'Background Remover', href: '/image/remove-background', desc: 'Cut out subject backgrounds in browser', badge: 'Local' },
      { name: 'HEIC to JPG Converter', href: '/image/convert-heic', desc: 'Convert iPhone HEIC photos to JPG', badge: 'iOS' },
      { name: 'Resize Image Pixels', href: '/image/resize', desc: 'Set exact width, height & aspect ratio', badge: 'Pixels' },
      { name: 'Crop Image', href: '/image/crop', desc: 'Crop 1:1, 3.5:4.5, rotate & flip', badge: 'Crop' },
    ];
  } else if (norm.startsWith('pdf') || norm.includes('pdf')) {
    pool = [
      { name: 'Compress PDF', href: '/pdf/compress', desc: 'Shrink PDF to 100KB, 300KB, 500KB or 1MB', badge: 'Popular' },
      { name: 'Compress PDF to 200KB', href: '/pdf/compress-to-200kb', desc: 'Target size for portal & email uploads', badge: '200KB' },
      { name: 'Compress PDF to 100KB', href: '/pdf/compress-to-100kb', desc: 'Tighter target for strict upload gates', badge: '100KB' },
      { name: 'JPG to PDF Converter', href: '/image/pics-to-pdf', desc: 'Turn JPG, PNG, WebP & HEIC into A4 PDF', badge: 'JPG→PDF' },
      { name: 'Merge PDFs', href: '/pdf/merge', desc: 'Combine multiple PDFs in chosen order', badge: 'Merge' },
      { name: 'Combine Transcripts', href: '/pdf/combine-marksheets', desc: 'Reorder & align multi-page academic PDFs', badge: 'Docs' },
      { name: 'Edit PDF', href: '/pdf/edit', desc: 'Sign, type text, whiteout & annotate', badge: 'Edit' },
      { name: 'Split PDF Pages', href: '/pdf/split', desc: 'Extract specific pages or split ranges', badge: 'Split' },
      { name: 'PDF to Word (DOCX)', href: '/pdf/pdf-to-word', desc: 'Export PDF text & flow into DOCX', badge: 'DOCX' },
      { name: 'Word to PDF', href: '/pdf/word-to-pdf', desc: 'Convert DOCX documents to clean PDF', badge: 'PDF' },
      { name: 'PDF to Excel (XLSX)', href: '/pdf/pdf-to-excel', desc: 'Extract tables from PDF statements', badge: 'XLSX' },
      { name: 'PDF OCR', href: '/pdf/ocr', desc: 'Read text from scanned pages via OCR', badge: 'OCR' },
      { name: 'Protect PDF', href: '/pdf/protect', desc: 'Encrypt PDF with an open password', badge: 'Lock' },
      { name: 'Remove PDF Password', href: '/pdf/remove-password', desc: 'Unlock PDFs you already have the password for', badge: 'Unlock' },
    ];
  } else {
    pool = [
      { name: 'Word to Pages (.docx to RTF)', href: '/utility/word-to-pages', desc: 'Convert Word documents for Apple Pages', badge: 'Mac' },
      { name: 'Pages to Word', href: '/utility/pages-to-word', desc: 'Convert Apple .pages files to DOCX', badge: 'Mac' },
      { name: 'Numbers to Excel', href: '/utility/numbers-to-excel', desc: 'Convert Apple .numbers sheets to XLSX', badge: 'Mac' },
      { name: 'Remove EXIF & Metadata', href: '/utility/metadata-remover', desc: 'Strip GPS coordinates & camera tags', badge: 'EXIF' },
      { name: 'Invoice Generator', href: '/utility/invoice-generator', desc: 'Vector tax invoices & rent receipts in PDF', badge: 'PDF' },
      { name: 'Exact Age Calculator', href: '/utility/age-calculator', desc: 'Calculate exact age & date spans in Y/M/D', badge: 'Dates' },
      { name: 'Compress PDF to 200KB', href: '/pdf/compress-to-200kb', desc: 'Target size for portal uploads', badge: '200KB' },
      { name: 'JPG to PDF Converter', href: '/image/pics-to-pdf', desc: 'Convert JPG scans into a multi-page PDF', badge: 'PDF' },
    ];
  }

  // Filter out the current tool page so the current tool is NEVER shown in its own sidebar
  return pool
    .filter((tool) => {
      const toolNorm = tool.href.trim().replace(/^\/+|\/+$/g, '').toLowerCase();
      if (normSlug && (toolNorm === normSlug || toolNorm.endsWith(normSlug) || normSlug.endsWith(toolNorm))) {
        return false;
      }
      if (normPath && (toolNorm === normPath || toolNorm.endsWith(normPath) || normPath.endsWith(toolNorm))) {
        return false;
      }
      return true;
    })
    .slice(0, 5);
}

export function ToolLayout({
  slug,
  title,
  subtitle,
  noCardWrapper = false,
  hideTitle = false,
  hideSidebar = false,
  children,
}: ToolLayoutProps) {
  const pathname = usePathname();
  const isNoindexTool = NOINDEX_SLUGS.has(slug) || (pathname ? NOINDEX_SLUGS.has(pathname) : false);

  useEffect(() => {
    trackVisitorHeartbeat(slug);
    const interval = setInterval(() => {
      trackVisitorHeartbeat(slug);
    }, 12000);

    return () => clearInterval(interval);
  }, [slug]);

  const sidebarTools = getSidebarTools(slug, pathname);

  const normSlug = slug ? slug.trim().toLowerCase() : '';
  const profile = getToolProcessingProfile(normSlug);
  const hubLink = normSlug.startsWith('/image')
    ? { href: '/image-tools', label: 'JPG & Image Tools' }
    : normSlug.startsWith('/utility') || normSlug.startsWith('/tools')
    ? { href: '/utility-tools', label: 'Office & Utility Tools' }
    : { href: '/pdf-tools', label: 'PDF Tools' };

  const isFileTool =
    normSlug.startsWith('/pdf') ||
    normSlug.startsWith('/image') ||
    normSlug.startsWith('/tools') ||
    [
      '/utility/word-to-pages',
      '/utility/numbers-to-excel',
      '/utility/pages-to-word',
      '/utility/metadata-remover',
    ].includes(normSlug);

  const isCalculator = normSlug.includes('calculator');

  const privacyCard =
    profile.mode === 'local' && !isFileTool && isCalculator
      ? {
          title: 'Local Browser Calculations',
          subtitle: 'Compute on your device',
          desc: 'Date calculations execute locally inside your browser without storing personal dates on FileZenith servers.',
          badges: ['Local Compute', 'No Login'],
        }
      : {
          title: profile.cardTitle,
          subtitle: profile.cardSubtitle,
          desc: profile.cardDescription,
          badges: profile.cardBadges,
        };

  const sidebarGuides = normSlug.startsWith('/pdf')
    ? [
        { title: 'JPG to PDF Online Free: Clean A4 Photo Guide', href: '/blog/jpg-to-pdf-guide' },
        { title: 'Word to Apple Pages: Clean .docx to RTF Workflow', href: '/blog/word-to-apple-pages-guide' },
        { title: 'Passport Photo Maker & 4x6 Print Grid Specs', href: '/blog/passport-size-photo-maker-guide' },
      ]
    : normSlug.startsWith('/image') || normSlug.startsWith('/tools')
    ? [
        { title: 'JPG to PDF Online Free: Multi-Photo Merger Guide', href: '/blog/jpg-to-pdf-guide' },
        { title: 'Passport Photo Maker Size & 4x6 Grid Guide', href: '/blog/passport-size-photo-maker-guide' },
        { title: 'Word to Apple Pages: Clean RTF Workflow', href: '/blog/word-to-apple-pages-guide' },
      ]
    : [
        { title: 'Word to Apple Pages: Clean .docx Workflow Guide', href: '/blog/word-to-apple-pages-guide' },
        { title: 'JPG to PDF Online Free: Clean A4 Scan Guide', href: '/blog/jpg-to-pdf-guide' },
        { title: 'Passport Photo Maker Size & Print Sheet Guide', href: '/blog/passport-size-photo-maker-guide' },
      ];

  return (
    <main className="min-h-screen w-full bg-[#faf9f7] pt-5 sm:pt-8 pb-32 sm:pb-20 px-3 sm:px-6 lg:px-8 text-[#242322]">
      <div className="max-w-7xl mx-auto space-y-5 sm:space-y-6">
        {/* Header Leaderboard Ad Slot (CLS = 0) - suppressed on noindex tools */}
        {!isNoindexTool && <LazyAdSlot slotType="header-leaderboard" />}

        {/* Main Grid: Workspace & Sticky Sidebar */}
        <div className={`grid grid-cols-1 ${hideSidebar ? 'w-full' : 'lg:grid-cols-12'} gap-6 items-start`}>
          {/* Main Content Workspace */}
          <div className={`${hideSidebar ? 'w-full' : 'lg:col-span-8'} space-y-5 sm:space-y-6 min-w-0`}>
            {/* Visible Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6b7280]">
              <Link prefetch={false} href="/" className="hover:text-[#242322] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#6b7280]" aria-hidden="true" />
              <Link prefetch={false} href={hubLink.href} className="hover:text-[#242322] transition-colors">
                {hubLink.label}
              </Link>
              {title && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-[#6b7280]" aria-hidden="true" />
                  <span className="text-[#242322] font-semibold truncate max-w-[260px] sm:max-w-md">{title}</span>
                </>
              )}
            </nav>

            {/* Tool Header Title & Subtitle Container */}
            {title && !hideTitle && (
              <div className="space-y-2">
                <h1 className="fz-display text-2xl sm:text-4xl lg:text-5xl text-[#242322] leading-[1.1]">
                  {title}
                </h1>

                {subtitle && (
                  <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                    {subtitle}
                  </p>
                )}
              </div>
            )}

            {/* Honest Processing Mode & Trust Reassurance Near Tool Controls */}
            <div className="px-4 py-3 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd] text-xs text-[#474542] space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <ShieldCheck className="w-4 h-4 text-[#10b981] shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-[#242322]">{profile.shortNotice}</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-medium text-[#242322] shrink-0">
                  <Link prefetch={false} href="/privacy" className="hover:underline">Privacy</Link>
                  <Link prefetch={false} href="/security" className="hover:underline">Security</Link>
                  <Link prefetch={false} href="/data-processing" className="hover:underline">Data Processing</Link>
                </div>
              </div>
              {(normSlug.startsWith('/pdf/compress-to-') ||
                normSlug.startsWith('/image/compress-to-') ||
                normSlug === '/image/passport-maker' ||
                normSlug === '/image/visa-photo-maker' ||
                normSlug.startsWith('/tools/')) && (
                <p className="text-xs font-medium text-[#242322] bg-white border border-[#e6e3dd] rounded-[8px] px-3 py-2">
                  File requirements can change. Confirm the latest dimensions, format and size limits on the official application portal before uploading.
                </p>
              )}
            </div>

            {/* Function-Centric Interactive Workspace Area */}
            {noCardWrapper ? (
              children
            ) : (
              <div className="bg-white p-4 sm:p-8 rounded-[14px] border border-[#e6e3dd] shadow-[0_1px_2px_rgba(36,35,34,0.04)]">
                {children}
              </div>
            )}

            {/* Post-Download In-Feed Ad Slot */}
            {!isNoindexTool && (
              <div className="pt-12 border-t border-[#e6e3dd]">
                <LazyAdSlot slotType="post-download" />
              </div>
            )}

            {/* When hideSidebar is true, render the sidebar guides, privacy & PWA cards below */}
            {hideSidebar && (
              <div className="pt-6 border-t border-[#e6e3dd] space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider text-[#242322] flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#242322]" aria-hidden="true" />
                    Helpful Guides, Privacy &amp; Quick Links
                  </h2>
                  <span className="text-xs text-[#5c5955] font-medium">Related Resources</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
                  {/* 1. Privacy Card */}
                  <div className="bg-[#f5f4f1] p-6 rounded-[14px] border border-[#e6e3dd] space-y-3 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-[8px] bg-white text-[#242322] border border-[#e6e3dd]">
                          <ShieldCheck className="w-4 h-4 text-[#15803d]" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#242322]">
                            {privacyCard.title}
                          </h3>
                          <p className="text-[11px] text-[#5c5955] font-medium">{privacyCard.subtitle}</p>
                        </div>
                      </div>
                      <p className="text-xs text-[#474542] leading-relaxed">
                        {privacyCard.desc}
                      </p>
                    </div>
                    <div className="pt-2 flex flex-wrap gap-1.5 text-[11px] font-medium text-[#242322]">
                      {privacyCard.badges.map((b, bIdx) => (
                        <span key={bIdx} className="px-2.5 py-0.5 rounded-full bg-white border border-[#e6e3dd]">
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 2. Helpful Step-by-Step Guides Card */}
                  <div className="bg-white p-6 rounded-[14px] border border-[#e6e3dd] space-y-3 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-[#e6e3dd] pb-2.5">
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-[#242322]" aria-hidden="true" />
                          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#242322]">
                            Helpful Guides
                          </h3>
                        </div>
                        <Link prefetch={false} href="/blog" className="text-xs font-semibold text-[#242322] hover:underline">
                          View All →
                        </Link>
                      </div>
                      <ul className="space-y-2 text-xs">
                        {sidebarGuides.map((guide, gIdx) => (
                          <li key={gIdx}>
                            <Link prefetch={false} href={guide.href}
                              className="p-2.5 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group"
                            >
                              <span className="font-medium text-[#242322] truncate mr-2">{guide.title}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] shrink-0" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* 3. Data Handling & Architecture Card */}
                  <div className="bg-[#f5f4f1] text-[#242322] p-6 rounded-[14px] space-y-3 border border-[#e6e3dd] flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-[8px] bg-white border border-[#e6e3dd] text-[#242322]">
                            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#242322]">
                            Security &amp; Local Policy
                          </h3>
                        </div>
                        <span className="text-[11px] bg-white text-[#242322] px-2.5 py-0.5 rounded-full font-medium border border-[#e6e3dd]">
                          Browser Policy
                        </span>
                      </div>
                      <p className="text-xs text-[#474542] leading-relaxed">
                        Review browser-memory file scope, external CDN model weights, and telemetry rules.
                      </p>
                    </div>
                    <Link prefetch={false} href="/data-processing" className="fz-btn-primary !w-full">
                      <span>Read Data Processing</span>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Explore Related FileZenith Tools */}
            <RelatedToolsSection currentSlug={slug} />

            {/* Programmatic SEO Content & FAQs */}
            <SEOContent slug={slug} />
          </div>

          {/* Sticky Sidebar (Ad Placement Unit + Trust & Quick Navigation) */}
          {!hideSidebar && (
            <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
            {/* 1. Client-Side Privacy Guarantee Card */}
            <div className="bg-[#f5f4f1] p-5 rounded-[14px] border border-[#e6e3dd] space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-[8px] bg-white text-[#15803d] border border-[#e6e3dd]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#242322]">
                    {privacyCard.title}
                  </h2>
                  <p className="text-[11px] text-[#4b5563] font-medium">{privacyCard.subtitle}</p>
                </div>
              </div>
              <p className="text-xs text-[#374151] leading-relaxed">
                {privacyCard.desc}
              </p>
              <div className="pt-1 flex flex-wrap gap-1.5 text-[11px] font-medium text-[#242322]">
                {privacyCard.badges.map((b, bIdx) => (
                  <span key={bIdx} className="px-2.5 py-0.5 rounded-full bg-white border border-[#e6e3dd]">
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* 2. Helpful Step-by-Step Guides Card */}
            <div className="bg-white p-5 rounded-[14px] border border-[#e6e3dd] space-y-3">
              <div className="flex items-center justify-between border-b border-[#e6e3dd] pb-2.5">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#242322]" aria-hidden="true" />
                  <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#242322]">
                    Helpful Guides
                  </h2>
                </div>
                <Link prefetch={false} href="/blog" className="text-xs font-semibold text-[#242322] hover:underline">
                  View All →
                </Link>
              </div>
              <ul className="space-y-2 text-xs">
                {sidebarGuides.map((guide, gIdx) => (
                  <li key={gIdx}>
                    <Link prefetch={false} href={guide.href}
                      className="p-2.5 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group"
                    >
                      <span className="font-medium text-[#242322]">{guide.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Popular Studio Tools Card (Context-Aware) */}
            <div className="bg-white p-5 rounded-[14px] border border-[#e6e3dd] space-y-3">
              <div className="flex items-center justify-between border-b border-[#e6e3dd] pb-2.5">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#242322]" aria-hidden="true" />
                  <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#242322]">
                    Popular Workflow Tools
                  </h2>
                </div>
                <Link prefetch={false} href={hubLink.href} className="text-xs font-semibold text-[#242322] hover:underline">
                  Explore Hub →
                </Link>
              </div>
              <ul className="space-y-2 text-xs">
                {sidebarTools.map((tool) => (
                  <li key={tool.href}>
                    <Link prefetch={false} href={tool.href}
                      className="p-2.5 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group"
                    >
                      <div className="min-w-0 pr-2">
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-[#242322] truncate">{tool.name}</span>
                          {tool.badge && (
                            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white text-[#242322] border border-[#e6e3dd] shrink-0">
                              {tool.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#5c5955] truncate mt-0.5">{tool.desc}</p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. How Processing Works Card */}
            <div className="bg-[#f5f4f1] p-5 rounded-[14px] border border-[#e6e3dd] space-y-3.5">
              <div className="flex items-center gap-2 border-b border-[#e6e3dd] pb-2.5">
                <Cpu className="w-4 h-4 text-[#242322]" aria-hidden="true" />
                <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#242322]">
                  How Processing Works
                </h2>
              </div>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#242322] text-white font-semibold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <p className="font-semibold text-[#242322] text-xs">Browser Memory Input</p>
                    <p className="text-[11px] text-[#474542] leading-relaxed">
                      Files load into your browser memory locally where supported without uploading documents to FileZenith storage servers.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#242322] text-white font-semibold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <p className="font-semibold text-[#242322] text-xs">Client-Side Conversion</p>
                    <p className="text-[11px] text-[#474542] leading-relaxed">
                      PDF, image, and utility routines run using JavaScript, Canvas, or WASM engines in your tab.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#242322] text-white font-semibold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <p className="font-semibold text-[#242322] text-xs">Direct Download</p>
                    <p className="text-[11px] text-[#474542] leading-relaxed">
                      Export files straight to your device; active memory clears when you reset or close the tab.
                    </p>
                  </div>
                </div>
              </div>
              <div className="pt-2 border-t border-[#e6e3dd] flex items-center justify-between text-xs font-medium text-[#242322]">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#15803d]" aria-hidden="true" /> No File Storage
                </span>
                <Link prefetch={false} href="/data-processing" className="font-semibold hover:underline">
                  Full Disclosure →
                </Link>
              </div>
            </div>

            {/* 5. Privacy & Execution Docs Card */}
            <div className="bg-white text-[#242322] p-5 rounded-[14px] space-y-3 border border-[#e6e3dd]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#242322]">
                    Local Execution Docs
                  </h2>
                </div>
                <span className="text-[11px] bg-[#f5f4f1] text-[#242322] px-2 py-0.5 rounded-full font-medium border border-[#e6e3dd]">
                  v2.0 Spec
                </span>
              </div>
              <p className="text-xs text-[#474542] leading-relaxed">
                Read our transparent tool-by-tool breakdown of browser RAM execution vs optional network fetches.
              </p>
              <div className="flex gap-2">
                <Link prefetch={false} href="/data-processing" className="fz-btn-secondary !flex-1 !text-xs !py-2">
                  <span>Data Processing</span>
                </Link>
                <Link prefetch={false} href="/security" className="fz-btn-secondary !flex-1 !text-xs !py-2">
                  <span>Security</span>
                </Link>
              </div>
            </div>

            {/* 6. Sticky Sidebar Ad Unit */}
            {!isNoindexTool && <LazyAdSlot slotType="sticky-sidebar" />}
          </div>
          )}
        </div>
      </div>
    </main>
  );
}



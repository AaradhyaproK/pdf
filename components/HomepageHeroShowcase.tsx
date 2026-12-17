'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Minimize2,
  BookOpen,
  ShieldCheck,
  Image as ImageIcon,
  Layers,
  ArrowRight,
} from 'lucide-react';

interface ShowcasePreset {
  label: string;
  spec: string;
  href: string;
  status: string;
}

interface ShowcaseTab {
  id: string;
  eyebrow: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  frameBg: string;
  iconBgClass: string;
  presets: ShowcasePreset[];
}

const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: 'jpgpdf',
    eyebrow: 'JPG & SCAN TO PDF',
    title: 'JPG to PDF Online Free',
    shortDesc: 'Combine JPG, PNG, WebP, and HEIC scans into sorted A4 PDFs locally.',
    longDesc:
      'Convert single photos or multi-page smartphone scans into clean A4 PDF documents with B&W shadow cleanup, margins, and Compact (<1MB / <500KB) quality presets in browser RAM.',
    ctaLabel: 'Open JPG to PDF',
    ctaHref: '/image/pics-to-pdf',
    secondaryLabel: 'All Image Tools',
    secondaryHref: '/image-tools',
    frameBg: 'bg-[#c93b35]',
    iconBgClass: 'text-[#c93b35]',
    presets: [
      { label: 'JPG to PDF Free Online', spec: 'A4 / Letter PDF', href: '/image/pics-to-pdf', status: 'Local RAM' },
      { label: 'HEIC to JPG Converter', spec: 'iPhone Photos', href: '/image/convert-heic', status: 'Local RAM' },
      { label: 'WebP to JPG Converter', spec: 'White Alpha Fill', href: '/image/webp-to-jpg', status: 'Local RAM' },
      { label: 'PNG to JPG Converter', spec: 'Clean Baseline JPG', href: '/image/png-to-jpg', status: 'Local RAM' },
    ],
  },
  {
    id: 'apple',
    eyebrow: 'CROSS-PLATFORM OFFICE',
    title: 'Word ↔ Apple Pages & Excel',
    shortDesc: 'Convert DOCX to Pages RTF, open Mac .pages as Word, and .numbers to XLSX.',
    longDesc:
      'Move cleanly between Windows Microsoft Office and macOS/iPadOS Apple iWork without installing Office suites or logging into iCloud.',
    ctaLabel: 'Open Word to Pages',
    ctaHref: '/utility/word-to-pages',
    secondaryLabel: 'All Office Utilities',
    secondaryHref: '/utility-tools',
    frameBg: 'bg-[#242322]',
    iconBgClass: 'text-[#242322]',
    presets: [
      { label: 'Word to Pages (.docx to RTF)', spec: 'Editable in Pages', href: '/utility/word-to-pages', status: 'Local RAM' },
      { label: 'Apple Pages to Word', spec: '.pages → .docx', href: '/utility/pages-to-word', status: 'Local RAM' },
      { label: 'Apple Numbers to Excel', spec: '.numbers → .xlsx', href: '/utility/numbers-to-excel', status: 'Local RAM' },
      { label: 'PDF Tables to Excel', spec: 'Native .xlsx Sheet', href: '/pdf/pdf-to-excel', status: 'Local RAM' },
    ],
  },
  {
    id: 'compress',
    eyebrow: 'PDF & IMAGE SIZE TARGETS',
    title: 'Exact-KB Compression',
    shortDesc: 'Compress PDFs and images strictly under 20KB, 50KB, 100KB, or 200KB.',
    longDesc:
      'Hit strict attachment caps cleanly with live byte readouts, raster DPI sliders, and desktop-or-mobile Canvas resampling without remote file uploads.',
    ctaLabel: 'Compress PDF to 200KB',
    ctaHref: '/pdf/compress-to-200kb',
    secondaryLabel: 'Custom PDF Compressor',
    secondaryHref: '/pdf/compress',
    frameBg: 'bg-[#047857]',
    iconBgClass: 'text-[#059669]',
    presets: [
      { label: 'Compress PDF to 100KB', spec: '< 100 KB PDF', href: '/pdf/compress-to-100kb', status: 'Local RAM' },
      { label: 'Compress PDF to 200KB', spec: '< 200 KB PDF', href: '/pdf/compress-to-200kb', status: 'Local RAM' },
      { label: 'Compress Image to 50KB', spec: '20–50 KB JPG', href: '/image/compress-to-50kb', status: 'Canvas API' },
      { label: 'Compress Image to 20KB', spec: '10–20 KB JPG', href: '/image/compress-to-20kb', status: 'Canvas API' },
    ],
  },
  {
    id: 'security',
    eyebrow: 'PDF EDITING & PRIVACY',
    title: 'Merge, Sign, Split & Unlock',
    shortDesc: 'Combine PDFs, extract ranges, add open passwords, or scrub metadata.',
    longDesc:
      'Handle contracts, bank statements, and multi-page dossiers privately in browser RAM. Unlock user-owned PDFs with your known password or strip EXIF location tags before sharing.',
    ctaLabel: 'Merge Multiple PDFs',
    ctaHref: '/pdf/merge',
    secondaryLabel: 'All PDF Tools',
    secondaryHref: '/pdf-tools',
    frameBg: 'bg-[#1d4ed8]',
    iconBgClass: 'text-[#2563eb]',
    presets: [
      { label: 'Merge Multiple PDFs', spec: 'Custom page order', href: '/pdf/merge', status: 'Local RAM' },
      { label: 'Split & Extract Pages', spec: 'Exact ranges / ZIP', href: '/pdf/split', status: 'Local RAM' },
      { label: 'Edit & Sign PDF', spec: 'Text & Drawings', href: '/pdf/edit', status: 'Local RAM' },
      { label: 'Remove PDF Password', spec: 'User-owned PDFs', href: '/pdf/remove-password', status: 'Zero Upload' },
    ],
  },
  {
    id: 'studio',
    eyebrow: 'PASSPORT, SIGNATURES & E-BOOKS',
    title: 'Crop, Signatures, OCR & AZW3',
    shortDesc: 'Cut out backgrounds locally, draw transparent signatures, or convert Kindle books.',
    longDesc:
      'Everyday specialized tools in one clean interface: draw crisp transparent PNG signatures, build printable 4x6 US/Schengen passport sheets, or export reflowable Kindle AZW3 files.',
    ctaLabel: 'Open Signature Maker',
    ctaHref: '/tools/online-signature-maker',
    secondaryLabel: 'Data Processing Policy',
    secondaryHref: '/data-processing',
    frameBg: 'bg-[#6d28d9]',
    iconBgClass: 'text-[#7e22ce]',
    presets: [
      { label: 'Online Signature Maker', spec: 'Transparent PNG/SVG', href: '/tools/online-signature-maker', status: 'Local RAM' },
      { label: 'Passport Photo Maker', spec: 'US / UK / Schengen', href: '/image/passport-maker', status: '4x6 Sheet' },
      { label: 'PDF to Kindle AZW3', spec: 'Reflowable KF8', href: '/pdf/pdf-to-azw3', status: 'Local RAM' },
      { label: 'Remove EXIF & Metadata', spec: 'GPS & Author Scrub', href: '/utility/metadata-remover', status: 'Local RAM' },
    ],
  },
];

function TabIcon({ id, className }: { id: string; className: string }) {
  if (id === 'jpgpdf') return <ImageIcon className={className} aria-hidden="true" />;
  if (id === 'apple') return <BookOpen className={className} aria-hidden="true" />;
  if (id === 'compress') return <Minimize2 className={className} aria-hidden="true" />;
  if (id === 'security') return <ShieldCheck className={className} aria-hidden="true" />;
  return <Layers className={className} aria-hidden="true" />;
}

export function HomepageHeroShowcase() {
  const [activeId, setActiveId] = useState<string>('jpgpdf');
  const activeTab = SHOWCASE_TABS.find((t) => t.id === activeId) || SHOWCASE_TABS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pb-14">
      <div
        role="tablist"
        aria-label="Core tool categories"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4"
      >
        {SHOWCASE_TABS.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={`text-left p-5 rounded-[12px] border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-2.5 ${
                isActive
                  ? 'bg-[#c93b35] border-[#c93b35] text-white shadow-[0_10px_24px_-8px_rgba(201,59,53,0.4)]'
                  : 'bg-white/60 sm:bg-transparent hover:bg-white border-[#e6e3dd] sm:border-transparent hover:border-[#e6e3dd] text-[#242322]'
              }`}
            >
              <span className="block space-y-2.5">
                <TabIcon
                  id={tab.id}
                  className={`w-5 h-5 ${isActive ? 'text-white' : tab.iconBgClass}`}
                />
                <span className={`block text-[15px] font-semibold tracking-tight ${isActive ? 'text-white' : 'text-[#242322]'}`}>
                  {tab.title}
                </span>
                <span className={`block text-[13px] leading-relaxed ${isActive ? 'text-white/90' : 'text-[#5c5955]'}`}>
                  {tab.shortDesc}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 bg-white border border-[#e6e3dd] rounded-[16px] p-6 sm:p-10 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="fz-eyebrow block">{activeTab.eyebrow}</span>
            <h2 className="fz-display text-3xl sm:text-4xl text-[#242322] leading-[1.12]">
              {activeTab.title}
            </h2>
            <p className="text-[15px] text-[#5c5955] leading-relaxed">
              {activeTab.longDesc}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link href={activeTab.ctaHref} prefetch={false} className="fz-btn-primary">
                <span>{activeTab.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href={activeTab.secondaryHref}
                prefetch={false}
                className="text-sm font-medium text-[#242322] underline underline-offset-4 decoration-[#d6d2ca] hover:decoration-[#242322]"
              >
                {activeTab.secondaryLabel}
              </Link>
            </div>
          </div>

          <div className={`lg:col-span-7 ${activeTab.frameBg} rounded-[14px] p-5 sm:p-8`}>
            <div className="bg-white rounded-[12px] border border-black/10 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.3)] overflow-hidden">
              <div className="px-4 py-3 bg-[#f5f4f1] border-b border-[#e6e3dd] flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#e6e3dd]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#e6e3dd]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#e6e3dd]" />
                </div>
                <span className="text-[11px] font-mono text-[#5c5955] truncate">
                  filezenith.com &bull; {activeTab.eyebrow.toLowerCase()}
                </span>
              </div>
              <div className="divide-y divide-[#e6e3dd]">
                {activeTab.presets.map((preset) => (
                  <Link
                    key={preset.href}
                    href={preset.href}
                    prefetch={false}
                    className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 hover:bg-[#faf9f7] transition-colors group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#242322] group-hover:text-[#b8322c] transition-colors truncate">
                        {preset.label}
                      </p>
                      <p className="text-xs text-[#5c5955]">{preset.spec}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-[5px] bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-mono text-[#242322]">
                        {preset.status}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#5c5955] group-hover:text-[#242322] group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Minimize2,
  UserCheck,
  ShieldCheck,
  Image as ImageIcon,
  Languages,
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
    id: 'compress',
    eyebrow: 'PDF COMPRESSION',
    title: 'Exact-KB PDF Compression',
    shortDesc: 'Compress documents strictly under 100KB, 200KB, or 500KB in browser RAM.',
    longDesc:
      'Meet strict upload ceilings on scholarship portals, court filings, and government forms without server queues. Binary search quality control hits your target file size locally.',
    ctaLabel: 'Compress PDF to 200KB',
    ctaHref: '/pdf/compress-to-200kb',
    secondaryLabel: 'All PDF Tools',
    secondaryHref: '/pdf-tools',
    frameBg: 'bg-[#c93b35]',
    iconBgClass: 'text-[#c93b35]',
    presets: [
      { label: 'Compress PDF to 100KB', spec: '< 100 KB', href: '/pdf/compress-to-100kb', status: 'Local RAM' },
      { label: 'Compress PDF to 200KB', spec: '< 200 KB', href: '/pdf/compress-to-200kb', status: 'Local RAM' },
      { label: 'Custom PDF Compressor (300KB/500KB)', spec: 'Custom KB', href: '/pdf/compress', status: 'Local RAM' },
      { label: 'Combine Marksheets PDF', spec: '< 500 KB A4', href: '/pdf/combine-marksheets', status: 'Local RAM' },
    ],
  },
  {
    id: 'exams',
    eyebrow: 'GOVERNMENT & EXAM PORTALS',
    title: 'Exam & ID Photo Presets',
    shortDesc: 'SSC, UPSC, PAN 213×213px, Aadhaar print sheets & 10–20KB signatures.',
    longDesc:
      'Skip complex desktop photo editors. Resize photographs and signatures with white-paper background cleanup and standard 300 DPI JFIF headers calibrated for Indian exam portals.',
    ctaLabel: 'Open SSC Photo Resizer',
    ctaHref: '/tools/ssc-photo-resizer',
    secondaryLabel: 'All Exam Presets',
    secondaryHref: '/govt-job-tools',
    frameBg: 'bg-[#5b21b6]',
    iconBgClass: 'text-[#6d28d9]',
    presets: [
      { label: 'PAN Photo 213×213 px', spec: '300 DPI · <50KB', href: '/tools/pan-card-photo-resizer', status: 'Ready' },
      { label: 'Signature Resizer', spec: '10–20 KB JPEG', href: '/tools/signature-resizer-10-to-20kb', status: 'Ready' },
      { label: 'SSC & OTR Photo Resizer', spec: '20–50 KB', href: '/tools/ssc-photo-resizer', status: 'Ready' },
      { label: 'Aadhaar Print Sheet', spec: '85.6 × 54 mm', href: '/tools/aadhaar-card-print', status: 'Ready' },
    ],
  },
  {
    id: 'security',
    eyebrow: 'PDF WORKFLOWS & SECURITY',
    title: 'Merge, Split & Unlock PDFs',
    shortDesc: 'Combine marksheets, redact Aadhaar digits, lock or unlock user PDFs.',
    longDesc:
      'Keep sensitive bank statements, e-Aadhaar copies, and tax returns off remote servers. Decrypt user-owned files, mask the first 8 Aadhaar digits, or merge pages right in your tab.',
    ctaLabel: 'Unlock User PDF',
    ctaHref: '/pdf/remove-password',
    secondaryLabel: 'Data Processing Policy',
    secondaryHref: '/data-processing',
    frameBg: 'bg-[#1d4ed8]',
    iconBgClass: 'text-[#2563eb]',
    presets: [
      { label: 'Merge Multiple PDFs', spec: 'Unlimited order', href: '/pdf/merge', status: 'Local RAM' },
      { label: 'Split & Extract Pages', spec: 'Custom ranges', href: '/pdf/split', status: 'Local RAM' },
      { label: 'Remove PDF Password', spec: 'e-Aadhaar / Bank', href: '/pdf/remove-password', status: 'Zero Upload' },
      { label: 'Mask Aadhaar Digits', spec: 'First 8 digits', href: '/pdf/mask-aadhaar', status: 'Zero Upload' },
    ],
  },
  {
    id: 'image',
    eyebrow: 'IMAGE & FORMAT STUDIO',
    title: 'HEIC, WebP & Signature Studio',
    shortDesc: 'Convert HEIC/WebP to JPG, make passport photos & draw crisp signatures.',
    longDesc:
      'Modern HTML5 Canvas conversion inside your browser. Turn iPhone HEIC captures into universal JPEGs, shrink photos to 20KB or 50KB, or draw clean vector signatures.',
    ctaLabel: 'Compress Image to 50KB',
    ctaHref: '/image/compress-to-50kb',
    secondaryLabel: 'All Image Tools',
    secondaryHref: '/image-tools',
    frameBg: 'bg-[#047857]',
    iconBgClass: 'text-[#059669]',
    presets: [
      { label: 'Compress Image to 20KB', spec: 'Exact KB target', href: '/image/compress-to-20kb', status: 'Canvas API' },
      { label: 'Compress Image to 50KB', spec: 'Exam standard', href: '/image/compress-to-50kb', status: 'Canvas API' },
      { label: 'HEIC to JPG Converter', spec: 'iPhone Photos', href: '/image/convert-heic', status: 'Local RAM' },
      { label: 'Online Signature Maker', spec: 'PNG / SVG / JPG', href: '/tools/online-signature-maker', status: 'Zero Upload' },
    ],
  },
  {
    id: 'regional',
    eyebrow: 'REGIONAL & CSC SUPPORT',
    title: 'Hindi, Marathi & Utilities',
    shortDesc: 'Native Hindi & Marathi exam hubs plus HRA rent receipts and iWork converters.',
    longDesc:
      'Built for applicants and CSC operators across India. Use native guides and photo resizers in Hindi and Marathi alongside Aadhaar masking, HRA rent receipts, and Apple iWork converters.',
    ctaLabel: 'हिंदी टूल्स (Hindi Hub)',
    ctaHref: '/hi',
    secondaryLabel: 'मराठी हब (Marathi)',
    secondaryHref: '/mr',
    frameBg: 'bg-[#6d28d9]',
    iconBgClass: 'text-[#7e22ce]',
    presets: [
      { label: 'हिंदी सरकारी टूल्स हब', spec: 'PDF • SSC • PAN', href: '/hi', status: 'Hindi UI' },
      { label: 'मराठी ७/१२ व MPSC हब', spec: 'MPSC • ७/१२ PDF', href: '/mr', status: 'Marathi UI' },
      { label: 'CSC Cyber Cafe Suite', spec: 'Aadhaar • PAN', href: '/csc-cyber-cafe-tools', status: 'Ready' },
      { label: 'Invoices & HRA Rent Receipts', spec: 'PDF Export', href: '/utility/invoice-generator', status: 'Local RAM' },
    ],
  },
];

function TabIcon({ id, className }: { id: string; className: string }) {
  if (id === 'compress') return <Minimize2 className={className} aria-hidden="true" />;
  if (id === 'exams') return <UserCheck className={className} aria-hidden="true" />;
  if (id === 'security') return <ShieldCheck className={className} aria-hidden="true" />;
  if (id === 'image') return <ImageIcon className={className} aria-hidden="true" />;
  return <Languages className={className} aria-hidden="true" />;
}

export function HomepageHeroShowcase() {
  const [activeId, setActiveId] = useState<string>('compress');
  const activeTab = SHOWCASE_TABS.find((t) => t.id === activeId) || SHOWCASE_TABS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pb-14">
      {/* Tailscale 5-Tab Horizontal Feature Switcher */}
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
              <div className="space-y-2.5">
                <TabIcon
                  id={tab.id}
                  className={`w-5 h-5 ${isActive ? 'text-white' : tab.iconBgClass}`}
                />
                <div className="space-y-1">
                  <div className={`text-[15px] font-semibold tracking-tight ${isActive ? 'text-white' : 'text-[#242322]'}`}>
                    {tab.title.split(' ')[0] === 'Exact-KB'
                      ? 'PDF Compression'
                      : tab.title.split(' & ')[0] === 'Merge, Split'
                      ? 'Merge & Security'
                      : tab.id === 'exams'
                      ? 'Exam & ID Presets'
                      : tab.id === 'image'
                      ? 'Image & Signatures'
                      : 'Hindi, Marathi & CSC'}
                  </div>
                  <p className={`text-[13px] leading-snug ${isActive ? 'text-white/95' : 'text-[#5c5955]'}`}>
                    {tab.shortDesc}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Tailscale Signature Elevated White Showcase Panel */}
      <div
        role="tabpanel"
        aria-label={activeTab.title}
        className="mt-5 bg-white rounded-[20px] border border-[#e6e3dd] p-6 sm:p-10 lg:p-12 shadow-[0_6px_30px_-14px_rgba(36,35,34,0.08)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Eyebrow, Heading, Copy & Actions */}
          <div className="lg:col-span-5 space-y-5">
            <span className="fz-eyebrow block">{activeTab.eyebrow}</span>
            <h2 className="fz-display text-2xl sm:text-4xl text-[#242322] leading-[1.12]">
              {activeTab.title}
            </h2>
            <p className="text-sm sm:text-base text-[#474542] leading-relaxed">
              {activeTab.longDesc}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link prefetch={false} href={activeTab.ctaHref} className="fz-btn-primary">
                <span>{activeTab.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                prefetch={false}
                href={activeTab.secondaryHref}
                className="text-sm font-medium text-[#242322] underline underline-offset-4 decoration-[#d6d2ca] hover:decoration-[#242322]"
              >
                {activeTab.secondaryLabel} →
              </Link>
            </div>
          </div>

          {/* Right Column: Layered Tailscale Window Chrome & Status Inspector */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Tinted Framed Backdrop */}
              <div className={`${activeTab.frameBg} rounded-[16px] p-4 sm:p-6 transition-colors duration-200`}>
                <div className="bg-white/95 rounded-[12px] p-4 border border-white/40 flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#e6e3dd] shrink-0" aria-hidden="true" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#e6e3dd] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-mono uppercase tracking-[0.06em] text-[#5c5955] truncate">
                      client-worker / {activeTab.id}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-[#047857] bg-[#ecfdf5] px-2 py-0.5 rounded shrink-0">
                    0 BYTES UPLOADED
                  </span>
                </div>

                {/* Inner White Floating Status Window (Tailscale Status Inspector Pattern) */}
                <div className="bg-white rounded-[12px] border border-[#e6e3dd] shadow-[0_14px_34px_-10px_rgba(36,35,34,0.22)] overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#efede9] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <img src="/filezenith-logo.png" alt="" width={18} height={18} className="w-4.5 h-4.5 object-contain" aria-hidden="true" />
                      <span className="text-sm font-semibold text-[#242322]">FileZenith Engine</span>
                    </div>
                    <Link prefetch={false} href="/data-processing" className="text-xs font-medium text-[#5c5955] hover:text-[#242322]">
                      Verify local mode
                    </Link>
                  </div>

                  <div className="px-4 py-2 bg-[#faf9f7] border-b border-[#efede9] flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.06em] text-[#5c5955]">
                    <span>Active Tool Preset</span>
                    <div className="flex items-center gap-6">
                      <span className="hidden sm:inline">Target / Spec</span>
                      <span>Runtime</span>
                    </div>
                  </div>

                  <div className="divide-y divide-[#efede9]">
                    {activeTab.presets.map((preset) => (
                      <Link
                        key={preset.href}
                        prefetch={false}
                        href={preset.href}
                        className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#faf9f7] transition-colors group"
                      >
                        <span className="text-[13px] font-medium text-[#242322] group-hover:underline truncate">
                          {preset.label}
                        </span>
                        <div className="flex items-center gap-5 shrink-0">
                          <span className="hidden sm:inline text-xs font-mono text-[#5c5955]">
                            {preset.spec}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#047857]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
                            {preset.status}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

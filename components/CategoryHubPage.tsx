'use client';

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CategoryConfig, CategoryToolItem } from '@/lib/categories-data';
import type { ToolDeepDive } from '@/lib/tool-deep-dives';
import { AdSlot } from '@/components/AdSlot';
import {
  ChevronRight,
  Sparkles,
  Layers,
  Star,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Unlock,
  Grid,
  BookOpen,
  Clock,
  Search,
  X,
  Zap,
  FileText,
  FileCode,
  FileImage,
  Minimize2,
  Combine,
  Split,
  Camera,
  Scissors,
  Palette,
  UserCheck,
  Printer,
  Stamp,
  Calendar,
  DollarSign,
  Coins,
  Percent,
  GraduationCap,
  QrCode,
  Code2,
  Hash,
  Brain,
  Dices,
  MessageSquare,
  Type,
  Sliders,
  Crop,
  Smartphone,
  Volume2,
  Hexagon,
  Table,
  Check,
  XCircle,
  Cpu,
  DownloadCloud,
} from 'lucide-react';

// Icon resolver helper for visual consistency
function ToolIconComponent({ name, className }: { name?: string; className?: string }) {
  const cls = className || 'w-5 h-5 text-[#242322]';
  switch (name) {
    case 'Minimize2':
      return <Minimize2 className={cls} />;
    case 'Combine':
      return <Combine className={cls} />;
    case 'Split':
      return <Split className={cls} />;
    case 'Grid':
      return <Grid className={cls} />;
    case 'Hash':
      return <Hash className={cls} />;
    case 'FileText':
      return <FileText className={cls} />;
    case 'FileCode':
      return <FileCode className={cls} />;
    case 'FileImage':
      return <FileImage className={cls} />;
    case 'Camera':
      return <Camera className={cls} />;
    case 'Edit3':
      return <FileText className={cls} />;
    case 'FileCheck':
      return <ShieldCheck className={cls} />;
    case 'Lock':
      return <Lock className={cls} />;
    case 'Unlock':
      return <Unlock className={cls} />;
    case 'Stamp':
      return <Stamp className={cls} />;
    case 'UserCheck':
      return <UserCheck className={cls} />;
    case 'Scissors':
      return <Scissors className={cls} />;
    case 'Palette':
      return <Palette className={cls} />;
    case 'Crop':
      return <Crop className={cls} />;
    case 'Sliders':
      return <Sliders className={cls} />;
    case 'Smartphone':
      return <Smartphone className={cls} />;
    case 'Printer':
      return <Printer className={cls} />;
    case 'Calendar':
      return <Calendar className={cls} />;
    case 'DollarSign':
      return <DollarSign className={cls} />;
    case 'Coins':
      return <Coins className={cls} />;
    case 'Percent':
      return <Percent className={cls} />;
    case 'GraduationCap':
      return <GraduationCap className={cls} />;
    case 'Table':
      return <Table className={cls} />;
    case 'Type':
      return <Type className={cls} />;
    case 'Zap':
      return <Zap className={cls} />;
    case 'Volume2':
      return <Volume2 className={cls} />;
    case 'QrCode':
      return <QrCode className={cls} />;
    case 'Code2':
      return <Code2 className={cls} />;
    case 'Hexagon':
      return <Hexagon className={cls} />;
    case 'Brain':
      return <Brain className={cls} />;
    case 'Dices':
      return <Dices className={cls} />;
    case 'MessageSquare':
      return <MessageSquare className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
}

// Collapsible FAQ Section with instant-open on hover and click toggle
function FaqAccordion({
  faqs,
  keywords,
}: {
  faqs: Array<{ question: string; answer: string }>;
  keywords?: string[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // FAQPage Schema
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <section className="bg-white p-6 sm:p-8 rounded-[14px] border border-[#e6e3dd] space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="space-y-1 border-b border-[#e6e3dd] pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="fz-display text-base sm:text-lg text-[#242322]">
              Frequently Asked Questions & Answers
            </h2>
            <p className="text-xs text-[#5c5955] font-medium">
              Hover or click any question for instant answers
            </p>
          </div>
        </div>
        <span className="fz-eyebrow bg-[#f5f4f1] px-3 py-1 rounded-full border border-[#e6e3dd] w-fit">
          Instant Answers
        </span>
      </div>

      <div className="space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              onMouseEnter={() => setOpenIndex(idx)}
              className={`rounded-[12px] border transition-all duration-100 cursor-pointer ${
                isOpen
                  ? 'border-[#d6d3ce] bg-[#f5f4f1]'
                  : 'border-[#e6e3dd] bg-white hover:border-[#242322]'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-semibold text-sm text-[#242322] select-none cursor-pointer"
                aria-expanded={isOpen}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`w-6 h-6 rounded-[6px] text-xs font-semibold flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#242322] text-white'
                        : 'bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]'
                    }`}
                  >
                    Q{idx + 1}
                  </span>
                  <span className="text-[#242322] font-semibold">
                    {item.question}
                  </span>
                </span>
                <span
                  className={`text-[#242322] transform transition-transform duration-150 shrink-0 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                >
                  <ChevronRight className="w-4 h-4 rotate-90" />
                </span>
              </button>
              {isOpen && (
                <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0">
                  <div className="pt-3 border-t border-[#e6e3dd] text-xs sm:text-sm text-[#474542] leading-relaxed">
                    {item.answer}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// In-Depth Authoritative Guide & Technical Manual
function CategoryDeepDiveGuide({
  category,
  deepDive,
}: {
  category: CategoryConfig;
  deepDive?: ToolDeepDive | null;
}) {
  if (deepDive) {
    return (
      <section className="bg-white border border-[#e6e3dd] rounded-[14px] p-6 sm:p-10 space-y-8 text-[#474542]">
        <div className="border-b border-[#e6e3dd] pb-5 space-y-1.5">
          <div className="flex items-center gap-2 fz-eyebrow">
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{deepDive.badge}</span>
          </div>
          <h2 className="fz-display text-2xl sm:text-3xl text-[#242322] leading-snug">
            {deepDive.heading}
          </h2>
          <p className="text-sm text-[#5c5955] leading-relaxed">
            {deepDive.subheading}
          </p>
        </div>

        <div className="space-y-8 text-sm leading-relaxed">
          {deepDive.sections.map((sec, sIdx) => (
            <div key={sIdx} className="space-y-3">
              <h3 className="text-base sm:text-lg font-semibold text-[#242322] flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-[8px] bg-[#242322] text-white font-semibold text-xs flex items-center justify-center shrink-0">
                  {sIdx + 1}
                </span>
                <span>{sec.title}</span>
              </h3>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-[#474542] leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-2 text-[#474542]">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  }

  const hubTitle = category.title.split(':')[0].trim();

  return (
    <section className="bg-white border border-[#e6e3dd] rounded-[14px] p-6 sm:p-10 space-y-6 text-[#474542]">
      <div className="border-b border-[#e6e3dd] pb-4 space-y-1.5">
        <div className="flex items-center gap-2 fz-eyebrow">
          <BookOpen className="w-4 h-4" />
          <span>{hubTitle} Workflow Overview</span>
        </div>
        <h2 className="fz-display text-xl sm:text-2xl text-[#242322]">
          Choosing the Right {hubTitle} Workflow
        </h2>
        <p className="text-sm text-[#374151] leading-relaxed">
          {category.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        {category.subgroups.map((sub, idx) => (
          <div key={idx} className="p-4 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd] space-y-1.5">
            <h3 className="font-semibold text-[#242322] text-sm">{sub.title}</h3>
            <p className="text-xs text-[#4b5563] leading-relaxed">{sub.description}</p>
            <p className="text-xs font-medium text-[#242322]">
              Includes: {sub.tools.slice(0, 4).map((t) => t.name).join(', ')}{sub.tools.length > 4 ? ` (+${sub.tools.length - 4} more)` : ''}.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CategoryHubPage({
  category,
  deepDive = null,
}: {
  category: CategoryConfig;
  deepDive?: ToolDeepDive | null;
}) {
  const router = useRouter();
  const siteUrl = 'https://www.filezenith.com';
  const url = `${siteUrl}/${category.slug}`;

  // Interactive search & subgroup filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubgroupIndex, setSelectedSubgroupIndex] = useState<number | 'all'>('all');

  // 1. CollectionPage Schema
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: category.h1,
    description: category.metaDescription,
    url: url,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: category.subgroups
        .flatMap((s) => s.tools)
        .map((t, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: t.name,
          description: t.description,
          url: `${siteUrl}${t.slug}`,
        })),
    },
  };

  // 2. BreadcrumbList Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: category.h1,
        item: url,
      },
    ],
  };

  // 3. SoftwareApplication Schema (FAQPage is emitted once inside CategoryFaqSection for exact activeFaqs parity)
  const softwareAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: `FileZenith ${category.h1}`,
    url: url,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All (Web Browser)',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description: category.metaDescription,
  };

  // Curated category guides and blog posts
  const categoryArticles = useMemo(() => {
    if (category.slug === 'pdf-tools' || category.slug === 'pdf') {
      return [
        {
          title: 'How to Compress PDF to 200KB Online Free',
          desc: 'Step-by-step instructions to compress PDFs for government and university portals without losing text sharpness.',
          url: '/blog/how-to-compress-pdf-to-200kb-online',
          tag: 'Portal Guide',
          readTime: '5 min read',
        },
        {
          title: 'How to Compress PDF to 100KB Without Losing Quality',
          desc: 'Target 100KB for sarkari recruitment forms, SSC, UPSC, and marksheet uploads.',
          url: '/blog/how-to-compress-pdf-to-100kb-without-losing-quality',
          tag: 'Govt Forms',
          readTime: '4 min read',
        },
        {
          title: 'How to Convert Scanned PDF to Editable Word DOCX',
          desc: 'Convert scanned PDF documents into editable Word .docx files with client-side OCR.',
          url: '/blog/how-to-convert-scanned-pdf-to-editable-word',
          tag: 'OCR Tutorial',
          readTime: '6 min read',
        },
        {
          title: 'How to Remove Password from PDF Permanently',
          desc: 'Unlock encrypted bank statements, salary slips, and e-Aadhaar PDFs safely on your device.',
          url: '/blog/how-to-remove-password-from-pdf',
          tag: 'Security Guide',
          readTime: '5 min read',
        },
      ];
    } else if (category.slug === 'image-tools' || category.slug === 'image') {
      return [
        {
          title: 'The Ultimate Passport Size Photo Maker Guide',
          desc: 'Official 2x2" and 3.5x4.5cm specs, white background rules, and form criteria for jobs and visas.',
          url: '/blog/passport-size-photo-maker-guide',
          tag: 'Biometric Specs',
          readTime: '6 min read',
        },
        {
          title: 'How to Remove Background from Image Free in HD',
          desc: 'In-browser AI neural segmentation with transparent PNG exports and zero watermarks.',
          url: '/blog/how-to-remove-background-from-image-free',
          tag: 'AI Cutout',
          readTime: '5 min read',
        },
        {
          title: 'How to Compress Image to Under 20KB for Portals',
          desc: 'Keep signatures and applicant photos sharp under strict online application upload ceilings.',
          url: '/blog/how-to-compress-image-to-20kb',
          tag: 'Exam Forms',
          readTime: '4 min read',
        },
        {
          title: 'How to Convert Apple HEIC to JPG Free',
          desc: 'Open and convert iPhone HEIC camera photos to standard JPG format for Windows and Android.',
          url: '/blog/how-to-convert-heic-to-jpg-free',
          tag: 'iOS Photo',
          readTime: '4 min read',
        },
      ];
    } else if (category.slug === 'social' || category.slug === 'social-tools') {
      return [
        {
          title: 'How to Message on WhatsApp Without Saving Number',
          desc: 'Launch direct WhatsApp conversations instantly without cluttering your phone contacts.',
          url: '/social/whatsapp-direct-chat',
          tag: 'WhatsApp Tip',
          readTime: '3 min read',
        },
        {
          title: 'How to Download 1080p Full HD YouTube Thumbnails',
          desc: 'Extract highest resolution YouTube video cover images directly with zero app installs.',
          url: '/social/youtube-thumbnail-downloader',
          tag: 'Creator Guide',
          readTime: '4 min read',
        },
        {
          title: 'How to Find Viral SEO Tags from Competitor YouTube Videos',
          desc: 'Extract hidden ranking keywords and search tags to optimize video descriptions and CTR.',
          url: '/social/youtube-tag-extractor',
          tag: 'Video SEO',
          readTime: '5 min read',
        },
      ];
    } else if (category.slug.includes('csc') || category.slug.includes('cafe')) {
      return [
        {
          title: 'PAN Card Photo & Signature Size Guidelines 2026-27',
          desc: 'Official NSDL & UTIITSL 213x213 px photo, 300 DPI, and 10KB–20KB signature guidelines.',
          url: '/blog/pan-card-photo-and-signature-size-guidelines-2026',
          tag: 'PAN Card',
          readTime: '5 min read',
        },
        {
          title: 'HRA Rent Receipt Format & Income Tax Exemption Guide',
          desc: 'Section 10(13A) rules, revenue stamp guidelines, and instant print-ready receipts for customers.',
          url: '/blog/hra-rent-receipt-format-income-tax-exemption-guide',
          tag: 'Rent & Billing',
          readTime: '6 min read',
        },
        {
          title: 'How to Compress PDF to 200KB Online Free',
          desc: 'Step-by-step instructions to compress PDFs for government and university portals without losing text sharpness.',
          url: '/blog/how-to-compress-pdf-to-200kb-online',
          tag: 'Marksheet PDF',
          readTime: '5 min read',
        },
        {
          title: 'The Ultimate Passport Size Photo Maker Guide',
          desc: 'Official 3.5x4.5cm specs, white background rules, and print sheet grids for customer photos.',
          url: '/blog/passport-size-photo-maker-guide',
          tag: 'Passport Photo',
          readTime: '6 min read',
        },
      ];
    } else {
      return [
        {
          title: 'How to Calculate Home & Car Loan EMI Accurately',
          desc: 'Principal reduction, interest amortizations, and early payoff strategies explained.',
          url: '/blog/emi-calculator-guide',
          tag: 'Finance Guide',
          readTime: '4 min read',
        },
        {
          title: 'Calculate Exact Age for Competitive Exam Eligibility',
          desc: 'Check age cut-off dates for civil services, SSC, and state recruitment portals.',
          url: '/blog/age-calculator-india',
          tag: 'Govt Exams',
          readTime: '4 min read',
        },
        {
          title: 'Old vs New Tax Regime Comparison FY 2026-27',
          desc: 'Calculate tax deductions, exemptions, and find your optimal tax regime saving.',
          url: '/blog/old-vs-new-tax-regime-calculator-guide',
          tag: 'Tax Guide',
          readTime: '5 min read',
        },
        {
          title: 'How to Calculate Electricity Bill from Meter Readings',
          desc: 'Understand state tariff slabs, fixed charges, and government power subsidies.',
          url: '/blog/how-to-calculate-electricity-bill-from-meter-reading',
          tag: 'Bill Guide',
          readTime: '4 min read',
        },
      ];
    }
  }, [category.slug]);

  // Compute filtered subgroups based on search query and active tab
  const filteredSubgroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return category.subgroups
      .map((subgroup, idx) => {
        // If a specific subgroup tab is selected and doesn't match this index, filter out
        if (selectedSubgroupIndex !== 'all' && selectedSubgroupIndex !== idx) {
          return null;
        }

        if (!q) {
          return subgroup;
        }

        // Filter tools matching query
        const matchingTools = subgroup.tools.filter(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q) ||
            (t.badge && t.badge.toLowerCase().includes(q)) ||
            subgroup.title.toLowerCase().includes(q)
        );

        if (matchingTools.length === 0) {
          return null;
        }

        return {
          ...subgroup,
          tools: matchingTools,
        };
      })
      .filter((s): s is typeof category.subgroups[0] => s !== null);
  }, [category.subgroups, searchQuery, selectedSubgroupIndex]);

  // Total visible tools count
  const totalVisibleTools = useMemo(() => {
    return filteredSubgroups.reduce((acc, sub) => acc + sub.tools.length, 0);
  }, [filteredSubgroups]);

  const allToolsCount = useMemo(() => {
    return category.subgroups.reduce((acc, sub) => acc + sub.tools.length, 0);
  }, [category.subgroups]);

  const hubBgImage = useMemo(() => {
    const s = category.slug.toLowerCase();
    if (s.includes('csc') || s.includes('cyber') || s.includes('cafe')) return '/bg-csc.webp';
    if (s.includes('pdf')) return '/bg-pdf.webp';
    if (s.includes('image')) return '/bg-image.webp';
    if (s.includes('social')) return '/bg-social.webp';
    if (s.includes('utility') || s.includes('calc') || s.includes('tool')) return '/bg-utility.webp';
    return '/bging.webp';
  }, [category.slug]);

  return (
    <main className="min-h-screen bg-[#faf9f7] text-[#242322]">
      {/* Inject Structured Data Schemas (single FAQPage emitted inside CategoryFaqSection) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />

      {/* Tailscale Editorial Warm Stone Category Hub Header */}
      <section className="bg-[#faf9f7] pt-10 sm:pt-16 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-8 border-b border-[#e6e3dd]">
        <div className="max-w-7xl mx-auto space-y-5 text-center">
          {/* Trust Badges Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#242322]">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <Grid className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
              {category.title.split(':')[0]} Hub
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5f4f1] border border-[#e6e3dd]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#15803d]" aria-hidden="true" />
              100% Free • Unlimited Usage
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
              Private In-Browser Processing
            </span>
          </div>

          <span className="fz-eyebrow block">Directory &amp; Local Workflows</span>
          <h1 className="fz-display text-3xl sm:text-5xl lg:text-6xl text-[#242322] leading-[1.08] max-w-4xl mx-auto">
            {category.h1}
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-[#474542] max-w-2xl mx-auto leading-relaxed">
            {category.intro}
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-[#5c5955]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <Lock className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
              100% On-Device
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <Zap className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
              Instant Speed
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <Cpu className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
              No Size Caps
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#15803d]" aria-hidden="true" />
              Free Forever
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#5c5955]">
          <Link href="/" className="hover:text-[#242322] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#5c5955]" aria-hidden="true" />
          <span className="text-[#242322] font-semibold truncate">{category.h1}</span>
        </nav>

        {/* Top Header Leaderboard Ad Slot */}
        <AdSlot slotType="header-leaderboard" />

        {/* Interactive In-Page Search & Filter Controls */}
        <section aria-label="Tool Search and Filters" className="space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#f5f4f1] p-4 rounded-[14px] border border-[#e6e3dd]">
            {/* Search Input Bar */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#5c5955] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search across ${allToolsCount} ${category.title.split(':')[0]}...`}
                aria-label="Filter hub tools"
                className="w-full h-10 pl-10 pr-9 rounded-[8px] bg-white border border-[#e6e3dd] text-sm font-medium text-[#242322] placeholder:text-[#5c5955] focus:outline-none focus:border-[#242322] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5c5955] hover:text-[#242322] p-0.5 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Count Badge */}
            <div className="flex items-center justify-between sm:justify-end gap-2 text-xs font-medium text-[#5c5955] px-1">
              <span>Showing:</span>
              <span className="px-3 py-1 rounded-full bg-white text-[#242322] font-semibold border border-[#e6e3dd]">
                {totalVisibleTools} of {allToolsCount} Tools
              </span>
            </div>
          </div>

          {/* Segmented Pill Filter Tabs */}
          <div className="fz-pill-group flex items-center gap-1 overflow-x-auto max-w-full no-scrollbar">
            <button
              onClick={() => setSelectedSubgroupIndex('all')}
              className={`fz-pill ${selectedSubgroupIndex === 'all' ? 'active' : ''}`}
            >
              All Tools ({allToolsCount})
            </button>
            {category.subgroups.map((sub, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedSubgroupIndex(idx)}
                className={`fz-pill ${selectedSubgroupIndex === idx ? 'active' : ''}`}
              >
                {sub.title.split(' ')[0]} {sub.title.split(' ')[1] || ''} ({sub.tools.length})
              </button>
            ))}
          </div>
        </section>

        {/* Popular Tools Showcase Section */}
        {category.popularTools && category.popularTools.length > 0 && selectedSubgroupIndex === 'all' && !searchQuery && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#e6e3dd] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] flex items-center justify-center">
                  <Star className="w-4 h-4 text-[#242322]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="fz-display text-xl sm:text-2xl text-[#242322]">
                    Most Popular Workflow Tools
                  </h2>
                  <p className="text-xs text-[#5c5955]">Frequently used tools for common file and document tasks</p>
                </div>
              </div>
              <span className="text-xs font-medium text-[#242322] bg-[#f5f4f1] px-3 py-1 rounded-full border border-[#e6e3dd]">
                Popular Tasks
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              {category.popularTools.map((pop, idx) => (
                <Link
                  key={idx}
                  href={pop.slug}
                  prefetch={false}
                  className="group bg-white border border-[#e6e3dd] rounded-[14px] p-5 hover:border-[#242322] hover:shadow-[0_6px_18px_rgba(36,35,34,0.06)] transition-all flex flex-col justify-between space-y-4 h-full"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-[8px] border border-[#e6e3dd] bg-[#f5f4f1] text-[#242322] flex items-center justify-center transition-colors shrink-0 group-hover:bg-[#242322] group-hover:text-white group-hover:border-[#242322]">
                        <ToolIconComponent name={pop.iconName} className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border shrink-0 bg-[#f5f4f1] text-[#242322] border-[#e6e3dd]">
                        {pop.badge || 'Popular'}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-[#242322] flex items-center justify-between gap-1 leading-snug">
                        <span className="truncate">{pop.name}</span>
                        <ArrowRight className="w-4 h-4 text-[#5c5955] group-hover:text-[#242322] group-hover:translate-x-1 transition-all shrink-0" />
                      </h3>
                      <p className="text-xs text-[#474542] leading-relaxed mt-1.5 line-clamp-2">
                        {pop.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Subgrouped Full Tool Grid System */}
        <div className="space-y-10">
          {filteredSubgroups.length === 0 ? (
            <div className="bg-[#f5f4f1] p-10 rounded-[14px] border border-[#e6e3dd] text-center space-y-3">
              <Search className="w-7 h-7 text-[#5c5955] mx-auto" />
              <h3 className="text-base font-semibold text-[#242322]">No tools matched &ldquo;{searchQuery}&rdquo;</h3>
              <p className="text-xs sm:text-sm text-[#474542]">Try searching with a different keyword or reset filters.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedSubgroupIndex('all');
                }}
                className="fz-btn-primary"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            filteredSubgroups.map((sub, sIdx) => (
              <section key={sIdx} className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#e6e3dd] pb-3">
                  <div className="space-y-0.5">
                    <h2 className="fz-display text-lg sm:text-2xl text-[#242322] flex items-center gap-2">
                      <span>{sub.title}</span>
                    </h2>
                    <p className="text-xs sm:text-sm text-[#5c5955]">{sub.description}</p>
                  </div>
                  <span className="text-xs font-medium text-[#5c5955] bg-[#f5f4f1] px-3 py-1 rounded-full border border-[#e6e3dd] shrink-0">
                    {sub.tools.length} {sub.tools.length === 1 ? 'Tool' : 'Tools'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                  {sub.tools.map((t, tIdx) => (
                    <Link
                      key={tIdx}
                      href={t.slug}
                      prefetch={false}
                      className="group bg-white border border-[#e6e3dd] rounded-[14px] p-5 hover:border-[#242322] hover:shadow-[0_6px_18px_rgba(36,35,34,0.06)] transition-all flex flex-col justify-between space-y-4 h-full"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="w-10 h-10 rounded-[8px] border border-[#e6e3dd] bg-[#f5f4f1] text-[#242322] flex items-center justify-center transition-colors shrink-0 group-hover:bg-[#242322] group-hover:text-white group-hover:border-[#242322]">
                            <ToolIconComponent name={t.iconName} className="w-5 h-5" />
                          </div>
                          {t.badge ? (
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border shrink-0 bg-[#f5f4f1] text-[#242322] border-[#e6e3dd]">
                              {t.badge}
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border shrink-0 bg-[#faf9f7] text-[#5c5955] border-[#e6e3dd]">
                              Free
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-sm sm:text-base font-semibold text-[#242322] flex items-center justify-between gap-1 leading-snug">
                            <span className="truncate">{t.name}</span>
                            <ArrowRight className="w-4 h-4 text-[#5c5955] group-hover:text-[#242322] group-hover:translate-x-1 transition-all shrink-0" />
                          </h3>
                          <p className="text-xs text-[#474542] leading-relaxed mt-1.5 line-clamp-2">
                            {t.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>

        {/* Mid-Page Ad Slot */}
        <div className="py-4">
          <AdSlot slotType="post-download" />
        </div>

        {/* Comprehensive In-Depth Editorial Guide */}
        <CategoryDeepDiveGuide category={category} deepDive={deepDive} />

        {/* Collapsible FAQ Section */}
        {(() => {
          const activeFaqs = deepDive?.faqs || category.faqs;
          if (activeFaqs && activeFaqs.length > 0) {
            return <FaqAccordion faqs={activeFaqs} keywords={category.keywords} />;
          }
          return null;
        })()}

        {/* Step-by-Step Guides & Articles */}
        {categoryArticles.length > 0 && (
          <section className="space-y-4 pt-6 border-t border-[#e6e3dd]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#242322]" />
                <h2 className="fz-display text-lg sm:text-xl text-[#242322]">
                  Step-by-Step Guides &amp; Tutorials
                </h2>
              </div>
              <Link
                href="/blog"
                prefetch={false}
                className="text-xs font-semibold text-[#242322] hover:underline flex items-center gap-1"
              >
                <span>All Guides</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {categoryArticles.map((art, idx) => (
                <Link
                  key={idx}
                  href={art.url}
                  className="p-5 rounded-[14px] bg-white border border-[#e6e3dd] hover:border-[#242322] hover:shadow-[0_6px_18px_rgba(36,35,34,0.06)] transition-all group flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
                        {art.tag}
                      </span>
                      <span className="text-xs font-medium text-[#5c5955] flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {art.readTime}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm text-[#242322] group-hover:underline line-clamp-2 leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#474542] line-clamp-2 leading-relaxed">
                      {art.desc}
                    </p>
                  </div>
                  <div className="pt-2 flex items-center text-xs font-semibold text-[#242322] group-hover:underline">
                    <span>Read Full Guide &rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related Category Hubs Cross-Links */}
        {category.relatedCategories && category.relatedCategories.length > 0 && (
          <section className="space-y-4 pt-6 border-t border-[#e6e3dd]">
            <h2 className="fz-display text-lg sm:text-xl text-[#242322]">
              Explore Related Tool Hubs
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {category.relatedCategories.map((rel, idx) => (
                <Link
                  key={idx}
                  href={rel.slug}
                  className="p-5 rounded-[14px] bg-[#f5f4f1] border border-[#e6e3dd] hover:bg-white hover:border-[#242322] transition-all group space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <h3 className="font-semibold text-sm text-[#242322] flex items-center justify-between">
                      <span>{rel.name}</span>
                      <ArrowRight className="w-4 h-4 text-[#5c5955] group-hover:text-[#242322] group-hover:translate-x-1 transition-all" />
                    </h3>
                    <p className="text-xs text-[#474542] leading-snug">
                      {rel.desc}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#242322] group-hover:underline">
                    View Category Hub →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

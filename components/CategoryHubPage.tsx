'use client';

import { FaqSection } from '@/components/FaqSection';
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { CategoryConfig, CategorySubgroup } from '@/lib/categories-data';
import type { ToolDeepDive } from '@/lib/tool-deep-dives';
import { AdSlot } from '@/components/AdSlot';
import {
  ChevronRight,
  Sparkles,
  ArrowRight,
  ShieldCheck,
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
} from 'lucide-react';

// Icon resolver helper for visual consistency
function ToolIconComponent({ name, className }: { name?: string; className?: string }) {
  const cls = className || 'w-5 h-5 text-[#142440]';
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
      <section className="bg-white border border-[#dfe6f1] rounded-[14px] p-6 sm:p-10 space-y-8 text-[#40526e]">
        <div className="border-b border-[#dfe6f1] pb-5 space-y-1.5">
          <div className="flex items-center gap-2 fz-eyebrow">
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{deepDive.badge}</span>
          </div>
          <h2 className="fz-display text-2xl sm:text-3xl text-[#142440] leading-snug">
            {deepDive.heading}
          </h2>
          <p className="text-sm text-[#566780] leading-relaxed">
            {deepDive.subheading}
          </p>
        </div>

        <div className="space-y-8 text-sm leading-relaxed">
          {deepDive.sections.map((sec, sIdx) => (
            <div key={sIdx} className="space-y-3">
              <h3 className="text-base sm:text-lg font-semibold text-[#142440] flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-[8px] bg-[#205ded] text-white font-semibold text-xs flex items-center justify-center shrink-0">
                  {sIdx + 1}
                </span>
                <span>{sec.title}</span>
              </h3>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-[#40526e] leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-2 text-[#40526e]">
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
    <section className="bg-white border border-[#dfe6f1] rounded-[14px] p-6 sm:p-10 space-y-6 text-[#40526e]">
      <div className="border-b border-[#dfe6f1] pb-4 space-y-1.5">
        <div className="flex items-center gap-2 fz-eyebrow">
          <BookOpen className="w-4 h-4" />
          <span>{hubTitle} Workflow Overview</span>
        </div>
        <h2 className="fz-display text-xl sm:text-2xl text-[#142440]">
          Choosing the Right {hubTitle} Workflow
        </h2>
        <p className="text-sm text-[#374151] leading-relaxed">
          {category.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        {category.subgroups.map((sub, idx) => (
          <div key={idx} className="p-4 rounded-[12px] bg-[#eff4fb] border border-[#dfe6f1] space-y-1.5">
            <h3 className="font-semibold text-[#142440] text-sm">{sub.title}</h3>
            <p className="text-xs text-[#4b5563] leading-relaxed">{sub.description}</p>
            <p className="text-xs font-medium text-[#142440]">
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

  // 3. SoftwareApplication Schema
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

  // Curated category guides
  const categoryArticles = useMemo(() => {
    if (category.slug === 'pdf-tools' || category.slug === 'pdf') {
      return [
        {
          title: 'JPG to PDF Online Free: Clean A4 Photo & Scan Guide',
          desc: 'Combine multiple JPG, PNG, WebP, or HEIC images into an A4 PDF under 1MB in your browser.',
          url: '/blog/jpg-to-pdf-guide',
          tag: 'JPG to PDF',
          readTime: '6 min read',
        },
        {
          title: 'How to print a PDF with mixed page sizes',
          desc: 'Print Letter and Legal or A4 and A3 sheets in order using a single tray or multiple trays.',
          url: '/blog/print-mixed-page-sizes-pdf',
          tag: 'PDF printing',
          readTime: '4 min read',
        },
        {
          title: 'Passport Size Photo Dimensions & 4x6 Print Guide',
          desc: 'Crop US 2x2", UK/Schengen 35x45mm, and print multi-up 4x6 or A4 cut sheets at 300 DPI.',
          url: '/blog/passport-size-photo-maker-guide',
          tag: 'Print Specs',
          readTime: '6 min read',
        },
      ];
    } else if (category.slug === 'image-tools' || category.slug === 'image') {
      return [
        {
          title: 'JPG to PDF Online Free: Multi-Photo A4 Merger Guide',
          desc: 'Sort camera scans cleanly, apply B&W contrast, and stay under 500KB or 1MB upload limits.',
          url: '/blog/jpg-to-pdf-guide',
          tag: 'JPG to PDF',
          readTime: '6 min read',
        },
        {
          title: 'Passport Size Photo Dimensions & Print Grid Guide',
          desc: 'Official 2x2" and 3.5x4.5 cm dimensions, eye-height positioning, and 4x6" grids.',
          url: '/blog/passport-size-photo-maker-guide',
          tag: 'Print Specs',
          readTime: '6 min read',
        },
        {
          title: 'Word to Apple Pages: Editing .docx Files on macOS',
          desc: 'Bring Windows .docx reports into Apple Pages via clean browser-side RTF conversion.',
          url: '/blog/word-to-apple-pages-guide',
          tag: 'Cross-Platform',
          readTime: '5 min read',
        },
      ];
    } else {
      return [
        {
          title: 'Word to Apple Pages: Honest .docx Conversion Guide',
          desc: 'Why clean Rich Text (.rtf) opens natively inside Apple Pages without broken proprietary styling.',
          url: '/blog/word-to-apple-pages-guide',
          tag: 'Apple iWork',
          readTime: '5 min read',
        },
        {
          title: 'JPG to PDF Online Free: Clean A4 Document Assembly',
          desc: 'Assemble JPG receipts and scanned contracts into crisp A4 PDFs without cloud storage.',
          url: '/blog/jpg-to-pdf-guide',
          tag: 'Document PDF',
          readTime: '6 min read',
        },
        {
          title: 'Passport Size Photo Maker & Print Layout Guide',
          desc: 'Prepare 2x2" and 35x45mm print sheets for local photo kiosks and A4 home printers.',
          url: '/blog/passport-size-photo-maker-guide',
          tag: 'Print Studio',
          readTime: '6 min read',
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
      .filter((s): s is CategorySubgroup => s !== null);
  }, [category.subgroups, searchQuery, selectedSubgroupIndex]);

  // Total visible tools count
  const totalVisibleTools = useMemo(() => {
    return filteredSubgroups.reduce((acc, sub) => acc + sub.tools.length, 0);
  }, [filteredSubgroups]);

  const allToolsCount = useMemo(() => {
    return category.subgroups.reduce((acc, sub) => acc + sub.tools.length, 0);
  }, [category.subgroups]);

  return (
    <main className="min-h-screen bg-[#f7f9fd] text-[#142440]">
      {/* Inject Structured Data Schemas */}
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

      <section className="fz-hub-hero">
        <div className="fz-wrap py-7 sm:py-10 space-y-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#566780]">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="truncate">{category.title.split(':')[0]}</span>
          </nav>
          <h1 className="fz-display text-[30px] sm:text-4xl lg:text-[44px] leading-[1.12]">
            {category.h1}
          </h1>
          <p className="text-sm sm:text-base text-[#40526e] max-w-3xl leading-relaxed">
            {category.intro}
          </p>
        </div>
      </section>
      <div className="fz-wrap py-6 space-y-7">
        {/* Interactive In-Page Search & Filter Controls */}
        <section aria-label="Tool Search and Filters" className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            {/* Search Input Bar */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#566780] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${allToolsCount} tools`}
                aria-label="Filter hub tools"
                className="w-full h-12 pl-10 pr-9 rounded-[12px] bg-white border border-[#dfe6f1] text-sm font-medium text-[#142440] placeholder:text-[#566780] focus:outline-none focus:border-[#142440] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#566780] hover:text-[#142440] p-0.5 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Count Badge */}
            <div className="hidden sm:flex items-center justify-between sm:justify-end gap-2 text-xs font-medium text-[#566780] px-1">
              <span className="px-3 py-1 rounded-full bg-white text-[#142440] font-semibold border border-[#dfe6f1]">
                {totalVisibleTools} of {allToolsCount} Tools
              </span>
            </div>
          </div>

          {/* Segmented Pill Filter Tabs */}
          <div className="fz-pill-group flex items-center gap-1 overflow-x-auto max-w-full no-scrollbar">
            <button
              onClick={() => setSelectedSubgroupIndex('all')}
              aria-pressed={selectedSubgroupIndex === 'all'}
              className={`fz-pill ${selectedSubgroupIndex === 'all' ? 'active' : ''}`}
            >
              All Tools ({allToolsCount})
            </button>
            {category.subgroups.map((sub, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedSubgroupIndex(idx)}
                aria-pressed={selectedSubgroupIndex === idx}
                className={`fz-pill ${selectedSubgroupIndex === idx ? 'active' : ''}`}
              >
                {sub.title.split(' ')[0]} {sub.title.split(' ')[1] || ''} ({sub.tools.length})
              </button>
            ))}
          </div>
        </section>

        {/* Subgrouped Full Tool Grid System */}
        <div className="space-y-10">
          {filteredSubgroups.length === 0 ? (
            <div className="bg-[#eff4fb] p-10 rounded-[14px] border border-[#dfe6f1] text-center space-y-3">
              <Search className="w-7 h-7 text-[#566780] mx-auto" />
              <h3 className="text-base font-semibold text-[#142440]">No tools matched &ldquo;{searchQuery}&rdquo;</h3>
              <p className="text-xs sm:text-sm text-[#40526e]">Try searching with a different keyword or reset filters.</p>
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
                <div className="flex items-center justify-between border-b border-[#dfe6f1] pb-3">
                  <div className="space-y-0.5">
                    <h2 className="fz-display text-lg sm:text-2xl text-[#142440] flex items-center gap-2">
                      <span>{sub.title}</span>
                    </h2>
                    <p className="text-xs sm:text-sm text-[#566780]">{sub.description}</p>
                  </div>
                  <span className="text-xs font-medium text-[#566780] bg-[#eff4fb] px-3 py-1 rounded-full border border-[#dfe6f1] shrink-0">
                    {sub.tools.length} {sub.tools.length === 1 ? 'Tool' : 'Tools'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                  {sub.tools.map((t, tIdx) => (
                    <Link
                      key={tIdx}
                      href={t.slug}
                      prefetch={false}
                      className="group bg-white border border-[#dfe6f1] rounded-[14px] p-5 hover:border-blue-300 hover:shadow-[0_6px_18px_rgba(36,70,135,0.08)] transition-all flex flex-col justify-between space-y-4 h-full"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="w-11 h-11 rounded-[12px] bg-blue-50 text-blue-600 flex items-center justify-center transition-colors shrink-0 group-hover:bg-blue-600 group-hover:text-white">
                            <ToolIconComponent name={t.iconName} className="w-5 h-5" />
                          </div>
                          {t.badge ? (
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border shrink-0 bg-[#eff4fb] text-[#142440] border-[#dfe6f1]">
                              {t.badge}
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border shrink-0 bg-[#f7f9fd] text-[#566780] border-[#dfe6f1]">
                              Browser Tool
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-sm sm:text-base font-semibold text-[#142440] flex items-center justify-between gap-1 leading-snug">
                            <span>{t.name}</span>
                            <ArrowRight className="w-4 h-4 text-[#566780] group-hover:text-[#142440] group-hover:translate-x-1 transition-all shrink-0" />
                          </h3>
                          <p className="text-sm text-[#566780] leading-relaxed mt-1.5">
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

        <FaqSection items={category.faqs} />

        <AdSlot slotType="header-leaderboard" />

        {/* Step-by-Step Guides & Articles */}
        {categoryArticles.length > 0 && (
          <section className="space-y-4 pt-6 border-t border-[#dfe6f1]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#142440]" />
                <h2 className="fz-display text-lg sm:text-xl text-[#142440]">
                  Step-by-Step Guides &amp; Tutorials
                </h2>
              </div>
              <Link
                href="/blog"
                prefetch={false}
                className="text-xs font-semibold text-[#142440] hover:underline flex items-center gap-1"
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
                  className="p-5 rounded-[14px] bg-white border border-[#dfe6f1] hover:border-blue-300 hover:shadow-[0_6px_18px_rgba(36,70,135,0.08)] transition-all group flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#eff4fb] border border-[#dfe6f1] text-[#142440]">
                        {art.tag}
                      </span>
                      <span className="text-xs font-medium text-[#566780] flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {art.readTime}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm text-[#142440] group-hover:underline line-clamp-2 leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#40526e] line-clamp-2 leading-relaxed">
                      {art.desc}
                    </p>
                  </div>
                  <div className="pt-2 flex items-center text-xs font-semibold text-[#142440] group-hover:underline">
                    <span>Read Full Guide &rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related Category Hubs Cross-Links */}
        {category.relatedCategories && category.relatedCategories.length > 0 && (
          <section className="space-y-4 pt-6 border-t border-[#dfe6f1]">
            <h2 className="fz-display text-lg sm:text-xl text-[#142440]">
              Explore Related Tool Hubs
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {category.relatedCategories.map((rel, idx) => (
                <Link
                  key={idx}
                  href={rel.slug}
                  className="p-5 rounded-[14px] bg-[#eff4fb] border border-[#dfe6f1] hover:bg-white hover:border-blue-300 transition-all group space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <h3 className="font-semibold text-sm text-[#142440] flex items-center justify-between">
                      <span>{rel.name}</span>
                      <ArrowRight className="w-4 h-4 text-[#566780] group-hover:text-[#142440] group-hover:translate-x-1 transition-all" />
                    </h3>
                    <p className="text-xs text-[#40526e] leading-snug">
                      {rel.desc}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#142440] group-hover:underline">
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

'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ToolSEO } from '@/lib/seo-config';
import type { ToolDeepDive } from '@/lib/tool-deep-dives';
import { useToolSeoPayload, type ToolSeoPayload } from './ToolSeoContext';
import { ChevronDown, CheckCircle2, ArrowRight, Sparkles, FileText, Image as ImageIcon, Wrench, BookOpen, Clock, ShieldCheck } from 'lucide-react';

export interface SEOContentProps {
  slug: string;
  payload?: ToolSeoPayload | null;
}

interface ArticleRecommendation {
  title: string;
  desc: string;
  url: string;
  badge: string;
  readTime?: string;
  type: 'blog' | 'guide' | 'preset';
}

function getRelatedGuidesAndArticles(slug: string, category: string): ArticleRecommendation[] {
  if (slug.startsWith('/pdf')) {
    return [
      {
        title: 'Aadhaar Card Print Size Guide (85.6 × 54 mm PVC & A4)',
        desc: 'Physical CR80 dimensions, e-Aadhaar password format, and 100% print scale rules.',
        url: '/blog/aadhaar-card-print-size-guide',
        badge: 'Print Guide',
        readTime: '7 min read',
        type: 'blog',
      },
      {
        title: 'How to Mask Aadhaar First 8 Digits for Offline KYC',
        desc: 'Generate a masked e-Aadhaar copy locally before handing out verification prints.',
        url: '/blog/how-to-mask-aadhaar-card-online-offline-protect-privacy',
        badge: 'KYC Privacy',
        readTime: '6 min read',
        type: 'blog',
      },
      {
        title: 'PAN Card Photo & Signature Size Guidelines',
        desc: 'NSDL and UTIITSL Form 49A photo, signature, and 300KB PDF document rules.',
        url: '/blog/pan-card-photo-and-signature-size-guidelines-2026',
        badge: 'PAN Specs',
        readTime: '6 min read',
        type: 'blog',
      },
      {
        title: 'Combine Marksheets PDF (<500KB)',
        desc: 'Merge 10th, 12th, and graduation scans onto A4 pages under 500KB.',
        url: '/pdf/combine-marksheets',
        badge: 'Related Tool',
        readTime: 'Browser Tool',
        type: 'preset',
      },
    ];
  }

  if (slug === '/image/passport-maker' || slug.includes('passport') || slug.includes('pan')) {
    return [
      {
        title: 'Passport Size Photo Maker Guide (India, US, Schengen)',
        desc: 'Dimensions (3.5×4.5 cm, 2×2 in), head height margins, and 4×6" sheet layouts.',
        url: '/blog/passport-size-photo-maker-guide',
        badge: 'Dimensions',
        readTime: '6 min read',
        type: 'blog',
      },
      {
        title: 'PAN Card Photo & Signature Size Guidelines',
        desc: 'NSDL and UTIITSL 213×213 px @ 300 DPI and 444×205 px signature limits.',
        url: '/blog/pan-card-photo-and-signature-size-guidelines-2026',
        badge: 'PAN Form 49A',
        readTime: '6 min read',
        type: 'blog',
      },
      {
        title: 'SSC Photo & Signature Formatting Guide',
        desc: '3.5×4.5 cm portrait bounds (20–50KB) and white-paper signature prep.',
        url: '/blog/ssc-gd-constable-photo-signature-resizer-guide-2026',
        badge: 'Exam Guide',
        readTime: '7 min read',
        type: 'blog',
      },
      {
        title: 'RRB NTPC Photo & Signature Guidelines',
        desc: 'Avoiding under-30KB upload rejections on Indian Railways CEN forms.',
        url: '/blog/rrb-ntpc-photo-signature-guidelines-2026',
        badge: 'RRB Specs',
        readTime: '7 min read',
        type: 'blog',
      },
    ];
  }

  if (category === 'image') {
    return [
      {
        title: 'Passport Photo Dimensions & Print Grid Guide',
        desc: 'Standard 3.5×4.5 cm and 2×2" photo specs across visa and recruitment forms.',
        url: '/blog/passport-size-photo-maker-guide',
        badge: 'Passport Guide',
        readTime: '6 min read',
        type: 'blog',
      },
      {
        title: 'IBPS & SBI PO Photo, Signature & Declaration Specs',
        desc: '200×230 px portrait, 10–20KB signature, thumb impression, and 800×400 declaration rules.',
        url: '/blog/ibps-sbi-po-photo-signature-guidelines',
        badge: 'Banking Exam',
        readTime: '6 min read',
        type: 'blog',
      },
      {
        title: 'JEE Main & CUET Photo and Signature Requirements',
        desc: 'NTA 80% face coverage rules, white background notes, and signature KB brackets.',
        url: '/blog/jee-main-cuet-photo-signature-requirements',
        badge: 'NTA Specs',
        readTime: '6 min read',
        type: 'blog',
      },
      {
        title: 'PAN Card 213×213 px & 300 DPI Rules',
        desc: 'JPEG pixel sizing and binary JFIF 300 DPI header requirements for Form 49A.',
        url: '/blog/pan-card-photo-and-signature-size-guidelines-2026',
        badge: 'PAN Specs',
        readTime: '6 min read',
        type: 'blog',
      },
    ];
  }

  return [
    {
      title: 'Aadhaar Card Print Size Guide (A4 & PVC)',
      desc: 'Physical CR80 dimensions and actual-size 100% browser printing settings.',
      url: '/blog/aadhaar-card-print-size-guide',
      badge: 'Print Guide',
      readTime: '7 min read',
      type: 'blog',
    },
    {
      title: 'SSC Photo & Signature Formatting Guide',
      desc: 'Age cutoff awareness alongside 20–50KB photo and 10–20KB signature bounds.',
      url: '/blog/ssc-gd-constable-photo-signature-resizer-guide-2026',
      badge: 'Exam Specs',
      readTime: '7 min read',
      type: 'blog',
    },
    {
      title: 'PDF & EXIF Metadata Remover',
      desc: 'Strip GPS coordinates, phone metadata, and PDF author properties in browser.',
      url: '/utility/metadata-remover',
      badge: 'Privacy Tool',
      readTime: 'Browser Tool',
      type: 'preset',
    },
    {
      title: 'Invoice & HRA Rent Receipt Maker',
      desc: 'Create Section 10(13A) HRA rent receipts and commercial PDF invoices.',
      url: '/utility/invoice-generator',
      badge: 'HRA & Billing',
      readTime: 'Browser Tool',
      type: 'preset',
    },
  ];
}

// In-Depth Authoritative Guide & Technical Reference (800+ Words for Superior SEO & E-E-A-T)
function ToolDeepDiveEditorial({ deepDive }: { deepDive: ToolDeepDive | null }) {

  if (deepDive) {
    return (
      <section className="bg-white border border-[#e6e3dd] rounded-[14px] p-6 sm:p-8 space-y-6 text-[#474542]">
        <div className="border-b border-[#e6e3dd] pb-4 space-y-1">
          <div className="flex items-center gap-2 fz-eyebrow">
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{deepDive.badge}</span>
          </div>
          <h2 className="fz-display text-xl sm:text-2xl text-[#242322] leading-snug">
            {deepDive.heading}
          </h2>
          <p className="text-xs sm:text-sm text-[#5c5955] leading-relaxed">
            {deepDive.subheading}
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed">
          {deepDive.sections.map((sec, sIdx) => (
            <div key={sIdx} className="space-y-2.5">
              <h3 className="text-base font-semibold text-[#242322] flex items-center gap-2">
                <span className="w-6 h-6 rounded-[6px] bg-[#242322] text-white font-semibold text-xs flex items-center justify-center shrink-0">
                  {sIdx + 1}
                </span>
                <span>{sec.title.replace(/^\d+[\.\)]\s*/, '')}</span>
              </h3>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-[#474542] leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-[#474542]">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {sec.table && (
                <div className="overflow-x-auto my-3 rounded-[12px] border border-[#e6e3dd]">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#f5f4f1] text-[#242322] border-b border-[#e6e3dd]">
                        {sec.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="p-3 font-semibold text-xs">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e6e3dd]">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#faf9f7]'}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="p-3 text-[#474542] leading-normal">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return null;
}

export function SEOContent({ slug, payload: explicitPayload }: SEOContentProps) {
  const contextPayload = useToolSeoPayload();
  const payload = explicitPayload || contextPayload;
  const [openFaqs, setOpenFaqs] = useState<Set<number>>(new Set([0, 1]));

  if (!payload?.tool) return null;

  const tool: ToolSEO = payload.tool;
  const schemas = payload.schemas;
  const completeFaqs = payload.completeFaqs;
  const deepDive = payload.deepDive;

  const toggleFaq = (index: number) => {
    setOpenFaqs((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  // Determine dynamic file terminology for contextual SEO
  const fileTerm =
    slug.includes('excel') || slug.includes('numbers')
      ? 'spreadsheet'
      : slug.includes('word') || slug.includes('pages') || slug.includes('markdown')
      ? 'document'
      : tool.category === 'image'
      ? 'image'
      : tool.category === 'pdf'
      ? 'PDF'
      : 'file';

  const isIWorkOfficeTool = [
    '/utility/numbers-to-excel',
    '/utility/pages-to-word',
  ].includes(slug);

  const iWorkOfficeCluster = [
    { name: 'Numbers to Excel Converter', slug: '/utility/numbers-to-excel', desc: 'Convert Apple Numbers spreadsheets to Microsoft Excel XLSX or CSV.' },
    { name: 'Pages to Word Converter', slug: '/utility/pages-to-word', desc: 'Convert Apple Pages files to editable Microsoft Word DOCX.' },
  ];

  // Contextual Workflow Internal Link Recommendations
  const relatedTools = isIWorkOfficeTool
    ? iWorkOfficeCluster
        .filter((item) => item.slug !== slug)
        .concat([
          { name: 'PDF to Excel Converter', slug: '/pdf/pdf-to-excel', desc: 'Extract PDF tables into Excel XLSX and CSV spreadsheets.' },
          { name: 'PDF to Word Converter', slug: '/pdf/pdf-to-word', desc: 'Convert PDF documents to editable Word DOCX locally.' },
        ])
    : slug.startsWith('/pdf/compress')
    ? [
        { name: 'Compress PDF (Custom Target)', slug: '/pdf/compress', desc: 'Choose custom 300KB, 500KB, or 1MB PDF targets.' },
        { name: 'Compress PDF to 100KB', slug: '/pdf/compress-to-100kb', desc: 'High compression for strict 100KB certificate uploads.' },
        { name: 'Compress PDF to 200KB', slug: '/pdf/compress-to-200kb', desc: 'Balanced 200KB target for admission and exam portals.' },
        { name: 'Merge PDF Files', slug: '/pdf/merge', desc: 'Combine multiple PDF documents into one.' },
        { name: 'Split PDF Pages', slug: '/pdf/split', desc: 'Extract specific pages into smaller files.' },
        { name: 'PDF to JPG / PNG', slug: '/pdf/to-image', desc: 'Export PDF pages as image files.' },
      ]
        .filter((t) => t.slug !== slug)
        .slice(0, 6)
    : tool.category === 'pdf'
    ? [
        { name: 'PDF to Excel Converter', slug: '/pdf/pdf-to-excel', desc: 'Extract PDF tables into Excel XLSX and CSV.' },
        { name: 'PDF to Word Converter', slug: '/pdf/pdf-to-word', desc: 'Convert PDF to editable Word DOCX locally.' },
        { name: 'Compress PDF to 200KB', slug: '/pdf/compress-to-200kb', desc: 'Reduce PDF file size for portal submissions.' },
        { name: 'Unlock User PDF Password', slug: '/pdf/remove-password', desc: 'Remove known passwords from statements locally.' },
        { name: 'Merge PDF Files', slug: '/pdf/merge', desc: 'Combine multiple PDF documents into one.' },
        { name: 'Split PDF Pages', slug: '/pdf/split', desc: 'Extract selected pages into a separate PDF.' },
      ].filter((t) => t.slug !== slug)
    : slug.includes('signature')
    ? [
        { name: 'Compress Image to 20KB', slug: '/image/compress-to-20kb', desc: 'Shrink photos & scans strictly below 20KB.' },
        { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', desc: 'Resize passport photos under 50KB.' },
        { name: 'SSC Photo Resizer', slug: '/tools/ssc-photo-resizer', desc: 'Resize photos for SSC exam portals.' },
        { name: 'PAN Card Photo Resizer', slug: '/tools/pan-card-photo-resizer', desc: '213×213 px & 444×205 px PAN photo/signature presets.' },
        { name: 'Passport Photo Maker', slug: '/image/passport-maker', desc: 'Crop passport photos cleanly in your browser.' },
      ].filter((t) => t.slug !== slug)
    : tool.category === 'image'
    ? [
        { name: 'Compress Image to 20KB', slug: '/image/compress-to-20kb', desc: 'Shrink signature & photo scans under 20KB.' },
        { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', desc: 'Shrink photo under 50KB for online forms.' },
        { name: 'Convert PNG to JPG Online', slug: '/image/png-to-jpg', desc: 'Convert PNG images to JPG with custom white fill.' },
        { name: 'Turn Pics to PDF Document', slug: '/image/pics-to-pdf', desc: 'Combine photos, scans, and receipts into PDF.' },
        { name: 'Passport Photo Maker', slug: '/image/passport-maker', desc: 'Prepare passport photos with standard presets.' },
      ].filter((t) => t.slug !== slug)
    : [
        { name: 'PDF & EXIF Metadata Remover', slug: '/utility/metadata-remover', desc: 'Scrub GPS coordinates, EXIF data, and PDF author tags.' },
        { name: 'Invoice & HRA Rent Receipt Maker', slug: '/utility/invoice-generator', desc: 'Generate monthly HRA receipts and invoices as vector PDFs.' },
        { name: 'Apple Pages to Word (DOCX)', slug: '/utility/pages-to-word', desc: 'Convert .pages documents into Word DOCX on Windows.' },
        { name: 'Exam Cutoff & Age Calculator', slug: '/utility/age-calculator', desc: 'Verify exact years, months, and days on form cutoff dates.' },
      ].filter((t) => t.slug !== slug);

  const recommendedArticles = getRelatedGuidesAndArticles(slug, tool.category);

  const cleanTitle = tool.title.split(/\||—|-/)[0].trim() || tool.title;

  const isFileTool =
    tool.category === 'pdf' ||
    tool.category === 'image' ||
    isIWorkOfficeTool ||
    [
      '/tools/ssc-photo-resizer',
      '/tools/signature-resizer-10-to-20kb',
      '/tools/upsc-photo-resizer',
      '/tools/neet-photo-resizer',
      '/tools/photo-name-date-generator',
      '/image/compress-to-50kb',
      '/tools/aadhaar-card-print',
      '/utility/pages-to-word',
      '/utility/numbers-to-excel',
      '/utility/metadata-remover',
    ].includes(slug);

  const isCalculator = slug.includes('calculator');

  return (
    <div className="w-full space-y-8 mt-8 pt-8 border-t border-[#e6e3dd] text-[#474542]">
      {/* Inject Structured Data JSON-LD Schemas */}
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          id={`json-ld-${slug.replace(/\//g, '-')}-${idx}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Tool Overview Card */}
      <section className="space-y-3 bg-[#f5f4f1] border border-[#e6e3dd] rounded-[14px] p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-[8px] bg-white text-[#242322] border border-[#e6e3dd] shrink-0">
            <BookOpen className="w-4 h-4 text-[#242322]" aria-hidden="true" />
          </div>
          <h2 className="fz-display text-lg sm:text-2xl text-[#242322]">
            About {cleanTitle}
          </h2>
        </div>
        <p className="text-sm text-[#374151] leading-relaxed">
          {tool.description}
        </p>
        {deepDive?.subheading && (
          <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
            {deepDive.subheading}
          </p>
        )}
      </section>

      {/* How-To Step-by-Step Guide */}
      <section className="space-y-4">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <h2 className="fz-display text-xl sm:text-2xl text-[#242322]">
            How to Use {cleanTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#4b5563]">
            {isFileTool
              ? `Follow these simple steps to process your ${fileTerm} securely on your device.`
              : isCalculator
              ? 'Follow these simple steps to get accurate calculations in seconds.'
              : `Follow these simple steps to use ${cleanTitle} directly in your browser.`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {tool.howToSteps.map((step, idx) => (
            <div
              key={idx}
              className="relative bg-[#f5f4f1] border border-[#e6e3dd] rounded-[14px] p-5 sm:p-6 space-y-3 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <div className="px-3 py-1 rounded-[6px] bg-[#242322] text-white font-semibold text-xs">
                  Step {idx + 1}
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-semibold text-[#242322]">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Comparison Table */}
      {tool.comparisonTable && (
        <section className="space-y-4">
          <div className="text-center max-w-2xl mx-auto space-y-1.5">
            <h2 className="fz-display text-xl sm:text-2xl text-[#242322]">
              Browser Processing vs Cloud Upload Tools
            </h2>
            <p className="text-xs sm:text-sm text-[#4b5563]">
              {isFileTool
                ? `See how FileZenith browser processing compares against standard cloud ${fileTerm} converters.`
                : 'See how FileZenith compares against standard online alternatives.'}
            </p>
          </div>

          <div className="overflow-x-auto rounded-[14px] border border-[#e6e3dd] bg-white">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#e6e3dd] bg-[#f5f4f1]">
                  <th className="p-3 sm:p-4 font-semibold text-[#242322]">Feature</th>
                  <th className="p-3 sm:p-4 font-semibold text-[#242322] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0" />
                    FileZenith
                  </th>
                  <th className="p-3 sm:p-4 font-medium text-[#4b5563]">
                    {isFileTool ? 'Standard Cloud Converters' : 'Other Online Tools'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6e3dd]">
                {tool.comparisonTable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#faf9f7]">
                    <td className="p-3 sm:p-4 font-semibold text-[#242322]">
                      {row.feature}
                    </td>
                    <td className="p-3 sm:p-4 font-semibold text-[#242322] bg-[#f5f4f1]">
                      {row.filezenith}
                    </td>
                    <td className="p-3 sm:p-4 text-[#5c5955]">
                      {row.standardCloud}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Comprehensive In-Depth Editorial Guide */}
      <ToolDeepDiveEditorial deepDive={deepDive} />

      {/* Frequently Asked Questions */}
      <section className="space-y-5">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <span className="fz-eyebrow block">Common Questions</span>
          <h2 className="fz-display text-2xl sm:text-3xl text-[#242322]">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-[#5c5955]">
            Everything you need to know about {tool.title} privacy, speed, and limits.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {completeFaqs.map((faq, idx) => {
            const isOpen = openFaqs.has(idx);
            return (
              <div
                key={idx}
                className={`rounded-[12px] border transition-colors overflow-hidden cursor-pointer ${
                  isOpen
                    ? 'border-[#d6d3ce] bg-[#f5f4f1]'
                    : 'border-[#e6e3dd] bg-white hover:border-[#d6d3ce]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-left gap-3 cursor-pointer select-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`text-xs sm:text-sm font-mono font-semibold shrink-0 ${isOpen ? 'text-[#242322]' : 'text-[#5c5955]'}`}>
                      Q{idx + 1}.
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-[#242322] leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`p-1.5 rounded-full shrink-0 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 bg-[#242322] text-white' : 'bg-[#f5f4f1] text-[#242322]'
                  }`}>
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </div>
                </button>

                <div
                  className={`px-4 pb-4 sm:px-5 sm:pb-5 text-sm text-[#474542] leading-relaxed pt-3 border-t border-[#e6e3dd] ${
                    isOpen ? 'block' : 'hidden'
                  }`}
                  aria-hidden={!isOpen}
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recommended Step-by-Step Guides & Articles */}
      {recommendedArticles.length > 0 && (
        <section className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#242322]" aria-hidden="true" />
              <h2 className="fz-display text-lg sm:text-2xl text-[#242322]">
                Recommended Step-by-Step Guides &amp; Articles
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
            {recommendedArticles.map((art, idx) => (
              <Link
                key={idx}
                href={art.url}
                className="p-4 sm:p-5 bg-white border border-[#e6e3dd] rounded-[14px] hover:border-[#242322] hover:shadow-[0_6px_18px_rgba(36,35,34,0.06)] transition-all group flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
                      {art.badge}
                    </span>
                    {art.readTime && (
                      <span className="text-xs font-medium text-[#5c5955] flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {art.readTime}
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-semibold text-[#242322] group-hover:underline line-clamp-2 leading-snug">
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

      {/* Related Tools Internal Links Section */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="fz-display text-lg sm:text-2xl text-[#242322]">
            Related Tools
          </h2>
          <Link href="/" prefetch={false} className="text-xs font-semibold text-[#242322] hover:underline flex items-center gap-1">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {relatedTools.map((rel, idx) => (
            <Link
              key={idx}
              href={rel.slug}
              className="p-4 sm:p-5 bg-[#f5f4f1] border border-[#e6e3dd] rounded-[14px] hover:bg-white hover:border-[#242322] transition-all group flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <span className="text-sm font-semibold text-[#242322] group-hover:underline block leading-snug">
                  {rel.name}
                </span>
                <p className="text-xs text-[#474542] leading-relaxed">
                  {rel.desc}
                </p>
              </div>
              <div className="pt-2 flex items-center text-xs font-semibold text-[#242322]">
                <span>Open Tool &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

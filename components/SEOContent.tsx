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
  if (slug === '/pdf/compress' || slug === '/pdf/compress-to-200kb') {
    return [
      {
        title: 'How to Compress PDF to 200KB Online (Without Blurry Text)',
        desc: 'Complete walkthrough to hit under 200KB for UPSC, SSC, and visa portals.',
        url: '/blog/how-to-compress-pdf-to-200kb-online',
        badge: 'Blog Guide',
        readTime: '5 min read',
        type: 'blog'
      },
      {
        title: 'Compress PDF Without Losing Quality: 4 Pro Tricks',
        desc: 'Preserve crisp text while slashing file sizes up to 80%.',
        url: '/blog/compress-pdf-without-losing-quality',
        badge: 'Pro Tips',
        readTime: '4 min read',
        type: 'blog'
      },
      {
        title: 'SSC CGL/CHSL PDF 200KB Preset',
        desc: 'Pre-configured compression target for Staff Selection Commission.',
        url: '/pdf/compress-to-200kb',
        badge: 'Official Preset',
        readTime: 'Direct Tool',
        type: 'preset'
      },
      {
        title: 'How to Convert Scanned PDF to Editable Word',
        desc: 'Turn locked scans into editable DOCX without formatting loss.',
        url: '/blog/how-to-convert-scanned-pdf-to-editable-word',
        badge: 'Tutorial',
        readTime: '6 min read',
        type: 'blog'
      }
    ];
  }

  if (slug === '/pdf/pdf-to-excel') {
    return [
      {
        title: 'How to Convert PDF to Excel Free Online (Without Losing Formatting)',
        desc: 'Complete walkthrough to convert bank statements, invoices, and tables to clean Excel spreadsheets.',
        url: '/blog/how-to-convert-pdf-to-excel-spreadsheet-free',
        badge: 'Excel Guide',
        readTime: '6 min read',
        type: 'blog',
      },
      {
        title: 'How to Remove Password from PDF Permanently',
        desc: 'Unlock password-protected bank statements and payslips for instant table extraction.',
        url: '/blog/how-to-remove-password-from-pdf',
        badge: 'Security',
        readTime: '5 min read',
        type: 'blog',
      },
      {
        title: 'How to Convert Scanned PDF to Editable Word',
        desc: 'Step-by-step guide to extract and format text from image-only scans with zero data leakage.',
        url: '/blog/how-to-convert-scanned-pdf-to-editable-word',
        badge: 'Featured',
        readTime: '6 min read',
        type: 'blog',
      },
    ];
  }

  if (slug === '/pdf/pdf-to-word' || slug === '/pdf/word-to-pdf' || slug === '/pdf/ocr') {
    return [
      {
        title: 'How to Convert Scanned PDF to Editable Word',
        desc: 'Step-by-step guide to convert scanned PDFs into DOCX with zero formatting loss.',
        url: '/blog/how-to-convert-scanned-pdf-to-editable-word',
        badge: 'Featured',
        readTime: '6 min read',
        type: 'blog'
      },
      {
        title: 'How to Remove Password from PDF Permanently',
        desc: 'Unlock payslips, bank statements, and tax returns for easy editing.',
        url: '/blog/how-to-remove-password-from-pdf',
        badge: 'Security',
        readTime: '5 min read',
        type: 'blog'
      },
      {
        title: 'How to Compress PDF to 200KB Online',
        desc: 'Shrink your converted documents for email attachments and portal uploads.',
        url: '/blog/how-to-compress-pdf-to-200kb-online',
        badge: 'PDF Guide',
        readTime: '5 min read',
        type: 'blog'
      },
      {
        title: 'Word to PDF Converter',
        desc: 'Convert edited Word files back into secure, polished PDF documents.',
        url: '/pdf/word-to-pdf',
        badge: 'Tool',
        readTime: 'Free',
        type: 'preset'
      }
    ];
  }

  if (slug === '/pdf/remove-password' || slug === '/pdf/protect') {
    return [
      {
        title: 'How to Remove Password from Bank Statements & Payslips',
        desc: 'Permanently decrypt protected PDF files safely in your browser.',
        url: '/blog/how-to-remove-password-from-pdf',
        badge: 'Security Guide',
        readTime: '5 min read',
        type: 'blog'
      },
      {
        title: 'How to Convert Scanned PDF to Editable Word',
        desc: 'Turn unlocked documents into fully editable Word documents.',
        url: '/blog/how-to-convert-scanned-pdf-to-editable-word',
        badge: 'Guide',
        readTime: '6 min read',
        type: 'blog'
      },
      {
        title: 'How to Compress PDF to 200KB Online',
        desc: 'Shrink bank statements and documents for mortgage and loan portal uploads.',
        url: '/blog/how-to-compress-pdf-to-200kb-online',
        badge: 'Guide',
        readTime: '5 min read',
        type: 'blog'
      },
      {
        title: 'Merge PDF Files Free',
        desc: 'Combine 6 months of bank statements into one clean master PDF.',
        url: '/pdf/merge',
        badge: 'Tool',
        readTime: 'Free',
        type: 'preset'
      }
    ];
  }

  if (category === 'pdf') {
    return [
      {
        title: 'How to Compress PDF to 200KB Online Free',
        desc: 'Shrink documents for online application forms without blurry text.',
        url: '/blog/how-to-compress-pdf-to-200kb-online',
        badge: 'Top Guide',
        readTime: '5 min read',
        type: 'blog'
      },
      {
        title: 'How to Convert Scanned PDF to Editable Word',
        desc: 'Extract and edit scanned text in Microsoft Word with OCR.',
        url: '/blog/how-to-convert-scanned-pdf-to-editable-word',
        badge: 'Guide',
        readTime: '6 min read',
        type: 'blog'
      },
      {
        title: 'How to Merge Multiple PDF Files Free',
        desc: 'Combine multiple PDF pages and certificates into one organized file.',
        url: '/blog/how-to-merge-pdf-files-free',
        badge: 'Tutorial',
        readTime: '4 min read',
        type: 'blog'
      },
      {
        title: 'How to Remove Password from PDF Permanently',
        desc: 'Safely unlock encrypted bank statements and salary slips in browser.',
        url: '/blog/how-to-remove-password-from-pdf',
        badge: 'Security',
        readTime: '5 min read',
        type: 'blog'
      }
    ];
  }

  if (slug === '/image/passport-maker' || slug === '/image/passport-photo-maker' || slug.includes('passport') || slug.includes('exam')) {
    return [
      {
        title: 'The Ultimate Passport Size Photo Maker Guide',
        desc: 'Official dimensions (2x2", 3.5x4.5cm), white background rules, and form specs.',
        url: '/blog/passport-size-photo-maker-guide',
        badge: 'Official Specs',
        readTime: '6 min read',
        type: 'blog'
      },
      {
        title: 'How to Remove Background from Image Free in HD',
        desc: 'Get transparent or pure white backgrounds without watermarks.',
        url: '/blog/how-to-remove-background-from-image-free',
        badge: 'HD Cutout',
        readTime: '5 min read',
        type: 'blog'
      },
      {
        title: 'SSC Photo Size & Specification Guide',
        desc: 'Staff Selection Commission official photo dimensions and file limits.',
        url: '/blog/ssc-photo-size-requirements',
        badge: 'Exam Guide',
        readTime: '4 min read',
        type: 'guide'
      },
      {
        title: 'UPSC Online Application Photo Specs',
        desc: 'Union Public Service Commission photo and signature requirements.',
        url: '/blog/upsc-photo-size-requirements',
        badge: 'Exam Guide',
        readTime: '4 min read',
        type: 'guide'
      }
    ];
  }

  if (slug === '/image/greeting-card-maker') {
    return [
      {
        title: 'Free Polaroid & Vintage Memory Card Maker',
        desc: 'Turn couple memories & snapshots into vintage Polaroid prints with date stamps.',
        url: '/image/polaroid-maker',
        badge: 'Top Creative Tool',
        readTime: 'Free Tool',
        type: 'preset'
      },
      {
        title: 'Pics to PDF (Photos to High-Res PDF Album)',
        desc: 'Combine romantic vacation photos and photo albums into an uncompressed PDF.',
        url: '/image/pics-to-pdf',
        badge: 'Photo Studio',
        readTime: 'Free Tool',
        type: 'preset'
      },
      {
        title: 'Printable Habit Tracker & Goal Planner PDF',
        desc: 'Design daily gratitude, couple milestone trackers, and 30-day goal grids.',
        url: '/pdf/habit-tracker-planner',
        badge: 'Printable A4',
        readTime: 'Free Tool',
        type: 'preset'
      },
      {
        title: 'AI Background Remover (Free HD Cutouts)',
        desc: 'Extract clean portrait silhouettes of couples for custom card designs.',
        url: '/image/remove-background',
        badge: 'AI Studio',
        readTime: 'Free Tool',
        type: 'preset'
      }
    ];
  }

  if (slug === '/image/polaroid-maker') {
    return [
      {
        title: 'Free Printable Greeting & Love Card Maker',
        desc: 'Design folding bi-fold A4 greeting cards with romantic vows and personal photos.',
        url: '/image/greeting-card-maker',
        badge: 'Trending Studio',
        readTime: 'Free Tool',
        type: 'preset'
      },
      {
        title: 'Free Image Cropper & Aspect Ratio Tool',
        desc: 'Crop photos into perfect 1:1 squares for authentic vintage Polaroid framing.',
        url: '/image/crop',
        badge: 'Image Studio',
        readTime: 'Free Tool',
        type: 'preset'
      },
      {
        title: 'Pics to PDF (Photo Scrapbook Generator)',
        desc: 'Compile memory prints and photobooth strips into a printable keepsake booklet.',
        url: '/image/pics-to-pdf',
        badge: 'Keepsake Book',
        readTime: 'Free Tool',
        type: 'preset'
      },
      {
        title: 'AI Background Remover (HD Cutout)',
        desc: 'Create aesthetic floating transparent cutouts for custom retro collages.',
        url: '/image/remove-background',
        badge: 'AI Cutout',
        readTime: 'Free Tool',
        type: 'preset'
      }
    ];
  }

  if (slug === '/pdf/habit-tracker-planner') {
    return [
      {
        title: 'How to Create a Printable Habit Tracker PDF (A4 & Letter)',
        desc: 'Comprehensive guide to designing, personalizing, and printing 300 DPI vector habit planners.',
        url: '/blog/how-to-create-printable-habit-tracker-planner-pdf',
        badge: 'Top Guide',
        readTime: '5 min read',
        type: 'blog'
      },
      {
        title: 'Free Printable Greeting & Love Card Maker',
        desc: 'Celebrate habit streaks and goal milestones with printable folding gift cards.',
        url: '/image/greeting-card-maker',
        badge: 'Printable A4',
        readTime: 'Free Tool',
        type: 'preset'
      },
      {
        title: 'Free Invoice & Rent Receipt Generator',
        desc: 'Instant vector PDF receipts for HRA tax exemption and financial tracking.',
        url: '/utility/invoice-generator',
        badge: 'Finance Tool',
        readTime: 'Free Tool',
        type: 'preset'
      },
      {
        title: 'Merge PDF Files Free',
        desc: 'Combine 12 monthly habit tracker sheets into an all-in-one yearly goal journal.',
        url: '/pdf/merge',
        badge: 'PDF Tool',
        readTime: 'Free Tool',
        type: 'preset'
      },
      {
        title: 'Compress PDF to 200KB Online',
        desc: 'Shrink digital journals and planner files for cloud backups and email.',
        url: '/blog/how-to-compress-pdf-to-200kb-online',
        badge: 'PDF Guide',
        readTime: '5 min read',
        type: 'blog'
      }
    ];
  }

  if (slug === '/image/remove-background') {
    return [
      {
        title: 'How to Remove Background from Image Free in HD',
        desc: 'Neural AI edge detection in browser with zero watermarks or credit limits.',
        url: '/blog/how-to-remove-background-from-image-free',
        badge: 'Featured',
        readTime: '5 min read',
        type: 'blog'
      },
      {
        title: 'The Ultimate Passport Size Photo Maker Guide',
        desc: 'Create compliant white background headshots for visa and job portals.',
        url: '/blog/passport-size-photo-maker-guide',
        badge: 'Guide',
        readTime: '6 min read',
        type: 'blog'
      },
      {
        title: 'How to Resize Signature Online for Govt Portals',
        desc: 'Clean up and format digital signatures for exam applications.',
        url: '/blog/how-to-resize-signature-online',
        badge: 'Guide',
        readTime: '4 min read',
        type: 'blog'
      },
      {
        title: 'JPEG vs PNG for Online Applications: Which to Pick',
        desc: 'Understand compression and format compliance for government forms.',
        url: '/blog/jpeg-vs-png-for-online-forms',
        badge: 'Knowledge',
        readTime: '3 min read',
        type: 'guide'
      }
    ];
  }

  if (slug === '/image/compress' || slug.includes('compress-to') || slug === '/image/resize-signature') {
    return [
      {
        title: 'How to Compress Image to Under 20KB for Portals',
        desc: 'Step-by-step canvas compression for signatures and small headshots.',
        url: '/blog/how-to-compress-image-to-20kb',
        badge: 'Guide',
        readTime: '4 min read',
        type: 'blog'
      },
      {
        title: 'How to Compress Image to 50KB Without Blur',
        desc: 'Balance pixel clarity and file weight for state PSC and police exams.',
        url: '/blog/how-to-compress-image-to-50kb',
        badge: 'Guide',
        readTime: '4 min read',
        type: 'blog'
      },
      {
        title: 'The Ultimate Passport Size Photo Maker Guide',
        desc: 'Biometric dimensions, background color, and printing grids.',
        url: '/blog/passport-size-photo-maker-guide',
        badge: 'Featured',
        readTime: '6 min read',
        type: 'blog'
      },
      {
        title: 'Photo Dimensions vs File Size Explained',
        desc: 'Understand DPI, resolution, and JPEG quality quantization.',
        url: '/blog/photo-size-and-file-size-explained',
        badge: 'Explainer',
        readTime: '3 min read',
        type: 'guide'
      }
    ];
  }

  if (category === 'image') {
    return [
      {
        title: 'The Ultimate Passport Size Photo Maker Guide',
        desc: 'Official photo standards for US Visa, Schengen, India, and exams.',
        url: '/blog/passport-size-photo-maker-guide',
        badge: 'Top Guide',
        readTime: '6 min read',
        type: 'blog'
      },
      {
        title: 'How to Remove Background from Image Free in HD',
        desc: 'In-browser AI background removal with transparent PNG output.',
        url: '/blog/how-to-remove-background-from-image-free',
        badge: 'AI Cutout',
        readTime: '5 min read',
        type: 'blog'
      },
      {
        title: 'How to Compress Image to 20KB Online',
        desc: 'Reduce signatures and thumbnails below strict application limits.',
        url: '/blog/how-to-compress-image-to-20kb',
        badge: 'Guide',
        readTime: '4 min read',
        type: 'blog'
      },
      {
        title: 'How to Resize Signature Online',
        desc: 'Crop, enhance contrast, and scale signature files for exams.',
        url: '/blog/how-to-resize-signature-online',
        badge: 'Guide',
        readTime: '4 min read',
        type: 'blog'
      }
    ];
  }

  return [
    {
      title: 'How to Calculate Home & Car Loan EMI Accurately',
      desc: 'Understand principal reduction, amortization schedules, and prepayments.',
      url: '/blog/emi-calculator-guide',
      badge: 'Financial Guide',
      readTime: '4 min read',
      type: 'blog'
    },
    {
      title: 'Calculate Exact Age for Competitive Exam Eligibility',
      desc: 'Determine cut-off date eligibility for UPSC, SSC, and state tests.',
      url: '/blog/age-calculator-india',
      badge: 'Exam Guide',
      readTime: '4 min read',
      type: 'blog'
    },
    {
      title: 'Free Vector QR Code Generator',
      desc: 'Generate high-resolution SVG and PNG QR codes with zero expiration.',
      url: '/utility/qr-generator',
      badge: 'Popular Tool',
      readTime: 'Free',
      type: 'preset'
    },
    {
      title: 'Word Counter & Keyword Density Analyzer',
      desc: 'Check word counts, character lengths, and reading time in real-time.',
      url: '/utility/word-counter',
      badge: 'SEO Tool',
      readTime: 'Free',
      type: 'preset'
    }
  ];
}

// In-Depth Authoritative Guide & Technical Reference (800+ Words for Superior SEO & E-E-A-T)
function ToolDeepDiveEditorial({ deepDive }: { deepDive: ToolDeepDive | null }) {

  if (deepDive) {
    return (
      <section className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-2xs space-y-6 text-slate-700">
        <div className="border-b border-slate-100 pb-4 space-y-1">
          <div className="flex items-center gap-2 text-indigo-600 text-xs font-black uppercase tracking-wider">
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{deepDive.badge}</span>
          </div>
          <h2 className="text-lg sm:text-2xl font-black text-slate-900 leading-snug">
            {deepDive.heading}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
            {deepDive.subheading}
          </p>
        </div>

        <div className="space-y-6 text-xs sm:text-sm leading-relaxed font-medium">
          {deepDive.sections.map((sec, sIdx) => (
            <div key={sIdx} className="space-y-2.5">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 font-black text-xs flex items-center justify-center shrink-0">
                  {sIdx + 1}
                </span>
                <span>{sec.title.replace(/^\d+[\.\)]\s*/, '')}</span>
              </h3>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-slate-600 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {sec.table && (
                <div className="overflow-x-auto my-3 rounded-2xl border border-slate-200 shadow-2xs">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-900 border-b border-slate-200">
                        {sec.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="p-3 font-black uppercase text-[10px] tracking-wider">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="p-3 text-slate-700 leading-normal font-medium">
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
    '/utility/excel-to-numbers',
    '/utility/numbers-to-excel',
    '/utility/word-to-pages',
    '/utility/pages-to-word',
  ].includes(slug);

  const iWorkOfficeCluster = [
    { name: 'Excel to Numbers Converter', slug: '/utility/excel-to-numbers', desc: 'Convert XLSX/CSV workbooks into Apple Numbers packages.' },
    { name: 'Numbers to Excel Converter', slug: '/utility/numbers-to-excel', desc: 'Convert Apple Numbers spreadsheets to Microsoft Excel XLSX.' },
    { name: 'Word to Pages Converter', slug: '/utility/word-to-pages', desc: 'Convert Word DOCX documents to Apple Pages packages.' },
    { name: 'Pages to Word Converter', slug: '/utility/pages-to-word', desc: 'Convert Apple Pages files to editable Microsoft Word DOCX.' },
  ];

  // Contextual Workflow Internal Link Recommendations
  const relatedTools = isIWorkOfficeTool
    ? iWorkOfficeCluster
        .filter((item) => item.slug !== slug)
        .concat([
          { name: 'PDF to Excel Converter', slug: '/pdf/pdf-to-excel', desc: 'Extract PDF tables into formula-ready Excel XLSX spreadsheets.' },
          { name: 'JSON Formatter & CSV Converter', slug: '/utility/json-formatter', desc: 'Convert spreadsheets and tabular records instantly.' },
        ])
    : slug.startsWith('/pdf/compress')
    ? [
        { name: 'Compress PDF to 100KB', slug: '/pdf/compress-to-100kb', desc: 'High compression for strict 100KB certificate uploads.' },
        { name: 'Compress PDF to 200KB', slug: '/pdf/compress-to-200kb', desc: 'Balanced 200KB target for job & admission portals.' },
        { name: 'Compress PDF to 300KB', slug: '/pdf/compress-to-300kb', desc: 'UPSC OTR & court e-filing 300KB target.' },
        { name: 'Compress PDF to 500KB', slug: '/pdf/compress-to-500kb', desc: 'Passport & university 500KB document target.' },
        { name: 'Merge PDF Files Free', slug: '/pdf/merge', desc: 'Combine multiple PDF documents into one.' },
        { name: 'Split PDF Pages', slug: '/pdf/split', desc: 'Extract specific pages into smaller files.' },
        { name: 'PDF to JPG / PNG', slug: '/pdf/to-image', desc: 'Export PDF pages as crisp image files.' },
      ]
        .filter((t) => t.slug !== slug)
        .slice(0, 6)
    : tool.category === 'pdf'
    ? [
        { name: 'PDF to Excel Converter', slug: '/pdf/pdf-to-excel', desc: 'Extract PDF tables into formula-ready Excel XLSX & CSV.' },
        { name: 'PDF to Word Converter', slug: '/pdf/pdf-to-word', desc: 'Convert PDF to editable Word DOCX locally.' },
        { name: 'Compress PDF Online (Under 200KB)', slug: '/pdf/compress-to-200kb', desc: 'Reduce PDF file size for portal submissions.' },
        { name: 'Unlock User PDF Password', slug: '/pdf/remove-password', desc: 'Remove known passwords from statements locally.' },
        { name: 'Merge PDF Files Free', slug: '/pdf/merge', desc: 'Combine multiple PDF documents into one.' },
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
        { name: 'Convert PNG to JPG Online', slug: '/image/png-to-jpg', desc: 'Bulk convert PNG images to JPG with custom fill.' },
        { name: 'Turn Pics to PDF Document', slug: '/image/pics-to-pdf', desc: 'Combine photos, scans, and receipts into PDF.' },
        { name: 'Passport Photo Maker', slug: '/image/passport-maker', desc: 'Prepare passport photos with standard presets.' },
      ].filter((t) => t.slug !== slug)
    : tool.category === 'social'
    ? [
        { name: 'YouTube Thumbnail Downloader', slug: '/social/youtube-thumbnail-downloader', desc: 'Save HD 1280×720 video cover thumbnails.' },
        { name: 'YouTube Tag Extractor', slug: '/social/youtube-tag-extractor', desc: 'Inspect public keywords on YouTube URLs.' },
        { name: 'WhatsApp Direct Chat', slug: '/social/whatsapp-direct-chat', desc: 'Message unsaved phone numbers directly.' },
        { name: 'Instagram Caption Copier', slug: '/social/instagram-caption-copier', desc: 'Preserve clean Instagram line breaks.' },
        { name: 'Text Repeater Tool', slug: '/utility/text-repeater', desc: 'Repeat phrases or lines up to 10,000 times.' },
      ].filter((t) => t.slug !== slug)
    : [
        { name: 'Word Counter & Density Analyzer', slug: '/utility/word-counter', desc: 'Count words, characters, and reading speed locally.' },
        { name: 'Text Repeater Tool', slug: '/utility/text-repeater', desc: 'Repeat words, lines, or phrases up to 10,000 times.' },
        { name: 'Text Case Converter', slug: '/utility/case-converter', desc: 'Switch between Title Case, UPPERCASE, and snake_case.' },
        { name: 'Free Vector QR Code Generator', slug: '/utility/qr-generator', desc: 'Create SVG/PNG QR codes with custom logos.' },
        { name: 'JSON Formatter & CSV Converter', slug: '/utility/json-formatter', desc: 'Validate, format, and convert JSON arrays to CSV/YAML.' },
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
      '/utility/word-to-pages',
      '/utility/numbers-to-excel',
      '/utility/excel-to-numbers',
      '/utility/markdown-editor',
      '/utility/base64',
      '/utility/json-formatter',
    ].includes(slug);

  const isCalculator =
    slug.includes('calculator') ||
    [
      '/utility/cgpa-to-percentage',
      '/utility/percentage-calculator',
      '/utility/number-to-words',
    ].includes(slug);

  return (
    <div className="w-full space-y-6 sm:space-y-10 mt-6 sm:mt-12 pt-6 sm:pt-10 border-t border-slate-200/80 text-slate-700">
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
      <section className="space-y-3 bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-2xs">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 shrink-0">
            <Sparkles className="w-4 h-4 text-indigo-600" />
          </div>
          <h2 className="text-base sm:text-2xl font-black text-slate-900">
            About {cleanTitle}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
          {tool.description}
        </p>
        {deepDive?.subheading && (
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
            {deepDive.subheading}
          </p>
        )}
      </section>

      {/* How-To Step-by-Step Guide */}
      <section className="space-y-4">
        <div className="text-center max-w-2xl mx-auto space-y-1 sm:space-y-2">
          <h2 className="text-lg sm:text-2xl font-black text-slate-900">
            How to Use {cleanTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            {isFileTool
              ? `Follow these simple steps to process your ${fileTerm} securely on your device.`
              : isCalculator
              ? 'Follow these simple steps to get accurate calculations in seconds.'
              : `Follow these simple steps to use ${cleanTitle} directly in your browser.`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6">
          {tool.howToSteps.map((step, idx) => (
            <div
              key={idx}
              className="relative bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xs hover:shadow-md transition-all space-y-2.5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <div className="px-3 py-1 rounded-xl bg-indigo-600 text-white font-black text-xs shadow-xs">
                  Step {idx + 1}
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-black text-slate-900">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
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
          <div className="text-center max-w-2xl mx-auto space-y-1 sm:space-y-2">
            <h2 className="text-lg sm:text-2xl font-black text-slate-900">
              Why Choose FileZenith?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              {isFileTool
                ? `See how FileZenith browser processing compares against standard cloud ${fileTerm} converters.`
                : 'See how FileZenith compares against standard online alternatives.'}
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-2xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="p-3 sm:p-4 font-black text-slate-900">Feature</th>
                  <th className="p-3 sm:p-4 font-black text-indigo-700 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    FileZenith
                  </th>
                  <th className="p-3 sm:p-4 font-bold text-slate-500">
                    {isFileTool ? 'Standard Cloud Converters' : 'Other Online Tools'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tool.comparisonTable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60">
                    <td className="p-3 sm:p-4 font-extrabold text-slate-900">
                      {row.feature}
                    </td>
                    <td className="p-3 sm:p-4 font-extrabold text-emerald-700 bg-emerald-50/30">
                      {row.omnitool}
                    </td>
                    <td className="p-3 sm:p-4 text-slate-500 font-medium">
                      {row.standardCloud}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Comprehensive In-Depth Editorial Guide (800+ Words for Superior SEO & E-E-A-T) */}
      <ToolDeepDiveEditorial deepDive={deepDive} />

      {/* Frequently Asked Questions (People Also Ask Targeted) — Compulsory 8+ FAQs */}
      <section className="space-y-4 sm:space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-1.5 sm:space-y-2">
          <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Everything you need to know about {tool.title} privacy, speed, and limits.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-2.5 sm:space-y-3">
          {completeFaqs.map((faq, idx) => {
            const isOpen = openFaqs.has(idx);
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-150 overflow-hidden cursor-pointer ${
                  isOpen
                    ? 'border-indigo-300 bg-indigo-50/20 shadow-2xs ring-1 ring-indigo-200/40'
                    : 'border-slate-200/80 bg-white hover:bg-slate-50/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-3.5 sm:p-5 flex items-center justify-between text-left gap-3 cursor-pointer select-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`text-xs sm:text-sm font-black shrink-0 ${isOpen ? 'text-indigo-700' : 'text-slate-600'}`}>
                      Q{idx + 1}.
                    </span>
                    <span className="text-xs sm:text-base font-extrabold text-slate-900 leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`p-1.5 rounded-full shrink-0 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </div>
                </button>

                <div
                  className={`px-3.5 pb-3.5 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium pt-2 border-t border-indigo-100/60 ${
                    isOpen ? 'block' : 'hidden'
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className="pl-3.5 sm:pl-5 border-l-2 border-indigo-400/80">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recommended Step-by-Step Guides & Articles */}
      {recommendedArticles.length > 0 && (
        <section className="space-y-4 sm:space-y-6 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-xl bg-rose-50 text-rose-600 border border-rose-100 shrink-0">
                <BookOpen className="w-4 h-4 text-rose-600" />
              </div>
              <h2 className="text-base sm:text-2xl font-black text-slate-900">
                Recommended Step-by-Step Guides & Articles
              </h2>
            </div>
            <Link
              href="/blog"
              prefetch={false}
              className="text-xs font-black text-rose-600 hover:text-rose-800 flex items-center gap-1"
            >
              <span>All Guides</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {recommendedArticles.map((art, idx) => (
              <Link
                key={idx}
                href={art.url}
                className="p-3.5 sm:p-5 bg-white border border-slate-200/90 rounded-2xl shadow-2xs hover:border-rose-300 hover:shadow-md transition-all group flex flex-col justify-between space-y-3 active:scale-[0.99]"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 group-hover:bg-rose-50 group-hover:text-rose-700 transition-colors">
                      {art.badge}
                    </span>
                    {art.readTime && (
                      <span className="text-[10px] font-semibold text-slate-600 flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {art.readTime}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xs sm:text-sm font-black text-slate-900 group-hover:text-rose-600 transition-colors line-clamp-2 leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium line-clamp-2 leading-relaxed">
                    {art.desc}
                  </p>
                </div>
                <div className="pt-2 flex items-center text-[10px] font-black text-rose-600 group-hover:underline">
                  <span>Read Full Guide &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related Tools Internal Links Section */}
      <section className="space-y-4 sm:space-y-6 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-2xl font-black text-slate-900">
            Explore Related FileZenith Tools
          </h2>
          <Link href="/" prefetch={false} className="text-xs font-black text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {relatedTools.map((rel, idx) => (
            <Link
              key={idx}
              href={rel.slug}
              className="p-3.5 sm:p-5 bg-white border border-slate-200/90 rounded-2xl shadow-2xs hover:border-indigo-300 hover:shadow-md transition-all group flex flex-col justify-between space-y-3 active:scale-[0.99]"
            >
              <div className="space-y-1.5">
                <span className="text-xs font-black text-indigo-700 group-hover:underline block leading-snug">
                  {rel.name}
                </span>
                <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                  {rel.desc}
                </p>
              </div>
              <div className="pt-2 flex items-center text-[10px] font-black text-slate-600 group-hover:text-indigo-700">
                <span>Use Tool Now &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

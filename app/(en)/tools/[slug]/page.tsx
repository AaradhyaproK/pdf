import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PRESET_REGISTRY } from '@/lib/presets-data';
import { normalizeTitle, metadataTitle, stripBrandSuffix } from '@/lib/seo-title';
import { ExamResizerStudio } from '@/components/tools/ExamResizerStudio';
import { AdSlot } from '@/components/AdSlot';
import {
  ChevronRight,
  ShieldCheck,
  Sparkles,
  FileCheck,
  HelpCircle,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
  Lock,
  Table,
  ExternalLink,
  Info,
  Check,
  X as XIcon,
  BookOpen,
} from 'lucide-react';
import { TOOL_DEEP_DIVES } from '@/lib/tool-deep-dives';
import { getRegionalAlternates } from '@/lib/regional-pages';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-static';
export const dynamicParams = false;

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

export async function generateStaticParams() {
  return Object.keys(PRESET_REGISTRY)
    .filter((slug) => !CONSOLIDATED_PRESET_SLUGS.has(slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const preset = PRESET_REGISTRY[slug];

  if (!preset) return {};

  const siteUrl = 'https://www.filezenith.com';
  const url = `${siteUrl}/tools/${slug}`;

  const ogImageUrl = `${siteUrl}/api/og?title=${encodeURIComponent(preset.h1)}&category=${encodeURIComponent('Govt Exam Tools')}&desc=${encodeURIComponent(preset.shortDescription)}&badge=${encodeURIComponent(preset.targetSize + ' Compliant')}`;

  const cleanTitle = stripBrandSuffix(preset.metaTitle || preset.title);

  const regionalLanguages = getRegionalAlternates(`/tools/${slug}`, siteUrl);

  return {
    title: metadataTitle(cleanTitle),
    description: preset.metaDescription,
    keywords: preset.keywords,
    alternates: {
      canonical: url,
      ...(regionalLanguages ? { languages: regionalLanguages } : {}),
    },
    openGraph: {
      title: normalizeTitle(cleanTitle),
      description: preset.metaDescription,
      url: url,
      siteName: 'FileZenith',
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: preset.h1,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: normalizeTitle(cleanTitle),
      description: preset.metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function ToolPresetPage({ params }: PageProps) {
  const { slug } = await params;
  const preset = PRESET_REGISTRY[slug];

  if (!preset) {
    notFound();
  }

  const siteUrl = 'https://www.filezenith.com';
  const url = `${siteUrl}/tools/${slug}`;

  // 1. WebApplication Schema
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: preset.h1,
    url: url,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      price: '0.00',
      priceCurrency: 'USD',
    },
    browserRequirements: 'Requires JavaScript. Requires HTML5 Canvas support.',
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
        name: 'Govt Job Tools',
        item: `${siteUrl}/govt-job-tools`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: preset.portalName,
        item: url,
      },
    ],
  };

  // 3. HowTo Schema
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How to resize photo for ${preset.portalName}`,
    description: preset.shortDescription,
    step: preset.instructions.map((inst, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: `Step ${idx + 1}`,
      text: inst,
    })),
  };

  // 4. FAQPage Schema
  const fullSlug = `/tools/${slug}`;
  const deepDive = TOOL_DEEP_DIVES[fullSlug];
  const activeFaqs = deepDive?.faqs?.length ? deepDive.faqs : preset.faq;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: activeFaqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-[#faf9f7] py-8 px-4 sm:px-6 lg:px-8 text-[#242322]">
      {/* Inject JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Breadcrumbs Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#5c5955]">
          <Link href="/" className="hover:text-[#242322] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#5c5955]" aria-hidden="true" />
          <Link href="/govt-job-tools" className="hover:text-[#242322] transition-colors">
            Govt Job Tools
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#5c5955]" aria-hidden="true" />
          <span className="text-[#242322] font-semibold truncate">{preset.portalName}</span>
        </nav>

        {/* Page Hero Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#e6e3dd] text-[#242322] font-medium text-xs">
            <Lock className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
            <span>100% Client-Side Private Tool · Zero Server Uploads</span>
          </div>
          <span className="fz-eyebrow block">Official Exam &amp; Portal Preset</span>
          <h1 className="fz-display text-3xl sm:text-5xl text-[#242322] leading-[1.08]">
            {preset.h1}
          </h1>
          <p className="text-sm sm:text-base text-[#474542] leading-relaxed max-w-3xl">
            {preset.shortDescription} {preset.longDescription}
          </p>
        </div>

        {/* Top Header Leaderboard Ad Slot */}
        <div className="w-full">
          <AdSlot slotType="header-leaderboard" />
        </div>

        {/* 2-Column Responsive Layout (Main Studio + Sticky Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Content Area (8 Cols) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Interactive Studio Component */}
            <ExamResizerStudio {...preset} />

            {/* Post-Download Ad Slot */}
            <div className="w-full pt-12 sm:pt-14 border-t border-[#e6e3dd]">
              <AdSlot slotType="post-download" />
            </div>

            {/* Preset-Specific Validation Summary */}
            <section className="bg-white p-6 sm:p-8 rounded-[14px] border border-[#e6e3dd] space-y-4">
              <div className="flex items-center justify-between border-b border-[#e6e3dd] pb-3">
                <div className="flex items-center gap-2">
                  <Table className="w-5 h-5 text-[#242322]" aria-hidden="true" />
                  <h2 className="fz-display text-lg sm:text-xl text-[#242322]">
                    {preset.portalName} Upload Parameters &amp; Validation Rules
                  </h2>
                </div>
                <span className="text-xs font-medium bg-[#f5f4f1] text-[#5c5955] px-2.5 py-0.5 rounded-full border border-[#e6e3dd]">
                  {preset.lastVerifiedDate}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#e6e3dd] text-[#242322] font-semibold bg-[#f5f4f1]">
                      <th className="p-3">Check Parameter</th>
                      <th className="p-3">{preset.portalName} Requirement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e6e3dd] text-[#474542]">
                    <tr>
                      <td className="p-3 font-semibold text-[#242322]">Target Byte Range</td>
                      <td className="p-3 text-[#242322] font-semibold">{preset.targetSize} (Min: {preset.minimumSize || '10 KB'} / Max: {preset.maximumSize || '50 KB'})</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-[#242322]">Pixel / Physical Dimensions</td>
                      <td className="p-3">
                        {preset.fixedWidth && preset.fixedHeight
                          ? `${preset.fixedWidth} × ${preset.fixedHeight} pixels`
                          : `${preset.width || 'Standard Portal Aspect'} × ${preset.height || ''}`}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-[#242322]">Accepted File Formats</td>
                      <td className="p-3">{preset.allowedFormats.join(', ')}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-[#242322]">Name &amp; Date Stamp (DOP)</td>
                      <td className="p-3">{preset.allowNameDate ? 'Supported inside studio banner toggle' : 'Not stamped by default for this portal'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* How to Use Step-by-Step */}
            <section className="bg-white p-6 sm:p-8 rounded-[14px] border border-[#e6e3dd] space-y-4">
              <div className="flex items-center gap-2 border-b border-[#e6e3dd] pb-3">
                <Sparkles className="w-5 h-5 text-[#242322]" aria-hidden="true" />
                <h2 className="fz-display text-lg sm:text-xl text-[#242322]">
                  How to Use {preset.portalName} Resizer Online
                </h2>
              </div>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {preset.instructions.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 p-4 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd]">
                    <span className="w-6 h-6 rounded-full bg-[#242322] text-white font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-[#474542] leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Official Portal Guidelines & Requirements */}
            <section className="bg-white p-6 sm:p-8 rounded-[14px] border border-[#e6e3dd] space-y-4">
              <div className="flex items-center gap-2 border-b border-[#e6e3dd] pb-3">
                <FileCheck className="w-5 h-5 text-[#242322]" aria-hidden="true" />
                <h2 className="fz-display text-lg sm:text-xl text-[#242322]">
                  Official Requirements: {preset.portalName}
                </h2>
              </div>
              <p className="text-sm text-[#474542] leading-relaxed">
                {preset.officialGuidelines}
              </p>

              <ul className="space-y-2 text-xs sm:text-sm font-medium text-[#242322]">
                {preset.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#15803d] shrink-0" aria-hidden="true" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>

              {/* Official Verification Disclaimer */}
              <div className="p-4 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] space-y-1 text-xs">
                <div className="flex items-center gap-1.5 font-semibold">
                  <AlertTriangle className="w-4 h-4 text-[#b45309] shrink-0" aria-hidden="true" />
                  <span className="font-mono uppercase text-[11px] tracking-wider">Official Verification Disclaimer</span>
                </div>
                <p className="text-[#474542]">
                  File requirements can change. Confirm the latest dimensions, format and size limits on the official application portal before uploading. Preset notes checked: <strong className="font-semibold text-[#242322]">{preset.lastVerifiedDate}</strong>.
                </p>
              </div>
            </section>

            {/* Pro Tips Section */}
            {preset.tips && preset.tips.length > 0 && (
              <section className="bg-[#f5f4f1] p-6 sm:p-8 rounded-[14px] border border-[#e6e3dd] space-y-4">
                <div className="flex items-center gap-2 border-b border-[#e6e3dd] pb-3">
                  <Lightbulb className="w-5 h-5 text-[#242322]" aria-hidden="true" />
                  <h2 className="fz-display text-lg sm:text-xl text-[#242322]">
                    Pro Tips to Prevent Form Rejection
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm text-[#474542]">
                  {preset.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#242322] shrink-0 mt-2" />
                      <span className="leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Comprehensive In-Depth Editorial Guide */}
            {deepDive && (
              <section className="bg-white p-6 sm:p-8 rounded-[14px] border border-[#e6e3dd] space-y-6 text-[#474542]">
                <div className="border-b border-[#e6e3dd] pb-4 space-y-1.5">
                  <div className="flex items-center gap-2 fz-eyebrow">
                    <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{deepDive.badge}</span>
                  </div>
                  <h2 className="fz-display text-xl sm:text-2xl text-[#242322] leading-snug">
                    {deepDive.heading}
                  </h2>
                  <p className="text-sm text-[#5c5955] leading-relaxed">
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
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Collapsible Goldmine FAQ Section */}
            <section className="bg-white p-6 sm:p-8 rounded-[14px] border border-[#e6e3dd] space-y-4">
              <div className="flex items-center gap-2 border-b border-[#e6e3dd] pb-3">
                <HelpCircle className="w-5 h-5 text-[#242322]" aria-hidden="true" />
                <h2 className="fz-display text-lg sm:text-xl text-[#242322]">
                  Frequently Asked Questions (FAQ)
                </h2>
              </div>

              <div className="space-y-3">
                {activeFaqs.map((item, idx) => (
                  <details
                    key={idx}
                    open={idx < 2}
                    className="group border border-[#e6e3dd] rounded-[12px] p-4 sm:p-5 cursor-pointer transition-colors bg-white hover:border-[#242322] open:bg-[#f5f4f1]"
                  >
                    <summary className="font-semibold text-sm sm:text-base text-[#242322] flex justify-between items-center select-none gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-xs font-mono font-semibold text-[#5c5955] shrink-0">
                          Q{idx + 1}.
                        </span>
                        <span className="leading-snug">{item.question}</span>
                      </div>
                      <span className="p-1.5 rounded-full bg-[#f5f4f1] group-open:bg-[#242322] group-open:text-white text-[#242322] text-xs font-semibold group-open:rotate-180 transition-transform shrink-0">
                        ▼
                      </span>
                    </summary>
                    <div className="text-sm text-[#474542] leading-relaxed mt-3 pt-3 border-t border-[#e6e3dd]">
                      {item.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Preset-Specific Overview & Workflow Context */}
            <section className="bg-white p-6 sm:p-8 rounded-[14px] border border-[#e6e3dd] space-y-4">
              <div className="flex items-center gap-2 border-b border-[#e6e3dd] pb-3">
                <Sparkles className="w-5 h-5 text-[#242322]" aria-hidden="true" />
                <h2 className="fz-display text-lg sm:text-xl text-[#242322]">
                  Why {preset.portalName} Files Require Precise Calibration
                </h2>
              </div>
              <p className="text-sm text-[#474542] leading-relaxed">
                {preset.longDescription}
              </p>
              <p className="text-xs text-[#5c5955] bg-[#f5f4f1] border border-[#e6e3dd] rounded-[8px] p-3.5 leading-relaxed">
                File requirements can change between exam cycles. Confirm the latest pixel dimensions, allowed JPEG format, and KB size limits in the official {preset.portalName} notification before uploading.
              </p>
            </section>

            {/* Related Tools Grid */}
            {preset.relatedTools && preset.relatedTools.length > 0 && (
              <section className="space-y-4 pt-4 border-t border-[#e6e3dd]">
                <div className="flex items-center justify-between">
                  <h2 className="fz-display text-lg sm:text-xl text-[#242322]">
                    Related Govt Exam &amp; ID Tools
                  </h2>
                  <Link href="/govt-job-tools" className="text-xs font-semibold text-[#242322] hover:underline">
                    View All Govt Tools →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {preset.relatedTools.map((rel, idx) => (
                    <Link
                      key={idx}
                      href={rel.slug}
                      className="p-5 rounded-[14px] bg-white border border-[#e6e3dd] hover:border-[#242322] hover:shadow-[0_6px_18px_rgba(36,35,34,0.06)] transition-all group space-y-2 flex flex-col justify-between"
                    >
                      <div className="space-y-1">
                        <h3 className="font-semibold text-sm text-[#242322] group-hover:underline flex items-center justify-between">
                          <span>{rel.name}</span>
                          <ArrowRight className="w-4 h-4 text-[#5c5955] group-hover:text-[#242322] group-hover:translate-x-1 transition-all" aria-hidden="true" />
                        </h3>
                        <p className="text-xs text-[#474542] leading-snug">
                          {rel.desc}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#242322] group-hover:underline">
                        Open Tool →
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sticky Sidebar Column (4 Cols) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
            <div className="w-full">
              <AdSlot slotType="sticky-sidebar" />
            </div>

            {/* Quick Specification Cheat Sheet Card */}
            <div className="bg-white p-6 rounded-[14px] border border-[#e6e3dd] space-y-4">
              <div className="flex items-center gap-2 border-b border-[#e6e3dd] pb-3">
                <Info className="w-4 h-4 text-[#242322]" aria-hidden="true" />
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#242322]">
                  {preset.portalName} Quick Specs
                </h3>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-[#e6e3dd]">
                  <span className="text-[#5c5955]">Target File Size</span>
                  <span className="font-semibold text-[#242322]">{preset.targetSize}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#e6e3dd]">
                  <span className="text-[#5c5955]">Minimum Limit</span>
                  <span className="font-semibold text-[#242322]">{preset.minimumSize || '10 KB'}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#e6e3dd]">
                  <span className="text-[#5c5955]">Maximum Limit</span>
                  <span className="font-semibold text-[#242322]">{preset.maximumSize || '50 KB'}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#e6e3dd]">
                  <span className="text-[#5c5955]">Output Dimensions</span>
                  <span className="font-semibold text-[#242322]">
                    {preset.fixedWidth && preset.fixedHeight
                      ? `${preset.fixedWidth} × ${preset.fixedHeight} px`
                      : preset.width || 'Official Ratio'}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#e6e3dd]">
                  <span className="text-[#5c5955]">Name &amp; Date Bar</span>
                  <span className="font-semibold text-[#242322]">
                    {preset.allowNameDate ? 'Supported' : 'Not Required'}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#5c5955]">Allowed Formats</span>
                  <span className="font-semibold text-[#242322]">
                    {preset.allowedFormats.join(', ')}
                  </span>
                </div>
              </div>
            </div>

            {/* Official Exam Portal Citations Card */}
            <div className="bg-white p-6 rounded-[14px] border border-[#e6e3dd] space-y-3">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#242322]">
                Official Portal Verification
              </h3>
              {preset.officialPortals && preset.officialPortals.length > 0 ? (
                <div className="space-y-2 text-xs font-medium">
                  {preset.officialPortals.map((portal) => (
                    <a
                      key={portal.url}
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] hover:border-[#242322] text-[#242322] transition-colors"
                    >
                      <span>{portal.name}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#5c5955]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#5c5955] leading-relaxed">
                  Check the current official notification brochure published by {preset.portalName} for the active recruitment cycle before uploading.
                </p>
              )}
              <p className="text-[11px] text-[#5c5955] leading-relaxed pt-2 border-t border-[#e6e3dd]">
                File requirements can change. Confirm the latest dimensions, format and size limits on the official application portal before uploading.
              </p>
            </div>

            {/* 100% In-Browser Privacy Trust Notice */}
            <div className="p-5 rounded-[14px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] space-y-2">
              <div className="flex items-center gap-2 font-mono font-semibold text-xs uppercase tracking-wider text-[#242322]">
                <ShieldCheck className="w-4 h-4 text-[#15803d]" aria-hidden="true" />
                <span>Zero Server Upload</span>
              </div>
              <p className="text-xs text-[#474542] leading-relaxed">
                All image compression, dimension cropping, and name stamping occur purely inside your browser memory using HTML5 Canvas. Your biometric photos never touch our servers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

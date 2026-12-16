import Link from 'next/link';
import {
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  AlertTriangle,
  ArrowRight,
  Table,
  Sparkles,
} from 'lucide-react';
import type { RegionalPageConfig } from '@/lib/regional-pages';
import { HINDI_PAGES, MARATHI_PAGES } from '@/lib/regional-pages';
import { PRESET_REGISTRY } from '@/lib/presets-data';
import { RegionalToolEmbed } from './RegionalToolEmbed';

const UI_COPY = {
  hi: {
    homeLabel: 'होम',
    hubHref: '/hi',
    hubName: 'हिंदी टूल्स',
    specsHeading: 'आधिकारिक आकार व मानक तालिका',
    paramCol: 'मानदंड',
    specCol: 'अनुशंसित सीमा',
    stepsHeading: 'कैसे उपयोग करें (आसान चरण)',
    useCasesHeading: 'प्रमुख उपयोग और सरकारी पोर्टल',
    troubleshootHeading: 'आम समस्याएँ व तुरंत समाधान',
    problemLabel: 'समस्या:',
    fixLabel: 'समाधान:',
    disclaimerTitle: 'महत्वपूर्ण पोर्टल सत्यापन सूचना',
    disclaimerBody:
      'परीक्षा व पोर्टल नियम समय-समय पर बदल सकते हैं। अंतिम अपलोड से पहले संबंधित आधिकारिक पोर्टल नोटिफिकेशन में ताज़ा पिक्सल, फ़ॉर्मेट और KB सीमा अवश्य जाँचें।',
    faqHeading: 'अक्सर पूछे जाने वाले प्रश्न (FAQ)',
    relatedHeading: 'अन्य उपयोगी हिंदी टूल्स',
    openTool: 'टूल खोलें →',
    enVersionLabel: 'View English Version',
  },
  mr: {
    homeLabel: 'मुख्य पृष्ठ',
    hubHref: '/mr',
    hubName: 'मराठी टूल्स',
    specsHeading: 'अधिकृत आकार व नियम तक्ता',
    paramCol: 'घटक',
    specCol: 'शिफारस केलेली मर्यादा',
    stepsHeading: 'वापरण्याची सोपी पद्धत',
    useCasesHeading: 'प्रमुख उपयोग व शासकीय पोर्टल',
    troubleshootHeading: 'नेहमीच्या अडचणी व उपाय',
    problemLabel: 'अडचण:',
    fixLabel: 'उपाय:',
    disclaimerTitle: 'अधिकृत पोर्टल पडताळणी सूचना',
    disclaimerBody:
      'शासकीय व परीक्षा अर्जांचे नियम बदलू शकतात. अंतिम फाईल अपलोड करण्यापूर्वी कृपया संबंधित अधिकृत संकेतस्थळावरील ताजी जाहिरात तपासा.',
    faqHeading: 'नेहमी विचारले जाणारे प्रश्न (FAQ)',
    relatedHeading: 'इतर उपयुक्त मराठी टूल्स',
    openTool: 'टूल उघडा →',
    enVersionLabel: 'English आवृत्ती पहा',
  },
} as const;

function getExamPresetProps(page: RegionalPageConfig) {
  const key =
    page.widget === 'ssc-photo'
      ? 'ssc-photo-resizer'
      : page.widget === 'mpsc-photo'
      ? 'mpsc-photo-resizer'
      : page.widget === 'rrb-photo'
      ? 'rrb-railway-photo-resizer'
      : page.widget === 'signature-10-20kb'
      ? 'signature-resizer-10-to-20kb'
      : null;

  if (!key) return undefined;
  const p = PRESET_REGISTRY[key];
  if (!p) return undefined;
  return {
    defaultTargetKB: p.defaultTargetKB,
    minKB: p.minKB,
    maxKB: p.maxKB,
    fixedWidth: p.fixedWidth,
    fixedHeight: p.fixedHeight,
    aspectRatio: p.aspectRatio,
    isSignature: p.isSignature,
    allowNameDate: p.allowNameDate,
    isJoinerMode: p.isJoinerMode,
    portalName: p.portalName,
    slug: p.slug,
  };
}

export function RegionalToolPageTemplate({ page }: { page: RegionalPageConfig }) {
  const siteUrl = 'https://www.filezenith.com';
  const pageUrl = `${siteUrl}${page.path}`;
  const langTag = page.locale === 'hi' ? 'hi-IN' : 'mr-IN';
  const copy = UI_COPY[page.locale];
  const pool = page.locale === 'hi' ? HINDI_PAGES : MARATHI_PAGES;
  const related = page.relatedSlugs.map((s) => pool[s]).filter(Boolean);
  const examPreset = getExamPresetProps(page);

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: page.h1,
    description: page.metaDescription,
    url: pageUrl,
    inLanguage: langTag,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'FileZenith', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: copy.hubName, item: `${siteUrl}${copy.hubHref}` },
      { '@type': 'ListItem', position: 3, name: page.name, item: pageUrl },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: langTag,
    mainEntity: page.faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-slate-50/70 py-8 px-4 sm:px-6 lg:px-8 text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="max-w-5xl mx-auto space-y-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-600">
          <Link href="/" className="hover:text-indigo-700">{copy.homeLabel}</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <Link href={copy.hubHref} className="hover:text-indigo-700">{copy.hubName}</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-slate-900 font-extrabold">{page.name}</span>
        </nav>

        <header className="space-y-3 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-black">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
              <span>{page.badge}</span>
            </span>
            <Link
              href={page.enPath}
              className="text-xs font-bold text-indigo-700 hover:underline"
            >
              {copy.enVersionLabel} →
            </Link>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
            {page.h1}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            {page.intro}
          </p>

          <div className="flex items-start gap-2 p-3 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-emerald-950 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{page.privacyNote}</span>
          </div>
        </header>

        {/* Working Interactive Tool Workspace */}
        <section aria-label={page.name}>
          <RegionalToolEmbed widget={page.widget} locale={page.locale} examPreset={examPreset} />
        </section>

        {/* Official Specs Table */}
        <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Table className="w-5 h-5 text-indigo-600" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-black text-slate-900">{copy.specsHeading}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 font-bold text-slate-700">
                  <th className="p-3 rounded-l-xl">{copy.paramCol}</th>
                  <th className="p-3 rounded-r-xl">{copy.specCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {page.specs.map((row, idx) => (
                  <tr key={idx}>
                    <td className="p-3 font-bold text-slate-900">{row.label}</td>
                    <td className="p-3 font-semibold text-emerald-800">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong className="font-extrabold block">{copy.disclaimerTitle}</strong>
              <span>{copy.disclaimerBody}</span>
            </div>
          </div>
        </section>

        {/* Step by Step + Use Cases */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-base sm:text-lg font-black text-slate-900 border-b border-slate-100 pb-3">
              {copy.stepsHeading}
            </h2>
            <ol className="space-y-3 text-xs sm:text-sm font-medium text-slate-700">
              {page.steps.map((st, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{st}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-base sm:text-lg font-black text-slate-900 border-b border-slate-100 pb-3">
              {copy.useCasesHeading}
            </h2>
            <div className="space-y-3">
              {page.useCases.map((uc, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
                    <span>{uc.title}</span>
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{uc.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Troubleshooting */}
        <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-base sm:text-lg font-black text-slate-900 border-b border-slate-100 pb-3">
            {copy.troubleshootHeading}
          </h2>
          <div className="space-y-3">
            {page.troubleshooting.map((tr, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1 text-xs sm:text-sm">
                <p className="font-black text-slate-900">
                  {copy.problemLabel} {tr.problem}
                </p>
                <p className="font-medium text-slate-700 leading-relaxed">
                  <strong className="text-emerald-800">{copy.fixLabel}</strong> {tr.fix}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Visible FAQs */}
        <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <HelpCircle className="w-5 h-5 text-indigo-600" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-black text-slate-900">{copy.faqHeading}</h2>
          </div>
          <div className="space-y-3">
            {page.faqs.map((faq, idx) => (
              <details
                key={idx}
                open={idx < 2}
                className="group border border-slate-200 rounded-2xl p-4 bg-white open:border-indigo-200 open:bg-indigo-50/20"
              >
                <summary className="font-extrabold text-xs sm:text-sm text-slate-900 cursor-pointer flex justify-between items-center gap-2">
                  <span>{faq.question}</span>
                  <span className="text-indigo-600 font-black text-xs shrink-0">▼</span>
                </summary>
                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mt-3 pt-3 border-t border-slate-100">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Related Regional Tools */}
        <section className="space-y-4">
          <h2 className="text-base sm:text-lg font-black text-slate-900">{copy.relatedHeading}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.path}
                href={rel.path}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400 shadow-2xs transition-all flex flex-col justify-between gap-2 group"
              >
                <div>
                  <span className="text-[10px] font-black text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
                    {rel.badge}
                  </span>
                  <h3 className="font-black text-sm text-slate-900 group-hover:text-indigo-700 mt-2">
                    {rel.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-indigo-600">
                  <span>{copy.openTool}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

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
  if (page.widget === 'mpsc-photo') {
    return {
      defaultTargetKB: 42,
      minKB: 20,
      maxKB: 50,
      fixedWidth: 413,
      fixedHeight: 531,
      aspectRatio: 3.5 / 4.5,
      isSignature: false,
      allowNameDate: false,
      isJoinerMode: false,
      portalName: 'MPSC & Maharashtra Police Bharti',
      slug: 'mpsc-police-bharti-photo-resizer',
    };
  }

  const key =
    page.widget === 'ssc-photo'
      ? 'ssc-photo-resizer'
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
    <main className="min-h-screen bg-[#faf9f7] py-8 px-4 sm:px-6 lg:px-8 text-[#242322]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="max-w-7xl mx-auto space-y-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#5c5955]">
          <Link href="/" className="hover:text-[#242322] transition-colors">{copy.homeLabel}</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#5c5955]" aria-hidden="true" />
          <Link href={copy.hubHref} className="hover:text-[#242322] transition-colors">{copy.hubName}</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#5c5955]" aria-hidden="true" />
          <span className="text-[#242322] font-semibold">{page.name}</span>
        </nav>

        <header className="space-y-4 bg-white p-6 sm:p-8 rounded-[14px] border border-[#e6e3dd]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
              <span>{page.badge}</span>
            </span>
            <Link
              href={page.enPath}
              className="text-xs font-semibold text-[#242322] hover:underline underline-offset-4"
            >
              {copy.enVersionLabel} →
            </Link>
          </div>

          <h1 className="fz-display text-2xl sm:text-4xl text-[#242322] leading-[1.15]">
            {page.h1}
          </h1>

          <p className="text-sm sm:text-base text-[#474542] leading-relaxed">
            {page.intro}
          </p>

          <div className="flex items-start gap-2 p-3 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#15803d] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{page.privacyNote}</span>
          </div>
        </header>

        {/* Working Interactive Tool Workspace */}
        <section aria-label={page.name}>
          <RegionalToolEmbed widget={page.widget} locale={page.locale} examPreset={examPreset} />
        </section>

        {/* Official Specs Table */}
        <section className="bg-white p-6 sm:p-8 rounded-[14px] border border-[#e6e3dd] space-y-4">
          <div className="flex items-center gap-2 border-b border-[#e6e3dd] pb-3">
            <Table className="w-5 h-5 text-[#242322]" aria-hidden="true" />
            <h2 className="fz-display text-base sm:text-lg text-[#242322]">{copy.specsHeading}</h2>
          </div>
          <div className="overflow-x-auto rounded-[8px] border border-[#e6e3dd]">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#e6e3dd] bg-[#f5f4f1] font-semibold text-[#242322]">
                  <th className="p-3">{copy.paramCol}</th>
                  <th className="p-3">{copy.specCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6e3dd]">
                {page.specs.map((row, idx) => (
                  <tr key={idx}>
                    <td className="p-3 font-semibold text-[#242322]">{row.label}</td>
                    <td className="p-3 font-medium text-[#242322]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3.5 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#474542] text-xs flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-[#b45309] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong className="font-semibold text-[#242322] block">{copy.disclaimerTitle}</strong>
              <span>{copy.disclaimerBody}</span>
            </div>
          </div>
        </section>

        {/* Step by Step + Use Cases */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white p-6 rounded-[14px] border border-[#e6e3dd] space-y-4">
            <h2 className="fz-display text-base sm:text-lg text-[#242322] border-b border-[#e6e3dd] pb-3">
              {copy.stepsHeading}
            </h2>
            <ol className="space-y-3 text-xs sm:text-sm text-[#474542]">
              {page.steps.map((st, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#242322] text-white font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{st}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="bg-white p-6 rounded-[14px] border border-[#e6e3dd] space-y-4">
            <h2 className="fz-display text-base sm:text-lg text-[#242322] border-b border-[#e6e3dd] pb-3">
              {copy.useCasesHeading}
            </h2>
            <div className="space-y-3">
              {page.useCases.map((uc, idx) => (
                <div key={idx} className="p-3.5 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] space-y-1">
                  <h3 className="font-semibold text-xs sm:text-sm text-[#242322] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#15803d] shrink-0" aria-hidden="true" />
                    <span>{uc.title}</span>
                  </h3>
                  <p className="text-xs text-[#474542] leading-relaxed">{uc.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Troubleshooting */}
        <section className="bg-white p-6 sm:p-8 rounded-[14px] border border-[#e6e3dd] space-y-4">
          <h2 className="fz-display text-base sm:text-lg text-[#242322] border-b border-[#e6e3dd] pb-3">
            {copy.troubleshootHeading}
          </h2>
          <div className="space-y-3">
            {page.troubleshooting.map((tr, idx) => (
              <div key={idx} className="p-4 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] space-y-1 text-xs sm:text-sm">
                <p className="font-semibold text-[#242322]">
                  {copy.problemLabel} {tr.problem}
                </p>
                <p className="text-[#474542] leading-relaxed">
                  <strong className="font-semibold text-[#242322]">{copy.fixLabel}</strong> {tr.fix}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Visible FAQs */}
        <section className="bg-white p-6 sm:p-8 rounded-[14px] border border-[#e6e3dd] space-y-4">
          <div className="flex items-center gap-2 border-b border-[#e6e3dd] pb-3">
            <HelpCircle className="w-5 h-5 text-[#242322]" aria-hidden="true" />
            <h2 className="fz-display text-base sm:text-lg text-[#242322]">{copy.faqHeading}</h2>
          </div>
          <div className="space-y-3">
            {page.faqs.map((faq, idx) => (
              <details
                key={idx}
                open={idx < 2}
                className="group border border-[#e6e3dd] rounded-[12px] p-4 bg-white open:bg-[#f5f4f1]"
              >
                <summary className="font-semibold text-xs sm:text-sm text-[#242322] cursor-pointer flex justify-between items-center gap-2">
                  <span>{faq.question}</span>
                  <span className="text-[#242322] font-bold text-xs shrink-0">▼</span>
                </summary>
                <p className="text-xs sm:text-sm text-[#474542] leading-relaxed mt-3 pt-3 border-t border-[#e6e3dd]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Related Regional Tools */}
        <section className="space-y-4">
          <h2 className="fz-display text-base sm:text-lg text-[#242322]">{copy.relatedHeading}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.path}
                href={rel.path}
                className="p-5 rounded-[14px] bg-white border border-[#e6e3dd] hover:border-[#242322] hover:shadow-[0_6px_18px_rgba(36,35,34,0.06)] transition-all flex flex-col justify-between gap-2 group"
              >
                <div>
                  <span className="text-[11px] font-semibold text-[#474542] bg-[#f5f4f1] border border-[#e6e3dd] px-2 py-0.5 rounded-[6px]">
                    {rel.badge}
                  </span>
                  <h3 className="font-semibold text-sm text-[#242322] mt-2">
                    {rel.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#242322]">
                  <span>{copy.openTool}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

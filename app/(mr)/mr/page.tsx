import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Sparkles, HelpCircle, FileCheck } from 'lucide-react';
import { MARATHI_PAGES } from '@/lib/regional-pages';
import { normalizeTitle } from '@/lib/seo-title';

export const dynamic = 'force-static';

const SITE_URL = 'https://www.filezenith.com';
const CANONICAL = `${SITE_URL}/mr`;
const RAW_TITLE = 'FileZenith मराठी — MPSC, ७/१२ PDF व आधार टूल्स';
const DESC =
  'मोफत मराठी PDF कॉम्प्रेसर, MPSC व पोलीस भरती फोटो रिसाइझर, डिजिटल ७/१२ उतारा PDF आणि आधार-पॅन प्रिंट टूल्स थेट ब्राउझरमध्ये वापरा.';

export const metadata: Metadata = {
  title: { absolute: normalizeTitle(RAW_TITLE) },
  description: DESC,
  alternates: {
    canonical: CANONICAL,
    languages: {
      'en-IN': `${SITE_URL}/csc-cyber-cafe-tools`,
      'hi-IN': `${SITE_URL}/hi`,
      'mr-IN': CANONICAL,
      'x-default': `${SITE_URL}/csc-cyber-cafe-tools`,
    },
  },
  openGraph: {
    title: normalizeTitle(RAW_TITLE),
    description: DESC,
    url: CANONICAL,
    siteName: 'FileZenith',
    locale: 'mr_IN',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/api/og?title=${encodeURIComponent('FileZenith Marathi — MPSC & 7/12 Tools')}&category=Marathi+Hub&badge=No+Upload`,
        width: 1200,
        height: 630,
        alt: 'FileZenith Marathi Hub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: normalizeTitle(RAW_TITLE),
    description: DESC,
    images: [`${SITE_URL}/filezenith-og.png`],
  },
};

const HUB_FAQS = [
  {
    question: 'MPSC, पोलीस भरती व महाडीबीटीसाठी ही मराठी टूल्स वापरणे सुरक्षित आहे का?',
    answer: 'होय. तुमचे फोटो, सही, ७/१२ उतारा आणि PDF फाईल्स थेट तुमच्या मोबाईल किंवा संगणकाच्या ब्राउझरमध्येच प्रोसेस होतात — कोणतीही फाईल सर्व्हरवर अपलोड होत नाही.',
  },
  {
    question: 'सेतू केंद्र आणि आपले सरकार सेवा केंद्रावर ही टूल्स वापरता येतात का?',
    answer: 'होय! कोणत्याही नोंदणीशिवाय किंवा वॉटरमार्कशिवाय डिजिटल ७/१२ PDF कॉम्प्रेशन, पॅन कार्ड 213×213 फोटो आणि आधार कार्ड PVC प्रिंट काढता येतात.',
  },
  {
    question: 'हे मराठी विभाग मोबाईल ब्राउझरवर नीट चालतात का?',
    answer: 'होय, अँड्रॉइड व आयफोनवरील Chrome व Safari वर सर्व बटणे आणि कॉम्प्रेसर सहज काम करतात.',
  },
];

export default function MarathiHubPage() {
  const pages = Object.values(MARATHI_PAGES);

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'FileZenith मराठी MPSC, डिजिटल ७/१२ व शासकीय फॉर्म टूल्स',
    description: DESC,
    url: CANONICAL,
    inLanguage: 'mr-IN',
    hasPart: pages.map((p) => ({
      '@type': 'WebApplication',
      name: p.h1,
      url: `${SITE_URL}${p.path}`,
      inLanguage: 'mr-IN',
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'FileZenith', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'मराठी टूल्स हब', item: CANONICAL },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'mr-IN',
    mainEntity: HUB_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <main className="min-h-screen bg-[#faf9f7] py-10 px-4 sm:px-6 lg:px-8 text-[#242322]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="max-w-7xl mx-auto space-y-10">
        <header className="bg-white rounded-[16px] border border-[#e6e3dd] p-6 sm:p-10 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
            <span>महाराष्ट्र शासकीय फॉर्म, सेतू व परीक्षा हब</span>
          </div>
          <h1 className="fz-display text-3xl sm:text-5xl text-[#242322] leading-[1.15]">
            MPSC, ७/१२ PDF आणि आधार-पॅन मोफत मराठी टूल्स
          </h1>
          <p className="text-sm sm:text-base text-[#474542] max-w-2xl mx-auto leading-relaxed">
            MPSC राज्यसेवा, पोलीस भरती, तलाठी, महाडीबीटी शिष्यवृत्ती आणि महाभूलेख ७/१२ उतारा कागदपत्रे पोर्टल मर्यादेत अचूक आकारात तयार करा — पूर्णपणे ब्राउझरमध्ये आणि एकाही सर्व्हर अपलोडशिवाय।
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#15803d]" aria-hidden="true" />
            <span>तुमची कागदपत्रे तुमच्याच डिव्हाइसवर सुरक्षित राहतात</span>
          </div>
        </header>

        <section aria-label="मराठी टूल्स यादी" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pages.map((p) => (
            <Link
              key={p.path}
              href={p.path}
              className="bg-white rounded-[14px] border border-[#e6e3dd] p-6 hover:border-[#242322] hover:shadow-[0_6px_18px_rgba(36,35,34,0.06)] transition-all flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-2.5">
                <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-[6px] bg-[#f5f4f1] text-[#474542] border border-[#e6e3dd]">
                  {p.badge}
                </span>
                <h2 className="fz-display text-base sm:text-lg text-[#242322]">
                  {p.name}
                </h2>
                <p className="text-xs text-[#474542] leading-relaxed line-clamp-3">
                  {p.metaDescription}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#242322]">
                <span>टूल उघडा</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </section>

        <section className="bg-white rounded-[14px] border border-[#e6e3dd] p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 border-b border-[#e6e3dd] pb-3">
            <FileCheck className="w-5 h-5 text-[#242322]" aria-hidden="true" />
            <h2 className="fz-display text-lg text-[#242322]">
              विद्यार्थी व महा-ई-सेवा / सेतू केंद्रांसाठी खास सोय
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#474542] leading-relaxed">
            अनेक उमेदवारांचे अर्ज फोटोशॉपशिवाय चुकीचे पिक्सेल किंवा जास्त KB मुळे फेटाळले जातात. येथे दिलेली प्रत्येक प्रणाली अधिकृत मर्यादेनुसार (उदा. 20–50KB फोटो, 10–20KB सही, 200KB PDF) तयार केली आहे — अंतिम अपलोडपूर्वी अधिकृत संकेतस्थळावरील जाहिरात अवश्य पहा.
          </p>
        </section>

        <section className="bg-white rounded-[14px] border border-[#e6e3dd] p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 border-b border-[#e6e3dd] pb-3">
            <HelpCircle className="w-5 h-5 text-[#242322]" aria-hidden="true" />
            <h2 className="fz-display text-base sm:text-lg text-[#242322]">नेहमी विचारले जाणारे प्रश्न (FAQ)</h2>
          </div>
          <div className="space-y-3">
            {HUB_FAQS.map((item, idx) => (
              <details key={idx} open={idx === 0} className="border border-[#e6e3dd] rounded-[12px] p-4 bg-white open:bg-[#f5f4f1]">
                <summary className="font-semibold text-xs sm:text-sm text-[#242322] cursor-pointer flex justify-between items-center">
                  <span>{item.question}</span>
                  <span className="text-[#242322] text-xs font-bold">▼</span>
                </summary>
                <p className="text-xs sm:text-sm text-[#5c5955] mt-3 pt-3 border-t border-[#e6e3dd] leading-relaxed">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

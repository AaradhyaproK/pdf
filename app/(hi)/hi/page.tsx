import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Sparkles, HelpCircle, FileCheck } from 'lucide-react';
import { HINDI_PAGES } from '@/lib/regional-pages';
import { normalizeTitle } from '@/lib/seo-title';

export const dynamic = 'force-static';

const SITE_URL = 'https://www.filezenith.com';
const CANONICAL = `${SITE_URL}/hi`;
const RAW_TITLE = 'FileZenith हिंदी — PDF, आधार व परीक्षा फोटो टूल्स';
const DESC =
  'ब्राउज़र में बिना अपलोड मुफ़्त PDF कम्प्रेशन, SSC व रेलवे फोटो रिसाइज़र, पैन 213×213 और e-Aadhaar प्रिंट टूल्स का उपयोग करें।';

export const metadata: Metadata = {
  title: { absolute: normalizeTitle(RAW_TITLE) },
  description: DESC,
  alternates: {
    canonical: CANONICAL,
    languages: {
      'en-IN': `${SITE_URL}/govt-job-tools`,
      'hi-IN': CANONICAL,
      'mr-IN': `${SITE_URL}/mr`,
      'x-default': `${SITE_URL}/govt-job-tools`,
    },
  },
  openGraph: {
    title: normalizeTitle(RAW_TITLE),
    description: DESC,
    url: CANONICAL,
    siteName: 'FileZenith',
    locale: 'hi_IN',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/api/og?title=${encodeURIComponent('FileZenith Hindi — Private Browser Tools')}&category=Hindi+Hub&badge=Zero+Server+Upload`,
        width: 1200,
        height: 630,
        alt: 'FileZenith Hindi Hub',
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
    question: 'क्या FileZenith हिंदी टूल्स का उपयोग पूरी तरह मुफ़्त है?',
    answer: 'हाँ, सभी PDF कम्प्रेशन, SSC/रेलवे फोटो रिसाइज़र, आधार प्रिंट और पैन कार्ड टूल्स बिना लॉगिन और बिना वॉटरमार्क के 100% मुफ़्त हैं।',
  },
  {
    question: 'क्या मेरे आधार कार्ड या मार्कशीट के दस्तावेज़ सर्वर पर सेव होते हैं?',
    answer: 'नहीं। FileZenith के कोर टूल्स सीधे आपके मोबाइल या लैपटॉप के ब्राउज़र मेमोरी (WebAssembly व Canvas) में काम करते हैं, इसलिए फ़ाइलें किसी स्टोरेज सर्वर पर अपलोड नहीं होतीं।',
  },
  {
    question: 'क्या जन सेवा केंद्र (CSC) और साइबर कैफ़े के ऑपरेटर इनका उपयोग कर सकते हैं?',
    answer: 'जी हाँ! यह हब विशेष रूप से भारत के छात्रों, CSC VLE व साइबर कैफ़े केंद्रों की तेज़ दैनिक ज़रूरतों के अनुसार डिज़ाइन किया गया है।',
  },
];

export default function HindiHubPage() {
  const pages = Object.values(HINDI_PAGES);

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'FileZenith हिंदी सरकारी फॉर्म, PDF व फोटो टूल्स',
    description: DESC,
    url: CANONICAL,
    inLanguage: 'hi-IN',
    hasPart: pages.map((p) => ({
      '@type': 'WebApplication',
      name: p.h1,
      url: `${SITE_URL}${p.path}`,
      inLanguage: 'hi-IN',
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'FileZenith', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'हिंदी टूल्स हब', item: CANONICAL },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'hi-IN',
    mainEntity: HUB_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <main className="min-h-screen bg-slate-50/70 py-10 px-4 sm:px-6 lg:px-8 text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="max-w-6xl mx-auto space-y-10">
        <header className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-2xs text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-black">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
            <span>हिंदी सरकारी फॉर्म व प्राइवेट दस्तावेज़ हब</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-snug">
            मुफ़्त PDF, आधार प्रिंट और सरकारी परीक्षा फोटो टूल्स (हिंदी)
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed">
            SSC, रेलवे RRB, BPSC, यूपी/बिहार स्कॉलरशिप, पैन कार्ड (Form 49A) और e-Aadhaar से जुड़े सभी दस्तावेज़ सीधे अपने ब्राउज़र में तैयार करें — बिना सर्वर अपलोड, बिना लॉगिन और बिना वॉटरमार्क।
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-extrabold">
            <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            <span>आपके डिवाइस में लोकल प्रोसेसिंग — निजी डेटा सुरक्षित रहता है</span>
          </div>
        </header>

        <section aria-label="हिंदी टूल्स सूची" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pages.map((p) => (
            <Link
              key={p.path}
              href={p.path}
              className="bg-white rounded-3xl border border-slate-200 p-6 hover:border-indigo-400 hover:shadow-lg transition-all flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-2.5">
                <span className="inline-block text-[10px] font-black px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                  {p.badge}
                </span>
                <h2 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-indigo-700">
                  {p.name}
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed font-medium line-clamp-3">
                  {p.metaDescription}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-600">
                <span>टूल खोलें</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </section>

        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <FileCheck className="w-5 h-5 text-indigo-600" aria-hidden="true" />
            <h2 className="text-lg font-black text-slate-900">
              जन सेवा केंद्र व विद्यार्थियों के लिए त्वरित चेकलिस्ट
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            ऑनलाइन फॉर्म भरते समय अधिकतर आवेदन केवल कुछ KB या पिक्सल अंतर के कारण अस्वीकृत होते हैं। प्रत्येक पेज पर सही पिक्सल, DPI व दस्तावेज़ आकार की आधिकारिक जानकारी दी गई है—अपलोड से पहले वर्तमान परीक्षा/पोर्टल नोटिफिकेशन अवश्य देख लें।
          </p>
        </section>

        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <HelpCircle className="w-5 h-5 text-indigo-600" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-black text-slate-900">अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
          </div>
          <div className="space-y-3">
            {HUB_FAQS.map((item, idx) => (
              <details key={idx} open={idx === 0} className="border border-slate-200 rounded-2xl p-4">
                <summary className="font-extrabold text-xs sm:text-sm text-slate-900 cursor-pointer flex justify-between items-center">
                  <span>{item.question}</span>
                  <span className="text-indigo-600 text-xs font-black">▼</span>
                </summary>
                <p className="text-xs sm:text-sm text-slate-600 mt-3 pt-3 border-t border-slate-100 leading-relaxed">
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

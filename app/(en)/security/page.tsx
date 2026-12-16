import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  ServerOff,
  Lock,
  CheckCircle2,
  Sparkles,
  Zap,
  FileText,
  ArrowRight,
  EyeOff,
  RefreshCw,
  HelpCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: '100% Secure Serverless Document Processing',
  description:
    'Learn how FileZenith processes your PDFs and images 100% serverless directly in your browser. Zero cloud uploads, absolute data privacy, and instant speed.',
  alternates: {
    canonical: 'https://www.filezenith.com/security',
  },
};

const SECURITY_PILLARS = [
  {
    icon: ServerOff,
    title: 'Local Processing Without File Storage',
    badge: 'No File Uploads to Storage',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    accentBorder: 'border-emerald-200/80',
    description:
      'Core PDF, image, exam-photo, and utility tools run locally inside your browser where supported. Files stay on your device without being uploaded to FileZenith storage buckets.',
  },
  {
    icon: EyeOff,
    title: 'No Document Content Logging',
    badge: 'Privacy-Sensitive Design',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    accentBorder: 'border-indigo-200/80',
    description:
      'FileZenith never logs uploaded filenames, extracted PDF text, or document payloads to analytics. Optional analytics tracks only broad usage events.',
  },
  {
    icon: RefreshCw,
    title: 'Session-Scoped Memory Cleanup',
    badge: 'Clears on Reset / Tab Close',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    iconBg: 'bg-rose-50 text-rose-600 border-rose-100',
    accentBorder: 'border-rose-200/80',
    description:
      'Temporary TypedArrays, Canvas surfaces, and Object URLs live in active tab RAM and are released when you reset a tool or close the browser tab.',
  },
  {
    icon: Zap,
    title: 'Transparent Network Boundaries',
    badge: 'Documented Per Tool',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-200',
    iconBg: 'bg-amber-50 text-amber-600 border-amber-100',
    accentBorder: 'border-amber-200/80',
    description:
      'Features requiring public URL retrieval or CDN model weights (HTML URL fetch, YouTube lookups, OCR/BG removal models) are clearly labeled and disclosed on our Data Processing page.',
  },
];

const COMPARISON_ITEMS = [
  {
    feature: 'Document Processing Location',
    filezenith: 'Processed locally inside your browser where supported',
    traditional: 'Uploaded over HTTPS to remote cloud conversion servers',
  },
  {
    feature: 'Server Storage Retention',
    filezenith: 'Zero FileZenith file storage servers',
    traditional: 'Files stored temporarily on third-party server disks',
  },
  {
    feature: 'Network Exceptions',
    filezenith: 'Documented clearly for URL/YouTube lookups & CDN AI/OCR packs',
    traditional: 'All files pass through central server APIs',
  },
  {
    feature: 'Processing Speed',
    filezenith: 'Runs directly in your browser without file upload queues',
    traditional: 'Depends on upload/download bandwidth & server queues',
  },
  {
    feature: 'Account Requirement',
    filezenith: 'No login, no registration, no watermarks',
    traditional: 'Often gated by login, credits, or watermarks',
  },
];

const SECURITY_FAQS = [
  {
    q: 'What does browser-local processing mean for my PDF and image files?',
    a: 'It means core PDF, image, exam-photo, and utility tools process your selected files directly in your web browser memory without uploading them to FileZenith storage servers. Network-assisted URL utilities and CDN model loads are itemized on /data-processing.',
  },
  {
    q: 'Can FileZenith staff view PDFs or photos processed in local tools?',
    a: 'No. Because files processed in local browser tools are never uploaded to FileZenith servers, our team has no access to those files or their contents.',
  },
  {
    q: 'Is FileZenith suitable for sensitive business, academic, or personal documents?',
    a: 'FileZenith is designed for privacy-sensitive workflows where avoiding third-party file uploads matters. Please note we do not make formal regulatory compliance attestations such as HIPAA or SOC 2 certifications, and password protection uses standard 128-bit RC4 PDF encryption.',
  },
  {
    q: 'Do I need an account or subscription to access FileZenith tools?',
    a: 'No login or subscription is required across all core FileZenith tools.',
  },
];

export default function SecurityPage() {
  return (
    <main className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-12 space-y-8 sm:space-y-12 text-slate-700">
      {/* Hero Banner */}
      <section className="space-y-4 p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-xs text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-black border border-emerald-200/80">
          <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
          <span>Browser-Local Security Architecture</span>
        </div>
        <h1 className="text-2xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          How FileZenith Protects <span className="text-emerald-700">Privacy-Sensitive Workflows</span>
        </h1>
        <p className="text-sm sm:text-lg text-slate-600 font-semibold leading-relaxed max-w-2xl mx-auto">
          Files are processed locally in your browser where supported, with zero file uploads to FileZenith storage servers and explicit disclosures for URL-fetch helpers.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-bold">
          <span className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
            In-Browser File Execution
          </span>
          <span className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
            No Registration Needed
          </span>
          <span className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
            Client-Side Browser Execution
          </span>
        </div>
      </section>

      {/* Security Pillars Grid */}
      <section className="space-y-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-xl sm:text-3xl font-black text-slate-900">
            4 Core Security Principles
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Built around browser-local computation and transparent network boundaries. See{' '}
            <Link href="/data-processing" className="text-indigo-700 font-bold hover:underline">
              Data Processing Transparency
            </Link>{' '}
            for exact tool behavior.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {SECURITY_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className={`p-6 rounded-3xl bg-white border ${pillar.accentBorder} shadow-2xs hover:shadow-md transition-all space-y-3`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-2xl border ${pillar.iconBg}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border ${pillar.badgeColor}`}>
                    {pillar.badge}
                  </span>
                </div>
                <h3 className="text-lg font-black text-slate-900 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works Visual Flow */}
      <section className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 space-y-6 shadow-xl border border-slate-800">
        <div className="flex items-center gap-2 text-xs font-black text-emerald-400 uppercase tracking-wider bg-emerald-500/20 px-3 py-1 rounded-full w-fit border border-emerald-500/30">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>Serverless Workflow</span>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight">
            Traditional Cloud Upload vs. FileZenith Serverless
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-2xl">
            See how your document is handled differently on FileZenith compared to typical cloud-based converters.
          </p>
        </div>

        {/* Comparison Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Cloud Upload Flow */}
          <div className="p-5 rounded-2xl bg-rose-950/40 border border-rose-800/50 space-y-3">
            <h3 className="text-sm font-black text-rose-300 uppercase tracking-wide flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
              Traditional Cloud Converters
            </h3>
            <ol className="text-xs text-rose-200/90 space-y-2 font-medium list-decimal list-inside">
              <li>You drag & drop your document onto the website.</li>
              <li>Your file is uploaded over the internet to a cloud server.</li>
              <li>The remote server processes your document on disk.</li>
              <li>You wait to download the converted file back to your PC.</li>
              <li>Potential security risk: files may persist in server backups.</li>
            </ol>
          </div>

          {/* FileZenith Local Flow */}
          <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-800/50 space-y-3">
            <h3 className="text-sm font-black text-emerald-300 uppercase tracking-wide flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
              FileZenith Local Tool Flow
            </h3>
            <ol className="text-xs text-emerald-200/90 space-y-2 font-medium list-decimal list-inside">
              <li>You select your file in your web browser.</li>
              <li>Core document &amp; image tools process your file locally in browser memory.</li>
              <li>Your document files are not uploaded to FileZenith storage servers.</li>
              <li>Save output directly to your device without server queue delays.</li>
              <li>Temporary session RAM and Object URLs release when you reset or close the tab.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Security Comparison Table */}
      <section className="space-y-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-xl sm:text-3xl font-black text-slate-900">
            Detailed Security Breakdown
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Comparing serverless browser-direct processing against legacy cloud PDF converters.
          </p>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-2xs">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="p-4 font-black text-slate-900">Security Requirement</th>
                <th className="p-4 font-black text-emerald-700 bg-emerald-50/40 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  FileZenith Serverless
                </th>
                <th className="p-4 font-bold text-slate-500">Standard Cloud Tools</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMPARISON_ITEMS.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60">
                  <td className="p-4 font-extrabold text-slate-900">{item.feature}</td>
                  <td className="p-4 font-bold text-emerald-800 bg-emerald-50/20">{item.filezenith}</td>
                  <td className="p-4 text-slate-500 font-medium">{item.traditional}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Security FAQs */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-xl sm:text-3xl font-black text-slate-900">
            Security & Privacy FAQs
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Common questions about our 100% serverless browser processing.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {SECURITY_FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-2"
            >
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-start gap-2">
                <HelpCircle className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium pl-7">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Box */}
      <div className="p-6 sm:p-8 rounded-3xl bg-indigo-50/70 border border-indigo-100 text-center space-y-4 shadow-2xs">
        <h3 className="text-lg sm:text-2xl font-black text-slate-900">
          Ready to experience 100% private document processing?
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto font-medium">
          Your PDF is processed directly in your browser, helping keep your document processing private. Try all 100+ free tools now.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all active:scale-95"
        >
          <span>Explore All Studio Tools</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </main>
  );
}

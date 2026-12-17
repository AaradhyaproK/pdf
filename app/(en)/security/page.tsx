import { FaqSection } from '@/components/FaqSection';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  ServerOff,
  CheckCircle2,
  Sparkles,
  Zap,
  ArrowRight,
  EyeOff,
  RefreshCw,
  HelpCircle,
} from 'lucide-react';

const title = 'File Security & Browser Processing';
const description = 'Learn which PDF and image tools run on your device, when a network request is needed and how FileZenith handles your files.';
const url = 'https://www.filezenith.com/security';
const images = ['https://www.filezenith.com/filezenith-og.png'];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images, type: 'website', siteName: 'FileZenith' },
  twitter: { title, description, images, card: 'summary_large_image' },
};

const SECURITY_PILLARS = [
  {
    icon: ServerOff,
    title: 'Local Processing Without File Storage',
    badge: 'No File Uploads to Storage',
    badgeColor: 'bg-emerald-100 text-[#15803d] border-[#bbf7d0]',
    iconBg: 'bg-[#f0fdf4] text-emerald-600 border-[#bbf7d0]',
    accentBorder: 'border-[#bbf7d0]',
    description:
      'Core PDF, image, Office, and utility tools run locally inside your browser where supported. Files stay on your device without being uploaded to FileZenith storage buckets.',
  },
  {
    icon: EyeOff,
    title: 'No Document Content Logging',
    badge: 'Privacy-Sensitive Design',
    badgeColor: 'bg-[#f5f4f1] text-[#242322] border-[#e6e3dd]',
    iconBg: 'bg-[#f5f4f1] text-[#b8322c] border-[#e6e3dd]',
    accentBorder: 'border-[#e6e3dd]',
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
      'Features requiring public URL retrieval or CDN model weights (HTML URL fetch, OCR/BG removal models) are clearly labeled and disclosed on our Data Processing page.',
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
    filezenith: 'Documented clearly for live URL lookups & CDN AI/OCR packs',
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
    a: 'It means core PDF, image, Office, and utility tools process your selected files directly in your web browser memory without uploading them to FileZenith storage servers. Network-assisted URL utilities and CDN model loads are itemized on /data-processing.',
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

const questions = [
  {
    question: "How can I check a PDF before sending it to someone else?",
    answer: "Open the exported copy, inspect each page and review its properties. Check for visible names, addresses and unintended pages as well as hidden author details.",
    related: { href: "/utility/metadata-remover", label: "Check document properties" },
  },
  {
    question: "Is a white box over private PDF text enough to hide it?",
    answer: "A white box can leave the underlying content in the file. Use a dedicated redaction tool for sensitive information and verify the final copy separately.",
  },
  {
    question: "What should I check after using FileZenith on a shared computer?",
    answer: "Close the document tabs, check the browser’s downloads and remove any copies you no longer need from the computer. Remember that the shared computer may also keep recent-file entries.",
  },
  {
    question: "How do I report a possible security issue?",
    answer: "Use the contact page to identify the affected feature and describe what you observed. Leave passwords, access tokens and other people’s data out of the report.",
    related: { href: "/contact", label: "Contact the FileZenith team" },
  },
];

export default function SecurityPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 sm:space-y-12 text-[#474542]">
      {/* Hero Banner */}
      <section className="space-y-4 p-6 sm:p-10 rounded-[16px] bg-white border border-[#e6e3dd] text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#f5f4f1] text-[#242322] text-xs font-semibold border border-[#e6e3dd]">
          <ShieldCheck className="w-4 h-4 text-[#15803d]" aria-hidden="true" />
          <span>Browser-Local Security Architecture</span>
        </div>
        <span className="fz-eyebrow block">Zero Cloud Storage</span>
        <h1 className="fz-display text-2xl sm:text-5xl text-[#242322]">
          How FileZenith Protects Privacy-Sensitive Workflows
        </h1>
        <p className="text-sm sm:text-lg text-[#474542] leading-relaxed max-w-2xl mx-auto">
          Files are processed locally in your browser where supported, with zero file uploads to FileZenith storage servers and explicit disclosures for URL-fetch helpers.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
          <span className="px-3 py-1.5 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd]">
            In-Browser File Execution
          </span>
          <span className="px-3 py-1.5 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd]">
            No Registration Needed
          </span>
          <span className="px-3 py-1.5 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd]">
            Client-Side Browser Execution
          </span>
        </div>
      </section>

      {/* Security Pillars Grid */}
      <section className="space-y-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="fz-display text-xl sm:text-3xl text-[#242322]">
            4 Core Security Principles
          </h2>
          <p className="text-xs sm:text-sm text-[#5c5955]">
            Built around browser-local computation and transparent network boundaries. See{' '}
            <Link href="/data-processing" className="text-[#242322] font-semibold underline underline-offset-4">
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
                className="p-6 rounded-[14px] bg-white border border-[#e6e3dd] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-[8px] bg-[#f5f4f1] text-[#474542] border border-[#e6e3dd]">
                    {pillar.badge}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#242322] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#474542] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works Visual Flow */}
      <section className="bg-[#f5f4f1] rounded-[16px] p-6 sm:p-10 space-y-6 border border-[#e6e3dd]">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#242322] uppercase tracking-wider bg-white px-3 py-1 rounded-[8px] border border-[#e6e3dd]">
          <Sparkles className="w-3.5 h-3.5 text-[#c93b35]" />
          <span>Serverless Workflow</span>
        </div>
        <div className="space-y-2">
          <h2 className="fz-display text-xl sm:text-3xl text-[#242322]">
            Traditional Cloud Upload vs. FileZenith Serverless
          </h2>
          <p className="text-xs sm:text-sm text-[#474542] max-w-2xl">
            See how your document is handled differently on FileZenith compared to typical cloud-based converters.
          </p>
        </div>

        {/* Comparison Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Cloud Upload Flow */}
          <div className="p-5 rounded-[14px] bg-white border border-[#e6e3dd] space-y-3">
            <h3 className="text-sm font-semibold text-[#242322] uppercase tracking-wide flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#c93b35] inline-block"></span>
              Traditional Cloud Converters
            </h3>
            <ol className="text-xs sm:text-sm text-[#474542] space-y-2 list-decimal list-inside">
              <li>You drag &amp; drop your document onto the website.</li>
              <li>Your file is uploaded over the internet to a cloud server.</li>
              <li>The remote server processes your document on disk.</li>
              <li>You wait to download the converted file back to your PC.</li>
              <li>Potential security risk: files may persist in server backups.</li>
            </ol>
          </div>

          {/* FileZenith Local Flow */}
          <div className="p-5 rounded-[14px] bg-white border border-[#242322] space-y-3">
            <h3 className="text-sm font-semibold text-[#242322] uppercase tracking-wide flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#15803d] inline-block"></span>
              FileZenith Local Tool Flow
            </h3>
            <ol className="text-xs sm:text-sm text-[#474542] space-y-2 list-decimal list-inside">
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
          <h2 className="fz-display text-xl sm:text-3xl text-[#242322]">
            Detailed Security Breakdown
          </h2>
          <p className="text-xs sm:text-sm text-[#5c5955]">
            Comparing serverless browser-direct processing against legacy cloud PDF converters.
          </p>
        </div>

        <div className="overflow-x-auto rounded-[14px] border border-[#e6e3dd] bg-white">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#e6e3dd] bg-[#f5f4f1]">
                <th className="p-4 font-semibold text-[#242322]">Security Requirement</th>
                <th className="p-4 font-semibold text-[#242322] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803d] shrink-0" />
                  FileZenith Serverless
                </th>
                <th className="p-4 font-semibold text-[#5c5955]">Standard Cloud Tools</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e6e3dd]">
              {COMPARISON_ITEMS.map((item, idx) => (
                <tr key={idx} className="hover:bg-[#faf9f7]">
                  <td className="p-4 font-semibold text-[#242322]">{item.feature}</td>
                  <td className="p-4 font-medium text-[#242322]">{item.filezenith}</td>
                  <td className="p-4 text-[#5c5955]">{item.traditional}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Security FAQs */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="fz-display text-xl sm:text-3xl text-[#242322]">
            Security &amp; Privacy FAQs
          </h2>
          <p className="text-xs sm:text-sm text-[#5c5955]">
            Common questions about local files and network requests.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {SECURITY_FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="p-5 rounded-[14px] bg-white border border-[#e6e3dd] space-y-2"
            >
              <h3 className="text-sm sm:text-base font-semibold text-[#242322] flex items-start gap-2">
                <HelpCircle className="w-5 h-5 text-[#242322] shrink-0 mt-0.5" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#474542] leading-relaxed pl-7">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Box */}
      <div className="p-6 sm:p-8 rounded-[14px] bg-[#f5f4f1] border border-[#e6e3dd] text-center space-y-4">
        <h3 className="fz-display text-lg sm:text-2xl text-[#242322]">
          Ready to work on a file in your browser?
        </h3>
        <p className="text-xs sm:text-sm text-[#474542] max-w-md mx-auto">
          Your PDF is processed directly in your browser, helping keep your document processing private. Try all tools now.
        </p>
        <Link
          href="/"
          className="fz-btn-primary px-6 py-3 text-xs sm:text-sm"
        >
          <span>Explore All Studio Tools</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <FaqSection items={questions} />
    </main>
  );
}

import { FaqSection } from '@/components/FaqSection';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  Cpu,
  Zap,
  Sparkles,
  ArrowRight,
  Mail,
  MapPin,
  Code2,
  Award,
  ExternalLink,
  BookOpen,
  Globe,
} from 'lucide-react';

const title = 'About FileZenith — Mission, Architecture & Team';
const description = 'Meet Aaradhya Pathak and Snab Innovations behind FileZenith in Nashik, India. Learn how browser-local processing helps protect document privacy.';
const url = 'https://www.filezenith.com/about';
const images = ['https://www.filezenith.com/filezenith-og.png'];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images, type: 'website', siteName: 'FileZenith' },
  twitter: { title, description, images, card: 'summary_large_image' },
};

const questions = [
  {
    question: "Who operates FileZenith?",
    answer: "Snab Innovations operates FileZenith. The team builds browser tools for working with PDFs, images, Office documents and everyday file conversions.",
  },
  {
    question: "How does FileZenith fund its free tools?",
    answer: "Advertising helps support the site. You can review optional advertising and analytics preferences through Cookie Settings in the footer.",
    related: { href: "/privacy", label: "Read about cookies and advertising" },
  },
  {
    question: "Can I suggest a missing tool or a new file format?",
    answer: "Yes. Tell us the format you have, the output you need and an example of the problem. A short description is enough. Leave private documents and personal details out of the example.",
    related: { href: "/contact", label: "Send a tool suggestion" },
  },
];

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About FileZenith',
    description:
      'FileZenith is a free browser-first document, PDF, image, and utility platform engineered by Snab Innovations.',
    url: 'https://www.filezenith.com/about',
    mainEntity: {
      '@type': 'Organization',
      name: 'FileZenith',
      url: 'https://www.filezenith.com',
      logo: 'https://www.filezenith.com/filezenith-logo.png',
      founder: {
        '@type': 'Person',
        name: 'Aaradhya Pathak',
        jobTitle: 'Founder & Principal Software Engineer',
        url: 'https://aaradhyadev.vercel.app',
        email: 'aaradhya@snab.co.in',
        sameAs: [
          'https://aaradhyadev.vercel.app',
          'https://www.linkedin.com/in/aaradhyapathak17',
          'https://x.com/aaradhya1774',
          'https://github.com/AaradhyaproK',
        ],
      },
      parentOrganization: {
        '@type': 'Organization',
        name: 'Snab Innovations',
        url: 'https://www.snab.co.in',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Nashik',
          addressRegion: 'Maharashtra',
          postalCode: '422005',
          addressCountry: 'IN',
        },
      },
    },
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-10 sm:space-y-14 text-[#474542]">
      {/* Schema.org Microdata */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header Banner */}
      <section className="space-y-4 p-6 sm:p-10 rounded-[16px] bg-white border border-[#e6e3dd] text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#f5f4f1] text-[#242322] text-xs font-semibold border border-[#e6e3dd]">
          <Sparkles className="w-3.5 h-3.5 text-[#c93b35]" />
          <span>Our Vision &amp; Human Accountability</span>
        </div>
        <span className="fz-eyebrow block">About FileZenith</span>
        <h1 className="fz-display text-3xl sm:text-5xl text-[#242322]">
          Building Fast, Browser-First Document &amp; Utility Tools
        </h1>
        <p className="text-sm sm:text-base text-[#474542] leading-relaxed max-w-2xl mx-auto">
          FileZenith was founded to solve a massive industry flaw: uploading confidential contracts, medical records, marksheets, and identity photos to unknown remote cloud servers just to compress a file or convert an image.
        </p>
      </section>

      {/* Founder & Lead Developer E-E-A-T Spotlight */}
      <section className="p-6 sm:p-10 rounded-[14px] bg-white border border-[#e6e3dd] space-y-6">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[16px] bg-[#242322] border border-[#e6e3dd] flex items-center justify-center text-white fz-display text-3xl shrink-0">
            AP
          </div>
          <div className="space-y-3 text-center md:text-left flex-1">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#474542] bg-[#f5f4f1] px-2.5 py-0.5 rounded-[8px] border border-[#e6e3dd]">
                <Code2 className="w-3 h-3 text-[#242322]" />
                <span>Builder &amp; Maintainer</span>
              </div>
              <h2 className="fz-display text-2xl sm:text-3xl text-[#242322]">
                Aaradhya Pathak
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#5c5955]">
                Founder &amp; Lead Software Architect at Snab
              </p>
            </div>
            <p className="text-xs sm:text-sm text-[#474542] leading-relaxed">
              Aaradhya is a software engineer based in Nashik, Maharashtra, India. Frustrated by online converters that gatekeep file processing behind subscription paywalls or secretly store sensitive citizen files on third-party cloud buckets, he architected FileZenith from the ground up using client-side WebAssembly, HTML5 Canvas, and modern Web Crypto standards.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-2.5 text-xs font-semibold">
              {/* Portfolio */}
              <a
                href="https://aaradhyadev.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#f5f4f1] hover:bg-[#e6e3dd] text-[#242322] border border-[#e6e3dd] transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#242322]" />
                <span>aaradhyadev.vercel.app</span>
                <ExternalLink className="w-3 h-3 text-[#5c5955]" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/aaradhyapathak17"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#f5f4f1] hover:bg-[#e6e3dd] text-[#242322] border border-[#e6e3dd] transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-[#5c5955]" />
              </a>

              {/* X / Twitter */}
              <a
                href="https://x.com/aaradhya1774"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#242322] hover:bg-[#383634] text-white border border-[#242322] transition-colors"
              >
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <span>@aaradhya1774</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/AaradhyaproK"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#f5f4f1] hover:bg-[#e6e3dd] text-[#242322] border border-[#e6e3dd] transition-colors"
              >
                <Code2 className="w-3.5 h-3.5 text-[#242322]" />
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 text-[#5c5955]" />
              </a>

              {/* Corporate Executive Email */}
              <a
                href="mailto:aaradhya@snab.co.in"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#f5f4f1] hover:bg-[#e6e3dd] text-[#242322] border border-[#e6e3dd] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#242322]" />
                <span>aaradhya@snab.co.in</span>
              </a>

              {/* Snab Studio */}
              <a
                href="https://www.snab.co.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#f5f4f1] hover:bg-[#e6e3dd] text-[#242322] border border-[#e6e3dd] transition-colors"
              >
                <Award className="w-3.5 h-3.5 text-[#242322]" />
                <span>Snab Studio</span>
                <ExternalLink className="w-3 h-3 text-[#5c5955]" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Principles Grid */}
      <section className="space-y-4">
        <h2 className="fz-display text-xl sm:text-2xl text-[#242322] text-center">
          Our Core Engineering Principles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="p-5 sm:p-6 rounded-[14px] bg-white border border-[#e6e3dd] space-y-3">
            <div className="w-10 h-10 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-semibold text-[#242322]">Privacy-First Local Architecture</h3>
            <p className="text-xs text-[#474542] leading-relaxed">
              Core PDF compression, image conversion, and document editors run directly in your browser using JavaScript, Canvas, and WebAssembly where supported, without uploading files to FileZenith storage servers. Network helpers are disclosed on{' '}
              <Link href="/data-processing" className="text-[#242322] font-semibold underline underline-offset-4">
                Data Processing
              </Link>.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-[14px] bg-white border border-[#e6e3dd] space-y-3">
            <div className="w-10 h-10 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd] flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-semibold text-[#242322]">No Paywalls or Watermarks</h3>
            <p className="text-xs text-[#474542] leading-relaxed">
              We do not lock core conversions behind daily file paywalls or brand outputs with watermarks. Practical limits apply only to device browser memory and built-in stability caps (such as 25 MB / 4096px guards on exam resizers).
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-[14px] bg-white border border-[#e6e3dd] space-y-3">
            <div className="w-10 h-10 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd] flex items-center justify-center shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-[#242322]">Direct In-Browser Compute</h3>
            <p className="text-xs text-[#474542] leading-relaxed">
              By removing server upload bottlenecks, document processing starts immediately on your local device CPU with zero network queue delays.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Standards & Algorithmic Rigor */}
      <section className="p-6 sm:p-10 rounded-[14px] bg-white border border-[#e6e3dd] space-y-4">
        <div className="flex items-center gap-2 fz-eyebrow">
          <BookOpen className="w-4 h-4 text-[#b8322c]" />
          <span>Quality &amp; Algorithmic Rigor</span>
        </div>
        <h2 className="fz-display text-xl sm:text-2xl text-[#242322]">
          How We Maintain Format Compatibility &amp; Calculation Accuracy
        </h2>
        <div className="space-y-3 text-xs sm:text-sm text-[#474542] leading-relaxed">
          <p>
            Our browser-side converters (including JPG to PDF layout presets, Microsoft Word to Apple Pages Rich Text mapping, Apple Pages/Numbers unpackers, and size-calibrated JPEG/PDF compression) are tested directly against Chrome, Edge, Safari, and desktop Office applications. Where a browser tool cannot safely author a proprietary binary format offline—such as binary iWork `.iwa` archives—we export clean standards-based files and document the exact workflow openly.
          </p>
        </div>
      </section>

      {/* How FileZenith Is Funded */}
      <section className="p-6 sm:p-10 rounded-[14px] bg-[#f5f4f1] border border-[#e6e3dd] space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#242322]">
          <ShieldCheck className="w-4 h-4 text-[#15803d]" />
          <span>Funding &amp; Advertising Disclosure</span>
        </div>
        <h2 className="fz-display text-xl sm:text-2xl text-[#242322]">
          How FileZenith Stays Free to Use
        </h2>
        <div className="space-y-3 text-xs sm:text-sm text-[#474542] leading-relaxed">
          <p>
            FileZenith does not require accounts, paid plans, or per-file purchases, and we do not sell user data or place watermarks on exported documents.
          </p>
          <p>
            To cover domain registration, Cloudflare Workers hosting, and ongoing maintenance, we display contextual advertisements served via Google AdSense. Advertising revenue keeps every converter and exam photo tool open without paywalls.
          </p>
        </div>
      </section>

      {/* Corporate Identity & Physical Address */}
      <section className="bg-white border border-[#e6e3dd] rounded-[14px] p-6 sm:p-10 space-y-5">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#242322] uppercase tracking-wider bg-[#f5f4f1] px-3 py-1 rounded-[8px] border border-[#e6e3dd]">
          <span>Corporate &amp; Legal Entity</span>
        </div>
        <h2 className="fz-display text-xl sm:text-3xl text-[#242322]">
          Snab Software Engineering Studio
        </h2>
        <p className="text-xs sm:text-sm text-[#474542] leading-relaxed">
          FileZenith is developed and operated under <strong className="text-[#242322]">Snab Innovations</strong>, an independent software studio focused on fast, browser-first utility web applications.
        </p>
        <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#474542] font-semibold border-t border-[#e6e3dd]">
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#242322] shrink-0" />
            <span>Nashik, Maharashtra, India (PIN: 422005)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-[#242322] shrink-0" />
            <a href="mailto:hello@snab.co.in" className="text-[#242322] hover:underline transition-colors">Official Inquiries: hello@snab.co.in</a>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <div className="p-6 sm:p-8 rounded-[14px] bg-[#f5f4f1] border border-[#e6e3dd] text-center space-y-3.5">
        <h3 className="fz-display text-lg sm:text-xl text-[#242322]">
          Have feedback or need a custom preset?
        </h3>
        <p className="text-xs text-[#5c5955] max-w-md mx-auto">
          We actively review feature requests and bug reports from our global community.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="fz-btn-primary px-5 py-3 text-xs"
          >
            <span>Contact Support</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/"
            className="fz-btn-secondary px-5 py-3 text-xs"
          >
            <span>Explore All Tools</span>
          </Link>
        </div>
      </div>
      <FaqSection items={questions} />
    </main>
  );
}

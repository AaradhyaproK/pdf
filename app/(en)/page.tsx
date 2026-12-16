import type { Metadata } from 'next';
import Link from 'next/link';
import { LazyAdSlot } from '@/components/LazyAdSlot';
import { LandingToolGrid } from '@/components/LandingToolGrid';
import { HomepageHeroShowcase } from '@/components/HomepageHeroShowcase';
import { HomepageCSCBanner } from '@/components/HomepageCSCBanner';
import { HomepageTrustSection } from '@/components/HomepageTrustSection';
import { HomepageFAQAccordion } from '@/components/HomepageFAQAccordion';
import { HomepageKnowledgeHub } from '@/components/HomepageKnowledgeHub';
import {
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Lock,
} from 'lucide-react';

const HOMEPAGE_FAQS = [
  {
    q: 'How is FileZenith different from online tools like iLovePDF or Smallpdf?',
    a: 'Unlike traditional cloud tools like iLovePDF or Smallpdf that require uploading your private documents to remote cloud servers, your PDF is processed directly in your browser, helping keep your document processing private. Your confidential files never touch external servers or leave your device.',
  },
  {
    q: 'Is FileZenith really 100% free with no hidden fees or subscriptions?',
    a: "Yes! FileZenith is 100% free forever. You don't need to register an account, enter a credit card, or pay any subscription fees to access all 100+ PDF, image, and utility tools with unlimited file sizes.",
  },
  {
    q: 'Can I compress PDF files under 200KB for government job portals and college admissions?',
    a: 'Absolutely! Our specialized PDF compression tool allows students and job applicants to shrink PDF documents under 200KB or 50KB to meet strict portal requirements for government applications, passport forms, and college admissions.',
  },
  {
    q: 'Are my uploaded files or documents saved on any server?',
    a: 'No. Core PDF, image, and utility tools process files directly inside your browser where supported, with zero file uploads to FileZenith storage servers. Certain URL-fetch or third-party AI model helpers are documented separately on our Privacy and Data Processing pages.',
  },
  {
    q: 'Does FileZenith work on mobile devices and tablets?',
    a: 'Yes! FileZenith is fully responsive and optimized for Android phones, iPhones, iPads, MacBooks, Windows PCs, and Linux devices using any modern web browser.',
  },
];

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'FileZenith — Free Browser PDF, Image & Exam Tools',
  description: 'Free browser-local PDF, image, exam photo, and calculator tools. Compress PDFs, convert images, resize exam photos, and more without uploads.',
  alternates: {
    canonical: 'https://www.filezenith.com/',
    languages: {
      'en-IN': 'https://www.filezenith.com/',
      'hi-IN': 'https://www.filezenith.com/hi',
      'mr-IN': 'https://www.filezenith.com/mr',
      'x-default': 'https://www.filezenith.com/',
    },
  },
  openGraph: {
    title: 'FileZenith — Free Browser PDF, Image & Exam Tools',
    description: 'Free browser-local PDF, image, exam photo, and calculator tools. Compress PDFs, convert images, resize exam photos, and more without uploads.',
    url: 'https://www.filezenith.com',
    siteName: 'FileZenith',
    images: [
      {
        url: 'https://www.filezenith.com/filezenith-og.png',
        width: 1200,
        height: 630,
        alt: 'FileZenith — Free PDF and Image Tools',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FileZenith — 100% Free Online PDF, Image & Utility Studio',
    description: 'All-in-one private online file studio. 100+ tools. Zero server upload.',
    images: ['https://www.filezenith.com/filezenith-og.png'],
  },
};

const JSON_LD_SCHEMAS = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'FileZenith',
    url: 'https://www.filezenith.com',
    logo: 'https://www.filezenith.com/icon-512x512.png',
    description: 'Free browser-based PDF, image, exam form, and utility tools with local processing where supported.',
    sameAs: ['https://www.instagram.com/file_zenith/'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'FileZenith Online PDF & Image Studio',
    operatingSystem: 'Any (Web Browser)',
    applicationCategory: 'BusinessApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOMEPAGE_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#faf9f7] text-[#242322]">
      {/* Inject Structured Data Schemas */}
      {JSON_LD_SCHEMAS.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Tailscale Centered Hero Section on Warm Stone Alabaster Canvas */}
      <section className="bg-[#faf9f7] pt-10 sm:pt-16 pb-2 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-5">
          <h1 className="fz-display text-[36px] sm:text-[52px] lg:text-[60px] text-[#242322] leading-[1.06] tracking-[-0.03em]">
            Every PDF &amp; photo tool, kept off the cloud.
          </h1>

          <p className="text-base sm:text-lg text-[#5c5955] max-w-2xl mx-auto leading-relaxed">
            A browser-native document studio that replaces risky server uploads. Compress under 100KB or 200KB, format exam &amp; PAN photos, merge PDFs, and unlock user files right on your device.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <a href="#tools" className="fz-btn-primary">
              <span>Explore all tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              prefetch={false}
              href="/pdf/compress-to-200kb"
              className="text-sm font-medium text-[#242322] underline underline-offset-4 decoration-[#d6d2ca] hover:decoration-[#242322] py-2"
            >
              Compress PDF to 200KB
            </Link>
            <Link
              prefetch={false}
              href="/govt-job-tools"
              className="text-sm font-medium text-[#242322] underline underline-offset-4 decoration-[#d6d2ca] hover:decoration-[#242322] py-2"
            >
              Exam Photo Presets
            </Link>
          </div>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#5c5955]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#242322]" aria-hidden="true" />
              100% Free &amp; Unlimited
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-[#242322]" aria-hidden="true" />
              No Sign-Up Required
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#242322]" aria-hidden="true" />
              Also in{' '}
              <Link prefetch={false} href="/hi" className="text-[#242322] underline underline-offset-2">
                हिंदी
              </Link>{' '}
              &amp;{' '}
              <Link prefetch={false} href="/mr" className="text-[#242322] underline underline-offset-2">
                मराठी
              </Link>
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Tailscale 5-Tab Feature Switcher + Showcase Card */}
      <HomepageHeroShowcase />

      {/* Leaderboard Ad Slot */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        <LazyAdSlot slotType="header-leaderboard" />
      </div>

      {/* All Tools Showcase Section with Search & Category Filters */}
      <section id="tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <LandingToolGrid />
      </section>

      {/* CSC & Cyber Cafe Fast Daily Toolkit Spotlight Band (Pure White Contrast Band) */}
      <div className="bg-white border-y border-[#e6e3dd]">
        <HomepageCSCBanner />
      </div>

      {/* Warm Stone Feature Trust Section */}
      <div className="bg-[#faf9f7]">
        <HomepageTrustSection />
      </div>

      {/* White Guides Hub */}
      <div className="bg-white border-y border-[#e6e3dd]">
        <HomepageKnowledgeHub />
      </div>

      {/* Warm Stone FAQ Accordion */}
      <div className="bg-[#faf9f7]">
        <HomepageFAQAccordion faqs={HOMEPAGE_FAQS} />
      </div>
    </main>
  );
}

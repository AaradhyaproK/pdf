import type { Metadata } from 'next';
import Link from 'next/link';
import { LazyAdSlot } from '@/components/LazyAdSlot';
import { LandingToolGrid } from '@/components/LandingToolGrid';
import { HomepageHeroShowcase } from '@/components/HomepageHeroShowcase';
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
    a: 'Traditional cloud tools upload documents to remote processing clusters. FileZenith executes core PDF, image, Apple iWork, and utility routines inside your local browser memory via JavaScript, HTML5 Canvas, and WebAssembly (except optional URL fetching inside HTML-to-PDF and one-time static model weights fetched from CDNs).',
  },
  {
    q: 'Is there any account signup, watermark, or daily file cap?',
    a: 'Tools are free to use without registration, per-file quotas, or output watermarks across PDF, JPG-to-PDF, image, Apple Office, and utility workflows.',
  },
  {
    q: 'Can I compress PDF files under 100KB or 200KB for email and web forms?',
    a: 'FileZenith includes dedicated 100KB and 200KB presets (/pdf/compress-to-100kb and /pdf/compress-to-200kb) plus manual target KB sliders inside /pdf/compress.',
  },
  {
    q: 'How do Word to Pages and Apple Pages to Word work without macOS or iCloud?',
    a: 'Pages to Word unpacks Mac .pages containers inside browser memory into Word .docx. Word to Pages converts .docx files into clean Rich Text (.rtf) or stripped DOCX that Apple Pages opens and edits directly on macOS, iPadOS, and iOS.',
  },
  {
    q: 'Does FileZenith work on mobile phones and tablets?',
    a: 'The interface runs in Android Chrome, iPhone Safari, Edge, and Firefox browsers alongside desktop systems—note that multi-hundred-page scan PDFs can hit mobile device RAM limits on phones with 4GB memory or less.',
  },
];

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'FileZenith — Browser PDF, JPG to PDF & Office Tools',
  description:
    'Convert JPG to PDF free online, convert Word to Apple Pages and .pages to Word, and compress or edit PDFs privately inside your browser.',
  alternates: {
    canonical: 'https://www.filezenith.com/',
  },
  openGraph: {
    title: 'FileZenith — Browser PDF, JPG to PDF & Office Tools',
    description:
      'Convert JPG to PDF free online, convert Word to Apple Pages and .pages to Word, and compress or edit PDFs privately inside your browser.',
    url: 'https://www.filezenith.com',
    siteName: 'FileZenith',
    images: [
      {
        url: 'https://www.filezenith.com/filezenith-og.png',
        width: 1200,
        height: 630,
        alt: 'FileZenith — Private Browser PDF, JPG to PDF & Office Tools',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FileZenith — Browser PDF, JPG to PDF & Office Tools',
    description:
      'Convert JPG to PDF free online, convert Word to Apple Pages and .pages to Word, and compress PDFs privately in your browser.',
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
    description:
      'Browser-based PDF, JPG to PDF, image, Apple iWork, and document tools designed for client-side workflows without uploads.',
    sameAs: ['https://www.instagram.com/file_zenith/'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'FileZenith Online PDF, JPG to PDF & Office Studio',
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
            Every PDF, JPG &amp; Office tool, kept off the cloud.
          </h1>

          <p className="text-base sm:text-lg text-[#5c5955] max-w-2xl mx-auto leading-relaxed">
            A browser-native document studio replacing risky server uploads. Convert JPG to PDF free online, bridge Word to Apple Pages, compress under 200KB, and edit files directly on your device.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <a href="#tools" className="fz-btn-primary">
              <span>Explore all tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              prefetch={false}
              href="/image/pics-to-pdf"
              className="text-sm font-medium text-[#242322] underline underline-offset-4 decoration-[#d6d2ca] hover:decoration-[#242322] py-2"
            >
              JPG to PDF Online Free
            </Link>
            <Link
              prefetch={false}
              href="/utility/word-to-pages"
              className="text-sm font-medium text-[#242322] underline underline-offset-4 decoration-[#d6d2ca] hover:decoration-[#242322] py-2"
            >
              Word to Apple Pages
            </Link>
          </div>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#5c5955]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#242322]" aria-hidden="true" />
              Free &bull; No Watermark
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-[#242322]" aria-hidden="true" />
              No Sign-Up Required
            </span>
            <Link prefetch={false} href="/data-processing" className="inline-flex items-center gap-1.5 text-[#242322] underline underline-offset-2">
              <ShieldCheck className="w-4 h-4 text-[#242322]" aria-hidden="true" />
              Local Browser Architecture
            </Link>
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

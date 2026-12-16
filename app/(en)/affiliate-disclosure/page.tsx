import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldAlert,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  FileCheck,
  Scale,
  Sparkles,
  Lock,
  Mail,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Affiliate Disclosure & Commercial Transparency',
  description:
    'Read FileZenith’s affiliate disclosure. Learn how we maintain editorial independence, evaluate digital tools, and disclose commercial compensation.',
  keywords: [
    'FileZenith affiliate disclosure',
    'commercial transparency',
    'editorial independence',
    'referral compensation policy',
    'FTC disclosure',
  ],
  alternates: {
    canonical: 'https://www.filezenith.com/affiliate-disclosure',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Affiliate Disclosure & Commercial Transparency — FileZenith',
    description:
      'Transparent disclosure of affiliate relationships, evaluation standards, and editorial independence on FileZenith.',
    url: 'https://www.filezenith.com/affiliate-disclosure',
    siteName: 'FileZenith',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://www.filezenith.com/api/og?title=Affiliate+Disclosure&category=Transparency',
        width: 1200,
        height: 630,
        alt: 'FileZenith Affiliate Disclosure and Commercial Transparency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Affiliate Disclosure & Commercial Transparency — FileZenith',
    description:
      'Transparent disclosure of affiliate relationships, evaluation standards, and editorial independence on FileZenith.',
    images: [
      'https://www.filezenith.com/api/og?title=Affiliate+Disclosure&category=Transparency',
    ],
  },
};

export default function AffiliateDisclosurePage() {
  const lastUpdated = 'October 2026';

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.filezenith.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Affiliate Disclosure',
        item: 'https://www.filezenith.com/affiliate-disclosure',
      },
    ],
  };

  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Affiliate Disclosure & Commercial Transparency — FileZenith',
    url: 'https://www.filezenith.com/affiliate-disclosure',
    description:
      'FileZenith affiliate disclosure statement, commercial guidelines, and editorial independence standards.',
    publisher: {
      '@type': 'Organization',
      name: 'Snab Innovations',
      url: 'https://snab.co.in',
    },
  };

  return (
    <main className="min-h-screen bg-[#faf9f7] pt-6 pb-24 px-4 sm:px-6 lg:px-8 text-[#474542]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-[#5c5955]">
          <Link href="/" className="hover:text-[#242322] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#5c5955]" />
          <span className="text-[#242322] font-semibold">Affiliate Disclosure</span>
        </nav>

        {/* Header Title Section */}
        <div className="space-y-3 bg-white p-6 sm:p-10 rounded-[16px] border border-[#e6e3dd]">
          <div className="inline-flex items-center gap-2 rounded-[8px] bg-[#f5f4f1] px-3 py-1 text-xs font-semibold text-[#242322] border border-[#e6e3dd]">
            <Scale className="h-3.5 w-3.5 text-[#242322]" />
            <span>Trust, Ethics &amp; Transparency</span>
          </div>
          <span className="fz-eyebrow block">Commercial Disclosure</span>
          <h1 className="fz-display text-3xl sm:text-5xl text-[#242322]">
            Affiliate Disclosure
          </h1>
          <p className="text-xs font-medium text-[#5c5955]">
            Official Policy Document &bull; Last updated: {lastUpdated} &bull; Snab Innovations
          </p>
        </div>

        {/* Core Content Canvas */}
        <div className="rounded-[14px] border border-[#e6e3dd] bg-white p-6 sm:p-10 space-y-8 text-[#474542] text-sm leading-relaxed">
          {/* Core Primary Disclosure Callout */}
          <div className="rounded-[12px] border border-[#e6e3dd] bg-[#f5f4f1] p-5 sm:p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-[#242322] font-semibold text-base">
              <ShieldAlert className="h-5 w-5 text-[#b8322c] shrink-0" />
              <span>Clear &amp; Conspicuous Statement</span>
            </div>
            <p className="text-sm text-[#474542] leading-relaxed font-medium">
              Certain outbound links on FileZenith may be affiliate or referral links. If you click on an affiliate link and subsequently purchase or register for a service, FileZenith may receive a referral commission at zero additional cost to you.
            </p>
          </div>

          {/* Section 1: Purpose of Commercial Disclosures */}
          <section className="space-y-3">
            <h2 className="fz-display text-xl text-[#242322]">1. Purpose of Commercial Disclosures</h2>
            <p>
              FileZenith (filezenith.com), published by <strong className="text-[#242322]">Snab Innovations</strong>, is dedicated to absolute transparency with our readers. This disclosure aligns with consumer protection frameworks, including the United States Federal Trade Commission (FTC) Guides Concerning the Use of Endorsements and Testimonials in Advertising, the UK Advertising Standards Authority (ASA), and Indian Consumer Protection (E-Commerce) Rules.
            </p>
            <p>
              Our mission is to provide 100+ fast, private, and 100% free web utilities (including PDF compression, OCR, document conversion, passport photo makers, exam photo resizers, and financial calculators). To keep these tools entirely free and accessible with zero mandatory subscriptions, we offset infrastructure, research, and development costs through contextual advertisements and select affiliate partnerships.
            </p>
          </section>

          {/* Section 2: How Affiliate Links Work */}
          <section className="space-y-3">
            <h2 className="fz-display text-xl text-[#242322]">2. How Affiliate Links Work</h2>
            <p>
              When you click on an outbound link identified as an affiliate or partner referral link, a standard tracking cookie or parameter may be utilized by the destination platform or affiliate network (e.g., PartnerStack, Impact, CJ, or direct SaaS affiliate portals). If you choose to open an account or purchase a subscription, the provider pays FileZenith a small referral commission.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="rounded-[12px] border border-[#e6e3dd] bg-[#faf9f7] p-4 space-y-1.5 text-xs">
                <div className="font-semibold text-[#242322] flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#15803d] shrink-0" />
                  <span>Zero Cost Surcharge</span>
                </div>
                <p className="text-[#5c5955]">
                  You never pay a single cent more by clicking a link on FileZenith. Pricing, discounts, and terms remain identical to or better than standard direct provider channels.
                </p>
              </div>

              <div className="rounded-[12px] border border-[#e6e3dd] bg-[#faf9f7] p-4 space-y-1.5 text-xs">
                <div className="font-semibold text-[#242322] flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#15803d] shrink-0" />
                  <span>Explicit Context</span>
                </div>
                <p className="text-[#5c5955]">
                  Commercial relationships are openly disclosed on pages where affiliate recommendations or tool sponsorships exist.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Editorial Independence */}
          <section className="space-y-3">
            <h2 className="fz-display text-xl text-[#242322]">3. Editorial Independence &amp; Integrity</h2>
            <p>
              Our guides, calculation explanations, and tool evaluations are created by our editorial desk and founder, Aaradhya Pathak, with strict factual rigor. Commercial partnerships never dictate our tool rankings or technical verdicts:
            </p>
            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#15803d] shrink-0 mt-0.5" />
                <span><strong className="text-[#242322]">Objective Benchmarks:</strong> We evaluate tools based strictly on performance, security, speed, and genuine utility to students, job applicants, and professionals.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#15803d] shrink-0 mt-0.5" />
                <span><strong className="text-[#242322]">No Pay-for-Rank:</strong> External software vendors cannot purchase higher rankings, favorable reviews, or biased comparison scores on FileZenith.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#15803d] shrink-0 mt-0.5" />
                <span><strong className="text-[#242322]">Inclusion of Non-Affiliates:</strong> We regularly highlight, document, and build presets for government portals (SSC, UPSC, NTA, IBPS) and open-source standards with which we have zero commercial connection.</span>
              </li>
            </ul>
          </section>

          {/* Section 4: Browser-First File Handling & Script Isolation */}
          <section className="space-y-3">
            <h2 className="fz-display text-xl text-[#242322]">4. Browser-First File Handling &amp; Partner Isolation</h2>
            <div className="p-4 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd] space-y-2 text-xs text-[#474542]">
              <div className="flex items-center gap-2 font-semibold text-[#242322] text-sm">
                <ShieldCheck className="h-4 w-4 text-[#15803d]" />
                <span>How Files Are Handled</span>
              </div>
              <p className="leading-relaxed">
                Affiliate partners have no access to the files, PDFs, or images you open inside FileZenith tools. Standard PDF, image, and utility workflows process documents directly in your browser without uploading files to FileZenith servers, while tools that need optional URL fetching or server helpers note that behavior explicitly on the tool page and in our <a href="/data-processing" className="text-[#242322] font-semibold underline underline-offset-4">Data Processing documentation</a>.
              </p>
            </div>
          </section>

          {/* Section 5: Independent Verification with Providers */}
          <section className="space-y-3">
            <h2 className="fz-display text-xl text-[#242322]">5. Independent Verification with External Providers</h2>
            <p>
              Software pricing, portal exam specifications, and statutory tax slabs evolve over time. While our editorial desk continually updates our 100+ tools and documentation, we strongly urge users to independently verify third-party pricing, terms of service, and official recruitment notifications directly on respective official government or provider portals.
            </p>
          </section>

          {/* Section 6: Corporate Contact & Feedback */}
          <section className="space-y-3 border-t border-[#e6e3dd] pt-6">
            <h2 className="fz-display text-xl text-[#242322]">6. Corporate Contact &amp; Questions</h2>
            <p className="text-xs text-[#5c5955] leading-relaxed">
              FileZenith is developed, maintained, and operated by <strong className="text-[#242322]">Snab Innovations</strong>. If you have questions about our commercial relationships, wish to report an inaccurate recommendation, or need further details:
            </p>
            <div className="rounded-[12px] border border-[#e6e3dd] bg-[#f5f4f1] p-5 text-xs space-y-1.5 text-[#474542] font-medium">
              <div><strong className="text-[#242322]">Operating Entity:</strong> Snab Innovations</div>
              <div><strong className="text-[#242322]">Founder &amp; Lead Creator:</strong> Aaradhya Pathak</div>
              <div><strong className="text-[#242322]">Registered Address:</strong> Nashik, Maharashtra, India (PIN: 422005)</div>
              <div>
                <strong className="text-[#242322]">Official Email:</strong>{' '}
                <a href="mailto:hello@snab.co.in" className="text-[#242322] underline underline-offset-4 font-semibold">
                  hello@snab.co.in
                </a>
              </div>
              <div>
                <strong className="text-[#242322]">Related Policies:</strong>{' '}
                <Link href="/editorial-policy" className="text-[#242322] underline underline-offset-4 font-semibold">
                  Editorial Policy
                </Link>
                {' '}&bull;{' '}
                <Link href="/privacy" className="text-[#242322] underline underline-offset-4 font-semibold">
                  Privacy Policy
                </Link>
                {' '}&bull;{' '}
                <Link href="/terms" className="text-[#242322] underline underline-offset-4 font-semibold">
                  Terms of Service
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

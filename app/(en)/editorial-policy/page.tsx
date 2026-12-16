import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BookOpen,
  CheckCircle2,
  FileCheck,
  ShieldCheck,
  RefreshCw,
  HelpCircle,
  Building2,
  Mail,
  AlertTriangle,
  Scale,
  Sparkles,
  ChevronRight,
  UserCheck,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Editorial Policy & Research Standards',
  description:
    'Discover FileZenith’s editorial policy: our research methodology, primary sourcing standards, calculation verification, and editorial independence.',
  keywords: [
    'FileZenith editorial policy',
    'document standards research',
    'source verification guidelines',
    'editorial independence',
    'calculation verification',
    'correction policy',
  ],
  alternates: {
    canonical: 'https://www.filezenith.com/editorial-policy',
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
    title: 'Editorial Policy & Research Standards — FileZenith',
    description:
      'How FileZenith researches, verifies, tests, and updates document tools, exam photo guidelines, and calculators.',
    url: 'https://www.filezenith.com/editorial-policy',
    siteName: 'FileZenith',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://www.filezenith.com/api/og?title=Editorial+Policy+%26+Standards&category=Trust+%26+Standards',
        width: 1200,
        height: 630,
        alt: 'FileZenith Editorial Policy and Research Standards',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Editorial Policy & Research Standards — FileZenith',
    description:
      'Research standards, calculation testing, and editorial integrity protocols at FileZenith.',
    images: [
      'https://www.filezenith.com/api/og?title=Editorial+Policy+%26+Standards&category=Trust+%26+Standards',
    ],
  },
};

export default function EditorialPolicyPage() {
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
        name: 'Editorial Policy',
        item: 'https://www.filezenith.com/editorial-policy',
      },
    ],
  };

  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Editorial Policy & Research Standards — FileZenith',
    url: 'https://www.filezenith.com/editorial-policy',
    description:
      'Official documentation of FileZenith editorial standards, source verification rules, and tool validation protocols.',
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
          <span className="text-[#242322] font-semibold">Editorial Policy</span>
        </nav>

        {/* Header Title Section */}
        <div className="space-y-3 bg-white p-6 sm:p-10 rounded-[16px] border border-[#e6e3dd]">
          <div className="inline-flex items-center gap-2 rounded-[8px] bg-[#f5f4f1] px-3 py-1 text-xs font-semibold text-[#242322] border border-[#e6e3dd]">
            <BookOpen className="h-3.5 w-3.5 text-[#242322]" />
            <span>Editorial Standards &amp; E-E-A-T Framework</span>
          </div>
          <span className="fz-eyebrow block">Editorial Governance</span>
          <h1 className="fz-display text-3xl sm:text-5xl text-[#242322]">
            Editorial Policy &amp; Standards
          </h1>
          <p className="text-xs font-medium text-[#5c5955]">
            Research Standards, Source Verification &amp; Technical Accuracy Protocols &bull; Published by Snab Innovations &bull; Last updated: {lastUpdated}
          </p>
        </div>

        {/* Core Content Canvas */}
        <div className="rounded-[14px] border border-[#e6e3dd] bg-white p-6 sm:p-10 space-y-8 text-[#474542] text-sm leading-relaxed">
          {/* Author Byline & Core Commitment */}
          <div className="rounded-[12px] border border-[#e6e3dd] bg-[#f5f4f1] p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[8px] bg-white border border-[#e6e3dd] flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5 text-[#242322]" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#242322]">Authored &amp; Maintained by Aaradhya Pathak</p>
                <p className="text-[11px] text-[#5c5955] font-medium">Founder &amp; Lead Full-Stack Developer &bull; Snab Innovations</p>
              </div>
            </div>
            <p className="text-xs text-[#474542] leading-relaxed">
              Because job applicants, students, accountants, and businesses rely on FileZenith to generate official passport photos, format exam signatures, calculate statutory taxes, and compress legal contracts, mathematical precision, primary sourcing, and absolute data privacy are non-negotiable.
            </p>
          </div>

          {/* Section 1: Editorial Mission */}
          <section className="space-y-3">
            <h2 className="fz-display text-xl text-[#242322]">1. Editorial Mission &amp; Purpose</h2>
            <p>
              FileZenith (filezenith.com) is an independent client-side digital utility studio. We deliver 100+ document conversion tools, PDF manipulation tools, exam photo resizers, and financial calculators without requiring server uploads, logins, or paid subscription gates.
            </p>
            <p>
              Every tutorial, calculation preset, and guide on FileZenith is written to provide authoritative, step-by-step assistance. We strictly reject AI-generated generic filler, unverified hearsay, and uncorroborated specifications.
            </p>
          </section>

          {/* Section 2: Sourcing Standards & Official Government Documents */}
          <section className="space-y-3">
            <h2 className="fz-display text-xl text-[#242322]">2. Primary Sourcing &amp; Regulatory Verification</h2>
            <p>
              Every preset dimension, file size restriction (e.g., 20KB, 50KB, 100KB, 200KB), and statutory financial formula is verified directly against official primary sources:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="rounded-[12px] border border-[#e6e3dd] bg-[#faf9f7] p-4 space-y-1.5 text-xs">
                <div className="font-semibold text-[#242322] flex items-center gap-1.5">
                  <FileCheck className="h-4 w-4 text-[#242322] shrink-0" />
                  <span>Exam Recruitment Portals</span>
                </div>
                <p className="text-[#5c5955]">
                  Official notification guidelines published by the Staff Selection Commission (SSC), Union Public Service Commission (UPSC), National Testing Agency (NEET, JEE, CUET), and Institute of Banking Personnel Selection (IBPS).
                </p>
              </div>

              <div className="rounded-[12px] border border-[#e6e3dd] bg-[#faf9f7] p-4 space-y-1.5 text-xs">
                <div className="font-semibold text-[#242322] flex items-center gap-1.5">
                  <FileCheck className="h-4 w-4 text-[#15803d] shrink-0" />
                  <span>Statutory Tax &amp; Finance Authorities</span>
                </div>
                <p className="text-[#5c5955]">
                  Official tax schedules, standard deduction updates, and slab tables published by the Central Board of Direct Taxes (CBDT), Ministry of Finance, and the Reserve Bank of India (RBI).
                </p>
              </div>

              <div className="rounded-[12px] border border-[#e6e3dd] bg-[#faf9f7] p-4 space-y-1.5 text-xs">
                <div className="font-semibold text-[#242322] flex items-center gap-1.5">
                  <FileCheck className="h-4 w-4 text-[#242322] shrink-0" />
                  <span>ISO Document Standards</span>
                </div>
                <p className="text-[#5c5955]">
                  Standard ISO 32000 specifications for PDF document structures, font embedding rules, raster image downsampling parameters, and client-side WebAssembly execution engines.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Technical Validation & Calculation Testing */}
          <section className="space-y-3">
            <h2 className="fz-display text-xl text-[#242322]">3. Mathematical Verification &amp; Tool Testing</h2>
            <p>
              Before deploying any calculation engine or image processing preset, our team conducts thorough automated and manual edge-case evaluations:
            </p>
            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#15803d] shrink-0 mt-0.5" />
                <span><strong className="text-[#242322]">Binary Search Precision:</strong> For strict target file sizes (such as compressing photos under 20KB or 50KB for government job portals), our client-side image engine conducts an iterative binary search across WebP/JPEG quality levels to ensure output lands safely within the portal bracket (e.g. ~45KB).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#15803d] shrink-0 mt-0.5" />
                <span><strong className="text-[#242322]">Two-Way Mathematical Parity:</strong> Financial formulas (EMI amortization schedules, compound interest for SIPs, Old vs. New tax regime comparison) are verified against official government calculators to confirm 100% decimal precision without rounding drift.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#15803d] shrink-0 mt-0.5" />
                <span><strong className="text-[#242322]">Browser Memory Sandbox Testing:</strong> All tools are validated across mobile Chrome, iOS Safari, desktop Firefox, and Edge to confirm 0-byte server transmission.</span>
              </li>
            </ul>
          </section>

          {/* Section 4: Routine Updates & Revision Protocol */}
          <section className="space-y-3">
            <h2 className="fz-display text-xl text-[#242322]">4. Update Cycles &amp; Notification Tracking</h2>
            <p>
              Exam notification rules, format requirements, and fiscal tax slabs change over time. We maintain an active monitoring protocol:
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2 rounded-[12px] border border-[#e6e3dd] bg-[#faf9f7] p-3.5">
                <RefreshCw className="h-4 w-4 text-[#242322] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#242322]">Recruitment Cycle Audits:</strong> Whenever annual recruitment notifications are issued by SSC, UPSC, NTA, or State PSCs, our preset dimensions (e.g. 3.5cm x 4.5cm, 20-50KB) are audited immediately for changes.
                </div>
              </div>
              <div className="flex items-start gap-2 rounded-[12px] border border-[#e6e3dd] bg-[#faf9f7] p-3.5">
                <RefreshCw className="h-4 w-4 text-[#242322] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#242322]">Annual Union Budget Reviews:</strong> Income Tax regime slabs, surcharge thresholds, and rebate amendments are updated every fiscal year upon official government gazette publication.
                </div>
              </div>
              <div className="flex items-start gap-2 rounded-[12px] border border-[#e6e3dd] bg-[#faf9f7] p-3.5">
                <RefreshCw className="h-4 w-4 text-[#242322] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#242322]">Transparent Revision Dates:</strong> Every article and guide contains clear published and modified timestamps so users can evaluate currency.
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: Editorial Independence & Advertising */}
          <section className="space-y-3">
            <h2 className="fz-display text-xl text-[#242322]">5. Editorial Independence &amp; Commercial Separation</h2>
            <p>
              FileZenith enforces strict firewalls between editorial content and advertising partnerships:
            </p>
            <p>
              Advertisers and affiliate networks have zero influence over which tools we develop, how our algorithms compress files, or what recommendations our educational guides provide. We do not accept sponsored content that requires positive ratings or restricts critical evaluation.
            </p>
            <p>
              For further commercial information, please read our{' '}
              <Link href="/affiliate-disclosure" className="text-[#242322] font-semibold underline underline-offset-4">
                Affiliate Disclosure
              </Link>.
            </p>
          </section>

          {/* Section 6: Professional Advice Disclaimer & Contact */}
          <section className="space-y-3">
            <h2 className="fz-display text-xl text-[#242322]">6. Professional Advice Disclaimer &amp; Contact</h2>
            <div className="rounded-[12px] border border-[#e6e3dd] bg-[#f5f4f1] p-4 space-y-2 text-xs text-[#474542]">
              <div className="font-semibold flex items-center gap-1.5 text-[#242322]">
                <AlertTriangle className="h-4 w-4 text-[#b45309] shrink-0" />
                <span>Notice on Financial, Legal &amp; Examination Decisions</span>
              </div>
              <p className="text-[#5c5955]">
                Calculations and tutorials provided on FileZenith are intended for general utility and educational guidance. While our formulas are rigorously verified, they do not constitute formal financial, chartered accountancy, or legal advice. Users must always consult their official recruitment notification or licensed tax professional for high-stakes applications.
              </p>
            </div>

            <div className="rounded-[12px] border border-[#e6e3dd] bg-[#f5f4f1] p-5 text-xs space-y-1.5 text-[#474542] font-medium pt-4 mt-4">
              <div><strong className="text-[#242322]">Publishing Entity:</strong> Snab Innovations</div>
              <div><strong className="text-[#242322]">Lead Developer:</strong> Aaradhya Pathak (<a href="mailto:aaradhya@snab.co.in" className="text-[#242322] underline underline-offset-4 font-semibold">aaradhya@snab.co.in</a>)</div>
              <div><strong className="text-[#242322]">Corporate Address:</strong> Nashik, Maharashtra, India (PIN: 422005)</div>
              <div>
                <strong className="text-[#242322]">Editorial Contact &amp; Corrections:</strong>{' '}
                <a href="mailto:editorial@filezenith.com" className="text-[#242322] underline underline-offset-4 font-semibold">
                  editorial@filezenith.com
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

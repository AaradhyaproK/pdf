import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPostSummaries } from '@/lib/blog';
import { LazyAdSlot } from '@/components/LazyAdSlot';
import { BlogFilterableList } from '@/components/blog/BlogFilterableList';
import { BookOpen, ShieldCheck, ArrowRight, Sparkles, Wrench, CheckCircle2, Lock, Zap } from 'lucide-react';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com';
const blogOgImage = `${siteUrl}/api/og?title=${encodeURIComponent('Guides, Tutorials & Practical File Tips')}&category=${encodeURIComponent('Knowledge Hub')}&desc=${encodeURIComponent('Step-by-step exam photo resizing, 20KB/50KB compression & PDF optimization guides')}&badge=${encodeURIComponent('43+ Free Tutorials')}`;

export const metadata: Metadata = {
  title: 'Guides, Tutorials & Practical File Tips',
  description: 'Step-by-step guides on compressing images to 20KB–50KB, shrinking PDFs to 100KB–200KB, exam photo rules, and browser privacy.',
  keywords: [
    'filezenith blog',
    'file processing tutorials and guides',
    'how to compress image to 20kb online free',
    'how to compress image to 50kb for job forms',
    'how to compress pdf to 200kb online',
    'how to compress pdf to 100kb without losing quality',
    'passport size photo dimensions 2026 guidelines',
    'rrb ntpc photo and signature specifications',
    'ssc cgl chsl photo resizer guide with date stamp',
    'how to convert heic to jpg on windows pc free',
    'how to remove password from sbi bank statement pdf',
    'how to convert scanned pdf to editable word docx',
    'how to print aadhaar card on pvc a4 cut piece guide',
    'how to calculate electricity bill from meter reading',
    'home loan emi calculation formula and guide',
    'old vs new tax regime fy 2026-27 comparison guide',
    'client side private document processing benefits'
  ],
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    title: 'Guides, Tutorials & Practical File Tips',
    description: 'Step-by-step guides on compressing images to 20KB–50KB, shrinking PDFs to 100KB–200KB, exam photo rules, and browser privacy.',
    url: `${siteUrl}/blog`,
    siteName: 'FileZenith',
    type: 'website',
    images: [
      {
        url: blogOgImage,
        width: 1200,
        height: 630,
        alt: 'FileZenith Unified Knowledge & Guides Hub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Guides, Tutorials & Practical File Tips',
    description: 'Step-by-step guides on compressing images to 20KB–50KB, shrinking PDFs to 100KB–200KB, exam photo rules, and browser privacy.',
    images: [blogOgImage],
  },
};

export const dynamic = 'force-static';

export default function BlogIndexPage() {
  const posts = getAllPostSummaries();

  // 1. Blog Collection Schema
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'FileZenith Guides, Tutorials & Practical File Tips',
    description: 'Practical guides on compressing images to 20KB–50KB, shrinking PDFs under 100KB–200KB, exam photo rules, and browser privacy.',
    url: `${siteUrl}/blog`,
    publisher: {
      '@type': 'Organization',
      name: 'FileZenith',
      url: siteUrl,
      logo: `${siteUrl}/filezenith-logo.png`,
    },
    blogPost: posts.slice(0, 15).map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      url: `${siteUrl}/blog/${post.slug}`,
      datePublished: post.date,
      dateModified: post.date,
      author: {
        '@type': 'Organization',
        name: 'FileZenith Editorial Team',
        url: siteUrl,
      },
    })),
  };

  // 2. BreadcrumbList Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Guides & Blog',
        item: `${siteUrl}/blog`,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#faf9f7] pb-28 sm:pb-24 text-[#242322]">
      {/* Inject Structured Data Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Clean White-Canvas Editorial Header (Design.md) */}
      <section className="bg-[#faf9f7] pt-10 sm:pt-16 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-8 border-b border-[#e6e3dd]">
        <div className="max-w-7xl mx-auto text-center space-y-4 sm:space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#242322]">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <BookOpen className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
              FileZenith Knowledge Hub
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5f4f1] border border-[#e6e3dd]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981]" aria-hidden="true" />
              100% Free • Practical Guides
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
              Zero Cloud Server Uploads
            </span>
          </div>

          <span className="fz-eyebrow block">Editorial Knowledge Hub</span>
          <h1 className="fz-display text-3xl sm:text-5xl lg:text-6xl text-[#242322] leading-[1.08]">
            Guides, Tutorials &amp; Practical File Tips
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-[#374151] max-w-2xl mx-auto leading-relaxed">
            Explore comprehensive step-by-step guides on exam photo resizing, signature cleanup, 20KB &amp; 50KB compression, PDF workflows, and privacy-first web tools.
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium text-[#4b5563]">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <Sparkles className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" /> {posts.length}+ Verified Tutorials
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <Lock className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" /> 100% Client-Side Privacy
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <Zap className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" /> Free Forever
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <LazyAdSlot slotType="header-leaderboard" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Filterable Articles Column */}
          <div className="lg:col-span-8">
            <BlogFilterableList initialPosts={posts} />
          </div>

          {/* Sticky Sidebar Column */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-20 self-start">
            <div className="bg-white border border-[#e6e3dd] rounded-[14px] p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#242322] font-mono font-semibold text-xs uppercase tracking-wider border-b border-[#e6e3dd] pb-3">
                <Sparkles className="w-4 h-4 text-[#242322]" aria-hidden="true" />
                <span>Govt Exam &amp; ID Tools</span>
              </div>
              <ul className="space-y-2 text-xs font-medium text-[#242322]">
                <li>
                  <Link href="/tools/ssc-photo-resizer" className="p-3 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>SSC Photo Resizer (20-50KB)</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
                <li>
                  <Link href="/tools/signature-resizer-10-to-20kb" className="p-3 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>Signature Resizer (10-20KB)</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
                <li>
                  <Link href="/tools/upsc-photo-resizer" className="p-3 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>UPSC OTR Photo Resizer</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
                <li>
                  <Link href="/tools/aadhaar-card-print" className="p-3 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>Aadhaar Card Print Tool</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
                <li>
                  <Link href="/image/compress-to-20kb" className="p-3 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>Compress Image to 20KB</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
                <li>
                  <Link href="/image/compress-to-50kb" className="p-3 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>Compress Image to 50KB</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="bg-[#f5f4f1] border border-[#e6e3dd] rounded-[14px] p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#242322] font-mono font-semibold text-xs uppercase tracking-wider border-b border-[#e6e3dd] pb-3">
                <Wrench className="w-4 h-4 text-[#242322]" aria-hidden="true" />
                <span>Popular FileZenith Tools</span>
              </div>
              <ul className="space-y-2 text-xs font-medium text-[#242322]">
                <li>
                  <Link href="/pdf/compress" className="p-3 rounded-[8px] bg-white hover:bg-[#faf9f7] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>Compress PDF Online</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
                <li>
                  <Link href="/pdf/merge" className="p-3 rounded-[8px] bg-white hover:bg-[#faf9f7] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>Merge PDF Files</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
                <li>
                  <Link href="/image/pics-to-pdf" className="p-3 rounded-[8px] bg-white hover:bg-[#faf9f7] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>Pics to PDF Converter</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
                <li>
                  <Link href="/image/png-to-jpg" className="p-3 rounded-[8px] bg-white hover:bg-[#faf9f7] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>PNG to JPG Converter</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="w-full">
              <LazyAdSlot slotType="sticky-sidebar" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

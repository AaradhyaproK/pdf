import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPostSummaries } from '@/lib/blog';
import { LazyAdSlot } from '@/components/LazyAdSlot';
import { BlogFilterableList } from '@/components/blog/BlogFilterableList';
import { BookOpen, ShieldCheck, ArrowRight, Wrench, CheckCircle2, Lock } from 'lucide-react';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com';
const blogOgImage = `${siteUrl}/api/og?title=${encodeURIComponent('Exam Photo, Aadhaar & PAN Guides')}&category=${encodeURIComponent('Documentation')}&desc=${encodeURIComponent('Dimensions, kilobyte limits, and browser formatting notes')}&badge=${encodeURIComponent('Portal Specs')}`;

export const metadata: Metadata = {
  title: 'Guides, Portal Dimensions & File Format Specs',
  description: 'Step-by-step formatting specs for Aadhaar PVC printing, e-Aadhaar masking, PAN 213x213 px photos, passport prints, and competitive exam portals.',
  keywords: [
    'aadhaar card print size 85.6x54 mm',
    'pan card photo size 213x213 pixels',
    'passport size photo 3.5x4.5 cm',
    'ssc photo signature size 20kb 50kb',
    'rrb ntpc photo guidelines',
    'ibps po photo 200x230',
    'jee cuet 80 percent face photo',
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

      {/* Header */}
      <section className="bg-[#faf9f7] pt-10 sm:pt-16 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-8 border-b border-[#e6e3dd]">
        <div className="max-w-7xl mx-auto text-center space-y-4 sm:space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#242322]">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <BookOpen className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
              Portal Sizing Documentation
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5f4f1] border border-[#e6e3dd]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981]" aria-hidden="true" />
              {posts.length} Reference Guides
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
              Verify Active Exam Brochure Before Upload
            </span>
          </div>

          <span className="fz-eyebrow block">Portal Documentation</span>
          <h1 className="fz-display text-3xl sm:text-5xl lg:text-6xl text-[#242322] leading-[1.08]">
            Portal Sizing, Aadhaar Print &amp; Exam Photo Guides
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-[#374151] max-w-2xl mx-auto leading-relaxed">
            Pixel dimensions, DPI rules, kilobyte ceilings, and print scaling instructions across Indian exam, PAN, Aadhaar, and passport workflows.
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium text-[#4b5563]">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <Lock className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" /> In-Browser Resizing Tools Linked Inside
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
                <BookOpen className="w-4 h-4 text-[#242322]" aria-hidden="true" />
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
                <span>Common Document Tools</span>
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

import { FaqSection } from '@/components/FaqSection';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPostSummaries } from '@/lib/blog';
import { LazyAdSlot } from '@/components/LazyAdSlot';
import { BlogFilterableList } from '@/components/blog/BlogFilterableList';
import { BookOpen, ShieldCheck, ArrowRight, Wrench, CheckCircle2, Lock } from 'lucide-react';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com';
const blogOgImage = `${siteUrl}/api/og?title=${encodeURIComponent('PDF, JPG & Office Format Guides')}&category=${encodeURIComponent('Documentation')}&desc=${encodeURIComponent('Practical browser guides for JPG to PDF, Word to Apple Pages, and print sheets')}&badge=${encodeURIComponent('Practical Guides')}`;

export const metadata: Metadata = {
  title: 'PDF Printing, JPG to PDF & Apple Pages Guides',
  description: 'Learn how to print mixed PDF page sizes, combine photos into a PDF, open Word documents in Apple Pages and print passport photos at home.',
  keywords: [
    'jpg to pdf free online guide',
    'word to apple pages converter',
    'docx to pages workflow',
    'passport size photo 2x2 35x45mm',
  ],
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    title: 'PDF Printing, JPG to PDF & Apple Pages Guides',
    description: 'Learn how to print mixed PDF page sizes, combine photos into a PDF, open Word documents in Apple Pages and print passport photos at home.',
    url: `${siteUrl}/blog`,
    siteName: 'FileZenith',
    type: 'website',
    images: [
      {
        url: blogOgImage,
        width: 1200,
        height: 630,
        alt: 'FileZenith Practical Guides Hub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PDF Printing, JPG to PDF & Apple Pages Guides',
    description: 'Learn how to print mixed PDF page sizes, combine photos into a PDF, open Word documents in Apple Pages and print passport photos at home.',
    images: [blogOgImage],
  },
};

export const dynamic = 'force-static';

const questions = [
  {
    question: "Which guide explains how to print a PDF with different paper sizes?",
    answer: "The mixed-size printing guide covers printers with one tray or two. It also shows how to put separately printed A3 and A4 sheets back in their original order.",
    related: { href: "/blog/print-mixed-page-sizes-pdf", label: "Read the mixed-size PDF guide" },
  },
  {
    question: "Where can I learn how to turn phone photos into a readable PDF?",
    answer: "The JPG to PDF guide covers photo order, margins, scan filters and file size. Use it when your pages look blurry or the finished PDF is too large.",
    related: { href: "/blog/jpg-to-pdf-guide", label: "Read the photo-to-PDF guide" },
  },
  {
    question: "Which guide should I use for an Apple Pages attachment?",
    answer: "The Word and Pages guide explains both directions. Start with the section for the file you received and check the exported document before sharing it.",
    related: { href: "/blog/word-to-apple-pages-guide", label: "Read the Apple Pages guide" },
  },
  {
    question: "How do I check photo measurements before printing an ID sheet?",
    answer: "Use the photo sizing guide to distinguish pixels from physical measurements, then check a proof print with a ruler. Follow the issuing authority’s current instructions for your application.",
    related: { href: "/blog/passport-size-photo-maker-guide", label: "Read the photo print guide" },
  },
];

export default function BlogIndexPage() {
  const posts = getAllPostSummaries();

  // 1. Blog Collection Schema
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'FileZenith Guides & Practical File Workflows',
    description: 'Practical guides on converting JPG to PDF, bridging Word and Apple Pages, and sizing printable documents locally in your browser.',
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
      author: post.editorial
        ? { '@type': 'Organization', name: 'FileZenith', url: siteUrl }
        : { '@type': 'Person', name: 'Aaradhya Pathak', url: siteUrl + '/about' },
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
              Practical Workflows
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5f4f1] border border-[#e6e3dd]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981]" aria-hidden="true" />
              {posts.length} Reference Guides
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e6e3dd]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" />
              Local Browser Documentation
            </span>
          </div>

          <span className="fz-eyebrow block">Practical Guides</span>
          <h1 className="fz-display text-3xl sm:text-5xl lg:text-6xl text-[#242322] leading-[1.08]">
            PDF Printing, JPG to PDF &amp; Apple Pages Guides
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-[#374151] max-w-2xl mx-auto leading-relaxed">
            Step-by-step guides to printing mixed paper sizes, converting photos to PDF, opening Word files in Apple Pages and printing passport photos.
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
                <span>Featured Format &amp; Office Tools</span>
              </div>
              <ul className="space-y-2 text-xs font-medium text-[#242322]">
                <li>
                  <Link href="/image/pics-to-pdf" className="p-3 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>JPG to PDF Online Free</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
                <li>
                  <Link href="/utility/word-to-pages" className="p-3 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>Word to Apple Pages (RTF/DOCX)</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
                <li>
                  <Link href="/utility/pages-to-word" className="p-3 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>Apple Pages to Word (DOCX)</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
                <li>
                  <Link href="/utility/numbers-to-excel" className="p-3 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>Apple Numbers to Excel (XLSX)</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
                <li>
                  <Link href="/image/passport-maker" className="p-3 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>Passport &amp; Visa Photo Maker</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-[#242322] transition-colors" />
                  </Link>
                </li>
                <li>
                  <Link href="/tools/online-signature-maker" className="p-3 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] flex items-center justify-between border border-[#e6e3dd] hover:border-[#242322] transition-colors group">
                    <span>Online Signature Maker</span>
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
                    <span>JPG to PDF Converter</span>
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
      <FaqSection items={questions} className="fz-wrap mt-10" />
    </main>
  );
}

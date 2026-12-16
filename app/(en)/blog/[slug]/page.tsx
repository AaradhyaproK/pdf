import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import '../prose.css';
import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { metadataTitle, normalizeTitle } from '@/lib/seo-title';
import { ADSENSE_SLOT_IDS, ADSENSE_SLOT_RESERVED_HEIGHT } from '@/lib/ads-config';
import { AuthorBio } from '@/components/blog/AuthorBio';
import { LazyAdSlot } from '@/components/LazyAdSlot';
import { RelatedToolsSection } from '@/components/RelatedToolsSection';
import { renderWithSystemRupee } from '@/lib/inr-font';

const AdSlot = LazyAdSlot;
import {
  ArrowLeft,
  Clock,
  Calendar,
  Tag,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  BookOpen,
  Share2,
  FileText,
  ListOrdered,
  CheckCircle2,
} from 'lucide-react';

export const dynamic = 'force-static';
export const dynamicParams = false;

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export interface TocHeading {
  id: string;
  text: string;
}

function extractHeadings(content: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const lines = content.split('\n');
  for (const line of lines) {
    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      const text = h2Match[1].replace(/[*_`]/g, '').trim();
      const id = text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-');
      headings.push({ id, text });
    }
  }
  return headings;
}

const mdxCustomComponents = {
  h2: ({ children, ...props }: React.ComponentPropsWithoutRef<'h2'>) => {
    const raw = typeof children === 'string' ? children : String(children || '');
    const id = raw
      .toLowerCase()
      .replace(/[*_`]/g, '')
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-');
    return (
      <h2 id={id} className="scroll-mt-24 group flex items-center justify-between border-b border-slate-100 pb-2" {...props}>
        <span>{children}</span>
        <a
          href={`#${id}`}
          className="opacity-0 group-hover:opacity-100 text-indigo-400 hover:text-indigo-600 transition-opacity text-sm ml-2 font-normal"
          aria-label="Direct section link"
        >
          #
        </a>
      </h2>
    );
  },
  h3: ({ children, ...props }: React.ComponentPropsWithoutRef<'h3'>) => {
    const raw = typeof children === 'string' ? children : String(children || '');
    const id = raw
      .toLowerCase()
      .replace(/[*_`]/g, '')
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-');
    return (
      <h3 id={id} className="scroll-mt-24" {...props}>
        {children}
      </h3>
    );
  },
  table: ({ children, ...props }: React.ComponentPropsWithoutRef<'table'>) => (
    <div className="w-full my-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
      <table className="w-full border-collapse text-left text-xs sm:text-sm my-0" {...props}>
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }: React.ComponentPropsWithoutRef<'thead'>) => (
    <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 uppercase text-[11px] font-black tracking-wider" {...props}>
      {children}
    </thead>
  ),
  tbody: ({ children, ...props }: React.ComponentPropsWithoutRef<'tbody'>) => (
    <tbody className="divide-y divide-slate-100 text-slate-700 font-medium" {...props}>
      {children}
    </tbody>
  ),
  tr: ({ children, ...props }: React.ComponentPropsWithoutRef<'tr'>) => (
    <tr className="hover:bg-slate-50/80 transition-colors" {...props}>
      {children}
    </tr>
  ),
  p: ({ children, ...props }: React.ComponentPropsWithoutRef<'p'>) => (
    <p {...props}>{renderWithSystemRupee(children)}</p>
  ),
  li: ({ children, ...props }: React.ComponentPropsWithoutRef<'li'>) => (
    <li {...props}>{renderWithSystemRupee(children)}</li>
  ),
  strong: ({ children, ...props }: React.ComponentPropsWithoutRef<'strong'>) => (
    <strong {...props}>{renderWithSystemRupee(children)}</strong>
  ),
  th: ({ children, ...props }: React.ComponentPropsWithoutRef<'th'>) => (
    <th className="py-3.5 px-4 font-black text-slate-900 whitespace-nowrap" {...props}>
      {renderWithSystemRupee(children)}
    </th>
  ),
  td: ({ children, ...props }: React.ComponentPropsWithoutRef<'td'>) => (
    <td className="py-3.5 px-4 leading-relaxed whitespace-normal align-top text-slate-700" {...props}>
      {renderWithSystemRupee(children)}
    </td>
  ),
  img: ({ src, alt = '', ...props }: React.ComponentPropsWithoutRef<'img'>) => (
    <img
      src={src}
      alt={alt}
      width={1200}
      height={675}
      loading="lazy"
      decoding="async"
      className="w-full h-auto rounded-3xl my-6"
      {...props}
    />
  ),
};

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com';
  const postUrl = `${siteUrl}/blog/${post.slug}`;
  const imageUrl = `${siteUrl}${post.image || '/blog/pdf-compression.webp'}`;

  const pageTitle = post.metaTitle || post.title;

  return {
    title: metadataTitle(pageTitle),
    description: post.description,
    keywords: post.tags.join(', '),
    authors: [{ name: 'Aaradhya Pathak', url: `${siteUrl}/about` }],
    creator: 'Aaradhya Pathak',
    publisher: 'Snab Innovations',
    alternates: {
      canonical: postUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large' as const,
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: normalizeTitle(pageTitle),
      description: post.description,
      type: 'article',
      url: postUrl,
      siteName: 'FileZenith',
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: ['https://www.filezenith.com/about'],
      section: post.tags[0] || 'Guides',
      tags: post.tags,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [imageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com';
  const postUrl = `${siteUrl}/blog/${post.slug}`;
  const imageUrl = `${siteUrl}${post.image || '/blog/pdf-compression.webp'}`;

  // Article / BlogPosting JSON-LD Schema
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': ['Article', 'BlogPosting'],
    headline: post.title,
    description: post.description,
    image: [imageUrl],
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'en-US',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    isPartOf: {
      '@type': 'Blog',
      '@id': `${siteUrl}/blog`,
      name: 'FileZenith Guides & Knowledge Hub',
    },
    author: {
      '@type': 'Person',
      name: 'Aaradhya Pathak',
      jobTitle: 'Full-Stack Developer & Digital Tools Creator',
      worksFor: {
        '@type': 'Organization',
        name: 'Snab Innovations',
      },
      url: `${siteUrl}/about`,
    },
    reviewedBy: {
      '@type': 'Person',
      name: 'Aaradhya Pathak',
      jobTitle: 'Full-Stack Developer & Digital Tools Creator',
      url: `${siteUrl}/about`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Snab Innovations',
      url: 'https://snab.co.in',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/filezenith-logo.png`,
      },
    },
    keywords: post.tags.join(', '),
    articleSection: post.tags[0] || 'Guides',
    wordCount: post.content.split(/\s+/).length,
  };

  // Breadcrumb List JSON-LD Schema
  const breadcrumbJsonLd = {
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
        name: 'Blog',
        item: `${siteUrl}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: postUrl,
      },
    ],
  };

  // FAQPage JSON-LD Schema for Google Search Rich Snippets
  const faqJsonLd = post.faqs && post.faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  } : null;

  const headings = extractHeadings(post.content);

  return (
    <main className="min-h-screen bg-slate-50/70 pt-4 sm:pt-6 pb-28 sm:pb-20 px-3 sm:px-6 lg:px-8">
      {/* Inject Structured Data Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs font-bold text-slate-600 overflow-x-auto py-1">
          <Link prefetch={false} href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <Link prefetch={false} href="/blog" className="hover:text-indigo-600 transition-colors">Blog</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-900 font-extrabold truncate max-w-xs">{post.title}</span>
        </nav>

        {/* Main 2-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Article Content Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6 min-w-0">
            {/* Primary Above-the-Fold Header (H1 First) */}
            <header className="bg-white p-5 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100 text-slate-800">
                    <Calendar className="w-3.5 h-3.5 text-slate-600" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200">
                    <Clock className="w-3.5 h-3.5 text-indigo-600" />
                    {post.readingTime}
                  </span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-snug sm:leading-tight">
                {post.title}
              </h1>
            </header>

            {/* Optimized Hero Banner Cover Image (First Element After H1 for Instant LCP) */}
            {post.image && (
              <div className="relative w-full h-56 sm:h-96 rounded-3xl overflow-hidden shadow-sm border border-slate-200/80 bg-slate-900">
                <img
                  src={post.image}
                  srcSet={post.mobileImage ? `${post.mobileImage} 800w, ${post.image} 1200w` : undefined}
                  sizes="(max-width: 768px) 100vw, 1200px"
                  alt={post.title}
                  width={1200}
                  height={675}
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Intro Summary, Author Byline & Tags (Moved Below Hero) */}
            <div className="bg-white p-5 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs space-y-5">
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-semibold">
                {post.description}
              </p>

              {/* Author Byline & Verification Bio */}
              <AuthorBio post={post} />

              {post.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200/80"
                    >
                      <Tag className="w-3 h-3 text-indigo-500" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Author Attribution & Research Context */}
            <div className="p-4 sm:p-5 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-2xs space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 border border-indigo-200 flex items-center justify-center shrink-0 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-black text-slate-900">Written by Aaradhya Pathak</p>
                  <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium">Founder, Snab Innovations · Researched against official portal guidelines</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Dimensions, file size rules, and accepted formats are verified against official portal notices. Tools on FileZenith process files directly inside your browser memory for complete privacy.
              </p>
            </div>

            {/* Deferred Below-Hero Leaderboard Ad Slot (Fixed Reserved Height When Active) */}
            <div
              style={{
                minHeight: ADSENSE_SLOT_IDS['header-leaderboard']
                  ? ADSENSE_SLOT_RESERVED_HEIGHT['header-leaderboard'] + 24
                  : undefined,
              }}
            >
              <AdSlot slotType="header-leaderboard" />
            </div>

            {/* Contextual Interactive Tool Callout CTA Card */}
            {post.tool && (
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-md border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-5">
                <div className="space-y-2 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-amber-300 text-xs font-extrabold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Instant Online Engine</span>
                  </div>
                  <h2 className="text-xl font-black text-white">Use Tool Directly in Browser</h2>
                  <p className="text-xs text-slate-300 font-medium">
                    Your files never leave your browser. 100% free, zero login required.
                  </p>
                </div>

                <Link
                  href={post.tool}
                  className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 shrink-0 group active:scale-95"
                >
                  <span>Launch Tool Now</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            )}

            {/* Table of Contents / Quick Jump Sitelinks */}
            {headings.length > 0 && (
              <nav aria-label="Table of Contents" className="p-5 sm:p-6 rounded-3xl bg-indigo-50/70 border border-indigo-100 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-indigo-900">
                  <ListOrdered className="w-4 h-4 text-indigo-600" />
                  <span>Table of Contents (Jump to Section)</span>
                </div>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold text-slate-700">
                  {headings.map((h, idx) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="p-2.5 rounded-xl bg-white hover:bg-indigo-600 hover:text-white border border-slate-200/70 transition-all flex items-center gap-2 group shadow-2xs"
                      >
                        <span className="w-5 h-5 rounded-lg bg-indigo-100 group-hover:bg-indigo-500 group-hover:text-white text-indigo-700 flex items-center justify-center text-[10px] shrink-0 font-extrabold">
                          {idx + 1}
                        </span>
                        <span className="truncate">{h.text}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Main MDX Content Renderer with Custom Anchor Components */}
            <div className="bg-white p-6 sm:p-12 rounded-3xl border border-slate-200/90 shadow-2xs">
              <div className="prose prose-lg prose-slate max-w-none text-slate-800 prose-headings:text-slate-900 prose-headings:font-black prose-headings:tracking-tight prose-p:text-slate-700 prose-p:leading-relaxed prose-p:font-medium prose-li:text-slate-700 prose-strong:text-slate-900 prose-strong:font-black prose-code:text-indigo-600 prose-code:bg-indigo-50 prose-code:px-2 prose-code:py-1 prose-code:rounded-lg prose-code:before:content-none prose-code:after:content-none prose-a:text-indigo-600 prose-a:font-extrabold hover:prose-a:text-indigo-700 prose-img:rounded-3xl prose-hr:border-slate-200">
                <MDXRemote
                  source={post.content}
                  components={mdxCustomComponents}
                  options={{
                    mdxOptions: {
                      remarkPlugins: [remarkGfm],
                    },
                  }}
                />
              </div>
            </div>

            {/* In-Feed Banner Ad Slot (Strictly >= 25px clear margin + reserved height) */}
            <div
              className="pt-6"
              style={{
                minHeight: ADSENSE_SLOT_IDS['post-download']
                  ? ADSENSE_SLOT_RESERVED_HEIGHT['post-download'] + 48
                  : undefined,
              }}
            >
              <AdSlot slotType="post-download" />
            </div>

            {/* Related Tools Showcase */}
            <RelatedToolsSection currentSlug={post.tool || '/pdf/compress'} />
          </div>

          {/* Sticky Sidebar Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-20 self-start">
            {/* Quick Navigation: Table of Contents in Sidebar */}
            {headings.length > 0 && (
              <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 text-slate-900 font-extrabold text-xs uppercase tracking-wider border-b border-slate-100 pb-2.5">
                  <ListOrdered className="w-4 h-4 text-indigo-600" />
                  <span>On This Page</span>
                </div>
                <ul className="space-y-1.5 text-xs font-semibold text-slate-600">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="block py-1 px-2.5 rounded-lg hover:bg-indigo-50 hover:text-indigo-700 transition-colors truncate"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Popular Tools Quick Navigation Card */}
            <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-2xs space-y-4">
              <div className="flex items-center gap-2.5 text-slate-900 font-extrabold text-sm border-b border-slate-100 pb-3">
                <BookOpen className="w-4.5 h-4.5 text-indigo-600" />
                <span>Explore Popular File Tools</span>
              </div>
              <ul className="space-y-2.5 text-xs font-bold text-slate-700">
                <li>
                  <Link prefetch={false} href="/pdf/compress" className="p-3 rounded-2xl bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-between border border-slate-200/80 transition-colors group">
                    <span>Compress PDF Online</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                </li>
                <li>
                  <Link prefetch={false} href="/pdf/merge" className="p-3 rounded-2xl bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-between border border-slate-200/80 transition-colors group">
                    <span>Merge PDF Files</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                </li>
                <li>
                  <Link prefetch={false} href="/image/pics-to-pdf" className="p-3 rounded-2xl bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-between border border-slate-200/80 transition-colors group">
                    <span>Pics to PDF Converter</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                </li>
                <li>
                  <Link prefetch={false} href="/image/png-to-jpg" className="p-3 rounded-2xl bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-between border border-slate-200/80 transition-colors group">
                    <span>PNG to JPG Converter</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Sidebar Banner Ad Unit */}
            <div
              className="w-full"
              style={{
                minHeight: ADSENSE_SLOT_IDS['sticky-sidebar']
                  ? ADSENSE_SLOT_RESERVED_HEIGHT['sticky-sidebar'] + 24
                  : undefined,
              }}
            >
              <AdSlot slotType="sticky-sidebar" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

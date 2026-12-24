'use client';

import { useEffect, type ReactNode } from 'react';
import Link from 'next/link';
import { BookOpen, ArrowUpRight } from 'lucide-react';
import { LazyAdSlot } from './LazyAdSlot';
import { SEOContent } from './SEOContent';
import { RelatedToolsSection } from './RelatedToolsSection';
import { ToolWorkspace } from './ToolWorkspace';
import { trackVisitorHeartbeat } from '@/lib/usage-store';
import { NOINDEX_SLUGS } from '@/lib/noindex-slugs';
import { getToolProcessingProfile } from '@/lib/tool-processing-modes';

export interface ToolLayoutProps {
  slug: string;
  title?: string;
  subtitle?: string;
  noCardWrapper?: boolean;
  children: ReactNode;
}

export function ToolLayout(props: ToolLayoutProps) {
  const { slug } = props;
  const showAds = !NOINDEX_SLUGS.has(slug);
  const profile = getToolProcessingProfile(slug);
  const guide = ['/utility/word-to-pages', '/utility/pages-to-word', '/pdf/word-to-pdf', '/pdf/pdf-to-word'].includes(slug)
    ? { title: 'Move between Word and Apple Pages', path: 'word-to-apple-pages-guide' }
    : slug === '/image/pics-to-pdf'
    ? { title: 'Turn a set of photos into one PDF', path: 'jpg-to-pdf-guide' }
    : slug.startsWith('/pdf/')
    ? { title: 'Print a PDF with mixed page sizes', path: 'print-mixed-page-sizes-pdf' }
    : slug === '/image/passport-maker'
    ? { title: 'Prepare a passport photo for printing', path: 'passport-size-photo-maker-guide' }
    : slug.startsWith('/image/') || slug.includes('signature') || slug === '/tools/exam-photo-resizer'
    ? { title: 'Resize a photo for an online application', path: 'how-to-resize-photo-for-online-application' }
    : null;

  useEffect(() => {
    trackVisitorHeartbeat(slug);
    const interval = setInterval(() => trackVisitorHeartbeat(slug), 12000);
    return () => clearInterval(interval);
  }, [slug]);

  return (
    <main className="fz-studio-page">
      <ToolWorkspace {...props} />
      <div className="fz-studio-below">
        <RelatedToolsSection currentSlug={slug} />
        {showAds && <LazyAdSlot slotType="post-download" />}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-6 items-start">
          <div className="min-w-0"><SEOContent slug={slug} /></div>
          <aside className="space-y-5 lg:sticky lg:top-20">
            <div className="fz-studio-reading">
              <h2><BookOpen size={17} />Helpful links</h2>
              {guide && <Link href={'/blog/' + guide.path} prefetch={false}>{guide.title} <ArrowUpRight size={16} /></Link>}
              <Link href="/blog" prefetch={false}>All guides <ArrowUpRight size={16} /></Link>
              <p>{profile.shortNotice}</p>
              <Link href="/data-processing" prefetch={false}>How we process files <ArrowUpRight size={16} /></Link>
              <Link href="/security" prefetch={false}>Security <ArrowUpRight size={16} /></Link>
              <Link href="/privacy" prefetch={false}>Privacy <ArrowUpRight size={16} /></Link>
            </div>
            {showAds && <LazyAdSlot slotType="sticky-sidebar" />}
          </aside>
        </div>
        {showAds && <LazyAdSlot slotType="header-leaderboard" />}
      </div>
    </main>
  );
}

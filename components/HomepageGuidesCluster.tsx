import Link from 'next/link';
import { GUIDE_REGISTRY } from '@/lib/guides-data';
import { FileText, ArrowRight, Sparkles, BookOpen } from 'lucide-react';

export function HomepageGuidesCluster() {
  const guides = Object.values(GUIDE_REGISTRY).slice(0, 6);

  if (guides.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="bg-white border border-[#e6e3dd] rounded-[16px] p-6 sm:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#e6e3dd] pb-6">
          <div className="space-y-2">
            <span className="fz-eyebrow inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#b8322c]" />
              <span>Step-by-Step Tutorials &amp; Exam Specs</span>
            </span>
            <h2 className="fz-display text-2xl sm:text-3xl text-[#242322] tracking-tight">
              Image Optimization Guides &amp; Exam Photo Rules
            </h2>
            <p className="text-xs sm:text-sm text-[#474542] max-w-xl leading-relaxed">
              Learn exact specs for SSC, UPSC, NEET, Railway, and banking portals, plus how to compress photos without losing visual quality.
            </p>
          </div>

          <Link
            href="/blog"
            className="fz-btn-primary text-xs shrink-0 group"
          >
            <span>Explore All Guides &amp; Specs</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {guides.map((g) => (
            <Link
              key={g.slug}
              href={`/blog/${g.slug}`}
              className="p-5 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd] hover:border-[#242322] hover:bg-white transition-all group flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <span className="fz-badge-mono w-fit">
                  {g.readTimeMinutes} min read
                </span>
                <h3 className="text-sm font-medium text-[#242322] group-hover:underline leading-snug line-clamp-2">
                  {g.h1}
                </h3>
                <p className="text-xs text-[#474542] leading-relaxed line-clamp-2">
                  {g.metaDescription}
                </p>
              </div>

              <div className="pt-2 border-t border-[#e6e3dd] flex items-center justify-between">
                <span className="text-xs font-medium text-[#b8322c] group-hover:text-[#242322] flex items-center gap-1">
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

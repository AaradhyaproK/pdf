'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { BlogPostSummary } from '@/lib/blog';
import { Calendar, Clock, ArrowRight, BookOpen, FileText, Calculator, Layers, Sparkles } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

interface BlogFilterableListProps {
  initialPosts: BlogPostSummary[];
}

type CategoryType = 'all' | 'guides' | 'pdf' | 'calculators';

export function BlogFilterableList({ initialPosts }: BlogFilterableListProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [visibleCount, setVisibleCount] = useState(11);

  // Categorize counts
  const counts = useMemo(() => {
    let guides = 0;
    let pdf = 0;
    let calculators = 0;

    initialPosts.forEach((post) => {
      const lowerTags = post.tags.map((t) => t.toLowerCase());
      if (lowerTags.includes('guides') || lowerTags.includes('guide')) guides++;
      if (lowerTags.includes('pdf')) pdf++;
      if (lowerTags.includes('calculator') || lowerTags.includes('finance') || lowerTags.includes('emi') || lowerTags.includes('age')) calculators++;
    });

    return {
      all: initialPosts.length,
      guides,
      pdf,
      calculators,
    };
  }, [initialPosts]);

  // Filtered posts based on active category
  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'all') return initialPosts;

    return initialPosts.filter((post) => {
      const lowerTags = post.tags.map((t) => t.toLowerCase());
      if (selectedCategory === 'guides') {
        return lowerTags.includes('guides') || lowerTags.includes('guide');
      }
      if (selectedCategory === 'pdf') {
        return lowerTags.includes('pdf');
      }
      if (selectedCategory === 'calculators') {
        return lowerTags.includes('calculator') || lowerTags.includes('finance') || lowerTags.includes('emi') || lowerTags.includes('age');
      }
      return true;
    });
  }, [initialPosts, selectedCategory]);

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);
  const visibleRemainingPosts = remainingPosts.slice(0, visibleCount);
  const hasMorePosts = visibleCount < remainingPosts.length;

  return (
    <div className="space-y-8">
      {/* Category Navigation Pill Group (Design.md) */}
      <div className="fz-pill-group flex items-center gap-1 overflow-x-auto max-w-full no-scrollbar">
        <button
          onClick={() => {
            setSelectedCategory('all');
            setVisibleCount(11);
          }}
          className={`fz-pill ${selectedCategory === 'all' ? 'active' : ''}`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>All Articles</span>
          <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[#f5f4f1] text-[#5c5955]">
            {counts.all}
          </span>
        </button>

        <button
          onClick={() => {
            setSelectedCategory('guides');
            setVisibleCount(11);
          }}
          className={`fz-pill ${selectedCategory === 'guides' ? 'active' : ''}`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Guides &amp; Exam Specs</span>
          <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[#f5f4f1] text-[#5c5955]">
            {counts.guides}
          </span>
        </button>

        <button
          onClick={() => {
            setSelectedCategory('pdf');
            setVisibleCount(11);
          }}
          className={`fz-pill ${selectedCategory === 'pdf' ? 'active' : ''}`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>PDF Tutorials</span>
          <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[#f5f4f1] text-[#5c5955]">
            {counts.pdf}
          </span>
        </button>

        <button
          onClick={() => {
            setSelectedCategory('calculators');
            setVisibleCount(11);
          }}
          className={`fz-pill ${selectedCategory === 'calculators' ? 'active' : ''}`}
        >
          <Calculator className="w-3.5 h-3.5" />
          <span>Calculators &amp; Finance</span>
          <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[#f5f4f1] text-[#5c5955]">
            {counts.calculators}
          </span>
        </button>
      </div>

      {/* Featured Article Card */}
      {featuredPost && (
        <section className="bg-white border border-[#e6e3dd] rounded-[14px] overflow-hidden hover:border-[#242322] hover:shadow-[0_6px_18px_rgba(36,35,34,0.06)] transition-all group">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[300px] bg-[#f5f4f1]">
              <img
                src={featuredPost.image || '/blog/exam-guide.webp'}
                alt={featuredPost.title}
                width={1200}
                height={675}
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4b5563]">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#c93b35] text-white font-medium text-[11px]">
                    {featuredPost.tags.includes('Guides') ? 'Featured Guide' : 'Featured Article'}
                  </span>
                  <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
                    <Calendar className="w-3.5 h-3.5 text-[#6b7280]" />
                    {featuredPost.date}
                  </span>
                  <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
                    <Clock className="w-3.5 h-3.5 text-[#6b7280]" />
                    {featuredPost.readingTime}
                  </span>
                </div>

                <h2 className="fz-display text-xl sm:text-2xl text-[#242322] group-hover:underline leading-snug">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className="text-sm text-[#474542] leading-relaxed line-clamp-3">
                  {featuredPost.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#e6e3dd] flex items-center justify-between">
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="fz-btn-primary"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {featuredPost.tool && (
                  <span className="text-xs font-medium text-[#242322] bg-[#f5f4f1] px-3 py-1 rounded-full border border-[#e6e3dd]">
                    Interactive Tool
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Grid of Remaining Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleRemainingPosts.map((post) => (
          <article
            key={post.slug}
            className="bg-white border border-[#e6e3dd] rounded-[14px] overflow-hidden flex flex-col justify-between hover:border-[#242322] hover:shadow-[0_6px_18px_rgba(36,35,34,0.06)] transition-all group"
          >
            <div className="relative h-44 w-full bg-[#f5f4f1] overflow-hidden border-b border-[#e6e3dd]">
              <img
                src={post.image || '/blog/exam-guide.webp'}
                alt={post.title}
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#5c5955]">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#5c5955]" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1 text-[#242322]">
                    <Clock className="w-3.5 h-3.5 text-[#5c5955]" />
                    {post.readingTime}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-[#242322] group-hover:underline leading-snug line-clamp-2">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>

                <p className="text-xs sm:text-sm text-[#474542] leading-relaxed line-clamp-2">
                  {post.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#e6e3dd] flex items-center justify-between">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-semibold text-[#242322] flex items-center gap-1.5 hover:underline"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>

                {post.tags.length > 0 && (
                  <span className="text-[11px] font-medium bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] px-2.5 py-0.5 rounded-full">
                    {post.tags[0]}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {hasMorePosts && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 12)}
            className="fz-btn-secondary"
          >
            Load More Articles ({remainingPosts.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* In-Feed Banner Ad Slot (Strictly >= 25px clear margin to prevent accidental clicks) */}
      <div className="pt-6">
        <AdSlot slotType="post-download" />
      </div>
    </div>
  );
}

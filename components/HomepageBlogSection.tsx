import Link from 'next/link';
import { getAllPostSummaries } from '@/lib/blog';
import { BookOpen, ArrowRight, Calendar, Clock } from 'lucide-react';

export function HomepageBlogSection() {
  const posts = getAllPostSummaries().slice(0, 3); // Get latest 3 blog posts for homepage showcase

  if (posts.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="bg-white border border-[#e6e3dd] rounded-[16px] p-6 sm:p-10 space-y-8">
        {/* Header Section Title */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#e6e3dd] pb-6">
          <div className="space-y-2">
            <span className="fz-eyebrow inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#b8322c]" />
              <span>FileZenith Knowledge Hub</span>
            </span>
            <h2 className="fz-display text-2xl sm:text-3xl text-[#242322] tracking-tight">
              Latest PDF, Image & Privacy Guides
            </h2>
            <p className="text-xs sm:text-sm text-[#474542] max-w-xl leading-relaxed">
              Learn practical tips on compressing documents, merging files, calculating loan EMIs, and privacy-first browser tools.
            </p>
          </div>

          <Link
            href="/blog"
            className="fz-btn-primary text-xs shrink-0 group"
          >
            <span>View All Guides & Blog Posts</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3-Column Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-[#f5f4f1] border border-[#e6e3dd] rounded-[14px] overflow-hidden flex flex-col justify-between hover:bg-white hover:border-[#242322] transition-all group"
            >
              {/* Cover Image */}
              <div className="relative h-44 w-full bg-[#1e1d1c] overflow-hidden">
                <img
                  src={post.image || '/blog/pdf-compression.webp'}
                  alt={post.title}
                  width={600}
                  height={338}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#5c5955]">
                    <span className="flex items-center gap-1 text-[#474542]">
                      <Calendar className="w-3 h-3 text-[#5c5955]" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1 text-[#b8322c] font-semibold">
                      <Clock className="w-3 h-3" />
                      {post.readingTime}
                    </span>
                  </div>

                  <h3 className="text-base font-medium text-[#242322] group-hover:underline transition-colors leading-snug line-clamp-2">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>

                  <p className="text-xs text-[#474542] leading-relaxed line-clamp-2">
                    {post.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#e6e3dd] flex items-center justify-between">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-medium text-[#b8322c] group-hover:text-[#242322] flex items-center gap-1"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  {post.tags.length > 0 && (
                    <span className="text-[10px] font-mono uppercase bg-white text-[#474542] px-2 py-0.5 rounded-[6px] border border-[#e6e3dd]">
                      {post.tags[0]}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

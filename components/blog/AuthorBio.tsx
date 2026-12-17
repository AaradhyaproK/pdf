import React from 'react';
import Link from 'next/link';
import { Clock, Calendar, UserCheck } from 'lucide-react';
import type { BlogPost } from '@/lib/blog';

interface AuthorBioProps {
  post: BlogPost;
}

export function AuthorBio({ post }: AuthorBioProps) {
  const rawPublished = (post as unknown as { datePublished?: string; publishedAt?: string }).datePublished ||
    (post as unknown as { publishedAt?: string }).publishedAt ||
    post.date;
  const rawModified = (post as unknown as { dateModified?: string; updatedAt?: string }).dateModified ||
    (post as unknown as { updatedAt?: string }).updatedAt ||
    post.date;

  const pubDateObj = new Date(rawPublished);
  const formattedPublished = !isNaN(pubDateObj.getTime())
    ? pubDateObj.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : rawPublished;

  const modDateObj = new Date(rawModified);
  const formattedUpdated = !isNaN(modDateObj.getTime())
    ? modDateObj.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      })
    : rawModified;

  const readingTime = post.readingTime || (post as unknown as { readTime?: string }).readTime || '5 min read';

  return (
    <div className="flex flex-col gap-3 pt-4 pb-6 border-b border-[#e6e3dd] text-xs text-[#5c5955]">
      {/* 1. Author line with avatar, link to /about, and credential badge */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] flex items-center justify-center p-1.5 shrink-0">
          <img
            src="/filezenith-logo.png"
            alt=""
            width={28}
            height={28}
            loading="lazy"
            decoding="async"
            className="h-6 w-6 sm:h-7 sm:w-7 object-contain"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[#4b5563] font-medium">By</span>
          <Link
            href="/about"
            prefetch={false}
            className="text-sm font-semibold text-[#242322] hover:underline underline-offset-4 transition-colors"
          >
            {post.editorial ? 'FileZenith' : 'Aaradhya Pathak'}
          </Link>
          <span className="inline-flex items-center gap-1 rounded-[8px] bg-[#f5f4f1] px-2.5 py-0.5 text-[11px] font-semibold text-[#474542] border border-[#e6e3dd]">
            <UserCheck className="h-3 w-3 text-[#242322]" aria-hidden="true" />
            {post.editorial ? 'Printing guide' : 'Full-Stack Developer & Digital Tools Creator'}
          </span>
        </div>
      </div>

      {/* 2. Metadata line: Published · Updated · Read Time */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs text-[#4b5563] pl-0 sm:pl-14">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#4b5563]">
          <Calendar className="h-3.5 w-3.5 text-[#4b5563]" aria-hidden="true" />
          <span>Published: {formattedPublished}</span>
        </span>

        <span className="text-[#9ca3af]">·</span>

        <span className="inline-flex items-center gap-1 font-medium text-[#4b5563]">
          <span>Updated: {formattedUpdated}</span>
        </span>

        <span className="text-[#9ca3af]">·</span>

        <span className="inline-flex items-center gap-1.5 font-medium text-[#4b5563]">
          <Clock className="h-3.5 w-3.5 text-[#242322]" aria-hidden="true" />
          <span>{readingTime}</span>
        </span>
      </div>
    </div>
  );
}

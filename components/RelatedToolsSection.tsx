import Link from 'next/link';
import { TOOLS_NAV_LIST, type NavToolItem } from '@/lib/tools-nav-list';
import { ArrowRight, FileText, Image as ImageIcon, Wrench } from 'lucide-react';

function getCategoryIcon(category: NavToolItem['category']) {
  if (category === 'pdf') return FileText;
  if (category === 'image') return ImageIcon;
  return Wrench;
}

const nextSteps: Record<string, string[]> = {
  '/social/youtube-thumbnail-downloader': ['/image/resize', '/image/crop', '/image/jpg-to-webp'],
  '/image/crop': ['/image/resize', '/image/compress', '/social/youtube-thumbnail-downloader'],
  '/image/resize': ['/tools/exam-photo-resizer', '/image/compress', '/social/youtube-thumbnail-downloader'],
  '/tools/exam-photo-resizer': ['/image/photo-size-checker', '/tools/photo-signature-joiner', '/image/crop'],
  '/tools/photo-signature-joiner': ['/tools/exam-photo-resizer', '/image/photo-size-checker', '/tools/online-signature-maker'],
  '/image/photo-size-checker': ['/tools/exam-photo-resizer', '/image/resize', '/image/compress'],
  '/image/compress-to-20kb': ['/tools/exam-photo-resizer', '/image/photo-size-checker', '/tools/online-signature-maker'],
  '/image/compress-to-50kb': ['/tools/exam-photo-resizer', '/image/photo-size-checker', '/image/passport-maker'],
  '/pdf/merge': ['/pdf/page-size-checker', '/pdf/resize-pages', '/pdf/organize'],
  '/pdf/split': ['/pdf/split-by-paper-size', '/pdf/organize', '/pdf/merge'],
  '/pdf/organize': ['/pdf/split-by-paper-size', '/pdf/resize-pages', '/pdf/merge'],
  '/pdf/combine-marksheets': ['/pdf/page-size-checker', '/pdf/resize-pages', '/pdf/compress'],
  '/image/pics-to-pdf': ['/pdf/page-size-checker', '/pdf/resize-pages', '/pdf/compress'],
  '/pdf/page-size-checker': ['/pdf/split-by-paper-size', '/pdf/resize-pages', '/pdf/organize'],
  '/pdf/split-by-paper-size': ['/pdf/page-size-checker', '/pdf/resize-pages', '/pdf/split'],
  '/pdf/resize-pages': ['/pdf/page-size-checker', '/pdf/split-by-paper-size', '/pdf/compress'],
  '/pdf/compress': ['/pdf/compress-to-100kb', '/pdf/compress-to-200kb', '/pdf/resize-pages'],
  '/pdf/word-to-pdf': ['/utility/word-to-pages', '/pdf/merge', '/pdf/protect'],
  '/utility/word-to-pages': ['/utility/pages-to-word', '/utility/numbers-to-excel', '/pdf/word-to-pdf'],
  '/utility/pages-to-word': ['/pdf/word-to-pdf', '/utility/word-to-pages', '/utility/numbers-to-excel'],
};

interface RelatedToolsSectionProps {
  currentSlug: string;
}

export function RelatedToolsSection({ currentSlug }: RelatedToolsSectionProps) {
  // Find current tool to know its category
  const currentTool = TOOLS_NAV_LIST.find((t) => t.slug === currentSlug);
  const category = currentTool?.category || 'pdf';

  // Get related tools matching category, excluding current slug
  const categoryTools = TOOLS_NAV_LIST.filter((t) => t.slug !== currentSlug && t.category === category);
  const otherTools = TOOLS_NAV_LIST.filter((t) => t.slug !== currentSlug && t.category !== category);

  const preferred = (nextSteps[currentSlug] ?? [])
    .map(slug => TOOLS_NAV_LIST.find(t => t.slug === slug))
    .filter((tool): tool is NavToolItem => !!tool);
  const relatedTools = [...new Set([...preferred, ...categoryTools, ...otherTools])].slice(0, 3);

  return (
    <div className="w-full my-6 space-y-4">
      {/* Header Container */}
      <div className="flex items-center justify-between gap-3 border-b border-[#dfe6f1] pb-3">
        <div>
          <span className="fz-eyebrow block mb-1">Continue working</span>
          <h3 className="fz-display text-lg sm:text-xl text-[#142440]">
            Related Tools
          </h3>
        </div>

        {/* View All Link */}
        <Link prefetch={false} href="/"
          className="fz-btn-secondary !min-h-[34px] !py-1.5 !px-3 !text-xs shrink-0"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 3 Recommended Tools */}
      <div className="flex sm:grid sm:grid-cols-3 gap-3 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 -mx-2 px-2 sm:mx-0 sm:px-0">
        {relatedTools.map((tool) => {
          const Icon = getCategoryIcon(tool.category);
          return (
            <Link prefetch={false} key={tool.id}
              href={tool.slug}
              className="w-[82%] sm:w-auto shrink-0 sm:shrink snap-start p-4 rounded-[12px] bg-white border border-[#dfe6f1] hover:border-[#142440] hover:shadow-[0_6px_18px_rgba(36,35,34,0.06)] transition-all flex flex-col justify-between group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2 rounded-[8px] bg-[#eff4fb] border border-[#dfe6f1] text-[#142440] group-hover:bg-[#142440] group-hover:text-white group-hover:border-[#142440] transition-colors shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  {tool.badge && (
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#eff4fb] text-[#142440] border border-[#dfe6f1]">
                      {tool.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#142440] group-hover:underline">
                    {tool.name}
                  </h4>
                  <p className="text-xs text-[#40526e] line-clamp-2 mt-1 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#dfe6f1] flex items-center justify-between text-xs font-medium text-[#566780] group-hover:text-[#142440] transition-colors">
                <span>Launch Tool</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

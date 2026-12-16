import Link from 'next/link';
import { TOOLS_NAV_LIST, type NavToolItem } from '@/lib/tools-nav-list';
import { ArrowRight, FileText, Image as ImageIcon, Share2, Wrench } from 'lucide-react';

function getCategoryIcon(category: NavToolItem['category']) {
  if (category === 'pdf') return FileText;
  if (category === 'image') return ImageIcon;
  if (category === 'social') return Share2;
  return Wrench;
}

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

  // Exactly 3 recommended tools
  const relatedTools: NavToolItem[] = [...categoryTools, ...otherTools].slice(0, 3);

  return (
    <div className="w-full my-6 space-y-4">
      {/* Header Container */}
      <div className="flex items-center justify-between gap-3 border-b border-[#e6e3dd] pb-3">
        <div>
          <span className="fz-eyebrow block mb-1">Next Step Workflows</span>
          <h3 className="fz-display text-lg sm:text-xl text-[#242322]">
            Explore Related FileZenith Tools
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
              className="w-[82%] sm:w-auto shrink-0 sm:shrink snap-start p-4 rounded-[12px] bg-white border border-[#e6e3dd] hover:border-[#242322] hover:shadow-[0_6px_18px_rgba(36,35,34,0.06)] transition-all flex flex-col justify-between group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] group-hover:bg-[#242322] group-hover:text-white group-hover:border-[#242322] transition-colors shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  {tool.badge && (
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd]">
                      {tool.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#242322] group-hover:underline truncate">
                    {tool.name}
                  </h4>
                  <p className="text-xs text-[#474542] line-clamp-2 mt-1 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#e6e3dd] flex items-center justify-between text-xs font-medium text-[#5c5955] group-hover:text-[#242322] transition-colors">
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

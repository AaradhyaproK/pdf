'use client';

import { useState, useRef, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { matchTool, rankToolsForSearch, isPicsToPdfQuery } from '@/lib/tool-search';
import { TOOLS_NAV_LIST, type NavToolItem } from '@/lib/tools-nav-list';
import {
  FileText,
  Image as ImageIcon,
  Wrench,
  Search,
  X,
  ShieldCheck,
} from 'lucide-react';

function getCategoryIcon(category: NavToolItem['category']) {
  if (category === 'pdf') return FileText;
  if (category === 'image') return ImageIcon;
  return Wrench;
}

const PDF_TOOLS = TOOLS_NAV_LIST.filter((t) => t.category === 'pdf').map((t) => ({ ...t, icon: getCategoryIcon(t.category) }));
const IMAGE_TOOLS = TOOLS_NAV_LIST.filter((t) => t.category === 'image').map((t) => ({ ...t, icon: getCategoryIcon(t.category) }));
const UTILITY_TOOLS = TOOLS_NAV_LIST.filter((t) => t.category === 'utility').map((t) => ({ ...t, icon: getCategoryIcon(t.category) }));

export function MobileBottomDrawer({
  activeDrawer,
  onClose,
}: {
  activeDrawer: 'pdf' | 'image' | 'utility';
  onClose: () => void;
}) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const isDraggingRef = useRef(false);
  const touchStartPos = useRef({ x: 0, y: 0 });

  const handleTouchStart = (e: React.TouchEvent) => {
    isDraggingRef.current = false;
    touchStartPos.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const dx = Math.abs(e.touches[0].clientX - touchStartPos.current.x);
    const dy = Math.abs(e.touches[0].clientY - touchStartPos.current.y);
    if (dx > 6 || dy > 6) {
      isDraggingRef.current = true;
    }
  };

  const handleSelectTool = (slug: string) => {
    setSearchQuery('');
    onClose();
    router.push(slug);
  };

  const filteredTools = useMemo(() => {
    const rawTools =
      activeDrawer === 'pdf'
        ? PDF_TOOLS
        : activeDrawer === 'image'
        ? IMAGE_TOOLS
        : UTILITY_TOOLS;
    const q = searchQuery.toLowerCase().trim();
    if (!q) return rawTools;
    const matches = rawTools.filter((t) => matchTool(t, q));
    return rankToolsForSearch(matches, q);
  }, [activeDrawer, searchQuery]);

  return (
    <div className="md:hidden fixed inset-0 z-50 flex flex-col justify-end animate-in fade-in duration-200">
      <div
        className="fixed inset-0 bg-[#242322]/45 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="relative bg-[#faf9f7] rounded-t-[16px] shadow-[0_-12px_36px_rgba(36,35,34,0.12)] border-t border-[#e6e3dd] max-h-[85dvh] h-[75dvh] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300 z-10">
        <div className="pt-3 pb-1 flex justify-center shrink-0 bg-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tools drawer"
            className="p-2 cursor-pointer rounded-[8px] hover:bg-[#f5f4f1]"
          >
            <span className="block w-12 h-1.5 rounded-full bg-[#d6d3ce]" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-[#e6e3dd] bg-white flex items-center justify-between shrink-0">
          <Link
            prefetch={false}
            href={
              activeDrawer === 'pdf'
                ? '/pdf-tools'
                : activeDrawer === 'image'
                ? '/image-tools'
                : '/utility-tools'
            }
            onClick={() => {
              setSearchQuery('');
              onClose();
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="p-2 rounded-[8px] bg-[#242322] text-white">
              {activeDrawer === 'pdf' && <FileText className="w-4 h-4" />}
              {activeDrawer === 'image' && <ImageIcon className="w-4 h-4" />}
              {activeDrawer === 'utility' && <Wrench className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#242322] capitalize tracking-tight flex items-center gap-1.5">
                <span>
                  {activeDrawer === 'pdf'
                    ? 'PDF Tools Hub'
                    : activeDrawer === 'image'
                    ? 'Image & Exam Tools'
                    : 'Document Utilities'}
                </span>
                <span className="text-[10px] text-[#242322] font-semibold group-hover:translate-x-0.5 transition-transform">→ Hub</span>
              </h3>
              <p className="text-[10px] text-[#5c5955] font-medium flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#15803d]" /> Local Browser Processing
              </p>
            </div>
          </Link>

          <button
            onClick={onClose}
            className="p-2 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] hover:bg-[#e6e3dd] transition-colors"
            aria-label="Close tools drawer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="p-4 bg-[#f5f4f1] border-b border-[#e6e3dd] shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 text-[#5c5955] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeDrawer.toUpperCase()} tools...`}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#e6e3dd] rounded-[8px] text-xs text-[#242322] placeholder:text-[#5c5955] focus:outline-none focus:border-[#242322]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5c5955] text-xs font-semibold hover:text-[#242322]"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-2.5 pb-28 [touch-action:pan-y] [-webkit-overflow-scrolling:touch]"
        >
          {filteredTools.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#5c5955] font-medium">
              No tools found matching &quot;{searchQuery}&quot;
            </div>
          ) : (
            filteredTools.map((tool, idx) => {
              const Icon = tool.icon;
              const iconStyle = 'bg-[#f5f4f1] text-[#242322] border-[#e6e3dd]';
              const badgeStyle = 'bg-[#f5f4f1] text-[#474542] border-[#e6e3dd]';

              return (
                <Link
                  prefetch={false}
                  key={`${tool.slug}-${idx}`}
                  href={tool.slug}
                  onClick={(e) => {
                    if (isDraggingRef.current) {
                      e.preventDefault();
                      return;
                    }
                    handleSelectTool(tool.slug);
                  }}
                  className="w-full text-left p-3 rounded-[12px] bg-white hover:bg-[#f5f4f1] border border-[#e6e3dd] flex items-center justify-between transition-colors cursor-pointer select-none"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-[8px] border shrink-0 ${iconStyle}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-[#242322] block truncate">
                        {tool.name}
                      </span>
                      <p className="text-[11px] text-[#5c5955] truncate mt-0.5">
                        {tool.desc}
                      </p>
                    </div>
                  </div>
                  {(() => {
                    const isRecommended = isPicsToPdfQuery(searchQuery) && tool.slug === '/image/pics-to-pdf';
                    const badgeText = isRecommended ? 'Best Match' : tool.badge;
                    return badgeText ? (
                      <span
                        className={`text-[9px] font-semibold px-2 py-0.5 rounded-[6px] border shrink-0 ${
                          isRecommended ? 'bg-[#c93b35] text-white border-[#c93b35]' : badgeStyle
                        }`}
                      >
                        {badgeText}
                      </span>
                    ) : null;
                  })()}
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

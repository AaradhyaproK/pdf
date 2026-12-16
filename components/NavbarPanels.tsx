'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { matchTool, rankToolsForSearch, isPicsToPdfQuery } from '@/lib/tool-search';
import { TOOLS_NAV_LIST, type NavToolItem } from '@/lib/tools-nav-list';
import {
  FileText,
  Image as ImageIcon,
  Wrench,
  Search,
  X,
  ArrowLeft,
  CornerDownLeft,
  Share2,
  Printer,
  BookOpen,
} from 'lucide-react';

function getNavToolIcon(category: NavToolItem['category']) {
  if (category === 'pdf') return FileText;
  if (category === 'image') return ImageIcon;
  if (category === 'social') return Share2;
  return Wrench;
}

const ALL_SEARCHABLE_TOOLS = TOOLS_NAV_LIST.map((tool) => ({
  id: tool.id,
  name: tool.name,
  slug: tool.slug,
  desc: tool.desc,
  icon: getNavToolIcon(tool.category),
  badge: tool.badge,
  category: tool.category,
  catLabel:
    tool.category === 'pdf'
      ? 'PDF Studio'
      : tool.category === 'image'
      ? 'Image Studio'
      : tool.category === 'social'
      ? 'Social Studio'
      : 'Daily Utility',
  keywords: tool.keywords || [],
}));

const PDF_TOOLS = ALL_SEARCHABLE_TOOLS.filter((t) => t.category === 'pdf');
const IMAGE_TOOLS = ALL_SEARCHABLE_TOOLS.filter((t) => t.category === 'image');
const UTILITY_TOOLS = ALL_SEARCHABLE_TOOLS.filter((t) => t.category === 'utility');
const SOCIAL_TOOLS = ALL_SEARCHABLE_TOOLS.filter((t) => t.category === 'social');

const UNIQUE_TOOL_COUNT = ALL_SEARCHABLE_TOOLS.filter(
  (tool, index, self) => index === self.findIndex((t) => t.slug === tool.slug)
).length;

export function NavbarDropdownPanel({
  activeDropdown,
  closeAllNavbars,
}: {
  activeDropdown: 'pdf' | 'image' | 'utility' | 'social';
  closeAllNavbars: () => void;
}) {
  if (activeDropdown === 'pdf') {
    return (
      <div className="absolute top-full left-0 w-[880px] bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-3xl shadow-2xl p-3.5 transition-all duration-200 max-h-[calc(100vh-80px)] flex flex-col z-50">
        <div className="px-3 py-2 flex items-center justify-between border-b border-slate-100 shrink-0 mb-1.5">
          <Link
            prefetch={false}
            href="/pdf-tools"
            onClick={closeAllNavbars}
            className="text-xs font-black uppercase tracking-wider text-slate-900 hover:text-indigo-600 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4 text-rose-600" aria-hidden="true" />
            <span>PDF Tools Hub →</span>
          </Link>
          <span className="text-[10px] bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full font-bold border border-slate-200/80">
            {PDF_TOOLS.length} Tools • Browser-Local
          </span>
        </div>
        <div className="overflow-y-auto overscroll-contain pr-1 pb-2 grid grid-cols-3 gap-1.5">
          {PDF_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                prefetch={false}
                key={tool.id}
                href={tool.slug}
                onClick={closeAllNavbars}
                className="p-2 rounded-xl hover:bg-slate-100/90 transition-all flex items-center gap-2.5 group/item border border-transparent hover:border-slate-200/80 cursor-pointer"
              >
                <div className="p-1.5 rounded-lg bg-slate-100 text-slate-800 group-hover/item:bg-slate-900 group-hover/item:text-white transition-colors shrink-0">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-900 transition-colors truncate">{tool.name}</span>
                    {tool.badge && (
                      <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-slate-100 text-slate-700 border border-slate-200/80 shrink-0">
                        {tool.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[10.5px] text-slate-500 truncate leading-tight mt-0.5">{tool.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  const config =
    activeDropdown === 'image'
      ? {
          href: '/image-tools',
          label: 'Image Studio Hub →',
          Icon: ImageIcon,
          badgeText: `${IMAGE_TOOLS.length} Tools • Fast Canvas AI`,
          badgeClass: 'bg-slate-100 text-slate-700 border-slate-200/80',
          widthClass: 'w-[780px]',
          tools: IMAGE_TOOLS,
        }
      : activeDropdown === 'utility'
      ? {
          href: '/utility-tools',
          label: 'Daily Utility Studio Hub →',
          Icon: Wrench,
          badgeText: `${UTILITY_TOOLS.length} Calculators & Tools`,
          badgeClass: 'bg-slate-100 text-slate-700 border-slate-200/80',
          widthClass: 'w-[880px]',
          tools: UTILITY_TOOLS,
        }
      : {
          href: '/image-tools',
          label: 'Social & Creator Helpers →',
          Icon: Share2,
          badgeText: 'YouTube & WhatsApp Tools',
          badgeClass: 'bg-pink-100 text-pink-700 border-pink-200',
          widthClass: 'w-[760px]',
          tools: SOCIAL_TOOLS,
        };

  const HeaderIcon = config.Icon;

  return (
    <div
      className={`absolute top-full left-1/2 -translate-x-1/2 ${config.widthClass} max-w-[calc(100vw-32px)] bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-3xl shadow-2xl p-3.5 transition-all duration-200 max-h-[calc(100vh-80px)] flex flex-col z-50`}
    >
      <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-t border-l border-slate-200/90 rotate-45 pointer-events-none" />
      <div className="px-3 py-2 flex items-center justify-between border-b border-slate-100 shrink-0 mb-1.5">
        <Link
          prefetch={false}
          href={config.href}
          onClick={closeAllNavbars}
          className="text-xs font-black uppercase tracking-wider text-slate-900 hover:text-indigo-600 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <HeaderIcon className="w-4 h-4 text-rose-600" />
          <span>{config.label}</span>
        </Link>
        <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${config.badgeClass}`}>
          {config.badgeText}
        </span>
      </div>
      <div className="overflow-y-auto overscroll-contain pr-1 pb-2 grid grid-cols-3 gap-1.5">
        {config.tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              prefetch={false}
              key={tool.id}
              href={tool.slug}
              onClick={closeAllNavbars}
              className="p-2 rounded-xl hover:bg-slate-100/90 transition-all flex items-center gap-2.5 group/item border border-transparent hover:border-slate-200/80 cursor-pointer"
            >
              <div className="p-1.5 rounded-lg bg-slate-100 text-slate-800 group-hover/item:bg-slate-900 group-hover/item:text-white transition-colors shrink-0">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-900 transition-colors truncate">{tool.name}</span>
                  {tool.badge && (
                    <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-slate-100 text-slate-700 border border-slate-200/80 shrink-0">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <p className="text-[10.5px] text-slate-500 truncate leading-tight mt-0.5">{tool.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function NavbarMobileMenuPanel({
  closeAllNavbars,
  onClose,
}: {
  closeAllNavbars: () => void;
  onClose: () => void;
}) {
  return (
    <div className="md:hidden fixed inset-0 h-[100dvh] w-full z-[100] bg-white flex flex-col pt-[env(safe-area-inset-top,0px)] animate-in fade-in duration-150">
      <div className="p-3 border-b border-slate-200/80 flex items-center justify-between bg-white shadow-xs shrink-0 min-h-[52px]">
        <div className="flex items-center gap-2">
          <img src="/filezenith-logo.png" alt="FileZenith Logo" width={24} height={24} decoding="async" className="w-6 h-6 object-contain" />
          <div>
            <p className="text-xs font-black text-slate-900 uppercase tracking-wider leading-none">Navigation Menu</p>
            <p className="text-[10px] text-slate-500 font-medium mt-0.5">Browse 100+ tools across 4 studios</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center active:scale-90 transition-transform cursor-pointer"
          aria-label="Close menu"
        >
          <X className="w-5 h-5 text-slate-900 stroke-[2.5]" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain p-4 pb-36 space-y-4 bg-white">
        <div className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <Link prefetch={false} href="/pdf-tools" onClick={closeAllNavbars} className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-100">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900 group-hover:text-rose-600 transition-colors">PDF Studio</h4>
                <p className="text-[10px] text-slate-500 font-medium">Merge, compress, edit & OCR</p>
              </div>
            </Link>
            <Link prefetch={false} href="/pdf-tools" onClick={closeAllNavbars} className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white text-rose-600 border border-rose-200 shadow-2xs hover:bg-rose-50">
              Open Hub →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-200/50">
            {PDF_TOOLS.slice(0, 6).map((tool) => (
              <Link prefetch={false} key={tool.id} href={tool.slug} onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200/70 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">
                {tool.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <Link prefetch={false} href="/image-tools" onClick={closeAllNavbars} className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-xl bg-sky-50 text-sky-600 border border-sky-100">
                <ImageIcon className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900 group-hover:text-sky-600 transition-colors">Image Studio</h4>
                <p className="text-[10px] text-slate-500 font-medium">Compress, convert & passport photos</p>
              </div>
            </Link>
            <Link prefetch={false} href="/image-tools" onClick={closeAllNavbars} className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white text-sky-600 border border-sky-200 shadow-2xs hover:bg-sky-50">
              Open Hub →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-200/50">
            {IMAGE_TOOLS.slice(0, 6).map((tool) => (
              <Link prefetch={false} key={tool.id} href={tool.slug} onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200/70 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">
                {tool.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <Link prefetch={false} href="/utility-tools" onClick={closeAllNavbars} className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                <Wrench className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900 group-hover:text-emerald-600 transition-colors">Daily Utilities</h4>
                <p className="text-[10px] text-slate-500 font-medium">Bills, EMI, Age, QR & Converters</p>
              </div>
            </Link>
            <Link prefetch={false} href="/utility-tools" onClick={closeAllNavbars} className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white text-emerald-600 border border-emerald-200 shadow-2xs hover:bg-emerald-50">
              Open Hub →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-200/50">
            {UTILITY_TOOLS.slice(0, 6).map((tool) => (
              <Link prefetch={false} key={tool.id} href={tool.slug} onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200/70 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">
                {tool.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <Link prefetch={false} href="/image-tools" onClick={closeAllNavbars} className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-xl bg-pink-50 text-pink-600 border border-pink-100">
                <Share2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900 group-hover:text-pink-600 transition-colors">Creator &amp; WhatsApp Helpers</h4>
                <p className="text-[10px] text-slate-500 font-medium">WhatsApp direct, YouTube covers</p>
              </div>
            </Link>
            <Link prefetch={false} href="/image-tools" onClick={closeAllNavbars} className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white text-pink-600 border border-pink-200 shadow-2xs hover:bg-pink-50">
              Open Hub →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-200/50">
            {SOCIAL_TOOLS.map((tool) => (
              <Link prefetch={false} key={tool.id} href={tool.slug} onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200/70 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">
                {tool.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/90 space-y-2.5">
          <div className="flex items-center justify-between">
            <Link prefetch={false} href="/govt-job-tools" onClick={closeAllNavbars} className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-xl bg-amber-100 text-amber-800 border border-amber-200">
                <Printer className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900 group-hover:text-amber-800 transition-colors">Government Exam &amp; CSC Hub</h4>
                <p className="text-[10px] text-slate-600 font-medium">SSC, UPSC, IBPS, RRB, PAN &amp; Aadhaar Sizing</p>
              </div>
            </Link>
            <Link prefetch={false} href="/govt-job-tools" onClick={closeAllNavbars} className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white text-amber-800 border border-amber-200 shadow-2xs hover:bg-amber-50">
              Open Hub →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-amber-200/60">
            <Link prefetch={false} href="/tools/aadhaar-card-print" onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-amber-50/60 border border-amber-100 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">Aadhaar A4 &amp; PVC Print</Link>
            <Link prefetch={false} href="/tools/pan-card-photo-resizer" onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-amber-50/60 border border-amber-100 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">PAN Photo 213x213</Link>
            <Link prefetch={false} href="/tools/ibps-sbi-photo-resizer" onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-amber-50/60 border border-amber-100 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">IBPS / SBI Resizer</Link>
            <Link prefetch={false} href="/tools/rrb-railway-photo-resizer" onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-amber-50/60 border border-amber-100 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">Railway RRB Resizer</Link>
            <Link prefetch={false} href="/pdf/combine-marksheets" onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-amber-50/60 border border-amber-100 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">Marksheets &lt;500KB</Link>
            <Link prefetch={false} href="/tools/signature-resizer-10-to-20kb" onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-amber-50/60 border border-amber-100 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">Signature 10-20KB</Link>
            <Link prefetch={false} href="/private-file-tools" onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-amber-50/60 border border-amber-100 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">Private File Hub</Link>
            <Link prefetch={false} href="/csc-cyber-cafe-tools" onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-amber-50/60 border border-amber-100 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">CSC Center Hub</Link>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <Link prefetch={false} href="/blog" onClick={closeAllNavbars} className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-xl bg-indigo-100 text-indigo-700 border border-indigo-200">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900 group-hover:text-indigo-600 transition-colors">Guides &amp; Tutorials</h4>
                <p className="text-[10px] text-slate-600 font-medium">52+ step-by-step exam &amp; file guides</p>
              </div>
            </Link>
            <Link prefetch={false} href="/blog" onClick={closeAllNavbars} className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white text-indigo-600 border border-indigo-200 shadow-2xs hover:bg-indigo-50">
              Read All →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-indigo-100">
            <Link prefetch={false} href="/blog/how-to-compress-image-to-20kb" onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-indigo-50 border border-indigo-100 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">Compress Image to 20KB</Link>
            <Link prefetch={false} href="/blog/how-to-compress-pdf-to-200kb-online" onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-indigo-50 border border-indigo-100 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">Compress PDF to 200KB</Link>
            <Link prefetch={false} href="/blog/passport-size-photo-maker-guide" onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-indigo-50 border border-indigo-100 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">Passport Photo Specs</Link>
            <Link prefetch={false} href="/blog/rrb-ntpc-photo-signature-guidelines-2026" onClick={closeAllNavbars} className="p-2 rounded-xl bg-white hover:bg-indigo-50 border border-indigo-100 text-[11px] font-bold text-slate-800 truncate block active:scale-98 transition-all">RRB NTPC Photo Guide</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NavbarSearchPanel({
  mode,
  searchQuery,
  setSearchQuery,
  onClose,
  onSelectTool,
}: {
  mode: 'mobile' | 'desktop';
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onClose: () => void;
  onSelectTool: (slug: string) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'pdf' | 'image' | 'utility' | 'social'>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const isDraggingRef = useRef(false);
  const touchStartPos = useRef({ x: 0, y: 0 });

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const isImageToPdf = isPicsToPdfQuery(q);
    const baseTools =
      selectedCategory === 'all'
        ? ALL_SEARCHABLE_TOOLS.filter((tool, index, self) => index === self.findIndex((t) => t.slug === tool.slug))
        : ALL_SEARCHABLE_TOOLS.filter((t) => t.category === selectedCategory || (isImageToPdf && t.slug === '/image/pics-to-pdf'));
    const matches = baseTools.filter((t) => matchTool(t, q));
    return rankToolsForSearch(matches, q);
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    if (mode === 'mobile') {
      searchInputRef.current?.focus();
    }
  }, [mode]);

  useEffect(() => {
    const handleNavigationKeys = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filteredTools.length > 0 ? (prev + 1) % filteredTools.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (filteredTools.length > 0 ? (prev - 1 + filteredTools.length) % filteredTools.length : 0));
      } else if (e.key === 'Enter' && filteredTools.length > 0 && filteredTools[selectedIndex]) {
        e.preventDefault();
        onSelectTool(filteredTools[selectedIndex].slug);
        setSearchQuery('');
      }
    };
    window.addEventListener('keydown', handleNavigationKeys);
    return () => window.removeEventListener('keydown', handleNavigationKeys);
  }, [filteredTools, selectedIndex, onSelectTool, setSearchQuery]);

  const handleTouchStart = (e: React.TouchEvent) => {
    isDraggingRef.current = false;
    touchStartPos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const dx = Math.abs(e.touches[0].clientX - touchStartPos.current.x);
    const dy = Math.abs(e.touches[0].clientY - touchStartPos.current.y);
    if (dx > 6 || dy > 6) isDraggingRef.current = true;
  };

  const tabs = [
    { id: 'all', label: mode === 'mobile' ? 'All' : 'All Tools', count: UNIQUE_TOOL_COUNT },
    { id: 'pdf', label: 'PDF Studio', count: PDF_TOOLS.length },
    { id: 'image', label: 'Image Studio', count: IMAGE_TOOLS.length },
    { id: 'utility', label: 'Utilities', count: UTILITY_TOOLS.length },
    { id: 'social', label: 'Social Tools', count: SOCIAL_TOOLS.length },
  ];

  if (mode === 'mobile') {
    return (
      <div className="md:hidden fixed inset-0 h-[100dvh] w-full z-[100] bg-white flex flex-col pt-[env(safe-area-inset-top,0px)] animate-in fade-in duration-150">
        <div className="p-3 border-b border-slate-200/80 flex items-center gap-2.5 bg-white shadow-xs shrink-0">
          <button
            onClick={() => {
              onClose();
              setSearchQuery('');
            }}
            className="w-9 h-9 rounded-full bg-slate-100 text-slate-800 flex items-center justify-center active:scale-90 transition-transform shrink-0 cursor-pointer"
            aria-label="Close search"
          >
            <ArrowLeft className="w-5 h-5 text-slate-900 stroke-[2.5]" />
          </button>

          <div className="flex-1 relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none stroke-[2.2]" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 100+ PDF, Image & Utility tools..."
              className="w-full pl-9 pr-9 py-2 bg-slate-100 border border-slate-200 rounded-full text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-slate-900/20 focus:border-slate-900 transition-all shadow-inner"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="p-2.5 bg-slate-50 border-b border-slate-200/60 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          {tabs.map((tab) => {
            const isTabActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id as any)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 border cursor-pointer ${
                  isTabActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-black ${isTabActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          className="flex-1 overflow-y-auto p-3 space-y-2 pb-24 overscroll-contain [touch-action:pan-y] [-webkit-overflow-scrolling:touch]"
        >
          {filteredTools.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-slate-600">No tools found matching &quot;{searchQuery}&quot;</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
              >
                Reset search filter
              </button>
            </div>
          ) : (
            filteredTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  prefetch={false}
                  key={tool.id}
                  href={tool.slug}
                  onClick={(e) => {
                    if (isDraggingRef.current) {
                      e.preventDefault();
                      return;
                    }
                    onSelectTool(tool.slug);
                  }}
                  className="w-full text-left p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 active:bg-slate-200/80 border border-slate-200/80 flex items-center justify-between active:scale-[0.98] transition-all cursor-pointer shadow-2xs group select-none"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2.5 rounded-xl shrink-0 ${
                        tool.category === 'pdf'
                          ? 'bg-rose-50 text-rose-600 border border-rose-100 group-hover:bg-rose-600 group-hover:text-white'
                          : tool.category === 'image'
                          ? 'bg-sky-50 text-sky-600 border border-sky-100 group-hover:bg-sky-600 group-hover:text-white'
                          : 'bg-emerald-50 text-emerald-600 border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white'
                      } transition-colors`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-black text-slate-900 block truncate group-hover:text-slate-950">{tool.name}</span>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5 font-medium">{tool.desc}</p>
                    </div>
                  </div>
                  {(() => {
                    const isRecommended = isPicsToPdfQuery(searchQuery) && tool.slug === '/image/pics-to-pdf';
                    const badgeText = isRecommended ? 'Recommended' : tool.badge;
                    return badgeText ? (
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded-full shrink-0 ml-2 shadow-2xs border ${isRecommended ? 'bg-emerald-500 text-white border-emerald-600 animate-pulse' : 'bg-white text-slate-700 border-slate-200'}`}>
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
    );
  }

  return (
    <div className="hidden md:block absolute top-full right-0 mt-2 w-[480px] lg:w-[540px] bg-white/95 backdrop-blur-2xl border border-slate-200/90 rounded-3xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
      <div className="p-3 bg-slate-50/80 border-b border-slate-200/70 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const isTabActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id as any)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all shrink-0 flex items-center gap-1.5 border cursor-pointer ${
                isTabActive
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-black ${isTabActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        className="p-2 space-y-1 max-h-[60vh] overflow-y-auto overscroll-contain [touch-action:pan-y] [-webkit-overflow-scrolling:touch]"
      >
        {filteredTools.length === 0 ? (
          <div className="py-10 text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Search className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold text-slate-500">No tools found matching &quot;{searchQuery}&quot;</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
            >
              Reset search query
            </button>
          </div>
        ) : (
          filteredTools.map((tool, idx) => {
            const Icon = tool.icon;
            const isSelected = idx === selectedIndex;
            return (
              <Link
                prefetch={false}
                key={tool.id}
                href={tool.slug}
                onClick={(e) => {
                  if (isDraggingRef.current) {
                    e.preventDefault();
                    return;
                  }
                  onSelectTool(tool.slug);
                }}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`p-2.5 rounded-2xl flex items-center justify-between transition-all duration-150 border cursor-pointer select-none ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md translate-x-1'
                    : 'hover:bg-slate-100/80 border-transparent text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`p-2 rounded-xl shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-white/15 text-white'
                        : tool.category === 'pdf'
                        ? 'bg-rose-50 text-rose-600 border border-rose-100'
                        : tool.category === 'image'
                        ? 'bg-sky-50 text-sky-600 border border-sky-100'
                        : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-black truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>{tool.name}</span>
                      {(() => {
                        const isRecommended = isPicsToPdfQuery(searchQuery) && tool.slug === '/image/pics-to-pdf';
                        const badgeText = isRecommended ? 'Recommended' : tool.badge;
                        return badgeText ? (
                          <span
                            className={`text-[9px] font-black px-1.5 py-0.2 rounded shrink-0 border ${
                              isRecommended
                                ? 'bg-emerald-500 text-white border-emerald-600 animate-pulse'
                                : isSelected
                                ? 'bg-white/20 text-white border-white/30'
                                : 'bg-slate-100 text-slate-700 border-slate-200'
                            }`}
                          >
                            {badgeText}
                          </span>
                        ) : null;
                      })()}
                    </div>
                    <p className={`text-[11px] truncate mt-0.5 font-medium ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                      {tool.desc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 ml-2">
                  <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {tool.catLabel}
                  </span>
                  {isSelected && <CornerDownLeft className="w-3.5 h-3.5 text-white/80 animate-pulse" />}
                </div>
              </Link>
            );
          })
        )}
      </div>

      <div className="px-4 py-2 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between text-[10px] text-slate-500 font-medium">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white border border-slate-200 rounded font-black text-slate-700 shadow-2xs">↑</kbd>
            <kbd className="px-1.5 py-0.5 bg-white border border-slate-200 rounded font-black text-slate-700 shadow-2xs">↓</kbd>
            <span>Navigate</span>
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white border border-slate-200 rounded font-black text-slate-700 shadow-2xs">↵</kbd>
            <span>Select</span>
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white border border-slate-200 rounded font-black text-slate-700 shadow-2xs">ESC</kbd>
            <span>Close</span>
          </span>
        </div>
        <span className="font-extrabold text-slate-700">{filteredTools.length} tools available</span>
      </div>
    </div>
  );
}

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
      <div className="absolute top-full left-0 w-[880px] bg-white border border-[#e6e3dd] rounded-[14px] shadow-[0_20px_50px_-15px_rgba(36,35,34,0.14)] p-3.5 transition-all duration-200 max-h-[calc(100vh-80px)] flex flex-col z-50">
        <div className="px-3 py-2 flex items-center justify-between border-b border-[#e6e3dd] shrink-0 mb-1.5">
          <Link
            prefetch={false}
            href="/pdf-tools"
            onClick={closeAllNavbars}
            className="text-xs font-mono font-semibold uppercase tracking-wider text-[#242322] hover:underline flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#242322]" aria-hidden="true" />
            <span>PDF Tools Hub →</span>
          </Link>
          <span className="text-[10px] bg-[#f5f4f1] text-[#474542] px-2.5 py-0.5 rounded-[8px] font-semibold border border-[#e6e3dd]">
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
                className="p-2 rounded-[8px] hover:bg-[#faf9f7] transition-colors flex items-center gap-2.5 group/item border border-transparent hover:border-[#e6e3dd] cursor-pointer"
              >
                <div className="p-1.5 rounded-[8px] bg-[#f5f4f1] text-[#242322] group-hover/item:bg-[#242322] group-hover/item:text-white transition-colors shrink-0">
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-[#242322] truncate">{tool.name}</span>
                    {tool.badge && (
                      <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-[6px] bg-[#f5f4f1] text-[#474542] border border-[#e6e3dd] shrink-0">
                        {tool.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[10.5px] text-[#5c5955] truncate leading-tight mt-0.5">{tool.desc}</p>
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
          badgeClass: 'bg-[#f5f4f1] text-[#474542] border-[#e6e3dd]',
          widthClass: 'w-[780px]',
          tools: IMAGE_TOOLS,
        }
      : activeDropdown === 'utility'
      ? {
          href: '/utility-tools',
          label: 'Daily Utility Studio Hub →',
          Icon: Wrench,
          badgeText: `${UTILITY_TOOLS.length} Calculators & Tools`,
          badgeClass: 'bg-[#f5f4f1] text-[#474542] border-[#e6e3dd]',
          widthClass: 'w-[880px]',
          tools: UTILITY_TOOLS,
        }
      : {
          href: '/image-tools',
          label: 'Social & Creator Helpers →',
          Icon: Share2,
          badgeText: 'YouTube & WhatsApp Tools',
          badgeClass: 'bg-[#f5f4f1] text-[#474542] border-[#e6e3dd]',
          widthClass: 'w-[760px]',
          tools: SOCIAL_TOOLS,
        };

  const HeaderIcon = config.Icon;

  return (
    <div
      className={`absolute top-full left-1/2 -translate-x-1/2 ${config.widthClass} max-w-[calc(100vw-32px)] bg-white border border-[#e6e3dd] rounded-[14px] shadow-[0_20px_50px_-15px_rgba(36,35,34,0.14)] p-3.5 transition-all duration-200 max-h-[calc(100vh-80px)] flex flex-col z-50`}
    >
      <div className="px-3 py-2 flex items-center justify-between border-b border-[#e6e3dd] shrink-0 mb-1.5">
        <Link
          prefetch={false}
          href={config.href}
          onClick={closeAllNavbars}
          className="text-xs font-mono font-semibold uppercase tracking-wider text-[#242322] hover:underline flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <HeaderIcon className="w-4 h-4 text-[#242322]" aria-hidden="true" />
          <span>{config.label}</span>
        </Link>
        <span className={`text-[10px] px-2.5 py-0.5 rounded-[8px] font-semibold border ${config.badgeClass}`}>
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
              className="p-2 rounded-[8px] hover:bg-[#faf9f7] transition-colors flex items-center gap-2.5 group/item border border-transparent hover:border-[#e6e3dd] cursor-pointer"
            >
              <div className="p-1.5 rounded-[8px] bg-[#f5f4f1] text-[#242322] group-hover/item:bg-[#242322] group-hover/item:text-white transition-colors shrink-0">
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-[#242322] truncate">{tool.name}</span>
                  {tool.badge && (
                    <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-[6px] bg-[#f5f4f1] text-[#474542] border border-[#e6e3dd] shrink-0">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <p className="text-[10.5px] text-[#5c5955] truncate leading-tight mt-0.5">{tool.desc}</p>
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
    <div className="md:hidden fixed inset-0 h-[100dvh] w-full z-[100] bg-[#faf9f7] flex flex-col pt-[env(safe-area-inset-top,0px)] animate-in fade-in duration-150">
      <div className="p-3 border-b border-[#e6e3dd] flex items-center justify-between bg-white shrink-0 min-h-[52px]">
        <div className="flex items-center gap-2">
          <img src="/filezenith-logo.png" alt="FileZenith Logo" width={24} height={24} decoding="async" className="w-6 h-6 object-contain" />
          <div>
            <p className="text-xs font-mono font-semibold text-[#242322] uppercase tracking-wider leading-none">Navigation Menu</p>
            <p className="text-[10px] text-[#5c5955] font-medium mt-0.5">Browse 100+ tools across 4 studios</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-[#f5f4f1] hover:bg-[#e6e3dd] text-[#242322] flex items-center justify-center active:scale-90 transition-transform cursor-pointer"
          aria-label="Close menu"
        >
          <X className="w-5 h-5 text-[#242322] stroke-[2.2]" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain p-4 pb-36 space-y-4 bg-[#faf9f7]">
        <div className="p-4 rounded-[14px] bg-white border border-[#e6e3dd] space-y-2.5">
          <div className="flex items-center justify-between">
            <Link prefetch={false} href="/pdf-tools" onClick={closeAllNavbars} className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd]">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#242322]">PDF Studio</h4>
                <p className="text-[11px] text-[#5c5955]">Merge, compress, edit &amp; OCR</p>
              </div>
            </Link>
            <Link prefetch={false} href="/pdf-tools" onClick={closeAllNavbars} className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd] hover:bg-[#242322] hover:text-white transition-colors">
              Open Hub →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[#e6e3dd]">
            {PDF_TOOLS.slice(0, 6).map((tool) => (
              <Link prefetch={false} key={tool.id} href={tool.slug} onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">
                {tool.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-[14px] bg-white border border-[#e6e3dd] space-y-2.5">
          <div className="flex items-center justify-between">
            <Link prefetch={false} href="/image-tools" onClick={closeAllNavbars} className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd]">
                <ImageIcon className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#242322]">Image Studio</h4>
                <p className="text-[11px] text-[#5c5955]">Compress, convert &amp; passport photos</p>
              </div>
            </Link>
            <Link prefetch={false} href="/image-tools" onClick={closeAllNavbars} className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd] hover:bg-[#242322] hover:text-white transition-colors">
              Open Hub →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[#e6e3dd]">
            {IMAGE_TOOLS.slice(0, 6).map((tool) => (
              <Link prefetch={false} key={tool.id} href={tool.slug} onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">
                {tool.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-[14px] bg-white border border-[#e6e3dd] space-y-2.5">
          <div className="flex items-center justify-between">
            <Link prefetch={false} href="/utility-tools" onClick={closeAllNavbars} className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd]">
                <Wrench className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#242322]">Daily Utilities</h4>
                <p className="text-[11px] text-[#5c5955]">Bills, EMI, Age, QR &amp; Converters</p>
              </div>
            </Link>
            <Link prefetch={false} href="/utility-tools" onClick={closeAllNavbars} className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd] hover:bg-[#242322] hover:text-white transition-colors">
              Open Hub →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[#e6e3dd]">
            {UTILITY_TOOLS.slice(0, 6).map((tool) => (
              <Link prefetch={false} key={tool.id} href={tool.slug} onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">
                {tool.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-[14px] bg-white border border-[#e6e3dd] space-y-2.5">
          <div className="flex items-center justify-between">
            <Link prefetch={false} href="/image-tools" onClick={closeAllNavbars} className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd]">
                <Share2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#242322]">Creator &amp; WhatsApp Helpers</h4>
                <p className="text-[11px] text-[#5c5955]">WhatsApp direct, YouTube covers</p>
              </div>
            </Link>
            <Link prefetch={false} href="/image-tools" onClick={closeAllNavbars} className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd] hover:bg-[#242322] hover:text-white transition-colors">
              Open Hub →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[#e6e3dd]">
            {SOCIAL_TOOLS.map((tool) => (
              <Link prefetch={false} key={tool.id} href={tool.slug} onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">
                {tool.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-[14px] bg-white border border-[#e6e3dd] space-y-2.5">
          <div className="flex items-center justify-between">
            <Link prefetch={false} href="/govt-job-tools" onClick={closeAllNavbars} className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd]">
                <Printer className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#242322]">Government Exam &amp; CSC Hub</h4>
                <p className="text-[11px] text-[#5c5955]">SSC, UPSC, IBPS, RRB, PAN &amp; Aadhaar Sizing</p>
              </div>
            </Link>
            <Link prefetch={false} href="/govt-job-tools" onClick={closeAllNavbars} className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd] hover:bg-[#242322] hover:text-white transition-colors">
              Open Hub →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[#e6e3dd]">
            <Link prefetch={false} href="/tools/aadhaar-card-print" onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">Aadhaar A4 &amp; PVC Print</Link>
            <Link prefetch={false} href="/tools/pan-card-photo-resizer" onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">PAN Photo 213x213</Link>
            <Link prefetch={false} href="/tools/ibps-sbi-photo-resizer" onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">IBPS / SBI Resizer</Link>
            <Link prefetch={false} href="/tools/rrb-railway-photo-resizer" onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">Railway RRB Resizer</Link>
            <Link prefetch={false} href="/pdf/combine-marksheets" onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">Marksheets &lt;500KB</Link>
            <Link prefetch={false} href="/tools/signature-resizer-10-to-20kb" onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">Signature 10-20KB</Link>
            <Link prefetch={false} href="/private-file-tools" onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">Private File Hub</Link>
            <Link prefetch={false} href="/csc-cyber-cafe-tools" onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">CSC Center Hub</Link>
          </div>
        </div>

        <div className="p-4 rounded-[14px] bg-white border border-[#e6e3dd] space-y-2.5">
          <div className="flex items-center justify-between">
            <Link prefetch={false} href="/blog" onClick={closeAllNavbars} className="flex items-center gap-2 group cursor-pointer">
              <div className="p-2 rounded-[8px] bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd]">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#242322]">Guides &amp; Tutorials</h4>
                <p className="text-[11px] text-[#5c5955]">45+ step-by-step exam &amp; file guides</p>
              </div>
            </Link>
            <Link prefetch={false} href="/blog" onClick={closeAllNavbars} className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd] hover:bg-[#242322] hover:text-white transition-colors">
              Read All →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[#e6e3dd]">
            <Link prefetch={false} href="/blog/how-to-compress-image-to-20kb" onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">Compress Image to 20KB</Link>
            <Link prefetch={false} href="/blog/how-to-compress-pdf-to-200kb-online" onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">Compress PDF to 200KB</Link>
            <Link prefetch={false} href="/blog/passport-size-photo-maker-guide" onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">Passport Photo Specs</Link>
            <Link prefetch={false} href="/blog/rrb-ntpc-photo-signature-guidelines-2026" onClick={closeAllNavbars} className="p-2 rounded-[8px] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] font-medium text-[#242322] truncate block transition-colors">RRB NTPC Photo Guide</Link>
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
      <div className="md:hidden fixed inset-0 h-[100dvh] w-full z-[100] bg-[#faf9f7] flex flex-col pt-[env(safe-area-inset-top,0px)] animate-in fade-in duration-150">
        <div className="p-3 border-b border-[#e6e3dd] flex items-center gap-2.5 bg-white shrink-0">
          <button
            onClick={() => {
              onClose();
              setSearchQuery('');
            }}
            className="w-9 h-9 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] flex items-center justify-center active:scale-95 transition-transform shrink-0 cursor-pointer"
            aria-label="Close search"
          >
            <ArrowLeft className="w-5 h-5 text-[#242322]" />
          </button>

          <div className="flex-1 relative flex items-center">
            <Search className="w-4 h-4 text-[#5c5955] absolute left-3.5 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search PDF, Image & Utility tools..."
              className="w-full pl-9 pr-9 py-2 bg-[#faf9f7] border border-[#e6e3dd] rounded-[8px] text-xs font-medium text-[#242322] placeholder:text-[#5c5955] focus:outline-none focus:bg-white focus:border-[#242322] transition-colors"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 text-[#5c5955] hover:text-[#242322] p-1 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="p-2.5 bg-[#f5f4f1] border-b border-[#e6e3dd] flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          {tabs.map((tab) => {
            const isTabActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id as any)}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-semibold transition-colors shrink-0 flex items-center gap-1.5 border cursor-pointer ${
                  isTabActive
                    ? 'bg-[#242322] text-white border-[#242322]'
                    : 'bg-white text-[#474542] border-[#e6e3dd] hover:bg-[#faf9f7] hover:text-[#242322]'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`px-1.5 py-0.5 rounded-[6px] text-[9px] font-bold ${isTabActive ? 'bg-white/20 text-white' : 'bg-[#f5f4f1] text-[#5c5955]'}`}>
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
              <div className="w-12 h-12 rounded-[12px] bg-[#f5f4f1] text-[#5c5955] flex items-center justify-center mx-auto border border-[#e6e3dd]">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-[#474542]">No tools found matching &quot;{searchQuery}&quot;</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="text-xs font-semibold text-[#242322] underline cursor-pointer"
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
                  className="w-full text-left p-3 rounded-[12px] bg-white hover:bg-[#f5f4f1] border border-[#e6e3dd] flex items-center justify-between transition-colors cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-[8px] shrink-0 bg-[#f5f4f1] text-[#242322] border border-[#e6e3dd] group-hover:bg-[#242322] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-[#242322] block truncate">{tool.name}</span>
                      <p className="text-[11px] text-[#5c5955] truncate mt-0.5">{tool.desc}</p>
                    </div>
                  </div>
                  {(() => {
                    const isRecommended = isPicsToPdfQuery(searchQuery) && tool.slug === '/image/pics-to-pdf';
                    const badgeText = isRecommended ? 'Recommended' : tool.badge;
                    return badgeText ? (
                      <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-[6px] shrink-0 ml-2 border ${isRecommended ? 'bg-[#c93b35] text-white border-[#c93b35]' : 'bg-[#f5f4f1] text-[#474542] border-[#e6e3dd]'}`}>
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
    <div className="hidden md:block absolute top-full right-0 mt-2 w-[480px] lg:w-[540px] bg-white border border-[#e6e3dd] rounded-[14px] shadow-[0_20px_50px_-15px_rgba(36,35,34,0.16)] z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
      <div className="p-3 bg-[#f5f4f1] border-b border-[#e6e3dd] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const isTabActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id as any)}
              className={`px-3 py-1 rounded-[8px] text-[11px] font-semibold transition-colors shrink-0 flex items-center gap-1.5 border cursor-pointer ${
                isTabActive
                  ? 'bg-[#242322] text-white border-[#242322]'
                  : 'bg-white text-[#474542] border-[#e6e3dd] hover:bg-[#faf9f7] hover:text-[#242322]'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.5 rounded-[6px] text-[9px] font-bold ${isTabActive ? 'bg-white/20 text-white' : 'bg-[#f5f4f1] text-[#5c5955]'}`}>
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
            <div className="w-10 h-10 rounded-[12px] bg-[#f5f4f1] text-[#5c5955] flex items-center justify-center mx-auto border border-[#e6e3dd]">
              <Search className="w-5 h-5" />
            </div>
            <p className="text-xs font-medium text-[#5c5955]">No tools found matching &quot;{searchQuery}&quot;</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="text-[11px] font-semibold text-[#242322] underline cursor-pointer"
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
                className={`p-2.5 rounded-[10px] flex items-center justify-between transition-colors border cursor-pointer select-none ${
                  isSelected
                    ? 'bg-[#242322] text-white border-[#242322]'
                    : 'hover:bg-[#f5f4f1] border-transparent text-[#242322]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`p-2 rounded-[8px] shrink-0 transition-colors border ${
                      isSelected
                        ? 'bg-white/15 text-white border-white/20'
                        : 'bg-[#f5f4f1] text-[#242322] border-[#e6e3dd]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-semibold truncate ${isSelected ? 'text-white' : 'text-[#242322]'}`}>{tool.name}</span>
                      {(() => {
                        const isRecommended = isPicsToPdfQuery(searchQuery) && tool.slug === '/image/pics-to-pdf';
                        const badgeText = isRecommended ? 'Recommended' : tool.badge;
                        return badgeText ? (
                          <span
                            className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-[6px] shrink-0 border ${
                              isRecommended
                                ? 'bg-[#c93b35] text-white border-[#c93b35]'
                                : isSelected
                                ? 'bg-white/20 text-white border-white/30'
                                : 'bg-[#f5f4f1] text-[#474542] border-[#e6e3dd]'
                            }`}
                          >
                            {badgeText}
                          </span>
                        ) : null;
                      })()}
                    </div>
                    <p className={`text-[11px] truncate mt-0.5 ${isSelected ? 'text-[#d6d3ce]' : 'text-[#5c5955]'}`}>
                      {tool.desc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 ml-2">
                  <span className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded-[6px] uppercase tracking-wider ${isSelected ? 'bg-white/20 text-white' : 'bg-[#f5f4f1] text-[#5c5955]'}`}>
                    {tool.catLabel}
                  </span>
                  {isSelected && <CornerDownLeft className="w-3.5 h-3.5 text-white" />}
                </div>
              </Link>
            );
          })
        )}
      </div>

      <div className="px-4 py-2 bg-[#f5f4f1] border-t border-[#e6e3dd] flex items-center justify-between text-[10px] text-[#5c5955] font-medium">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white border border-[#e6e3dd] rounded-[6px] font-semibold text-[#242322]">↑</kbd>
            <kbd className="px-1.5 py-0.5 bg-white border border-[#e6e3dd] rounded-[6px] font-semibold text-[#242322]">↓</kbd>
            <span>Navigate</span>
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white border border-[#e6e3dd] rounded-[6px] font-semibold text-[#242322]">↵</kbd>
            <span>Select</span>
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white border border-[#e6e3dd] rounded-[6px] font-semibold text-[#242322]">ESC</kbd>
            <span>Close</span>
          </span>
        </div>
        <span className="font-semibold text-[#242322]">{filteredTools.length} tools available</span>
      </div>
    </div>
  );
}

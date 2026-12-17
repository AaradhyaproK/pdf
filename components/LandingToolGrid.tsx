'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { matchTool, rankToolsForSearch, isPicsToPdfQuery } from '@/lib/tool-search';
import { TOOLS_NAV_LIST, type NavToolItem } from '@/lib/tools-nav-list';
import {
  FileText,
  Edit3,
  Minimize2,
  Combine,
  Split,
  Grid,
  FileCheck,
  Image as ImageIcon,
  UserCheck,
  Scissors,
  Smartphone,
  ShieldCheck,
  Camera,
  FileImage,
  Lock,
  Search,
  X,
  Stamp,
  Sliders,
  Layers,
  Crop as CropIcon,
  FileCode,
  Calendar,
  GraduationCap,
  Unlock,
  Table,
  Printer,
  EyeOff,
  Receipt,
  Globe,
  PenTool,
  FileSpreadsheet,
  BookOpen,
} from 'lucide-react';

const TOOL_ICON_BY_ID: Record<string, any> = {
  'pan-card-photo-resizer': UserCheck,
  'aadhaar-card-print': Printer,
  'online-signature-maker': PenTool,
  'html-to-pdf': Globe,
  'compress-pdf-to-200kb': Minimize2,
  'compress-pdf-to-100kb': Minimize2,
  'compress-pdf': Minimize2,
  'pdf-to-excel': FileSpreadsheet,
  'ssc-photo-resizer': UserCheck,
  'signature-resizer-10-to-20kb': Stamp,
  'upsc-photo-resizer': UserCheck,
  'ibps-sbi-photo-resizer': UserCheck,
  'rrb-railway-photo-resizer': UserCheck,
  'neet-photo-resizer': UserCheck,
  'jee-cuet-photo-resizer': UserCheck,
  'photo-name-date-generator': Calendar,
  'merge-pdf': Combine,
  'combine-marksheets': GraduationCap,
  'split-pdf': Split,
  'organize-pdf': Grid,
  'edit-pdf': Edit3,
  'mask-aadhaar': ShieldCheck,
  'pdf-to-word': FileText,
  'word-to-pdf': FileCode,
  'pdf-to-image': ImageIcon,
  'pdf-ocr': FileCheck,
  'protect-pdf': Lock,
  'remove-password-pdf': Unlock,
  'pdf-to-azw3': BookOpen,
  'pics-to-pdf': Camera,
  'compress-image': Minimize2,
  'compress-image-20kb': Minimize2,
  'compress-image-50kb': Minimize2,
  'passport-maker': UserCheck,
  'convert-heic': Smartphone,
  'webp-to-jpg': FileImage,
  'png-to-jpg': FileImage,
  'remove-background': Scissors,
  'resize-image': Sliders,
  'crop-image': CropIcon,
  'metadata-remover': EyeOff,
  'invoice-generator': Receipt,
  'pages-to-word': FileText,
  'numbers-to-excel': Table,
  'age-calculator': Calendar,
};

const TOOL_ICON_SYMBOLS: ReadonlyArray<readonly [any, string]> = [
  [BookOpen, 'book-open'],
  [Calendar, 'calendar'],
  [Camera, 'camera'],
  [Combine, 'combine'],
  [CropIcon, 'crop'],
  [Edit3, 'pen-line'],
  [EyeOff, 'eye-off'],
  [FileCheck, 'file-check'],
  [FileCode, 'file-code'],
  [FileImage, 'file-image'],
  [FileSpreadsheet, 'file-spreadsheet'],
  [FileText, 'file-text'],
  [Globe, 'globe'],
  [GraduationCap, 'graduation-cap'],
  [Grid, 'grid3x3'],
  [ImageIcon, 'image'],
  [Layers, 'layers'],
  [Lock, 'lock'],
  [Minimize2, 'minimize2'],
  [PenTool, 'pen-tool'],
  [Printer, 'printer'],
  [Receipt, 'receipt'],
  [Scissors, 'scissors'],
  [ShieldCheck, 'shield-check'],
  [Sliders, 'sliders-vertical'],
  [Smartphone, 'smartphone'],
  [Split, 'split'],
  [Stamp, 'stamp'],
  [Table, 'table'],
  [Unlock, 'lock-open'],
  [UserCheck, 'user-check'],
];

const ICON_SYMBOL_MAP = new Map<any, string>(TOOL_ICON_SYMBOLS);

function getToolThemeClass(iconBgClass: string): string {
  const m = iconBgClass.match(/bg-([a-z]+)-/);
  const c = m?.[1];
  if (c === 'blue') return 'tb';
  if (c === 'indigo') return 'ti';
  if (c === 'emerald') return 'te';
  if (c === 'rose') return 'tr';
  if (c === 'purple') return 'tp';
  if (c === 'teal') return 'tt';
  if (c === 'slate') return 'ts';
  if (c === 'amber') return 'ta';
  if (c === 'orange') return 'to';
  if (c === 'cyan') return 'tc';
  if (c === 'red') return 'td';
  if (c === 'pink') return 'tk';
  if (c === 'sky') return 'ty';
  if (c === 'violet') return 'tv';
  if (c === 'fuchsia') return 'tf';
  if (c === 'green') return 'tg';
  return 'ts';
}

export interface ToolItem extends NavToolItem {
  icon: any;
}

export const ALL_TOOLS: ToolItem[] = TOOLS_NAV_LIST.map((item) => ({
  ...item,
  icon: TOOL_ICON_BY_ID[item.id] || FileText,
}));

type CategoryFilter =
  | 'all'
  | 'organize'
  | 'compress'
  | 'convert-to'
  | 'convert-from'
  | 'edit-security'
  | 'image'
  | 'utility'
  | 'exam';

export function LandingToolGrid() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const filteredTools = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) {
      return activeFilter === 'all'
        ? ALL_TOOLS
        : ALL_TOOLS.filter((tool) => tool.tags.includes(activeFilter as any));
    }

    const matches = ALL_TOOLS.filter((tool) => matchTool(tool, q));
    return rankToolsForSearch(matches, q);
  }, [searchQuery, activeFilter]);

  const categoryCounts = useMemo(() => {
    return {
      all: ALL_TOOLS.length,
      organize: ALL_TOOLS.filter((t) => t.tags.includes('organize')).length,
      compress: ALL_TOOLS.filter((t) => t.tags.includes('compress')).length,
      'convert-to': ALL_TOOLS.filter((t) => t.tags.includes('convert-to')).length,
      'convert-from': ALL_TOOLS.filter((t) => t.tags.includes('convert-from')).length,
      'edit-security': ALL_TOOLS.filter((t) => t.tags.includes('edit-security')).length,
      image: ALL_TOOLS.filter((t) => t.tags.includes('image')).length,
      utility: ALL_TOOLS.filter((t) => t.tags.includes('utility')).length,
      exam: ALL_TOOLS.filter((t) => t.tags.includes('exam')).length,
    };
  }, []);

  return (
    <div className="space-y-6 sm:space-y-10">
      {/* Search Input & Horizontal Swipeable Category Pills Bar */}
      <div className="space-y-4 sm:space-y-6">
        <div className="relative max-w-2xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#5c5955]">
            <Search className="w-4 h-4 text-[#5c5955]" aria-hidden="true" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tool (e.g. Merge, Compress 200KB, PAN, HEIC to JPG)..."
            aria-label="Search tools directory"
            className="w-full h-11 pl-10 pr-10 bg-white border border-[#e6e3dd] rounded-[6px] text-[#242322] placeholder:text-[#5c5955] text-sm font-medium focus:outline-none focus:border-[#242322] transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#5c5955] hover:text-[#242322] transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Pill Filter Bar */}
        <div className="flex justify-center px-1">
          <div className="fz-pill-group inline-flex flex-wrap items-center justify-center gap-1 rounded-[16px] max-w-full">
            {[
              { id: 'all', label: 'All Tools', count: categoryCounts.all },
              { id: 'exam', label: 'Exam & ID Forms', count: categoryCounts.exam },
              { id: 'organize', label: 'Merge & Organize', count: categoryCounts.organize },
              { id: 'compress', label: 'Compress & Target KB', count: categoryCounts.compress },
              { id: 'convert-to', label: 'Convert to PDF', count: categoryCounts['convert-to'] },
              { id: 'convert-from', label: 'Convert from PDF', count: categoryCounts['convert-from'] },
              { id: 'edit-security', label: 'Edit & Privacy', count: categoryCounts['edit-security'] },
              { id: 'image', label: 'Image Studio', count: categoryCounts.image },
              { id: 'utility', label: 'Utilities & iWork', count: categoryCounts.utility },
            ].map((pill) => {
              const isActive = activeFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  onClick={() => setActiveFilter(pill.id as CategoryFilter)}
                  className={`fz-pill ${isActive ? 'active' : ''}`}
                >
                  <span>{pill.label}</span>
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[#f5f5f5] text-[#4b5563]">
                    {pill.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Hubs Shortcut Links */}
        <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-2">
          <span className="text-[11px] uppercase tracking-wider text-[#4b5563] font-semibold flex items-center gap-1">
            <Layers className="w-3 h-3 text-[#4b5563]" aria-hidden="true" />
            Category Hubs:
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar flex-wrap justify-center px-1">
            <Link href="/pdf-tools" prefetch={false} className="fz-hub-pill">
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PDF Tools</span>
            </Link>
            <Link href="/image-tools" prefetch={false} className="fz-hub-pill">
              <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Image Tools</span>
            </Link>
            <Link href="/govt-job-tools" prefetch={false} className="fz-hub-pill">
              <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Govt Exam &amp; ID Tools</span>
            </Link>
            <Link href="/csc-cyber-cafe-tools" prefetch={false} className="fz-hub-pill">
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>CSC &amp; Cyber Cafe Tools</span>
            </Link>
            <Link href="/utility-tools" prefetch={false} className="fz-hub-pill">
              <Receipt className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Utilities &amp; iWork</span>
            </Link>
            <Link href="/hi" prefetch={false} className="fz-hub-pill">
              <span>हिंदी टूल्स (Hindi)</span>
            </Link>
            <Link href="/mr" prefetch={false} className="fz-hub-pill">
              <span>मराठी टूल्स (Marathi)</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Grid Results Title Header */}
      <div className="flex items-center justify-between border-b border-[#e5e7eb] pb-3 pt-1 px-1">
        <div className="flex items-center gap-2.5">
          <h2 className="fz-display text-xl sm:text-3xl text-[#111111]">
            {activeFilter === 'all'
              ? 'All Browser Tools'
              : activeFilter === 'organize'
              ? 'Merge & Organize PDF'
              : activeFilter === 'compress'
              ? 'Compress & Target KB'
              : activeFilter === 'convert-to'
              ? 'Convert to PDF'
              : activeFilter === 'convert-from'
              ? 'Convert from PDF & iWork'
              : activeFilter === 'edit-security'
              ? 'Edit, Mask & Unlock PDFs'
              : activeFilter === 'image'
              ? 'Image Studio'
              : activeFilter === 'exam'
              ? 'Exam & Govt Form Presets'
              : 'Utilities & iWork'}
          </h2>
        </div>
        <span className="text-xs font-medium text-[#4b5563] bg-[#f5f5f5] px-3 py-1 rounded-full border border-[#e5e7eb]">
          {filteredTools.length} Tools
        </span>
      </div>

      {/* Shared SVG Sprite Definitions */}
      <svg aria-hidden="true" width={0} height={0} style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
        <defs>
          <symbol id="fa" viewBox="0 0 24 24"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></symbol>
          <symbol id="fi-book-open" viewBox="0 0 24 24"><path d="M12 5v16" /><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" /></symbol>
          <symbol id="fi-calendar" viewBox="0 0 24 24"><path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /></symbol>
          <symbol id="fi-camera" viewBox="0 0 24 24"><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /><circle cx="12" cy="13" r="3" /></symbol>
          <symbol id="fi-combine" viewBox="0 0 24 24"><path d="M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" /><path d="M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" /><path d="m7 15 3 3" /><path d="m7 21 3-3H5a2 2 0 0 1-2-2v-2" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="3" width="7" height="7" rx="1" /></symbol>
          <symbol id="fi-crop" viewBox="0 0 24 24"><path d="M6 2v14a2 2 0 0 0 2 2h14" /><path d="M18 22V8a2 2 0 0 0-2-2H2" /></symbol>
          <symbol id="fi-pen-line" viewBox="0 0 24 24"><path d="M13 21h8" /><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /></symbol>
          <symbol id="fi-eye-off" viewBox="0 0 24 24"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" /></symbol>
          <symbol id="fi-file-check" viewBox="0 0 24 24"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="m9 15 2 2 4-4" /></symbol>
          <symbol id="fi-file-code" viewBox="0 0 24 24"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 12.5 8 15l2 2.5" /><path d="m14 12.5 2 2.5-2 2.5" /></symbol>
          <symbol id="fi-file-image" viewBox="0 0 24 24"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><circle cx="10" cy="12" r="2" /><path d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22" /></symbol>
          <symbol id="fi-file-spreadsheet" viewBox="0 0 24 24"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M8 13h2" /><path d="M14 13h2" /><path d="M8 17h2" /><path d="M14 17h2" /></symbol>
          <symbol id="fi-file-text" viewBox="0 0 24 24"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></symbol>
          <symbol id="fi-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></symbol>
          <symbol id="fi-graduation-cap" viewBox="0 0 24 24"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" /></symbol>
          <symbol id="fi-grid3x3" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /><path d="M3 15h18" /><path d="M9 3v18" /><path d="M15 3v18" /></symbol>
          <symbol id="fi-image" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></symbol>
          <symbol id="fi-layers" viewBox="0 0 24 24"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /></symbol>
          <symbol id="fi-lock" viewBox="0 0 24 24"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></symbol>
          <symbol id="fi-minimize2" viewBox="0 0 24 24"><path d="m14 10 7-7" /><path d="M20 10h-6V4" /><path d="m3 21 7-7" /><path d="M4 14h6v6" /></symbol>
          <symbol id="fi-pen-tool" viewBox="0 0 24 24"><path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z" /><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18" /><path d="m2.3 2.3 7.286 7.286" /><circle cx="11" cy="11" r="2" /></symbol>
          <symbol id="fi-printer" viewBox="0 0 24 24"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" /><rect x="6" y="14" width="12" height="8" rx="1" /></symbol>
          <symbol id="fi-receipt" viewBox="0 0 24 24"><path d="M12 17V7" /><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" /><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" /></symbol>
          <symbol id="fi-scissors" viewBox="0 0 24 24"><circle cx="6" cy="6" r="3" /><path d="M8.12 8.12 12 12" /><path d="M20 4 8.12 15.88" /><circle cx="6" cy="18" r="3" /><path d="M14.8 14.8 20 20" /></symbol>
          <symbol id="fi-shield-check" viewBox="0 0 24 24"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></symbol>
          <symbol id="fi-sliders-vertical" viewBox="0 0 24 24"><path d="M10 8h4" /><path d="M12 21v-9" /><path d="M12 8V3" /><path d="M17 16h4" /><path d="M19 12V3" /><path d="M19 21v-5" /><path d="M3 14h4" /><path d="M5 10V3" /><path d="M5 21v-7" /></symbol>
          <symbol id="fi-smartphone" viewBox="0 0 24 24"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></symbol>
          <symbol id="fi-split" viewBox="0 0 24 24"><path d="M16 3h5v5" /><path d="M8 3H3v5" /><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" /><path d="m15 9 6-6" /></symbol>
          <symbol id="fi-stamp" viewBox="0 0 24 24"><path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13" /><path d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z" /><path d="M5 22h14" /></symbol>
          <symbol id="fi-table" viewBox="0 0 24 24"><path d="M12 3v18" /><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /><path d="M3 15h18" /></symbol>
          <symbol id="fi-lock-open" viewBox="0 0 24 24"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 9.9-1" /></symbol>
          <symbol id="fi-user-check" viewBox="0 0 24 24"><path d="m16 11 2 2 4-4" /><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></symbol>
        </defs>
      </svg>

      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
          {filteredTools.map((tool) => {
            const IconComp = tool.icon;
            const iconSym = ICON_SYMBOL_MAP.get(IconComp);
            const isRecommended = isPicsToPdfQuery(searchQuery) && tool.id === 'pics-to-pdf';
            const themeClass = getToolThemeClass(tool.iconBgClass);
            return (
              <Link
                key={tool.id}
                href={tool.slug}
                prefetch={false}
                className={`fz-card ${themeClass}${isRecommended ? ' fz-card-featured ring-2 ring-emerald-400/25' : ''}`}
              >
                <div>
                  <span>
                    {iconSym ? (
                      <svg aria-hidden="true"><use href={`#fi-${iconSym}`} /></svg>
                    ) : (
                      <IconComp />
                    )}
                  </span>

                  {isRecommended ? (
                    <span className="bg-emerald-50 text-emerald-700 border-emerald-300 shadow-xs">
                      Best Match
                    </span>
                  ) : tool.badge ? (
                    <span>{tool.badge}</span>
                  ) : null}
                </div>

                <div>
                  <h3>
                    <span>{tool.name}</span>
                    <svg aria-hidden="true"><use href="#fa" /></svg>
                  </h3>
                  <p>{tool.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 px-4 bg-[#f5f4f1] rounded-[14px] border border-[#e6e3dd] space-y-3">
          <div className="w-11 h-11 rounded-full bg-white border border-[#e6e3dd] text-[#242322] flex items-center justify-center mx-auto">
            <Search className="w-5 h-5" />
          </div>
          <h3 className="text-base font-medium text-[#242322]">No tools found matching &quot;{searchQuery}&quot;</h3>
          <p className="text-sm text-[#474542] max-w-md mx-auto">
            Try searching for &quot;merge&quot;, &quot;compress 200kb&quot;, &quot;aadhaar&quot;, or reset filters.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveFilter('all');
            }}
            className="fz-btn-primary"
          >
            <X className="w-4 h-4" />
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}

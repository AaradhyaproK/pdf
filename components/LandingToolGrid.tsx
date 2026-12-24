'use client';

import { useState, useMemo, useRef, useSyncExternalStore } from 'react';
import { readBookmarks, subscribeToBookmarks, toggleBookmark } from '@/lib/tool-bookmarks';
import Link from 'next/link';
import { matchTool, rankToolsForSearch } from '@/lib/tool-search';
import { TOOLS_NAV_LIST, type NavToolItem } from '@/lib/tools-nav-list';
import {
  type LucideIcon,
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
  Bookmark,
  ArrowRightLeft,
  LayoutGrid,
  SearchX,
  BriefcaseBusiness,
  CheckCircle2,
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
  Video,
  KeyRound,
} from 'lucide-react';

const TOOL_ICON_BY_ID: Record<string, LucideIcon> = {
  'compress-pdf': Minimize2,
  'compress-pdf-200kb': Minimize2,
  'compress-pdf-100kb': Minimize2,
  'merge-pdf': Combine,
  'pdf-page-size-checker': Table,
  'split-by-paper-size': Split,
  'resize-pdf-pages': Printer,
  'combine-marksheets': GraduationCap,
  'split-pdf': Split,
  'organize-pdf': Grid,
  'edit-pdf': Edit3,
  'pdf-to-excel': FileSpreadsheet,
  'pdf-to-word': FileText,
  'word-to-pdf': FileCode,
  'pdf-to-image': ImageIcon,
  'pdf-ocr': FileCheck,
  'protect-pdf': Lock,
  'remove-pdf-password': Unlock,
  'pdf-to-azw3': BookOpen,
  'pics-to-pdf': Camera,
  'compress-image': Minimize2,
  'compress-image-50kb': Minimize2,
  'compress-image-20kb': Minimize2,
  'passport-photo-maker': UserCheck,
  'remove-background': Scissors,
  'convert-heic': Smartphone,
  'webp-to-jpg': FileImage,
  'png-to-jpg': FileImage,
  'resize-image': Sliders,
  'crop-image': CropIcon,
  'exam-photo-resizer': UserCheck,
  'word-to-pages': BookOpen,
  'pages-to-word': FileText,
  'numbers-to-excel': Table,
  'online-signature-maker': PenTool,
  'html-to-pdf': Globe,
  'metadata-remover': EyeOff,
  'invoice-generator': Receipt,
  'age-calculator': Calendar,
  'youtube-thumbnail-downloader': Video,
  'password-generator': KeyRound,
};

export interface ToolItem extends NavToolItem {
  icon: LucideIcon;
}

const firstTools = [
  'merge-pdf', 'split-pdf', 'compress-pdf', 'pics-to-pdf',
  'pdf-to-word', 'edit-pdf', 'compress-image', 'resize-image',
  'word-to-pages', 'pages-to-word', 'youtube-thumbnail-downloader', 'exam-photo-resizer',
  'word-to-pdf', 'pdf-to-image', 'pdf-to-excel', 'remove-background',
  'pdf-page-size-checker', 'split-by-paper-size', 'resize-pdf-pages', 'organize-pdf',
];

function order(id: string) {
  const index = firstTools.indexOf(id);
  return index === -1 ? firstTools.length : index;
}

const ALL_TOOLS: ToolItem[] = TOOLS_NAV_LIST.map((item) => ({
  ...item,
  icon: TOOL_ICON_BY_ID[item.id] || FileText,
})).sort((a, b) => order(a.id) - order(b.id));

function subscribeToQuery(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
}

// OpenSearch links can prefill the search while static HTML lists every tool.
export function LandingToolGrid() {
  const initialQuery = useSyncExternalStore(subscribeToQuery,
    () => new URLSearchParams(window.location.search).get('q')?.slice(0, 160) ?? '', () => '');
  return <ToolDirectory key={initialQuery} initialQuery={initialQuery} />;
}

const filters = [
  { id: 'all', label: 'All tools', icon: LayoutGrid },
  { id: 'pdf', label: 'PDF', icon: FileText },
  { id: 'image', label: 'Image', icon: ImageIcon },
  { id: 'utility', label: 'Office & more', icon: BriefcaseBusiness },
  { id: 'convert', label: 'Convert', icon: ArrowRightLeft },
  { id: 'compress', label: 'Compress', icon: Minimize2 },
  { id: 'organize', label: 'Organize', icon: Layers },
  { id: 'edit-security', label: 'Edit & sign', icon: Edit3 },
] as const;

type Filter = typeof filters[number]['id'] | 'saved';

function inGroup(tool: ToolItem, group: Filter, saved: Set<string>) {
  switch (group) {
    case 'all': return true;
    case 'saved': return saved.has(tool.id);
    case 'pdf': return tool.category === 'pdf' || tool.tags.includes('convert-to');
    case 'image': return tool.tags.includes('image');
    case 'utility': return tool.category === 'utility' || ['pdf-to-excel', 'pdf-to-word', 'word-to-pdf'].includes(tool.id);
    case 'convert': return tool.tags.includes('convert-to') || tool.tags.includes('convert-from') ||
      ['convert-heic', 'webp-to-jpg', 'png-to-jpg'].includes(tool.id);
    case 'edit-security': return tool.tags.includes(group) ||
      ['online-signature-maker', 'crop-image', 'resize-image', 'remove-background'].includes(tool.id);
    default: return tool.tags.includes(group);
  }
}

function ToolDirectory({ initialQuery }: { initialQuery: string }) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeFilter, setFilter] = useState<Filter>('all');
  const search = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const bookmarks = useSyncExternalStore(subscribeToBookmarks, readBookmarks, () => '');
  const saved = useMemo(() => {
    const ids = new Set(bookmarks.split(','));
    return new Set(ALL_TOOLS.filter(t => ids.has(t.id)).map(t => t.id));
  }, [bookmarks]);
  const query = searchQuery.toLowerCase().trim();
  const tools = useMemo(() => {
    const group = ALL_TOOLS.filter(tool => inGroup(tool, activeFilter, saved));
    return query ? rankToolsForSearch(group.filter(tool => matchTool(tool, query)), query) : group;
  }, [query, activeFilter, saved]);
  const emptySaved = activeFilter === 'saved' && !saved.size;

  function clearSearch() {
    setSearchQuery('');
    search.current?.focus();
  }

  return (
    <>
      <section className="fz-hero" aria-labelledby="home-title">
        <div className="fz-wrap fz-hero-inner">
          <h1 id="home-title">Free PDF, image <span>&amp; Office tools.</span></h1>
          <div className="fz-folder" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 380" fill="none" style={{ width: '100%', height: '100%' }}>
              <defs>
                <linearGradient id="fzh-back" x1="0" y1="0" x2=".5" y2="1">
                  <stop stopColor="#61b5ff"/><stop offset=".32" stopColor="#3283ff"/><stop offset=".87" stopColor="#1543d7"/>
                </linearGradient>
                <linearGradient id="fzh-front" x1=".3" y1="0" x2=".7" y2="1">
                  <stop stopColor="#62b5ff"/><stop offset=".39" stopColor="#398aff"/><stop offset=".82" stopColor="#2563f6"/><stop offset="1" stopColor="#1855e7"/>
                </linearGradient>
                <linearGradient id="fzh-shine" x1=".2" y1="0" x2=".75" y2="1">
                  <stop stopColor="#d3eeff"/><stop offset=".4" stopColor="#78baff"/><stop offset="1" stopColor="#276bff" stopOpacity=".15"/>
                </linearGradient>
                <linearGradient id="fzh-paper" x1=".4" y1=".05" x2=".6" y2="1">
                  <stop stopColor="white"/><stop offset=".5" stopColor="#f7fbff"/><stop offset="1" stopColor="#a8c4fb"/>
                </linearGradient>
                <linearGradient id="fzh-sky" x2=".45" y2="1">
                  <stop stopColor="#77c2ff"/><stop offset="1" stopColor="#d0f1ff"/>
                </linearGradient>
                <linearGradient id="fzh-ridge" x2=".1" y2=".9">
                  <stop stopColor="#3785ff"/><stop offset="1" stopColor="#163bb6"/>
                </linearGradient>
                <linearGradient id="fzh-badge" x2=".25" y2="1">
                  <stop stopColor="#ff7a63"/><stop offset="1" stopColor="#ef3945"/>
                </linearGradient>
                <linearGradient id="fzh-fold" x2="1" y2="1">
                  <stop stopColor="#fff"/><stop offset="1" stopColor="#c5d6ef"/>
                </linearGradient>
                <filter id="fzh-lift" x="-40%" y="-40%" width="185%" height="195%" colorInterpolationFilters="sRGB">
                  <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#123b94" floodOpacity=".2"/>
                  <feDropShadow dx="0" dy="1" stdDeviation="1.6" floodColor="#1b468b" floodOpacity=".15"/>
                </filter>
                <filter id="fzh-haze" x="-50%" y="-250%" width="200%" height="600%"><feGaussianBlur stdDeviation="12"/></filter>
                <path id="fzh-sheet" d="M16 0h98l39 39v144q0 15-15 15H16q-16 0-16-15V16Q0 0 16 0Z" fill="url(#fzh-paper)" stroke="#fff" strokeWidth="2"/>
                <path id="fzh-corner" d="M114 0v26q0 13 13 13h26Z" fill="url(#fzh-fold)"/>
                <path id="fzh-star" d="M0-17C2-5 5-2 17 0 5 2 2 5 0 17-2 5-5 2-17 0-5-2-2-5 0-17Z"/>
                <path id="fzh-cover" d="M137 212q2-17 22-20l284-31q22-2 18 19l-26 107q-5 19-25 22l-274 36q-17 2-22-8 9-1 11-14Z"/>
              </defs>
              <ellipse cx="284" cy="325" rx="174" ry="19" transform="rotate(-5 284 325)" fill="#295cd9" opacity=".28" filter="url(#fzh-haze)"/>
              <path d="M88 273C12 252 5 192 59 152S196 87 293 85c120-2 201 26 223 63 24 43-20 98-85 115" stroke="#99bffb" strokeDasharray="5 8" strokeLinecap="round" strokeWidth="2"/>
              <circle cx="51" cy="159" r="5" fill="#8cbaff"/>
              <circle cx="506" cy="218" r="5" fill="#54b4ff"/>
              <use href="#fzh-star" transform="translate(136 49) scale(.8)" fill="#478bff"/>
              <use href="#fzh-star" transform="translate(464 74) scale(1.1)" fill="#ffbc3c"/>
              <use href="#fzh-star" transform="translate(478 58) scale(.4)" fill="#ffd265"/>
              <use href="#fzh-star" transform="translate(67 299) scale(.66)" fill="#ffbe39"/>
              <use href="#fzh-star" transform="translate(480 296) scale(.75)" fill="#478bff"/>
              <g filter="url(#fzh-lift)">
                <path d="M105 327 80 136q-3-22 18-25l82-10q14-1 23 9l19 18 161-18q18-2 21 16l23 162q1 17-17 21l-274 36q-27 3-31-18Z" fill="url(#fzh-back)" stroke="#4189ff" strokeWidth="2"/>
                <path d="M82 137q-2-21 17-23l81-10q13-1 22 9l18 18" stroke="#c3e6ff" strokeWidth="2" strokeLinecap="round"/>
              </g>
              <g transform="translate(101 114) rotate(-16) scale(.89)" filter="url(#fzh-lift)">
                <rect width="153" height="195" rx="14" fill="url(#fzh-paper)" stroke="#fff" strokeWidth="2"/>
                <rect x="12" y="12" width="129" height="111" rx="8" fill="url(#fzh-sky)"/>
                <circle cx="43" cy="42" r="15" fill="#ffca46"/>
                <path d="m12 98 35-26q5-4 9 0l19 10 35-35q4-4 8 0l23 23v46q0 7-7 7H20q-8 0-8-7Z" fill="#54b4cb"/>
                <path d="m12 87 18-14q5-4 10 0l25 21 30-24q6-4 11 0l35 25v21q0 7-7 7H20q-8 0-8-7Z" fill="url(#fzh-ridge)"/>
              </g>
              <g transform="translate(199 37) rotate(-6)" filter="url(#fzh-lift)">
                <use href="#fzh-sheet"/>
                <use href="#fzh-corner" filter="url(#fzh-lift)"/>
                <rect x="18" y="26" width="78" height="42" rx="9" fill="url(#fzh-badge)"/>
                <g transform="translate(32 38)" stroke="white" strokeWidth="4.1" strokeLinejoin="round" strokeLinecap="round">
                  <path d="M0 19V0h6a5.5 5.5 0 0 1 0 11H0m19 8V0h4q9 0 9 9.5T23 19Zm21 0V0h11M40 9h9"/>
                </g>
                <path d="M22 91h108m-108 19h94m-94 19h61" stroke="#c4d3ed" strokeWidth="7" strokeLinecap="round"/>
              </g>
              <g transform="translate(323 65) rotate(13) scale(.87)" filter="url(#fzh-lift)">
                <use href="#fzh-sheet"/>
                <use href="#fzh-corner" filter="url(#fzh-lift)"/>
                <rect x="17" y="22" width="75" height="39" rx="8" fill="#11b587"/>
                <g transform="translate(30 33)" stroke="white" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
                  <path d="M0 0l12 17M0 17 12 0m8 0v17h10m17-15q-3-3-8-1-7 5 3 8 10 2 5 7-6 3-11-1"/>
                </g>
                <rect x="18" y="79" width="117" height="74" rx="6" fill="#d7f5ed" stroke="#87dac8" strokeWidth="2"/>
                <path d="M18 96h117m-117 19h117m-117 19h117M57 79v74M96 79v74" stroke="#80d4c3" strokeWidth="2"/>
                <path d="M19 96V85q0-5 5-5h105q5 0 5 5v11Z" fill="#40c6a4"/>
              </g>
              <g filter="url(#fzh-lift)">
                <use href="#fzh-cover" fill="url(#fzh-front)"/>
                <use href="#fzh-cover" fill="none" stroke="url(#fzh-shine)" strokeWidth="2.5"/>
                <path d="m141 216q1-17 20-19l279-31" stroke="#fff" strokeOpacity=".32" strokeLinecap="round" strokeWidth="2"/>
              </g>
              <g transform="translate(290 253) rotate(-7) skewX(-14)" fill="#fff" opacity=".84">
                <path id="fzh-blade" d="M-30-11C-36-26-12-37 5-30c12 5 13 18 3 27C5-16-6-20-19-11q-9 6-11 0Z"/>
                <use href="#fzh-blade" transform="rotate(90)"/>
                <use href="#fzh-blade" transform="rotate(180)"/>
                <use href="#fzh-blade" transform="rotate(270)"/>
              </g>
            </svg>
          </div>
          <p>Convert, compress and edit files right in your browser.</p>
          <form
            action="/#tools"
            role="search"
            className="fz-search"
            id="tools"
            onSubmit={event => {
              event.preventDefault();
              results.current?.querySelector('a')?.focus();
            }}
          >
            <Search size={22} aria-hidden="true" />
            <input
              id="tool-search"
              ref={search}
              type="text"
              name="q"
              enterKeyHint="search"
              aria-label="Search tools directory"
              aria-controls="directory-results"
              placeholder={'Search ' + ALL_TOOLS.length + ' tools, e.g. “Merge PDF”'}
              maxLength={160}
              value={searchQuery}
              onChange={event => {
                setSearchQuery(event.target.value);
                if (!query && activeFilter !== 'all') setFilter('all');
              }}
              onKeyDown={e => { if (e.key === 'Escape') clearSearch(); }}
            />
            {searchQuery ? (
              <button type="button" onClick={clearSearch} aria-label="Clear search"><X size={20} /></button>
            ) : <kbd aria-hidden="true">/</kbd>}
          </form>
          <div className="fz-benefits">
            <span><CheckCircle2 />No sign-up</span>
            <span><CheckCircle2 />No watermarks</span>
            <Link href="/data-processing" prefetch={false}><ShieldCheck />File privacy</Link>
          </div>
        </div>
      </section>
      <section className="fz-wrap fz-directory" aria-labelledby="tool-heading">
        <h2 className="sr-only" id="tool-heading">Browse FileZenith tools</h2>
        <div className="fz-filter-bar" role="group" aria-label="Filter tools">
          <div className="fz-filter-scroll no-scrollbar">
            {filters.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" aria-pressed={activeFilter === id}
                onClick={() => setFilter(id)}>
                <Icon size={17} aria-hidden="true" />{label}
              </button>
            ))}
          </div>
          <button type="button" aria-pressed={activeFilter === 'saved'} onClick={() => setFilter('saved')}>
            <Bookmark size={17} aria-hidden="true" />Saved{saved.size > 0 && <span>{saved.size}</span>}
          </button>
        </div>
        <p role="status" className={query ? 'fz-matches' : 'sr-only'}>
          {tools.length} {tools.length === 1 ? 'tool' : 'tools'}{query && <> for “{searchQuery.trim()}”</>}
        </p>
        <div ref={results} id="directory-results" className="fz-grid">
          {tools.map(({ id, slug, icon: Icon, name, desc, iconBgClass }) => {
            const starred = saved.has(id);
            return (
              <article key={id} className="fz-tool">
                <Link prefetch={false} href={slug}>
                  <span className={'fz-symbol ' + iconBgClass}><Icon size={24} strokeWidth={2} aria-hidden="true" /></span>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </Link>
                <button type="button" aria-label={'Save ' + name} aria-pressed={starred}
                  title={starred ? 'Remove from saved tools' : 'Save tool'}
                  onClick={() => toggleBookmark(id, saved)}>
                  <Bookmark size={18} fill={starred ? 'currentColor' : 'none'} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
        {!tools.length && (
          <div className="fz-no-tools">
            {emptySaved ? <Bookmark /> : <SearchX />}
            <h3>{emptySaved ? 'No saved tools yet' : 'No matching tools'}</h3>
            <p>{emptySaved ? 'Use the bookmark on a tool to save it in this browser.' : 'Try another search or browse the full directory.'}</p>
            <button type="button" className="fz-btn-primary" onClick={() => { setFilter('all'); clearSearch(); }}>Show all tools</button>
          </div>
        )}
      </section>
    </>
  );
}

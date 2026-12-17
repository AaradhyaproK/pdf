'use client';

import { useState, useMemo, useRef, useSyncExternalStore } from 'react';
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
  'word-to-pages': BookOpen,
  'pages-to-word': FileText,
  'numbers-to-excel': Table,
  'online-signature-maker': PenTool,
  'html-to-pdf': Globe,
  'metadata-remover': EyeOff,
  'invoice-generator': Receipt,
  'age-calculator': Calendar,
};

export interface ToolItem extends NavToolItem {
  icon: LucideIcon;
}

const firstTools = [
  'merge-pdf', 'split-pdf', 'compress-pdf', 'pics-to-pdf',
  'pdf-to-word', 'edit-pdf', 'compress-image', 'resize-image',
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

// Store only tool IDs. A blocked storage API still allows saving during this visit.
const savedKey = 'filezenith.savedTools.v1';
let sessionBookmarks: string | undefined;

function readBookmarks() {
  try { return sessionBookmarks ?? localStorage.getItem(savedKey) ?? ''; }
  catch { return sessionBookmarks ?? ''; }
}

function subscribeToBookmarks(refresh: () => void) {
  window.addEventListener('storage', refresh);
  window.addEventListener('fz-bookmarks', refresh);
  return () => {
    window.removeEventListener('storage', refresh);
    window.removeEventListener('fz-bookmarks', refresh);
  };
}

function toggleBookmark(id: string, saved: Set<string>) {
  const next = new Set(saved);
  if (!next.delete(id)) next.add(id);
  const ids = [...next].join(',');
  try {
    localStorage.setItem(savedKey, ids);
    sessionBookmarks = undefined;
  } catch { sessionBookmarks = ids; }
  window.dispatchEvent(new window.Event('fz-bookmarks'));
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
          <div className="fz-folder" aria-hidden="true" />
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

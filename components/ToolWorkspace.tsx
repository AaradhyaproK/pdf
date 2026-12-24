'use client';

import { type ReactNode, useSyncExternalStore } from 'react';
import '../app/studio.css';
import Link from 'next/link';
import { Bookmark, ChevronRight, CircleHelp, Link2, ShieldCheck, UserRoundCheck } from 'lucide-react';
import { toast } from 'sonner';
import { TOOLS_NAV_LIST } from '@/lib/tools-nav-list';
import { getToolProcessingProfile } from '@/lib/tool-processing-modes';
import { readBookmarks, subscribeToBookmarks, toggleBookmark } from '@/lib/tool-bookmarks';

interface WorkspaceProps {
  slug: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  noCardWrapper?: boolean;
}

export function ToolWorkspace({ slug, title, subtitle, children, noCardWrapper }: WorkspaceProps) {
  const tool = TOOLS_NAV_LIST.find(item => item.slug === slug);
  const bookmarks = useSyncExternalStore(subscribeToBookmarks, readBookmarks, () => '');
  const saved = new Set(bookmarks.split(',').filter(Boolean));
  const starred = tool && saved.has(tool.id);
  const hub = tool?.category === 'image' || slug.startsWith('/image/') ? 'image' : slug.startsWith('/pdf/') || slug === '/tools/html-to-pdf' ? 'pdf' : 'utility';
  const profile = getToolProcessingProfile(slug);
  const portal = slug.includes('/compress-to-') || slug === '/tools/exam-photo-resizer' || slug === '/image/passport-maker' || slug === '/pdf/combine-marksheets';
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.origin + slug);
      toast.success('Tool link copied');
    } catch {
      toast.error('Could not copy the link. Copy the address from your browser.');
    }
  }

  return (
    <div className="fz-studio" data-tool={slug}>
      <div className="fz-studio-bar">
        <nav aria-label="Breadcrumb">
          <Link href="/" prefetch={false}>Home</Link>
          <ChevronRight size={14} />
          <Link href={'/' + hub + '-tools'} prefetch={false}>
            {{ pdf: 'PDF tools', image: 'Image tools', utility: 'Utility tools' }[hub]}
          </Link>
          <ChevronRight size={14} />
          <span aria-current="page">{tool?.name ?? title}</span>
        </nav>
        <div className="fz-shortcuts">
          <a href="#faq" title="Frequently asked questions" aria-label="Frequently asked questions">
            <CircleHelp size={17} /><span>FAQ</span>
          </a>
          <button type="button" onClick={copyLink} title="Copy tool link" aria-label="Copy tool link">
            <Link2 size={17} /><span>Copy link</span>
          </button>
          {tool && <button type="button" aria-pressed={!!starred} title="Save tool" aria-label="Save tool"
            onClick={() => {
              toggleBookmark(tool.id, saved);
              toast.success(starred ? 'Removed from saved tools' : 'Saved to your FileZenith homepage');
            }}>
            <Bookmark size={17} fill={starred ? 'currentColor' : 'none'} /><span>{starred ? 'Saved' : 'Save'}</span>
          </button>}
        </div>
      </div>
      <header className="fz-studio-heading">
        <h1 className="fz-display">{title || tool?.name}</h1>
        {subtitle && <p>{subtitle}</p>}
      </header>
      <div className={'fz-workspace' + (noCardWrapper ? ' fz-workspace-bare' : '')}>
        {children}
      </div>
      <div className="fz-studio-info">
        <Link href="/data-processing" prefetch={false} title={profile.shortNotice}>
          <ShieldCheck size={16} />
          {profile.mode === 'server-assisted' ? 'Local files · URL fetch uses our server'
            : profile.mode === 'local-with-cdn-assets' ? 'Files stay local · Model downloads on demand'
            : 'Processed on your device'}
        </Link>
        <span><UserRoundCheck size={16} />No sign-up</span>
      </div>
      {portal && <p className="fz-file-note">Check the file size and dimensions required by your application portal before submitting.</p>}
    </div>
  );
}

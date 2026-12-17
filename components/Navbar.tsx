'use client';

import { useCallback, useState, useRef, useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeft, ChevronDown, Download, Menu, Search, ShieldCheck, X } from 'lucide-react';
import { Brand } from './Brand';

const menus = [
  { id: 'pdf', label: 'PDF tools', href: '/pdf-tools' },
  { id: 'image', label: 'Image tools', href: '/image-tools' },
  { id: 'utility', label: 'Office & more', href: '/utility-tools' },
] as const;
type MenuId = typeof menus[number]['id'];

function focusDirectory() {
  const input = document.getElementById('tool-search');
  if (!input) return false;
  input.focus({ preventScroll: true });
  input.scrollIntoView({ block: 'center' });
  return true;
}

const NavbarDropdownPanel = dynamic(
  () => import('./NavbarPanels').then((mod) => mod.NavbarDropdownPanel),
  { ssr: false }
);
const NavbarMobileMenuPanel = dynamic(
  () => import('./NavbarPanels').then((mod) => mod.NavbarMobileMenuPanel),
  { ssr: false }
);
const NavbarSearchPanel = dynamic(
  () => import('./NavbarPanels').then((mod) => mod.NavbarSearchPanel),
  { ssr: false }
);

const mobileQuery = '(max-width: 767px)';
function watchViewport(update: () => void) {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener('change', update);
  return () => query.removeEventListener('change', update);
}

export function Navbar() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}

function Navigation({ pathname }: { pathname: string }) {
  const isMobile = useSyncExternalStore(watchViewport, () => window.matchMedia(mobileQuery).matches, () => false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [compressReadyInfo, setCompressReadyInfo] = useState<{ url: string; name: string } | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<MenuId | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navContainerRef = useRef<HTMLElement>(null);
  const desktopSearchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const selectingRef = useRef(false);
  const router = useRouter();

  const closeDropdown = useCallback(() => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveDropdown(null);
  }, []);

  const closeAllNavbars = useCallback(() => {
    closeDropdown();
    setSearchOpen(false);
    setIsMobileMenuOpen(false);
  }, [closeDropdown]);

  const handleMouseEnter = (menu: MenuId) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  useEffect(() => () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
  }, []);

  useEffect(() => {
    const handleReady = (event: Event) => {
      const e = event as CustomEvent<{ downloadUrl?: string; filename?: string }>;
      if (e.detail?.downloadUrl) {
        setCompressReadyInfo({ url: e.detail.downloadUrl, name: e.detail.filename || 'document.pdf' });
      }
    };
    const handleReset = () => setCompressReadyInfo(null);

    window.addEventListener('compress-pdf-ready', handleReady);
    window.addEventListener('compress-pdf-reset', handleReset);
    return () => {
      window.removeEventListener('compress-pdf-ready', handleReady);
      window.removeEventListener('compress-pdf-reset', handleReset);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        closeDropdown();
      }
    };
    if (activeDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeDropdown, closeDropdown]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const shortcut = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
      const slash = e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey &&
        !(e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.matches('input, textarea, select')));
      if ((shortcut || slash) && focusDirectory()) {
        e.preventDefault();
        closeAllNavbars();
      } else if (shortcut) {
        e.preventDefault();
        setSearchOpen(true);
        setIsMobileMenuOpen(false);
        desktopSearchInputRef.current?.focus();
      } else if (e.key === 'Escape') {
        closeAllNavbars();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeAllNavbars]);

  useEffect(() => {
    if ((searchOpen || isMobileMenuOpen) && isMobile) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [searchOpen, isMobileMenuOpen, isMobile]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    if (searchOpen && !isMobile) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [searchOpen, isMobile]);

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  const handleSelectTool = (slug: string) => {
    if (selectingRef.current) return;
    selectingRef.current = true;
    if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    closeAllNavbars();
    if (typeof window !== 'undefined') {
      document.body.style.overflow = '';
    }
    router.push(slug);
    setTimeout(() => {
      selectingRef.current = false;
    }, 400);
  };

  const searchProps = {
    searchQuery,
    setSearchQuery,
    onClose: () => setSearchOpen(false),
    onSelectTool: handleSelectTool,
  };

  return (
    <header ref={navContainerRef} className="fz-header">
      <div className="fz-wrap fz-header-inner">
        {pathname !== '/' && (
          <button type="button" className="fz-mobile-action" onClick={handleBack} aria-label="Go back"><ArrowLeft size={19} /></button>
        )}
        <Brand />
        <nav className="fz-main-nav" aria-label="Primary">
          {menus.map(({ id, href, label }) => (
            <div key={id} onPointerEnter={event => { if (event.pointerType === 'mouse') handleMouseEnter(id); }}
              onPointerLeave={event => { if (event.pointerType === 'mouse') handleMouseLeave(); }}
              onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) closeDropdown(); }}>
              <Link prefetch={false} href={href} onClick={closeAllNavbars}
                aria-current={pathname === href ? 'page' : undefined}>
                {label}
              </Link>
              <button type="button" aria-expanded={activeDropdown === id}
                aria-label={'Toggle ' + label + ' menu'}
                onClick={event => {
                  if (event.detail > 0 && window.matchMedia('(hover: hover)').matches) handleMouseEnter(id);
                  else setActiveDropdown(old => old === id ? null : id);
                }}>
                <ChevronDown size={15} />
              </button>
              {activeDropdown === id && <NavbarDropdownPanel activeDropdown={id} closeAllNavbars={closeAllNavbars} />}
            </div>
          ))}
          <Link prefetch={false} href="/blog" aria-current={pathname === '/blog' ? 'page' : undefined}>Guides</Link>
        </nav>

        {pathname === '/' ? (
          <Link href="/privacy" prefetch={false} className="fz-nav-privacy"><ShieldCheck size={18} /> Privacy</Link>
        ) : (
          <div className="fz-nav-search" ref={searchContainerRef}>
            <Search size={17} aria-hidden="true" />
            <input ref={desktopSearchInputRef} type="text" aria-label="Search FileZenith tools"
              placeholder="Search tools" value={searchQuery} onFocus={() => setSearchOpen(true)}
              onClick={() => setSearchOpen(true)}
              onChange={event => { setSearchQuery(event.target.value); setSearchOpen(true); }} />
            {searchQuery && <button type="button" onClick={() => { setSearchQuery(''); desktopSearchInputRef.current?.focus(); }} aria-label="Clear search"><X size={16} /></button>}
            {searchOpen && !isMobile && <NavbarSearchPanel mode="desktop" {...searchProps} />}
          </div>
        )}
        {pathname === '/pdf/compress' && compressReadyInfo && (
          <a href={compressReadyInfo.url} download={'compressed-' + compressReadyInfo.name}
            className="fz-mobile-action" aria-label="Download compressed PDF">
            <Download size={20} />
          </a>
        )}
        <button type="button" className="fz-mobile-action" aria-label="Search tools"
          onClick={() => { setIsMobileMenuOpen(false); if (!focusDirectory()) setSearchOpen(true); }}>
          <Search size={20} />
        </button>
        <button type="button" className="fz-mobile-action" aria-expanded={isMobileMenuOpen} aria-label="Toggle menu"
          onClick={() => { setIsMobileMenuOpen(open => !open); setSearchOpen(false); }}>
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {searchOpen && isMobile && <NavbarSearchPanel mode="mobile" {...searchProps} />}
      {isMobileMenuOpen && !searchOpen && (
        <NavbarMobileMenuPanel closeAllNavbars={closeAllNavbars} onClose={() => setIsMobileMenuOpen(false)} />
      )}
    </header>
  );
}

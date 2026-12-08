'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { usePathname, useRouter } from 'next/navigation';
import {
  FileText,
  Image as ImageIcon,
  Wrench,
  ChevronDown,
  Search,
  X,
  ArrowLeft,
  Download,
  Landmark,
  ShieldCheck,
  Menu,
  BookOpen,
} from 'lucide-react';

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

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [compressReadyInfo, setCompressReadyInfo] = useState<{ url: string; name: string } | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<'pdf' | 'image' | 'utility' | 'social' | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navContainerRef = useRef<HTMLElement>(null);
  const desktopSearchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const selectingRef = useRef(false);
  const pathname = usePathname();
  const router = useRouter();

  const closeDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveDropdown(null);
  };

  const closeAllNavbars = () => {
    closeDropdown();
    setSearchOpen(false);
    setIsMobileMenuOpen(false);
  };

  const handleMouseEnter = (menu: 'pdf' | 'image' | 'utility' | 'social') => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname?.startsWith(path);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleReady = (e: any) => {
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
    closeAllNavbars();
    setSearchQuery('');
    setCompressReadyInfo(null);
  }, [pathname]);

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
  }, [activeDropdown]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => {
          const next = !prev;
          if (next) {
            setTimeout(() => {
              if (window.innerWidth >= 768) {
                desktopSearchInputRef.current?.focus();
              }
            }, 50);
          }
          return next;
        });
      } else if (e.key === 'Escape') {
        closeAllNavbars();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if ((searchOpen || isMobileMenuOpen) && window.innerWidth < 768) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [searchOpen, isMobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    if (searchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [searchOpen]);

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

  return (
    <header
      ref={navContainerRef}
      className={`sticky top-0 inset-x-0 z-50 w-full transition-all duration-300 pt-[env(safe-area-inset-top,0px)] ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-xs'
          : 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-2xs'
      }`}
    >
      {searchOpen && (
        <NavbarSearchPanel
          mode="mobile"
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onClose={() => {
            setSearchOpen(false);
            if (typeof window !== 'undefined') document.body.style.overflow = '';
          }}
          onSelectTool={handleSelectTool}
        />
      )}

      {!searchOpen && (
        <div className="md:hidden w-full px-3 py-2 flex items-center justify-between gap-2 min-h-[52px]">
          {pathname !== '/' ? (
            <div className="flex items-center gap-2 min-w-0">
              <button
                onClick={handleBack}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100/90 hover:bg-slate-200/90 border border-slate-200/90 shadow-xs hover:shadow transition-all cursor-pointer shrink-0 flex items-center justify-center text-slate-900 active:scale-90"
                aria-label="Go Back"
                title="Go Back to Previous Page"
              >
                <ArrowLeft className="w-5 h-5 text-slate-900 stroke-[2.5]" />
              </button>
              <Link prefetch={false} href="/" className="flex items-center gap-1.5 min-w-0 shrink active:scale-95 transition-transform">
                <img src="/filezenith-logo.png" alt="FileZenith Logo" width={24} height={24} fetchPriority="low" decoding="async" className="w-6 h-6 object-contain shrink-0" />
                <span className="font-black text-xs sm:text-sm text-slate-900 truncate tracking-tight">FileZenith</span>
              </Link>
            </div>
          ) : (
            <Link prefetch={false} href="/" className="flex items-center gap-2 group shrink-0 active:scale-95 transition-transform duration-200">
              <img
                src="/filezenith-logo.png"
                alt="FileZenith Logo"
                width={28}
                height={28}
                fetchPriority="low"
                decoding="async"
                className={`object-contain transition-all duration-300 ${scrolled ? 'w-6 h-6' : 'w-7 h-7'}`}
              />
              <span className={`font-black tracking-tight text-slate-900 leading-none transition-all duration-300 ${scrolled ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'}`}>
                FileZenith
              </span>
            </Link>
          )}

          <div className="flex items-center gap-1.5 shrink-0">
            {pathname === '/pdf/compress' && compressReadyInfo && (
              <a
                href={compressReadyInfo.url}
                download={`compressed-${compressReadyInfo.name}`}
                className="px-2.5 py-1.5 flex items-center gap-1 text-white bg-emerald-600 hover:bg-emerald-700 rounded-full font-black active:scale-95 transition-all cursor-pointer shrink-0 shadow-md animate-in zoom-in-95 duration-200"
                title="Download Compressed PDF"
              >
                <Download className="w-3.5 h-3.5 text-white stroke-[2.5]" />
                <span className="text-[11px] font-black tracking-tight">PDF</span>
              </a>
            )}

            <button
              onClick={() => {
                setSearchOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="px-3 py-1.5 flex items-center gap-1.5 text-slate-800 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200/90 rounded-full active:scale-95 transition-all cursor-pointer shrink-0 shadow-xs"
              aria-label="Search tools"
              title="Search Tools"
            >
              <Search className="w-4 h-4 text-slate-800 stroke-[2.2]" />
              <span className="text-xs font-extrabold tracking-tight text-slate-800">Search</span>
            </button>

              <button
                onClick={() => {
                  setIsMobileMenuOpen((prev) => !prev);
                  setSearchOpen(false);
                }}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer border shrink-0 ${
                  isMobileMenuOpen
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200/90'
                }`}
                aria-expanded={isMobileMenuOpen}
                aria-label="Toggle menu"
                title="Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="w-4 h-4 stroke-[2.5]" aria-hidden="true" /> : <Menu className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />}
              </button>
          </div>
        </div>
      )}

      {isMobileMenuOpen && !searchOpen && (
        <NavbarMobileMenuPanel
          closeAllNavbars={closeAllNavbars}
          onClose={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div className="hidden md:flex max-w-7xl mx-auto px-4 lg:px-8 h-16 items-center justify-between gap-2 lg:gap-4">
        <Link prefetch={false} href="/" className="flex items-center gap-2.5 group shrink-0 active:scale-95 transition-transform duration-200">
          <img
            src="/filezenith-logo.png"
            alt="FileZenith Logo"
            width={36}
            height={36}
            fetchPriority="low"
            decoding="async"
            className="w-9 h-9 object-contain group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col">
            <span className="font-black text-xl tracking-tight text-slate-900 leading-none">FileZenith</span>
            <span className="text-[10px] text-slate-600 font-medium tracking-wide">Private Browser Tools</span>
          </div>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-0.5 lg:gap-1 text-xs font-bold text-slate-700">
          {/* PDF Tools */}
          <div className="relative py-4 flex items-center" onMouseEnter={() => handleMouseEnter('pdf')} onMouseLeave={handleMouseLeave}>
            <Link
              prefetch={false}
              href="/pdf-tools"
              onClick={closeAllNavbars}
              className={`fz-nav-item ${isActive('/pdf') ? 'fz-nav-active' : ''}`}
            >
              <FileText className="w-3.5 h-3.5 text-slate-700 shrink-0" aria-hidden="true" />
              <span>PDF Tools</span>
            </Link>
            <button
              type="button"
              onClick={() => setActiveDropdown((p) => (p === 'pdf' ? null : 'pdf'))}
              aria-expanded={activeDropdown === 'pdf'}
              aria-haspopup="menu"
              aria-label="Toggle PDF Tools menu"
              className="p-1 text-slate-600 hover:text-slate-900 rounded cursor-pointer"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'pdf' ? 'rotate-180 text-slate-900' : ''}`} aria-hidden="true" />
            </button>
            {activeDropdown === 'pdf' && <NavbarDropdownPanel activeDropdown="pdf" closeAllNavbars={closeAllNavbars} />}
          </div>

          {/* Image Tools */}
          <div className="relative py-4 flex items-center" onMouseEnter={() => handleMouseEnter('image')} onMouseLeave={handleMouseLeave}>
            <Link
              prefetch={false}
              href="/image-tools"
              onClick={closeAllNavbars}
              className={`fz-nav-item ${isActive('/image') ? 'fz-nav-active' : ''}`}
            >
              <ImageIcon className="w-3.5 h-3.5 text-slate-700 shrink-0" aria-hidden="true" />
              <span>Image Tools</span>
            </Link>
            <button
              type="button"
              onClick={() => setActiveDropdown((p) => (p === 'image' ? null : 'image'))}
              aria-expanded={activeDropdown === 'image'}
              aria-haspopup="menu"
              aria-label="Toggle Image Tools menu"
              className="p-1 text-slate-600 hover:text-slate-900 rounded cursor-pointer"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'image' ? 'rotate-180 text-slate-900' : ''}`} aria-hidden="true" />
            </button>
            {activeDropdown === 'image' && <NavbarDropdownPanel activeDropdown="image" closeAllNavbars={closeAllNavbars} />}
          </div>

          {/* Government Tools */}
          <div className="relative py-4">
            <Link
              prefetch={false}
              href="/govt-job-tools"
              onClick={closeAllNavbars}
              className={`fz-nav-item ${isActive('/govt-job-tools') || isActive('/tools') || isActive('/csc-cyber-cafe-tools') ? 'fz-nav-active' : ''}`}
            >
              <Landmark className="w-3.5 h-3.5 text-slate-700 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">Government Tools</span>
              <span className="xl:hidden">Govt Tools</span>
            </Link>
          </div>

          {/* Utility Tools */}
          <div className="relative py-4 flex items-center" onMouseEnter={() => handleMouseEnter('utility')} onMouseLeave={handleMouseLeave}>
            <Link
              prefetch={false}
              href="/utility-tools"
              onClick={closeAllNavbars}
              className={`fz-nav-item ${isActive('/utility') || isActive('/social') ? 'fz-nav-active' : ''}`}
            >
              <Wrench className="w-3.5 h-3.5 text-slate-700 shrink-0" aria-hidden="true" />
              <span>Utility Tools</span>
            </Link>
            <button
              type="button"
              onClick={() => setActiveDropdown((p) => (p === 'utility' ? null : 'utility'))}
              aria-expanded={activeDropdown === 'utility'}
              aria-haspopup="menu"
              aria-label="Toggle Utility Tools menu"
              className="p-1 text-slate-600 hover:text-slate-900 rounded cursor-pointer"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'utility' ? 'rotate-180 text-slate-900' : ''}`} aria-hidden="true" />
            </button>
            {activeDropdown === 'utility' && <NavbarDropdownPanel activeDropdown="utility" closeAllNavbars={closeAllNavbars} />}
          </div>

          {/* Guides & Blog Direct Link */}
          <div className="relative py-4">
            <Link
              prefetch={false}
              href="/blog"
              onClick={closeAllNavbars}
              className={`fz-nav-item ${isActive('/blog') ? 'fz-nav-active' : ''}`}
            >
              <BookOpen className="w-3.5 h-3.5 text-slate-700 shrink-0" aria-hidden="true" />
              <span>Guides</span>
            </Link>
          </div>

          {/* Privacy Direct Link */}
          <div className="relative py-4">
            <Link
              prefetch={false}
              href="/privacy"
              onClick={closeAllNavbars}
              className={`fz-nav-item ${isActive('/privacy') || isActive('/data-processing') ? 'fz-nav-active' : ''}`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-slate-700 shrink-0" aria-hidden="true" />
              <span>Privacy</span>
            </Link>
          </div>
        </nav>

        <div ref={searchContainerRef} className="relative flex items-center w-36 lg:w-48 xl:w-56 shrink-0">
          <div
            className={`w-full relative flex items-center rounded-full transition-all duration-200 ${
              searchOpen
                ? 'ring-2 ring-slate-900/20 bg-white border border-slate-800 shadow-md'
                : 'bg-slate-100/90 hover:bg-slate-200/60 border border-slate-200/90 focus-within:ring-2 focus-within:ring-indigo-500/30 focus-within:border-indigo-500'
            }`}
          >
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none stroke-[2.2]" aria-hidden="true" />
            <input
              ref={desktopSearchInputRef}
              type="text"
              aria-label="Search FileZenith tools"
              value={searchQuery}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (!searchOpen) setSearchOpen(true);
              }}
              placeholder="Search tools..."
              className="w-full pl-9 pr-14 py-1.5 bg-transparent text-xs font-semibold text-slate-900 placeholder:text-slate-500 focus:outline-none"
            />
            {searchQuery ? (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-slate-500 hover:text-slate-700 p-1 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            ) : (
              <kbd className="absolute right-3 pointer-events-none px-1.5 py-0.5 text-[10px] font-extrabold text-slate-600 bg-white rounded border border-slate-200 shadow-2xs">
                ⌘K
              </kbd>
            )}
          </div>

          {searchOpen && (
            <NavbarSearchPanel
              mode="desktop"
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onClose={() => setSearchOpen(false)}
              onSelectTool={handleSelectTool}
            />
          )}
        </div>
      </div>
    </header>
  );
}

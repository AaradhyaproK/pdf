'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { usePathname, useRouter } from 'next/navigation';
import {
  FileText,
  Image as ImageIcon,
  Wrench,
  Plus,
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
      className={`sticky top-0 inset-x-0 z-50 w-full bg-white border-b border-[#e6e3dd] transition-shadow duration-150 pt-[env(safe-area-inset-top,0px)] ${
        scrolled ? 'shadow-[0_2px_10px_rgba(36,35,34,0.06)]' : ''
      }`}
    >
      {/* Tailscale Dark Upper Utility Strip */}
      <div className="hidden md:block w-full bg-[#242322] text-white border-b border-[#353431]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-9 flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.07em]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-grid grid-cols-3 gap-[2px] shrink-0" aria-hidden="true">
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span className="w-1 h-1 rounded-full bg-white" />
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span className="w-1 h-1 rounded-full bg-white" />
              <span className="w-1 h-1 rounded-full bg-[#c93b35]" />
              <span className="w-1 h-1 rounded-full bg-white" />
            </span>
            <span className="text-[#d6d3ce] truncate">
              100% browser-local PDF &amp; photo processing.
            </span>
            <Link
              prefetch={false}
              href="/data-processing"
              className="text-white underline underline-offset-4 decoration-white/60 hover:decoration-white py-1 shrink-0"
            >
              Read Privacy Spec →
            </Link>
          </div>
          <nav aria-label="Secondary Utility Navigation" className="flex items-center gap-5 shrink-0 text-[#d6d3ce]">
            <Link prefetch={false} href="/blog" className="hover:text-white py-1 transition-colors">
              Blog
            </Link>
            <Link prefetch={false} href="/sitemap" className="hover:text-white py-1 transition-colors">
              Directory
            </Link>
            <Link prefetch={false} href="/download-app" className="hover:text-white py-1 transition-colors">
              Download
            </Link>
            <Link prefetch={false} href="/contact" className="hover:text-white py-1 transition-colors">
              Contact
            </Link>
          </nav>
        </div>
      </div>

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
                className="w-9 h-9 rounded-full bg-white hover:bg-[#f8f9fa] border border-[#e5e7eb] transition-colors cursor-pointer shrink-0 flex items-center justify-center text-[#111111]"
                aria-label="Go Back"
                title="Go Back to Previous Page"
              >
                <ArrowLeft className="w-4 h-4 text-[#111111] stroke-[2.2]" />
              </button>
              <Link prefetch={false} href="/" className="flex items-center gap-1.5 min-w-0 shrink">
                <img src="/filezenith-logo.png" alt="FileZenith Logo" width={24} height={24} fetchPriority="low" decoding="async" className="w-6 h-6 object-contain shrink-0" />
                <span className="fz-display text-sm text-[#111111] truncate tracking-tight">FileZenith</span>
              </Link>
            </div>
          ) : (
            <Link prefetch={false} href="/" className="flex items-center gap-2 group shrink-0">
              <img
                src="/filezenith-logo.png"
                alt="FileZenith Logo"
                width={28}
                height={28}
                fetchPriority="low"
                decoding="async"
                className="w-7 h-7 object-contain"
              />
              <span className="fz-display tracking-tight text-[#242322] font-semibold leading-none text-base">
                FileZenith
              </span>
            </Link>
          )}

          <div className="flex items-center gap-1.5 shrink-0">
            {pathname === '/pdf/compress' && compressReadyInfo && (
              <a
                href={compressReadyInfo.url}
                download={`compressed-${compressReadyInfo.name}`}
                className="px-3 py-1.5 flex items-center gap-1 text-white bg-[#242322] hover:bg-[#141413] rounded-[6px] font-medium cursor-pointer shrink-0"
                title="Download Compressed PDF"
              >
                <Download className="w-3.5 h-3.5 text-white stroke-[2.2]" />
                <span className="text-xs font-medium tracking-tight">PDF</span>
              </a>
            )}

            <button
              onClick={() => {
                setSearchOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="px-3 h-9 flex items-center gap-1.5 text-[#242322] bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] rounded-[6px] transition-colors cursor-pointer shrink-0"
              aria-label="Search tools"
              title="Search Tools"
            >
              <Search className="w-3.5 h-3.5 text-[#474542] stroke-[2.2]" />
              <span className="text-xs font-medium text-[#242322]">Search</span>
            </button>

              <button
                onClick={() => {
                  setIsMobileMenuOpen((prev) => !prev);
                  setSearchOpen(false);
                }}
                className={`w-9 h-9 rounded-[6px] flex items-center justify-center transition-colors cursor-pointer border shrink-0 ${
                  isMobileMenuOpen
                    ? 'bg-[#242322] text-white border-[#242322]'
                    : 'bg-white text-[#242322] hover:bg-[#faf9f7] border-[#e6e3dd]'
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
        <Link prefetch={false} href="/" className="flex items-center gap-2.5 group shrink-0">
          <img
            src="/filezenith-logo.png"
            alt="FileZenith Logo"
            width={30}
            height={30}
            fetchPriority="low"
            decoding="async"
            className="w-7.5 h-7.5 object-contain"
          />
          <span className="font-semibold text-xl tracking-[-0.03em] text-[#242322] leading-none">FileZenith</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1 min-w-0">
          {/* PDF Tools */}
          <div className="relative py-4 flex items-center" onMouseEnter={() => handleMouseEnter('pdf')} onMouseLeave={handleMouseLeave}>
            <Link
              prefetch={false}
              href="/pdf-tools"
              onClick={closeAllNavbars}
              aria-current={isActive('/pdf') ? 'page' : undefined}
              className={`fz-nav-item ${isActive('/pdf') ? 'fz-nav-active' : ''}`}
            >
              <FileText className="w-3.5 h-3.5 text-[#5c5955] shrink-0 hidden 2xl:inline" aria-hidden="true" />
              <span>PDF Tools</span>
            </Link>
            <button
              type="button"
              onClick={() => setActiveDropdown((p) => (p === 'pdf' ? null : 'pdf'))}
              aria-expanded={activeDropdown === 'pdf'}
              aria-haspopup="menu"
              aria-label="Toggle PDF Tools menu"
              className="p-0.5 text-[#5c5955] hover:text-[#242322] rounded cursor-pointer"
            >
              <Plus className={`w-3.5 h-3.5 transition-transform duration-150 ${activeDropdown === 'pdf' ? 'rotate-45 text-[#242322]' : ''}`} aria-hidden="true" />
            </button>
            {activeDropdown === 'pdf' && <NavbarDropdownPanel activeDropdown="pdf" closeAllNavbars={closeAllNavbars} />}
          </div>

          {/* Image Tools */}
          <div className="relative py-4 flex items-center" onMouseEnter={() => handleMouseEnter('image')} onMouseLeave={handleMouseLeave}>
            <Link
              prefetch={false}
              href="/image-tools"
              onClick={closeAllNavbars}
              aria-current={isActive('/image') ? 'page' : undefined}
              className={`fz-nav-item ${isActive('/image') ? 'fz-nav-active' : ''}`}
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#5c5955] shrink-0 hidden 2xl:inline" aria-hidden="true" />
              <span>Image Tools</span>
            </Link>
            <button
              type="button"
              onClick={() => setActiveDropdown((p) => (p === 'image' ? null : 'image'))}
              aria-expanded={activeDropdown === 'image'}
              aria-haspopup="menu"
              aria-label="Toggle Image Tools menu"
              className="p-0.5 text-[#5c5955] hover:text-[#242322] rounded cursor-pointer"
            >
              <Plus className={`w-3.5 h-3.5 transition-transform duration-150 ${activeDropdown === 'image' ? 'rotate-45 text-[#242322]' : ''}`} aria-hidden="true" />
            </button>
            {activeDropdown === 'image' && <NavbarDropdownPanel activeDropdown="image" closeAllNavbars={closeAllNavbars} />}
          </div>

          {/* Government Tools */}
          <div className="relative py-4">
            <Link
              prefetch={false}
              href="/govt-job-tools"
              onClick={closeAllNavbars}
              aria-current={isActive('/govt-job-tools') || isActive('/tools') || isActive('/csc-cyber-cafe-tools') ? 'page' : undefined}
              className={`fz-nav-item ${isActive('/govt-job-tools') || isActive('/tools') || isActive('/csc-cyber-cafe-tools') ? 'fz-nav-active' : ''}`}
            >
              <Landmark className="w-3.5 h-3.5 text-[#5c5955] shrink-0 hidden 2xl:inline" aria-hidden="true" />
              <span>Govt Tools</span>
            </Link>
          </div>

          {/* Utility Tools */}
          <div className="relative py-4 flex items-center" onMouseEnter={() => handleMouseEnter('utility')} onMouseLeave={handleMouseLeave}>
            <Link
              prefetch={false}
              href="/utility-tools"
              onClick={closeAllNavbars}
              aria-current={isActive('/utility') || isActive('/social') ? 'page' : undefined}
              className={`fz-nav-item ${isActive('/utility') || isActive('/social') ? 'fz-nav-active' : ''}`}
            >
              <Wrench className="w-3.5 h-3.5 text-[#5c5955] shrink-0 hidden 2xl:inline" aria-hidden="true" />
              <span>Utility Tools</span>
            </Link>
            <button
              type="button"
              onClick={() => setActiveDropdown((p) => (p === 'utility' ? null : 'utility'))}
              aria-expanded={activeDropdown === 'utility'}
              aria-haspopup="menu"
              aria-label="Toggle Utility Tools menu"
              className="p-0.5 text-[#5c5955] hover:text-[#242322] rounded cursor-pointer"
            >
              <Plus className={`w-3.5 h-3.5 transition-transform duration-150 ${activeDropdown === 'utility' ? 'rotate-45 text-[#242322]' : ''}`} aria-hidden="true" />
            </button>
            {activeDropdown === 'utility' && <NavbarDropdownPanel activeDropdown="utility" closeAllNavbars={closeAllNavbars} />}
          </div>

          {/* Guides & Blog Direct Link */}
          <div className="relative py-4">
            <Link
              prefetch={false}
              href="/blog"
              onClick={closeAllNavbars}
              aria-current={isActive('/blog') ? 'page' : undefined}
              className={`fz-nav-item ${isActive('/blog') ? 'fz-nav-active' : ''}`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#5c5955] shrink-0 hidden 2xl:inline" aria-hidden="true" />
              <span>Guides</span>
            </Link>
          </div>

          {/* Privacy Direct Link */}
          <div className="relative py-4">
            <Link
              prefetch={false}
              href="/privacy"
              onClick={closeAllNavbars}
              aria-current={isActive('/privacy') || isActive('/data-processing') ? 'page' : undefined}
              className={`fz-nav-item ${isActive('/privacy') || isActive('/data-processing') ? 'fz-nav-active' : ''}`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#5c5955] shrink-0 hidden 2xl:inline" aria-hidden="true" />
              <span>Privacy</span>
            </Link>
          </div>
        </nav>

        <div ref={searchContainerRef} className="relative flex items-center gap-2.5 shrink-0">
          <div
            className={`w-36 lg:w-44 relative flex items-center rounded-[6px] transition-colors duration-150 ${
              searchOpen
                ? 'bg-white border border-[#242322]'
                : 'bg-[#faf9f7] hover:bg-[#f5f4f1] border border-[#e6e3dd] focus-within:bg-white focus-within:border-[#242322]'
            }`}
          >
            <Search className="w-3.5 h-3.5 text-[#5c5955] absolute left-3 pointer-events-none stroke-[2]" aria-hidden="true" />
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
              className="w-full h-9 pl-8 pr-10 bg-transparent text-[13px] font-medium text-[#242322] placeholder:text-[#5c5955] focus:outline-none"
            />
            {searchQuery ? (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 text-[#5c5955] hover:text-[#242322] p-1 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            ) : (
              <kbd className="absolute right-2 pointer-events-none px-1.5 py-0.5 text-[10px] font-mono text-[#5c5955] bg-white rounded border border-[#e6e3dd]">
                ⌘K
              </kbd>
            )}
          </div>

          <Link
            prefetch={false}
            href="/studio"
            className="hidden lg:inline-flex fz-btn-primary shrink-0 !min-h-[38px] !px-4 !text-[13px]"
          >
            <span className="hidden xl:inline">Open Studio — it&apos;s free!</span>
            <span className="xl:hidden">Open Studio</span>
          </Link>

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

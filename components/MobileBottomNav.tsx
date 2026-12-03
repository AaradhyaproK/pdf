'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { Home, FileText, Image as ImageIcon, Wrench, FilePlus } from 'lucide-react';

const MobileBottomDrawer = dynamic(
  () => import('./MobileBottomDrawer').then((mod) => mod.MobileBottomDrawer),
  { ssr: false }
);

export function MobileBottomNav() {
  const pathname = usePathname();
  const [activeDrawer, setActiveDrawer] = useState<'pdf' | 'image' | 'utility' | null>(null);
  const [inFooter, setInFooter] = useState(false);

  // Lock body scroll when drawer is open to prevent scroll conflicts
  useEffect(() => {
    if (activeDrawer) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [activeDrawer]);

  // Close the drawer on route change.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setActiveDrawer(null);
  }

  // Hide bottom nav when scrolling into footer (#main-footer)
  useEffect(() => {
    const footerEl = document.getElementById('main-footer');
    if (!footerEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInFooter(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, [pathname]);

  const toggleDrawer = (tab: 'pdf' | 'image' | 'utility') => {
    setActiveDrawer((prev) => (prev === tab ? null : tab));
  };

  const getActiveTab = () => {
    if (activeDrawer === 'pdf' || (pathname?.startsWith('/pdf') && !activeDrawer)) return 'pdf';
    if (activeDrawer === 'image' || (pathname?.startsWith('/image') && !activeDrawer && pathname !== '/image/pics-to-pdf')) return 'image';
    if (activeDrawer === 'utility' || (pathname?.startsWith('/utility') && !activeDrawer)) return 'utility';
    if (pathname === '/image/pics-to-pdf' || pathname === '/image/to-pdf') return 'create-pdf';
    if (pathname === '/') return 'home';
    return null;
  };

  const activeTab = getActiveTab();

  return (
    <>
      {activeDrawer && (
        <MobileBottomDrawer
          activeDrawer={activeDrawer}
          onClose={() => setActiveDrawer(null)}
        />
      )}

      {/* Apple Dynamic Island Floating Mobile Bottom Nav */}
      <nav
        aria-label="Mobile Navigation"
        className={`md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.75rem)] max-w-sm sm:max-w-md apple-dynamic-island luma-glass-texture rounded-full p-1.5 transition-all duration-300 ease-in-out ${
          inFooter ? 'translate-y-24 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
        }`}
        style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="grid grid-cols-5 gap-1 items-center relative">
          {/* 1. Home Tab */}
          <Link
            prefetch={false}
            href="/"
            className={`relative flex flex-col items-center justify-center py-2 px-1 rounded-full transition-all duration-200 active:scale-90 ${
              activeTab === 'home' ? 'text-slate-900 font-extrabold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {activeTab === 'home' && (
              <div className="absolute inset-0 rounded-full bg-slate-900/10 border border-slate-900/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)]" />
            )}
            <Home className="w-4.5 h-4.5 z-10" />
            <span className="text-[9px] mt-0.5 z-10 tracking-tight font-medium">Home</span>
          </Link>

          {/* 2. PDF Studio Sheet Trigger */}
          <button
            onClick={() => toggleDrawer('pdf')}
            className={`relative flex flex-col items-center justify-center py-2 px-1 rounded-full transition-all duration-200 active:scale-90 ${
              activeTab === 'pdf' ? 'text-slate-900 font-extrabold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {activeTab === 'pdf' && (
              <div className="absolute inset-0 rounded-full bg-slate-900/10 border border-slate-900/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)]" />
            )}
            <FileText className="w-4.5 h-4.5 z-10" />
            <span className="text-[9px] mt-0.5 z-10 tracking-tight font-medium">PDF</span>
          </button>

          {/* 3. Create PDF (Center Highlighted Transparent Liquid Glass Orb) */}
          <Link
            prefetch={false}
            href="/image/pics-to-pdf"
            className="relative flex flex-col items-center justify-center -mt-5 active:scale-90 transition-transform duration-150 group"
          >
            <div className="w-12 h-12 rounded-full liquid-orb-glow flex items-center justify-center relative group-hover:scale-105 transition-transform">
              <div className="absolute top-1 left-2.5 w-3.5 h-1.5 rounded-full bg-white/80 blur-[0.5px]" />
              <FilePlus className="w-5 h-5 text-slate-800 drop-shadow-xs" />
            </div>
            <span className="text-[9px] font-extrabold text-slate-800 mt-1 tracking-tight">Create PDF</span>
          </Link>

          {/* 4. Image Studio Sheet Trigger */}
          <button
            onClick={() => toggleDrawer('image')}
            className={`relative flex flex-col items-center justify-center py-2 px-1 rounded-full transition-all duration-200 active:scale-90 ${
              activeTab === 'image' ? 'text-slate-900 font-extrabold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {activeTab === 'image' && (
              <div className="absolute inset-0 rounded-full bg-slate-900/10 border border-slate-900/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)]" />
            )}
            <ImageIcon className="w-4.5 h-4.5 z-10" />
            <span className="text-[9px] mt-0.5 z-10 tracking-tight font-medium">Image</span>
          </button>

          {/* 5. Quick Utility Sheet Trigger */}
          <button
            onClick={() => toggleDrawer('utility')}
            className={`relative flex flex-col items-center justify-center py-2 px-1 rounded-full transition-all duration-200 active:scale-90 ${
              activeTab === 'utility' ? 'text-slate-900 font-extrabold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {activeTab === 'utility' && (
              <div className="absolute inset-0 rounded-full bg-slate-900/10 border border-slate-900/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)]" />
            )}
            <Wrench className="w-4.5 h-4.5 z-10" />
            <span className="text-[9px] mt-0.5 z-10 tracking-tight font-medium">Utility</span>
          </button>
        </div>
      </nav>
    </>
  );
}

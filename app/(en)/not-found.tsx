import type { Metadata } from 'next';
import Link from 'next/link';
import { Home, FileText, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: '404 — Page Not Found',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-[#faf9f7] flex items-center justify-center px-4 py-12 text-[#242322]">
      <div className="max-w-xl w-full text-center space-y-6 p-8 rounded-[16px] bg-white border border-[#e6e3dd]">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#f5f4f1] text-[#242322] text-xs font-mono font-semibold border border-[#e6e3dd]">
          <span>Error 404 • Page Not Found</span>
        </div>

        <h1 className="fz-display text-3xl sm:text-5xl text-[#242322]">
          Lost in Space?
        </h1>

        <p className="text-sm text-[#474542] max-w-md mx-auto leading-relaxed">
          The page or tool you are looking for may have been moved, updated, or retired. Explore our 100% free, private PDF and image tools below.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="fz-btn-primary w-full sm:w-auto px-6 py-3 text-sm"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/pdf-tools"
            className="fz-btn-secondary w-full sm:w-auto px-6 py-3 text-sm"
          >
            <FileText className="w-4 h-4 text-[#242322]" />
            <span>Browse PDF Tools</span>
          </Link>
        </div>

        <div className="pt-4 border-t border-[#e6e3dd] flex items-center justify-center gap-2 text-xs text-[#5c5955] font-medium">
          <ShieldCheck className="w-4 h-4 text-[#15803d]" aria-hidden="true" />
          <span>Privacy-First In-Browser Tools • FileZenith</span>
        </div>
      </div>
    </main>
  );
}

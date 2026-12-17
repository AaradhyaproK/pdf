import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

export const metadata: Metadata = {
  title: '404 — Page Not Found | FileZenith',
  description: 'The requested page or tool could not be found on FileZenith.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${inter.className} h-full light`}>
      <body className="min-h-full bg-[#faf9f7] text-[#242322] antialiased flex items-center justify-center p-4">
        <main className="max-w-xl w-full text-center space-y-6 p-8 rounded-[16px] bg-white border border-[#e6e3dd]">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#faf9f7] text-[#b8322c] font-mono text-[11px] tracking-[0.08em] uppercase border border-[#e6e3dd]">
            <span>Error 404 • Page Not Found</span>
          </div>
          <h1 className="fz-display text-3xl sm:text-5xl text-[#242322]">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#5c5955] max-w-md mx-auto leading-relaxed">
            The page or tool you requested may have moved or been consolidated into a main hub. Explore our free browser-local PDF, image, and document tools below.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="fz-btn-primary w-full sm:w-auto"
            >
              Back to Home
            </Link>
            <Link
              href="/pdf-tools"
              className="fz-btn-secondary w-full sm:w-auto"
            >
              Browse PDF Tools
            </Link>
            <Link
              href="/image-tools"
              className="fz-btn-secondary w-full sm:w-auto"
            >
              Browse Image Tools
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}

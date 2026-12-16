import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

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
      <body className="min-h-full bg-slate-50 text-slate-900 antialiased flex items-center justify-center p-4">
        <main className="max-w-xl w-full text-center space-y-6 p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xl">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-black border border-rose-200">
            <span>Error 404 • Page Not Found</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Page Not Found
          </h1>
          <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            The page or tool you requested may have moved or been consolidated into a main hub. Explore our free browser-local PDF, image, and exam tools below.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-md transition-all"
            >
              Back to Home
            </Link>
            <Link
              href="/pdf-tools"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-all"
            >
              Browse PDF Tools
            </Link>
            <Link
              href="/govt-job-tools"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-sm transition-all"
            >
              Govt Exam Tools
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}

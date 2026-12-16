import Link from 'next/link';
import {
  ShieldCheck,
  Mail,
  ExternalLink,
  Smartphone,
  ChevronDown,
  FileText,
  Image as ImageIcon,
  Printer,
  Shield,
} from 'lucide-react';
import { CookieSettingsButton } from '@/components/CookieSettingsButton';

interface FooterColumn {
  id: string;
  title: string;
  accentClass: string;
  links: Array<{ href: string; label: string; external?: boolean }>;
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: 'pdf',
    title: 'PDF Tools',
    accentClass: 'text-rose-600',
    links: [
      { href: '/pdf-tools', label: 'All PDF Tools Hub →' },
      { href: '/pdf/compress', label: 'Compress PDF (Auto)' },
      { href: '/pdf/compress-to-100kb', label: 'Compress PDF to 100KB' },
      { href: '/pdf/compress-to-200kb', label: 'Compress PDF to 200KB' },
      { href: '/pdf/compress-to-300kb', label: 'Compress PDF to 300KB' },
      { href: '/pdf/compress-to-500kb', label: 'Compress PDF to 500KB' },
      { href: '/pdf/compress-to-1mb', label: 'Compress PDF to 1MB' },
      { href: '/pdf/merge', label: 'Merge PDF' },
      { href: '/pdf/split', label: 'Split PDF' },
      { href: '/pdf/edit', label: 'Edit PDF Online' },
      { href: '/pdf/ocr', label: 'PDF OCR Extractor' },
      { href: '/pdf/pdf-to-word', label: 'PDF to Word (DOCX)' },
      { href: '/pdf/pdf-to-excel', label: 'PDF to Excel (XLSX)' },
      { href: '/pdf/protect', label: 'Password Protect PDF' },
      { href: '/pdf/remove-password', label: 'Unlock User PDF' },
    ],
  },
  {
    id: 'image',
    title: 'Image Tools',
    accentClass: 'text-sky-600',
    links: [
      { href: '/image-tools', label: 'All Image Tools Hub →' },
      { href: '/image/pics-to-pdf', label: 'Pics to PDF (JPG / PNG)' },
      { href: '/image/compress', label: 'Compress Image (Target KB)' },
      { href: '/image/compress-to-20kb', label: 'Compress Image to 20KB' },
      { href: '/image/compress-to-50kb', label: 'Compress Image to 50KB' },
      { href: '/image/compress-to-100kb', label: 'Compress Image to 100KB' },
      { href: '/image/passport-maker', label: 'Passport Photo Maker' },
      { href: '/image/convert-heic', label: 'Apple HEIC to JPG' },
      { href: '/image/webp-to-jpg', label: 'WebP to JPG Converter' },
      { href: '/image/png-to-jpg', label: 'PNG to JPG Converter' },
      { href: '/image/jpg-to-png', label: 'JPG to PNG Converter' },
      { href: '/image/remove-background', label: 'AI Background Remover' },
    ],
  },
  {
    id: 'csc',
    title: 'Govt & Utility Hubs',
    accentClass: 'text-amber-700',
    links: [
      { href: '/govt-job-tools', label: 'Government Exam Tools →' },
      { href: '/csc-cyber-cafe-tools', label: 'CSC & Cyber Cafe Hub →' },
      { href: '/private-file-tools', label: 'Private File Tools Hub' },
      { href: '/utility-tools', label: 'Utility & Calculator Hub' },
      { href: '/calculators', label: 'Finance & Tax Calculators' },
      { href: '/hi', label: 'हिंदी टूल्स (Hindi Hub)' },
      { href: '/mr', label: 'मराठी टूल्स (Marathi Hub)' },
      { href: '/tools/aadhaar-card-print', label: 'Aadhaar Card Print' },
      { href: '/tools/pan-card-photo-resizer', label: 'PAN Photo (213×213 px)' },
      { href: '/tools/signature-resizer-10-to-20kb', label: 'Signature Resizer (10–20KB)' },
      { href: '/tools/online-signature-maker', label: 'Online Signature Maker' },
      { href: '/tools/ssc-photo-resizer', label: 'SSC Photo Resizer' },
      { href: '/tools/upsc-photo-resizer', label: 'UPSC OTR Photo Resizer' },
      { href: '/tools/ibps-sbi-photo-resizer', label: 'IBPS & SBI Photo Resizer' },
      { href: '/tools/rrb-railway-photo-resizer', label: 'RRB Railway Resizer' },
    ],
  },
  {
    id: 'company',
    title: 'Trust, Legal & Directory',
    accentClass: 'text-emerald-700',
    links: [
      { href: '/about', label: 'About FileZenith' },
      { href: '/contact', label: 'Contact Support' },
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/security', label: 'Security Architecture' },
      { href: '/data-processing', label: 'Data Processing Disclosure' },
      { href: '/terms', label: 'Terms of Service' },
      { href: '/editorial-policy', label: 'Editorial Policy' },
      { href: '/affiliate-disclosure', label: 'Affiliate Disclosure' },
      { href: '/sitemap', label: 'HTML Sitemap & Directory' },
      { href: '/blog', label: 'Guides & Exam Tutorials' },
      { href: '/download-app', label: 'Install Web App (PWA)' },
      { href: 'https://www.snab.co.in', label: 'Snab Innovations Studio', external: true },
    ],
  },
];

function ColumnIcon({ id, className }: { id: string; className: string }) {
  if (id === 'pdf') return <FileText className={`w-4 h-4 ${className}`} aria-hidden="true" />;
  if (id === 'image') return <ImageIcon className={`w-4 h-4 ${className}`} aria-hidden="true" />;
  if (id === 'csc') return <Printer className={`w-4 h-4 ${className}`} aria-hidden="true" />;
  return <Shield className={`w-4 h-4 ${className}`} aria-hidden="true" />;
}

export function Footer() {
  return (
    <footer
      id="main-footer"
      className="w-full bg-white text-slate-600 border-t border-slate-200/80 pt-10 sm:pt-16 pb-10 px-4 sm:px-8 mt-auto"
    >
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
        {/* Unified Single-DOM Brand + 4 Responsive Accordion/Grid Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-8 lg:gap-6">
          {/* Column 1: Brand Identity */}
          <div className="bg-slate-50/70 sm:bg-transparent p-4 sm:p-0 rounded-2xl sm:rounded-none border border-slate-200/70 sm:border-none space-y-3 sm:space-y-4">
            <Link prefetch={false} href="/" className="flex items-center gap-2 group w-fit">
              <img
                src="/filezenith-logo.png"
                alt="FileZenith Logo"
                width={32}
                height={32}
                loading="lazy"
                decoding="async"
                className="w-8 h-8 object-contain"
              />
              <span className="font-black text-xl tracking-tight text-slate-900">FileZenith</span>
            </Link>

            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Free browser-based PDF, image, and utility studio. Processed locally in your browser where supported without file uploads to FileZenith storage servers.
            </p>

            <Link
              prefetch={false}
              href="/data-processing"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-[11px] font-bold hover:bg-emerald-100 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              <span>Local Processing Disclosure</span>
            </Link>

            <div className="space-y-1 pt-1 text-xs font-semibold text-slate-700">
              <a
                href="mailto:contact@filezenith.com"
                className="flex items-center gap-2 py-1.5 min-h-[28px] hover:text-indigo-600 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
                <span>contact@filezenith.com</span>
              </a>
              <a
                href="https://www.instagram.com/file_zenith/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-1.5 min-h-[28px] hover:text-rose-600 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
                <span>Follow on Instagram @file_zenith</span>
              </a>
            </div>
          </div>

          {/* Columns 2-5: Pure-CSS Collapsible on Mobile, Always-Open on Desktop */}
          {FOOTER_COLUMNS.map((col, idx) => (
            <div key={col.id} className="fz-fcol sm:space-y-3">
              <input type="checkbox" id={`fz-fcol-${col.id}`} defaultChecked={idx === 0} className="sr-only" />
              <label htmlFor={`fz-fcol-${col.id}`} className="fz-flab">
                <span className="flex items-center gap-2">
                  <ColumnIcon id={col.id} className={col.accentClass} />
                  <span>{col.title}</span>
                </span>
                <ChevronDown className="w-4 h-4 text-slate-600 sm:hidden" aria-hidden="true" />
              </label>

              <ul className="fz-ful">
                {col.links.map((item, i) => (
                  <li key={i}>
                    {item.external ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>
                    ) : (
                      <Link prefetch={false} href={item.href}>{item.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Download Web App Promo Card */}
        <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-rose-600 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="p-2.5 sm:p-3 rounded-2xl bg-white/15 shrink-0 hidden sm:block">
              <Smartphone className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-white">
                Install FileZenith Web App (PWA)
              </h2>
              <p className="text-[11px] sm:text-xs text-white/90 font-medium">
                Launch local PDF, image, and utility tools in a fast Home Screen window without cloud upload queues.
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/download-app"
            className="w-full sm:w-auto px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-900 rounded-xl font-black text-xs sm:text-sm shadow-md transition-all text-center shrink-0 cursor-pointer"
          >
            View App Install Guide
          </Link>
        </div>

        {/* Footer Bottom Legal & Copyright Bar */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-medium text-slate-600">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} FileZenith. Product of{' '}
            <a
              href="https://www.snab.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-slate-800 hover:text-indigo-700 hover:underline transition-colors"
            >
              Snab Innovations
            </a>
            . All rights reserved. Nashik, Maharashtra, India • Local Browser Processing Where Supported
          </p>
          <div className="fz-fbot flex flex-wrap items-center justify-center gap-3">
            <Link prefetch={false} href="/about">About</Link>
            <span aria-hidden="true">•</span>
            <Link prefetch={false} href="/contact">Contact</Link>
            <span aria-hidden="true">•</span>
            <Link prefetch={false} href="/privacy">Privacy</Link>
            <span aria-hidden="true">•</span>
            <Link prefetch={false} href="/security">Security</Link>
            <span aria-hidden="true">•</span>
            <Link prefetch={false} href="/data-processing">Data Processing</Link>
            <span aria-hidden="true">•</span>
            <Link prefetch={false} href="/terms">Terms</Link>
            <span aria-hidden="true">•</span>
            <Link prefetch={false} href="/editorial-policy">Editorial Policy</Link>
            <span aria-hidden="true">•</span>
            <Link prefetch={false} href="/affiliate-disclosure">Affiliate Disclosure</Link>
            <span aria-hidden="true">•</span>
            <Link prefetch={false} href="/sitemap">HTML Sitemap</Link>
            <span aria-hidden="true">•</span>
            <CookieSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  );
}

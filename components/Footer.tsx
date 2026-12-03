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
    title: 'PDF Studio',
    accentClass: 'text-rose-600',
    links: [
      { href: '/pdf/habit-tracker-planner', label: 'Printable Habit Tracker PDF' },
      { href: '/pdf/edit', label: 'Edit PDF Online' },
      { href: '/pdf/mask-aadhaar', label: 'Mask Aadhaar Card (Offline)' },
      { href: '/pdf/redact', label: 'Permanently Redact PDF' },
      { href: '/pdf/combine-marksheets', label: 'Combine Marksheets (<500KB)' },
      { href: '/pdf/pdf-to-azw3', label: 'PDF to AZW3 (Kindle eBook)' },
      { href: '/pdf/pdf-to-word', label: 'PDF to Word (DOCX)' },
      { href: '/pdf/word-to-pdf', label: 'Word to PDF Converter' },
      { href: '/pdf/compress', label: 'Compress PDF (Auto)' },
      { href: '/pdf/compress-to-100kb', label: 'Compress PDF to 100KB' },
      { href: '/pdf/compress-to-200kb', label: 'Compress PDF to 200KB' },
      { href: '/pdf/merge', label: 'Merge PDF' },
      { href: '/pdf/split', label: 'Split PDF' },
      { href: '/pdf/organize', label: 'Organize & Rotate PDF' },
      { href: '/pdf/ocr', label: 'PDF OCR (Text Extractor)' },
      { href: '/pdf/watermark', label: 'Watermark PDF' },
      { href: '/pdf/protect', label: 'Password Protect PDF' },
      { href: '/pdf/remove-password', label: 'Unlock / Remove Password' },
    ],
  },
  {
    id: 'image',
    title: 'Image Studio',
    accentClass: 'text-sky-600',
    links: [
      { href: '/image/greeting-card-maker', label: 'Printable Greeting & Love Card Maker' },
      { href: '/image/polaroid-maker', label: 'Polaroid & Memory Card Maker' },
      { href: '/image/visa-photo-maker', label: 'Visa & Passport Photo (2x2")' },
      { href: '/image/pics-to-pdf', label: 'Pics to PDF (Photos to PDF)' },
      { href: '/image/webp-to-jpg', label: 'WebP to JPG Converter' },
      { href: '/image/jpg-to-webp', label: 'JPG to WebP Converter' },
      { href: '/image/png-to-jpg', label: 'PNG to JPG Converter' },
      { href: '/image/pics-to-pdf', label: 'PNG to PDF Converter' },
      { href: '/image/jpg-to-png', label: 'JPG to PNG Converter' },
      { href: '/image/compress', label: 'Compress Image (Target KB)' },
      { href: '/image/compress-to-50kb', label: 'Compress Image to 50KB' },
      { href: '/image/compress-to-100kb', label: 'Compress Image to 100KB' },
      { href: '/image/passport-maker', label: 'Passport Photo Maker' },
      { href: '/image/remove-background', label: 'AI Background Remover' },
      { href: '/image/convert-heic', label: 'Apple HEIC to JPG' },
      { href: '/image/resize', label: 'Resize Image (Pixels / %)' },
    ],
  },
  {
    id: 'csc',
    title: 'CSC & Govt Portals Hub',
    accentClass: 'text-amber-700',
    links: [
      { href: '/csc-cyber-cafe-tools', label: 'CSC & Cyber Cafe Hub →' },
      { href: '/govt-job-tools', label: 'Govt Job Exam Tools Hub' },
      { href: '/tools/aadhaar-card-print', label: 'Aadhaar Card Print (A4 & PVC)' },
      { href: '/tools/pan-card-photo-resizer', label: 'PAN Photo Resizer (213x213)' },
      { href: '/tools/signature-resizer-10-to-20kb', label: 'Signature Resizer 10 to 20KB' },
      { href: '/pdf/combine-marksheets', label: 'Combine Marksheets (<500KB)' },
      { href: '/tools/photo-name-date-generator', label: 'Photo Name & Date Stamp' },
      { href: '/tools/ssc-photo-resizer', label: 'SSC Photo Resizer (20-50KB)' },
      { href: '/tools/photo-signature-joiner', label: 'Photo & Signature Joiner' },
      { href: '/tools/clean-black-white-signature', label: 'Clean B&W Signature Scan' },
      { href: '/tools/upsc-photo-resizer', label: 'UPSC OTR Photo Resizer' },
      { href: '/pdf/compress-to-200kb', label: 'Compress PDF to 200KB' },
      { href: '/pdf/compress-to-100kb', label: 'Compress PDF to 100KB' },
      { href: '/pdf/mask-aadhaar', label: 'Mask Aadhaar Card (Offline)' },
    ],
  },
  {
    id: 'company',
    title: 'Company & Legal',
    accentClass: 'text-emerald-700',
    links: [
      { href: '/about', label: 'About Us (Founder & Team)' },
      { href: '/contact', label: 'Contact Support' },
      { href: '/security', label: 'Security & Zero-Server Tech' },
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms of Service' },
      { href: '/blog', label: 'Guides & Exam Blog' },
      { href: '/download-app', label: 'Download Offline App (PWA)' },
      { href: '/utility/invoice-generator', label: 'Free Invoice & Rent Receipt' },
      { href: '/utility/keynote-to-powerpoint', label: 'Apple Keynote to PDF (.key)' },
      { href: '/utility/metadata-remover', label: 'PDF & EXIF Metadata Remover' },
      { href: '/utility/electricity-bill-calculator', label: 'Electricity Bill Calculator' },
      { href: '/utility/epf-calculator', label: 'EPF Balance Calculator' },
      { href: '/utility/age-calculator', label: 'Age Calculator & Birthday' },
      { href: '/utility/percentage-calculator', label: 'Percentage Calculator' },
      { href: '/social/whatsapp-direct-chat', label: 'WhatsApp Direct Chat' },
      { href: 'https://www.snab.co.in', label: 'Snab Software Studio', external: true },
    ],
  },
];

function ColumnIcon({ id, className }: { id: string; className: string }) {
  if (id === 'pdf') return <FileText className={`w-4 h-4 ${className}`} />;
  if (id === 'image') return <ImageIcon className={`w-4 h-4 ${className}`} />;
  if (id === 'csc') return <Printer className={`w-4 h-4 ${className}`} />;
  return <Shield className={`w-4 h-4 ${className}`} />;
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

            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Free PDF, image, and online utility studio. Document tools execute locally in your browser memory with strict client-side privacy.
            </p>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Browser-Based Processing</span>
            </div>

            <div className="space-y-1.5 pt-1 text-xs font-semibold text-slate-600">
              <a
                href="mailto:contact@filezenith.com"
                className="flex items-center gap-2 hover:text-indigo-600 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>contact@filezenith.com</span>
              </a>
              <a
                href="https://www.instagram.com/file_zenith/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-rose-600 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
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
                <ChevronDown className="w-4 h-4 text-slate-400 sm:hidden" />
              </label>

              <ul className="fz-ful">
                {col.links.map((item, i) => (
                  <li key={i}>
                    {item.external ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>
                    ) : (
                      <a href={item.href}>{item.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Download Mobile App Offline Promo Card */}
        <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-rose-600 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="p-2.5 sm:p-3 rounded-2xl bg-white/15 shrink-0 hidden sm:block">
              <Smartphone className="w-6 h-6 text-white" />
            </div>
            <div>
              <h5 className="text-sm sm:text-base font-black text-white">
                Download FileZenith Mobile App 100% Offline
              </h5>
              <p className="text-[11px] sm:text-xs text-white/85 font-medium">
                Install our web app to use document and image tools locally without waiting in cloud server queues.
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/download-app"
            className="w-full sm:w-auto px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-900 rounded-xl font-black text-xs sm:text-sm shadow-md transition-all text-center shrink-0 cursor-pointer"
          >
            Download Mobile App Now
          </Link>
        </div>

        {/* Footer Bottom Legal & Copyright Bar */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-medium text-slate-400">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} FileZenith. Product of{' '}
            <a
              href="https://www.snab.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-slate-600 hover:text-slate-900 hover:underline transition-colors"
            >
              Snab Studio
            </a>
            . All rights reserved. Nashik, Maharashtra, India (PIN: 422005) • Zero Server Processing Architecture
          </p>
          <div className="fz-fbot flex flex-wrap items-center justify-center gap-3">
            <a href="mailto:contact@filezenith.com">contact@filezenith.com</a>
            <span>•</span>
            <a href="https://www.instagram.com/file_zenith/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <span>•</span>
            <a href="/about">About Us</a>
            <span>•</span>
            <a href="/contact">Contact</a>
            <span>•</span>
            <a href="/editorial-policy">Editorial Policy</a>
            <span>•</span>
            <a href="/privacy">Privacy Policy</a>
            <span>•</span>
            <a href="/terms">Terms</a>
            <span>•</span>
            <a href="/security">Security</a>
            <span>•</span>
            <CookieSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  );
}

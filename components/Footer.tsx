import { Brand } from './Brand';
import Link from 'next/link';
import {
  ShieldCheck,
  Mail,
  ExternalLink,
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
      { href: '/pdf-tools', label: 'All PDF tools →' },
      { href: '/pdf/compress', label: 'Compress PDF (Auto)' },
      { href: '/pdf/compress-to-100kb', label: 'Compress PDF to 100KB' },
      { href: '/pdf/compress-to-200kb', label: 'Compress PDF to 200KB' },
      { href: '/pdf/merge', label: 'Merge PDF' },
      { href: '/pdf/split', label: 'Split PDF' },
      { href: '/pdf/edit', label: 'Edit PDF Online' },
      { href: '/pdf/ocr', label: 'PDF OCR Extractor' },
      { href: '/pdf/pdf-to-word', label: 'PDF to Word (DOCX)' },
      { href: '/pdf/pdf-to-excel', label: 'PDF to Excel (XLSX)' },
      { href: '/pdf/protect', label: 'Password Protect PDF' },
      { href: '/pdf/remove-password', label: 'Unlock PDF' },
    ],
  },
  {
    id: 'image',
    title: 'JPG & Image Tools',
    accentClass: 'text-[#2156cb]',
    links: [
      { href: '/image-tools', label: 'All image tools →' },
      { href: '/image/pics-to-pdf', label: 'JPG to PDF Online Free' },
      { href: '/image/compress', label: 'Compress Image (Target KB)' },
      { href: '/image/compress-to-20kb', label: 'Compress Image to 20KB' },
      { href: '/image/compress-to-50kb', label: 'Compress Image to 50KB' },
      { href: '/image/passport-maker', label: 'Passport Photo Maker' },
      { href: '/image/convert-heic', label: 'Apple HEIC to JPG' },
      { href: '/image/webp-to-jpg', label: 'WebP to JPG Converter' },
      { href: '/image/png-to-jpg', label: 'PNG to JPG Converter' },
      { href: '/image/remove-background', label: 'Background Remover' },
      { href: '/social/youtube-thumbnail-downloader', label: 'YouTube Thumbnail Downloader' },
    ],
  },
  {
    id: 'csc',
    title: 'Apple Office & Utilities',
    accentClass: 'text-amber-700',
    links: [
      { href: '/utility-tools', label: 'All Office & utility tools →' },
      { href: '/utility/word-to-pages', label: 'Word to Pages (.docx to RTF)' },
      { href: '/utility/pages-to-word', label: 'Apple Pages to Word (DOCX)' },
      { href: '/utility/numbers-to-excel', label: 'Apple Numbers to Excel (XLSX)' },
      { href: '/tools/online-signature-maker', label: 'Online Signature Maker' },
      { href: '/tools/html-to-pdf', label: 'HTML & URL to PDF' },
      { href: '/utility/metadata-remover', label: 'EXIF & PDF Metadata Remover' },
      { href: '/utility/invoice-generator', label: 'Invoice & Rent Receipt PDF' },
      { href: '/utility/age-calculator', label: 'Age & Date Calculator' },
      { href: '/utility/password-generator', label: 'Password Generator' },
      { href: '/pdf/word-to-pdf', label: 'Word to PDF Converter' },
      { href: '/pdf/pdf-to-azw3', label: 'PDF to Kindle AZW3' },
    ],
  },
  {
    id: 'company',
    title: 'About & privacy',
    accentClass: 'text-emerald-700',
    links: [
      { href: '/about', label: 'About FileZenith' },
      { href: '/contact', label: 'Contact Support' },
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/security', label: 'Security Architecture' },
      { href: '/data-processing', label: 'Data Processing Disclosure' },
      { href: '/terms', label: 'Terms of Service' },
      { href: '/sitemap', label: 'HTML Sitemap & Directory' },
      { href: '/blog', label: 'Technical File Guides' },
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
      className="w-full bg-[#101e38] text-[#c3cfe2] border-t border-[#2e415f] py-12 px-4 sm:px-8 mt-auto"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        {/* Unified Single-DOM Brand + 4 Responsive Accordion/Grid Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6">
          {/* Column 1: Brand Identity */}
          <div className="bg-[#192b49] sm:bg-transparent p-5 sm:p-0 rounded-xl sm:rounded-none border border-[#2e415f] sm:border-none space-y-4">
            <Brand />

            <p className="text-xs text-[#c3cfe2] leading-relaxed">
              Free PDF, image and Office tools in your browser. No sign-up or watermarks.
            </p>

            <Link
              prefetch={false}
              href="/data-processing"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-[#192b49] border border-[#40526e] text-white text-[12px] font-medium hover:border-[#566780] transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#34d399]" aria-hidden="true" />
              <span>How we handle files</span>
            </Link>

            <div className="space-y-1.5 pt-1 text-xs [overflow-wrap:anywhere] font-medium text-[#c3cfe2]">
              <a
                href="mailto:contact@filezenith.com"
                className="flex items-center gap-2 py-1 min-h-[28px] hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#c3cfe2]" aria-hidden="true" />
                <span>contact@filezenith.com</span>
              </a>
              <a
                href="https://www.instagram.com/file_zenith/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-1 min-h-[28px] hover:text-white transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#c3cfe2]" aria-hidden="true" />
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
                  <ColumnIcon id={col.id} className="text-[#c3cfe2]" />
                  <span>{col.title}</span>
                </span>
                <ChevronDown className="w-4 h-4 text-[#c3cfe2] sm:hidden" aria-hidden="true" />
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

        {/* Footer Bottom Legal & Copyright Bar */}
        <div className="pt-6 border-t border-[#2e415f] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#c3cfe2]">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} FileZenith. Product of{' '}
            <a
              href="https://www.snab.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:underline transition-colors"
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
            <Link prefetch={false} href="/sitemap">HTML Sitemap</Link>
            <span aria-hidden="true">•</span>
            <CookieSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  );
}

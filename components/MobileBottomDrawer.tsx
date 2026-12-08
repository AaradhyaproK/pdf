'use client';

import { useState, useRef, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { matchTool, rankToolsForSearch, isPicsToPdfQuery } from '@/lib/tool-search';
import {
  FileText,
  Image as ImageIcon,
  Wrench,
  Search,
  X,
  ShieldCheck,
  Edit3,
  Minimize2,
  Combine,
  Split,
  Grid,
  FileCheck,
  Stamp,
  Lock,
  Camera,
  FileImage,
  UserCheck,
  Scissors,
  Smartphone,
  QrCode,
  Type,
  Code2,
  Crop as CropIcon,
  Hash,
  FileCode,
  Calendar,
  Percent,
  GraduationCap,
  Zap,
  Sparkles as SparklesIcon,
  DollarSign,
  Coins,
  Unlock,
  Table,
  Timer,
  Dices,
  Palette,
  Volume2,
} from 'lucide-react';

const PDF_TOOLS = [
  { name: 'Edit PDF Online', slug: '/pdf/edit', desc: 'Add text, whiteout & sign', icon: Edit3, badge: 'Popular' },
  { name: 'Compress PDF', slug: '/pdf/compress', desc: 'Shrink PDF up to 80%', icon: Minimize2, badge: 'Popular' },
  { name: 'Compress PDF to 200KB', slug: '/pdf/compress-to-200kb', desc: 'Target portal size', icon: Minimize2 },
  { name: 'Merge PDF', slug: '/pdf/merge', desc: 'Combine multiple PDFs', icon: Combine },
  { name: 'Split PDF', slug: '/pdf/split', desc: 'Extract pages & ranges', icon: Split },
  { name: 'PDF Page Numberer', slug: '/pdf/page-numbers', desc: 'Add Page X of Y & footers', icon: Hash, badge: 'New' },
  { name: 'Organize PDF', slug: '/pdf/organize', desc: 'Rotate, reorder & delete', icon: Grid },
  { name: 'PDF OCR Text Extractor', slug: '/pdf/ocr', desc: 'Extract text via AI Wasm', icon: FileCheck, badge: 'AI Wasm' },
  { name: 'Watermark PDF', slug: '/pdf/watermark', desc: 'Add watermark overlay', icon: Stamp },
  { name: 'Password Protect PDF', slug: '/pdf/protect', desc: 'Encrypt PDF with password', icon: Lock },
  { name: 'Remove PDF Password', slug: '/pdf/remove-password', desc: 'Unlock secured PDF', icon: Unlock, badge: 'Unlock' },
  { name: 'Compress PDF to 100KB', slug: '/pdf/compress-to-100kb', desc: 'Target 100KB for exam & govt portals', icon: Minimize2, badge: '100KB' },
  { name: 'Compress PDF to 1MB', slug: '/pdf/compress-to-1mb', desc: 'Compress multi-page PDF under 1MB', icon: Minimize2, badge: '1MB' },
  { name: 'PDF to Word (DOCX)', slug: '/pdf/pdf-to-word', desc: 'Convert PDF to editable Word', icon: FileText, badge: 'Popular' },
  { name: 'Word to PDF Converter', slug: '/pdf/word-to-pdf', desc: 'Convert Word DOCX to PDF', icon: FileCode, badge: 'New' },
  { name: 'PDF to JPG / PNG', slug: '/pdf/to-image', desc: 'Convert PDF to images', icon: ImageIcon },
  {
    name: 'Pics to PDF (JPG to PDF)',
    slug: '/image/pics-to-pdf',
    desc: 'Turn photos, JPG & PNG to PDF',
    icon: Camera,
    badge: 'Popular',
    keywords: ['jpg to pdf', 'jpeg to pdf', 'png to pdf', 'image to pdf', 'photo to pdf', 'photos to pdf', 'pics to pdf', 'pic to pdf', 'convert photo to pdf', 'convert jpg to pdf', 'jpg2pdf', 'png2pdf'],
  },
];

const IMAGE_TOOLS = [
  { name: 'WebP to JPG Converter', slug: '/image/webp-to-jpg', desc: 'Convert WebP to JPG format', icon: FileImage, badge: 'Bulk' },
  { name: 'JPG to WebP Converter', slug: '/image/jpg-to-webp', desc: 'Convert JPG/PNG to modern WebP', icon: Zap, badge: 'Fast Web' },
  { name: 'Railway RRB Photo Resizer', slug: '/tools/rrb-railway-photo-resizer', desc: 'RRB NTPC, ALP, Group D 20-50KB photo', icon: UserCheck, badge: 'RRB 20-50KB' },
  { name: 'IBPS & SBI PO Photo Resizer', slug: '/tools/ibps-sbi-photo-resizer', desc: 'IBPS PO, SBI PO, Clerk, RRB 20-50KB photo', icon: UserCheck, badge: 'IBPS/SBI' },
  { name: 'JEE Main Photo Resizer', slug: '/tools/jee-cuet-photo-resizer', desc: 'JEE 10-200KB photo resizer with DOP', icon: UserCheck, badge: 'JEE 10-200KB' },
  { name: 'CUET Photo Resizer', slug: '/tools/jee-cuet-photo-resizer', desc: 'CUET UG/PG 10-200KB photo & signature', icon: UserCheck, badge: 'CUET NTA' },
  { name: 'Image Cropper & Aspect', slug: '/image/crop', desc: 'Crop 1:1, 16:9, rotate & flip', icon: CropIcon, badge: 'New' },
  { name: 'Color Palette Extractor', slug: '/image/color-palette-extractor', desc: 'Extract HEX color codes from photos', icon: Palette, badge: 'Design' },
  { name: 'SVG Vector Converter', slug: '/image/svg-converter', desc: 'Convert SVG to 2x/4x PNG/JPG', icon: FileCode, badge: 'New' },
  {
    name: 'Pics to PDF (JPG to PDF)',
    slug: '/image/pics-to-pdf',
    desc: 'Turn photos, JPG & PNG to PDF',
    icon: Camera,
    badge: 'Popular',
    keywords: ['jpg to pdf', 'jpeg to pdf', 'png to pdf', 'image to pdf', 'photo to pdf', 'photos to pdf', 'pics to pdf', 'pic to pdf', 'convert photo to pdf', 'convert jpg to pdf', 'jpg2pdf', 'png2pdf'],
  },
  { name: 'PNG to JPG Converter', slug: '/image/png-to-jpg', desc: 'Convert PNG to JPG', icon: FileImage, badge: 'Bulk' },
  { name: 'JPG to PNG Converter', slug: '/image/jpg-to-png', desc: 'Lossless quality converter', icon: FileImage },
  { name: 'Compress Image (Target KB)', slug: '/image/compress', desc: 'Compress to <50KB, <100KB', icon: Minimize2, badge: 'Target KB' },
  { name: 'Passport Photo Maker', slug: '/image/passport-maker', desc: 'US, UK, Schengen & India', icon: UserCheck, badge: 'Presets' },
  { name: 'AI Background Remover', slug: '/image/remove-background', desc: 'Isolate subjects 100% locally', icon: Scissors, badge: 'AI Wasm' },
  { name: 'Apple HEIC to JPG', slug: '/image/convert-heic', desc: 'Convert iPhone HEIC photos', icon: Smartphone },
  { name: 'Resize Image', slug: '/image/resize', desc: 'Resize pixels & percent', icon: ImageIcon },
];

const UTILITY_TOOLS = [
  { name: 'Electricity Bill Calculator', slug: '/utility/electricity-bill-calculator', desc: 'Calculate electricity bill with state slabs', icon: DollarSign, badge: 'State Slabs' },
  { name: 'URL Encoder & Decoder', slug: '/utility/url-encoder-decoder', desc: 'Encode or decode URLs and params', icon: FileCode, badge: 'RFC 3986' },
  { name: 'Hash Generator (MD5 / SHA)', slug: '/utility/hash-generator', desc: 'Generate MD5, SHA-256 and checksums', icon: Hash, badge: 'Checksum' },
  { name: 'Pomodoro Focus Timer', slug: '/utility/pomodoro-timer', desc: 'Custom intervals, day/night & chimes', icon: Timer, badge: 'Focus' },
  { name: 'Spin the Wheel Decider', slug: '/utility/spin-the-wheel', desc: 'Random picker, custom names & elimination', icon: Dices, badge: 'Fun' },
  { name: 'Coin Flip 3D Simulator', slug: '/utility/coin-flip', desc: '3D heads or tails toss & decision maker', icon: Coins, badge: '3D Toss' },
  { name: 'Roll the Dice (1-12)', slug: '/utility/dice-roller', desc: 'Virtual dice roller with 3D physics', icon: Dices, badge: 'Dice' },
  { name: 'Random Number Picker', slug: '/utility/random-number-picker', desc: 'Pick random numbers without duplicates', icon: Hash, badge: 'RNG' },
  { name: 'Pages to Word (DOCX)', slug: '/utility/pages-to-word', desc: 'Convert Apple Pages to Word', icon: FileText, badge: 'Apple' },
  { name: 'Word to Pages Converter', slug: '/utility/word-to-pages', desc: 'Convert Word DOCX to Pages', icon: FileCode, badge: 'New' },
  { name: 'Numbers to Excel (XLSX)', slug: '/utility/numbers-to-excel', desc: 'Convert Numbers to Excel', icon: Table, badge: 'Apple' },
  { name: 'Excel to Numbers Converter', slug: '/utility/excel-to-numbers', desc: 'Convert Excel to Numbers', icon: Table, badge: 'New' },
  { name: 'EPF Balance Growth Calculator', slug: '/utility/epf-calculator', desc: 'EPFO 8.25% retirement interest math', icon: Coins, badge: 'EPFO 8.25%' },
  { name: 'Age Calculator & Birthday', slug: '/utility/age-calculator', desc: 'Years, months, days, seconds & zodiac', icon: Calendar, badge: '#1 Tool' },
  { name: 'Percentage Calculator', slug: '/utility/percentage-calculator', desc: '% increase, discount, marks & ratio', icon: Percent, badge: 'Popular' },
  { name: 'CGPA to Percentage', slug: '/utility/cgpa-to-percentage', desc: 'CBSE, Mumbai Univ, VTU, DU & SGPA', icon: GraduationCap, badge: 'College' },
  { name: 'Word & Character Counter', slug: '/utility/word-counter', desc: 'Real-time text stats, reading time & SEO', icon: Type },
  { name: 'Typing Speed Test (WPM Cert)', slug: '/utility/typing-speed-test', desc: 'Test WPM speed & export PNG certificate', icon: Zap, badge: 'Viral Cert' },
  { name: 'Fancy Text Generator', slug: '/utility/fancy-text-generator', desc: '30+ Unicode font styles & gaming tags', icon: SparklesIcon, badge: 'Fonts' },
  { name: 'Password Generator', slug: '/utility/password-generator', desc: 'Generate strong passwords 100% offline', icon: Lock, badge: 'Secure' },
  { name: 'Text to Speech AI Voice', slug: '/utility/text-to-speech', desc: 'Convert text to natural speech audio', icon: Volume2, badge: 'Voice' },
  { name: 'Glassmorphism Generator', slug: '/utility/glassmorphism-generator', desc: 'Generate sleek glass CSS blur styles', icon: SparklesIcon, badge: 'CSS' },
  { name: 'Number to Words Converter', slug: '/utility/number-to-words', desc: 'Cheque & invoice amount words (Rupees/$)', icon: DollarSign, badge: 'Cheque' },
  { name: 'EMI Loan Calculator', slug: '/utility/emi-calculator', desc: 'Home, car & personal loan monthly EMI', icon: DollarSign, badge: 'Loan' },
  { name: 'Bike Loan EMI Calculator', slug: '/utility/bike-emi-calculator', desc: 'Two-wheeler EMI from on-road price', icon: DollarSign, badge: 'Bike' },
  { name: 'Income Tax Calculator', slug: '/utility/income-tax-calculator', desc: 'Old vs New Regime tax savings', icon: DollarSign, badge: 'Tax' },
  { name: 'SIP Mutual Fund Calculator', slug: '/utility/sip-calculator', desc: 'Compounding growth for monthly SIP', icon: DollarSign, badge: 'Wealth' },
  { name: 'Step-Up SIP Calculator', slug: '/utility/step-up-sip-calculator', desc: 'Raise SIP yearly, project the corpus', icon: DollarSign, badge: 'Step-Up' },
  { name: 'CTC to In-Hand Salary', slug: '/utility/salary-calculator', desc: 'Monthly take-home salary after EPF & TDS', icon: DollarSign, badge: 'Salary' },
  { name: 'GST Tax Calculator', slug: '/utility/gst-calculator', desc: 'Add or Remove GST 5%, 12%, 18%, 28%', icon: Percent, badge: 'B2B' },
  { name: 'BMI & Health Calculator', slug: '/utility/bmi-calculator', desc: 'Body Mass Index & ideal weight range', icon: Zap, badge: 'Health' },
  { name: 'Text Case Converter', slug: '/utility/case-converter', desc: 'UPPER, lower, Title, camel & snake case', icon: Type, badge: 'Writing' },
  { name: 'Text Repeater (10k Times)', slug: '/utility/text-repeater', desc: 'Repeat text & emojis up to 10,000 times', icon: SparklesIcon, badge: 'Viral' },
  { name: 'Printable Greeting Card Maker', slug: '/image/greeting-card-maker', desc: 'Create bi-fold A4 cards & digital love notes', icon: SparklesIcon, badge: 'Printable' },
  { name: 'Base64 Encoder & Decoder', slug: '/utility/base64', desc: 'Convert files/images to Data URLs', icon: Code2, badge: 'New' },
  { name: 'Markdown Editor & PDF', slug: '/utility/markdown-editor', desc: 'Live Markdown preview & PDF export', icon: FileText, badge: 'New' },
  { name: 'QR Code Generator', slug: '/utility/qr-generator', desc: 'Create custom QR codes with logo & colors', icon: QrCode, badge: 'Custom' },
  { name: 'JSON Formatter & CSV', slug: '/utility/json-formatter', desc: 'Beautify, validate & convert JSON', icon: Code2 },
];

export function MobileBottomDrawer({
  activeDrawer,
  onClose,
}: {
  activeDrawer: 'pdf' | 'image' | 'utility';
  onClose: () => void;
}) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const isDraggingRef = useRef(false);
  const touchStartPos = useRef({ x: 0, y: 0 });

  const handleTouchStart = (e: React.TouchEvent) => {
    isDraggingRef.current = false;
    touchStartPos.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const dx = Math.abs(e.touches[0].clientX - touchStartPos.current.x);
    const dy = Math.abs(e.touches[0].clientY - touchStartPos.current.y);
    if (dx > 6 || dy > 6) {
      isDraggingRef.current = true;
    }
  };

  const handleSelectTool = (slug: string) => {
    setSearchQuery('');
    onClose();
    router.push(slug);
  };

  const filteredTools = useMemo(() => {
    const rawTools =
      activeDrawer === 'pdf'
        ? PDF_TOOLS
        : activeDrawer === 'image'
        ? IMAGE_TOOLS
        : UTILITY_TOOLS;
    const q = searchQuery.toLowerCase().trim();
    if (!q) return rawTools;
    const matches = rawTools.filter((t) => matchTool(t, q));
    return rankToolsForSearch(matches, q);
  }, [activeDrawer, searchQuery]);

  return (
    <div className="md:hidden fixed inset-0 z-50 flex flex-col justify-end animate-in fade-in duration-200">
      <div
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="relative liquid-glass-drawer rounded-t-3xl shadow-2xl border-t border-white/60 max-h-[85dvh] h-[75dvh] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300 z-10">
        <div className="pt-3 pb-1 flex justify-center shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tools drawer"
            className="p-2 cursor-pointer rounded-full hover:bg-slate-100/70"
          >
            <span className="block w-12 h-1.5 rounded-full bg-slate-300/80 shadow-xs" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-slate-200/60 flex items-center justify-between shrink-0">
          <Link
            prefetch={false}
            href={
              activeDrawer === 'pdf'
                ? '/pdf-tools'
                : activeDrawer === 'image'
                ? '/image-tools'
                : '/utility-tools'
            }
            onClick={() => {
              setSearchQuery('');
              onClose();
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="p-2 rounded-xl bg-slate-900 text-white font-bold shadow-xs group-hover:scale-105 transition-transform">
              {activeDrawer === 'pdf' && <FileText className="w-4 h-4" />}
              {activeDrawer === 'image' && <ImageIcon className="w-4 h-4" />}
              {activeDrawer === 'utility' && <Wrench className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900 capitalize tracking-tight group-hover:text-indigo-600 transition-colors flex items-center gap-1.5">
                <span>
                  {activeDrawer === 'pdf'
                    ? 'PDF Studio Tools'
                    : activeDrawer === 'image'
                    ? 'Image Studio Tools'
                    : 'Daily Quick Utilities'}
                </span>
                <span className="text-[10px] text-indigo-600 font-extrabold group-hover:translate-x-0.5 transition-transform">→ Hub</span>
              </h3>
              <p className="text-[10px] text-slate-500 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" /> 100% Client-Side • Tap to Open Hub
              </p>
            </div>
          </Link>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100/80 text-slate-600 hover:bg-slate-200 active:scale-90 transition-all"
            aria-label="Close tools drawer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="p-4 bg-slate-50/70 border-b border-slate-200/50 backdrop-blur-md shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeDrawer.toUpperCase()} tools...`}
              className="w-full pl-9 pr-4 py-2.5 bg-white/90 border border-slate-200/90 rounded-2xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-800 shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-2.5 pb-28 [touch-action:pan-y] [-webkit-overflow-scrolling:touch]"
        >
          {filteredTools.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400 font-medium">
              No tools found matching &quot;{searchQuery}&quot;
            </div>
          ) : (
            filteredTools.map((tool, idx) => {
              const Icon = tool.icon;
              const iconStyle = 'bg-slate-100/90 text-slate-800 border-slate-200/80';
              const badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200/80';

              return (
                <Link
                  prefetch={false}
                  key={`${tool.slug}-${idx}`}
                  href={tool.slug}
                  onClick={(e) => {
                    if (isDraggingRef.current) {
                      e.preventDefault();
                      return;
                    }
                    handleSelectTool(tool.slug);
                  }}
                  className="w-full text-left p-3 rounded-2xl bg-white/80 hover:bg-white active:bg-slate-100 border border-slate-200/70 flex items-center justify-between active:scale-[0.98] transition-all duration-150 shadow-2xs cursor-pointer select-none"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2.5 rounded-xl border shrink-0 ${iconStyle}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-black text-slate-900 block truncate">
                        {tool.name}
                      </span>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5 font-medium">
                        {tool.desc}
                      </p>
                    </div>
                  </div>
                  {(() => {
                    const isRecommended = isPicsToPdfQuery(searchQuery) && tool.slug === '/image/pics-to-pdf';
                    const badgeText = isRecommended ? 'Recommended' : tool.badge;
                    return badgeText ? (
                      <span
                        className={`text-[9px] font-black px-2 py-0.5 rounded-full border shrink-0 ${
                          isRecommended ? 'bg-emerald-50 text-emerald-700 border-emerald-300 animate-pulse' : badgeStyle
                        }`}
                      >
                        {badgeText}
                      </span>
                    ) : null;
                  })()}
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

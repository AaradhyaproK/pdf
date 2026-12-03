'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { matchTool, rankToolsForSearch, isPicsToPdfQuery } from '@/lib/tool-search';
import {
  FileText,
  Edit3,
  Minimize2,
  Combine,
  Split,
  Grid,
  FileCheck,
  Image as ImageIcon,
  UserCheck,
  Scissors,
  Smartphone,
  QrCode,
  Type,
  Code2,
  Zap,
  ArrowRight,
  ShieldCheck,
  Camera,
  FileImage,
  Lock,
  Search,
  X,
  Sparkles,
  Heart,
  Stamp,
  Sliders,
  Layers,
  Crop as CropIcon,
  Hash,
  FileCode,
  Calendar,
  Percent,
  GraduationCap,
  DollarSign,
  Calculator,
  Car,
  Coins,
  MessageSquare,
  Video,
  Share2,
  Dices,
  Brain,
  Volume2,
  Palette,
  Hexagon,
  Unlock,
  Table,
  Printer,
  Eraser,
  EyeOff,
  Receipt,
  Presentation,
  Globe,
  PenTool,
  FileSpreadsheet,
  BookOpen,
} from 'lucide-react';

const TOOL_ICON_SYMBOLS: ReadonlyArray<readonly [any, string]> = [
  [BookOpen, 'book-open'],
  [Brain, 'brain'],
  [Calculator, 'calculator'],
  [Calendar, 'calendar'],
  [Camera, 'camera'],
  [Code2, 'code-xml'],
  [Coins, 'coins'],
  [Combine, 'combine'],
  [CropIcon, 'crop'],
  [DollarSign, 'dollar-sign'],
  [Edit3, 'pen-line'],
  [Eraser, 'eraser'],
  [EyeOff, 'eye-off'],
  [FileCheck, 'file-check'],
  [FileCode, 'file-code'],
  [FileImage, 'file-image'],
  [FileSpreadsheet, 'file-spreadsheet'],
  [FileText, 'file-text'],
  [Globe, 'globe'],
  [GraduationCap, 'graduation-cap'],
  [Grid, 'grid3x3'],
  [Hash, 'hash'],
  [Heart, 'heart'],
  [Hexagon, 'hexagon'],
  [ImageIcon, 'image'],
  [Layers, 'layers'],
  [Lock, 'lock'],
  [MessageSquare, 'message-square'],
  [Minimize2, 'minimize2'],
  [Palette, 'palette'],
  [PenTool, 'pen-tool'],
  [Percent, 'percent'],
  [Presentation, 'presentation'],
  [Printer, 'printer'],
  [QrCode, 'qr-code'],
  [Receipt, 'receipt'],
  [Scissors, 'scissors'],
  [Share2, 'share2'],
  [ShieldCheck, 'shield-check'],
  [Sliders, 'sliders-vertical'],
  [Smartphone, 'smartphone'],
  [Sparkles, 'sparkles'],
  [Split, 'split'],
  [Stamp, 'stamp'],
  [Table, 'table'],
  [Type, 'type'],
  [Unlock, 'lock-open'],
  [UserCheck, 'user-check'],
  [Video, 'video'],
  [Volume2, 'volume2'],
  [Zap, 'zap'],
];

const ICON_SYMBOL_MAP = new Map<any, string>(TOOL_ICON_SYMBOLS);

function getToolThemeClass(iconBgClass: string): string {
  const m = iconBgClass.match(/bg-([a-z]+)-/);
  const c = m?.[1];
  if (c === 'blue') return 'tb';
  if (c === 'indigo') return 'ti';
  if (c === 'emerald') return 'te';
  if (c === 'rose') return 'tr';
  if (c === 'purple') return 'tp';
  if (c === 'teal') return 'tt';
  if (c === 'slate') return 'ts';
  if (c === 'amber') return 'ta';
  if (c === 'orange') return 'to';
  if (c === 'cyan') return 'tc';
  if (c === 'red') return 'td';
  if (c === 'pink') return 'tk';
  if (c === 'sky') return 'ty';
  if (c === 'violet') return 'tv';
  if (c === 'fuchsia') return 'tf';
  if (c === 'green') return 'tg';
  return 'ts';
}

export interface ToolItem {
  id: string;
  name: string;
  slug: string;
  desc: string;
  category: 'pdf' | 'image' | 'utility' | 'social';
  tags: ('organize' | 'compress' | 'convert-to' | 'convert-from' | 'edit-security' | 'image' | 'utility' | 'social' | 'exam')[];
  icon: any;
  badge?: string;
  badgeStyle?: string;
  colorClass: string;
  iconBgClass: string;
  hoverTitleClass: string;
  keywords?: string[];
}

export const ALL_TOOLS: ToolItem[] = [
  // --- TOP HIGH TRAFFIC GETTERS (RANKED BY SEARCH VOLUME) ---
  {
    id: 'pan-card-photo-resizer',
    name: 'PAN Card Photo & Signature Resizer',
    slug: '/tools/pan-card-photo-resizer',
    desc: 'NSDL & UTIITSL exact 213x213 px photo & 444x205 px signature at 300 DPI under 50KB.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: UserCheck,
    badge: '300 DPI Guaranteed',
    colorClass: 'text-blue-600',
    iconBgClass: 'bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-blue-600',
    badgeStyle: 'bg-blue-50 text-blue-700 border-blue-200',
    keywords: ['pan card', 'pan card photo resizer', 'pan signature 444x205', '213x213', 'nsdl', 'utiitsl', '300 dpi', 'form 49a'],
  },
  {
    id: 'online-signature-maker',
    name: 'Online Signature Maker (Draw & Type)',
    slug: '/tools/online-signature-maker',
    desc: 'Draw smooth handwritten signatures with finger/mouse or type in cursive. Export transparent PNG & SVG.',
    category: 'image',
    tags: ['image', 'exam', 'utility'],
    icon: PenTool,
    badge: 'Transparent PNG',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    keywords: ['online signature maker', 'draw signature online', 'create signature free', 'transparent signature', 'digital sign', 'type signature cursive', 'handwritten signature'],
  },
  {
    id: 'html-to-pdf',
    name: 'HTML & URL to PDF Converter',
    slug: '/tools/html-to-pdf',
    desc: 'Convert webpage URL links, raw HTML code, and .html files into vector A4 & Letter PDF 100% privately.',
    category: 'pdf',
    tags: ['convert-to', 'organize'],
    icon: Globe,
    badge: 'URL & Code',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    keywords: ['html to pdf', 'url to pdf', 'convert url to pdf', 'webpage to pdf', 'save website as pdf', 'link to pdf', 'html code to pdf', 'convert html to pdf online'],
  },
  {
    id: 'pdf-to-excel',
    name: 'PDF to Excel Converter (XLSX, CSV)',
    slug: '/pdf/pdf-to-excel',
    desc: 'Extract tables from PDF into high-precision Excel (.xlsx), CSV, and TSV spreadsheets with multi-line row stitching.',
    category: 'pdf',
    tags: ['convert-from', 'organize'],
    icon: FileSpreadsheet,
    badge: 'XLSX & CSV',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    keywords: ['pdf to excel', 'convert pdf to excel', 'pdf to xlsx', 'pdf to csv', 'bank statement to excel', 'pdf table extractor', 'extract tables from pdf', 'free pdf to excel converter', 'pdf to spreadsheet'],
  },
  {
    id: 'compress-pdf-to-300kb',
    name: 'Compress PDF to 300KB',
    slug: '/pdf/compress-to-300kb',
    desc: 'Target 300KB compressor for UPSC OTR, State PSC forms & judicial e-filing.',
    category: 'pdf',
    tags: ['compress', 'exam'],
    icon: Minimize2,
    badge: 'UPSC 300KB',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
    keywords: ['compress pdf to 300kb', '300kb', 'upsc otr', 'court e filing', 'sarkari'],
  },
  {
    id: 'compress-pdf-to-500kb',
    name: 'Compress PDF to 500KB',
    slug: '/pdf/compress-to-500kb',
    desc: 'Target 500KB compressor for Passport Sewa, High Courts & university portal submissions.',
    category: 'pdf',
    tags: ['compress', 'exam'],
    icon: Minimize2,
    badge: 'Passport 500KB',
    colorClass: 'text-purple-600',
    iconBgClass: 'bg-purple-50 text-purple-600 border-purple-100 group-hover:bg-purple-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-purple-600',
    badgeStyle: 'bg-purple-50 text-purple-700 border-purple-200',
    keywords: ['compress pdf to 500kb', '500kb', 'passport sewa', 'court filing', 'admission'],
  },
  {
    id: 'sbi-po-photo-resizer',
    name: 'SBI PO & Clerk Photo Resizer',
    slug: '/tools/ibps-sbi-photo-resizer',
    desc: 'SBI PO, Clerk & Junior Associate photo (20-50KB) and signature (10-20KB) resizer.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: UserCheck,
    badge: 'SBI PO',
    colorClass: 'text-blue-600',
    iconBgClass: 'bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-blue-600',
    badgeStyle: 'bg-blue-50 text-blue-700 border-blue-200',
    keywords: ['sbi', 'sbi po', 'sbi clerk', 'junior associate', 'state bank of india'],
  },
  {
    id: 'cuet-photo-resizer',
    name: 'CUET NTA Photo & Sign Resizer',
    slug: '/tools/jee-cuet-photo-resizer',
    desc: 'CUET UG/PG 10-200KB photo & signature resizer with date of photograph stamp.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: UserCheck,
    badge: 'CUET NTA',
    colorClass: 'text-teal-600',
    iconBgClass: 'bg-teal-50 text-teal-600 border-teal-100 group-hover:bg-teal-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-teal-600',
    badgeStyle: 'bg-teal-50 text-teal-700 border-teal-200',
    keywords: ['cuet', 'cuet ug', 'cuet pg', 'nta', 'entrance', 'university admission'],
  },
  {
    id: 'clean-black-white-signature',
    name: 'Clean B&W Signature Paper Cleaner',
    slug: '/tools/clean-black-white-signature',
    desc: 'Wipe away mobile shadows, paper tint & desk yellowing into crisp black ink on pure white.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: Stamp,
    badge: 'Magic B&W',
    colorClass: 'text-slate-800',
    iconBgClass: 'bg-slate-100 text-slate-800 border-slate-200 group-hover:bg-slate-900 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-slate-900',
    badgeStyle: 'bg-slate-100 text-slate-800 border-slate-200',
    keywords: ['clean signature', 'remove paper shadow', 'black and white signature', 'magic signature cleaner'],
  },
  {
    id: 'gate-signature-resizer',
    name: 'IIT GATE Signature Resizer',
    slug: '/tools/gate-signature-resizer',
    desc: 'IIT GATE GOAPS 560x160 px signature format under 80KB with aspect ratio 3.5:1.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: Stamp,
    badge: 'GATE 560x160',
    colorClass: 'text-amber-600',
    iconBgClass: 'bg-amber-50 text-amber-600 border-amber-100 group-hover:bg-amber-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-amber-600',
    badgeStyle: 'bg-amber-50 text-amber-700 border-amber-200',
    keywords: ['gate signature resizer', '560x160', 'goaps', 'iit gate', 'gate exam'],
  },
  {
    id: 'photo-signature-joiner',
    name: 'Photo & Signature Joiner Online',
    slug: '/tools/photo-signature-joiner',
    desc: 'Combine candidate photograph and signature vertically into 1 single image for online forms.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: Layers,
    badge: 'Joiner',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    keywords: ['photo signature joiner', 'merge photo and signature', 'combine photo and sign', 'uti photo sign joiner'],
  },
  {
    id: 'bpsc-photo-resizer',
    name: 'BPSC Photo & Signature Resizer',
    slug: '/tools/bpsc-photo-resizer',
    desc: 'Bihar Public Service Commission 25KB photo & 15KB signature resizer for Bihar Teacher & CCE.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: UserCheck,
    badge: 'BPSC 25KB',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
    keywords: ['bpsc photo resizer', 'bpsc signature resize', 'bihar teacher photo size', 'bpsc tre'],
  },
  {
    id: 'mpsc-photo-resizer',
    name: 'MPSC Photo & Signature Resizer',
    slug: '/tools/mpsc-photo-resizer',
    desc: 'Maharashtra PSC 50KB photo & signature resizer for Mahagovt online recruitment.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: UserCheck,
    badge: 'MPSC 50KB',
    colorClass: 'text-orange-600',
    iconBgClass: 'bg-orange-50 text-orange-600 border-orange-100 group-hover:bg-orange-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-orange-600',
    badgeStyle: 'bg-orange-50 text-orange-700 border-orange-200',
    keywords: ['mpsc photo resizer', 'mpsc signature resize', 'maharashtra psc photo', 'mahagovt'],
  },
  {
    id: 'ctet-photo-signature-resizer',
    name: 'CTET Photo & Signature Resizer',
    slug: '/tools/ctet-photo-signature-resizer',
    desc: 'CBSE CTET 10-100KB photo (3.5x4.5 cm) & 3-30KB signature (3.5x1.5 cm) format.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: UserCheck,
    badge: 'CTET CBSE',
    colorClass: 'text-cyan-600',
    iconBgClass: 'bg-cyan-50 text-cyan-600 border-cyan-100 group-hover:bg-cyan-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-cyan-600',
    badgeStyle: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    keywords: ['ctet photo resizer', 'ctet signature resize', 'cbse ctet photo size', 'ctet form photo'],
  },
  {
    id: 'ssc-cgl-photo-signature-resizer',
    name: 'SSC CGL Photo & Sign Resizer',
    slug: '/tools/ssc-photo-resizer',
    desc: 'SSC CGL, CHSL, MTS & GD Constable 20-50KB photo and 10-20KB signature resizer.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: UserCheck,
    badge: 'SSC CGL',
    colorClass: 'text-red-600',
    iconBgClass: 'bg-red-50 text-red-600 border-red-100 group-hover:bg-red-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-red-600',
    badgeStyle: 'bg-red-50 text-red-700 border-red-200',
    keywords: ['ssc cgl photo resizer', 'ssc chsl photo signature', 'ssc mts photo resize', 'ssc gd'],
  },
  {
    id: 'upsc-otr-photo-resizer',
    name: 'UPSC OTR Photo & Sign Resizer',
    slug: '/tools/upsc-photo-resizer',
    desc: 'UPSC One Time Registration (OTR) 350x350 px photo (20-300KB) and signature.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: UserCheck,
    badge: 'UPSC OTR',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    keywords: ['upsc otr photo resizer', 'upsc 350x350', 'upsc signature resize', 'upsc civil services'],
  },
  {
    id: 'jee-cuet-photo-resizer',
    name: 'JEE & CUET NTA Photo Resizer',
    slug: '/tools/jee-cuet-photo-resizer',
    desc: 'NTA official 10-200KB photo with date stamp and 4-30KB signature for JEE & CUET.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: UserCheck,
    badge: 'NTA Official',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    keywords: ['jee photo resizer', 'cuet photo resizer', 'nta photo date of taking stamp', 'jee main'],
  },
  {
    id: 'instagram-caption-copier',
    name: 'Instagram Caption & Bio Formatter',
    slug: '/social/instagram-caption-copier',
    desc: 'Format clean line breaks, invisible spaces & aesthetic bio captions for Instagram & TikTok.',
    category: 'social',
    tags: ['social', 'utility'],
    icon: MessageSquare,
    badge: 'IG Bio',
    colorClass: 'text-pink-600',
    iconBgClass: 'bg-pink-50 text-pink-600 border-pink-100 group-hover:bg-pink-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-pink-600',
    badgeStyle: 'bg-pink-50 text-pink-700 border-pink-200',
    keywords: ['instagram caption', 'clean line breaks', 'invisible space instagram', 'ig bio font', 'aesthetic captions'],
  },
  {
    id: 'youtube-thumbnail-downloader',
    name: 'YouTube Thumbnail Downloader (1080p Full HD)',
    slug: '/social/youtube-thumbnail-downloader',
    desc: 'Download YouTube video cover photos and thumbnails in 1080p Full HD MaxRes, 640p HD, and 480p HQ.',
    category: 'social',
    tags: ['social'],
    icon: Video,
    badge: '1080p Full HD',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
    keywords: [
      'youtube thumbnail downloader',
      'youtube thumbnail download',
      'download youtube thumbnail',
      'youtube photo download',
      'youtube cover download',
      'download youtube thumbnail full hd 1080p'
    ],
  },
  {
    id: 'mask-aadhaar',
    name: 'Mask Aadhaar Card (Hide First 8 Digits)',
    slug: '/pdf/mask-aadhaar',
    desc: 'Mask first 8 digits of Aadhaar (XXXX-XXXX-1234) offline for KYC, banks & hotels.',
    category: 'pdf',
    tags: ['edit-security', 'exam'],
    icon: ShieldCheck,
    badge: 'UIDAI & RBI',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    keywords: ['mask aadhaar', 'masked aadhaar', 'hide aadhaar digits', 'aadhaar kyc offline'],
  },
  {
    id: 'habit-tracker-planner',
    name: 'Printable Habit Tracker & Goal Planner PDF',
    slug: '/pdf/habit-tracker-planner',
    desc: 'Design 30-day habit planners, New Year resolution sheets & daily routines in print-ready vector A4 PDF.',
    category: 'pdf',
    tags: ['organize'],
    icon: Calendar,
    badge: 'Printable A4',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    keywords: ['habit tracker', 'printable habit tracker', 'new year resolution', 'planner pdf', 'daily goal sheet'],
  },
  {
    id: 'polaroid-maker',
    name: 'Polaroid & Vintage Memory Card Maker',
    slug: '/image/polaroid-maker',
    desc: 'Turn couple photos & memories into vintage Polaroid cards with handwritten captions & date stamps.',
    category: 'image',
    tags: ['image'],
    icon: Camera,
    badge: 'Valentine Ready',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
    keywords: ['polaroid maker', 'vintage photo card', 'valentine card', 'couple photo frame', 'photobooth strip'],
  },
  {
    id: 'greeting-card-maker',
    name: 'Printable Greeting & Love Card Maker',
    slug: '/image/greeting-card-maker',
    desc: 'Design romantic love cards, anniversary vows & birthday greetings with personal photos. Export A4 bi-fold PDF & 300 DPI PNG.',
    category: 'image',
    tags: ['image'],
    icon: Heart,
    badge: 'Printable A4',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
    keywords: [
      'greeting card maker',
      'printable greeting card',
      'love card maker',
      'anniversary card maker',
      'birthday card printable',
      'folding card a4',
      'bifold card template'
    ],
  },
  {
    id: 'visa-photo-maker',
    name: 'Visa & Passport Photo Maker (2x2")',
    slug: '/image/visa-photo-maker',
    desc: 'Official photos for US DS-160 (2x2"), Schengen, UK & Canada with biometric oval guide & 4x6 print sheet.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: UserCheck,
    badge: 'US DS-160',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    keywords: ['visa photo', 'passport photo 2x2', 'ds 160 photo', 'schengen photo 35x45'],
  },
  {
    id: 'redact-pdf',
    name: 'Permanently Redact PDF (Zero-Leak)',
    slug: '/pdf/redact',
    desc: 'Permanent blackout tool that burns pixels directly into canvas to eliminate text underneath.',
    category: 'pdf',
    tags: ['edit-security'],
    icon: Eraser,
    badge: 'Zero-Leak',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
    keywords: ['redact pdf', 'black out pdf', 'hide text in pdf', 'permanent redaction'],
  },
  {
    id: 'combine-marksheets',
    name: 'Combine Marksheets under 500KB',
    slug: '/pdf/combine-marksheets',
    desc: 'Merge 10th, 12th & Degree marksheets into 1 uniform A4 PDF strictly under 500KB or 300KB.',
    category: 'pdf',
    tags: ['organize', 'compress', 'exam'],
    icon: GraduationCap,
    badge: 'College Ready',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    keywords: ['combine marksheets', 'merge marksheets under 500kb', 'du admission pdf', 'neet marksheet merge'],
  },
  {
    id: 'invoice-generator',
    name: 'Free Invoice & HRA Rent Receipt Maker',
    slug: '/utility/invoice-generator',
    desc: 'Generate professional invoices and Section 10(13A) HRA rent receipts with instant PDF download.',
    category: 'utility',
    tags: ['utility'],
    icon: Receipt,
    badge: 'Zero Sign-Up',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    keywords: ['free invoice generator', 'rent receipt for hra', 'landlord pan rent receipt', 'freelance invoice'],
  },
  {
    id: 'keynote-to-powerpoint',
    name: 'Apple Keynote to PDF & Slides (.key)',
    slug: '/utility/keynote-to-powerpoint',
    desc: 'Open and convert Apple Keynote (.key) presentations on Windows, Android & Linux.',
    category: 'utility',
    tags: ['utility', 'convert-to'],
    icon: Presentation,
    badge: 'Keynote .key',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    keywords: ['keynote to pdf', 'convert key to pptx', 'open keynote on windows', 'apple keynote online'],
  },
  {
    id: 'metadata-remover',
    name: 'PDF & EXIF Metadata Remover',
    slug: '/utility/metadata-remover',
    desc: 'Scrub hidden camera EXIF, GPS location, author name & software tags from PDFs and images.',
    category: 'utility',
    tags: ['utility', 'edit-security'],
    icon: EyeOff,
    badge: 'Privacy Scrub',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    keywords: ['remove metadata from pdf', 'strip exif data', 'remove gps from photo', 'clear author from pdf'],
  },
  {
    id: 'aadhaar-card-print',
    name: 'Aadhaar Card Print Size & Cropper (8.56 × 5.4 cm)',
    slug: '/tools/aadhaar-card-print',
    desc: 'Exact official dimensions (8.56 × 5.40 cm / 3.37 × 2.125 in). Crop & print e-Aadhaar PDF on A4 sheet & PVC card.',
    category: 'utility',
    tags: ['utility', 'exam'],
    icon: Printer,
    badge: '8.56x5.4 cm',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
    keywords: [
      'aadhaar card print size',
      'eaadhaar pdf cropper',
      'aadhar card size in cm',
      'aadhar card size in inch',
      'aadhaar card crop to wallet size',
      'crop eaadhaar front and back on a4',
      'aadhar card pvc size in cm',
      'print eaadhaar pdf layout a4',
      'pocket aadhaar card size'
    ],
  },
  {
    id: 'ssc-photo-resizer',
    name: 'SSC Photo Resizer (20 to 50KB)',
    slug: '/tools/ssc-photo-resizer',
    desc: 'Resize SSC CGL, CHSL, MTS photo (3.5x4.5cm, 20-50KB) with Name & Date stamp.',
    category: 'image',
    tags: ['image', 'compress', 'exam'],
    icon: UserCheck,
    badge: 'SSC 20-50KB',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'signature-resizer-10-to-20kb',
    name: 'Signature Resizer 10 to 20KB',
    slug: '/tools/signature-resizer-10-to-20kb',
    desc: 'Resize signature to 10KB-20KB for govt job portals with Magic B&W cleanup.',
    category: 'image',
    tags: ['image', 'compress', 'exam'],
    icon: Stamp,
    badge: '10-20KB Sig',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'upsc-photo-resizer',
    name: 'UPSC Photo & Signature Resizer',
    slug: '/tools/upsc-photo-resizer',
    desc: 'Resize UPSC IAS, CDS, NDA photo (350x350 px, 20-300KB) with Name & Date stamp.',
    category: 'image',
    tags: ['image', 'compress', 'exam'],
    icon: UserCheck,
    badge: 'UPSC OTR',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'railway-rrb-photo-resizer',
    name: 'Railway RRB Photo Resizer (20 to 50KB)',
    slug: '/tools/rrb-railway-photo-resizer',
    desc: 'Resize photo (320x240 px, 20-50KB) for RRB NTPC, Group D, ALP, and Technician.',
    category: 'image',
    tags: ['image', 'compress', 'exam'],
    icon: UserCheck,
    badge: 'RRB 20-50KB',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'ibps-photo-resizer',
    name: 'IBPS / SBI PO Photo Resizer (20 to 50KB)',
    slug: '/tools/ibps-sbi-photo-resizer',
    desc: 'Format passport photos to 200x230 px (20-50KB) for IBPS PO, Clerk, and SBI.',
    category: 'image',
    tags: ['image', 'compress', 'exam'],
    icon: UserCheck,
    badge: 'IBPS 20-50KB',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'jee-photo-resizer',
    name: 'JEE / CUET Photo Resizer (10 to 200KB)',
    slug: '/tools/jee-cuet-photo-resizer',
    desc: 'Format passport photo (3.5x4.5cm, 10-200KB, 80% face) with DOP stamp for NTA JEE & CUET.',
    category: 'image',
    tags: ['image', 'compress', 'exam'],
    icon: UserCheck,
    badge: 'JEE & CUET',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'webp-to-jpg',
    name: 'WebP to JPG Converter',
    slug: '/image/webp-to-jpg',
    desc: 'Bulk convert Google WebP images to high quality JPG with custom background fill.',
    category: 'image',
    tags: ['image', 'convert-to'],
    icon: FileImage,
    badge: 'High Traffic',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'jpg-to-webp',
    name: 'JPG to WebP Converter',
    slug: '/image/jpg-to-webp',
    desc: 'Convert JPG/PNG to next-gen WebP to shrink image size up to 80% for web speed.',
    category: 'image',
    tags: ['image', 'compress', 'convert-to'],
    icon: Zap,
    badge: 'Core Vitals',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'compress-pdf-to-100kb',
    name: 'Compress PDF to 100KB',
    slug: '/pdf/compress-to-100kb',
    desc: 'Reduce PDF document file size under 100KB for government and sarkari exam portals.',
    category: 'pdf',
    tags: ['compress', 'exam'],
    icon: Minimize2,
    badge: 'Target 100KB',
    colorClass: 'text-blue-600',
    iconBgClass: 'bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-blue-600',
    badgeStyle: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    id: 'compress-pdf-to-1mb',
    name: 'Compress PDF to 1MB',
    slug: '/pdf/compress-to-1mb',
    desc: 'Compress large multi-page PDF documents under 1MB for email attachments and uploads.',
    category: 'pdf',
    tags: ['compress'],
    icon: Minimize2,
    badge: 'Target 1MB',
    colorClass: 'text-blue-600',
    iconBgClass: 'bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-blue-600',
    badgeStyle: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    id: 'electricity-bill-calculator',
    name: 'Electricity Bill Calculator',
    slug: '/utility/electricity-bill-calculator',
    desc: 'Calculate monthly electricity bill with state tariff slabs (MSEDCL, Delhi BSES, UPPCL, BESCOM) & appliances.',
    category: 'utility',
    tags: ['utility'],
    icon: Calculator,
    badge: 'State Slabs',
    colorClass: 'text-amber-600',
    iconBgClass: 'bg-amber-50 text-amber-600 border-amber-100 group-hover:bg-amber-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-amber-600',
    badgeStyle: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    id: 'url-encoder-decoder',
    name: 'URL Encoder & Decoder',
    slug: '/utility/url-encoder-decoder',
    desc: 'Encode, decode URLs and URI query strings with RFC 3986 support and query parameter inspector.',
    category: 'utility',
    tags: ['utility'],
    icon: Code2,
    badge: 'RFC 3986',
    colorClass: 'text-violet-600',
    iconBgClass: 'bg-violet-50 text-violet-600 border-violet-100 group-hover:bg-violet-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-violet-600',
    badgeStyle: 'bg-violet-50 text-violet-700 border-violet-200',
  },
  {
    id: 'hash-generator',
    name: 'Hash Generator (MD5 / SHA-256)',
    slug: '/utility/hash-generator',
    desc: 'Generate MD5, SHA-1, SHA-256, SHA-512 hashes for text and binary files in real-time.',
    category: 'utility',
    tags: ['utility'],
    icon: Hash,
    badge: 'Checksum',
    colorClass: 'text-slate-600',
    iconBgClass: 'bg-slate-50 text-slate-600 border-slate-100 group-hover:bg-slate-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-slate-600',
    badgeStyle: 'bg-slate-50 text-slate-700 border-slate-200',
  },
  {
    id: 'neet-photo-resizer',
    name: 'NEET Photo Resizer (Passport & Postcard)',
    slug: '/tools/neet-photo-resizer',
    desc: 'Format NEET UG passport (10-200KB) & postcard 4"x6" photo with Name & DOP.',
    category: 'image',
    tags: ['image', 'compress', 'exam'],
    icon: UserCheck,
    badge: 'NEET UG',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'photo-name-date-generator',
    name: 'Photo Name & Date Stamp Generator',
    slug: '/tools/photo-name-date-generator',
    desc: 'Add candidate name and date of photo (DOP) bar on passport photos online.',
    category: 'image',
    tags: ['image', 'exam'],
    icon: Calendar,
    badge: 'Name & Date',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'glassmorphism-generator',
    name: 'Glassmorphism CSS Generator',
    slug: '/utility/glassmorphism-generator',
    desc: 'Design beautiful frosted glass UI effects and generate CSS instantly.',
    category: 'utility',
    tags: ['utility'],
    icon: Hexagon,
    badge: 'UI Tool',
    colorClass: 'text-teal-600',
    iconBgClass: 'bg-teal-50 text-teal-600 border-teal-100 group-hover:bg-teal-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-teal-600',
    badgeStyle: 'bg-teal-50 text-teal-700 border-teal-200',
  },
  {
    id: 'color-palette-extractor',
    name: 'Image Color Picker & Palette',
    slug: '/image/color-palette-extractor',
    desc: 'Extract beautiful color palettes and pick exact HEX pixel colors from any image.',
    category: 'image',
    tags: ['image', 'utility'],
    icon: Palette,
    badge: 'Design',
    colorClass: 'text-fuchsia-600',
    iconBgClass: 'bg-fuchsia-50 text-fuchsia-600 border-fuchsia-100 group-hover:bg-fuchsia-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-fuchsia-600',
    badgeStyle: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
  },
  {
    id: 'text-to-speech',
    name: 'Free Text to Speech (TTS) Audio',
    slug: '/utility/text-to-speech',
    desc: 'Convert text to natural-sounding human AI voices instantly with zero limits.',
    category: 'utility',
    tags: ['utility'],
    icon: Volume2,
    badge: 'No Limit',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'pomodoro-timer',
    name: 'Pomodoro Timer & Study Clock',
    slug: '/utility/pomodoro-timer',
    desc: 'Boost focus with an aesthetic 25-minute Pomodoro timer, short breaks, and long breaks.',
    category: 'utility',
    tags: ['utility'],
    icon: Brain,
    badge: 'Focus',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'epf-calculator',
    name: 'EPF / PF Balance Growth Calculator',
    slug: '/utility/epf-calculator',
    desc: 'EPFO 8.25% retirement maturity calculator with employee + employer breakdown schedule.',
    category: 'utility',
    tags: ['utility'],
    icon: Coins,
    badge: 'EPFO 8.25%',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'whatsapp-direct-chat',
    name: 'WhatsApp Direct Chat Launcher',
    slug: '/social/whatsapp-direct-chat',
    desc: 'Send WhatsApp messages without saving numbers to phonebook + instant QR code scanner.',
    category: 'social',
    tags: ['social', 'utility'],
    icon: MessageSquare,
    badge: 'wa.me Direct',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'age-calculator',
    name: 'Age Calculator & Birthday Countdown',
    slug: '/utility/age-calculator',
    desc: 'Exact age in years, months, days, seconds, live birthday timer, and zodiac sign.',
    category: 'utility',
    tags: ['utility'],
    icon: Calendar,
    badge: '#1 Trending',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'percentage-calculator',
    name: 'Percentage Calculator',
    slug: '/utility/percentage-calculator',
    desc: '% of number, % increase/decrease, X is % of Y, shopping discount & exam marks.',
    category: 'utility',
    tags: ['utility'],
    icon: Percent,
    badge: 'Most Popular',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    id: 'cgpa-to-percentage',
    name: 'CGPA to Percentage Converter',
    slug: '/utility/cgpa-to-percentage',
    desc: 'Convert CGPA to percentage for CBSE, Mumbai Univ, VTU, DU & SGPA accumulator.',
    category: 'utility',
    tags: ['utility'],
    icon: GraduationCap,
    badge: 'University',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'pages-to-word',
    name: 'Pages to Word',
    slug: '/utility/pages-to-word',
    desc: 'Convert Apple Pages (.pages) to editable Word DOCX.',
    category: 'utility',
    tags: ['utility', 'convert-from'],
    icon: FileText,
    badge: 'Apple Pages',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  {
    id: 'word-to-pages',
    name: 'Word to Pages Converter',
    slug: '/utility/word-to-pages',
    desc: 'Convert Word DOCX to Apple Pages (.pages) format free online.',
    category: 'utility',
    tags: ['utility', 'convert-to'],
    icon: FileCode,
    badge: 'To Pages',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-blue-50 text-blue-700 border-blue-200',
    keywords: [
      'word to pages',
      'word to pages converter',
      'docx to pages',
      'convert word to pages',
      'doc to pages',
      'docx to pages converter',
      'convert docx to pages'
    ],
  },
  {
    id: 'numbers-to-excel',
    name: 'Numbers to Excel',
    slug: '/utility/numbers-to-excel',
    desc: 'Convert Apple Numbers (.numbers) to Excel (.xlsx).',
    category: 'utility',
    tags: ['utility', 'convert-from'],
    icon: Table,
    badge: 'Spreadsheet',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'excel-to-numbers',
    name: 'Excel to Numbers',
    slug: '/utility/excel-to-numbers',
    desc: 'Convert Excel spreadsheets to Apple Numbers format.',
    category: 'utility',
    tags: ['utility', 'convert-to'],
    icon: Table,
    badge: 'To Numbers',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-green-50 text-green-700 border-green-200',
  },
  {
    id: 'word-counter',
    name: 'Word & Character Counter',
    slug: '/utility/word-counter',
    desc: 'Live word, character count, social media limits, reading time, and SEO density.',
    category: 'utility',
    tags: ['utility'],
    icon: Type,
    badge: 'Pro Analyzer',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'typing-speed-test',
    name: 'Typing Speed Test (WPM)',
    slug: '/utility/typing-speed-test',
    desc: 'Test your typing WPM, accuracy %, CPM & share your score card on WhatsApp.',
    category: 'utility',
    tags: ['utility'],
    icon: Zap,
    badge: 'Viral WPM',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'fancy-text-generator',
    name: 'Fancy Text Generator',
    slug: '/utility/fancy-text-generator',
    desc: '30+ stylish Unicode fonts, gothic, cursive, bold & gaming tags for IG bio.',
    category: 'utility',
    tags: ['utility'],
    icon: Sparkles,
    badge: '30+ Styles',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-purple-50 text-purple-700 border-purple-200',
  },
  {
    id: 'password-generator',
    name: 'Password Generator & Strength Meter',
    slug: '/utility/password-generator',
    desc: 'Generate strong random passwords & memorable passphrases 100% offline.',
    category: 'utility',
    tags: ['utility'],
    icon: Lock,
    badge: '100% Offline',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'number-to-words',
    name: 'Number to Words (Cheque & Invoice)',
    slug: '/utility/number-to-words',
    desc: 'Convert numbers into words for cheques (Millions/Billions & Lakhs/Crores).',
    category: 'utility',
    tags: ['utility'],
    icon: DollarSign,
    badge: 'Cheque Ready',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    id: 'emi-calculator',
    name: 'EMI Loan Calculator',
    slug: '/utility/emi-calculator',
    desc: 'Calculate home loan, car loan & personal loan monthly EMI with amortization schedule.',
    category: 'utility',
    tags: ['utility'],
    icon: Calculator,
    badge: 'Loan Math',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'bike-emi-calculator',
    name: 'Bike Loan EMI Calculator',
    slug: '/utility/bike-emi-calculator',
    desc: 'Two-wheeler EMI from on-road price, down payment, rate and tenure.',
    category: 'utility',
    tags: ['utility'],
    icon: Calculator,
    badge: 'Bike Finance',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'income-tax-calculator',
    name: 'Income Tax Calculator (Old vs New)',
    slug: '/utility/income-tax-calculator',
    desc: 'Compare Old vs New Tax Regime for FY 2026-27 with 80C & HRA deductions.',
    category: 'utility',
    tags: ['utility'],
    icon: DollarSign,
    badge: 'Tax Season',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    id: 'sip-calculator',
    name: 'SIP Mutual Fund Calculator',
    slug: '/utility/sip-calculator',
    desc: 'Calculate wealth compounding returns for monthly mutual fund SIP investments.',
    category: 'utility',
    tags: ['utility'],
    icon: Calculator,
    badge: 'Wealth Tool',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-teal-50 text-teal-700 border-teal-200',
  },
  {
    id: 'step-up-sip-calculator',
    name: 'Step-Up SIP Calculator',
    slug: '/utility/step-up-sip-calculator',
    desc: 'Raise your SIP by a fixed % every year and project the corpus growth.',
    category: 'utility',
    tags: ['utility'],
    icon: Calculator,
    badge: 'Step-Up Plan',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-teal-50 text-teal-700 border-teal-200',
  },
  {
    id: 'salary-calculator',
    name: 'CTC to In-Hand Salary Calculator',
    slug: '/utility/salary-calculator',
    desc: 'Calculate monthly take-home salary after EPF, Professional Tax & TDS deductions.',
    category: 'utility',
    tags: ['utility'],
    icon: DollarSign,
    badge: 'In-Hand Pay',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'gst-calculator',
    name: 'GST Tax Calculator',
    slug: '/utility/gst-calculator',
    desc: 'Add GST or Remove GST for 5%, 12%, 18%, 28% slabs with CGST/SGST split.',
    category: 'utility',
    tags: ['utility'],
    icon: Percent,
    badge: 'B2B Tax',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'bmi-calculator',
    name: 'BMI & Ideal Weight Calculator',
    slug: '/utility/bmi-calculator',
    desc: 'Calculate Body Mass Index (BMI) & target healthy ideal weight range for adults.',
    category: 'utility',
    tags: ['utility'],
    icon: Zap,
    badge: 'Health Tool',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'case-converter',
    name: 'Text Case Converter',
    slug: '/utility/case-converter',
    desc: 'UPPERCASE, lowercase, Title Case, camelCase, snake_case & kebab-case formatting.',
    category: 'utility',
    tags: ['utility'],
    icon: Type,
    badge: 'Writing',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  // --- NEW FEATURE TOOLS ---
  {
    id: 'crop-image',
    name: 'Image Cropper & Aspect Ratio',
    slug: '/image/crop',
    desc: 'Crop photos to exact ratios (1:1, 16:9, 4:3, 9:16), rotate & flip 100% locally.',
    category: 'image',
    tags: ['image'],
    icon: CropIcon,
    badge: 'New Studio',
    colorClass: 'text-sky-600',
    iconBgClass: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-sky-600',
    badgeStyle: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'page-numbers',
    name: 'PDF Page Numberer',
    slug: '/pdf/page-numbers',
    desc: 'Add clean Page X of Y numbers and footers to all PDF pages.',
    category: 'pdf',
    tags: ['organize', 'edit-security'],
    icon: Hash,
    badge: 'New Tool',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'base64-tool',
    name: 'Base64 Encoder & Decoder',
    slug: '/utility/base64',
    desc: 'Convert files/images to Data URLs, HTML img tags, or decode Base64 back to file.',
    category: 'utility',
    tags: ['utility'],
    icon: Code2,
    badge: 'New Tool',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'markdown-editor',
    name: 'Markdown Live Editor & PDF',
    slug: '/utility/markdown-editor',
    desc: 'Write Markdown with real-time preview, HTML export, and 1-click PDF printing.',
    category: 'utility',
    tags: ['utility'],
    icon: FileText,
    badge: 'New Suite',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'svg-converter',
    name: 'SVG Vector to PNG / JPG',
    slug: '/image/svg-converter',
    desc: 'Convert SVG vector graphics to 2x/4x high-res PNG cutouts or JPG images.',
    category: 'image',
    tags: ['image'],
    icon: FileCode,
    badge: 'New Converter',
    colorClass: 'text-sky-600',
    iconBgClass: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-sky-600',
    badgeStyle: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  // --- PDF TOOLS (iLovePDF Style Red Theme) ---
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    slug: '/pdf/merge',
    desc: 'Combine multiple PDF files into one single document.',
    category: 'pdf',
    tags: ['organize', 'convert-to'],
    icon: Combine,
    badge: 'Popular',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'split-pdf',
    name: 'Split PDF',
    slug: '/pdf/split',
    desc: 'Separate one page or ranges into independent PDF files.',
    category: 'pdf',
    tags: ['organize'],
    icon: Split,
    badge: 'Essential',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'compress-pdf',
    name: 'Compress PDF',
    slug: '/pdf/compress',
    desc: 'Reduce PDF file size while keeping high quality.',
    category: 'pdf',
    tags: ['compress'],
    icon: Minimize2,
    badge: 'Most Used',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'compress-to-200kb',
    name: 'Compress to 200KB',
    slug: '/pdf/compress-to-200kb',
    desc: 'Shrink PDFs under 200KB for official form uploads.',
    category: 'pdf',
    tags: ['compress'],
    icon: Minimize2,
    badge: 'Form Preset',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'edit-pdf',
    name: 'Edit PDF Online',
    slug: '/pdf/edit',
    desc: 'Draw, add text, whiteout content, & sign documents.',
    category: 'pdf',
    tags: ['edit-security'],
    icon: Edit3,
    badge: 'Interactive',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'organize-pdf',
    name: 'Organize PDF',
    slug: '/pdf/organize',
    desc: 'Rotate, reorder, & delete pages visually.',
    category: 'pdf',
    tags: ['organize'],
    icon: Grid,
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
  },
  {
    id: 'pdf-ocr',
    name: 'PDF OCR Extractor',
    slug: '/pdf/ocr',
    desc: 'Extract editable text from scanned PDFs via AI OCR.',
    category: 'pdf',
    tags: ['convert-from'],
    icon: FileCheck,
    badge: 'AI Wasm',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'watermark-pdf',
    name: 'Watermark PDF',
    slug: '/pdf/watermark',
    desc: 'Add custom text overlays to protect PDF pages.',
    category: 'pdf',
    tags: ['edit-security'],
    icon: Stamp,
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
  },
  {
    id: 'protect-pdf',
    name: 'Password Protect PDF',
    slug: '/pdf/protect',
    desc: 'Encrypt PDF files with strong password protection.',
    category: 'pdf',
    tags: ['edit-security'],
    icon: Lock,
    badge: 'Secure',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'remove-password',
    name: 'Remove PDF Password',
    slug: '/pdf/remove-password',
    desc: 'Unlock and remove password from protected PDF files.',
    category: 'pdf',
    tags: ['edit-security'],
    icon: Unlock,
    badge: 'Unlock',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'pdf-to-image',
    name: 'PDF to JPG / PNG',
    slug: '/pdf/to-image',
    desc: 'Export PDF pages as crisp images.',
    category: 'pdf',
    tags: ['convert-from'],
    icon: FileImage,
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
  },
  {
    id: 'pdf-to-word',
    name: 'PDF to Word (DOCX)',
    slug: '/pdf/pdf-to-word',
    desc: 'Convert PDF to editable Word document 100% privately.',
    category: 'pdf',
    tags: ['convert-from'],
    icon: FileText,
    badge: 'Popular',
    colorClass: 'text-blue-600',
    iconBgClass: 'bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-blue-600',
    badgeStyle: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    id: 'pdf-to-azw3',
    name: 'PDF to AZW3 (Kindle)',
    slug: '/pdf/pdf-to-azw3',
    desc: 'Convert PDF to reflowable Kindle eBook (AZW3 & EPUB).',
    category: 'pdf',
    tags: ['convert-from'],
    icon: BookOpen,
    badge: 'Kindle KF8',
    colorClass: 'text-amber-600',
    iconBgClass: 'bg-amber-50 text-amber-600 border-amber-100 group-hover:bg-amber-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-amber-600',
    badgeStyle: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    id: 'word-to-pdf',
    name: 'Word to PDF',
    slug: '/pdf/word-to-pdf',
    desc: 'Convert Word (.docx) documents to high-precision PDF.',
    category: 'pdf',
    tags: ['convert-to'],
    icon: FileCode,
    badge: 'DOCX',
    colorClass: 'text-rose-600',
    iconBgClass: 'bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-rose-600',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
  },

  // --- IMAGE TOOLS (Sky Blue Theme) ---
  {
    id: 'pics-to-pdf',
    name: 'Pics to PDF (JPG / PNG to PDF)',
    slug: '/image/pics-to-pdf',
    desc: 'Convert JPG, PNG, photos & camera scans into a single clean PDF.',
    category: 'image',
    tags: ['convert-to', 'image'],
    icon: Camera,
    badge: 'Popular',
    colorClass: 'text-sky-600',
    iconBgClass: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-sky-600',
    badgeStyle: 'bg-sky-50 text-sky-700 border-sky-200',
    keywords: [
      'jpg to pdf',
      'jpeg to pdf',
      'png to pdf',
      'image to pdf',
      'images to pdf',
      'photo to pdf',
      'photos to pdf',
      'pic to pdf',
      'pics to pdf',
      'picture to pdf',
      'pictures to pdf',
      'convert photo to pdf',
      'convert jpg to pdf',
      'convert png to pdf',
      'jpg2pdf',
      'png2pdf',
      'jpeg2pdf',
      'scan to pdf',
      'camera to pdf',
      'heic to pdf',
      'webp to pdf',
      'photo pdf',
      'jpg pdf',
      'png pdf',
    ],
  },
  {
    id: 'png-to-jpg',
    name: 'PNG to JPG Converter',
    slug: '/image/png-to-jpg',
    desc: 'Bulk convert PNG images to JPG with custom background.',
    category: 'image',
    tags: ['image'],
    icon: FileImage,
    badge: 'Bulk',
    colorClass: 'text-sky-600',
    iconBgClass: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-sky-600',
    badgeStyle: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'jpg-to-png',
    name: 'JPG to PNG Converter',
    slug: '/image/jpg-to-png',
    desc: 'Lossless quality conversion from JPG to PNG.',
    category: 'image',
    tags: ['image'],
    icon: FileImage,
    colorClass: 'text-sky-600',
    iconBgClass: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-sky-600',
  },
  {
    id: 'compress-image',
    name: 'Compress Image (Target KB)',
    slug: '/image/compress',
    desc: 'Target size compression (<20KB, <50KB, <100KB).',
    category: 'image',
    tags: ['compress', 'image'],
    icon: Minimize2,
    badge: 'Target KB',
    colorClass: 'text-sky-600',
    iconBgClass: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-sky-600',
    badgeStyle: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'compress-image-20kb',
    name: 'Compress Image to 20KB',
    slug: '/image/compress-to-20kb',
    desc: 'Shrink signature and photo under 20KB for govt portals.',
    category: 'image',
    tags: ['compress', 'image', 'exam'],
    icon: Minimize2,
    badge: '20KB',
    colorClass: 'text-sky-600',
    iconBgClass: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-sky-600',
    badgeStyle: 'bg-sky-50 text-sky-700 border-sky-200',
    keywords: ['compress image to 20kb', 'signature 20kb', 'photo 20kb', 'compress to 20kb'],
  },
  {
    id: 'compress-image-50kb',
    name: 'Compress Image to 50KB',
    slug: '/image/compress-to-50kb',
    desc: 'Shrink photo size under 50KB for online forms.',
    category: 'image',
    tags: ['compress', 'image'],
    icon: Minimize2,
    colorClass: 'text-sky-600',
    iconBgClass: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-sky-600',
  },
  {
    id: 'compress-image-100kb',
    name: 'Compress Image to 100KB',
    slug: '/image/compress-to-100kb',
    desc: 'Shrink photos under 100KB for identity verification.',
    category: 'image',
    tags: ['compress', 'image'],
    icon: Minimize2,
    colorClass: 'text-sky-600',
    iconBgClass: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-sky-600',
  },
  {
    id: 'passport-maker',
    name: 'Passport Photo Maker',
    slug: '/image/passport-maker',
    desc: 'Crop to exact US, UK, Schengen & India specs.',
    category: 'image',
    tags: ['image'],
    icon: UserCheck,
    badge: 'Presets',
    colorClass: 'text-sky-600',
    iconBgClass: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-sky-600',
    badgeStyle: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'remove-background',
    name: 'AI Background Remover',
    slug: '/image/remove-background',
    desc: 'Remove photo backgrounds 100% locally with AI.',
    category: 'image',
    tags: ['image'],
    icon: Scissors,
    badge: 'AI Wasm',
    colorClass: 'text-sky-600',
    iconBgClass: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-sky-600',
    badgeStyle: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'heic-converter',
    name: 'Apple HEIC to JPG',
    slug: '/image/convert-heic',
    desc: 'Convert iPhone HEIC photos to compatible JPGs.',
    category: 'image',
    tags: ['image'],
    icon: Smartphone,
    colorClass: 'text-sky-600',
    iconBgClass: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-sky-600',
  },
  {
    id: 'resize-image',
    name: 'Resize Image (Pixels / %)',
    slug: '/image/resize',
    desc: 'Resize image dimensions cleanly with aspect lock.',
    category: 'image',
    tags: ['image'],
    icon: Sliders,
    colorClass: 'text-sky-600',
    iconBgClass: 'bg-sky-50 text-sky-600 border-sky-100 group-hover:bg-sky-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-sky-600',
  },

  // --- DAILY UTILITIES (Emerald Theme) ---
  {
    id: 'qr-generator',
    name: 'QR Code Maker',
    slug: '/utility/qr-generator',
    desc: 'Generate custom vector QR codes with logo overlay.',
    category: 'utility',
    tags: ['utility'],
    icon: QrCode,
    badge: 'Custom',
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    slug: '/utility/json-formatter',
    desc: 'Beautify, minify, validate, and convert JSON to CSV.',
    category: 'utility',
    tags: ['utility'],
    icon: Code2,
    colorClass: 'text-emerald-600',
    iconBgClass: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-emerald-600',
  },

  // --- FLAGSHIP STUDIO (Indigo Theme) ---
  {
    id: 'studio-workspace',
    name: 'All-in-One Studio',
    slug: '/studio',
    desc: 'Universal web workstation for PDF, Image & document tools.',
    category: 'pdf',
    tags: ['organize', 'compress', 'convert-to', 'edit-security'],
    icon: Sparkles,
    badge: 'Full Suite',
    colorClass: 'text-indigo-600',
    iconBgClass: 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white',
    hoverTitleClass: 'group-hover:text-indigo-600',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
];

type CategoryFilter = 'all' | 'organize' | 'compress' | 'convert-to' | 'convert-from' | 'edit-security' | 'image' | 'utility' | 'social' | 'exam';

export function LandingToolGrid() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const filteredTools = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) {
      return activeFilter === 'all'
        ? ALL_TOOLS
        : ALL_TOOLS.filter((tool) => tool.tags.includes(activeFilter as any));
    }

    const matches = ALL_TOOLS.filter((tool) => matchTool(tool, q));
    return rankToolsForSearch(matches, q);
  }, [searchQuery, activeFilter]);

  const categoryCounts = useMemo(() => {
    return {
      all: ALL_TOOLS.length,
      organize: ALL_TOOLS.filter((t) => t.tags.includes('organize')).length,
      compress: ALL_TOOLS.filter((t) => t.tags.includes('compress')).length,
      'convert-to': ALL_TOOLS.filter((t) => t.tags.includes('convert-to')).length,
      'convert-from': ALL_TOOLS.filter((t) => t.tags.includes('convert-from')).length,
      'edit-security': ALL_TOOLS.filter((t) => t.tags.includes('edit-security')).length,
      image: ALL_TOOLS.filter((t) => t.tags.includes('image')).length,
      utility: ALL_TOOLS.filter((t) => t.tags.includes('utility')).length,
      social: ALL_TOOLS.filter((t) => t.tags.includes('social')).length,
      exam: ALL_TOOLS.filter((t) => t.tags.includes('exam')).length,
    };
  }, []);

  return (
    <div className="space-y-6 sm:space-y-10">
      {/* Search Input & Horizontal Swipeable Category Pills Bar */}
      <div className="space-y-4 sm:space-y-6">

        {/* Compact App Search Input */}
        <div className="relative max-w-2xl mx-auto shadow-md rounded-full">
          <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tool (e.g. Merge, Compress 200KB, PNG to JPG)..."
            className="w-full pl-10 sm:pl-13 pr-10 sm:pr-12 py-3 sm:py-4 bg-white border border-slate-300 sm:border-2 sm:border-slate-200 rounded-full text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-semibold focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          )}
        </div>

        {/* 1-Thumb Touch Swipeable Category Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 scrollbar-none flex-nowrap sm:flex-wrap sm:justify-center sm:overflow-visible px-1">
          {[
            { id: 'all', label: 'All Tools', count: categoryCounts.all },
            { id: 'exam', label: 'Exam & Govt Forms', count: categoryCounts.exam },
            { id: 'organize', label: 'Merge & Organize', count: categoryCounts.organize },
            { id: 'compress', label: 'Compress & Optimize', count: categoryCounts.compress },
            { id: 'convert-to', label: 'Convert to PDF', count: categoryCounts['convert-to'] },
            { id: 'convert-from', label: 'Convert from PDF', count: categoryCounts['convert-from'] },
            { id: 'edit-security', label: 'Edit & Security', count: categoryCounts['edit-security'] },
            { id: 'image', label: 'Image Studio', count: categoryCounts.image },
            { id: 'utility', label: 'Daily Utilities', count: categoryCounts.utility },
            { id: 'social', label: 'Social & Chat Tools', count: categoryCounts.social },
          ].map((pill) => {
            const isActive = activeFilter === pill.id;
            return (
              <button
                key={pill.id}
                onClick={() => setActiveFilter(pill.id as CategoryFilter)}
                className={`fz-pill ${isActive ? 'active' : ''}`}
              >
                <span>{pill.label}</span>
                <span
                  className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-black ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {pill.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Hubs Shortcut Links */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-extrabold flex items-center gap-1">
            <Layers className="w-3 h-3 text-slate-400" />
            Topical Category Hubs:
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar flex-wrap justify-center px-1">
            <Link href="/image-tools" prefetch={false} className="group fz-hub-pill">
              <ImageIcon className="w-3.5 h-3.5 text-sky-600 group-hover:text-white" />
              <span>Image Tools</span>
            </Link>
            <Link href="/pdf-tools" prefetch={false} className="group fz-hub-pill">
              <FileText className="w-3.5 h-3.5 text-rose-600 group-hover:text-white" />
              <span>PDF Tools</span>
            </Link>
            <Link href="/utility-tools" prefetch={false} className="group fz-hub-pill">
              <Calculator className="w-3.5 h-3.5 text-emerald-600 group-hover:text-white" />
              <span>Daily Utilities</span>
            </Link>
            <Link href="/social-tools" prefetch={false} className="group fz-hub-pill">
              <Share2 className="w-3.5 h-3.5 text-pink-600 group-hover:text-white" />
              <span>Social Tools</span>
            </Link>
            <Link href="/calculators" prefetch={false} className="group fz-hub-pill">
              <Calculator className="w-3.5 h-3.5 text-emerald-600 group-hover:text-white" />
              <span>Calculators</span>
            </Link>
            <Link href="/text-tools" prefetch={false} className="group fz-hub-pill">
              <Type className="w-3.5 h-3.5 text-indigo-600 group-hover:text-white" />
              <span>Text Tools</span>
            </Link>
            <Link href="/developer-tools" prefetch={false} className="group fz-hub-pill">
              <Code2 className="w-3.5 h-3.5 text-amber-600 group-hover:text-white" />
              <span>Developer Tools</span>
            </Link>
            <Link href="/ai-tools" prefetch={false} className="group fz-hub-pill">
              <Sparkles className="w-3.5 h-3.5 text-purple-600 group-hover:text-white" />
              <span>AI Tools</span>
            </Link>
            <Link href="/govt-job-tools" prefetch={false} className="group fz-hub-pill">
              <UserCheck className="w-3.5 h-3.5 text-rose-600 group-hover:text-white" />
              <span>Govt Job & ID Tools</span>
            </Link>
            <Link href="/csc-cyber-cafe-tools" prefetch={false} className="group fz-hub-pill bg-amber-50 text-amber-900 hover:bg-amber-600 border-amber-300/80 font-extrabold">
              <Printer className="w-3.5 h-3.5 text-amber-600 group-hover:text-white" />
              <span>CSC &amp; Cyber Cafe Tools</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Grid Results Title Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 pt-1 px-1">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-pulse" />
          <h2 className="text-base sm:text-2xl font-black text-slate-900 tracking-tight">
            {activeFilter === 'all'
              ? 'Every Tool At Your Fingertips'
              : activeFilter === 'organize'
              ? 'Merge & Organize PDF'
              : activeFilter === 'compress'
              ? 'Compress & Optimize'
              : activeFilter === 'convert-to'
              ? 'Convert to PDF'
              : activeFilter === 'convert-from'
              ? 'Convert PDF to Images'
              : activeFilter === 'edit-security'
              ? 'Edit & Security'
              : activeFilter === 'image'
              ? 'Image Studio'
              : activeFilter === 'exam'
              ? 'Exam & Govt Job Form Resizers'
              : 'Daily Utilities'}
          </h2>
        </div>
        <span className="text-[10px] sm:text-xs font-extrabold text-slate-500 bg-white px-2.5 py-1 rounded-full border border-slate-200">
          {filteredTools.length} Tools
        </span>
      </div>

      {/* Shared SVG Sprite Definitions for Zero-Duplication Grid Icons */}
      <svg aria-hidden="true" width={0} height={0} style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
        <defs>
          <symbol id="fa" viewBox="0 0 24 24"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></symbol>
          <symbol id="fi-book-open" viewBox="0 0 24 24"><path d="M12 5v16" /><path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" /></symbol>
          <symbol id="fi-brain" viewBox="0 0 24 24"><path d="M12 18V5" /><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" /><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5" /><path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" /><path d="M18 18a4 4 0 0 0 2-7.464" /><path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517" /><path d="M6 18a4 4 0 0 1-2-7.464" /><path d="M6.003 5.125a4 4 0 0 0-2.526 5.77" /></symbol>
          <symbol id="fi-calculator" viewBox="0 0 24 24"><rect width="16" height="20" x="4" y="2" rx="2" /><line x1="8" x2="16" y1="6" y2="6" /><line x1="16" x2="16" y1="14" y2="18" /><path d="M16 10h.01" /><path d="M12 10h.01" /><path d="M8 10h.01" /><path d="M12 14h.01" /><path d="M8 14h.01" /><path d="M12 18h.01" /><path d="M8 18h.01" /></symbol>
          <symbol id="fi-calendar" viewBox="0 0 24 24"><path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /></symbol>
          <symbol id="fi-camera" viewBox="0 0 24 24"><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /><circle cx="12" cy="13" r="3" /></symbol>
          <symbol id="fi-code-xml" viewBox="0 0 24 24"><path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" /></symbol>
          <symbol id="fi-coins" viewBox="0 0 24 24"><path d="M13.744 17.736a6 6 0 1 1-7.48-7.48" /><path d="M15 6h1v4" /><path d="m6.134 14.768.866-.5 2 3.464" /><circle cx="16" cy="8" r="6" /></symbol>
          <symbol id="fi-combine" viewBox="0 0 24 24"><path d="M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" /><path d="M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" /><path d="m7 15 3 3" /><path d="m7 21 3-3H5a2 2 0 0 1-2-2v-2" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="3" width="7" height="7" rx="1" /></symbol>
          <symbol id="fi-crop" viewBox="0 0 24 24"><path d="M6 2v14a2 2 0 0 0 2 2h14" /><path d="M18 22V8a2 2 0 0 0-2-2H2" /></symbol>
          <symbol id="fi-dollar-sign" viewBox="0 0 24 24"><line x1="12" x2="12" y1="2" y2="22" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></symbol>
          <symbol id="fi-pen-line" viewBox="0 0 24 24"><path d="M13 21h8" /><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /></symbol>
          <symbol id="fi-eraser" viewBox="0 0 24 24"><path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" /><path d="m5.082 11.09 8.828 8.828" /></symbol>
          <symbol id="fi-eye-off" viewBox="0 0 24 24"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" /></symbol>
          <symbol id="fi-file-check" viewBox="0 0 24 24"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="m9 15 2 2 4-4" /></symbol>
          <symbol id="fi-file-code" viewBox="0 0 24 24"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 12.5 8 15l2 2.5" /><path d="m14 12.5 2 2.5-2 2.5" /></symbol>
          <symbol id="fi-file-image" viewBox="0 0 24 24"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><circle cx="10" cy="12" r="2" /><path d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22" /></symbol>
          <symbol id="fi-file-spreadsheet" viewBox="0 0 24 24"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M8 13h2" /><path d="M14 13h2" /><path d="M8 17h2" /><path d="M14 17h2" /></symbol>
          <symbol id="fi-file-text" viewBox="0 0 24 24"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></symbol>
          <symbol id="fi-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></symbol>
          <symbol id="fi-graduation-cap" viewBox="0 0 24 24"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" /></symbol>
          <symbol id="fi-grid3x3" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /><path d="M3 15h18" /><path d="M9 3v18" /><path d="M15 3v18" /></symbol>
          <symbol id="fi-hash" viewBox="0 0 24 24"><line x1="4" x2="20" y1="9" y2="9" /><line x1="4" x2="20" y1="15" y2="15" /><line x1="10" x2="8" y1="3" y2="21" /><line x1="16" x2="14" y1="3" y2="21" /></symbol>
          <symbol id="fi-heart" viewBox="0 0 24 24"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /></symbol>
          <symbol id="fi-hexagon" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></symbol>
          <symbol id="fi-image" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></symbol>
          <symbol id="fi-layers" viewBox="0 0 24 24"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /></symbol>
          <symbol id="fi-lock" viewBox="0 0 24 24"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></symbol>
          <symbol id="fi-message-square" viewBox="0 0 24 24"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" /></symbol>
          <symbol id="fi-minimize2" viewBox="0 0 24 24"><path d="m14 10 7-7" /><path d="M20 10h-6V4" /><path d="m3 21 7-7" /><path d="M4 14h6v6" /></symbol>
          <symbol id="fi-palette" viewBox="0 0 24 24"><path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" /><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /></symbol>
          <symbol id="fi-pen-tool" viewBox="0 0 24 24"><path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z" /><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18" /><path d="m2.3 2.3 7.286 7.286" /><circle cx="11" cy="11" r="2" /></symbol>
          <symbol id="fi-percent" viewBox="0 0 24 24"><line x1="19" x2="5" y1="5" y2="19" /><circle cx="6.5" cy="6.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></symbol>
          <symbol id="fi-presentation" viewBox="0 0 24 24"><path d="M2 3h20" /><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" /><path d="m7 21 5-5 5 5" /></symbol>
          <symbol id="fi-printer" viewBox="0 0 24 24"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" /><rect x="6" y="14" width="12" height="8" rx="1" /></symbol>
          <symbol id="fi-qr-code" viewBox="0 0 24 24"><rect width="5" height="5" x="3" y="3" rx="1" /><rect width="5" height="5" x="16" y="3" rx="1" /><rect width="5" height="5" x="3" y="16" rx="1" /><path d="M21 16h-3a2 2 0 0 0-2 2v3" /><path d="M21 21v.01" /><path d="M12 7v3a2 2 0 0 1-2 2H7" /><path d="M3 12h.01" /><path d="M12 3h.01" /><path d="M12 16v.01" /><path d="M16 12h1" /><path d="M21 12v.01" /><path d="M12 21v-1" /></symbol>
          <symbol id="fi-receipt" viewBox="0 0 24 24"><path d="M12 17V7" /><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" /><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" /></symbol>
          <symbol id="fi-scissors" viewBox="0 0 24 24"><circle cx="6" cy="6" r="3" /><path d="M8.12 8.12 12 12" /><path d="M20 4 8.12 15.88" /><circle cx="6" cy="18" r="3" /><path d="M14.8 14.8 20 20" /></symbol>
          <symbol id="fi-share2" viewBox="0 0 24 24"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" x2="15.42" y1="13.51" y2="17.49" /><line x1="15.41" x2="8.59" y1="6.51" y2="10.49" /></symbol>
          <symbol id="fi-shield-check" viewBox="0 0 24 24"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></symbol>
          <symbol id="fi-sliders-vertical" viewBox="0 0 24 24"><path d="M10 8h4" /><path d="M12 21v-9" /><path d="M12 8V3" /><path d="M17 16h4" /><path d="M19 12V3" /><path d="M19 21v-5" /><path d="M3 14h4" /><path d="M5 10V3" /><path d="M5 21v-7" /></symbol>
          <symbol id="fi-smartphone" viewBox="0 0 24 24"><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></symbol>
          <symbol id="fi-sparkles" viewBox="0 0 24 24"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" /></symbol>
          <symbol id="fi-split" viewBox="0 0 24 24"><path d="M16 3h5v5" /><path d="M8 3H3v5" /><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" /><path d="m15 9 6-6" /></symbol>
          <symbol id="fi-stamp" viewBox="0 0 24 24"><path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13" /><path d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z" /><path d="M5 22h14" /></symbol>
          <symbol id="fi-table" viewBox="0 0 24 24"><path d="M12 3v18" /><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /><path d="M3 15h18" /></symbol>
          <symbol id="fi-type" viewBox="0 0 24 24"><path d="M12 4v16" /><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" /><path d="M9 20h6" /></symbol>
          <symbol id="fi-lock-open" viewBox="0 0 24 24"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 9.9-1" /></symbol>
          <symbol id="fi-user-check" viewBox="0 0 24 24"><path d="m16 11 2 2 4-4" /><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></symbol>
          <symbol id="fi-video" viewBox="0 0 24 24"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" /><rect x="2" y="6" width="14" height="12" rx="2" /></symbol>
          <symbol id="fi-volume2" viewBox="0 0 24 24"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /><path d="M16 9a5 5 0 0 1 0 6" /><path d="M19.364 18.364a9 9 0 0 0 0-12.728" /></symbol>
          <symbol id="fi-zap" viewBox="0 0 24 24"><path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" /></symbol>
        </defs>
      </svg>

      {/* Touch-Friendly 2-Column App Grid on Mobile */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
          {filteredTools.map((tool) => {
            const IconComp = tool.icon;
            const iconSym = ICON_SYMBOL_MAP.get(IconComp);
            const isRecommended = isPicsToPdfQuery(searchQuery) && tool.id === 'pics-to-pdf';
            const themeClass = getToolThemeClass(tool.iconBgClass);
            return (
              <Link
                key={tool.id}
                href={tool.slug}
                prefetch={false}
                className={`fz-card ${themeClass}${isRecommended ? ' fz-card-featured ring-2 ring-emerald-400/25' : ''}`}
              >
                <div>
                  <span>
                    {iconSym ? (
                      <svg aria-hidden="true"><use href={`#fi-${iconSym}`} /></svg>
                    ) : (
                      <IconComp />
                    )}
                  </span>

                  {isRecommended ? (
                    <span className="bg-emerald-50 text-emerald-700 border-emerald-300 shadow-xs flex items-center gap-1 animate-pulse">
                      <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-600" />
                      Recommended
                    </span>
                  ) : tool.badge ? (
                    <span>{tool.badge}</span>
                  ) : null}
                </div>

                <div>
                  <h3>
                    <span>{tool.name}</span>
                    <svg aria-hidden="true"><use href="#fa" /></svg>
                  </h3>
                  <p>{tool.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-12 px-4 bg-white rounded-2xl border border-slate-200 space-y-3">
          <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-black text-slate-900">No tools found matching &quot;{searchQuery}&quot;</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto font-medium">
            Try searching for &quot;merge&quot;, &quot;compress&quot;, &quot;png&quot;, or click reset.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveFilter('all');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold hover:bg-rose-700 transition-colors shadow-md cursor-pointer"
          >
            <X className="w-4 h-4" />
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}

import { FaqSection } from '@/components/FaqSection';
import { Metadata } from 'next';
import Link from 'next/link';
import { SignatureMakerStudio } from '@/components/tools/SignatureMakerStudio';
import { AdSlot } from '@/components/AdSlot';
import {
  ChevronRight,
  ShieldCheck,
  Sparkles,
  FileCheck,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
  Lock,
  Table,
  Check,
  X as XIcon,
  Layers,
  FileText,
  Info,
  Printer,
  UserCheck,
  Stamp,
  BookOpen,
  PenTool,
  Download,
  Copy,
  MousePointerClick,
  Smartphone,
  Award,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Online Signature Maker — Draw & Export Free PNG',
  description:
    'Draw or type a handwritten signature from scratch and export transparent PNG, SVG, or 10–20KB JPEG in your browser with no watermark or signup.',
  keywords: [
    'online signature maker',
    'draw signature online',
    'create signature online free',
    'transparent signature generator',
    'digital signature creator transparent png',
    'handwritten signature generator online',
    'draw signature for pdf free',
    'electronic signature maker no watermark',
    'signature to transparent png converter',
    'draw sign with finger mobile',
    'type signature cursive generator free',
    'make signature online transparent background',
    'free e signature drawer without login',
    'compact 10 to 20 kb jpg signature',
    '300 dpi white background jpg signature 444x205',
    'paper signature photo background remover',
    'clean handwritten signature from paper photo free',
    'e sign generator free download transparent png',
    'smooth calligraphy signature online',
    'draw signature online mouse',
    'signature maker copy to clipboard',
    'digital signature for word document free',
    'free electronic signature drawer for contracts',
    'fountain pen signature generator online',
    'cursive handwriting signature maker',
    'signature without background maker free',
    'draw signature on phone screen',
    'sign on white background convert to transparent png',
    'free digital sign maker online'
  ],
  alternates: {
    canonical: 'https://www.filezenith.com/tools/online-signature-maker',
  },
  openGraph: {
    title: 'Online Signature Maker — Free Transparent PNG',
    description:
      'Draw or type handwritten signatures locally in your browser. Export transparent PNG for PDFs/Word, SVG, or 10–20KB form JPEG free.',
    url: 'https://www.filezenith.com/tools/online-signature-maker',
    siteName: 'FileZenith',
    type: 'website',
    images: [
      {
        url: 'https://www.filezenith.com/api/og?title=Online%20Signature%20Maker&category=Signature%20Tools&desc=Draw%20or%20type%20authentic%20handwritten%20signatures.%20Export%20transparent%20PNG%2C%20SVG%2C%20or%20compact%2010-20KB%20JPEG.&badge=100%25%20Free%20%26%20Private',
        width: 1200,
        height: 630,
        alt: 'Online Signature Maker and Digital Drawer Free',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Signature Maker — Free Transparent PNG',
    description:
      'Draw smooth signatures or type cursive signatures online. 100% free, transparent PNG, SVG & compact white-paper JPEG formats.',
    images: ['https://www.filezenith.com/api/og?title=Online%20Signature%20Maker&category=Signature%20Tools&desc=Draw%20or%20type%20authentic%20handwritten%20signatures.%20Export%20transparent%20PNG%2C%20SVG%2C%20or%20compact%2010-20KB%20JPEG.&badge=100%25%20Free%20%26%20Private'],
  },
};

const SIGNATURE_FAQS = [
  {
    question: "How do I draw a signature on my phone?",
    answer: "Use the drawing area and sign with a finger or stylus. Leave a small margin around the first and last strokes. Check the preview before downloading the image.",
  },
  {
    question: "Can I type my name instead of drawing a signature?",
    answer: "Yes. Use the typing mode, enter the name and choose a style that stays legible at the final size. Check spelling and spacing in the preview.",
  },
  {
    question: "Should I download my signature as a transparent PNG or a JPG?",
    answer: "Choose a transparent PNG when you want the document underneath to show through. Use a white-background JPG when the receiving form specifically asks for a JPEG image.",
  },
  {
    question: "How do I make a signature between 10 KB and 20 KB?",
    answer: "Choose the small JPG export and check the downloaded size in file properties. Inspect thin strokes at full size and compare the width and height with the form instructions.",
  },
  {
    question: "How do I place my saved signature on a PDF?",
    answer: "Open a copy of the PDF in the editor and use the signature control to position your mark. Review the downloaded page to make sure it stays inside the signature line.",
    related: { href: "/pdf/edit", label: "Open the PDF editor" },
  },
  {
    question: "Why does copying a signature to the clipboard fail?",
    answer: "Some browsers or destination apps restrict pasting images. Download the PNG and use the receiving app’s insert image command. Check that the background remains transparent.",
  },
  {
    question: "Is a signature image the same as a certificate-based digital signature?",
    answer: "A PNG or JPG is a visual mark. It does not include a certificate that verifies who signed the document or whether the contents changed. Check which signing method the recipient requires.",
  },
];

export default function OnlineSignatureMakerPage() {
  const siteUrl = 'https://www.filezenith.com';
  const url = `${siteUrl}/tools/online-signature-maker`;

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Online Signature Maker & Digital Drawer',
    url: url,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      price: '0.00',
      priceCurrency: 'USD',
    },
    featureList: [
      'Draw smooth digital signature with finger, stylus, or mouse',
      'Smooth Bezier curve ink interpolation',
      'Type to signature with 8+ authentic cursive handwriting fonts',
      'Clean paper signature shadows with B&W threshold',
      'Download transparent PNG for Word, PDFs, and invoices',
      'Download compact 10-20KB JPEG preset (140x60 px)',
      'Download 300 DPI JFIF white-paper JPEG preset (444x205 px)',
      'Download Scalable Vector SVG format',
      '1-Click Copy to OS Clipboard for instant Ctrl+V pasting',
      '100% private client-side execution with zero server upload',
    ],
    browserRequirements: 'Requires JavaScript. Requires HTML5 Canvas support.',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Office & Utility Tools',
        item: `${siteUrl}/utility-tools`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Online Signature Maker',
        item: url,
      },
    ],
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Create and Draw an Online Signature',
    description: 'Quick 3-step guide to creating, styling, and downloading digital signatures online.',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Choose Your Signature Method',
        text: 'Select Draw Signature to sign with your mouse or touchscreen, or select Type Signature to choose from 8 cursive handwriting styles.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Customize Ink and Style',
        text: 'Pick your preferred ink color (Black, Navy Blue, Ballpoint Blue, or Red) and adjust pen thickness or cursive font size.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Download in Desired Format',
        text: 'Click Download Transparent PNG for PDFs/Word, or select Compact 10–20KB JPEG or 300 DPI White JPEG (444x205 px) for strict upload portals.',
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#faf9f7] py-8 sm:py-12 text-[#242322]">
      {/* Inject Structured JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-[#5c5955]">
          <Link href="/" className="hover:text-[#242322] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#5c5955]" />
          <Link href="/utility-tools" className="hover:text-[#242322] transition-colors">
            Office &amp; Utility Tools
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#5c5955]" />
          <span className="text-[#242322] font-semibold truncate">
            Online Signature Maker
          </span>
        </nav>

        {/* Hero Header */}
        <div className="space-y-4 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] text-xs font-semibold bg-white text-[#242322] border border-[#e6e3dd]">
              <Sparkles className="w-3.5 h-3.5 text-[#c93b35]" />
              No Account &bull; No Watermark
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] text-xs font-semibold bg-white text-[#242322] border border-[#e6e3dd]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#15803d]" />
              Transparent PNG &bull; SVG &bull; 10–20KB JPEG
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] text-xs font-semibold bg-white text-[#242322] border border-[#e6e3dd]">
              <PenTool className="w-3.5 h-3.5 text-[#242322]" />
              4 Pen Styles (Fountain, Ballpoint, Calligraphy, Marker)
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] text-xs font-semibold bg-white text-[#242322] border border-[#e6e3dd]">
              <Lock className="w-3.5 h-3.5 text-[#15803d]" />
              100% In-Browser Private
            </span>
          </div>

          <span className="fz-eyebrow block">Vector &amp; Raster Sign Pad</span>
          <h1 className="fz-display text-2xl sm:text-4xl lg:text-5xl text-[#242322]">
            Online Signature Maker &amp; Digital Drawer
          </h1>

          <p className="text-sm sm:text-base text-[#474542] max-w-3xl leading-relaxed">
            Draw handwritten signatures with mouse, trackpad, stylus, or touchscreen using <strong className="text-[#242322]">4 pen presets (Fountain, Ballpoint, Calligraphy, Marker)</strong>, or generate cursive signatures from typed text. Export as a <strong className="text-[#242322]">transparent PNG</strong>, <strong className="text-[#242322]">vector SVG</strong>, or <strong className="text-[#242322]">compact 10–20KB JPEG</strong> directly in your browser.
          </p>
        </div>

        {/* Top Leaderboard AdSlot */}
        <div className="w-full">
          <AdSlot slotType="header-leaderboard" />
        </div>

        {/* The Core Interactive Signature Studio Suite */}
        <SignatureMakerStudio />

        {/* Post-Tool Mid AdSlot — kept clear of the studio's download button */}
        <div className="w-full pt-12 sm:pt-14 border-t border-[#e6e3dd]">
          <AdSlot slotType="post-download" />
        </div>

        {/* Competitor Comparison Matrix */}
        <section className="bg-white rounded-[14px] border border-[#e6e3dd] p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#c93b35]" />
              <h2 className="fz-display text-xl sm:text-2xl text-[#242322]">
                Why FileZenith Is the Best Free Signature Creator Online
              </h2>
            </div>
            <p className="text-sm text-[#474542]">
              Unlike other online signature generators that force you to create an account, demand your email, or add ugly watermarks, FileZenith is built specifically for users who need fast, clean, and private results:
            </p>
          </div>

          <div className="overflow-x-auto rounded-[12px] border border-[#e6e3dd]">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-[#f5f4f1] border-b border-[#e6e3dd] text-[#242322]">
                  <th className="py-3 px-4 font-semibold">Feature</th>
                  <th className="py-3 px-4 font-semibold text-[#242322] bg-[#f5f4f1]">
                    FileZenith Signature Maker
                  </th>
                  <th className="py-3 px-4 font-semibold text-[#5c5955]">
                    DocuSign / PandaDoc
                  </th>
                  <th className="py-3 px-4 font-semibold text-[#5c5955]">
                    Other Free Tools
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6e3dd] text-[#474542]">
                <tr className="hover:bg-[#faf9f7] transition-colors">
                  <td className="py-3 px-4 font-semibold text-[#242322]">Sign Up / Email Required</td>
                  <td className="py-3 px-4 font-semibold text-[#15803d] bg-[#faf9f7]">
                    None (Zero Signup)
                  </td>
                  <td className="py-3 px-4 text-[#5c5955]">Mandatory Registration</td>
                  <td className="py-3 px-4 text-[#5c5955]">Requires Email</td>
                </tr>
                <tr className="hover:bg-[#faf9f7] transition-colors">
                  <td className="py-3 px-4 font-semibold text-[#242322]">Watermark Free</td>
                  <td className="py-3 px-4 font-semibold text-[#15803d] bg-[#faf9f7]">
                    100% Watermark Free
                  </td>
                  <td className="py-3 px-4 text-[#5c5955]">Watermarked in trial</td>
                  <td className="py-3 px-4 text-[#5c5955]">Branded Logo Watermark</td>
                </tr>
                <tr className="hover:bg-[#faf9f7] transition-colors">
                  <td className="py-3 px-4 font-semibold text-[#242322]">Transparent PNG Export</td>
                  <td className="py-3 px-4 font-semibold text-[#242322] bg-[#faf9f7]">
                    Lossless 32-bit Alpha
                  </td>
                  <td className="py-3 px-4 text-[#5c5955]">Locked behind paywall</td>
                  <td className="py-3 px-4 text-[#5c5955]">Low resolution</td>
                </tr>
                <tr className="hover:bg-[#faf9f7] transition-colors">
                  <td className="py-3 px-4 font-semibold text-[#242322]">Strict KB &amp; DPI Presets</td>
                  <td className="py-3 px-4 font-semibold text-[#15803d] bg-[#faf9f7]">
                    10–20KB JPG &amp; 300 DPI Mode
                  </td>
                  <td className="py-3 px-4 text-[#5c5955]">Not supported</td>
                  <td className="py-3 px-4 text-[#5c5955]">Not supported</td>
                </tr>
                <tr className="hover:bg-[#faf9f7] transition-colors">
                  <td className="py-3 px-4 font-semibold text-[#242322]">Server Privacy &amp; Security</td>
                  <td className="py-3 px-4 font-semibold text-[#15803d] bg-[#faf9f7]">
                    100% In-Browser (Zero Upload)
                  </td>
                  <td className="py-3 px-4 text-[#5c5955]">Stored on cloud servers</td>
                  <td className="py-3 px-4 text-[#5c5955]">Stored on remote servers</td>
                </tr>
                <tr className="hover:bg-[#faf9f7] transition-colors">
                  <td className="py-3 px-4 font-semibold text-[#242322]">1-Click OS Clipboard Copy</td>
                  <td className="py-3 px-4 font-semibold text-[#242322] bg-[#faf9f7]">
                    Yes (Native Ctrl+V support)
                  </td>
                  <td className="py-3 px-4 text-[#5c5955]">No</td>
                  <td className="py-3 px-4 text-[#5c5955]">No</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4 Practical Everyday Use Cases */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-[14px] p-5 border border-[#e6e3dd] space-y-2">
            <div className="w-9 h-9 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-[#242322] text-sm">PDFs &amp; Word Documents</h3>
            <p className="text-xs text-[#474542] leading-relaxed">
              Sign lease agreements, job offers, NDAs, and corporate memos without printing, scanning, or buying expensive software.
            </p>
          </div>

          <div className="bg-white rounded-[14px] p-5 border border-[#e6e3dd] space-y-2">
            <div className="w-9 h-9 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] flex items-center justify-center font-bold">
              <Stamp className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-[#242322] text-sm">Compact Portal Uploads</h3>
            <p className="text-xs text-[#474542] leading-relaxed">
              Generate crisp white-paper JPEG signatures calibrated strictly between 10 KB and 20 KB for strict web upload forms.
            </p>
          </div>

          <div className="bg-white rounded-[14px] p-5 border border-[#e6e3dd] space-y-2">
            <div className="w-9 h-9 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#15803d] flex items-center justify-center font-bold">
              <Printer className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-[#242322] text-sm">High-Resolution 300 DPI JPG</h3>
            <p className="text-xs text-[#474542] leading-relaxed">
              Export 444 × 205 px with binary 300 DPI JFIF headers for forms and applications requiring crisp grayscale or white-card scans.
            </p>
          </div>

          <div className="bg-white rounded-[14px] p-5 border border-[#e6e3dd] space-y-2">
            <div className="w-9 h-9 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-[#242322] text-sm">Invoices &amp; Email Footers</h3>
            <p className="text-xs text-[#474542] leading-relaxed">
              Stamp authentic digital signatures on commercial billing invoices, receipts, and professional Gmail / Outlook email footers.
            </p>
          </div>
        </section>

        {/* Step-by-Step Instructions */}
        <section className="bg-white rounded-[14px] border border-[#e6e3dd] p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#242322]" />
              <h2 className="fz-display text-xl sm:text-2xl text-[#242322]">
                How to Create Your Electronic Signature in 3 Easy Steps
              </h2>
            </div>
            <p className="text-sm text-[#474542]">
              Follow this simple guide to generate and use your digital signature right now:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#f5f4f1] rounded-[12px] p-5 border border-[#e6e3dd] space-y-2">
              <div className="w-8 h-8 rounded-full bg-[#242322] text-white font-semibold text-sm flex items-center justify-center">
                1
              </div>
              <h3 className="font-semibold text-[#242322] text-sm">Draw or Type Your Signature</h3>
              <p className="text-xs text-[#474542] leading-relaxed">
                Use the <strong>Draw Signature</strong> tab to sign with your mouse or phone touchscreen, or use <strong>Type Signature</strong> to select from 8 elegant cursive fonts.
              </p>
            </div>

            <div className="bg-[#f5f4f1] rounded-[12px] p-5 border border-[#e6e3dd] space-y-2">
              <div className="w-8 h-8 rounded-full bg-[#242322] text-white font-semibold text-sm flex items-center justify-center">
                2
              </div>
              <h3 className="font-semibold text-[#242322] text-sm">Customize Ink &amp; Thickness</h3>
              <p className="text-xs text-[#474542] leading-relaxed">
                Choose classic black or royal ballpoint blue ink, tweak line thickness (1px–8px), or adjust font size and italic slant.
              </p>
            </div>

            <div className="bg-[#f5f4f1] rounded-[12px] p-5 border border-[#e6e3dd] space-y-2">
              <div className="w-8 h-8 rounded-full bg-[#242322] text-white font-semibold text-sm flex items-center justify-center">
                3
              </div>
              <h3 className="font-semibold text-[#242322] text-sm">Download or Copy to Clipboard</h3>
              <p className="text-xs text-[#474542] leading-relaxed">
                Click <strong>Download Transparent PNG</strong> to save, or click <strong>Copy to Clipboard</strong> to paste (Ctrl+V) directly into your Word document or PDF.
              </p>
            </div>
          </div>
        </section>

        {/* Related Fast Tools Hub */}
        <section className="bg-white rounded-[14px] border border-[#e6e3dd] p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <span className="fz-eyebrow block">
              Related Document &amp; Form Tools
            </span>
            <h2 className="fz-display text-xl sm:text-2xl text-[#242322]">
              Complete Your Document Verification &amp; Printing Workflow
            </h2>
            <p className="text-sm text-[#474542]">
              Explore companion tools calibrated for PDF signing, identity card printing, and recruitment forms:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/image/compress-to-20kb"
              className="group p-4 rounded-[12px] border border-[#e6e3dd] hover:border-[#242322] bg-[#faf9f7] hover:bg-white transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                <Stamp className="w-4 h-4 text-[#242322]" />
                <h3 className="font-semibold text-[#242322] text-sm group-hover:underline">
                  Compress Image to 20KB
                </h3>
              </div>
              <p className="text-xs text-[#474542] leading-relaxed">
                Shrink scanned paper signatures and small images strictly under 10KB–20KB locally.
              </p>
            </Link>

            <Link
              href="/image/compress-to-50kb"
              className="group p-4 rounded-[12px] border border-[#e6e3dd] hover:border-[#242322] bg-[#faf9f7] hover:bg-white transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                <UserCheck className="w-4 h-4 text-[#242322]" />
                <h3 className="font-semibold text-[#242322] text-sm group-hover:underline">
                  Compress Image to 50KB
                </h3>
              </div>
              <p className="text-xs text-[#474542] leading-relaxed">
                Prepare crisp 20–50KB portraits and document stamps for strict upload boxes.
              </p>
            </Link>

            <Link
              href="/pdf/edit"
              className="group p-4 rounded-[12px] border border-[#e6e3dd] hover:border-[#242322] bg-[#faf9f7] hover:bg-white transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                <PenTool className="w-4 h-4 text-[#15803d]" />
                <h3 className="font-semibold text-[#242322] text-sm group-hover:underline">
                  Sign &amp; Edit PDF Online
                </h3>
              </div>
              <p className="text-xs text-[#474542] leading-relaxed">
                Insert your new transparent signature directly onto PDF document pages.
              </p>
            </Link>

            <Link
              href="/utility-tools"
              className="group p-4 rounded-[12px] border border-[#c93b35] bg-[#f5f4f1] hover:bg-white transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-[#c93b35]" />
                <h3 className="font-semibold text-[#242322] text-sm group-hover:underline">
                  Office &amp; Utility Hub &rarr;
                </h3>
              </div>
              <p className="text-xs text-[#474542] leading-relaxed">
                Explore Word to Pages converters, EXIF scrubbers, invoice makers, and PDF tools.
              </p>
            </Link>
          </div>
        </section>

        <FaqSection items={SIGNATURE_FAQS} />
      </div>
    </main>
  );
}


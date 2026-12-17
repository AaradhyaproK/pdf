import { FaqSection } from '@/components/FaqSection';
import { Metadata } from 'next';
import Link from 'next/link';
import { HtmlToPdfStudio } from '@/components/tools/HtmlToPdfStudio';
import { AdSlot } from '@/components/AdSlot';
import {
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Printer,
  FileCheck,
  FileCode,
  Lock,
  Table,
  Layers,
  FileText,
  Info,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Code2,
  Globe,
  Sliders,
  Check,
  X as XIcon,
  Download,
  Award,
  Link2,
  Zap
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'HTML & URL to PDF Converter — Free, No Watermark',
  description:
    'Convert raw HTML code, local .html files, or fetched public URLs into printable PDFs in your browser with custom margins and zero watermarks.',
  keywords: [
    'url to pdf converter',
    'convert url to pdf online free',
    'webpage to pdf converter',
    'website to pdf converter free',
    'save webpage as pdf',
    'convert link to pdf',
    'web link to pdf converter',
    'html to pdf',
    'html to pdf converter',
    'convert html to pdf online free',
    'html code to pdf',
    'save html as pdf',
    'html to pdf converter free without watermark',
    'raw html to pdf with css',
    'convert html file to pdf',
    'url to pdf a4 size',
    'fetch url to pdf online',
    'website link to pdf converter no watermark',
    'invoice html to pdf free',
    'convert htm to pdf free online',
    'html to pdf with background graphics',
    'export html table to pdf',
    'html to pdf multi page breaks',
    'convert article url to pdf',
    'free html to pdf without signup',
    'html to pdf vector text',
    'developer html to pdf tool',
    'best url to pdf converter online 2026',
    'html resume to pdf converter',
    'html receipt to pdf free'
  ],
  alternates: {
    canonical: 'https://www.filezenith.com/tools/html-to-pdf',
  },
  openGraph: {
    title: 'HTML & URL to PDF Converter — Free, No Watermark',
    description:
      'Convert raw HTML code, local .html files, or fetched website URLs into printable vector PDFs directly in your browser. Local HTML processing, no watermarks, free to use.',
    url: 'https://www.filezenith.com/tools/html-to-pdf',
    siteName: 'FileZenith',
    type: 'website',
    images: [
      {
        url: 'https://www.filezenith.com/api/og?title=HTML%20%26%20URL%20to%20PDF%20Converter&category=Developer%20%26%20Office%20Tools&desc=Convert%20HTML%20code%2C%20local%20files%20%26%20URLs%20into%20crisp%20PDFs%20in%20your%20browser.&badge=No%20Watermark',
        width: 1200,
        height: 630,
        alt: 'HTML and URL to PDF Converter Online Free',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HTML & URL to PDF Converter — Free, No Watermark',
    description:
      'Convert HTML code and local .html files into PDFs locally in your browser, or fetch public URLs when needed. Free with no watermarks.',
    images: ['https://www.filezenith.com/api/og?title=HTML%20%26%20URL%20to%20PDF%20Converter&category=Developer%20%26%20Office%20Tools&desc=Convert%20HTML%20code%2C%20local%20files%20%26%20URLs%20into%20crisp%20PDFs.&badge=Free%20No%20Watermark'],
  },
};

const HTML_TO_PDF_FAQS = [
  {
    question: "How do I save a public webpage as a PDF?",
    answer: "Choose the URL option, paste the public address and fetch the page. Review the preview, set the paper size and margins, then download the PDF or use the print option.",
  },
  {
    question: "Can I turn an HTML file or pasted code into a PDF?",
    answer: "Yes. Open the HTML file or paste the markup into the editor. Check the preview for missing images and fonts. A local file may refer to assets that exist only on the original computer.",
  },
  {
    question: "Why is the PDF missing part of a website?",
    answer: "A public request may receive a login page or a page without content loaded later by scripts. For account pages, use the print command in your own signed-in browser. Keep private links and access tokens out of the URL field.",
  },
  {
    question: "What information leaves my device when I convert HTML?",
    answer: "The URL option sends the address to FileZenith’s server to retrieve the public page. Pasted or local HTML renders in the browser, but resources referenced by the document may still be requested over the network.",
    related: { href: "/data-processing", label: "Read the processing details" },
  },
  {
    question: "How do I stop a table row or card from splitting between pages?",
    answer: "Use the page-break control before a long section. In your print CSS, try break-inside with a value of avoid on short blocks. An element taller than the printable area will still need to split.",
  },
  {
    question: "How do I keep background colors when printing a webpage?",
    answer: "Enable CSS backgrounds in the tool and check the browser print dialog for a background graphics option. Compare the preview with the output because print styles can override screen colors.",
  },
  {
    question: "How can I save an HTML page with selectable text?",
    answer: "Try Vector Print and save to PDF in the browser print dialog. Reopen the file and search for a word. Text inside a screenshot or a canvas remains part of the image.",
  },
];

export default function HtmlToPdfPage() {
  const siteUrl = 'https://www.filezenith.com';
  const url = `${siteUrl}/tools/html-to-pdf`;

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'HTML & URL to PDF Converter Studio',
    url,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'All (Web Browser)',
    description:
      'Convert raw HTML code, local .html files, or fetched public website URLs into formatted A4 and Letter PDF documents in your browser without watermarks.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      'Fetch and convert public website URLs (uses temporary URL fetch helper)',
      'In-browser rendering for raw HTML code and local .html files',
      'Dual Input: Live Code Editor & .HTML File Drag-and-Drop',
      'Real-Time Live Sheet Preview with Exact Aspect Ratios',
      'A4, US Letter, Legal, A3, and A5 Paper Formats',
      'Portrait and Landscape Orientations',
      'Preserve CSS Background Graphics and Gradients',
      'Pre-built Starter Templates for Invoices, Reports, and Resumes',
      'Vector Print Output with Selectable Text & Hyperlinks',
      'Free & Without Watermarks'
    ],
    browserRequirements: 'Requires JavaScript. Requires HTML5 Canvas & Iframe support.',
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
        name: 'PDF Tools',
        item: `${siteUrl}/pdf-tools`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'HTML & URL to PDF Converter',
        item: url,
      },
    ],
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Convert HTML Code or Webpage URL to PDF',
    description: '3 simple steps to convert web links, code, or HTML documents into publication-ready PDF files.',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Provide URL or HTML Content',
        text: 'Paste a public webpage URL in the "Fetch from URL" tab, enter HTML/CSS code in the "Code Editor", or drag-and-drop a local .html file.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Customize Paper & Print Styling',
        text: 'Select your preferred page size (A4, Letter, Legal), orientation (Portrait or Landscape), margins, and zoom scale using the top controls toolbar.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Download or Print Your PDF',
        text: 'Click "Download PDF" to instantly save the document to your device, or click "Vector Print" to export a 100% selectable vector document with active hyperlinks.',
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
          <Link href="/pdf-tools" className="hover:text-[#242322] transition-colors">
            PDF Tools
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#5c5955]" />
          <span className="text-[#242322] font-semibold truncate">
            HTML &amp; URL to PDF Converter
          </span>
        </nav>

        {/* Hero Header */}
        <div className="space-y-4 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] text-xs font-semibold bg-white text-[#242322] border border-[#e6e3dd]">
              <Sparkles className="w-3.5 h-3.5 text-[#c93b35]" />
              No Watermarks &bull; Local HTML Render
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] text-xs font-semibold bg-white text-[#242322] border border-[#e6e3dd]">
              <Globe className="w-3.5 h-3.5 text-[#15803d]" />
              URL to PDF &bull; HTML Code &bull; .HTML Files
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] text-xs font-semibold bg-white text-[#242322] border border-[#e6e3dd]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#242322]" />
              A4 &bull; US Letter &bull; Vector Print
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] text-xs font-semibold bg-white text-[#242322] border border-[#e6e3dd]">
              <Lock className="w-3.5 h-3.5 text-[#15803d]" />
              Local HTML Code Engine
            </span>
          </div>

          <span className="fz-eyebrow block">Developer &amp; Print Engine</span>
          <h1 className="fz-display text-2xl sm:text-4xl lg:text-5xl text-[#242322]">
            HTML &amp; URL to PDF Converter Online
          </h1>

          <p className="text-sm sm:text-base text-[#474542] max-w-3xl leading-relaxed">
            Convert <strong className="text-[#242322]">raw HTML code</strong>, <strong className="text-[#242322]">local .html files</strong>, or <strong className="text-[#242322]">public website URLs</strong> into clean printable PDF documents. Raw HTML and local files render in your browser without uploading document code, while fetching an external URL uses FileZenith&apos;s temporary server fetch proxy to retrieve that page&apos;s HTML (see <a href="/data-processing" className="text-[#242322] font-semibold underline underline-offset-4">Data Processing</a>).
          </p>
        </div>

        {/* Top Leaderboard AdSlot */}
        <div className="w-full">
          <AdSlot slotType="header-leaderboard" />
        </div>

        {/* The Core Interactive Studio */}
        <HtmlToPdfStudio />

        {/* Mid-Content AdSlot — kept clear of the studio's download button */}
        <div className="w-full pt-12 sm:pt-14 border-t border-[#e6e3dd]">
          <AdSlot slotType="post-download" />
        </div>

        {/* Competitor Comparison Matrix */}
        <section className="bg-white rounded-[14px] border border-[#e6e3dd] p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
                <Award className="w-5 h-5" />
              </span>
              <h2 className="fz-display text-xl sm:text-2xl text-[#242322]">
                Browser HTML Rendering vs Server PDF Queues
              </h2>
            </div>
            <p className="text-sm text-[#474542]">
              Sending invoices or internal HTML templates to remote conversion servers creates third-party document exposure. Comparing local browser previewing against server-side converters:
            </p>
          </div>

          <div className="overflow-x-auto rounded-[12px] border border-[#e6e3dd]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#e6e3dd] bg-[#f5f4f1] text-[#242322] font-semibold">
                  <th className="py-3 px-4 font-semibold">Feature / Capability</th>
                  <th className="py-3 px-4 font-semibold text-[#242322] bg-[#f5f4f1]">FileZenith Studio</th>
                  <th className="py-3 px-4 font-semibold text-[#5c5955]">Standard Cloud Converters (iLovePDF, CloudConvert)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6e3dd] text-[#474542]">
                <tr>
                  <td className="py-3.5 px-4 font-medium text-[#242322]">Fetch Webpage from URL</td>
                  <td className="py-3.5 px-4 font-semibold text-[#15803d] bg-[#faf9f7]">
                    <Check className="w-4 h-4 inline-block mr-1 text-[#15803d]" />
                    Preview with Base URL Resolution
                  </td>
                  <td className="py-3.5 px-4 text-[#5c5955]">
                    Often blocked by paywalls or captcha
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-[#242322]">Confidentiality &amp; Privacy</td>
                  <td className="py-3.5 px-4 font-semibold text-[#15803d] bg-[#faf9f7]">
                    <Check className="w-4 h-4 inline-block mr-1 text-[#15803d]" />
                    No Document Storage (URL Fetch Proxy Noted)
                  </td>
                  <td className="py-3.5 px-4 text-[#5c5955]">
                    <XIcon className="w-4 h-4 inline-block mr-1 text-[#b8322c]" />
                    Uploaded to remote cloud servers
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-[#242322]">Live Real-Time Preview</td>
                  <td className="py-3.5 px-4 font-semibold text-[#15803d] bg-[#faf9f7]">
                    <Check className="w-4 h-4 inline-block mr-1 text-[#15803d]" />
                    Side-by-Side Live Sheet Preview
                  </td>
                  <td className="py-3.5 px-4 text-[#5c5955]">
                    <XIcon className="w-4 h-4 inline-block mr-1 text-[#b8322c]" />
                    None (Blind conversion queue)
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-[#242322]">Vector Text &amp; Selectable Text</td>
                  <td className="py-3.5 px-4 font-semibold text-[#15803d] bg-[#faf9f7]">
                    <Check className="w-4 h-4 inline-block mr-1 text-[#15803d]" />
                    100% Crisp Vector (Copyable text &amp; links)
                  </td>
                  <td className="py-3.5 px-4 text-[#5c5955]">
                    Often flattened into blurry images
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-[#242322]">CSS Background Colors &amp; Gradients</td>
                  <td className="py-3.5 px-4 font-semibold text-[#15803d] bg-[#faf9f7]">
                    <Check className="w-4 h-4 inline-block mr-1 text-[#15803d]" />
                    Automatic exact print color adjust
                  </td>
                  <td className="py-3.5 px-4 text-[#5c5955]">
                    Often strips background colors to save ink
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-[#242322]">Starter Design Templates</td>
                  <td className="py-3.5 px-4 font-semibold text-[#15803d] bg-[#faf9f7]">
                    <Check className="w-4 h-4 inline-block mr-1 text-[#15803d]" />
                    Built-in Invoices, Reports, Resumes, Receipts
                  </td>
                  <td className="py-3.5 px-4 text-[#5c5955]">
                    <XIcon className="w-4 h-4 inline-block mr-1 text-[#b8322c]" />
                    None provided
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-[#242322]">File Limits &amp; Watermarks</td>
                  <td className="py-3.5 px-4 font-semibold text-[#15803d] bg-[#faf9f7]">
                    <Check className="w-4 h-4 inline-block mr-1 text-[#15803d]" />
                    No Watermarks or Mandatory Account
                  </td>
                  <td className="py-3.5 px-4 text-[#5c5955]">
                    Paid paywalls, daily conversion caps
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4 Practical Everyday Use Cases Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-[14px] p-5 border border-[#e6e3dd] space-y-2">
            <div className="w-9 h-9 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-[#242322] text-sm">Invoices &amp; Billing Slips</h3>
            <p className="text-xs text-[#474542] leading-relaxed">
              Convert itemized client invoices, receipts, and order confirmations with exact CSS table background colors, borders, and payment details.
            </p>
          </div>

          <div className="bg-white rounded-[14px] p-5 border border-[#e6e3dd] space-y-2">
            <div className="w-9 h-9 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#15803d] flex items-center justify-center font-bold">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-[#242322] text-sm">Web Articles &amp; Documentation</h3>
            <p className="text-xs text-[#474542] leading-relaxed">
              Fetch live Wikipedia articles, blog tutorials, and developer docs into cleanly paginated, printable reading sheets with working links.
            </p>
          </div>

          <div className="bg-white rounded-[14px] p-5 border border-[#e6e3dd] space-y-2">
            <div className="w-9 h-9 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] flex items-center justify-center font-bold">
              <Code2 className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-[#242322] text-sm">Resumes &amp; Portfolios</h3>
            <p className="text-xs text-[#474542] leading-relaxed">
              Compile modern HTML/CSS developer resumes and CVs into razor-sharp vector A4 documents without blurry fonts or broken lines.
            </p>
          </div>

          <div className="bg-white rounded-[14px] p-5 border border-[#e6e3dd] space-y-2">
            <div className="w-9 h-9 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-[#242322] text-sm">Dashboards &amp; Receipts</h3>
            <p className="text-xs text-[#474542] leading-relaxed">
              Export data dashboards, transaction logs, and retail POS checkout slips with automated repeating table headers across every page.
            </p>
          </div>
        </section>

        {/* Developer Print CSS Cheat Sheet Section */}
        <section className="bg-white rounded-[14px] border border-[#e6e3dd] p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
                <Code2 className="w-5 h-5" />
              </span>
              <h2 className="fz-display text-xl sm:text-2xl text-[#242322]">
                Developer Print CSS Cheat Sheet &amp; Best Practices
              </h2>
            </div>
            <p className="text-sm text-[#474542]">
              When converting HTML code or webpages to PDF, use these proven CSS rules to guarantee consistent page breaks, repeatable headers, and razor-sharp printing:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            {/* Snippet 1 */}
            <div className="p-4 bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] rounded-[12px] space-y-2">
              <div className="text-[#242322] font-semibold font-sans text-xs flex items-center justify-between">
                <span>1. Clean Multi-Page Breaks</span>
                <span className="text-[10px] bg-white border border-[#e6e3dd] px-2 py-0.5 rounded-[6px] text-[#474542]">CSS</span>
              </div>
              <p className="text-[#5c5955] font-sans text-[11px]">Forces content after this element onto a brand new page:</p>
              <pre className="overflow-x-auto text-[11px] leading-relaxed text-[#242322] bg-white p-3 rounded-[8px] border border-[#e6e3dd]">
{`.page-break {
  page-break-after: always;
  break-after: page;
}`}
              </pre>
            </div>

            {/* Snippet 2 */}
            <div className="p-4 bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] rounded-[12px] space-y-2">
              <div className="text-[#242322] font-semibold font-sans text-xs flex items-center justify-between">
                <span>2. Prevent Awkward Card / Row Splits</span>
                <span className="text-[10px] bg-white border border-[#e6e3dd] px-2 py-0.5 rounded-[6px] text-[#474542]">CSS</span>
              </div>
              <p className="text-[#5c5955] font-sans text-[11px]">Prevents tables, signatures, or cards from being sliced across pages:</p>
              <pre className="overflow-x-auto text-[11px] leading-relaxed text-[#242322] bg-white p-3 rounded-[8px] border border-[#e6e3dd]">
{`.card, tr, .signature-box {
  page-break-inside: avoid;
  break-inside: avoid;
}`}
              </pre>
            </div>

            {/* Snippet 3 */}
            <div className="p-4 bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] rounded-[12px] space-y-2">
              <div className="text-[#242322] font-semibold font-sans text-xs flex items-center justify-between">
                <span>3. Preserve Background Colors &amp; Fills</span>
                <span className="text-[10px] bg-white border border-[#e6e3dd] px-2 py-0.5 rounded-[6px] text-[#474542]">CSS</span>
              </div>
              <p className="text-[#5c5955] font-sans text-[11px]">Forces browsers to print table header colors and badges:</p>
              <pre className="overflow-x-auto text-[11px] leading-relaxed text-[#242322] bg-white p-3 rounded-[8px] border border-[#e6e3dd]">
{`* {
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}`}
              </pre>
            </div>

            {/* Snippet 4 */}
            <div className="p-4 bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] rounded-[12px] space-y-2">
              <div className="text-[#242322] font-semibold font-sans text-xs flex items-center justify-between">
                <span>4. Repeat Table Headers on Every Page</span>
                <span className="text-[10px] bg-white border border-[#e6e3dd] px-2 py-0.5 rounded-[6px] text-[#474542]">CSS</span>
              </div>
              <p className="text-[#5c5955] font-sans text-[11px]">Ensures multi-page invoice tables repeat header titles automatically:</p>
              <pre className="overflow-x-auto text-[11px] leading-relaxed text-[#242322] bg-white p-3 rounded-[8px] border border-[#e6e3dd]">
{`thead {
  display: table-header-group;
}
tfoot {
  display: table-footer-group;
}`}
              </pre>
            </div>
          </div>
        </section>

        {/* Step-by-Step Guide */}
        <section className="bg-white rounded-[14px] border border-[#e6e3dd] p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
                <BookOpen className="w-5 h-5" />
              </span>
              <h2 className="fz-display text-xl sm:text-2xl text-[#242322]">
                How to Convert HTML or URL to PDF in 3 Easy Steps
              </h2>
            </div>
            <p className="text-sm text-[#474542]">
              Transform any web link, markup, or template into a beautifully formatted PDF document in under 10 seconds:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd] space-y-3">
              <div className="w-8 h-8 rounded-[8px] bg-[#242322] text-white font-semibold flex items-center justify-center text-sm">
                1
              </div>
              <h3 className="font-semibold text-[#242322] text-base">Paste URL or HTML Code</h3>
              <p className="text-xs sm:text-sm text-[#474542] leading-relaxed">
                Enter any public website URL in the <strong>Fetch from URL</strong> tab, paste raw HTML &amp; CSS into the <strong>Code Editor</strong>, or upload a local <code className="text-[#242322] font-semibold">.html</code> file.
              </p>
            </div>

            <div className="p-5 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd] space-y-3">
              <div className="w-8 h-8 rounded-[8px] bg-[#242322] text-white font-semibold flex items-center justify-center text-sm">
                2
              </div>
              <h3 className="font-semibold text-[#242322] text-base">Configure Paper &amp; Margins</h3>
              <p className="text-xs sm:text-sm text-[#474542] leading-relaxed">
                Choose your paper format (A4, Letter, Legal), orientation (Portrait or Landscape), margins, and zoom level. The live paper sheet preview updates in real time.
              </p>
            </div>

            <div className="p-5 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd] space-y-3">
              <div className="w-8 h-8 rounded-[8px] bg-[#242322] text-white font-semibold flex items-center justify-center text-sm">
                3
              </div>
              <h3 className="font-semibold text-[#242322] text-base">Export Direct or Vector PDF</h3>
              <p className="text-xs sm:text-sm text-[#474542] leading-relaxed">
                Click <strong>Download PDF</strong> for a direct file save, or choose <strong>Vector Print</strong> for crisp selectable text and clickable hyperlinks.
              </p>
            </div>
          </div>
        </section>

        <FaqSection items={HTML_TO_PDF_FAQS} />

        {/* Related Document & PDF Tools Hub */}
        <section className="bg-white rounded-[14px] border border-[#e6e3dd] p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <span className="fz-eyebrow block">
              Related Document Tools
            </span>
            <h2 className="fz-display text-xl sm:text-2xl text-[#242322]">
              Related PDF &amp; Signature Workflows
            </h2>
            <p className="text-sm text-[#474542]">
              Pair generated PDFs with in-browser signature placement, merging, or target-KB compression:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/tools/online-signature-maker"
              className="group p-4 rounded-[12px] border border-[#e6e3dd] hover:border-[#242322] bg-[#faf9f7] hover:bg-white transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
                    <FileText className="w-4 h-4" />
                  </div>
                  <h3 className="font-semibold text-[#242322] text-sm group-hover:underline">
                    Online Signature Maker
                  </h3>
                </div>
                <p className="text-xs text-[#474542] leading-relaxed">
                  Draw or type authentic digital signatures and export as transparent PNG or 300 DPI JPEG.
                </p>
              </div>
              <div className="mt-3 flex items-center gap-1 text-xs text-[#242322] font-semibold group-hover:translate-x-1 transition-transform">
                <span>Create Signature &rarr;</span>
              </div>
            </Link>

            <Link
              href="/pdf/compress"
              className="group p-4 rounded-[12px] border border-[#e6e3dd] hover:border-[#242322] bg-[#faf9f7] hover:bg-white transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h3 className="font-semibold text-[#242322] text-sm group-hover:underline">
                    Compress PDF Online
                  </h3>
                </div>
                <p className="text-xs text-[#474542] leading-relaxed">
                  Reduce PDF document file size by up to 80% without losing readable text sharpness.
                </p>
              </div>
              <div className="mt-3 flex items-center gap-1 text-xs text-[#242322] font-semibold group-hover:translate-x-1 transition-transform">
                <span>Compress PDF &rarr;</span>
              </div>
            </Link>

            <Link
              href="/pdf/merge"
              className="group p-4 rounded-[12px] border border-[#e6e3dd] hover:border-[#242322] bg-[#faf9f7] hover:bg-white transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h3 className="font-semibold text-[#242322] text-sm group-hover:underline">
                    Merge PDF Documents
                  </h3>
                </div>
                <p className="text-xs text-[#474542] leading-relaxed">
                  Combine multiple PDF pages, marksheets, and receipts into one uniform master file.
                </p>
              </div>
              <div className="mt-3 flex items-center gap-1 text-xs text-[#242322] font-semibold group-hover:translate-x-1 transition-transform">
                <span>Merge Files &rarr;</span>
              </div>
            </Link>

            <Link
              href="/pdf/pdf-to-word"
              className="group p-4 rounded-[12px] border border-[#e6e3dd] hover:border-[#242322] bg-[#faf9f7] hover:bg-white transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
                    <FileCheck className="w-4 h-4" />
                  </div>
                  <h3 className="font-semibold text-[#242322] text-sm group-hover:underline">
                    PDF to Word DOCX
                  </h3>
                </div>
                <p className="text-xs text-[#474542] leading-relaxed">
                  Convert PDF documents into fully editable Microsoft Word (.docx) files 100% offline.
                </p>
              </div>
              <div className="mt-3 flex items-center gap-1 text-xs text-[#242322] font-semibold group-hover:translate-x-1 transition-transform">
                <span>Convert to DOCX &rarr;</span>
              </div>
            </Link>
          </div>
        </section>

        {/* Bottom Leaderboard AdSlot */}
        <div className="w-full pt-4">
          <AdSlot slotType="header-leaderboard" />
        </div>
      </div>
    </main>
  );
}

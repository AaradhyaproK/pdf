import { FaqSection } from '@/components/FaqSection';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  Cpu,
  Globe,
  HardDrive,
  Trash2,
  AlertCircle,
  ChevronRight,
} from 'lucide-react';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com';
const CANONICAL = `${SITE_URL}/data-processing`;
const OG_IMAGE = `${SITE_URL}/api/og?title=${encodeURIComponent('Data Processing Architecture & Privacy Transparency')}&category=${encodeURIComponent('Trust & Security')}&desc=${encodeURIComponent('Accurate per-tool breakdown of browser-local processing, on-demand CDN assets, network helpers, memory limits, and analytics telemetry.')}&badge=${encodeURIComponent('Transparency')}`;

export const metadata: Metadata = {
  title: 'Data Processing & Tool Architecture Details',
  description:
    'Learn which FileZenith tools process files locally in your browser, which helpers fetch URLs or CDN AI/OCR assets, memory limits, and analytics disclosures.',
  alternates: {
    canonical: CANONICAL,
  },
  openGraph: {
    title: 'Data Processing & Tool Architecture | FileZenith',
    description:
      'Exact breakdown of browser-local PDF, image, and utility processing versus network-assisted helpers, third-party CDN assets, memory limits, and logging.',
    url: CANONICAL,
    siteName: 'FileZenith',
    type: 'website',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'FileZenith Data Processing Architecture' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Data Processing & Tool Architecture | FileZenith',
    description:
      'Exact breakdown of browser-local processing versus network-assisted helpers, CDN model downloads, memory limits, and logging disclosures.',
    images: [OG_IMAGE],
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Data Processing', item: CANONICAL },
  ],
};

const questions = [
  {
    question: "What does processing a file in my browser mean?",
    answer: "The tool reads the file you select and performs the supported operation on your device. Save the result before closing the tab. Processing a file locally is separate from downloading the website and its resources.",
  },
  {
    question: "Why are there network requests when I run OCR or remove a background?",
    answer: "These features may need recognition software, language files or a model. The browser downloads those resources so it can process the selected document or image on your device.",
  },
  {
    question: "When does FileZenith send a webpage address to its server?",
    answer: "Choosing the URL option in HTML to PDF sends the address to a server to retrieve the public page. Avoid addresses containing private tokens or links intended for a single recipient.",
    related: { href: "/tools/html-to-pdf", label: "Review HTML conversion options" },
  },
  {
    question: "Does closing the tab delete files I have already downloaded?",
    answer: "No. Downloads remain wherever your browser saved them. On a shared device, check the download folder and remove any copies you no longer need.",
  },
];

export default function DataProcessingPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 text-[#474542]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#5c5955]">
        <Link href="/" className="hover:text-[#242322] transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#5c5955]" aria-hidden="true" />
        <span className="text-[#242322] font-semibold">Data Processing</span>
      </nav>

      <header className="space-y-3 p-6 sm:p-8 rounded-[16px] bg-white border border-[#e6e3dd]">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#f5f4f1] text-[#242322] text-xs font-semibold border border-[#e6e3dd]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#15803d]" aria-hidden="true" />
          <span>Transparent Processing Architecture</span>
        </div>
        <span className="fz-eyebrow block">Zero-Upload Verification</span>
        <h1 className="fz-display text-2xl sm:text-4xl text-[#242322]">
          How FileZenith Processes Files &amp; Technical Requests
        </h1>
        <p className="text-sm text-[#474542] leading-relaxed">
          FileZenith is designed for privacy-sensitive workflows: core document, image, exam-resizing, and calculator tools run locally inside your browser without uploading your files to FileZenith storage servers. Because a few specialized features require public CDN model packs or cross-origin URL lookups, this page accurately labels each category so you know what runs locally and what crosses the network.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="fz-display text-xl text-[#242322] flex items-center gap-2">
          <Cpu className="w-5 h-5 text-[#242322]" aria-hidden="true" />
          <span>1. Classification by Processing Mode</span>
        </h2>

        <div className="overflow-x-auto rounded-[14px] border border-[#e6e3dd] bg-white">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#e6e3dd] bg-[#f5f4f1]">
                <th className="p-3 sm:p-4 font-semibold text-[#242322]">Mode</th>
                <th className="p-3 sm:p-4 font-semibold text-[#242322]">Affected Tools</th>
                <th className="p-3 sm:p-4 font-semibold text-[#242322]">Network / File Behavior</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e6e3dd]">
              <tr>
                <td className="p-3 sm:p-4 font-semibold text-[#242322] align-top">
                  Local Browser Processing
                </td>
                <td className="p-3 sm:p-4 align-top">
                  All PDF compress, merge, split, edit, organize, protect, unlock, PDF-to-Word/Excel/AZW3/Image tools; Image JPG-to-PDF, compress (20KB/50KB/custom), resize, crop, format conversion, HEIC/WebP/PNG to JPG, passport/visa photo sheets; Word to Pages, Pages to Word, Numbers to Excel, invoice generator, metadata remover, and age calculator.
                </td>
                <td className="p-3 sm:p-4 align-top">
                  Processed locally in your browser where supported using JavaScript, Canvas, Web Workers, and bundled libraries (`pdf-lib`, `pdfjs-dist`, `xlsx`, `docx`, `heic2any`). Your files are not uploaded to FileZenith servers.
                </td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4 font-semibold text-[#242322] align-top">
                  Local File Execution + CDN Model/Asset Fetch
                </td>
                <td className="p-3 sm:p-4 align-top">
                  <Link href="/pdf/ocr" className="text-[#242322] font-semibold underline underline-offset-4">/pdf/ocr</Link>,{' '}
                  <Link href="/image/remove-background" className="text-[#242322] font-semibold underline underline-offset-4">/image/remove-background</Link>,{' '}
                  <Link href="/tools/online-signature-maker" className="text-[#242322] font-semibold underline underline-offset-4">/tools/online-signature-maker</Link> (Type Mode fonts)
                </td>
                <td className="p-3 sm:p-4 align-top">
                  Your PDF pages, images, and signature strokes remain inside your browser. However, running OCR fetches Tesseract WASM/traineddata from <code>cdn.jsdelivr.net</code>; removing backgrounds fetches ONNX/WASM weights from <code>staticimgly.com</code>; and signature font previews load cursive stylesheets from <code>fonts.googleapis.com</code>.
                </td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4 font-semibold text-[#242322] align-top">
                  Server-Assisted / External API Lookup
                </td>
                <td className="p-3 sm:p-4 align-top">
                  <Link href="/tools/html-to-pdf" className="text-[#242322] font-semibold underline underline-offset-4">/tools/html-to-pdf</Link> (&quot;Fetch URL&quot; mode),{' '}
                  <Link href="/contact" className="text-[#242322] font-semibold underline underline-offset-4">/contact</Link>
                </td>
                <td className="p-3 sm:p-4 align-top">
                  Browser security (CORS) prevents directly reading remote websites. Entering a live URL in HTML-to-PDF sends only that URL to <code>POST /api/fetch-url</code> (raw HTML code/file input stays local). Contact messages submit to <code>POST /api/contact</code>.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 sm:p-6 rounded-[14px] bg-white border border-[#e6e3dd] space-y-2.5">
          <h2 className="text-base font-semibold text-[#242322] flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-[#242322]" aria-hidden="true" />
            <span>2. File Storage &amp; Logging</span>
          </h2>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#474542] list-disc pl-5">
            <li>FileZenith does not maintain cloud file buckets or databases storing your uploaded PDFs, photos, or converted outputs.</li>
            <li>Uploaded documents are never logged to application analytics, server access payloads, or error telemetry.</li>
            <li>Browser <code>localStorage</code> and <code>sessionStorage</code> are used strictly for anonymous local UI state (such as consent preference, dismissed banners, and device-only visit counters) without transmitting data to servers.</li>
            <li>Submitting the <Link href="/contact" className="text-[#242322] font-semibold underline underline-offset-4">Contact form</Link> delivers your inquiry fields (`name`, `email`, `subject`, `message`) to our support webhook when configured.</li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-[14px] bg-white border border-[#e6e3dd] space-y-2.5">
          <h2 className="text-base font-semibold text-[#242322] flex items-center gap-2">
            <Trash2 className="w-4 h-4 text-[#242322]" aria-hidden="true" />
            <span>3. Browser Memory, Limits &amp; Tab Close</span>
          </h2>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#474542] list-disc pl-5">
            <li><strong className="text-[#242322]">Device Memory Limits:</strong> Local PDF rendering, OCR, and AI segmentation execute inside browser RAM. Large multi-hundred-megabyte files on low-memory mobile devices may fail or trigger out-of-memory browser resets.</li>
            <li><strong className="text-[#242322]">Safety Caps:</strong> Exam/ID photo studios enforce sensible guards such as a <code>25 MB</code> input ceiling and <code>4096px</code> canvas limits to avoid freezing mobile tabs.</li>
            <li><strong className="text-[#242322]">Closing the Tab:</strong> Resetting a tool or closing the browser tab releases React state, Canvas buffers, TypedArrays, and temporary <code>blob:</code> Object URLs held in that page session.</li>
          </ul>
        </div>
      </section>

      <section className="p-5 sm:p-6 rounded-[14px] bg-white border border-[#e6e3dd] space-y-3">
        <h2 className="text-base sm:text-lg font-semibold text-[#242322] flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#242322]" aria-hidden="true" />
          <span>4. Analytics, Advertising &amp; Embedded Third-Party Services</span>
        </h2>
        <p className="text-xs sm:text-sm text-[#474542] leading-relaxed">
          Even when using local file tools, standard web requests can share technical browser request metadata (such as IP address, user-agent, page URL, and timestamps) with hosting/CDN infrastructure and optional measurement tags:
        </p>
        <ul className="space-y-1.5 text-xs sm:text-sm text-[#474542] list-disc pl-5">
          <li><strong className="text-[#242322]">Google Analytics (GA4):</strong> Configured with IP anonymization, Google Signals disabled, and ad-data redaction. Event tracking records only non-document operational events (tool slug, preset name, broad input/output file size buckets, generic status, or error category) — never filenames, extracted PDF text, or document content.</li>
          <li><strong className="text-[#242322]">Google AdSense:</strong> Loaded asynchronously for supported pages after consent/idle rules; manages advertising cookies subject to your choices in <Link href="/privacy" className="text-[#242322] font-semibold underline underline-offset-4">Privacy Policy</Link>.</li>
          <li><strong className="text-[#242322]">Third-Party Assets &amp; Widgets:</strong> Optional badge previews load from <code>api.producthunt.com</code>, and optional Cloudflare Web Analytics loads from <code>static.cloudflareinsights.com</code> when configured.</li>
        </ul>
      </section>

      <section className="p-5 sm:p-6 rounded-[14px] bg-[#f5f4f1] border border-[#e6e3dd] space-y-2 text-xs sm:text-sm text-[#474542]">
        <p className="font-semibold text-[#242322] flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-[#b45309] shrink-0" aria-hidden="true" />
          <span>Compliance &amp; Security Note</span>
        </p>
        <p className="text-[#474542]">
          FileZenith provides free browser tools designed for privacy-sensitive workflows, without formal third-party compliance audits, BAAs, or regulatory certifications (such as HIPAA or SOC 2 attestations). Review our{' '}
          <Link href="/privacy" className="font-semibold text-[#242322] underline underline-offset-4">Privacy Policy</Link>,{' '}
          <Link href="/security" className="font-semibold text-[#242322] underline underline-offset-4">Security Architecture</Link>, and{' '}
          <Link href="/terms" className="font-semibold text-[#242322] underline underline-offset-4">Terms of Service</Link>, or browse our{' '}
          <Link href="/pdf-tools" className="font-semibold text-[#242322] underline underline-offset-4">PDF Tools</Link> and{' '}
          <Link href="/image-tools" className="font-semibold text-[#242322] underline underline-offset-4">Image Tools</Link>.
        </p>
      </section>
      <FaqSection items={questions} />
    </main>
  );
}

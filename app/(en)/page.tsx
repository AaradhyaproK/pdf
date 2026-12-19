import type { Metadata } from 'next';
import { LazyAdSlot } from '@/components/LazyAdSlot';
import { LandingToolGrid } from '@/components/LandingToolGrid';
import { HomepageTrustSection } from '@/components/HomepageTrustSection';
import { FaqSection } from '@/components/FaqSection';
import { HomepageKnowledgeHub } from '@/components/HomepageKnowledgeHub';
const HOMEPAGE_FAQS = [
  {
    question: "How do I find the right FileZenith tool for my file?",
    answer: "Search for the result you want, such as “merge PDF”, “photo under 50 KB” or “Pages to Word”. You can also filter by file type or task. Use the bookmark on a tool to save it in this browser.",
  },
  {
    question: "Are FileZenith tools free to use without an account?",
    answer: "Yes. You can open a tool, process a file and download the result without registering. FileZenith adds no watermark to your output.",
  },
  {
    question: "Do I have to upload my files to use FileZenith?",
    answer: "The main PDF and image tools work in your browser. OCR and background removal may download extra resources. Using the URL option in HTML to PDF sends that address to a server to retrieve the webpage.",
    related: { href: "/data-processing", label: "Check how each feature handles data" },
  },
  {
    question: "Can I use the tools on an iPhone or Android phone?",
    answer: "Yes. Choose a file from your phone, complete the task and save the result. If a large scan makes the tab reload, try a smaller batch or a device with more memory.",
  },
  {
    question: "Where can I find the file I just downloaded?",
    answer: "Check your browser’s downloads list or your Downloads folder. On iPhone, if the Share menu opens, choose Save to Files and pick a folder. If a preview opens instead, don’t close it until you’ve saved a copy.",
  },
  {
    question: "What is the difference between resizing a PDF and compressing it?",
    answer: "Resize a PDF to change the size of the paper it prints on. Compress it to reduce the number of KB or MB in the file. If you need both, adjust the paper size first and check the final file size.",
    related: { href: "/pdf-tools", label: "Browse PDF tools" },
  },
];

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Free PDF, Image & Office Tools Online | FileZenith',
  description:
    'Merge and compress PDFs, convert JPG to PDF, check page sizes for printing and open Apple Pages files in Word. Free browser tools with no sign-up.',
  alternates: {
    canonical: 'https://www.filezenith.com/',
  },
  openGraph: {
    title: 'Free PDF, Image & Office Tools Online | FileZenith',
    description:
      'Merge and compress PDFs, convert JPG to PDF, check page sizes for printing and open Apple Pages files in Word. Free browser tools with no sign-up.',
    url: 'https://www.filezenith.com',
    siteName: 'FileZenith',
    images: [
      {
        url: 'https://www.filezenith.com/filezenith-og.png',
        width: 1200,
        height: 630,
        alt: 'FileZenith — Private Browser PDF, JPG to PDF & Office Tools',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free PDF, Image & Office Tools Online | FileZenith',
    description:
      'Merge PDFs, prepare pages for printing, convert photos and open Apple Pages files in Word. Use free tools in your browser.',
    images: ['https://www.filezenith.com/filezenith-og.png'],
  },
};

const JSON_LD_SCHEMAS = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'FileZenith',
    url: 'https://www.filezenith.com',
    logo: 'https://www.filezenith.com/icon-512x512.png',
    description:
      'Browser-based PDF, JPG to PDF, image, Apple iWork, and document tools designed for client-side workflows without uploads.',
    sameAs: ['https://www.instagram.com/file_zenith/'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'FileZenith Online PDF, JPG to PDF & Office Studio',
    operatingSystem: 'Any (Web Browser)',
    applicationCategory: 'BusinessApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  },
];

export default function HomePage() {
  return (
    <main className="fz-home">
      {/* Inject Structured Data Schemas */}
      {JSON_LD_SCHEMAS.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <LandingToolGrid />
      <div className="fz-wrap">
        <LazyAdSlot slotType="header-leaderboard" />
      </div>
      <HomepageTrustSection />
      <HomepageKnowledgeHub />
      <FaqSection items={HOMEPAGE_FAQS} className="fz-wrap fz-home-faq" />
    </main>
  );
}

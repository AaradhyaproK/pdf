import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DeferredGlobalOverlays } from '@/components/DeferredGlobalOverlays';
import { DeferredThirdPartyScripts } from '@/components/DeferredThirdPartyScripts';
import { ADSENSE_PUBLISHER_ID } from '@/lib/ads-config';
import { CONSENT_DEFAULT_SNIPPET } from '@/lib/consent';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter', preload: false });

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

const GA4_MEASUREMENT_ID = 'G-J7BLZG6H57';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com'),
  title: {
    default: 'FileZenith — Free PDF, Image & Online Utility Tools',
    template: '%s | FileZenith',
  },
  description: 'Convert JPG to PDF, compress and edit documents, check paper sizes and work with Apple Pages and Numbers files in your browser.',
  keywords: 'filezenith, jpg to pdf free online, word to pages, docx to pages, pages to word, numbers to excel, compress pdf, merge pdf, edit pdf online, heic to jpg, client-side tools',
  authors: [{ name: 'Aaradhya Pathak', url: 'https://www.filezenith.com/about' }],
  creator: 'Aaradhya Pathak',
  publisher: 'Snab Innovations',
  category: 'technology',
  manifest: '/manifest.json',
  alternates: {
    types: {
      'application/opensearchdescription+xml': [
        { url: '/opensearch.xml', title: 'FileZenith Tools' },
      ],
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'FileZenith',
  },
  icons: {
    icon: [
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/filezenith-logo.png',
    apple: [
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
  },
  openGraph: {
    title: 'Free PDF, Image & Office Tools | FileZenith',
    description: 'Merge and compress PDFs, resize pages for print, convert photos and work with Apple Pages and Numbers files in your browser.',
    url: 'https://www.filezenith.com',
    siteName: 'FileZenith',
    images: [
      {
        url: 'https://www.filezenith.com/filezenith-og.png',
        width: 1200,
        height: 630,
        alt: 'FileZenith — Free PDF and Image Tools',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free PDF, Image & Office Tools | FileZenith',
    description: 'Convert documents, prepare PDFs for print and resize images in your browser.',
    images: ['https://www.filezenith.com/filezenith-og.png'],
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  other: {
    'google-adsense-account': ADSENSE_PUBLISHER_ID,
  },
};

import { MobileBottomNav } from '@/components/MobileBottomNav';
import { NavigationProgressBar } from '@/components/NavigationProgressBar';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filezenith.com';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'FileZenith',
    alternateName: ['File Zenith', 'FileZenith PDF & Image Studio'],
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/?q={search_term_string}#tools`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html lang="en" className="h-full scroll-smooth light">
      {/*
        Explicit <head> so the consent default can be emitted as a real,
        synchronous inline script inside the document head.

        The ordering here is REQUIRED by Google Consent Mode v2: the
        `gtag('consent','default', ...)` call must execute *before* any Google
        tag (gtag.js / adsbygoogle.js) runs, otherwise those tags fire with
        implicit consent.

        React 19 hoists raw `<script async src=...>` elements to the very top
        of <head>, which would place them ahead of this snippet. The Google tag
        loaders are therefore injected with a small inline loader that runs
        immediately after the consent default, so the order is guaranteed.

        They are also deliberately NOT rendered via `next/script`: Next's Script
        component adds a `data-nscript` attribute, and the Google AdSense
        loader explicitly rejects it ("AdSense head tag doesn't support
        data-nscript attribute"), which stops it from being recognised as the
        site-wide AdSense tag.
      */}
      <head>
        {/* 1. Consent Mode v2 defaults — MUST be the first script to run. */}
        <script
          id="google-consent-default"
          dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT_SNIPPET }}
        />

        {/* Site-wide structured data. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </head>

      <body className={`${inter.className} ${inter.variable} min-h-full flex flex-col bg-[#f7f9fd] text-[#142440] antialiased`}>
        <NavigationProgressBar />
        <Navbar />
        <div className="flex-1 pb-24 md:pb-0">{children}</div>
        <Footer />
        <MobileBottomNav />
        <DeferredGlobalOverlays />

        {/* Deferred third-party AdSense, GA4 & Cloudflare Analytics scripts loaded after idle/interaction so LCP is unblocked. */}
        <DeferredThirdPartyScripts adsenseClient={ADSENSE_PUBLISHER_ID} ga4Id={GA4_MEASUREMENT_ID} />
      </body>
    </html>
  );
}

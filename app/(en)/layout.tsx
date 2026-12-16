import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DeferredGlobalOverlays } from '@/components/DeferredGlobalOverlays';
import { DeferredThirdPartyScripts } from '@/components/DeferredThirdPartyScripts';
import { ADSENSE_PUBLISHER_ID } from '@/lib/ads-config';
import { CONSENT_DEFAULT_SNIPPET } from '@/lib/consent';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

export const viewport: Viewport = {
  themeColor: '#faf9f7',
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
  description: 'FileZenith is an all-in-one private online file studio. Compress PDF, edit documents, convert PNG to JPG, pics to PDF, remove background, and generate QR codes 100% privately inside your browser.',
  keywords: 'filezenith, file zenith, filezenith.com, pdf compressor, edit pdf online, merge pdf, pics to pdf, png to jpg, png to pdf, remove background, qr generator, client-side web tools, compress pdf to 200kb, ssc photo resizer, signature resizer',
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
    title: 'FileZenith — 100% Free Online PDF, Image & Utility Studio',
    description: 'All-in-one private online file studio with 100+ tools. Compress PDF, convert images, resize exam photos, and calculate EMI/SIP/GST — 100% free, zero server upload.',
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
    title: 'FileZenith — 100% Free Online PDF, Image & Utility Studio',
    description: 'All-in-one private online file studio. 100+ tools. Zero server upload.',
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
      target: `${siteUrl}/studio?q={search_term_string}`,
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

        {/* 2. Critical font origin hint only (ad/analytics preconnects removed to protect LCP). */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* 3. Site-wide structured data. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>

      <body className={`${inter.className} ${inter.variable} min-h-full flex flex-col bg-[#faf9f7] text-[#242322] antialiased`}>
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

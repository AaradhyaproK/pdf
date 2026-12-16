import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '../../globals.css';
import { RegionalNavbar, RegionalFooter } from '@/components/regional/RegionalChrome';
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
    default: 'FileZenith हिंदी — मुफ़्त PDF, आधार व सरकारी फॉर्म टूल्स',
    template: '%s | FileZenith',
  },
  description:
    'ब्राउज़र में बिना अपलोड मुफ़्त PDF कम्प्रेशन, SSC व रेलवे फोटो रिसाइज़र, पैन 213×213 और e-Aadhaar प्रिंट टूल्स का उपयोग करें।',
  manifest: '/manifest.json',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'google-adsense-account': ADSENSE_PUBLISHER_ID,
  },
};

export default function HindiRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi" className="h-full scroll-smooth light">
      <head>
        <script
          id="google-consent-default"
          dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT_SNIPPET }}
        />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} ${inter.variable} min-h-full flex flex-col bg-[#faf9f7] text-[#242322] antialiased`}>
        <RegionalNavbar locale="hi" />
        <div className="flex-1">{children}</div>
        <RegionalFooter locale="hi" />
        <DeferredGlobalOverlays />
        <DeferredThirdPartyScripts adsenseClient={ADSENSE_PUBLISHER_ID} ga4Id={GA4_MEASUREMENT_ID} />
      </body>
    </html>
  );
}

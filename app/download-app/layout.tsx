import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Install FileZenith Web App | Browser PDF & Image Tools',
  description:
    'Install FileZenith as a desktop or mobile web app on Android, iPhone, Mac, and Windows for fast browser PDF and image tools without store downloads.',
  alternates: {
    canonical: 'https://www.filezenith.com/download-app',
  },
  openGraph: {
    title: 'Install FileZenith Web App | Browser PDF & Image Tools',
    description:
      'Install FileZenith as a desktop or mobile web app on Android, iPhone, Mac, and Windows for fast browser PDF and image tools.',
    url: 'https://www.filezenith.com/download-app',
    siteName: 'FileZenith',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://www.filezenith.com/api/og?title=Install+FileZenith+Web+App&category=Web+App',
        width: 1200,
        height: 630,
        alt: 'Install FileZenith Web App on Android, iOS, Mac, and Windows',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Install FileZenith Web App | Browser PDF & Image Tools',
    description:
      'Install FileZenith on Android, iPhone, Mac, and Windows for browser-based PDF, image, and exam tools.',
    images: [
      'https://www.filezenith.com/api/og?title=Install+FileZenith+Web+App&category=Web+App',
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

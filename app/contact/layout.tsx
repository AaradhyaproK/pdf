import type { Metadata } from 'next';

const OG =
  'https://www.filezenith.com/api/og?title=Contact%20FileZenith%20Support&category=Support&badge=FileZenith';

export const metadata: Metadata = {
  title: 'Contact Support & Developer Team | FileZenith',
  description:
    'Contact FileZenith support for bug reports, privacy questions, feature feedback, or portal preset corrections. Reach our developer team directly.',
  alternates: {
    canonical: 'https://www.filezenith.com/contact',
  },
  openGraph: {
    title: 'Contact Support & Developer Team | FileZenith',
    description:
      'Report bugs, ask privacy questions, or contact the FileZenith software team.',
    url: 'https://www.filezenith.com/contact',
    siteName: 'FileZenith',
    type: 'website',
    images: [{ url: OG, width: 1200, height: 630, alt: 'Contact FileZenith Support' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Support & Developer Team | FileZenith',
    description:
      'Report bugs, ask privacy questions, or contact the FileZenith software team.',
    images: [OG],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

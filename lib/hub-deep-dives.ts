import type { ToolDeepDive } from './tool-deep-dives';

export const HUB_AND_PRESET_DEEP_DIVES: Record<string, ToolDeepDive> = {
  '/pdf-tools': {
    slug: '/pdf-tools',
    badge: 'Local PDF Engine Overview',
    heading: 'How Client-Side PDF Editing, Compression & Conversion Work',
    subheading:
      'What stays strictly on your device versus when optical character recognition fetches static language files.',
    sections: [
      {
        title: 'Digital Vector PDFs vs Scanned Image PDFs',
        paragraphs: [
          'Understanding what sits inside your PDF prevents wasted trial and error. Files saved straight from Microsoft Word, Google Docs, or accounting software hold compact vector fonts—tools like Merge, Split, PDF to Word, and PDF to Excel manipulate those text objects at original crispness.',
          'Flat camera scans and flatbed scanner exports store full-page JPEG bitmaps. Use Compress PDF (100KB–1MB presets) to downsample scanned DPI cleanly, or run PDF OCR when you need copyable text out of scans.',
        ],
      },
    ],
  },

  '/image-tools': {
    slug: '/image-tools',
    badge: 'JPG to PDF & Canvas Pipeline',
    heading: 'Choosing the Right Format, Aspect Ratio & Compression Mode',
    subheading:
      'Turn smartphone photos into crisp A4 PDFs, decode iPhone HEIC files on Windows, and strip hidden GPS tags.',
    sections: [
      {
        title: 'Why JPG to PDF & HEIC Conversion Matter on Windows & Portals',
        paragraphs: [
          'Modern phones save space with `.heic` containers and browsers save `.webp` images that older Windows apps and web portals refuse to accept. Converting to baseline `.jpg` with explicit white background fill—or bundling multi-page scans with JPG to PDF—resolves formatting blockers right in browser memory.',
        ],
      },
    ],
  },

  '/utility-tools': {
    slug: 'utility-tools',
    badge: 'Cross-Platform Document Bridge',
    heading: 'Moving Documents Between Apple iWork, Windows Word & Excel',
    subheading:
      'Practical notes on Word (.docx) <-> Apple Pages (.rtf/.pages) and Apple Numbers <-> Excel conversion.',
    sections: [
      {
        title: 'Why Mac-to-PC Files Break Without Format Bridges',
        paragraphs: [
          'Apple Pages and Numbers store compressed `.iwa` protobuf containers that Windows PCs cannot open natively without iCloud sign-in, while Mac users opening complex Windows `.docx` drafts often run into font or macro alerts.',
          'FileZenith unpacks `.pages` and `.numbers` locally into `.docx`/`.xlsx` on Windows, and converts `.docx` into clean Apple Pages-ready `.rtf` files that open cleanly for native editing on Mac and iPad.',
        ],
      },
    ],
  },
};

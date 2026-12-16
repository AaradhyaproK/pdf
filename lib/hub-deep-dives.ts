import type { ToolDeepDive } from './tool-deep-dives';

export const HUB_AND_PRESET_DEEP_DIVES: Record<string, ToolDeepDive> = {
  '/pdf-tools': {
    slug: '/pdf-tools',
    badge: 'Browser PDF Architecture',
    heading: 'Working with PDFs Locally: Compression, Merging, OCR & Redaction Standards',
    subheading: 'How client-side PDF object graphs, font subsetting, and raster optimization prepare documents for official Indian and global portals.',
    sections: [
      {
        title: '1. Target-Size Compression Without Unreadable Vector Text',
        paragraphs: [
          'Academic admissions, university portals, and Indian recruitment boards routinely reject multi-page mark-sheet PDFs that exceed 100KB, 200KB, 300KB, or 500KB limits. Naive PDF compressors flatten vector text into low-DPI bitmaps, which blurs roll numbers and stamps.',
          'FileZenith distinguishes between vector glyph streams and embedded raster scans inside pdf-lib and PDF.js pipelines. You can tune output byte size selectively for strict portals—such as /pdf/compress-to-100kb for scholarship uploads or /pdf/compress-to-300kb for UPSC and court filings—while preserving crisp vector clarity wherever fonts exist.'
        ],
        bullets: [
          'Strict byte ceilings: 100KB, 200KB, 300KB, 500KB, and 1MB workflows inside browser memory.',
          'Document bundling: Merge Class 10, Class 12, and degree PDFs via /pdf/combine-marksheets before shrinking.'
        ]
      },
      {
        title: '2. Security, Redaction, and Aadhaar KYC Safety',
        paragraphs: [
          'Financial statements, income proofs, and e-Aadhaar PDFs contain sensitive taxpayer IDs, QR barcodes, and account balances that should not be uploaded to public SaaS servers. Masking the first 8 digits of an Aadhaar card or removing a known e-Aadhaar owner password happens inside active tab memory.',
          'For permanent visual sanitization before sharing legal exhibits, /pdf/redact rasterizes and flattens covered regions rather than simply placing reversible vector rectangles above hidden text.'
        ],
        bullets: [
          'UIDAI-style masking via /pdf/mask-aadhaar keeps the final 4 digits visible for offline hotel or bank verification.',
          'User-owned password removal (/pdf/remove-password) and 128-bit RC4 protection (/pdf/protect) execute directly on your device.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Which FileZenith PDF size preset suits college marksheets vs govt forms?',
        answer: 'Use 100KB or 200KB presets for scholarship and recruitment certificate slots, 300KB for UPSC or judicial filings, and 500KB for merged multi-year marksheet bundles.'
      },
      {
        question: 'Does editing or unlocking a PDF upload files to remote servers?',
        answer: 'No. Core PDF compression, merging, splitting, redaction, Aadhaar masking, encryption, and password unlocking run inside local browser memory. See our Data Processing page for exceptions like URL-to-PDF fetch.'
      }
    ]
  },

  '/image-tools': {
    slug: '/image-tools',
    badge: 'HTML5 Canvas & Codec Pipeline',
    heading: 'Raster Conversion, Byte-Exact JPEG Scaling & Background Cutouts',
    subheading: 'Managing progressive JPEG quantization, HEIC iPhone decoding, PNG alpha compositing, and 300 DPI biometric crops locally.',
    sections: [
      {
        title: '1. Exact-KB Compression for Strict Upload Validators',
        paragraphs: [
          'Standard export menus adjust an abstract quality percentage (0–100%), leaving applicants guessing whether a portrait hits 48KB or 54KB. Recruitment and PAN portals reject uploads if a JPEG misses the target kilobyte bracket by a single KB.',
          'FileZenith executes an iterative binary search over Canvas JPEG quality factors—paired with optional max-dimension scaling—so files converge cleanly below 20KB, 50KB, or 100KB without over-degrading facial contrast.'
        ],
        bullets: [
          'Instant conversion between Apple HEIC, WebP, SVG, PNG (transparent alpha preserved or white-backed), and JPEG.',
          'Batch photo compilation straight into downloadable PDFs with /image/pics-to-pdf.'
        ]
      },
      {
        title: '2. Biometric Print Sheets & Local Neural Cutouts',
        paragraphs: [
          'International visa portals and Indian passport counters require precise head-height fractions, eye levels, and solid white or off-white backgrounds. Both our Passport Photo Maker and Visa Photo Maker output ready-to-print 4×6-inch sheets alongside digital upload files.',
          'For clean portrait or product isolation, /image/remove-background downloads its segmentation weights cleanly into browser cache and runs inference on your device without server-side image storage.'
        ],
        bullets: [
          'Includes presets for US DS-160 (2×2 in), Schengen/India (3.5×4.5 cm), and PAN 213×213 px @ 300 DPI.',
          'Supports quick social artwork inspection via /social/youtube-thumbnail-downloader and color sampling.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Why does PNG turn black or become larger than expected when converted to JPG?',
        answer: 'JPEG does not support transparent alpha channels. Our converter automatically paints transparent PNG pixels onto a clean white backdrop so signatures and portraits do not turn black.'
      },
      {
        question: 'Can Windows PCs convert iPhone HEIC images without installing codecs?',
        answer: 'Yes. Drop .heic or .heif shots into /image/convert-heic to decode and export universal JPGs directly in Chrome, Edge, or Firefox.'
      }
    ]
  },

  '/utility-tools': {
    slug: '/utility-tools',
    badge: 'Productivity & Developer Toolkit',
    heading: 'Cross-Platform Office Parsing, Financial Math & Client-Side Security Utilities',
    subheading: 'Translating Apple iWork XML/protobuf packages, computing Indian payroll/loan math, scrubbing EXIF metadata, and encoding text offline.',
    sections: [
      {
        title: '1. Apple iWork (.pages, .numbers, .key) Document Interoperability',
        paragraphs: [
          'Teams switching between macOS/iOS and Windows frequently hit blocked attachments saved as Apple Pages (.pages), Numbers (.numbers), or Keynote (.key). Most web converters upload those proprietary archives to cloud clusters.',
          'FileZenith unpacks the ZIP container and embedded index/QuickLook streams inside browser memory, extracting text hierarchy, tables, and worksheets into standard DOCX, XLSX, or PDF files.'
        ],
        bullets: [
          'Convert in both directions: /utility/pages-to-word, /utility/word-to-pages, /utility/numbers-to-excel, and /utility/excel-to-numbers.',
          'Generate clean print-ready PDFs or slide extracts from Apple Keynote via /utility/keynote-to-powerpoint.'
        ]
      },
      {
        title: '2. Offline Metadata Scrubbing, Cryptography & Developer Inspection',
        paragraphs: [
          'Smartphone photographs embed GPS coordinates, camera serial details, and timestamps, while PDFs store author usernames and software revisions. /utility/metadata-remover strips those hidden EXIF and document properties before public uploads.',
          'Software engineers can also verify installer integrity using Web Crypto SHA-256 checksums (/utility/hash-generator), beautify JSON (/utility/json-formatter), and generate static QR codes without leaking internal tokens.'
        ],
        bullets: [
          'Password generation runs locally via window.crypto.getRandomValues() with zero server persistence.',
          'All text counters, typing WPM tests, Base64, and URL encoders work offline once loaded.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Can I convert Apple .pages or .numbers files on a Windows PC without iCloud?',
        answer: 'Yes. Select your .pages or .numbers file in our converters to extract content directly in any Windows or Android browser.'
      },
      {
        question: 'Are generated QR codes or cryptographically generated passwords stored on FileZenith?',
        answer: 'Never. Static QR codes are generated purely in browser Canvas/SVG, and random passwords stay strictly in local memory.'
      }
    ]
  },

  '/calculators': {
    slug: '/calculators',
    badge: 'Indian Finance & Academic Formulas',
    heading: 'Transparent Formulas for Tax Regimes, Loans, EPF, State Electricity & CGPA',
    subheading: 'Standardized financial compounding, Indian income-tax slab comparisons, state DISCOM domestic tariff estimations, and university grade scales.',
    sections: [
      {
        title: '1. Indian Income Tax, Take-Home CTC & Retirement Compounding',
        paragraphs: [
          'Comparing salaried take-home pay requires separating employer statutory deductions from gross allowances. Our Old vs New Regime Tax Calculator reflects AY 2027-28 slab structures, standard deduction, and rebate cliffs, while /utility/salary-calculator breaks out monthly EPF, Professional Tax, and estimated TDS.',
          'Long-term wealth tools—including 8.25% EPFO compounding (/utility/epf-calculator), regular SIP (/utility/sip-calculator), and annual Step-Up SIP—illustrate compound growth transparently.'
        ],
        bullets: [
          'Amortization breakdowns for home/car EMI (/utility/emi-calculator) and two-wheeler down-payment math (/utility/bike-emi-calculator).',
          'Instant CGST/SGST inclusive and exclusive billing math via /utility/gst-calculator.'
        ]
      },
      {
        title: '2. Academic Eligibility, Marks Conversion & Utility Tariff Math',
        paragraphs: [
          'Government notifications check applicant age down to exact years, months, and days on fixed cut-off dates. Our Age Calculator computes exact cut-off age for SSC, UPSC, and defence notifications alongside birthday milestones.',
          'Students can convert CBSE (× 9.5) and university CGPA/SGPA grades into percentages, and households can verify slab-wise DISCOM power bills from monthly meter unit readings.'
        ],
        bullets: [
          'Covers state electricity presets including Maharashtra (MSEDCL), Delhi (BSES), UP (UPPCL), and Karnataka (BESCOM).',
          'Outputs numbers in Indian Lakhs/Crores or international words for cheque writing.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Are statutory tax, EPF, and state power slab outputs exact bills?',
        answer: 'Our calculators apply documented slab formulas for estimation and planning. Always verify exact surcharge/cess items against your official Form 16, EPFO passbook, or DISCOM bill.'
      },
      {
        question: 'Can I calculate my age against an exam cut-off date in the future or past?',
        answer: 'Yes. Adjust the target reference date in /utility/age-calculator to match any UPSC, SSC, or state PSC cutoff date.'
      }
    ]
  },

  '/govt-job-tools': {
    slug: '/govt-job-tools',
    badge: 'Recruitment & Exam Sizing Guide',
    heading: 'Preparing Photos, Signatures & Certificate PDFs for Indian Competitive Exams',
    subheading: 'Practical sizing checks for SSC, UPSC OTR, IBPS/SBI banking, Railway RRB, NTA NEET/JEE/CUET, BPSC, and Maharashtra MPSC forms.',
    sections: [
      {
        title: '1. Avoiding Automatic Portal Rejections (Pixels, Aspect Ratio & Byte Brackets)',
        paragraphs: [
          'Central agencies (SSC, UPSC, IBPS, NTA, RRB) run automated validation scripts during online registration. Uploading a square photo into a 3.5×4.5 cm slot stretches facial landmarks, while a 9KB signature or 52KB photo fails strict server min/max checks.',
          'Each preset on FileZenith locks the exact target aspect ratio—such as 350×350 square for UPSC OTR or 200×230 px for IBPS PO/Clerk—and compresses toward a safe middle kilobyte target.'
        ],
        bullets: [
          'Separate signature presets clean grey notebook shadows cleanly into 10KB–20KB JPEGs.',
          'Dedicated NTA presets handle both 3.5×4.5cm portraits and 4×6-inch NEET postcard layouts.'
        ]
      },
      {
        title: '2. Mandatory Name/Date Banners & Aadhaar KYC Protection',
        paragraphs: [
          'Several notifications stipulate printing the candidate name and Date of Photograph (DOP) across a clean bottom white strip on the portrait, or bundling passport portrait + signature into one vertical file.',
          'When submitting identity documents for exam verification or scholarships, mask the first 8 digits of e-Aadhaar offline via /pdf/mask-aadhaar and shrink multi-page certificates under 200KB–300KB locally.'
        ],
        bullets: [
          'Regional portals: use /hi for Hindi instructions or /mr for MPSC & Maharashtra Police Bharti.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Do govt exam portals allow PNG or WebP uploads instead of JPG?',
        answer: 'Most Indian recruitment portals strictly demand .jpg or .jpeg images. FileZenith automatically converts phone PNG, WebP, or HEIC shots into clean .jpg exports.'
      },
      {
        question: 'How old can a candidate passport photograph be on UPSC or SSC forms?',
        answer: 'Most notices require a photograph captured within the past 3 months (or 10 days for UPSC) against a plain light background. Always verify the live exam bulletin before uploading.'
      }
    ]
  },

  '/csc-cyber-cafe-tools': {
    slug: '/csc-cyber-cafe-tools',
    badge: 'VLE & Cyber Cafe Productivity',
    heading: 'No-Photoshop Counter Workstation for CSC VLEs, Setu & Jan Seva Kendras',
    subheading: 'One-click e-Aadhaar A4/PVC layout cropping, PAN 213×213 photo & signature prep, password unlocking, and 500KB marksheet bundling.',
    sections: [
      {
        title: '1. Instant PVC & A4 Print Layouts Without Complex Desktop Actions',
        paragraphs: [
          'Common Service Centres (CSCs), Maharashtra Setu Kendras, and cyber cafes spend minutes manually cropping password-protected e-Aadhaar PDFs or adjusting image PPI inside Photoshop for customer PAN applications.',
          'With FileZenith, operators unlock user-supplied e-Aadhaar/bank PDFs in browser memory, crop front and back strictly to ISO 85.6×54 mm PVC card or multi-card A4 print sheets (/tools/aadhaar-card-print), and align NSDL/UTIITSL Form 49A 213×213 px @ 300 DPI photos in seconds.'
        ],
        bullets: [
          'Fast customer photo/signature joining (/tools/photo-signature-joiner) for university and scholarship portals.',
          'Client-side luminance cleanup removes mobile-camera paper shadows from walk-in signatures.'
        ]
      },
      {
        title: '2. Zero Customer Data Exposure on Shared Counter PCs',
        paragraphs: [
          'Handling customer Aadhaar cards, PAN scans, caste certificates, and bank statements requires strict hygiene—cloud conversion sites save customer uploads on unknown servers and burn slow shop bandwidth.',
          'Because core PDF unlocking, merging, marksheet compression (/pdf/combine-marksheets), and Aadhaar masking execute directly inside local browser RAM on your shop computer, closing the customer tab immediately releases document memory buffers.'
        ],
        bullets: [
          'Dedicated Hindi (/hi) and Marathi (/mr) operator tools available directly on mobile and counter PCs.'
        ]
      }
    ],
    faqs: [
      {
        question: 'What exact dimensions does NSDL / UTIITSL PAN Form 49A accept?',
        answer: 'Standard PAN photo specifications expect 213 × 213 px (2.5 × 2.5 cm) at 300 DPI under 50KB JPEG, paired with a 444 × 205 px signature scan under 60KB.'
      },
      {
        question: 'Can I batch merge customer 10th, 12th, and domicile scans under 500KB?',
        answer: 'Yes. Drop all certificate PDFs or phone photos into /pdf/combine-marksheets to merge onto clean A4 pages and compress under 500KB locally.'
      }
    ]
  },

  '/tools/bpsc-photo-resizer': {
    slug: '/tools/bpsc-photo-resizer',
    badge: 'Bihar PSC OTR & TRE Standards',
    heading: 'Preparing BPSC Photograph (250×250 px) & Separate Hindi/English Signatures',
    subheading: 'How Bihar Public Service Commission validates candidate photos, live captures, Hindi Devanagari signatures, and 100KB certificate PDFs.',
    sections: [
      {
        title: '1. Understanding BPSC Photograph & Dual Signature Validation',
        paragraphs: [
          'The onlinebpsc.bihar.gov.in portal uses separate file checks compared to central SSC forms. For BPSC TRE teacher recruitment and CCE Combined Competitive forms, uploaded photographs expect a square 250 × 250 pixel JPEG weighed between 20KB and 50KB, rather than tall 3.5×4.5 cm vertical frames.',
          'In addition, candidates must prepare two cleanly cropped signatures—one written in English and one written in Hindi—typically within 10KB–20KB (220×100 px) on plain white paper.'
        ],
        bullets: [
          'Avoid red or purple pen ink; use solid black or dark blue ballpoint pen for scanning.',
          'Crop tight white borders around both Hindi Matra strokes and English loops before compressing.'
        ]
      }
    ],
    faqs: []
  },

  '/tools/mpsc-photo-resizer': {
    slug: '/tools/mpsc-photo-resizer',
    badge: 'Maharashtra MPSC Profile Guide',
    heading: 'MPSC Online Profile Registration: 3.5×4.5 cm Photo, Signature & Certificate Rules',
    subheading: 'Aligning 413×531 px JPEG dimensions, aspect ratios, and certificate PDFs for Rajyaseva, Combine PSI-STI-ASO, and Maharashtra Setu uploads.',
    sections: [
      {
        title: '1. MPSC 300 DPI Pixel Conversion & EXIF Orientation Fixes',
        paragraphs: [
          'When candidates take a portrait on an Android phone and shrink it under 50KB in generic apps, the phone embeds a 90-degree EXIF orientation tag rather than rotating raw pixels. Legacy portal validators strip EXIF metadata, turning the photo sideways.',
          'Our HTML5 Canvas pipeline bakes upright pixel orientation directly into a 413 × 531 px (3.5 cm × 4.5 cm) JPEG between 20KB and 50KB—ready for MPSC profile creation without distortion.'
        ],
        bullets: [
          'Also works cleanly in Marathi via our dedicated /mr/mpsc-police-bharti-photo-resizer workflow.',
          'Keep caste validity, non-creamy layer (NCL), and MS-CIT PDFs under portal size limits with Compress PDF.'
        ]
      }
    ],
    faqs: []
  },

  '/tools/photo-signature-joiner': {
    slug: '/tools/photo-signature-joiner',
    badge: 'Single-File Vertical Composite',
    heading: 'How Single-Upload Photo & Signature Stitching Prevents Portal Clipping',
    subheading: 'Vertical aspect normalization, luminance-matched white padding, and unified 50KB byte allocation for single-slot registration boxes.',
    sections: [
      {
        title: '1. Balancing Portrait Sharpness and Signature Legibility Inside 50KB',
        paragraphs: [
          'Combining two separate images into one file under 50KB creates a subtle compression trade-off: noisy paper backgrounds inside the bottom signature box consume valuable JPEG quantization budget, forcing heavier artifacts onto the candidate face above.',
          'Cleaning grey shadows out of your signature first via Magic B&W ensures solid white #FFFFFF pixels compress down to just a few kilobytes, preserving nearly the full 50KB budget for facial clarity.'
        ],
        bullets: [
          'Maintains clean uniform padding around both elements with zero seam artifacts.',
          'Outputs standard sRGB JPEG stripped of phone GPS and camera EXIF headers.'
        ]
      }
    ],
    faqs: []
  },

  '/tools/clean-black-white-signature': {
    slug: '/tools/clean-black-white-signature',
    badge: 'Luminance Thresholding Engine',
    heading: 'Why Smartphone Photos of Signatures Fail Verification & How Thresholding Fixes Them',
    subheading: 'Converting warm yellow lighting, desk shadows, and ruled notebook backgrounds into scanner-clean black strokes on pure #FFFFFF paper.',
    sections: [
      {
        title: '1. Eliminating Uneven Lighting Gradients Inside HTML5 Canvas',
        paragraphs: [
          'Recruitment portals display signatures inside small rectangular panels on admit cards and biometric attendance sheets. Phone cameras compensate for indoor lighting with warm yellow balance and flash falloff, turning white paper light grey (#D4D0C8).',
          'Using standard Rec.601 relative luminance conversion (L = 0.299R + 0.587G + 0.114B) paired with tunable contrast cutoff, FileZenith forces ambient paper pixels purely white while deepening ballpoint or gel ink contrast—even before compressing below 20KB.'
        ],
        bullets: [
          'Photograph unruled white A4 paper under bright indirect window or overhead room light.',
          'Use Magic B&W alongside Signature Resizer 10–20KB to guarantee zero portal optical-scan errors.'
        ]
      }
    ],
    faqs: []
  },

  '/tools/jee-cuet-photo-resizer': {
    slug: '/tools/jee-cuet-photo-resizer',
    badge: 'NTA Testing Portal Specs',
    heading: 'Navigating NTA JEE Main & CUET UG/PG Photograph, Face-Coverage & DOP Rules',
    subheading: 'Preparing 80% unmasked facial framing, signature bounds (4–30KB), and 300KB category certificate PDFs for National Testing Agency portals.',
    sections: [
      {
        title: '1. NTA Facial Coverage vs Live Identity Verification',
        paragraphs: [
          'National Testing Agency information bulletins place strong weight on clear 80% unmasked face visibility without spectacles glare, caps, or ornate frames. Because test-centre biometric verification matches hall tickets against Aadhaar/live photos, avoid studio beautification filters.',
          'Our 10KB–200KB preset targets crisp 80–120KB JPEGs at 3.5×4.5 cm framing, plus lets you toggle the optional Name & Date of Photograph footer if requested by your session notice.'
        ],
        bullets: [
          'Signatures for JEE Main and CUET must remain cleanly inside 4KB–30KB on unruled white paper.',
          'Pair with /pdf/compress-to-300kb if uploading EWS, OBC-NCL, or PwD PDF certificates.'
        ]
      }
    ],
    faqs: []
  }
};

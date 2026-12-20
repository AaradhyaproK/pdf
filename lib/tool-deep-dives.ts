import { HUB_AND_PRESET_DEEP_DIVES } from './hub-deep-dives';

export interface ToolDeepDiveSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ToolDeepDiveFaq {
  question: string;
  answer: string;
}

export interface ToolDeepDive {
  slug?: string;
  badge: string;
  heading: string;
  subheading: string;
  sections: ToolDeepDiveSection[];
  faqs?: ToolDeepDiveFaq[];
}

export const TOOL_DEEP_DIVES: Record<string, ToolDeepDive> = {
  '/pdf/compress': {
    badge: 'PDF Size Calibration',
    heading: 'How Browser PDF Compression Trades DPI Against File Bytes',
    subheading:
      'Understanding when vector stream cleanup works versus when scanned pages must be downsampled to pass size limits.',
    sections: [
      {
        title: 'Target KB Presets Covered Here',
        paragraphs: [
          'Use the preset buttons on this page to target 100KB, 200KB, 300KB, 500KB, or 1MB caps without switching between separate apps.',
        ],
        table: {
          headers: ['Target Cap', 'Typical Document Use', 'Recommended DPI & Color Mode'],
          rows: [
            ['100 KB', '1-2 page single-sheet scans or compact certificates', '96-110 DPI, grayscale'],
            ['200 KB', '2-4 page scanned forms, receipts, or letters', '110-140 DPI, RGB or grayscale'],
            ['300 KB - 500 KB', 'University semester transcripts or legal uploads', '130-160 DPI, color legible stamps'],
            ['1 MB', '10-20 page scanned dossiers or bank statements', '150 DPI, balanced JPEG quality'],
          ],
        },
      },
      {
        title: 'Why Digital Text PDFs Barely Shrink in Lossless Mode',
        paragraphs: [
          'A PDF exported directly from Microsoft Word contains font definitions and vector instructions that already store text tightly. Stripping duplicate object streams saves 5-15%, whereas reaching small KB targets on image-heavy scans requires lowering bitmap DPI and chroma resolution.',
          'Always check whether a recipient requires copy-pasteable text or accepts flattened scanned pages before applying heavy raster quantization.',
        ],
      },
      {
        title: 'Common Size & RAM Caveats',
        paragraphs: ['Most failed compressions trace back to three technical causes:'],
        bullets: [
          'Encrypted source files: Remove the open password from bank statements first so the compressor can read page streams.',
          'Binary KiB vs Decimal KB mismatch: Windows shows 1024-byte KiB while browsers report 1000-byte KB; aim 10-15 KB below the stated maximum.',
          'Mobile RAM limits: Keep individual inputs below 60-80MB on 4GB Android phones to prevent Canvas memory exhaustion.',
        ],
      },
    ],
  },

  '/pdf/compress-to-100kb': {
    badge: 'Strict 100KB Upload Gate',
    heading: 'Hitting 100KB Without Smearing Small Stamps or Serial Numbers',
    subheading:
      'Practical DPI and grayscale tradeoffs when web portals cap uploaded PDFs at 100KB.',
    sections: [
      {
        title: 'What Fits Comfortably Under 100KB',
        paragraphs: [
          'One A4 page scanned at 100-115 DPI in grayscale fits between 65KB and 95KB with clearly legible serial numbers and stamps. Cramming five or more full-color sheets into 100KB forces JPEG quality low enough to blur fine print.',
        ],
        bullets: [
          'Drop extra cover sheets or blank back pages using Split PDF before running compression.',
          'Switch black-ink forms to grayscale rather than RGB color.',
          'Keep final weight around 85-95KB so KiB rounding does not trip a strict 100KB cap.',
        ],
      },
    ],
  },

  '/pdf/compress-to-200kb': {
    badge: '200KB Portal Standard',
    heading: 'Balancing Readability and File Size Below 200KB',
    subheading:
      'Settings for applications, resumes, and verification PDFs locked to a 200KB ceiling.',
    sections: [
      {
        title: 'Page Count vs Resolution Tradeoffs',
        paragraphs: [
          'Between 1 and 3 A4 pages fit cleanly below 200KB at 120-150 DPI. Beyond 4 sheets, switch from full RGB color to grayscale.',
        ],
        table: {
          headers: ['Pages in PDF', 'Recommended Mode', 'Expected Readability'],
          rows: [
            ['1-2 pages', '140-150 DPI Color', 'Sharp stamps, color seal & microtext'],
            ['3-4 pages', '115-130 DPI Grayscale', 'Clear signatures and printed tables'],
            ['5+ pages', '96-110 DPI Grayscale', 'Readable headings; tight detail on small tables'],
          ],
        },
      },
    ],
  },

  '/pdf/page-size-checker': {
    badge: 'Print dimensions',
    heading: 'Which paper size is in your PDF?',
    subheading: 'Zoom can make different pages look identical on screen. The measurements below describe the sheet at actual size.',
    sections: [{
      title: 'Common portrait page dimensions',
      paragraphs: ['For a landscape page, swap the width and height. Each inch equals 72 PDF points.'],
      table: {
        headers: ['Paper', 'Millimetres', 'Inches', 'Points'],
        rows: [
          ['A4', '210 × 297', '8.27 × 11.69', '595.28 × 841.89'],
          ['A3', '297 × 420', '11.69 × 16.54', '841.89 × 1190.55'],
          ['Letter', '215.9 × 279.4', '8.5 × 11', '612 × 792'],
          ['Legal', '215.9 × 355.6', '8.5 × 14', '612 × 1008'],
          ['Tabloid', '279.4 × 431.8', '11 × 17', '792 × 1224'],
        ],
      },
    }, {
      title: 'Check a mixed report before printing',
      paragraphs: ['Try the sample and look at pages 3 and 8. Both need A3 paper, though one drawing is landscape. In the CSV they share a group file and have different positions within it.'],
    }],
  },
  '/pdf/split-by-paper-size': {
    badge: 'Print order',
    heading: 'How to put separated sheets back in order',
    subheading: 'The ZIP includes a list of original page numbers, the new file for each page and its position in that file.',
    sections: [{
      title: 'An eight-page example',
      paragraphs: ['Try the sample with orientation grouping off. The first two sheets are A4. Insert the first A3 drawing after them, then take the third A4 sheet. The second A3 drawing goes at the end.'],
      table: {
        headers: ['File', 'Original pages', 'Sheets for single-sided printing'],
        rows: [['A4.pdf', '1, 2, 4', '3'], ['A3.pdf', '3, 8', '2'], ['Letter.pdf', '5, 7', '2'], ['Legal.pdf', '6', '1']],
      },
    }, {
      title: 'Check the print runs',
      paragraphs: ['Use single-sided printing when the final page order matters. If you print a group double-sided, two pages that were originally separated by another paper size may end up on opposite sides of the same sheet.'],
    }],
  },
  '/pdf/resize-pages': {
    badge: 'Print scale',
    heading: 'How far will the page shrink?',
    subheading: 'The tighter edge determines the scale. Any leftover space is divided equally between opposite margins.',
    sections: [{
      title: 'Typical conversions at zero margin',
      paragraphs: ['These examples use portrait sheets with matching orientation. The preview recalculates the scale using the measured dimensions of your PDF.'],
      table: {
        headers: ['Original', 'New sheet', 'Scale', 'Limiting edge'],
        rows: [['A3', 'A4', '70.7%', 'Width'], ['Letter', 'A4', '97.3%', 'Width'], ['A4', 'Letter', '94.1%', 'Height'], ['Legal', 'Letter', '78.6%', 'Height']],
      },
    }, {
      title: 'Avoid resizing scale drawings and templates',
      paragraphs: ['A drawing reduced to 70.7% prints a 100 mm reference line at about 71 mm. When the dimensions matter, split the document by paper size and print at actual size instead. Check one reference line with a ruler before printing the full set.'],
    }],
  },
  '/pdf/merge': {
    badge: 'Local Page Assembly',
    heading: 'Combining PDFs Without Breaking Page Dimensions or Order',
    subheading:
      'How client-side PDF assembly preserves original fonts while letting you reorder chapters before export.',
    sections: [
      {
        title: 'Vector Preservation & Encrypted Inputs',
        paragraphs: [
          'Merging copies page content trees directly using pdf-lib rather than rasterizing text into images. Fonts, hyperlinks inside pages, and crisp vector diagrams stay identical to the source documents.',
          'Password-protected PDFs must first be decrypted with their open password in Remove PDF Password.',
        ],
        bullets: [
          'Keep total input size within ~80-100MB on phones and ~300MB on desktops to respect browser ArrayBuffer limits.',
          'If your combined file exceeds a portal KB limit, pass the exported file straight into Compress PDF.',
        ],
      },
    ],
  },

  '/pdf/combine-marksheets': {
    badge: 'Academic Transcript Merger',
    heading: 'Standardizing Mixed Transcripts & Camera Photos for Applications',
    subheading:
      'Solving uneven zoom levels and oversized file weights when joining semester sheets.',
    sections: [
      {
        title: 'Handling Mixed Page Sizes (A4 PDF + Phone Camera JPG)',
        paragraphs: [
          'Electronic registrar PDFs export at standard 595 x 842pt A4 width, whereas smartphone camera scans often import as huge 4000px canvases that appear 5x wider when merged blindly. Normalizing every page width to A4 scales pages uniformly so reviewers scroll smoothly.',
        ],
      },
    ],
  },

  '/pdf/split': {
    badge: 'Exact Range Extraction',
    heading: 'Extracting Specific Sheets From Multi-Page PDF Bundles',
    subheading:
      'Pull individual pages or custom ranges locally without re-compressing underlying text or scans.',
    sections: [
      {
        title: 'Range Syntax & Lossless Page Copying',
        paragraphs: [
          'To keep the first two pages and the final page of a 40-page document, enter 1-2,40 and check the three selected thumbnails. Export once for each group you want to save.',
        ],
      },
    ],
  },

  '/pdf/organize': {
    badge: 'Visual Page Grid',
    heading: 'Reordering, Rotating & Cleaning Up PDF Page Trees',
    subheading:
      'Fix sideways scanner sheets and drop blank back pages visually before sending contracts or forms.',
    sections: [
      {
        title: 'Permanent Rotation Flags',
        paragraphs: [
          'Rotating a PDF only inside a browser viewer resets as soon as someone else opens it. Updating page rotation flags directly inside the PDF catalog keeps pages upright across Adobe Acrobat, Apple Preview, and mobile viewers.',
        ],
      },
    ],
  },

  '/pdf/edit': {
    badge: 'Client-Side Annotator',
    heading: 'Signing Forms, Adding Text & Applying Visual Whiteout',
    subheading:
      'Practical guidance for filling flat PDFs and understanding visual overlays vs raster flattening.',
    sections: [
      {
        title: 'Visual Whiteout vs Irreversible Redaction',
        paragraphs: [
          'Drawing whiteout boxes covers visual elements on the rendered page. If the file contains selectable underlying text, convert pages via PDF to Image and back to PDF when you need irreversible flattening of hidden words.',
        ],
      },
    ],
  },

  '/pdf/pdf-to-excel': {
    badge: 'Table Extraction',
    heading: 'Extracting Text Coordinates From Digital Statements Into XLSX',
    subheading:
      'Why digital PDF tables convert cleanly while photographed paper receipts need OCR first.',
    sections: [
      {
        title: 'Digital Text Coordinates vs Flat Scans',
        paragraphs: [
          'Digital bank statements and billing software PDFs store X/Y coordinates for each text item. Photographed paper receipts contain flat pixel grids with zero embedded text—run scanned PDFs through PDF OCR first.',
        ],
      },
    ],
  },

  '/pdf/pdf-to-word': {
    badge: 'DOCX Reconstruction',
    heading: 'Turning Text PDFs Into Editable Word Documents',
    subheading:
      'Knowing what converts faithfully versus where complex desktop layouts need quick touch-ups in Word.',
    sections: [
      {
        title: 'Reflowable Paragraphs vs Fixed Vector Design',
        paragraphs: [
          'PDF files specify fixed visual coordinates rather than flowing margins. Reconstructing clean .docx works cleanly on resumes, reports, notices, and agreements with top-to-bottom paragraph flow.',
        ],
      },
    ],
  },

  '/pdf/word-to-pdf': {
    badge: 'OOXML to A4 PDF',
    heading: 'Converting DOCX Documents to Fixed-Layout PDFs in Browser',
    subheading:
      'Important font substitution behavior when exporting resumes or submissions without Microsoft Word.',
    sections: [
      {
        title: 'Font Substitution & Pagination Notes',
        paragraphs: [
          'Because browsers cannot bundle commercial proprietary desktop fonts like Calibri or Cambria, pages use metric-equivalent system sans/serif faces. Inspect tight single-page resumes in preview before submitting.',
        ],
      },
    ],
  },

  '/pdf/to-image': {
    badge: 'PDF page images',
    heading: 'Choosing between JPG and PNG',
    subheading:
      'Export PDF pages as sharp standalone images or a zipped batch directly from your browser.',
    sections: [
      {
        title: 'Check the image before sharing',
        paragraphs: ['Look at a few small labels in the saved image at full size. For a detailed drawing that needs to print at the original scale, keep the PDF and use the image as a preview.'],
      },
    ],
  },

  '/pdf/ocr': {
    badge: 'Local WASM OCR',
    heading: 'Extracting Selectable Text From Scanned PDFs & Receipts',
    subheading:
      'Uses Tesseract WebAssembly in your browser; fetches trained language data once from CDN while keeping your PDF files local.',
    sections: [
      {
        title: 'Network & Privacy Behavior Explained Accurately',
        paragraphs: [
          'Your scanned PDF never leaves your device. When you pick a recognition script, the browser downloads the ~4-15MB Tesseract traineddata file once from jsDelivr CDN and executes optical recognition locally on your CPU.',
        ],
      },
    ],
  },

  '/pdf/protect': {
    badge: 'Local PDF Encryption',
    heading: 'Adding Open-Password Protection Before Emailing Sensitive PDFs',
    subheading:
      'Encrypt financial records and statements locally so no plaintext document or passphrase reaches a server.',
    sections: [
      {
        title: 'Key Handling & Recovery',
        paragraphs: [
          'Passwords are applied inside browser buffers and never logged anywhere, so keep an offline copy of both the password and original PDF.',
        ],
      },
    ],
  },

  '/pdf/remove-password': {
    badge: 'Authorized Decryption',
    heading: 'Removing Open Passwords From Statements & PDFs You Own',
    subheading:
      'Strip repeated password prompts when printing or merging documents whose valid open password you already hold.',
    sections: [
      {
        title: 'Legitimate Password Removal Scope',
        paragraphs: [
          'PDF mergers and print kiosks reject encrypted PDFs. Supplying your known open password decrypts the document locally inside browser RAM. Unknown passwords cannot be cracked.',
        ],
      },
    ],
  },

  '/pdf/pdf-to-azw3': {
    badge: 'Kindle KF8 Container',
    heading: 'Converting Text-Based PDFs Into Reflowable AZW3 Books',
    subheading:
      'Prepare study guides and articles for Kindle USB transfer without 50MB email delivery caps.',
    sections: [
      {
        title: 'Text PDFs vs Scanned Image Textbooks',
        paragraphs: [
          'Reflowable AZW3 extracts headings and paragraphs so Kindle screens scale text sizes cleanly. Scanned image textbooks cannot reflow like plain text.',
        ],
      },
    ],
  },

  '/image/pics-to-pdf': {
    badge: 'JPG to PDF Free Online',
    heading: 'Converting JPG, PNG & Phone Scans Into Compact A4 PDFs',
    subheading:
      'Configure page margins, compression quality presets, and B&W document contrast directly inside Chrome or Safari.',
    sections: [
      {
        title: 'Quality Presets & Estimated Output Weight',
        paragraphs: [
          'Choose how tightly multiple JPG camera images should be downsampled before compiling your A4 or US Letter PDF:',
        ],
        table: {
          headers: ['Preset Mode', 'Max Image Edge', 'Target Use'],
          rows: [
            ['HD Print (92% JPG)', '2800 px', 'Sharp colour charts, photo portfolios & high-detail prints'],
            ['Balanced (80% JPG)', '1920 px', 'Everyday receipts, invoices & assignment PDFs (~1-3 MB)'],
            ['Compact (65% JPG)', '1280 px', 'Multi-page uploads under ~1 MB'],
            ['Ultra Small (50% JPG)', '1024 px', 'Strict portals & mobile uploads under 500 KB'],
          ],
        },
      },
      {
        title: 'Clean Document Tips for Camera Photos',
        paragraphs: [
          'Use the built-in Crop corners tool to slice wooden desk margins out of photographed pages, then select B&W Scan contrast when turning receipts or notes into black-ink PDFs.',
        ],
      },
    ],
  },

  '/image/compress': {
    badge: 'Target KB Image Engine',
    heading: 'Shrinking JPG, PNG & WebP Photos Without Trial-and-Error Guessing',
    subheading:
      'Live byte estimation using local Canvas resampling with automatic EXIF location cleanup.',
    sections: [
      {
        title: 'Why Dimension Scaling Matters Alongside Quality',
        paragraphs: [
          'Lowering JPEG quality from 92% to 40% on a huge 4000 x 3000px photo still leaves heavy KB counts. Stepping long-edge dimensions down cleanly preserves sharp details at tiny file sizes.',
        ],
      },
    ],
  },

  '/image/compress-to-20kb': {
    badge: 'Strict 10–20KB Range',
    heading: 'Keeping Signatures and Avatars Readable Inside 10–20KB',
    subheading:
      'Practical pixel and paper-contrast rules for web forms enforcing strict 20KB JPG caps.',
    sections: [
      {
        title: 'Targeting 12KB to 18KB Safely',
        paragraphs: [
          'Scale source photos down cleanly around 250-450px wide in baseline JPG format so file size lands around 14-18KB instead of failing under 10KB or spilling past 20KB.',
        ],
      },
    ],
  },

  '/image/compress-to-50kb': {
    badge: '20–50KB Portrait Target',
    heading: 'Preparing Crisp Form Photos Between 20KB and 50KB',
    subheading:
      'Balanced JPEG subsampling so facial features stay clean under 50KB.',
    sections: [
      {
        title: 'Dimensions That Keep Portraits Sharp Under 50KB',
        paragraphs: [
          'Scaling portrait photos cleanly around 350 x 450px or 413 x 531px gives plenty of KB room per pixel for clear eyes and hair between 32KB and 46KB.',
        ],
      },
    ],
  },

  '/image/passport-maker': {
    badge: 'International Photo & Print Sheet',
    heading: 'Match your passport photo to the printed sheet',
    subheading:
      'Use the measurements requested by the issuing authority. Digital upload rules can differ from print dimensions.',
    sections: [
      {
        title: 'Print size and pixel dimensions',
        paragraphs: ['Multiply each side in inches by the print resolution. For millimetres, divide by 25.4 first. Measure a test print to check whether the printer scaled the sheet.'],
        table: {
          headers: ['Print example', 'Width × height', 'Pixels at 300 per inch'],
          rows: [
            ['US passport paper application', '2 × 2 inches', '600 × 600'],
            ['UK passport paper application', '35 × 45 mm', 'About 413 × 531'],
          ],
        },
      },
    ],
  },

  '/image/remove-background': {
    badge: 'Local ONNX Cutout',
    heading: 'How In-Browser Background Segmentation Protects Portrait Photos',
    subheading:
      'Model weights download from CDN once; your photo pixels remain strictly on your device.',
    sections: [
      {
        title: 'Best Lighting for Clean Cutouts',
        paragraphs: [
          'Even window daylight facing the subject produces crisp hair edges cleanly ready for transparent PNG or solid white/light-blue JPG export.',
        ],
      },
    ],
  },

  '/image/convert-heic': {
    badge: 'Apple HEIF Decoder',
    heading: 'Converting iPhone HEIC Photos Without Cloud Uploads or Paid Codecs',
    subheading:
      'Fix Windows Photo Viewer and web uploader rejections cleanly inside Chrome or Edge.',
    sections: [
      {
        title: 'Why Renaming .heic to .jpg Fails Uploaders',
        paragraphs: [
          'Renaming a filename extension does not alter underlying HEVC bytes. Decoding pixels into genuine JPEG streams fixes compatibility and locks EXIF orientation upright.',
        ],
      },
    ],
  },

  '/image/webp-to-jpg': {
    badge: 'Clean JPEG Compatibility',
    heading: 'Solving Black-Background Bugs & WebP Rejections on Older Apps',
    subheading:
      'Flattens WebP alpha channels cleanly onto solid white before writing baseline JPEG files.',
    sections: [
      {
        title: 'Alpha Background Handling',
        paragraphs: [
          'Painting transparent WebP regions onto explicit #ffffff white before JPEG encoding prevents pitch-black corner artifacts in MS Word and desktop viewers.',
        ],
      },
    ],
  },

  '/image/png-to-jpg': {
    badge: 'Alpha-Safe PNG to JPG',
    heading: 'Cutting Heavy PNG Screenshot Size for Faster Web & Portal Uploads',
    subheading:
      'Flattens transparent layers onto pure white #ffffff backgrounds before baseline JPEG encoding.',
    sections: [
      {
        title: 'When to Convert PNG to JPG',
        paragraphs: [
          'Use PNG only when you need true transparency for UI icons or logos; convert scanned text, photos, and large screenshots to JPG to drop file size by 60-85%.',
        ],
      },
    ],
  },

  '/image/resize': {
    badge: 'Exact Pixel Control',
    heading: 'Resizing Without Squishing Proportions or Blurring Details',
    subheading:
      'Match strict width x height requirements cleanly using aspect-locked scaling.',
    sections: [
      {
        title: 'Aspect Ratio Guidance',
        paragraphs: [
          'Always crop to the target proportion first in Image Cropper, then scale width/height pixels cleanly so subjects never appear stretched.',
        ],
      },
    ],
  },

  '/image/crop': {
    badge: 'Aspect Crop & Rotate',
    heading: 'Cropping & Baking Upright Orientation Before Upload',
    subheading:
      'Trim distracting backgrounds cleanly and strip ambiguous rotation tags via Canvas.',
    sections: [
      {
        title: 'Permanent Rotation Baking',
        paragraphs: [
          'Cropping through HTML5 Canvas bakes rotated smartphone orientation permanently into upright bitmap rows.',
        ],
      },
    ],
  },

  '/utility/word-to-pages': {
    badge: 'Word (.docx) -> Apple Pages',
    heading: 'Opening Windows Microsoft Word Drafts Cleanly Inside Apple Pages',
    subheading:
      'Why Rich Text (.rtf) and stripped DOCX avoid broken container errors when moving docs onto macOS, iPad, or iCloud.',
    sections: [
      {
        title: 'Why Plain RTF (.rtf) Is More Reliable Than Fake .pages Zips',
        paragraphs: [
          'Modern `.pages` documents store proprietary binary protocol-buffer streams (`Index/Document.iwa`) inside compressed archives. Third-party web converters that simply zip a PDF preview without binary `.iwa` indexes fail when opened in newer versions of Apple Pages.',
          'Exporting your `.docx` text cleanly to **Rich Text Format (.rtf)** retains headings, paragraph spacing, bold/italic styling, lists, and international Unicode text so Apple Pages on macOS, iPadOS, and iOS opens the document cleanly for editing and native saving as `.pages`.',
        ],
        bullets: [
          'Use Rich Text (.rtf) for formatted essays, briefs, letters, and contracts heading to Mac or iPad Pages.',
          'Use Normalized Clean DOCX (.docx) when stripping Word macros and complex ActiveX fields before opening in Pages or iCloud.',
        ],
      },
    ],
  },

  '/utility/pages-to-word': {
    badge: 'Apple Pages Unpacker',
    heading: 'Reading & Converting .pages Containers on Windows Chrome & Edge',
    subheading:
      'Extract text and structure from Mac documents locally when senders forget to export as DOCX.',
    sections: [
      {
        title: 'Archive Structure Notes',
        paragraphs: [
          'Modern Apple `.pages` files contain embedded PDF previews or XML packages inside a ZIP archive. Unpacking inside browser memory converts readable content into editable `.docx` without needing macOS or iCloud sign-in.',
        ],
      },
    ],
  },

  '/utility/numbers-to-excel': {
    badge: 'Apple Numbers Unpacker',
    heading: 'Converting Mac & iPad .numbers Workbooks Into Standard .xlsx Sheets',
    subheading:
      'Open shared tables and budgets cleanly inside Microsoft Excel on Windows.',
    sections: [
      {
        title: 'Spreadsheet Table Extraction',
        paragraphs: [
          'Unpacks sheet names, numeric cells, dates, and strings into standard multi-sheet `.xlsx` files ready for Excel, Google Sheets, or LibreOffice Calc.',
        ],
      },
    ],
  },

  '/utility/metadata-remover': {
    badge: 'EXIF & PDF Info Scrub',
    heading: 'Checking & Clearing Hidden GPS Coordinates and Author Tags',
    subheading:
      'Inspect what smartphones and word processors embed before sharing files online.',
    sections: [
      {
        title: 'Common Hidden Metadata Fields',
        paragraphs: [
          'Camera JPEGs store GPS latitude/longitude and lens details; PDF exports store author usernames, software producer tags, and creation timestamps in `/Info` dictionaries and XMP XML streams.',
        ],
      },
    ],
  },

  '/utility/invoice-generator': {
    badge: 'Invoice PDF Builder',
    heading: 'Building Tax Invoices, Proforma Estimates & Rent Receipts Locally',
    subheading:
      'Clean printable A4 vector PDFs built in browser RAM without storing business figures online.',
    sections: [
      {
        title: 'Clean Billing Checklist',
        paragraphs: [
          'Fill your business details, itemized tax lines, payment instructions, or monthly rent periods directly inside the form and export crisp A4 vector PDFs without watermarks.',
        ],
      },
    ],
  },

  '/utility/age-calculator': {
    badge: 'Exact Calendar Math',
    heading: 'Calculating Exact Age & Date Spans With Leap-Year Precision',
    subheading:
      'Compare birth dates against today or any custom future/past target date.',
    sections: [
      {
        title: 'True Month-Length Arithmetic',
        paragraphs: [
          'Computes exact year, month, and day offsets using calendar month lengths (28, 29, 30, and 31 days) plus total days elapsed.',
        ],
      },
    ],
  },

  '/social/youtube-thumbnail-downloader': {
    badge: 'YouTube Cover Preview',
    heading: 'Fetching MaxRes 1280×720 & Standard YouTube Thumbnail Covers',
    subheading:
      'Understanding available static JPG resolutions on public YouTube videos and Shorts.',
    sections: [
      {
        title: 'Standard Cover Variants',
        paragraphs: [
          'YouTube stores static thumbnail frames by video ID across multiple standard resolutions so creators and designers can inspect cover crops without capturing video frames.',
        ],
        table: {
          headers: ['Variant', 'Pixel Size', 'Availability'],
          rows: [
            ['maxresdefault.jpg', '1280 × 720', 'HD / Full HD uploads cleanly supporting widescreen covers'],
            ['sddefault.jpg', '640 × 480', 'Available on most standard modern videos'],
            ['hqdefault.jpg', '480 × 360', 'Present on nearly all public uploads'],
            ['mqdefault.jpg', '320 × 180', 'Lightweight 16:9 widescreen preview'],
          ],
        },
      },
    ],
  },

  '/utility/password-generator': {
    badge: 'Web Crypto Entropy',
    heading: 'Generating High-Entropy Passwords & Passphrases Locally',
    subheading:
      'How rejection sampling over browser Web Crypto eliminates modulo bias.',
    sections: [
      {
        title: 'Unbiased Random Character Selection',
        paragraphs: [
          'Using window.crypto.getRandomValues paired with rejection sampling ensures every character or dictionary word in the pool has identical selection probability without server round-trips.',
        ],
      },
    ],
  },
};

Object.assign(TOOL_DEEP_DIVES, HUB_AND_PRESET_DEEP_DIVES);

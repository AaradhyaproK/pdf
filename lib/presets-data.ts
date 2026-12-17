export interface RelatedToolItem {
  name: string;
  slug: string;
  desc: string;
}

export interface PresetConfig {
  slug: string;
  portalName: string;
  defaultTargetKB: number;
  minKB?: number;
  maxKB?: number;
  fixedWidth?: number;
  fixedHeight?: number;
  aspectRatio?: number;
  isSignature?: boolean;
  allowNameDate?: boolean;
  isJoinerMode?: boolean;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  shortDescription: string;
  longDescription: string;
  targetSize: string;
  minimumSize?: string;
  maximumSize?: string;
  width?: string;
  height?: string;
  allowedFormats: string[];
  instructions: string[];
  requirements: string[];
  tips: string[];
  officialGuidelines: string;
  lastVerifiedDate: string;
  officialPortals?: Array<{ name: string; url: string }>;
  faq: Array<{ question: string; answer: string }>;
  relatedTools: RelatedToolItem[];
  keywords: string[];
}

export const PRESET_REGISTRY: Record<string, PresetConfig> = {
  'signature-resizer-10-to-20kb': {
    slug: 'signature-resizer-10-to-20kb',
    portalName: 'Govt Exam & Bank Portals',
    defaultTargetKB: 18,
    minKB: 10,
    maxKB: 20,
    fixedWidth: 400,
    fixedHeight: 200,
    isSignature: true,
    title: 'Signature Resizer 10 to 20KB (Paper Scan Tool) | FileZenith',
    metaTitle: 'Signature Resizer 10 to 20KB Online | FileZenith',
    metaDescription: 'Crop and resize paper signature photos to 10KB–20KB with B&W contrast cleanup for SSC, IBPS, SBI, and RRB portals inside your browser.',
    h1: 'Signature Resizer 10 to 20KB',
    shortDescription: 'Crop, clean paper shadows from, and compress scanned signatures to 10KB–20KB for SSC, IBPS, SBI, and RRB uploads.',
    longDescription: 'Already signed on paper and need to shrink a camera photo? This tool crops the signature strip, lifts grey paper grain to white with B&W threshold cleanup, and exports a JPEG between 10KB and 20KB inside browser memory. To draw or type a signature from scratch, use Online Signature Maker.',
    targetSize: '10 KB to 20 KB',
    minimumSize: '10 KB',
    maximumSize: '20 KB',
    width: '400 px (or 140×60 px)',
    height: '200 px',
    allowedFormats: ['JPG', 'JPEG', 'PNG', 'WEBP'],
    instructions: [
      'Sign with a black or dark blue ballpoint pen on unruled white paper.',
      'Photograph the signature under even overhead lighting to avoid deep corner shadows.',
      'Upload the image above and toggle B&W Cleanup if the paper background looks grey or yellow.',
      'Keep the target slider near 16–18 KB (strictly inside the 10–20 KB range) and download the JPEG.',
    ],
    requirements: [
      'Most central exam forms reject JPEGs below 10 KB or above 20 KB.',
      'Standard 2:1 landscape ratio (400×200 px or scaled 140×60 px depending on form).',
      'Signatures in ALL CAPS, red/green ink, or on ruled paper are commonly flagged.',
      'High contrast between dark ink strokes and solid white paper.',
    ],
    tips: [
      'Avoid phone flash directly above the paper; bright hotspots break thin ink loops.',
      'Use B&W Cleanup to pull warm indoor yellow tint back to #FFFFFF before JPEG encoding.',
      'Check whether your exam notice specifies black ink only before scanning.',
    ],
    officialGuidelines: 'Central recruitment boards (SSC, IBPS, UPSC, RRB) ask for running-hand signatures on unruled white paper, cropped closely around the strokes and sized between 10KB and 20KB in JPEG format.',
    lastVerifiedDate: 'Portal Reference',
    officialPortals: [
      { name: 'SSC Official Portal', url: 'https://ssc.gov.in' },
      { name: 'IBPS Recruitment Portal', url: 'https://www.ibps.in' },
      { name: 'RRB Application Portal', url: 'https://www.rrbapply.gov.in' },
    ],
    faq: [
      { question: 'Why do exam portals reject signature uploads under 10KB or over 20KB?', answer: 'Validation scripts check strict byte bounds (often 10KB minimum and 20KB maximum) along with image dimensions so admit-card thumbnails stay sharp without bloating form storage.' },
      { question: 'How does B&W Cleanup remove grey paper shadows?', answer: 'It converts pixels to grayscale luminance and pushes lighter paper pixels cleanly to white while keeping darker pen ink solid before JPEG compression runs.' },
      { question: 'Which pixel size works across SSC, IBPS, and Railway forms?', answer: 'A 2:1 horizontal frame such as 400×200 px (or 140×60 px for older banking forms) fits most signature boxes without vertical stretching.' },
      { question: 'Can I use blue pen ink instead of black ink?', answer: 'SSC and IBPS notices usually recommend black ink for scanning contrast. Dark blue ink passes when contrast is sharp, though a few notifications explicitly disallow blue ink—check your notification PDF.' },
      { question: 'Where does image cropping and compression run?', answer: 'Everything runs in HTML5 Canvas inside your browser tab. Your signature file is not uploaded to FileZenith servers.' },
    ],
    relatedTools: [
      { name: 'Online Signature Maker', slug: '/tools/online-signature-maker', desc: 'Draw or type a signature directly in browser.' },
      { name: 'SSC Photo Resizer', slug: '/tools/ssc-photo-resizer', desc: 'Format 20–50KB SSC photos with Name & DOP.' },
      { name: 'Compress Image to 20KB', slug: '/image/compress-to-20kb', desc: 'General 20KB JPEG compressor.' },
      { name: 'SSC Photo & Signature Guide', slug: '/blog/ssc-gd-constable-photo-signature-resizer-guide-2026', desc: 'Dimensions, ink rules, and common upload errors.' },
      { name: 'RRB NTPC Photo Guide', slug: '/blog/rrb-ntpc-photo-signature-guidelines-2026', desc: 'Railway signature and portrait specs.' },
    ],
    keywords: [
      'signature resizer 10 to 20kb',
      'signature resize 10 to 20 kb online',
      'reduce signature size in kb',
      'signature size 140x60 px',
      'make signature background white',
      'ssc ibps sbi signature compressor',
    ],
  },

  'ssc-photo-resizer': {
    slug: 'ssc-photo-resizer',
    portalName: 'Staff Selection Commission (SSC)',
    defaultTargetKB: 45,
    minKB: 20,
    maxKB: 50,
    fixedWidth: 413,
    fixedHeight: 531,
    allowNameDate: true,
    title: 'SSC Photo Resizer 20 to 50KB with Name & Date | FileZenith',
    metaTitle: 'SSC Photo Resizer (20 to 50KB with Name & Date) | FileZenith',
    metaDescription: 'Resize SSC CGL, CHSL, MTS, and GD passport photos to 20KB–50KB (413x531 px / 3.5x4.5 cm) with optional Name and Date stamp in browser.',
    h1: 'SSC Photo Resizer (20 to 50KB)',
    shortDescription: 'Crop passport photos to 3.5×4.5 cm (413×531 px) between 20KB and 50KB, with an optional bottom Name and Date of Photo bar.',
    longDescription: 'Recent SSC notifications alternate between live webcam capture and uploaded 3.5 cm × 4.5 cm photographs weighted between 20KB and 50KB. When a state or departmental SSC notice allows or requires a Name and Date of Photo strip, toggle the bottom banner here before downloading the JPEG.',
    targetSize: '20 KB to 50 KB',
    minimumSize: '20 KB',
    maximumSize: '50 KB',
    width: '413 px (3.5 cm)',
    height: '531 px (4.5 cm)',
    allowedFormats: ['JPG', 'JPEG', 'PNG'],
    instructions: [
      'Upload a clear front-facing portrait shot against a plain white or light wall.',
      'Enable the Name & Date Stamp option only if your active SSC exam notice asks for it.',
      'Enter your full name in capitals and the Date of Photo (DOP) matching the recent 3-month window.',
      'Keep the file size slider around 38–45 KB and save the JPEG file.',
    ],
    requirements: [
      'Plain white or light grey backdrop with neutral expression and both ears visible.',
      'No spectacles, tinted glasses, caps, or shadow across the forehead and eyes.',
      'JPEG file weight strictly between 20 KB and 50 KB.',
      'Face should cover roughly 70–80% of the vertical 3.5×4.5 cm frame.',
    ],
    tips: [
      'Several post-2024 SSC CGL/CHSL OTR updates use live webcam capture and explicitly forbid stamped dates on certain modules—read the current PDF notification carefully before stamping.',
      'Avoid shooting portrait mode on phones if heavy background blur clips hair edges.',
      'Do not photograph an old printed photo; lighting glare triggers automated rejection checks.',
    ],
    officialGuidelines: 'SSC uploads typically follow 3.5 cm × 4.5 cm (approx. 413×531 px at 300 DPI) JPEG sizing between 20KB and 50KB without glasses or hats.',
    lastVerifiedDate: 'Portal Reference',
    officialPortals: [{ name: 'SSC Official Portal', url: 'https://ssc.gov.in' }],
    faq: [
      { question: 'Should I print Name and Date on an SSC application photo?', answer: 'Older SSC forms mandated Name and Date of Photo (DOP) at the bottom, whereas newer SSC OTR cycles often rely on live webcam capture and blank plain backgrounds. Follow the instruction in the specific notification PDF you are filling.' },
      { question: 'What pixel dimensions match SSC 3.5 × 4.5 cm guidelines?', answer: 'At 300 DPI, 3.5 cm × 4.5 cm translates to 413 × 531 pixels. A 413×531 JPEG keeps facial landmarks crisp under 50KB.' },
      { question: 'Are spectacles allowed in SSC photographs?', answer: 'SSC notices state clearly that candidates wearing spectacles—even clear prescription frames—face rejection during photo scrutiny. Remove glasses before taking the portrait.' },
      { question: 'How old can the photo be for an SSC form?', answer: 'SSC notifications specify the photo should be taken within 3 months before the notification publication date.' },
    ],
    relatedTools: [
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Format SSC paper signature to 10–20KB.' },
      { name: 'Photo Name & Date Generator', slug: '/tools/photo-name-date-generator', desc: 'Dedicated Name & DOP bottom strip editor.' },
      { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', desc: 'General 50KB JPEG compressor.' },
      { name: 'SSC GD Photo & Signature Guide', slug: '/blog/ssc-gd-constable-photo-signature-resizer-guide-2026', desc: 'Specs, errors, and live vs upload notes.' },
      { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', desc: 'Crop e-Aadhaar for centre ID check.' },
    ],
    keywords: [
      'ssc photo resizer 20 to 50kb',
      'ssc cgl chsl photo size 3.5x4.5',
      'ssc gd photo compressor 413x531',
      'ssc photo with name and date',
      'ssc signature resizer',
    ],
  },

  'upsc-photo-resizer': {
    slug: 'upsc-photo-resizer',
    portalName: 'UPSC OTR Portal',
    defaultTargetKB: 180,
    minKB: 20,
    maxKB: 300,
    fixedWidth: 350,
    fixedHeight: 350,
    allowNameDate: true,
    title: 'UPSC OTR Photo & Signature Resizer (20 to 300KB) | FileZenith',
    metaTitle: 'UPSC Photo & Signature Resizer (20-300KB OTR) | FileZenith',
    metaDescription: 'Format square 350x350 px UPSC Civil Services, NDA, CDS, and OTR photos and signatures (20KB–300KB) with optional Name and Date strip.',
    h1: 'UPSC Photo & Signature Resizer (OTR Format)',
    shortDescription: 'Square 1:1 crop (350×350 px min) weighted between 20KB and 300KB with optional candidate Name and Date of Photo bar for UPSC OTR.',
    longDescription: 'UPSC One Time Registration (OTR) and examination modules enforce square or near-square pixel bounds (minimum 350×350 px, maximum 1000×1000 px) in 20KB–300KB JPEG format, often with the candidate Name and Date of Photo stamped inside a clean bottom margin.',
    targetSize: '20 KB to 300 KB',
    minimumSize: '20 KB',
    maximumSize: '300 KB',
    width: '350 px min (1:1 Square)',
    height: '350 px min',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload a clear recent portrait photo taken against a plain light wall.',
      'Fill in your candidate name and recent Date of Photo (within 10 days of application start when specified).',
      'Verify the 1:1 square 350×350 px frame keeps at least 75% face and upper-shoulder visibility.',
      'Download the JPEG between 20 KB and 300 KB.',
    ],
    requirements: [
      'File size strictly between 20 KB and 300 KB in .jpg/.jpeg format.',
      'Resolution minimum 350×350 px, maximum 1000×1000 px at 1:1 square ratio.',
      'Candidate Name and Date of Taking Photograph clearly printed at the bottom when mandated by the exam notice.',
      'Face should occupy roughly 3/4th of the square frame with neutral expression.',
    ],
    tips: [
      'Check the 10-day photo freshness rule introduced in recent UPSC CSE notifications before applying the date.',
      'Ensure your current beard/spectacle look matches what you will keep on exam day to match center verification.',
      'Remember UPSC uses the same 350×350 px minimum square rule or 20–300 KB bounds for OTR updates.',
    ],
    officialGuidelines: 'UPSC OTR modules require 350×350 to 1000×1000 px JPG images weighted between 20KB and 300KB; recent Civil Services notices also enforce Name and Date of Photo within 10 days of form start.',
    lastVerifiedDate: 'Portal Reference',
    officialPortals: [
      { name: 'UPSC OTR Portal', url: 'https://upsconline.nic.in' },
      { name: 'UPSC Official Website', url: 'https://upsc.gov.in' },
    ],
    faq: [
      { question: 'Why does UPSC OTR reject standard 3.5×4.5 cm passport photos?', answer: 'Standard studio passport cuts are rectangular (~0.77 aspect ratio), whereas UPSC validation scripts check for a square 1:1 (minimum 350×350 px, max 1000×1000 px) dimension match.' },
      { question: 'What is the 10-day photograph rule in UPSC CSE?', answer: 'Recent UPSC notifications require the uploaded photograph not to be older than 10 days from the start of the application window, with Candidate Name and Date printed cleanly underneath.' },
      { question: 'What are the KB limits for UPSC OTR photo and signature?', answer: 'UPSC accepts JPEGs between 20 KB and 300 KB for both portrait and signature uploads inside OTR.' },
      { question: 'Can I shrink UPSC supporting PDFs here as well?', answer: 'Use Compress PDF to shrink document uploads under your UPSC portal size limit inside your browser.' },
    ],
    relatedTools: [
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Clean paper signature scans.' },
      { name: 'Photo Name & Date Generator', slug: '/tools/photo-name-date-generator', desc: 'Custom Name & DOP bottom bar.' },
      { name: 'Compress PDF', slug: '/pdf/compress', desc: 'Shrink PDF documents to custom KB limits.' },
      { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', desc: 'Print Aadhaar copy for exam day.' },
    ],
    keywords: [
      'upsc photo resizer 20 to 300kb',
      'upsc otr photo size 350x350',
      'upsc photo name and date generator',
      'upsc signature resizer',
      'upsc 10 days photo rule',
    ],
  },

  'ibps-sbi-photo-resizer': {
    slug: 'ibps-sbi-photo-resizer',
    portalName: 'IBPS & State Bank of India (SBI)',
    defaultTargetKB: 45,
    minKB: 20,
    maxKB: 50,
    fixedWidth: 200,
    fixedHeight: 230,
    title: 'IBPS & SBI Photo Resizer 20 to 50KB (200x230) | FileZenith',
    metaTitle: 'IBPS & SBI Bank Exam Photo Resizer (20 to 50KB) | FileZenith',
    metaDescription: 'Format passport photos for IBPS PO, Clerk, RRB, and SBI PO/JA forms to 20KB–50KB and 200x230 px locally in your browser.',
    h1: 'IBPS & SBI Photo Resizer (200×230 px)',
    shortDescription: 'Crop and compress banking exam passport photos to 200×230 pixels between 20KB and 50KB for IBPS PO, Clerk, RRB, and SBI applications.',
    longDescription: 'IBPS (PO, Clerk, SO, Gramin Bank RRB) and SBI recruitment portals share strict image upload checks: 200 × 230 pixel passport photos between 20KB and 50KB, paired with 140 × 60 px signatures (10–20KB), 240 × 240 px thumb impressions (20–50KB), and 800 × 400 px handwritten declarations (50–100KB).',
    targetSize: '20 KB to 50 KB',
    minimumSize: '20 KB',
    maximumSize: '50 KB',
    width: '200 px',
    height: '230 px',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload a bright front-facing passport photo against a light or white backdrop.',
      'Adjust the crop to 200 × 230 pixels so head and shoulders sit naturally without squeezing.',
      'Target ~42–45 KB inside the 20–50 KB ceiling and save as .jpg.',
    ],
    requirements: [
      'Dimensions: 200 × 230 pixels preferred for IBPS and SBI photo boxes.',
      'File weight strictly 20 KB to 50 KB in JPG/JPEG format.',
      'No red-eye, flash reflections on spectacles, caps, or heavy background shadows.',
    ],
    tips: [
      'Keep left thumb impression (white paper, blue/black ink pad) around 35 KB at 240×240 px using Resize Image + Compress Image to 50KB.',
      'Sign in black ink only—never sign in CAPITAL letters for IBPS.',
      'Do not confuse IBPS RRB (banking) 200×230 px rules with Indian Railways RRB 320×240 px rules.',
    ],
    officialGuidelines: 'IBPS & SBI brochures prescribe 200×230 px (4.5 cm × 3.5 cm) color photographs weighted between 20KB and 50KB in JPG/JPEG.',
    lastVerifiedDate: 'Portal Reference',
    officialPortals: [
      { name: 'IBPS Official Portal', url: 'https://www.ibps.in' },
      { name: 'SBI Careers Portal', url: 'https://sbi.co.in/careers' },
    ],
    faq: [
      { question: 'What pixel size does IBPS PO and SBI Clerk ask for?', answer: 'IBPS and SBI notifications list 200 × 230 pixels as the preferred passport photograph dimension, between 20 KB and 50 KB.' },
      { question: 'What are the sizes for signature, thumb impression, and handwritten declaration?', answer: 'Signature: 140 × 60 px (10–20 KB). Left thumb impression: 240 × 240 px (20–50 KB). Handwritten declaration: 800 × 400 px (50–100 KB) on white paper in black ink.' },
      { question: 'Why does the IBPS portal warn about aspect ratio or dimension mismatch?', answer: 'Uploading a tall phone selfie (16:9) or square 1:1 shot triggers dimension warnings. Cropping cleanly to 200×230 px fixes it.' },
    ],
    relatedTools: [
      { name: 'IBPS & SBI Photo Guide', slug: '/blog/ibps-sbi-po-photo-signature-guidelines', desc: 'Photo, signature, thumb, and declaration specs.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Format 10–20KB bank signature.' },
      { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', desc: 'Compress thumb or photo under 50KB.' },
      { name: 'Resize Image', slug: '/image/resize', desc: 'Set custom 240×240 or 800×400 px sizes.' },
    ],
    keywords: [
      'ibps photo resizer 200x230',
      'sbi po photo resizer 20 to 50kb',
      'ibps clerk photo compressor',
      'bank exam photo and signature size',
    ],
  },

  'rrb-railway-photo-resizer': {
    slug: 'rrb-railway-photo-resizer',
    portalName: 'Railway Recruitment Board (RRB)',
    defaultTargetKB: 45,
    minKB: 30,
    maxKB: 50,
    fixedWidth: 320,
    fixedHeight: 240,
    title: 'RRB Railway Photo Resizer (30 to 50KB) | FileZenith',
    metaTitle: 'RRB Railway Exam Photo Resizer (30 to 50KB) | FileZenith',
    metaDescription: 'Format RRB NTPC, Group D, ALP, and Technician photographs to 30KB–50KB and 320x240 px in Chrome or mobile without server uploads.',
    h1: 'RRB Railway Photo Resizer (30 to 50KB)',
    shortDescription: 'Crop and resize photographs between 30KB and 50KB for RRB NTPC, ALP, Technician, and Group D forms inside your browser.',
    longDescription: 'Indian Railways Centralized Employment Notices (CEN) enforce a minimum floor of 30KB and a ceiling of 50KB (20–50KB on older drives, 30–70KB or 30–50KB on recent rrbapply.gov.in cycles) against a clear white background. Targeting ~45 KB safely satisfies overlapping lower bounds.',
    targetSize: '30 KB to 50 KB',
    minimumSize: '30 KB',
    maximumSize: '50 KB',
    width: '320 px (or 35 mm)',
    height: '240 px (or 45 mm)',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload a recent color passport portrait shot against a plain white background.',
      'Check the active CEN brochure (NTPC, ALP, Group D) to verify whether 320×240 px or 3.5×4.5 cm portrait crop is specified.',
      'Target 42–48 KB so the JPEG stays cleanly above the 30 KB minimum floor and below 50 KB.',
      'Download the JPEG directly from browser memory.',
    ],
    requirements: [
      'Minimum 30 KB and maximum 50 KB (note: files below 30 KB trigger lower-bound errors on rrbapply.gov.in).',
      'Dimensions: 320 × 240 px when landscape sample box is active, or adjust via Resize Image if portrait 35×45 mm is requested.',
      'Plain white backdrop; dark glasses, tinted spectacles, and caps are disallowed.',
    ],
    tips: [
      'Do not compress down to 22 KB—several Railway CEN forms enforce a 30 KB minimum size.',
      'For the Railway signature upload, use 10–20 KB black/blue running handwriting on white paper (140×60 px or 50×20 mm).',
    ],
    officialGuidelines: 'Indian Railways CEN notices on rrbapply.gov.in require recent white-background color JPG photographs typically 30KB–50KB (check your specific CEN PDF for exact pixel orientation).',
    lastVerifiedDate: 'Portal Reference',
    officialPortals: [{ name: 'Railway RRB Apply Portal', url: 'https://www.rrbapply.gov.in' }],
    faq: [
      { question: 'Why does rrbapply.gov.in reject photos below 30KB?', answer: 'Many Railway CEN modules enforce both a minimum floor (30KB) and maximum cap (50KB–70KB) to block tiny low-detail scans.' },
      { question: 'Can I wear regular glasses in a Railway RRB photo?', answer: 'Railway notices instruct against dark/tinted glasses and lens glare. Taking the photo without spectacles is safest for biometric matching.' },
      { question: 'What size should the RRB signature scan be?', answer: 'Prepare a 10–20 KB JPEG (140×60 px / 50mm×20mm aspect) on unruled white paper without capital block letters.' },
    ],
    relatedTools: [
      { name: 'RRB NTPC Photo & Signature Guide', slug: '/blog/rrb-ntpc-photo-signature-guidelines-2026', desc: 'Dimensions, 30KB floor, and CEN upload rules.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Format Railway signature scan.' },
      { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', desc: 'Shrink portrait under 50KB.' },
      { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', desc: 'Print Aadhaar copy for CBT gate check.' },
    ],
    keywords: [
      'rrb photo resizer 30 to 50kb',
      'railway ntpc photo size',
      'rrb alp group d photo compressor',
      'rrbapply photo dimension',
    ],
  },

  'neet-photo-resizer': {
    slug: 'neet-photo-resizer',
    portalName: 'NTA NEET UG Portal',
    defaultTargetKB: 150,
    minKB: 10,
    maxKB: 200,
    fixedWidth: 400,
    fixedHeight: 600,
    allowNameDate: true,
    title: 'NEET Photo Resizer (Passport & 4x6 Postcard) | FileZenith',
    metaTitle: 'NTA NEET UG Photo Resizer (Passport & Postcard) | FileZenith',
    metaDescription: 'Format NTA NEET UG passport photos (10–200KB) and 4x6 postcard prints with pure white background and Name + DOP stamp in browser.',
    h1: 'NTA NEET UG Photo Resizer',
    shortDescription: 'Prepare NEET UG Passport (10KB–200KB) and 4"×6" Postcard photos with an optional white-bar Name and Date of Photo stamp.',
    longDescription: 'NTA NEET UG requires two prints from the same photo session: a standard passport photograph (10KB–200KB JPEG) and a 4"×6" postcard photograph (10KB–200KB or 50KB–300KB depending on brochure revision) taken against a pure white background with 80% unmasked face visibility and visible ears.',
    targetSize: '10 KB to 200 KB',
    minimumSize: '10 KB',
    maximumSize: '200 KB',
    width: '400 px (Passport / 4×6)',
    height: '600 px',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload a crisp portrait against a solid pure white wall showing 80% face and both ears.',
      'Check the current NEET UG bulletin to confirm whether Name & Date of Photo is asked on your batch photo, then toggle the strip if needed.',
      'Target 100–160 KB (inside both passport and postcard ranges) and save the JPEG.',
    ],
    requirements: [
      'Passport upload: 10 KB to 200 KB JPEG.',
      'Postcard upload: 4" × 6" ratio (check bulletin for 10–200 KB or 50–300 KB bounds).',
      'Pure white background with 80% face coverage and visible ears.',
      'No caps, goggles, masks, or heavy filters.',
    ],
    tips: [
      'Keep 6–8 physical passport prints and 4–6 postcard prints from the exact same file for admit-card and counselling verification.',
      'Blue or studio-gradient backdrops get flagged more often in NTA medical portals than pure white walls.',
    ],
    officialGuidelines: 'NTA NEET UG Information Bulletins specify 80% face coverage against a white background, visible ears, 10–200KB passport JPEG, and 4"×6" postcard photo upload.',
    lastVerifiedDate: 'Portal Reference',
    officialPortals: [
      { name: 'NTA NEET UG Portal', url: 'https://neet.nta.nic.in' },
      { name: 'NTA Exams Directory', url: 'https://exams.nta.ac.in' },
    ],
    faq: [
      { question: 'What is the difference between NEET passport and postcard photos?', answer: 'The passport size (3.5×4.5 cm) appears on the online admit card and scorecard, while the larger 4"×6" postcard print is pasted on the proforma sheet collected at the exam hall.' },
      { question: 'Should Name and Date be stamped on the NEET photograph?', answer: 'NTA bulletins in recent years recommend a white bottom strip with Candidate Name and Date of Photo (DOP) or ask for live webcam verification alongside the upload. Check the current NEET UG Information Bulletin PDF before exporting.' },
      { question: 'Why does NTA require 80% face coverage with ears visible?', answer: 'High face-to-frame proportion ensures biometric match checks at test centers accurately compare facial proportions.' },
    ],
    relatedTools: [
      { name: 'Photo Name & Date Generator', slug: '/tools/photo-name-date-generator', desc: 'Stamp Name & Date on white strip.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Format NEET signature within 4–30KB.' },
      { name: 'JEE & CUET Photo Resizer', slug: '/tools/jee-cuet-photo-resizer', desc: 'NTA JEE & CUET 10–200KB resizer.' },
      { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', desc: 'Print Aadhaar copy for exam day.' },
    ],
    keywords: [
      'neet photo resizer',
      'neet postcard 4x6 photo converter',
      'nta neet passport photo 10 to 200 kb',
      'neet photo name and date',
    ],
  },

  'photo-name-date-generator': {
    slug: 'photo-name-date-generator',
    portalName: 'Govt Recruitment Photo Stamp',
    defaultTargetKB: 45,
    allowNameDate: true,
    title: 'Photo Name & Date Stamp Generator (DOP Maker) | FileZenith',
    metaTitle: 'Photo Name & Date Stamp Generator Online | FileZenith',
    metaDescription: 'Add a white Candidate Name and Date of Photo (DOP) bottom strip onto passport photos for SSC, UPSC, and State PSC forms in browser.',
    h1: 'Photo Name & Date Stamp Generator (DOP)',
    shortDescription: 'Add a clean white bottom strip containing your uppercase Candidate Name and Date of Photo (DOP) onto any passport photo.',
    longDescription: 'Several UPSC, NEET, Police Bharti, and state PSC notifications instruct applicants to print their name and Date of Taking Photograph (DOP) on a white bar at the base of the image. This tool draws a crisp black-on-white typography band over the bottom 18% without obscuring shoulders or chin.',
    targetSize: '20 KB to 50 KB',
    allowedFormats: ['JPG', 'JPEG', 'PNG'],
    instructions: [
      'Upload a clean front-facing passport photo.',
      'Enter Candidate Full Name in UPPERCASE matching your Class 10th certificate.',
      'Enter the Date of Photo (DOP) in DD/MM/YYYY format—do not enter your Date of Birth.',
      'Download the JPEG resized to your portal byte target.',
    ],
    requirements: [
      'Candidate Name in clear uppercase block letters.',
      'Date of Photo (DOP), NOT Date of Birth (DOB), unless the form explicitly instructs otherwise.',
      'Black sans-serif lettering on a solid white rectangle below the chin.',
    ],
    tips: [
      'Leave enough neck/chest margin in the original portrait so the bottom strip never covers your chin.',
      'Confirm whether your form accepts a plain photo first—do not stamp dates where notifications forbid altered borders.',
    ],
    officialGuidelines: 'Places uppercase Candidate Name and Date of Photo on a white footer bar at the bottom 18% of passport photographs when required by SSC, UPSC, or NTA notices.',
    lastVerifiedDate: 'Portal Reference',
    officialPortals: [
      { name: 'SSC Official Portal', url: 'https://ssc.gov.in' },
      { name: 'NTA Exams Portal', url: 'https://exams.nta.ac.in' },
      { name: 'UPSC OTR Portal', url: 'https://upsconline.nic.in' },
    ],
    faq: [
      { question: 'Should I print Date of Birth (DOB) or Date of Photo (DOP)?', answer: 'Print Date of Photo (DOP)—the date the portrait was shot—unless a specific form notice asks for DOB.' },
      { question: 'Does adding the Name & Date strip shrink my face below the chin?', answer: 'The tool positions the white strip across the bottom ~18% of the canvas so your face remains centered and unclipped.' },
      { question: 'Does this work for UPSC 350×350 square photos too?', answer: 'For strict 350×350 square OTR crops, use our dedicated UPSC Photo Resizer which stamps the banner inside the square frame.' },
    ],
    relatedTools: [
      { name: 'SSC Photo Resizer', slug: '/tools/ssc-photo-resizer', desc: 'SSC 20–50KB photo preset.' },
      { name: 'NEET Photo Resizer', slug: '/tools/neet-photo-resizer', desc: 'NEET 10–200KB passport & 4×6 tool.' },
      { name: 'UPSC OTR Photo Resizer', slug: '/tools/upsc-photo-resizer', desc: 'Square 350×350 px UPSC preset.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Clean 10–20KB signature scan.' },
    ],
    keywords: [
      'photo name and date generator',
      'dop maker passport photo',
      'add name and date on ssc photo',
      'candidate name on photo online',
    ],
  },

  'jee-cuet-photo-resizer': {
    slug: 'jee-cuet-photo-resizer',
    portalName: 'NTA Entrance Exam Portal (JEE Main, Advanced & CUET)',
    defaultTargetKB: 120,
    minKB: 10,
    maxKB: 200,
    fixedWidth: 400,
    fixedHeight: 500,
    allowNameDate: true,
    title: 'JEE & CUET Photo Resizer (10 to 200KB NTA) | FileZenith',
    metaTitle: 'JEE & CUET Photo Resizer (10-200KB NTA) | FileZenith',
    metaDescription: 'Format JEE Main, JEE Advanced, and CUET UG/PG photos (10–200KB, white backdrop, 80% face coverage) with optional Name & DOP bar in browser.',
    h1: 'NTA JEE & CUET Photo Resizer (10 to 200KB)',
    shortDescription: 'Format passport photos for NTA JEE Main and CUET UG/PG to 10KB–200KB JPEG against a white backdrop with optional Name & Date bar.',
    longDescription: 'NTA portals for JEE Main and CUET enforce 10KB–200KB JPEG portraits featuring 80% unmasked facial framing, visible ears, and a plain white background, alongside signatures between 4KB and 30KB (or 10–50KB depending on cycle notice).',
    targetSize: '10 KB to 200 KB',
    minimumSize: '10 KB',
    maximumSize: '200 KB',
    width: '3.5 cm (400 px)',
    height: '4.5 cm (500 px)',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload a bright front-facing portrait shot against a plain white wall.',
      'Frame shoulders and head tightly enough for 80% face coverage with both ears clear.',
      'Optional: enable Candidate Name & Date of Photo only if specified in your current NTA bulletin.',
      'Target ~80–120 KB cleanly inside the 10–200 KB allowance and export JPG.',
    ],
    requirements: [
      'Passport portrait between 10 KB and 200 KB in .jpg/.jpeg format.',
      '80% facial visibility without caps, masks, or dark glasses against white paper/wall.',
      'Separate running-hand signature scan typically between 4 KB and 30 KB.',
      'Category/EWS/PwD certificate uploads capped under 300 KB (50KB–300KB PDF).',
    ],
    tips: [
      'Skip phone beauty smoothing filters—NTA cross-checks test-day photos against DigiLocker/Aadhaar biometric feeds.',
      'For category PDFs capped at 300KB, compress your file directly in Compress PDF using a custom target.',
    ],
    officialGuidelines: 'NTA JEE Main & CUET Information Bulletins specify 10–200KB JPG portraits with 80% face coverage on white background, paired with a separate white-paper signature scan.',
    lastVerifiedDate: 'Portal Reference',
    officialPortals: [
      { name: 'NTA JEE Main Portal', url: 'https://jeemain.nta.nic.in' },
      { name: 'NTA Exams Portal', url: 'https://exams.nta.ac.in' },
    ],
    faq: [
      { question: 'Can I use the same photo sizing for both JEE Main and CUET?', answer: 'Both NTA portals accept 10–200 KB JPG passport portraits with 80% face visibility on a white background, though always verify session-specific Name/DOP rules in the live Information Bulletin.' },
      { question: 'What is the signature KB requirement for JEE Main and CUET?', answer: 'NTA bulletins specify running-hand black ink signatures on white paper between 4 KB and 30 KB (10–20 KB sits safely inside range).' },
      { question: 'How do I shrink an EWS or OBC certificate PDF under 300KB for NTA?', answer: 'Open our Compress PDF tool and pick a custom target size under 300KB—processing happens directly inside browser memory.' },
    ],
    relatedTools: [
      { name: 'JEE & CUET Photo Guide', slug: '/blog/jee-main-cuet-photo-signature-requirements', desc: 'NTA 80% face coverage and error fixes.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Compress NTA signature cleanly.' },
      { name: 'Compress PDF', slug: '/pdf/compress', desc: 'Shrink category PDFs under 300KB.' },
      { name: 'NEET Photo Resizer', slug: '/tools/neet-photo-resizer', desc: 'NTA NEET UG passport & postcard preset.' },
    ],
    keywords: [
      'jee cuet photo resizer',
      'jee main photo 10 to 200kb',
      'cuet ug photo signature size',
      'nta 80 percent face coverage crop',
    ],
  },
};

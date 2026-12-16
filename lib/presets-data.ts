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
    portalName: 'Govt Job & Bank Portals',
    defaultTargetKB: 18,
    minKB: 10,
    maxKB: 20,
    fixedWidth: 400,
    fixedHeight: 200,
    isSignature: true,
    title: 'Signature Resizer 10 to 20KB (Paper Scan Tool) | FileZenith',
    metaTitle: 'Signature Resizer 10 to 20KB Online Free | FileZenith',
    metaDescription: 'Resize uploaded paper signature scans to 10KB–20KB with Magic B&W cleanup for SSC, IBPS, SBI, and RRB portals locally in your browser.',
    h1: 'Signature Resizer 10 to 20KB (Paper Scan Optimizer)',
    shortDescription: 'Compress and clean uploaded phone photos of paper signatures to 10KB–20KB for SSC, IBPS, SBI, and RRB portals (need to draw or type a signature from scratch? Use Online Signature Maker).',
    longDescription: 'Already signed on paper and need to shrink a camera photo? This tool crops, cleans background shadows with Magic B&W thresholding, and compresses JPEG output strictly between 10KB and 20KB locally in your browser. To draw or type a new digital signature from scratch, use our Online Signature Maker.',
    targetSize: '10 KB to 20 KB',
    minimumSize: '10 KB',
    maximumSize: '20 KB',
    width: '400 px (or 140x60 px)',
    height: '200 px',
    allowedFormats: ['JPG', 'JPEG', 'PNG', 'WEBP'],
    instructions: [
      'Sign with a black or dark blue ink pen on clean white paper.',
      'Take a clear photograph or mobile scan of your signature without heavy shadows.',
      'Upload the file above and toggle Magic B&W to clean paper grain and force background to pure white.',
      'Adjust target size slider between 10KB and 20KB (recommended: 18 KB).',
      'Click Download to save your verified 10–20KB JPEG file ready for upload.'
    ],
    requirements: [
      'File size must strictly remain between 10 KB and 20 KB.',
      'Dimensions: 2:1 rectangle aspect ratio (400×200 pixels or 140×60 pixels).',
      'Signatures in capital letters, red ink, or on ruled paper are rejected by exam portals.',
      'Clear high contrast between pen ink and white background.'
    ],
    tips: [
      'Use good lighting when photographing signatures on mobile to avoid shadows.',
      'Toggle Magic B&W to eliminate paper shadows, yellow tint, and mobile camera noise.',
      'Do not upload cropped images of signatures from lined notebook paper.'
    ],
    officialGuidelines: 'Official recruitment portal standards (SSC, IBPS, UPSC, State PSCs) require signatures to be signed on white paper with black/blue pen, cropped neatly without border shadows, and weighted strictly between 10KB and 20KB in JPEG/JPG format.',
    lastVerifiedDate: 'Verified September 2026',
    officialPortals: [
      { name: 'SSC Official Portal', url: 'https://ssc.gov.in' },
      { name: 'IBPS Recruitment Portal', url: 'https://www.ibps.in' },
      { name: 'RRB Application Portal', url: 'https://www.rrbapply.gov.in' },
    ],
    faq: [
      { question: 'Why does online job portal reject my signature upload?', answer: 'Government portals like SSC, IBPS, and SBI reject signatures if the file size exceeds 20KB, falls below 10KB, or has low contrast with gray/yellow paper backgrounds. Our tool uses binary search compression and B&W enhancement to fix all three issues.' },
      { question: 'What is Magic B&W Signature Cleanup?', answer: 'Our Magic B&W mode thresholding converts shadows, mobile photo yellow tint, and paper grain into pure white while forcing pen ink to crisp high-contrast black.' },
      { question: 'What are the official pixel dimensions for signature in online applications?', answer: 'Most portals specify 140 × 60 pixels or a 2:1 aspect ratio (e.g. 400 × 200 pixels). Our tool locks the aspect ratio so your signature never stretches or distorts.' },
      { question: 'Can I use blue ink pen or is black ink mandatory?', answer: 'SSC and IBPS officially recommend black ink pen for maximum optical scanning contrast. However, dark blue pen is accepted if contrast is sharp. Red or green ink is strictly rejected.' },
      { question: 'Will reducing signature to 10-20KB make it blurry?', answer: 'No! Our tool applies intelligent client-side canvas binary-search compression, ensuring maximum pixel sharpness at the exact target file size.' },
      { question: 'Is my signature uploaded or saved on any server?', answer: 'Never! All canvas processing runs 100% locally inside your web browser. Your signature never leaves your computer or phone.' }
    ],
    relatedTools: [
      { name: 'Online Signature Maker (Draw & Type)', slug: '/tools/online-signature-maker', desc: 'Draw signature with mouse/finger or type in cursive.' },
      { name: 'Clean B&W Signature', slug: '/tools/clean-black-white-signature', desc: 'Remove gray paper background noise.' },
      { name: 'SSC Photo Size Guide', slug: '/blog/ssc-photo-size-requirements', desc: 'Official SSC CGL, CHSL & GD photo and signature rules.' },
      { name: 'RRB Railway Photo Guide', slug: '/blog/rrb-ntpc-photo-signature-guidelines-2026', desc: 'Railway signature & photo rules.' },
      { name: 'SSC Photo Resizer', slug: '/tools/ssc-photo-resizer', desc: 'SSC photo with name & date stamp.' },
      { name: 'Compress Image to 20KB', slug: '/image/compress-to-20kb', desc: 'Generic 20KB file size compressor.' },
      { name: 'GATE Signature Resizer', slug: '/tools/gate-signature-resizer', desc: 'GATE 560x160 px signature format.' }
    ],
    keywords: [
      'signature resizer 10 to 20kb',
      'signature resize 10 to 20 kb online',
      'signature resize 10 to 20 kb online free',
      'signature size converter for online application',
      'reduce signature size in kb free',
      'signature photo resizer 140x60',
      'convert signature to black and white online',
      'make signature background white',
      'signature compressor 10kb 20kb for ibps sbi',
      'signature resizer for ssc cgl chsl',
      'online signature crop and resize',
      'sarkari result signature resizer',
      'how to reduce signature size to 10kb 20kb',
      'signature resize 10 to 20 kb in mobile phone',
      'signature size 10 to 20 kb online converter jpg',
      'signature 10 se 20 kb me kaise kare',
      'upsc signature resizer 10 to 20 kb',
      'rrb railway signature resize 10kb to 20kb',
      'signature background white remover for exam form',
      'magic black and white signature enhancer',
      'signature size reducer below 20kb free'
    ]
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
    title: 'SSC Photo Resizer (20 to 50KB with Name & Date) | FileZenith',
    metaTitle: 'SSC Photo Resizer (20 to 50KB with Name & Date) | FileZenith',
    metaDescription: 'Resize SSC CGL, CHSL, MTS & GD photo to 20KB–50KB with optional Name and Date (DOP) stamp at 413x531 px locally in your browser.',
    h1: 'SSC Photo Resizer (20 to 50KB with Name & Date Stamp)',
    shortDescription: 'Format passport photo (3.5 × 4.5 cm, 20KB–50KB) with candidate name and DOP stamp for SSC CGL, CHSL, MTS, GD, and CPO applications.',
    longDescription: 'Staff Selection Commission (SSC) application portals mandate passport photos sized strictly between 20KB and 50KB with exact dimensions of 3.5 cm × 4.5 cm (413 × 531 pixels at 300 DPI). Optionally print candidate full name and date of photo (DOP) in the bottom white bar as specified by official recruitment notices.',
    targetSize: '20 KB to 50 KB',
    minimumSize: '20 KB',
    maximumSize: '50 KB',
    width: '413 px (3.5 cm)',
    height: '531 px (4.5 cm)',
    allowedFormats: ['JPG', 'JPEG', 'PNG'],
    instructions: [
      'Upload a clear, front-facing passport photograph with both ears and shoulders visible.',
      'Check the Candidate Name & Date Stamp option if required by your SSC notification.',
      'Type candidate full name in CAPITAL LETTERS and select Date of Photo taking (DOP).',
      'Adjust the size slider between 20KB and 50KB (recommended: 45 KB).',
      'Download your formatted JPEG photo ready for instant SSC portal upload.'
    ],
    requirements: [
      'Passport photo must be taken against a plain light white or off-white background.',
      'Spectacles, tinted glasses, caps, hats, or side-profile photos are strictly prohibited and cause application rejection.',
      'File weight must strictly remain between 20 KB and 50 KB.',
      'Face must occupy at least 70% to 80% of the photograph area.'
    ],
    tips: [
      'Ensure the date printed on photo is within 3 months of the notification release date.',
      'Keep head straight without tilting, neutral expression, and both ears clearly visible.',
      'Use a light white or off-white background with uniform lighting.'
    ],
    officialGuidelines: 'SSC official guidelines mandate 3.5 cm × 4.5 cm dimensions (413 × 531 pixels at 300 DPI), clear light background, neutral expression, both ears visible, and file size strictly between 20KB and 50KB in JPEG/JPG format.',
    lastVerifiedDate: 'Verified September 2026',
    officialPortals: [
      { name: 'SSC Official Portal', url: 'https://ssc.gov.in' },
    ],
    faq: [
      { question: 'Will SSC reject my application if the photo is without Name and Date?', answer: 'Certain SSC notifications require Candidate Full Name and Date of Photo (DOP) printed below the portrait, while newer cycles use live capture. Adding Name and DOP when specified in the notice helps meet formatting requirements—always check the active notification PDF.' },
      { question: 'What are the exact pixel dimensions for SSC photo and signature?', answer: 'The official SSC photo dimensions are 3.5 cm width × 4.5 cm height (413 × 531 pixels at 300 DPI or 100 × 120 pixels). SSC signature must be 4.0 cm × 2.0 cm (140 × 60 pixels) weighted 10KB to 20KB.' },
      { question: 'How to compress SSC photo to 20 to 50 KB on mobile?', answer: 'Simply upload your mobile camera picture above. Our canvas binary-search engine automatically crops it to 3.5x4.5cm and optimizes file size to ~45KB in 1 click without any quality loss.' },
      { question: 'Can I wear spectacles or cap in SSC photograph?', answer: 'No! SSC strictly disallows spectacles, sunglasses, caps, masks, or mufflers. Wearing spectacles is one of the most common reasons for SSC application form rejection.' },
      { question: 'How old can the photograph be for SSC forms?', answer: 'The photograph must not be more than 3 months old from the date of publication of the examination notice.' }
    ],
    relatedTools: [
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Format signature for SSC portal.' },
      { name: 'Photo Name & Date Generator', slug: '/tools/photo-name-date-generator', desc: 'Add candidate name bar to photo.' },
      { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', desc: 'Compress image under 50KB limit.' },
      { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', desc: 'Print Aadhaar ID card for exam center entry.' }
    ],
    keywords: [
      'ssc photo resizer 20 to 50kb',
      'ssc photo resizer 20 to 50 kb online free',
      'ssc photo and signature size converter',
      'ssc cgl photo resizer 2026',
      'ssc chsl photo resizer 20kb to 50kb',
      'ssc photo with name and date maker',
      'ssc photo size in cm 3.5 x 4.5',
      'how to reduce photo size for ssc form',
      'ssc gd photo compressor',
      'ssc mts photo resizer online free',
      'ssc stenographer photo dimension',
      'sarkari result ssc photo resizer',
      'ssc photo upload size in pixels 413x531',
      'compress photo to 20 to 50 kb for ssc',
      'ssc cpo si photo size 20 to 50 kb',
      'ssc photo name date format editor',
      'photo with name and date for ssc online form',
      'ssc photo 20 to 50 kb mobile me kaise banaye',
      'ssc live photo alternative upload',
      'ssc photo date of photo dop maker',
      'sarkari result photo resizer 20 to 50 kb',
      'ssc exam photo compressor online'
    ]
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
    title: 'UPSC Photo & Signature Resizer (20 to 300KB OTR) | FileZenith',
    metaTitle: 'UPSC Photo & Signature Resizer (20-300KB OTR) | FileZenith',
    metaDescription: 'Resize UPSC IAS, CDS, NDA & OTR photo and signature to 20KB–300KB at 350x350 px with optional Name and Date stamp locally in browser.',
    h1: 'UPSC Photo & Signature Resizer (OTR Guidelines)',
    shortDescription: 'Resize passport photo and signature to 350×350 pixels (20KB–300KB) for UPSC Civil Services, NDA, CDS, and OTR registration.',
    longDescription: 'Union Public Service Commission (UPSC) One Time Registration (OTR) demands square photographs (minimum 350 × 350 pixels up to 1000 × 1000 pixels) with Candidate Full Name and Date of Photo printed at the bottom bar. The file weight must strictly be between 20KB and 300KB in JPG/JPEG format.',
    targetSize: '20 KB to 300 KB',
    minimumSize: '20 KB',
    maximumSize: '300 KB',
    width: '350 px min (1:1 Square)',
    height: '350 px min',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload high-resolution passport photo.',
      'Enter candidate full name and date on which photo was taken (DOP).',
      'Ensure the printed date is within 10 days of application filling as per latest UPSC notice.',
      'Confirm 1:1 square crop (350×350 pixels).',
      'Download 350x350 px JPEG file verified for UPSC OTR portal submission.'
    ],
    requirements: [
      'File size must strictly remain between 20 KB and 300 KB.',
      'Aspect ratio must strictly be 1:1 square (min 350×350 pixels, max 1000×1000 pixels).',
      'Candidate Name and Date of Taking Photo must be printed clearly at the bottom.',
      'Face must occupy at least 3/4th (75%) of the total frame with neutral expression.'
    ],
    tips: [
      'UPSC photo date should be recent (taken within 10 days of application start).',
      'Candidate appearance (beard, mustache, hairstyle) must match their exam day look.',
      'Ensure background is plain light colored with uniform lighting.'
    ],
    officialGuidelines: 'UPSC Civil Services OTR requires photo and signature images between 20KB and 300KB, minimum resolution 350×350 pixels (square 1:1 ratio), candidate name and date of photo printed at the bottom.',
    lastVerifiedDate: 'Verified September 2026',
    officialPortals: [
      { name: 'UPSC OTR Portal', url: 'https://upsconline.nic.in' },
      { name: 'UPSC Official Website', url: 'https://upsc.gov.in' },
    ],
    faq: [
      { question: 'What is the 10-day date rule for UPSC photograph?', answer: 'According to the latest UPSC examination instructions, the photograph must not be more than 10 days old from the commencement of the online application process. Candidate name and date must be printed on the bottom.' },
      { question: 'What are the exact pixel and file size limits for UPSC OTR?', answer: 'Both photograph and signature must be square 1:1 ratio (minimum 350 × 350 pixels, maximum 1000 × 1000 pixels) with file size strictly between 20 KB and 300 KB in JPG/JPEG format.' },
      { question: 'Why does UPSC portal show "Image dimensions not matching" error?', answer: 'The UPSC portal requires a strict 1:1 square aspect ratio. Uploading a rectangular 3.5×4.5cm photo causes this error. Our tool automatically centers and crops your photo into a perfect 350×350 square.' },
      { question: 'Can I upload photo with spectacles in UPSC OTR?', answer: 'UPSC advises against spectacles or tinted glasses to prevent flash reflection over the eyes. If you wear prescription spectacles regularly, ensure eyes are clearly visible without glare.' }
    ],
    relatedTools: [
      { name: 'UPSC Photo & OTR Guide', slug: '/blog/upsc-photo-size-requirements', desc: 'UPSC 350×350 px photo and OTR upload requirements.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Resize signature file.' },
      { name: 'Photo & Signature Joiner', slug: '/tools/photo-signature-joiner', desc: 'Combine photo & signature.' },
      { name: 'Compress Image to 100KB', slug: '/image/compress-to-100kb', desc: 'Target 100KB compressor.' },
      { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', desc: 'Format Aadhaar card for UPSC verification.' }
    ],
    keywords: [
      'upsc photo resizer 20 to 300kb',
      'upsc otr photo resizer 350x350',
      'upsc otr photo and signature size converter',
      'upsc photo size 350x350 pixels',
      'upsc photo date and name stamp generator',
      'upsc signature resizer 20 to 300 kb',
      'upsc cse photo upload guidelines',
      'upsc otr photo rejected solution',
      'upsc photo 10 days old rule',
      'upsc online application photo format',
      'upsc photo compressor',
      'sarkari result upsc photo maker',
      'upsc civil services photo and signature resizer',
      'upsc ias photo size converter',
      'upsc nda cds photo resizer 350x350',
      'upsc photo square 1:1 ratio resizer',
      'upsc otr photo dimension not matching error fix'
    ]
  },

  'ibps-sbi-photo-resizer': {
    slug: 'ibps-sbi-photo-resizer',
    portalName: 'IBPS & State Bank of India',
    defaultTargetKB: 45,
    minKB: 20,
    maxKB: 50,
    fixedWidth: 200,
    fixedHeight: 230,
    title: 'IBPS & SBI Photo Resizer 20 to 50KB Online Free | FileZenith',
    metaTitle: 'IBPS & SBI Bank Exam Photo Resizer (20 to 50KB) | FileZenith',
    metaDescription: 'Resize passport photo for IBPS PO, Clerk, SBI PO application forms (20KB - 50KB, 200x230 pixels) 100% free and instantly in browser.',
    h1: 'IBPS & SBI Bank Exam Photo Resizer (20 to 50KB)',
    shortDescription: 'Format passport photo (200×230 px, 20KB–50KB) for IBPS PO, IBPS Clerk, SBI PO, and SBI Clerk online forms.',
    longDescription: 'Institute of Banking Personnel Selection (IBPS) and State Bank of India (SBI) online application portals mandate passport photo file weight between 20KB and 50KB, dimensions 200×230 pixels.',
    targetSize: '20 KB to 50 KB',
    minimumSize: '20 KB',
    maximumSize: '50 KB',
    width: '200 px',
    height: '230 px',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Select a clean passport photo file.',
      'Adjust file size target slider to 45KB.',
      'Click Download to generate 200x230 px JPEG image.'
    ],
    requirements: [
      'Dimensions: 200 × 230 pixels.',
      'File Size: 20KB to 50KB.',
      'Red eye, shadows, caps, or dark glasses cause rejection.'
    ],
    tips: [
      'Ensure background is light colored, preferably white.',
      'Look straight at the camera with neutral expression.'
    ],
    officialGuidelines: 'IBPS and SBI bank exam portals require passport photograph size between 20KB and 50KB with dimensions 200×230 pixels (4.5cm × 3.5cm) in JPEG/JPG format.',
    lastVerifiedDate: 'Verified September 2026',
    officialPortals: [
      { name: 'IBPS Official Portal', url: 'https://www.ibps.in' },
      { name: 'SBI Careers Portal', url: 'https://sbi.co.in/careers' },
    ],
    faq: [
      { question: 'What is the exact photo size for IBPS PO/Clerk?', answer: 'IBPS requires 20KB to 50KB file weight and 200 × 230 pixels dimension.' },
      { question: 'What is the IBPS signature size requirement?', answer: 'IBPS signature must be between 10KB and 20KB with 140 × 60 pixels dimension.' },
      { question: 'Why does IBPS portal show "File size not within limit" error?', answer: 'This occurs if the photo is over 50KB or under 20KB. Our engine automatically binary searches quality to land at ~45KB.' }
    ],
    relatedTools: [
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Format IBPS signature.' },
      { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', desc: '50KB size ceiling.' }
    ],
    keywords: [
      'ibps photo resizer 20 to 50kb',
      'ibps po photo resizer 200x230',
      'ibps clerk photo and signature size converter',
      'sbi po photo resizer 20 to 50 kb',
      'sbi clerk photo signature size converter',
      'bank exam photo size converter 20 to 50 kb',
      'ibps signature resizer 10 to 20 kb',
      'ibps thumb impression resizer 20 to 50 kb',
      'ibps hand written declaration resizer 50 to 100 kb',
      'sarkari result bank photo resizer',
      'ibps online application photo size in pixels'
    ]
  },

  'rrb-railway-photo-resizer': {
    slug: 'rrb-railway-photo-resizer',
    portalName: 'Railway Recruitment Board (RRB)',
    defaultTargetKB: 45,
    minKB: 30,
    maxKB: 50,
    fixedWidth: 320,
    fixedHeight: 240,
    title: 'RRB Railway Photo Resizer (30 to 50KB) Free | FileZenith',
    metaTitle: 'RRB Railway Exam Photo Resizer (30 to 50KB) | FileZenith',
    metaDescription: 'Resize RRB NTPC, Group D, ALP photo to 30KB - 50KB (320x240 pixels). Free online tool compliant with Indian Railways recruitment standards.',
    h1: 'RRB Railway Exam Photo Resizer (30 to 50KB)',
    shortDescription: 'Resize photo (30KB–50KB, 320×240 px) for RRB NTPC, Group D, ALP, and Technician railway applications.',
    longDescription: 'Railway Recruitment Board (RRB) requires color photograph with light background, file weight between 30KB and 50KB, dimensions 320×240 pixels.',
    targetSize: '30 KB to 50 KB',
    minimumSize: '30 KB',
    maximumSize: '50 KB',
    width: '320 px',
    height: '240 px',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload clear color passport photo.',
      'Ensure size target is between 30KB and 50KB.',
      'Download formatted JPEG file.'
    ],
    requirements: [
      'File weight must be minimum 30KB and maximum 50KB.',
      'Dimensions 320 × 240 pixels.'
    ],
    tips: [
      'Do not upload photos under 30KB as RRB portal strictly rejects them.'
    ],
    officialGuidelines: 'Railway Recruitment Board (RRB NTPC, Group D, Technicians) mandates color passport photo with light background, file size 30KB to 50KB, dimensions 35mm × 45mm (320×240 pixels).',
    lastVerifiedDate: 'Verified September 2026',
    officialPortals: [
      { name: 'Railway RRB Apply Portal', url: 'https://www.rrbapply.gov.in' },
    ],
    faq: [
      { question: 'What is the minimum file size for RRB Railway photo?', answer: 'RRB requires a minimum of 30KB and maximum of 50KB. Files under 30KB will be rejected by the portal.' },
      { question: 'Can I use photo with cap or dark glasses?', answer: 'No, Railway board strictly rejects photographs with caps, goggles, or heavy shadows.' }
    ],
    relatedTools: [
      { name: 'RRB NTPC Photo & Signature Guide', slug: '/blog/rrb-ntpc-photo-signature-guidelines-2026', desc: 'Official Railway NTPC/ALP photo & signature rules.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Format RRB signature.' },
      { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', desc: 'Shrink photo under 50KB.' }
    ],
    keywords: [
      'rrb photo resizer 30 to 50kb',
      'railway ntpc photo size resizer',
      'rrb group d photo dimension',
      'rrb alp technician photo and signature resizer',
      'railway recruitment board photo compressor',
      'rrb photo 30kb to 50kb converter',
      'indian railways exam photo size converter',
      'rrb signature resizer 10 to 20 kb',
      'sarkari result railway photo resizer',
      'rrb online application photo size 320x240'
    ]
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
    title: 'NEET Photo Resizer (Passport 10–200KB & 4x6) | FileZenith',
    metaTitle: 'NTA NEET UG Photo Resizer (Passport & Postcard) | FileZenith',
    metaDescription: 'Resize NTA NEET UG passport photo (10–200KB) and 4x6 postcard photo (50–300KB) with Name and DOP stamp locally in your browser.',
    h1: 'NTA NEET UG Photo Resizer (Passport & Postcard Format)',
    shortDescription: 'Format NEET Passport (10KB–200KB) & Postcard 4"×6" photo with candidate name & DOP stamp.',
    longDescription: 'National Testing Agency (NTA) NEET UG online application requires two photographs: a Passport photograph (10KB to 200KB) and a Postcard 4"×6" photograph (50KB to 300KB). Both must have a pure white background with Candidate Full Name and Date of Taking Photograph (DOP) printed clearly at the bottom.',
    targetSize: '10 KB to 200 KB',
    minimumSize: '10 KB',
    maximumSize: '200 KB',
    width: '400 px (Passport & 4x6 Postcard)',
    height: '600 px',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload a front-facing photograph against a solid white background.',
      'Enter candidate full name in CAPITAL LETTERS and select Date of Photo taking (DOP).',
      'Choose Passport size (10–200KB) or Postcard 4"×6" size (50–300KB).',
      'Download your NTA-verified JPEG image ready for NEET registration.'
    ],
    requirements: [
      'Passport photo size: 10 KB to 200 KB.',
      'Postcard photo size: 4 inches × 6 inches, file size 50 KB to 300 KB.',
      'Solid pure white background is strictly mandatory (no blue, gray, or patterned backgrounds).',
      'Candidate Name and Date on which photo was taken (DOP) must be stamped at the bottom.',
      'Ears must be clearly visible with at least 80% face coverage.'
    ],
    tips: [
      'Ensure at least 80% face coverage with ears clearly visible.',
      'Do not wear caps or sunglasses (spectacles are allowed only if worn regularly without tint or reflection).',
      'Keep 6-8 identical physical copies of this photo for exam center verification.'
    ],
    officialGuidelines: 'NTA NEET UG mandates Passport photo (10KB - 200KB) and Postcard 4"×6" photo (50KB - 300KB) with pure white background, 80% face coverage showing ears, and candidate name with date of taking photograph printed at the bottom.',
    lastVerifiedDate: 'Verified September 2026',
    officialPortals: [
      { name: 'NTA NEET UG Portal', url: 'https://neet.nta.nic.in' },
      { name: 'NTA Exams Directory', url: 'https://exams.nta.ac.in' },
    ],
    faq: [
      { question: 'What is the difference between NEET Passport and Postcard photo?', answer: 'NEET requires both: 1. Passport photo (standard 3.5×4.5cm, 10KB–200KB) used on the admit card and confirmation page. 2. Postcard photo (large 4×6 inch size, 50KB–300KB) to be pasted on the attendance sheet at the examination hall.' },
      { question: 'Is Candidate Name and Date mandatory on NEET photograph?', answer: 'Yes! NTA NEET information bulletin explicitly mandates that the photograph must clearly state the candidate name along with the date on which photo was taken.' },
      { question: 'What is the exact file size and dimensions for NEET 4x6 postcard photo?', answer: 'Postcard photograph must be 4 inches wide × 6 inches high (approx 1200 × 1800 pixels at 300 DPI) with file size strictly between 50KB and 300KB in JPG/JPEG format.' },
      { question: 'Can I upload photo with blue or red background for NEET?', answer: 'No! NTA strictly requires a pure white background. Photos with colored backgrounds or shadows risk immediate application rejection.' }
    ],
    relatedTools: [
      { name: 'Photo Name & Date Generator', slug: '/tools/photo-name-date-generator', desc: 'Add candidate name stamp.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'NEET signature resizer.' },
      { name: 'Compress Image to 100KB', slug: '/image/compress-to-100kb', desc: 'Postcard photo compressor.' },
      { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', desc: 'Print Aadhaar card for NEET center entry.' }
    ],
    keywords: [
      'neet photo resizer online',
      'neet postcard size photo 4x6 converter',
      'neet passport size photo 10 to 200 kb',
      'neet postcard photo size in cm',
      'neet photo with name and date generator dop',
      'nta neet photo background white',
      'neet 2026 application form photo size',
      'neet signature resizer 4 to 30 kb',
      'neet postcard photo maker',
      'neet photo size 4x6 inch compressor',
      'sarkari result neet photo resizer',
      'neet 4x6 postcard photo size in pixels 1200x1800',
      'nta neet passport photo size 3.5 x 4.5 cm',
      'neet candidate name and date photo editor',
      'neet postcard photo 50 to 300 kb converter'
    ]
  },

  'bpsc-photo-resizer': {
    slug: 'bpsc-photo-resizer',
    portalName: 'Bihar Public Service Commission (BPSC)',
    defaultTargetKB: 42,
    minKB: 20,
    maxKB: 50,
    fixedWidth: 250,
    fixedHeight: 250,
    title: 'BPSC Photo & Signature Resizer 20 to 50KB | FileZenith',
    metaTitle: 'BPSC Photo & Signature Resizer (20 to 50KB) | FileZenith',
    metaDescription: 'Resize photo and Hindi/English signatures for BPSC TRE Teacher & CCE forms (250x250 px, 20-50KB) locally in your browser.',
    h1: 'BPSC Photo & Signature Resizer (Bihar PSC Guidelines)',
    shortDescription: 'Format candidate photograph (250×250 px, 20–50KB) plus separate Hindi & English signature scans for BPSC Bihar Teacher (TRE) & CCE portals.',
    longDescription: 'Bihar Public Service Commission (BPSC OTR and TRE recruitment portals) enforces distinct image rules: candidate photographs must be crisp 250×250 px JPEGs within 20KB–50KB alongside separately uploaded Hindi (Devanagari) and English signatures capped between 10KB and 20KB.',
    targetSize: '20 KB to 50 KB',
    minimumSize: '20 KB',
    maximumSize: '50 KB',
    width: '250 px',
    height: '250 px',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload your passport photograph or cropped BPSC signature scan into the local canvas studio.',
      'Align eyes within the upper-third guide and keep a neutral expression on a clean white backdrop.',
      'Select ~42 KB for BPSC candidate photos or switch target size to ~15 KB for Hindi/English signatures.',
      'Click Download JPEG to save your verified image file without uploading to remote servers.'
    ],
    requirements: [
      'BPSC candidate photograph must measure 250 × 250 px in JPG format (20KB to 50KB).',
      'Separate English signature and Hindi Devanagari signature boxes (10KB to 20KB each, 220×100 px recommended).',
      'Recent colour photograph with clear white or off-white background; caps and dark glasses prohibited.',
      'Signature must use black or dark blue ballpoint ink on unruled white paper without horizontal crop cuts.'
    ],
    tips: [
      'Take live webcam capture in well-lit indoor daylight during BPSC OTR if your portal step prompts camera verification.',
      'Sign Hindi and English signatures separately on clean white A4 paper and process each through Magic B&W cleanup.',
      'Avoid renaming files with spaces or special symbols before uploading to onlinebpsc.bihar.gov.in.'
    ],
    officialGuidelines: 'Bihar Public Service Commission (onlinebpsc.bihar.gov.in) specifies JPEG photographs sized 250×250 pixels within 20KB–50KB and clean Hindi and English signature images under 20KB for CCE Prelims/Mains and BPSC TRE teacher exams.',
    lastVerifiedDate: 'Verified October 2026',
    officialPortals: [
      { name: 'BPSC Application Portal', url: 'https://onlinebpsc.bihar.gov.in' },
      { name: 'BPSC Official Website', url: 'https://www.bpsc.bihar.gov.in' },
    ],
    faq: [
      { question: 'What are BPSC signature requirements in Hindi and English?', answer: 'BPSC OTR requires two separate signature uploads: one signed in English and one signed in Hindi (Devanagari). Keep each JPEG clean on a white sheet under 20KB (15KB ideal).' },
      { question: 'Why does onlinebpsc.bihar.gov.in show dimension mismatch?', answer: 'BPSC forms enforce an exact 250 × 250 pixel square frame for uploaded passport photographs. Standard vertical 3.5×4.5cm crops get rejected unless resized here.' },
      { question: 'Can I compress my BPSC domicile and caste certificate PDF too?', answer: 'Yes — use FileZenith Compress PDF to 100KB or 200KB for BPSC document upload slots (100KB ceiling per PDF).' },
      { question: 'Is my BPSC photo uploaded to any external server?', answer: 'No. Every crop and binary-search JPEG export happens purely inside HTML5 Canvas in your browser memory.' }
    ],
    relatedTools: [
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'BPSC Hindi & English signature tool.' },
      { name: 'Compress PDF to 100KB', slug: '/pdf/compress-to-100kb', desc: 'Shrink BPSC certificates under 100KB.' },
      { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', desc: 'Compress portrait under 50KB.' }
    ],
    keywords: [
      'bpsc photo resizer 20 to 50kb',
      'bihar bpsc teacher photo size',
      'bpsc signature resizer',
      'bpsc tre photo and signature size converter',
      'bpsc hindi and english signature resizer 10 to 20 kb',
      'bihar public service commission photo compressor',
      'bpsc cce prelims photo size 250x250'
    ]
  },

  'mpsc-photo-resizer': {
    slug: 'mpsc-photo-resizer',
    portalName: 'Maharashtra Public Service Commission (MPSC)',
    defaultTargetKB: 42,
    minKB: 20,
    maxKB: 50,
    fixedWidth: 413,
    fixedHeight: 531,
    title: 'MPSC Photo Resizer 20 to 50KB Online Free | FileZenith',
    metaTitle: 'MPSC Photo & Signature Resizer (20 to 50KB) | FileZenith',
    metaDescription: 'Format Maharashtra MPSC Rajyaseva & Combine photos (3.5×4.5 cm, 413×531 px, 20-50KB) and signatures cleanly in your browser.',
    h1: 'MPSC Exam Photo & Signature Resizer (20 to 50KB)',
    shortDescription: 'Format candidate photograph (3.5 × 4.5 cm, 413×531 px, 20–50KB) and white-paper signature for MPSC Rajyaseva & Combine profiles.',
    longDescription: 'Maharashtra Public Service Commission (mpsconline.gov.in) profile registration requires high-contrast passport photos matching 3.5 cm × 4.5 cm (413 × 531 px at 300 DPI) strictly between 20KB and 50KB alongside a black-ink signature scan between 10KB and 50KB.',
    targetSize: '20 KB to 50 KB',
    minimumSize: '20 KB',
    maximumSize: '50 KB',
    width: '413 px',
    height: '531 px',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Select your portrait photo captured against a plain off-white or pale background.',
      'Center shoulders and head inside the 3.5 × 4.5 cm (413 × 531 px) Maharashtra PSC crop box.',
      'Keep target weight around 35–45 KB in JPEG format for reliable mpsconline.gov.in validation.',
      'Download the finished photo and pair it with our Marathi signature cleanup tool if creating an MPSC profile.'
    ],
    requirements: [
      'Photograph file size between 20 KB and 50 KB in .jpg/.jpeg format (no PNG uploads).',
      'Exact 3.5 cm width × 4.5 cm height framing (413 × 531 pixels at 300 DPI).',
      'Face should occupy roughly 70% of the frame with both ears clearly visible and no shadows.',
      'Signature must be written in black ink on plain white paper and cropped neatly without borders.'
    ],
    tips: [
      'Need guidance in Marathi? Visit our dedicated Marathi MPSC & Police Bharti Resizer (/mr/mpsc-police-bharti-photo-resizer).',
      'Avoid heavy studio retouching filters that alter facial contours during Aadhaar/OTP profile matching.',
      'Keep scanned domicile, non-creamy layer (NCL), and degree certificates under 500KB using Compress PDF.'
    ],
    officialGuidelines: 'MPSC Online profile portal (mpsconline.gov.in) specifies JPG photographs sized 3.5 cm × 4.5 cm within 20KB–50KB alongside clean white-paper signatures for Rajyaseva, PSI-STI-ASO Combine, and Engineering Services.',
    lastVerifiedDate: 'Verified October 2026',
    officialPortals: [
      { name: 'MPSC Online Application', url: 'https://mpsconline.gov.in' },
      { name: 'MPSC Official Portal', url: 'https://mpsc.gov.in' },
    ],
    faq: [
      { question: 'What is MPSC photo pixel dimension in 300 DPI?', answer: 'At 300 DPI, 3.5 cm × 4.5 cm converts cleanly to 413 × 531 pixels in JPG format between 20 KB and 50 KB.' },
      { question: 'Can I also format Maharashtra Police Bharti photos with this preset?', answer: 'Yes — Maharashtra Police Bharti / MahaIT forms also typically accept 3.5 × 4.5 cm JPEGs under 50KB; always check the active district recruitment PDF.' },
      { question: 'Why does MPSC Online reject phone photos even under 50KB?', answer: 'Mobile cameras shoot in 4:3 or 16:9 aspect ratios with embedded EXIF rotation flags. This tool re-encodes pixels cleanly to upright 413×531 JPEG.' },
      { question: 'Where is the Marathi version of this MPSC resizer?', answer: 'Use our native Marathi guide & resizer at /mr/mpsc-police-bharti-photo-resizer for instructions in Marathi.' }
    ],
    relatedTools: [
      { name: 'Marathi MPSC Resizer (/mr)', slug: '/mr/mpsc-police-bharti-photo-resizer', desc: 'MPSC व पोलीस भरती मराठी टूल.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'MPSC signature resizer.' },
      { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', desc: 'Shrink photo under 50KB.' }
    ],
    keywords: [
      'mpsc photo resizer 20 to 50kb',
      'maharashtra mpsc rajyaseva photo dimension',
      'mpsc signature resizer 10 to 20 kb',
      'mpsc photo size 3.5cm x 4.5cm in pixels',
      'mpsconline profile photo resizer'
    ]
  },

  'pan-card-photo-resizer': {
    slug: 'pan-card-photo-resizer',
    portalName: 'NSDL / UTIITSL PAN Portal',
    defaultTargetKB: 45,
    minKB: 10,
    maxKB: 50,
    fixedWidth: 213,
    fixedHeight: 213,
    title: 'PAN Card Photo Resizer (213x213 px, Under 50KB) | FileZenith',
    metaTitle: 'PAN Card Photo Resizer (NSDL & UTIITSL) | FileZenith',
    metaDescription: 'Resize photo for NSDL & UTIITSL PAN Card online application. Exact 213x213 pixels, 300 DPI, under 50KB file size 100% free.',
    h1: 'PAN Card Photo Resizer (NSDL & UTIITSL Specification)',
    shortDescription: 'Resize photo to exact 213×213 pixels (under 50KB) for NSDL e-Gov and UTIITSL PAN Card portals.',
    longDescription: 'PAN Card application portals (NSDL e-Gov & UTIITSL) strictly require photo dimensions to be 213 × 213 pixels (2.5 cm × 2.5 cm) at 300 DPI, file size under 50KB.',
    targetSize: '10 KB to 50 KB',
    minimumSize: '10 KB',
    maximumSize: '50 KB',
    width: '213 px',
    height: '213 px',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: ['Upload photo file.', 'Confirm 213x213 px crop.', 'Download JPEG under 50KB.'],
    requirements: ['Exact 213 × 213 pixels, size under 50KB.'],
    tips: ['Ensure photo is clear square crop.'],
    officialGuidelines: 'PAN Card application portals (NSDL e-Gov & UTIITSL) strictly require photo dimensions to be 213 × 213 pixels (2.5 cm × 2.5 cm) at 300 DPI, file size under 50KB in JPEG format.',
    lastVerifiedDate: 'Verified September 2026',
    faq: [
      { question: 'What is PAN card photo size in pixels?', answer: 'Exact 213 pixels width × 213 pixels height square format.' },
      { question: 'What is PAN card signature size?', answer: 'Signature size is 444 × 205 pixels, file size under 50KB.' }
    ],
    relatedTools: [
      { name: 'Online Signature Maker (Draw & Type)', slug: '/tools/online-signature-maker', desc: 'Draw or type signature online.' },
      { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', desc: 'Compress photo to 50KB.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'PAN signature resizer.' }
    ],
    keywords: [
      'pan card photo resizer 213x213',
      'pan card signature resizer 444x205',
      'nsdl pan card photo dimension converter',
      'utiitsl pan photo size 213x213',
      'pan card photo compressor under 50kb',
      'pan card photo size in cm 2.5 x 2.5',
      'pan card signature size in cm 4.5 x 2.0',
      'how to resize photo for pan card online free',
      'nsdl uti pan card photo resizer 300 dpi',
      'pan card application photo size converter',
      'pan card photo 300 dpi converter free',
      'form 49a photo resize online free',
      'pan card document compressor 300 kb pdf',
      'csc pan card photo signature tool'
    ]
  },

  'gate-signature-resizer': {
    slug: 'gate-signature-resizer',
    portalName: 'IIT GATE GOAPS Portal',
    defaultTargetKB: 70,
    minKB: 5,
    maxKB: 80,
    fixedWidth: 560,
    fixedHeight: 160,
    isSignature: true,
    title: 'IIT GATE Signature Resizer (5 to 80KB, 560x160) | FileZenith',
    metaTitle: 'IIT GATE Signature Resizer (GOAPS Portal Ready) | FileZenith',
    metaDescription: 'Resize GATE GOAPS signature to 5KB - 80KB (aspect ratio 3.5:1, 560x160 px). Magic B&W cleanup for black/dark blue pen signatures.',
    h1: 'IIT GATE Signature Resizer (GOAPS Portal Ready)',
    shortDescription: 'Resize signature (5KB–80KB, 3.5:1 ratio, 560×160 px) for IIT GATE GOAPS application.',
    longDescription: 'IIT GATE GOAPS portal requires signature between 5KB and 80KB, aspect ratio 3.5:1 (maximum 560 × 160 pixels, minimum 280 × 80 pixels).',
    targetSize: '5 KB to 80 KB',
    minimumSize: '5 KB',
    maximumSize: '80 KB',
    width: '560 px',
    height: '160 px',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: ['Upload scanned signature.', 'Toggle Magic B&W cleanup.', 'Download 560x160 JPEG.'],
    requirements: ['Aspect ratio 3.5:1 (560x160 px), size 5KB to 80KB.'],
    tips: ['Signed with dark blue or black pen.'],
    officialGuidelines: 'IIT GATE GOAPS portal requires signature between 5KB and 80KB, aspect ratio 3.5:1 (maximum 560 × 160 pixels, minimum 280 × 80 pixels), signed with dark blue or black pen.',
    lastVerifiedDate: 'Verified September 2026',
    faq: [
      { question: 'Why does GOAPS reject my signature aspect ratio?', answer: 'GATE requires strict 3.5:1 rectangle aspect ratio (e.g. 560×160 pixels). Our tool locks this ratio automatically.' }
    ],
    relatedTools: [
      { name: 'Clean B&W Signature', slug: '/tools/clean-black-white-signature', desc: 'Signature background cleaner.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Bank signature resizer.' }
    ],
    keywords: [
      'gate signature resizer 560x160',
      'goaps gate signature size 5 to 80kb',
      'iit gate signature dimension 3.5 to 1 ratio',
      'gate exam signature size converter',
      'iit gate photo and signature resizer',
      'goaps signature rejected solution'
    ]
  },

  'photo-name-date-generator': {
    slug: 'photo-name-date-generator',
    portalName: 'Govt Recruitment Photo Stamp',
    defaultTargetKB: 45,
    allowNameDate: true,
    title: 'Photo Name & Date Stamp Generator (DOP Maker) | FileZenith',
    metaTitle: 'Photo Name & Date Stamp Generator Online Free | FileZenith',
    metaDescription: 'Add Candidate Name and Date of Photo (DOP) bar onto passport photos for SSC, UPSC, NEET, and State PSC forms locally in your browser.',
    h1: 'Photo Name & Date Stamp Generator (DOP Maker)',
    shortDescription: 'Overlay candidate full name and date of photo taking bar on any passport photograph for official forms.',
    longDescription: 'Add candidate full name and date of photo (DOP) stamp over a solid white bar at the bottom 18% of any passport photograph for SSC, UPSC, NTA NEET, and State PSC uploads.',
    targetSize: '20 KB to 50 KB',
    allowedFormats: ['JPG', 'JPEG', 'PNG'],
    instructions: [
      'Upload any front-facing passport photograph.',
      'Type candidate full name in CAPITAL LETTERS (e.g. AMIT KUMAR SHARMA).',
      'Select or type Date of Photo taking (DOP) within the last 3 months.',
      'Download clean, high-resolution stamped JPEG image ready for form submission.'
    ],
    requirements: [
      'Candidate Name must be in clear uppercase letters.',
      'Date of Photo (DOP) must follow DD/MM/YYYY or DD-MM-YYYY format.',
      'Text must be rendered in solid black font over a pure white rectangular bar.'
    ],
    tips: [
      'Ensure the printed date of photo is within 3 months of application submission.',
      'Do not print Date of Birth (DOB) instead of Date of Photo (DOP).',
      'Double check spelling of candidate name against Class 10th marksheet.'
    ],
    officialGuidelines: 'Generates candidate name and date stamp over a solid white bar at the bottom 18% of passport photograph as required by SSC, UPSC, NTA NEET, and State PSC applications.',
    lastVerifiedDate: 'Verified September 2026',
    officialPortals: [
      { name: 'SSC Official Portal', url: 'https://ssc.gov.in' },
      { name: 'NTA Exams Portal', url: 'https://exams.nta.ac.in' },
      { name: 'UPSC OTR Portal', url: 'https://upsconline.nic.in' },
    ],
    faq: [
      { question: 'How to add Name and Date to photo without Photoshop?', answer: 'Simply upload your passport photo above, enter your name and date of photo taking, and click Download. Our tool renders the official bottom white bar with crisp typography in less than 1 second.' },
      { question: 'Should I write Date of Birth (DOB) or Date of Photo (DOP)?', answer: 'Always write Date of Photo (DOP) unless the notification specifically requests DOB. Writing DOB instead of DOP is a common candidate mistake that leads to scrutiny.' },
      { question: 'Does the candidate name need to be in capital letters?', answer: 'Yes, government recruitment boards mandate all names to be in uppercase capital letters for optical character clarity.' },
      { question: 'What is the standard font and placement for photo date stamps?', answer: 'The text is centered on a clean white background bar placed at the bottom 18% of the photo, ensuring no facial features or neck details are obscured.' }
    ],
    relatedTools: [
      { name: 'SSC Photo Resizer', slug: '/tools/ssc-photo-resizer', desc: 'SSC photo with stamp.' },
      { name: 'NEET Photo Resizer', slug: '/tools/neet-photo-resizer', desc: 'NEET photo format.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Clean signature scan.' }
    ],
    keywords: [
      'photo name and date generator online free',
      'add name and date on photo for ssc form',
      'passport size photo with name and date maker',
      'date of photo dop editor online',
      'put name and date on photo online',
      'photo date generator for govt exam',
      'candidate name on photo generator',
      'ssc photo name date format',
      'neet photo name and date generator',
      'sarkari photo name date maker',
      'photo par name aur date kaise dale online',
      'dop stamp maker for passport photo',
      'photo name date editor for sarkari result',
      'add candidate name on photo without photoshop'
    ]
  },

  'photo-signature-joiner': {
    slug: 'photo-signature-joiner',
    portalName: 'Photo & Signature Single-Image Combiner',
    defaultTargetKB: 45,
    minKB: 15,
    maxKB: 50,
    isJoinerMode: true,
    title: 'Photo & Signature Joiner — Merge in One JPG | FileZenith',
    metaTitle: 'Photo & Signature Joiner — Merge in One JPG | FileZenith',
    metaDescription: 'Combine your passport photo (top) and signature (bottom) into one clean JPEG file under 50KB for university, scholarship & recruitment forms.',
    h1: 'Photo & Signature Joiner (Single Image Merger)',
    shortDescription: 'Merge candidate passport photo above and cleaned handwritten signature below into a single unified JPEG file under 50KB.',
    longDescription: 'Several university admission systems, state scholarship forms, and legacy recruitment portals supply only a single image upload slot instead of separate photo and signature boxes. FileZenith vertically stitches your portrait on top and white-paper signature beneath at uniform width without distortion.',
    targetSize: '20 KB to 50 KB',
    minimumSize: '15 KB',
    maximumSize: '50 KB',
    width: '300 px unified width',
    height: '450 px stacked frame',
    allowedFormats: ['JPG', 'JPEG', 'PNG'],
    instructions: [
      'Drop or choose your passport photograph inside Dropzone 1 (top half of the combined card).',
      'Drop or choose your plain white-paper signature inside Dropzone 2 (bottom half of the combined card).',
      'Adjust the target file size ceiling (usually 30KB–50KB) to satisfy single-upload portal rules.',
      'Download the flattened white-backed JPEG directly from browser memory.'
    ],
    requirements: [
      'Single combined JPEG image placing candidate portrait on top and signature directly underneath.',
      'Uniform white divider/margin with no dark crop lines between portrait and signature panel.',
      'Combined byte weight normally capped between 20KB and 50KB by single-slot registration forms.',
      'Readable full-face portrait and clear dark ink stroke at lower resolution.'
    ],
    tips: [
      'Clean shadowed notebook signatures first using Clean B&W Signature so the bottom panel blends cleanly with a white border.',
      'Check whether your target portal mandates horizontal side-by-side or vertical top-bottom placement in its upload sample image.'
    ],
    officialGuidelines: 'Designed for college portals, UP/MP/Rajasthan scholarship forms, and departmental recruitment systems accepting a single combined portrait-plus-signature JPEG sheet.',
    lastVerifiedDate: 'Verified October 2026',
    officialPortals: [
      { name: 'National Scholarship Portal', url: 'https://scholarships.gov.in' },
      { name: 'SSC Official Portal', url: 'https://ssc.gov.in' },
    ],
    faq: [
      { question: 'How does Photo and Signature Joiner work?', answer: 'Upload your portrait in box 1 and your signature scan in box 2. HTML5 Canvas scales both to equal width, stacks them vertically on a pure white sheet, and compresses to your KB target.' },
      { question: 'Which portals ask for photo and signature combined into one image?', answer: 'Legacy state university forms, B.Ed entrance applications, polytechnic portals, and certain departmental admit-card regeneration screens use a single combined image slot.' },
      { question: 'Why is there a white strip below my combined photo and signature?', answer: 'We pad around both elements with clean #FFFFFF margins so neither face chin nor bottom signature loops get clipped by portal crop validators.' },
      { question: 'Are joined images uploaded to FileZenith servers?', answer: 'Never. Both images are composited inside your browser Canvas and discarded as soon as you close the tab.' }
    ],
    relatedTools: [
      { name: 'Clean B&W Signature', slug: '/tools/clean-black-white-signature', desc: 'Remove gray shadows from paper signature scans first.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Standalone 10-20KB signature compressor.' },
      { name: 'SSC Photo Resizer', slug: '/tools/ssc-photo-resizer', desc: 'SSC standalone 3.5×4.5cm photo preset.' }
    ],
    keywords: [
      'photo signature joiner online',
      'combine photo and signature into one image',
      'photo signature merger under 50kb',
      'join passport photo and signature single file'
    ]
  },

  'clean-black-white-signature': {
    slug: 'clean-black-white-signature',
    portalName: 'Paper Signature Shadow & Background Cleaner',
    defaultTargetKB: 18,
    minKB: 10,
    maxKB: 20,
    fixedWidth: 400,
    fixedHeight: 200,
    isSignature: true,
    title: 'Clean Black & White Signature Generator | FileZenith',
    metaTitle: 'Magic B&W Signature Shadow Cleaner | FileZenith',
    metaDescription: 'Turn mobile camera photos of paper signatures into pure black ink on solid white background under 20KB locally in browser.',
    h1: 'Magic B&W Signature Shadow & Paper Cleaner',
    shortDescription: 'Strip gray shadows, yellow paper tint, and camera noise from phone-captured signatures to output crisp black ink on #FFFFFF white.',
    longDescription: 'Taking a photo of a paper signature on a desk with a smartphone almost always creates a muddy yellow/grey background tint that fails portal optical scanners. Our luminance-thresholding engine (L = 0.299R + 0.587G + 0.114B) isolates pen strokes onto pure white paper without blurry halos.',
    targetSize: '10 KB to 20 KB',
    minimumSize: '10 KB',
    maximumSize: '20 KB',
    width: '400 px',
    height: '200 px',
    allowedFormats: ['JPG', 'JPEG', 'PNG', 'WEBP'],
    instructions: [
      'Photograph your signature written on unruled white paper in steady overhead light.',
      'Drop the raw camera photo above and toggle Magic B&W Thresholding.',
      'Adjust contrast threshold slider until all grey paper grain turns pure white while thin loops stay solid black.',
      'Export the crisp 10–20KB JPEG (or transparent PNG if placing on a PDF document).'
    ],
    requirements: [
      'Solid pure #FFFFFF white backdrop with zero thumb shadows or notebook ruling lines.',
      'Continuous dark pen strokes without broken pixel speckles along curved loops.',
      'Standard 2:1 landscape aspect ratio (400 × 200 px or portal-specified 140 × 60 px).',
      'Signed strictly in running handwriting (ALL-CAPS signatures are rejected across central exam portals).'
    ],
    tips: [
      'Write slightly thicker with a smooth blue or black gel/ballpoint pen — faint fine-liners drop pixels when compressed to 12KB.',
      'Need to draw directly without paper? Open our Online Signature Maker (/tools/online-signature-maker).'
    ],
    officialGuidelines: 'Engineered using luminance pixel thresholding inside HTML5 Canvas so smartphone photographs match flat-bed scanner clarity required across Indian recruitment portals.',
    lastVerifiedDate: 'Verified October 2026',
    officialPortals: [
      { name: 'SSC Official Portal', url: 'https://ssc.gov.in' },
      { name: 'IBPS Portal', url: 'https://www.ibps.in' },
      { name: 'UPSC OTR Portal', url: 'https://upsconline.nic.in' },
    ],
    faq: [
      { question: 'How to make a phone photo signature have a pure white background?', answer: 'Upload the smartphone snapshot, turn on Magic B&W cleanup to snap grey paper pixels to #FFFFFF white, and save as a 10–20KB JPEG.' },
      { question: 'Does Magic B&W work on blue ink pen signatures?', answer: 'Yes — blue ink has significantly lower luminance than white paper, so luminance thresholding captures the full stroke cleanly.' },
      { question: 'Why do exam portals reject signatures photographed with flash glare?', answer: 'Camera flash leaves hot spots where one side of the paper washes out thin pen lines while the edge stays dark grey. Overhead diffused light avoids uneven gradients.' },
      { question: 'Can I save a transparent PNG signature for editing PDFs?', answer: 'Yes — pair cleaned black-on-white strokes with /tools/online-signature-maker or /pdf/edit to place signatures cleanly onto documents.' }
    ],
    relatedTools: [
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Exam-calibrated 10–20KB signature resizer.' },
      { name: 'Online Signature Maker', slug: '/tools/online-signature-maker', desc: 'Draw or type digital signatures without paper.' },
      { name: 'GATE Signature Resizer', slug: '/tools/gate-signature-resizer', desc: 'GATE 560×160 signature preset.' }
    ],
    keywords: [
      'clean signature photo background online',
      'make signature background white',
      'remove paper shadow from signature',
      'convert mobile signature photo to black and white'
    ]
  },

  'aadhaar-card-print': {
    slug: 'aadhaar-card-print',
    portalName: 'UIDAI e-Aadhaar & PVC ID Card',
    defaultTargetKB: 200,
    title: 'Aadhaar Card Print Tool Online (A4 Sheet & PVC Card 85.6x54mm) | FileZenith',
    metaTitle: 'Aadhaar Card Print Tool Online (A4 & PVC Ready) | FileZenith',
    metaDescription: 'Crop and print e-Aadhaar PDF or scanned card on A4 paper and PVC card (exact 85.6x54 mm). 100% private in-browser password decryption, zero server uploads, 1-click print-ready A4 PDF for cyber cafes.',
    h1: 'Aadhaar Card Print Tool (e-Aadhaar to A4 & PVC Card)',
    shortDescription: 'Format and print e-Aadhaar PDF or scanned photo on standard A4 paper with cutting guides and PVC card dimensions.',
    longDescription: 'Unlock e-Aadhaar PDF in your browser, auto-crop Front and Back cards, and format onto standard A4 paper or direct PVC card tray with exact ISO/IEC 7810 ID-1 dimensions (85.60 mm × 53.98 mm). 100% private client-side processing with zero server uploads.',
    targetSize: 'A4 / PVC Card',
    width: '85.60 mm',
    height: '54.00 mm',
    allowedFormats: ['PDF', 'JPG', 'JPEG', 'PNG'],
    instructions: [
      'Upload your downloaded official e-Aadhaar PDF or front and back photo scans.',
      'Enter your PDF password if protected (format: First 4 letters of name in CAPITAL + 4-digit Year of Birth, e.g. ANIL1995).',
      'Select your paper layout: Standard A4 Sheet (for lamination), 4×6 inch Photo Paper, or Direct PVC Card Tray.',
      'Choose number of copies (1 copy, 2 copies duplicate, or 5 copies batch sheet for cyber cafes).',
      'Click "Print Now" for instant physical millimeter scaling or "Download Print-Ready PDF".'
    ],
    requirements: [
      'Standard card dimensions: 85.60 mm × 53.98 mm (ISO/IEC 7810 ID-1 standard).',
      'Print scaling must be set to 100% (Actual Size) in print dialog to fit standard 65×95 mm lamination pouches.'
    ],
    tips: [
      'Use 200+ GSM glossy inkjet photo paper for wallet cards before laminating.',
      'Enable the Scissors Cut Boundary toggle for precise guillotine or rotary paper trimmer cutting.',
      'Cyber cafes can select 5 copies on A4 to minimize paper wastage.'
    ],
    officialGuidelines: 'Aadhaar card follows standard ISO/IEC 7810 ID-1 card dimensions (85.60 mm × 53.98 mm) with rounded corners and high-resolution QR codes.',
    lastVerifiedDate: 'Verified September 2026',
    faq: [
      { question: 'What is the official password format for e-Aadhaar PDF?', answer: 'The e-Aadhaar PDF password is an 8-character combination: the first 4 letters of your name in CAPITAL LETTERS followed by your 4-digit Year of Birth YYYY. For example, if your name is RAMESH KUMAR born in 1988, your password is RAME1988.' },
      { question: 'What is the exact physical size of an Aadhaar card for printing?', answer: 'The official Aadhaar card dimensions are 85.60 mm in width by 53.98 mm in height (3.37 inches × 2.125 inches), exactly matching the international CR80 credit card standard.' },
      { question: 'How do cyber cafes print 5 copies of Aadhaar cards on a single A4 sheet?', answer: 'Select "Standard A4 Sheet" as the paper layout and choose "5 Copies (Cyber Cafe Batch Sheet)" from the dropdown. The tool automatically lays out 5 identical front and back pairs with cutting lines across the A4 page.' },
      { question: 'Why is printing at 100% scale required instead of "Fit to Page"?', answer: 'Selecting "Fit to Page" shrinks the dimensions by 4-6% depending on printer margins. Printing at "100% (Actual Size)" guarantees exact physical 85.6×54mm dimensions so the card fits standard lamination pouches.' },
      { question: 'Is my Aadhaar number or demographic data saved or uploaded?', answer: 'Never! FileZenith uses 100% client-side JavaScript (pdfjs-dist) inside your browser. Your Aadhaar PDF, password, and biometric details never leave your computer or phone.' }
    ],
    relatedTools: [
      { name: 'SSC Photo Resizer', slug: '/tools/ssc-photo-resizer', desc: 'SSC photo tool.' },
      { name: 'Signature Resizer 10 to 20KB', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Signature tool.' },
      { name: 'Compress PDF to 200KB', slug: '/pdf/compress-to-200kb', desc: 'Compress govt document scans.' }
    ],
    keywords: [
      'aadhaar card print tool',
      'eaadhaar to pvc card print',
      'aadhaar card crop and print a4',
      'aadhaar card print online',
      'aadhaar card exact size 85.6x54 mm',
      'print eaadhaar pdf without password',
      'aadhaar card print action file photoshop alternative',
      'print aadhaar card front and back on single page',
      'aadhaar card lamination size 65x95',
      'eaadhaar pdf password format',
      'aadhaar card a4 size print cyber cafe',
      'print pvc aadhaar card at home',
      'sarkari aadhaar card print tool',
      'crop aadhaar card front and back online',
      'print 5 copies of aadhaar card on a4 paper',
      'eaadhaar to a4 sheet instant print',
      'aadhaar card size in cm for print 8.56 x 5.398',
      'epson canon printer aadhaar print scale 100 percent'
    ]
  },

  'railway-rrb-photo-resizer': {
    slug: 'railway-rrb-photo-resizer',
    portalName: 'Railway Recruitment Board (RRB NTPC, ALP, Group D)',
    defaultTargetKB: 45,
    minKB: 20,
    maxKB: 50,
    fixedWidth: 320,
    fixedHeight: 240,
    title: 'Railway RRB Photo Resizer Online (20 to 50KB) Free | FileZenith',
    metaTitle: 'Railway RRB Photo Resizer Online (20-50KB) | FileZenith',
    metaDescription: 'Resize photo for Railway RRB NTPC, Group D, ALP, and Technician forms to 20KB - 50KB (320x240 px, 35x45 mm). 100% private in-browser, free instant download.',
    h1: 'Railway RRB Photo Resizer (RRB NTPC, ALP, Group D & Tech)',
    shortDescription: 'Resize and crop passport photos to exact 20KB–50KB (320×240 px) for Indian Railway RRB recruitment online portals.',
    longDescription: 'Indian Railways (RRB NTPC, Group D, Assistant Loco Pilot - ALP, Technician, and RPF) requires recent color passport photos with plain white or light background, file weight strictly between 20KB and 50KB (or 30–50KB depending on notification), and aspect ratio 320×240 pixels (35mm × 45mm). Our client-side canvas engine compresses your photo with precision binary search so your application is never rejected.',
    targetSize: '20 KB to 50 KB',
    minimumSize: '20 KB',
    maximumSize: '50 KB',
    width: '320 px (35 mm)',
    height: '240 px (45 mm)',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload a recent clear front-facing color photograph with light/white background.',
      'Ensure both ears and face are clearly visible with neutral expression.',
      'Canvas auto-crops to RRB 320×240 pixel aspect ratio and optimizes size to ~45 KB.',
      'Click Download to save your official RRB-compliant JPG file.'
    ],
    requirements: [
      'File size must strictly remain between 20 KB and 50 KB (portal rejects files outside this range).',
      'Resolution: 320 × 240 pixels in standard JPEG format.',
      'Background must be white or very light color.',
      'No caps, goggles, masks, or heavy shadows on face.'
    ],
    tips: [
      'Take photo in daylight against a white wall for best results.',
      'For Railway signature upload, use our Signature Resizer (10KB–20KB).',
      'Do not take a photo of an old printed photo; use a digital mobile selfie with rear camera.'
    ],
    officialGuidelines: 'RRB Centralised Employment Notices (CEN) require scanned color passport photograph taken within the last 6 months, 320x240 pixels, 20-50 KB file size in JPG/JPEG format with clear facial features.',
    lastVerifiedDate: 'Verified September 2026',
    faq: [
      { question: 'What is the exact photo size for Railway RRB online applications?', answer: 'Official RRB specifications require 320 × 240 pixels (35mm × 45mm) in JPG/JPEG format, with file weight between 20 KB and 50 KB.' },
      { question: 'Why does RRB portal reject my uploaded photo?', answer: 'Common rejection causes include file size below 20KB or above 50KB, dark backgrounds, wearing caps/spectacles with glare, or skewed aspect ratios. Our tool locks the aspect ratio and enforces the exact file size target.' },
      { question: 'What is the signature file size requirement for Railway RRB?', answer: 'RRB requires signatures on white paper in black/blue ink, file size 10 KB to 20 KB in JPG format with 140×60 pixels dimensions.' },
      { question: 'Is my photo uploaded to any server?', answer: 'No! All processing runs 100% locally inside your web browser. Your photo is completely private.' }
    ],
    relatedTools: [
      { name: 'RRB NTPC Photo Guide', slug: '/blog/rrb-ntpc-photo-signature-guidelines-2026', desc: 'Official Railway photo & signature specs.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Format RRB signature scan.' },
      { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', desc: 'Compress image under 50KB.' },
      { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', desc: 'Aadhaar print for exam day.' }
    ],
    keywords: [
      'railway rrb photo resizer',
      'rrb photo resizer 20 to 50kb',
      'railway photo size 20 to 50 kb',
      'rrb ntpc photo resizer online',
      'rrb alp photo size converter',
      'rrb group d photo dimension',
      'railway recruitment board photo resize online free',
      'rrb technician photo resizer',
      'railway photo signature resizer'
    ]
  },

  'ibps-photo-resizer': {
    slug: 'ibps-photo-resizer',
    portalName: 'Institute of Banking Personnel Selection (IBPS)',
    defaultTargetKB: 45,
    minKB: 20,
    maxKB: 50,
    fixedWidth: 200,
    fixedHeight: 230,
    title: 'IBPS Photo Resizer Online (20 to 50KB, 200x230 px) Free | FileZenith',
    metaTitle: 'IBPS Photo Resizer Online (20-50KB) | FileZenith',
    metaDescription: 'Resize photo for IBPS PO, IBPS Clerk, RRB Office Assistant, and SO online applications to 20KB - 50KB (200x230 px). 100% client-side free tool.',
    h1: 'IBPS Photo Resizer (IBPS PO, Clerk, RRB & SO)',
    shortDescription: 'Format and resize passport photos to 20KB–50KB (200×230 px) strictly matching official IBPS guidelines.',
    longDescription: 'IBPS (Institute of Banking Personnel Selection) conducts major banking recruitments including IBPS PO, IBPS Clerk, IBPS SO, and IBPS RRB Gramin Bank. The portal strictly mandates passport photo size between 20KB and 50KB, dimensions 200 × 230 pixels (4.5cm × 3.5cm) with light/white background.',
    targetSize: '20 KB to 50 KB',
    minimumSize: '20 KB',
    maximumSize: '50 KB',
    width: '200 px (3.5 cm)',
    height: '230 px (4.5 cm)',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload recent color passport photo with white or light background.',
      'Canvas auto-locks to 200×230 px aspect ratio and calculates size target ~45KB.',
      'Click Download to save your official IBPS ready photograph.'
    ],
    requirements: [
      'File size: 20 KB to 50 KB strictly.',
      'Dimensions: 200 × 230 pixels.',
      'Format: JPG or JPEG format.',
      'Light colored, preferably white background with straight face looking at camera.'
    ],
    tips: [
      'For IBPS left thumb impression, use 20–50KB JPEG target.',
      'For IBPS handwritten declaration, resize between 50KB and 100KB.',
      'For IBPS signature, format strictly between 10KB and 20KB.'
    ],
    officialGuidelines: 'Official IBPS recruitment handbook: 200 x 230 pixels, 20KB to 50KB size, light background, clear view of eyes and face without caps/colored glasses.',
    lastVerifiedDate: 'Verified September 2026',
    faq: [
      { question: 'What is the required photo size for IBPS PO and Clerk?', answer: 'IBPS mandates dimensions of 200 × 230 pixels (width × height) and a file weight between 20 KB and 50 KB in JPG format.' },
      { question: 'What are the dimensions for IBPS signature and thumb impression?', answer: 'IBPS signature must be 140 × 60 pixels (10–20 KB). Left thumb impression must be 240 × 240 pixels (20–50 KB). Handwritten declaration must be 50–100 KB.' },
      { question: 'Is this IBPS photo resizer free and secure?', answer: 'Yes, 100% free with zero registration. All resizing happens on your device using client-side JavaScript, ensuring complete confidentiality.' }
    ],
    relatedTools: [
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Format IBPS signature.' },
      { name: 'Compress Image to 50KB', slug: '/image/compress-to-50kb', desc: 'Compress image under 50KB.' },
      { name: 'Compress Image to 100KB', slug: '/image/compress-to-100kb', desc: 'Handwritten declaration (50-100KB).' }
    ],
    keywords: [
      'ibps photo resizer',
      'ibps photo resizer 20 to 50kb',
      'ibps photo size 200x230',
      'ibps po photo signature resizer',
      'ibps clerk photo resizer online free',
      'ibps rrb photo resize in kb',
      'bank exam photo compressor 20 to 50kb',
      'ibps left thumb impression resizer'
    ]
  },

  'sbi-po-photo-resizer': {
    slug: 'sbi-po-photo-resizer',
    portalName: 'State Bank of India (SBI PO & Clerk)',
    defaultTargetKB: 45,
    minKB: 20,
    maxKB: 50,
    fixedWidth: 200,
    fixedHeight: 230,
    title: 'SBI PO & Clerk Photo Resizer Online (20 to 50KB) Free | FileZenith',
    metaTitle: 'SBI PO / Clerk Photo Resizer (20-50KB, 200x230) | FileZenith',
    metaDescription: 'Resize photo and signature for SBI PO and SBI Clerk recruitment. Format to exact 20KB - 50KB (200x230 pixels) in seconds. 100% private in-browser tool.',
    h1: 'SBI PO & Clerk Photo Resizer (20 to 50KB, 200x230 px)',
    shortDescription: 'Format passport photos for SBI PO, SBI Clerk (Junior Associate), and CBO applications to 20KB–50KB.',
    longDescription: 'State Bank of India (SBI) online application portal requires candidates to upload a recent color passport photograph sized 20KB to 50KB with dimensions of 200 × 230 pixels, white background, and crisp facial details.',
    targetSize: '20 KB to 50 KB',
    minimumSize: '20 KB',
    maximumSize: '50 KB',
    width: '200 px',
    height: '230 px',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload your passport photo scan or smartphone photo.',
      'Check alignment to ensure face occupies 70-80% of frame.',
      'Download the resized 20–50 KB JPG ready for the SBI portal.'
    ],
    requirements: [
      'File weight between 20 KB and 50 KB.',
      'Pixel dimensions: 200 × 230 pixels.',
      'Clear white or light-colored background.'
    ],
    tips: [
      'SBI signature must be 10KB to 20KB in black ink.',
      'Avoid glare on eyeglasses or shadows behind ears.'
    ],
    officialGuidelines: 'State Bank of India recruitment notification mandates 200x230 pixels passport photo, 20-50 KB file weight, strictly in JPG/JPEG format.',
    lastVerifiedDate: 'Verified September 2026',
    faq: [
      { question: 'What is SBI PO photo file size limit?', answer: 'The photo must be between 20 KB and 50 KB with dimensions of 200 × 230 pixels.' },
      { question: 'Does SBI allow photos taken with a smartphone?', answer: 'Yes, as long as it has good lighting, a plain white background, and clear contrast.' }
    ],
    relatedTools: [
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Format SBI signature.' },
      { name: 'IBPS Photo Resizer', slug: '/tools/ibps-sbi-photo-resizer', desc: 'IBPS exam photo resizer.' }
    ],
    keywords: [
      'sbi po photo resizer',
      'sbi clerk photo size 20 to 50 kb',
      'sbi po photo and signature resize online',
      'sbi junior associate photo resizer',
      'sbi recruitment photo size 200x230'
    ]
  },

  'jee-photo-resizer': {
    slug: 'jee-photo-resizer',
    portalName: 'NTA JEE Main & JEE Advanced',
    defaultTargetKB: 120,
    minKB: 10,
    maxKB: 200,
    fixedWidth: 400,
    fixedHeight: 500,
    allowNameDate: true,
    title: 'JEE Main Photo Resizer 2026 (10 to 200KB with Name & Date) | FileZenith',
    metaTitle: 'JEE Main Photo Resizer 2026 (10-200KB) | FileZenith',
    metaDescription: 'Resize photo for JEE Main & JEE Advanced 2026 to 10KB - 200KB (3.5x4.5cm, 80% face coverage, white background) with candidate Name and Date stamp. 100% free.',
    h1: 'JEE Main Photo Resizer (10 to 200KB with Name & Date)',
    shortDescription: 'Format passport photo for NTA JEE Main & Advanced with 80% face coverage, white background, and candidate name/DOP stamp.',
    longDescription: 'National Testing Agency (NTA) JEE Main requires a recent passport photo (10KB to 200KB) with 80% face coverage against a white background, without mask or caps. Many candidates also require Candidate Name and Date of Photograph (DOP) printed at the bottom. Our tool crops, resizes, and optionally overlays your name and date bar in compliance with NTA JEE guidelines.',
    targetSize: '10 KB to 200 KB',
    minimumSize: '10 KB',
    maximumSize: '200 KB',
    width: '3.5 cm (400 px)',
    height: '4.5 cm (500 px)',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload a recent clear photo with plain white background showing 80% face coverage.',
      'Toggle "Add Name & Date" if required and enter your full name and photograph date.',
      'Adjust the compression slider between 10 KB and 200 KB (recommended: ~100–120 KB).',
      'Download your verified NTA JEE ready JPG photograph.'
    ],
    requirements: [
      'File size strictly between 10 KB and 200 KB.',
      'Format: JPG / JPEG.',
      '80% face coverage showing ears clearly against a pure white background.',
      'Spectacles allowed only if used regularly; no tinted glasses, goggles, or caps.'
    ],
    tips: [
      'NTA signature requirement: 4 KB to 30 KB in JPG format on white paper with black pen.',
      'Ensure the date of photo is recent (within 6 months of JEE notification).'
    ],
    officialGuidelines: 'NTA JEE Main Information Bulletin mandates 10 KB to 200 KB passport photograph in JPG format with 80% face coverage against white background, ears visible.',
    lastVerifiedDate: 'Verified September 2026',
    faq: [
      { question: 'What is the photo size requirement for JEE Main 2026?', answer: 'NTA JEE Main requires passport photos to be between 10 KB and 200 KB in JPG/JPEG format, with 80% face coverage against a white background.' },
      { question: 'Is name and date of photo mandatory on JEE Main photo?', answer: 'While plain white background photos are accepted, NTA strongly advises having the candidate’s name and date of photograph printed at the bottom to avoid identity disputes.' },
      { question: 'What is the signature file size for JEE Main?', answer: 'The signature must be between 4 KB and 30 KB in JPG format, signed with black pen on white paper.' },
      { question: 'What is the postcard photo size for JEE Main?', answer: 'If required for center verification, the 4"×6" postcard photo file size must be between 10 KB and 200 KB.' }
    ],
    relatedTools: [
      { name: 'CUET Photo Resizer', slug: '/tools/jee-cuet-photo-resizer', desc: 'CUET UG/PG photo resizer.' },
      { name: 'NEET Photo Resizer', slug: '/tools/neet-photo-resizer', desc: 'NEET passport & postcard size.' },
      { name: 'Signature Resizer 10 to 20KB', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Signature resizer.' },
      { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', desc: 'Print Aadhaar for exam center.' }
    ],
    keywords: [
      'jee photo resizer',
      'jee main photo size 10 to 200 kb',
      'jee main photo resizer online',
      'nta jee photo size 3.5x4.5 cm',
      'jee main photo name and date generator',
      'jee advanced photo resize online free',
      'jee main signature resizer 4 to 30 kb',
      'sarkari result jee photo resizer',
      'jee photo compressor 10 to 200kb'
    ]
  },

  'cuet-photo-resizer': {
    slug: 'cuet-photo-resizer',
    portalName: 'NTA CUET UG / PG Portal',
    defaultTargetKB: 120,
    minKB: 10,
    maxKB: 200,
    fixedWidth: 400,
    fixedHeight: 500,
    allowNameDate: true,
    title: 'CUET Photo Resizer 2026 (10 to 200KB) Online Free | FileZenith',
    metaTitle: 'CUET Photo Resizer 2026 (10-200KB) | FileZenith',
    metaDescription: 'Resize photo and signature for CUET UG and CUET PG 2026 online application to 10KB - 200KB. 80% face coverage, white background, optional name and date stamp.',
    h1: 'CUET Photo Resizer 2026 (CUET UG & PG)',
    shortDescription: 'Format passport photos for Common University Entrance Test (CUET) to 10KB–200KB with 80% face visibility.',
    longDescription: 'National Testing Agency (NTA) mandates that CUET candidates upload passport size photographs between 10KB and 200KB, with clear 80% face coverage against a white background. Our browser-based tool resizes, crops, and optimizes your photo instantly without server uploads.',
    targetSize: '10 KB to 200 KB',
    minimumSize: '10 KB',
    maximumSize: '200 KB',
    width: '3.5 cm (400 px)',
    height: '4.5 cm (500 px)',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload recent photograph with pure white background.',
      'Check that ears and face are clearly visible without caps or sunglasses.',
      'Adjust compression to target ~100–120 KB.',
      'Download the formatted JPEG ready for the NTA CUET portal.'
    ],
    requirements: [
      'File size: 10 KB to 200 KB in JPG format.',
      '80% face coverage on white background.',
      'Signature: 4 KB to 30 KB.'
    ],
    tips: [
      'Avoid shadows under chin or ears by facing a daylight window.',
      'Use black ink for signature scan.'
    ],
    officialGuidelines: 'NTA CUET Information Bulletin: Recent passport photograph (10 KB to 200 KB) in JPG/JPEG format, 80% face coverage against white background.',
    lastVerifiedDate: 'Verified September 2026',
    faq: [
      { question: 'What is the photo size requirement for CUET 2026?', answer: 'NTA specifies 10 KB to 200 KB for passport size photo and 4 KB to 30 KB for candidate signature in JPG format.' },
      { question: 'Can I upload a smartphone selfie for CUET?', answer: 'Yes, if taken against a plain white wall with sharp focus and even lighting.' }
    ],
    relatedTools: [
      { name: 'JEE Photo Resizer', slug: '/tools/jee-cuet-photo-resizer', desc: 'JEE Main photo resizer.' },
      { name: 'NEET Photo Resizer', slug: '/tools/neet-photo-resizer', desc: 'NEET photo resizer.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Signature tool.' }
    ],
    keywords: [
      'cuet photo resizer',
      'cuet photo size 10 to 200 kb',
      'nta cuet ug photo resizer 2026',
      'cuet pg photo size converter',
      'cuet signature resizer 4 to 30 kb',
      'common university entrance test photo resize'
    ]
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
    metaTitle: 'JEE & CUET Photo Resizer (10-200KB NTA Format) | FileZenith',
    metaDescription: 'Resize photos for NTA JEE Main, JEE Advanced, and CUET UG/PG forms to 10KB–200KB on a white background with optional DOP name and date bar.',
    h1: 'NTA JEE & CUET Photo Resizer (10 to 200KB)',
    shortDescription: 'Unified photo resizer for NTA JEE Main, JEE Advanced, and CUET UG/PG entrance exams.',
    longDescription: 'National Testing Agency (NTA) enforces standardized photo criteria across JEE Main and CUET registrations: 10KB to 200KB file size, minimum 80% unmasked face visibility on a plain white backdrop, clear ears, and recent colour or high-contrast portrait rendering.',
    targetSize: '10 KB to 200 KB',
    minimumSize: '10 KB',
    maximumSize: '200 KB',
    width: '3.5 cm (400 px)',
    height: '4.5 cm (500 px)',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload your recent passport photograph captured against a clean plain white backdrop.',
      'Frame your head and shoulders inside the NTA 3.5 × 4.5 cm crop guide with 80% facial visibility.',
      'Optional: enable the candidate Name & Date of Photograph (DOP) bottom strip if your session bulletin requests it.',
      'Set target size safely near 80–120 KB (comfortably inside NTA’s 10KB–200KB range) and export JPG.'
    ],
    requirements: [
      'Passport photograph strictly between 10 KB and 200 KB in .jpg/.jpeg format.',
      '80% facial coverage (without mask or dark spectacles) showing both ears cleanly on white background.',
      'Separate NTA candidate signature scan sized strictly between 4 KB and 30 KB (or 10–20KB safe middle).',
      'Separate Class 10/Category/PwD certificate PDF uploads capped under 300KB where applicable.'
    ],
    tips: [
      'NTA frequently checks live DigiLocker/Aadhaar photo matching during admit card verification — avoid beauty smoothing filters.',
      'For NTA CUET / JEE signature, keep a clean 3.5 × 1.5 cm strip signed with black ballpoint pen under 30KB.',
      'Check JEE Main vs CUET UG Information Bulletins before toggling Name & DOP text on the bottom margin.'
    ],
    officialGuidelines: 'NTA guidelines for JEE Main (jeemain.nta.nic.in) and CUET UG/PG (exams.nta.ac.in): 10KB–200KB JPG portrait with 80% face coverage against white backdrop, paired with 4KB–30KB JPG signature.',
    lastVerifiedDate: 'Verified October 2026',
    officialPortals: [
      { name: 'NTA JEE Main Portal', url: 'https://jeemain.nta.nic.in' },
      { name: 'NTA Exams Portal', url: 'https://exams.nta.ac.in' },
    ],
    faq: [
      { question: 'Can the same photo be used for both JEE Main and CUET?', answer: 'Both JEE Main and CUET are conducted by NTA with aligned photo sizing (10–200 KB JPG on white background), though always confirm the current cycle information bulletin before stamping Name/DOP.' },
      { question: 'What is the NTA JEE / CUET signature KB requirement?', answer: 'NTA specifies candidate signatures in JPG format between 4 KB and 30 KB (running handwriting on white paper, never capital letters).' },
      { question: 'Is black-and-white photo allowed in JEE Main or CUET?', answer: 'NTA permits either recent colour or black-and-white passport photographs (against white background with 80% face visible), though crisp colour photos are strongly recommended for test-centre match checks.' },
      { question: 'How do I shrink my NTA Category / EWS certificate PDF under 300KB?', answer: 'Use FileZenith Compress PDF to 300KB locally in your browser without uploading scanned certificates to external servers.' }
    ],
    relatedTools: [
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Format JEE or CUET signature under 30KB.' },
      { name: 'Compress PDF to 300KB', slug: '/pdf/compress-to-300kb', desc: 'Compress NTA EWS/OBC certificates under 300KB.' },
      { name: 'NEET Photo Resizer', slug: '/tools/neet-photo-resizer', desc: 'NEET passport & postcard 4×6 tool.' }
    ],
    keywords: [
      'jee cuet photo resizer',
      'nta entrance exam photo resize 10 to 200 kb',
      'jee main cuet photo resizer online',
      'nta photo resizer 2026'
    ]
  },

  'ssc-cgl-photo-signature-resizer': {
    slug: 'ssc-cgl-photo-signature-resizer',
    portalName: 'Staff Selection Commission (SSC CGL & CHSL Portal)',
    defaultTargetKB: 42,
    minKB: 20,
    maxKB: 50,
    fixedWidth: 413,
    fixedHeight: 531,
    allowNameDate: true,
    title: 'SSC CGL Photo & Signature Resizer 2026 (20 to 50KB Free) | FileZenith',
    metaTitle: 'SSC CGL Photo & Signature Resizer (20-50KB with Name & Date) | FileZenith',
    metaDescription: 'Resize photo and signature for SSC CGL, CHSL, MTS & GD online free. 20KB to 50KB photo with candidate name & date of photo (DOP), and 10KB to 20KB signature. 100% compliant.',
    h1: 'SSC CGL Photo & Signature Resizer (2026 Official Format)',
    shortDescription: 'Dedicated resizer for SSC CGL applicants: 20KB–50KB passport photo (3.5×4.5 cm) with Name & DOP stamp, plus 10KB–20KB signature scan.',
    longDescription: 'Applying for SSC CGL requires exact adherence to photo and signature guidelines. Over 15% of SSC applications face rejection due to incorrect file weight (under 20KB or over 50KB), improper aspect ratio, or missing candidate name and date of photo (DOP). Our browser-based studio crops your photo to exact 3.5cm × 4.5cm dimensions, stamps candidate name and capture date, and compresses the JPEG file to 40–45KB with zero server upload risk.',
    targetSize: '20 KB to 50 KB (Photo) / 10 KB to 20 KB (Signature)',
    minimumSize: '20 KB',
    maximumSize: '50 KB',
    width: '413 px (3.5 cm)',
    height: '531 px (4.5 cm)',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload a front-facing passport photograph with white or light gray background.',
      'Check the Candidate Name & Date Stamp box to print your name and DOP.',
      'Keep the size slider between 20KB and 50KB (recommended: 40–45KB).',
      'Click Download to save your compliant photo, then switch to signature mode for your 10–20KB signature scan.'
    ],
    requirements: [
      'Photograph dimensions: 3.5 cm (width) × 4.5 cm (height).',
      'File weight: Strictly between 20 KB and 50 KB.',
      'Both ears, neck, and shoulders must be clearly visible with a neutral expression.',
      'No spectacles, sunglasses, caps, or side-tilted poses.'
    ],
    tips: [
      'Ensure the Date of Photo (DOP) printed is not more than 3 months old.',
      'Sign with a black or dark blue ballpoint pen on plain white paper before cropping.'
    ],
    officialGuidelines: 'Official SSC CGL guidelines mandate 3.5cm × 4.5cm photo (20KB–50KB) and 4.0cm × 2.0cm signature (10KB–20KB) in JPG format.',
    lastVerifiedDate: 'Verified October 2026',
    faq: [
      { question: 'What is the required photo size for SSC CGL 2026?', answer: 'The photo must be in JPEG/JPG format, sized strictly between 20 KB and 50 KB, with dimensions of 3.5 cm width × 4.5 cm height (413 × 531 pixels).' },
      { question: 'Is candidate name and date mandatory on SSC CGL photo?', answer: 'Yes, printing the candidate full name in block letters and the date on which the photograph was taken (DOP) ensures full compliance with SSC regional scrutiny rules.' },
      { question: 'What are the dimensions and size for SSC CGL signature?', answer: 'SSC CGL signature must be between 10 KB and 20 KB with dimensions of 4.0 cm width × 2.0 cm height (around 140 × 60 pixels).' }
    ],
    relatedTools: [
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'SSC signature converter.' },
      { name: 'UPSC OTR Photo Resizer', slug: '/tools/upsc-photo-resizer', desc: 'UPSC 350x350 resizer.' },
      { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', desc: 'Print Aadhaar card for exam center.' }
    ],
    keywords: [
      'ssc cgl photo resizer',
      'ssc cgl photo and signature size',
      'ssc cgl photo resizer 20 to 50 kb',
      'ssc photo resizer with name and date 2026',
      'ssc cgl signature resizer 10 to 20 kb',
      'sarkari result ssc cgl photo resizer'
    ]
  },

  'upsc-otr-photo-resizer': {
    slug: 'upsc-otr-photo-resizer',
    portalName: 'UPSC One Time Registration (OTR) Portal',
    defaultTargetKB: 160,
    minKB: 20,
    maxKB: 300,
    fixedWidth: 350,
    fixedHeight: 350,
    aspectRatio: 1,
    allowNameDate: true,
    title: 'UPSC OTR Photo Resizer 2026 (350x350 px, 20-300KB) Free | FileZenith',
    metaTitle: 'UPSC OTR Photo Resizer (350x350 px with Name & Date) | FileZenith',
    metaDescription: 'Resize photo and signature for UPSC OTR, Civil Services (IAS), NDA, and CDS. 350x350 pixels (1:1 square), 20KB to 300KB with candidate name and date stamp free online.',
    h1: 'UPSC OTR Photo Resizer (350×350 Square Format)',
    shortDescription: 'Format square photograph (350×350 px to 1000×1000 px, 20KB–300KB) with candidate name and DOP stamp for UPSC One Time Registration (OTR).',
    longDescription: 'The Union Public Service Commission (UPSC) OTR portal requires photographs in a 1:1 square ratio (minimum 350 × 350 pixels, maximum 1000 × 1000 pixels) with candidate name and date of photo printed at the bottom. The photo must not be older than 10 days from application filling date. Our tool formats your photo to exact UPSC OTR guidelines in seconds.',
    targetSize: '20 KB to 300 KB',
    minimumSize: '20 KB',
    maximumSize: '300 KB',
    width: '350 px (Square 1:1)',
    height: '350 px (Square 1:1)',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload a clear passport portrait or selfie against a plain white background.',
      'Check the Candidate Name & Date Stamp option.',
      'Enter your full name in capital letters and photo capture date (within 10 days).',
      'Set target size between 100KB and 250KB and click Download.'
    ],
    requirements: [
      'Aspect ratio must be strictly 1:1 (Square).',
      'Dimensions must be at least 350 × 350 pixels up to 1000 × 1000 pixels.',
      'File weight must be between 20 KB and 300 KB in JPG format.',
      'Photo must clearly show candidate face occupying 3/4th of the space.'
    ],
    tips: [
      'UPSC mandates that photograph should not be older than 10 days from application date.',
      'Do not wear spectacles with thick frames or tinted lenses.'
    ],
    officialGuidelines: 'UPSC OTR requires square photo (350x350 px min, 20-300KB) with candidate name and photo date within 10 days of application.',
    lastVerifiedDate: 'Verified October 2026',
    faq: [
      { question: 'What is the exact UPSC OTR photo size and dimension?', answer: 'The photo must have equal width and height (minimum 350 × 350 pixels, maximum 1000 × 1000 pixels) and a file size between 20 KB and 300 KB.' },
      { question: 'Is candidate name and date mandatory for UPSC OTR?', answer: 'Yes. UPSC instructions state that the candidate name and the date on which the photograph was taken must be clearly inscribed at the bottom of the photograph.' },
      { question: 'How old can the UPSC photograph be?', answer: 'The photograph must not be more than 10 days old from the commencement of the online application process.' }
    ],
    relatedTools: [
      { name: 'UPSC Photo Size Guide', slug: '/blog/upsc-photo-size-requirements', desc: 'UPSC OTR photo rules & dimensions.' },
      { name: 'SSC CGL Photo Resizer', slug: '/tools/ssc-photo-resizer', desc: 'SSC 3.5x4.5cm photo.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Signature tool.' },
      { name: 'Aadhaar Card Print Tool', slug: '/tools/aadhaar-card-print', desc: 'Print Aadhaar card.' }
    ],
    keywords: [
      'upsc otr photo resizer',
      'upsc photo resizer 350x350',
      'upsc otr photo and signature size',
      'upsc photo resizer 20 to 300 kb',
      'upsc photo with name and date online maker',
      'upsc ias photo signature compressor'
    ]
  },

  'ctet-photo-signature-resizer': {
    slug: 'ctet-photo-signature-resizer',
    portalName: 'CBSE Central Teacher Eligibility Test (CTET)',
    defaultTargetKB: 60,
    minKB: 10,
    maxKB: 100,
    fixedWidth: 413,
    fixedHeight: 531,
    title: 'CTET Photo & Signature Resizer (10-100KB) | FileZenith',
    metaTitle: 'CTET Photo & Signature Resizer (10-100KB CBSE) | FileZenith',
    metaDescription: 'Resize CBSE CTET photo (10–100KB, 3.5x4.5cm) and signature (3–30KB, 3.5x1.5cm) locally in your browser to match portal format specs.',
    h1: 'CTET Photo & Signature Resizer (CBSE Official Format)',
    shortDescription: 'Crop and compress photograph (10KB–100KB, 3.5×4.5 cm) and signature (3KB–30KB) for CBSE CTET teacher eligibility forms.',
    longDescription: 'CBSE Central Teacher Eligibility Test (CTET) mandates that candidate photographs be sized strictly between 10KB and 100KB with 3.5 cm × 4.5 cm dimensions, while the signature scan must be between 3KB and 30KB (3.5 cm × 1.5 cm). Our client-side engine formats both in 2 seconds with zero compression blur.',
    targetSize: '10 KB to 100 KB (Photo) / 3 KB to 30 KB (Signature)',
    minimumSize: '10 KB',
    maximumSize: '100 KB',
    width: '413 px (3.5 cm)',
    height: '531 px (4.5 cm)',
    allowedFormats: ['JPG', 'JPEG'],
    instructions: [
      'Upload your portrait photograph or scanned signature.',
      'Adjust crop area to center your face (70% coverage).',
      'Set target size slider between 10KB and 100KB (recommended: 50–70KB).',
      'Download your CTET-ready JPG file.'
    ],
    requirements: [
      'Photo dimensions: 3.5 cm (width) × 4.5 cm (height).',
      'Photo file size: 10 KB to 100 KB in JPG/JPEG.',
      'Signature dimensions: 3.5 cm (width) × 1.5 cm (height).',
      'Signature file size: 3 KB to 30 KB in JPG/JPEG.'
    ],
    tips: [
      'Use a white background with good contrast.',
      'Sign with black pen for crisp scanning without gray background.'
    ],
    officialGuidelines: 'CBSE CTET guidelines: 10-100KB JPG photo (3.5x4.5cm) and 3-30KB signature (3.5x1.5cm).',
    lastVerifiedDate: 'Verified October 2026',
    officialPortals: [
      { name: 'CBSE CTET Official Portal', url: 'https://ctet.nic.in' },
    ],
    faq: [
      { question: 'What is the required photo size for CTET 2026?', answer: 'The photo must be between 10 KB and 100 KB in JPG/JPEG format with dimensions of 3.5 cm × 4.5 cm.' },
      { question: 'What is the signature size for CTET?', answer: 'CTET signature scan must be between 3 KB and 30 KB with dimensions of 3.5 cm × 1.5 cm.' }
    ],
    relatedTools: [
      { name: 'SSC CGL Photo Resizer', slug: '/tools/ssc-photo-resizer', desc: 'SSC photo tool.' },
      { name: 'Signature Resizer (10-20KB)', slug: '/tools/signature-resizer-10-to-20kb', desc: 'Signature tool.' }
    ],
    keywords: [
      'ctet photo resizer',
      'ctet signature resizer 3 to 30 kb',
      'ctet photo and signature size in kb',
      'cbse ctet photo resizer 10 to 100 kb',
      'ctet photo resizer online free'
    ]
  }
};


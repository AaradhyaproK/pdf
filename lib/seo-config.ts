import { faqSchema, type FaqItem } from './faq';
import type { Metadata } from 'next';
import { TOOL_DEEP_DIVES } from './tool-deep-dives';
import { metadataTitle, normalizeTitle, stripBrandSuffix } from './seo-title';
import { NOINDEX_SLUGS } from './noindex-slugs';

export interface ToolSEO {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  category: 'pdf' | 'image' | 'utility';
  howToSteps: { title: string; text: string }[];
  faqs: FaqItem[];
}

export const SEO_REGISTRY: Record<string, ToolSEO> = {
  '/pdf/compress': {
    slug: '/pdf/compress',
    title: 'Compress PDF Online Without Uploading',
    metaTitle: 'Compress PDF to Target KB Size Online',
    description:
      'Reduce PDF file size in your browser for exact upload targets, including 50 KB, 100 KB, and 500 KB, without uploading files.',
    keywords: [
      'compress pdf online',
      'reduce pdf size',
      'compress pdf under 500kb',
      'compress pdf 300kb',
      'shrink pdf in browser',
    ],
    category: 'pdf',
    howToSteps: [
      { title: 'Select PDF file', text: 'Drop or pick any local PDF document up to your browser memory limit.' },
      { title: 'Pick compression target', text: 'Start with Recommended, or choose a size target and enter a value in KB or MB.' },
      { title: 'Preview & download', text: 'Review the output size and open the saved copy to check small text.' },
    ],
    faqs: [
      {
        question: "How do I compress a PDF to a specific size in KB or MB?",
        answer: "Choose the target size option, enter the limit and select KB or MB. For a 500 KB limit, try 480 KB first. Check the downloaded size and read the smallest text before submitting it.",
      },
      {
        question: "How can I compress a PDF to 50 KB?",
        answer: "Choose Target File Size, then select the 50 KB quick target. For a strict under-50-KB limit, aim slightly lower and verify the downloaded file is below 50,000 bytes. A multi-page scan may not reach that size while staying readable.",
      },
      {
        question: "Which PDF compression setting should I use for email?",
        answer: "Start with Recommended and open a page with fine print. Use lighter compression if numbers look soft. For an attachment limit shared by several files, leave room for the other attachments.",
      },
      {
        question: "Will compressed PDF text still be searchable?",
        answer: "This compressor renders pages as images. A smaller copy can lose text selection, search and interactive fields. Keep the original if you need to edit it or copy text later.",
      },
      {
        question: "Why is my PDF still too large after compression?",
        answer: "A long scan can have too many image-heavy pages for the limit. Remove unwanted pages first. If all pages are required, split the document only when the recipient accepts multiple files.",
        related: { href: "/pdf/organize", label: "Remove unnecessary pages" },
      },
      {
        question: "How do I shrink a PDF for a form that allows only 200 KB?",
        answer: "Use the 200 KB preset, then check the size of the saved copy. If the form still rejects it, try a slightly lower target and check that the portal also accepts PDF files.",
        related: { href: "/pdf/compress-to-200kb", label: "Try the 200 KB preset" },
      },
    ],
  },

  '/pdf/compress-to-100kb': {
    slug: '/pdf/compress-to-100kb',
    title: 'Compress PDF to 100KB or Less',
    metaTitle: 'Compress PDF to 100KB Online Free',
    description:
      'Shrink 1-to-2 page PDF certificates, forms, and receipts under 100KB directly in your browser without sending files to cloud servers.',
    keywords: ['compress pdf to 100kb', 'pdf reducer under 100kb', '100kb pdf compressor'],
    category: 'pdf',
    howToSteps: [
      { title: 'Load your PDF', text: 'Select your scanned form, receipt, or single-page certificate PDF.' },
      { title: 'Aim for 100 KB', text: 'Start at 100 KB. Try a slightly smaller target if the form enforces a strict maximum.' },
      { title: 'Inspect & save', text: 'Zoom in on signatures and numbers before saving the final PDF.' },
    ],
    faqs: [
      {
        question: "How can I compress a scanned certificate to under 100 KB?",
        answer: "Use a tight scan with all four edges visible. Start at 100 KB, then try 95 KB if the upload form rejects it. Zoom in on the certificate number, stamp and date before sending.",
      },
      {
        question: "Why does my form reject a PDF that shows 100 KB?",
        answer: "A file manager can round the displayed size, and sites can count KB differently. Look at the exact byte count in file properties and try a copy below 100,000 bytes.",
      },
      {
        question: "Can a ten-page PDF stay readable at 100 KB?",
        answer: "That leaves roughly 10 KB per page before PDF overhead. Detailed scans can become difficult to read. If the form asks for one certificate, extract just that page from the larger file first.",
        related: { href: "/pdf/split", label: "Extract the required page" },
      },
      {
        question: "How do I keep a QR code clear in a small PDF?",
        answer: "Start with the original digital certificate if available. Avoid compressing an already compressed copy. Test the code on the final file and use a larger permitted limit if it fails.",
      },
      {
        question: "Can I use this preset for a photo or a signature field?",
        answer: "Check the required file type. If the field expects JPG, a PDF of the correct size can still be rejected. Compress the original photo as an image instead.",
        related: { href: "/image/compress", label: "Compress a photo to a KB target" },
      },
    ],
  },

  '/pdf/compress-to-200kb': {
    slug: '/pdf/compress-to-200kb',
    title: 'Compress PDF to 200KB Online',
    metaTitle: 'Compress PDF to 200KB Online Free',
    description:
      'Compress PDFs under 200KB locally in Chrome or mobile browsers for college applications, web forms, resumes, and tax attachments.',
    keywords: ['compress pdf to 200kb', 'reduce pdf below 200kb', '200kb pdf converter'],
    category: 'pdf',
    howToSteps: [
      { title: 'Choose PDF document', text: 'Open your 1-4 page certificate or application PDF in the drop zone.' },
      { title: 'Run 200KB target pass', text: 'Choose KB and set a target of 200. Inspect the size reported after compression.' },
      { title: 'Download final file', text: 'Verify the exact kilobyte count stays below 200KB before upload.' },
    ],
    faqs: [
      {
        question: "How do I reduce a two-page PDF to less than 200 KB?",
        answer: "Set the target to 200 KB and check both pages after compression. If the first page is mostly text and the second contains a photo, inspect the second page closely. Try 190 KB for a little extra room.",
      },
      {
        question: "Should I merge my documents before compressing them to 200 KB?",
        answer: "If the limit applies to one combined upload, merge the originals in the required order and compress that file once. Two separate 200 KB files will usually exceed a combined 200 KB limit.",
        related: { href: "/pdf/merge", label: "Merge the original PDFs" },
      },
      {
        question: "Why is a PDF rejected even when it is below 200 KB?",
        answer: "Check the allowed file type, page count, minimum size and whether the form accepts password-protected files. Open the downloaded copy to make sure it loads completely.",
      },
      {
        question: "Can I choose 150 KB or 180 KB instead of 200 KB?",
        answer: "Yes. Keep KB selected and replace 200 with the required number. The setting is a target. Check the size on disk before uploading.",
      },
      {
        question: "Should I use the 100 KB preset for a 200 KB limit?",
        answer: "Use the larger allowance when small text matters. A second round of compression can blur a scan. If another form needs 100 KB, make that version separately from the original.",
        related: { href: "/pdf/compress-to-100kb", label: "Make a separate 100 KB copy" },
      },
    ],
  },

  '/pdf/page-size-checker': {
    slug: '/pdf/page-size-checker',
    title: 'PDF Page Size Checker',
    metaTitle: 'PDF Page Size Checker in mm, Inches & Points',
    description: 'Check the dimensions of every PDF page in mm, inches or points. Find mixed A4, A3, Letter and Legal sheets and export a CSV without uploading your file.',
    keywords: ['PDF page size checker', 'PDF dimensions in mm', 'is my PDF A4 or Letter', 'list mixed PDF page sizes'],
    category: 'pdf',
    howToSteps: [
      { title: 'Choose a PDF', text: 'Open a local file or try the sample to see four paper sizes in one document.' },
      { title: 'Check the page list', text: 'Read the page ranges for each paper size. Switch between millimetres, inches and points in the dimensions table.' },
      { title: 'Save the report', text: 'Download the CSV for all pages, including rotation, crop status and the position of each sheet within its paper group.' },
    ],
    faqs: [
      {
        question: "How can I tell whether a PDF is A4 or US Letter?",
        answer: "Choose the PDF and look at the paper column. A4 is 210 × 297 mm. US Letter is 8.5 × 11 inches, about 216 × 279 mm. Landscape pages have the same dimensions in reverse.",
      },
      {
        question: "How do I find one oversized page in a long PDF?",
        answer: "Scan the size groups for a paper type that appears only once, then check its page number. Download the CSV and sort by width or height to find unusual custom sizes.",
      },
      {
        question: "Why does a PDF report different dimensions from my scanner settings?",
        answer: "The checker measures the visible page box after clipping and rotation. A scan may sit inside a larger page, or a crop may hide part of the original sheet. White borders inside the visible page still count.",
      },
      {
        question: "Can I check a drawing in inches instead of millimetres?",
        answer: "Yes. Change the measurement unit to inches to compare it with your paper stock. The measurement is the size of the PDF sheet. For drawing scale, also check a known dimension on a test print.",
      },
      {
        question: "How can I print just the A3 pages after checking the sizes?",
        answer: "Use the paper-size split option and download the A3 group. Keep the order report if you need to put the large sheets back into the printed set.",
        related: { href: "/pdf/split-by-paper-size", label: "Separate the A3 sheets" },
      },
    ],
  },

  '/pdf/split-by-paper-size': {
    slug: '/pdf/split-by-paper-size',
    title: 'Split PDF by Paper Size',
    metaTitle: 'Split PDF by Paper Size – A3, A4, Letter & Legal',
    description: 'Separate Letter and Legal sheets or extract A3 drawings from an A4 PDF. Download one PDF per paper size plus a CSV with the original print order.',
    keywords: ['split PDF by paper size', 'separate Letter and Legal pages', 'extract A3 pages from PDF', 'split PDF by orientation'],
    category: 'pdf',
    howToSteps: [
      { title: 'Open a mixed PDF', text: 'Check the number of pages in each paper group and the original page ranges.' },
      { title: 'Choose the grouping', text: 'Keep portrait and landscape together for one print run per paper stock, or separate them for different printer settings.' },
      { title: 'Save the print runs', text: 'Download one group as a PDF, or get all groups and the print-order CSV together in a ZIP file.' },
    ],
    faqs: [
      {
        question: "How do I extract every A3 drawing from a mixed PDF?",
        answer: "Group by paper size and download the A3 file. The group includes matching pages even when they are scattered through the document, so you can send those sheets to a large-format printer.",
      },
      {
        question: "Can I separate portrait and landscape pages of the same size?",
        answer: "Choose the option that groups by size and orientation. A landscape A4 table then goes into a different file from the portrait A4 pages.",
      },
      {
        question: "How do I put pages back in order after printing separate PDFs?",
        answer: "Download the ZIP and open print-order.csv. Follow the original page numbers in order, taking the indicated sheet from each group. Print single-sided if you plan to interleave loose sheets.",
        related: { href: "/blog/print-mixed-page-sizes-pdf", label: "See a worked printing example" },
      },
      {
        question: "Why is a scanned page in a custom group instead of Letter?",
        answer: "A scanner can create a page slightly wider or taller than a standard sheet. Check the measured dimensions before choosing paper. If you need exact Letter dimensions, resize a copy.",
        related: { href: "/pdf/page-size-checker", label: "Inspect the page measurements" },
      },
      {
        question: "Will splitting by size shrink my Legal pages to fit Letter?",
        answer: "No. Splitting keeps the pages at their existing sizes. To make a reading copy for a Letter-only printer, resize the pages and review the scale before printing.",
        related: { href: "/pdf/resize-pages", label: "Fit pages to Letter paper" },
      },
    ],
  },

  '/pdf/resize-pages': {
    slug: '/pdf/resize-pages',
    title: 'Resize PDF Pages to A4, Letter or Legal',
    metaTitle: 'Resize PDF Pages to A4 or Letter Without Cropping',
    description: 'Make mixed PDF pages the same size for printing. Fit text and scans to A4, A3, A5, Letter, Legal or Tabloid with margins and a page-by-page scale preview.',
    keywords: ['resize PDF pages to A4', 'make PDF pages same size', 'Letter to A4 PDF without cropping', 'resize Legal to Letter PDF'],
    category: 'pdf',
    howToSteps: [
      { title: 'Select the destination paper', text: 'Choose the sheet in your printer. Match each page orientation or force all pages to portrait or landscape.' },
      { title: 'Review the scale', text: 'Set the minimum margin. Check the percentage for each page and enable enlargement only if smaller pages should fill the sheet.' },
      { title: 'Save a print copy', text: 'Download the resized PDF and review it before printing. Keep the original for forms, annotations and digital signatures.' },
    ],
    faqs: [
      {
        question: "How do I make all pages the same size after merging PDFs?",
        answer: "Choose the target paper, then select All portrait for identical width and height on every page. Match each page keeps wide tables in landscape on the same paper stock.",
      },
      {
        question: "Will converting a Legal PDF to Letter cut off the bottom?",
        answer: "The full visible page is scaled to fit. A portrait Legal page on portrait Letter paper at zero margin uses about 78.6% scale. Expect extra space at the sides and smaller text.",
      },
      {
        question: "How do I resize a PDF to A4 without stretching it?",
        answer: "Choose A4 and review the scale preview. The proportions stay the same. If the original is wider than A4, white space above and below the content is normal.",
      },
      {
        question: "Why is a small page still small on the new sheet?",
        answer: "By default, a page that already fits can keep its original size. Enable enlargement if you want it to fill more of the available area. Enlarging a low-resolution scan can reveal blur.",
      },
      {
        question: "What happens to comments, links and form fields when resizing?",
        answer: "The copy contains the base page content. Interactive fields, links and annotations can be lost. Save a flattened copy of important filled forms first and retain the signed original.",
      },
      {
        question: "Does resizing PDF pages reduce the file size in KB?",
        answer: "Changing the paper dimensions can leave the file just as large or make it larger. If an upload portal sets a KB limit, check the resized file and compress a separate copy if needed.",
        related: { href: "/pdf/compress", label: "Reduce the PDF file size" },
      },
    ],
  },

  '/pdf/merge': {
    slug: '/pdf/merge',
    title: 'Merge Multiple PDF Files in Order',
    metaTitle: 'Merge PDF Files Online – Combine PDFs in Order',
    description:
      'Combine PDFs and photos into one document. Rearrange files before merging and download the finished PDF in your browser without uploading it.',
    keywords: ['merge pdf online', 'combine pdf files', 'join pdf pages local'],
    category: 'pdf',
    howToSteps: [
      { title: 'Add PDF files', text: 'Pick multiple PDFs from your computer or phone storage in any order.' },
      { title: 'Sort file order', text: 'Use the up and down controls to put the files in reading order.' },
      { title: 'Merge & download', text: 'Save the combined PDF, then check the page order and total.' },
    ],
    faqs: [
      {
        question: "How do I merge PDF files in the order I want?",
        answer: "Add your files and use the order controls beside each filename. Put the cover sheet first, then merge. Check the last page of each document and the first page of the next one in the result.",
      },
      {
        question: "Can I combine photos and PDF documents in one file?",
        answer: "Yes. Add the photos and PDFs in reading order. If you want each photo to have the same margins and paper size, turn the photos into one PDF first.",
        related: { href: "/image/pics-to-pdf", label: "Prepare photos as PDF pages" },
      },
      {
        question: "Why are some pages bigger than others in my merged PDF?",
        answer: "Merging keeps the source PDF page sizes. A phone scan and a Letter document may have very different dimensions. Resize a separate print copy if all pages must fit A4.",
        related: { href: "/pdf/resize-pages", label: "Make the merged pages uniform" },
      },
      {
        question: "Can I insert a page in the middle of another PDF?",
        answer: "Merge both files, then move the added page to the right position in the page organizer. Check the page before and after it before saving.",
        related: { href: "/pdf/organize", label: "Move individual pages" },
      },
      {
        question: "How many PDFs can I combine at once?",
        answer: "The practical limit depends on the number of pages, images and available browser memory. If your tab reloads, merge smaller batches, keep their order clear in the filenames and combine the batches.",
      },
    ],
  },

  '/pdf/combine-marksheets': {
    slug: '/pdf/combine-marksheets',
    title: 'Merge Academic Transcripts into One A4 PDF',
    metaTitle: 'Combine Marksheets & Transcripts in One PDF',
    description:
      'Combine transcripts and scans into an A4 PDF. Aim for a 300 KB, 500 KB or 1 MB limit and see whether the result fits.',
    keywords: ['combine transcripts into one pdf', 'merge semester marksheets pdf', 'university pdf merger'],
    category: 'pdf',
    howToSteps: [
      { title: 'Upload transcript files', text: 'Add semester PDFs or smartphone photos together.' },
      { title: 'Order chronologically', text: 'Place diplomas and semester sheets in application sequence.' },
      { title: 'Normalize & export', text: 'Fit pages to A4 portrait, pick your upload limit and verify the final size.' },
    ],
    faqs: [
      {
        question: "How do I combine semester marksheets into one PDF in order?",
        answer: "Add your PDFs or photos and arrange the items in the order requested by the application. For chronological order, start with semester one and check the final page count against your list.",
      },
      {
        question: "Why do phone photos and scanned marksheets have different sizes?",
        answer: "Phone photos record pixel dimensions, while PDF pages specify a physical sheet size. This tool fits the pages onto A4 sheets. Trim large areas of desk or wall from photos first.",
        related: { href: "/image/crop", label: "Crop extra space from a scan" },
      },
      {
        question: "How do I merge marksheets under 500 KB without losing small grades?",
        answer: "Choose the 500 KB target and inspect the smallest grade columns and registration numbers. Clean, straight scans need fewer pixels to show the same text. If the result is over the limit or any grade is unreadable, try cleaner cropped scans. Not all documents can fit at a readable quality.",
      },
      {
        question: "Can I include both sides of a marksheet?",
        answer: "Yes. Add the front and back as separate images in sequence, or use a two-page PDF. Check whether the application asks for the reverse side, especially when it contains a grading key.",
      },
      {
        question: "Will the combined file preserve a digital signature on my transcript?",
        answer: "This tool creates new page images for the combined copy. Keep the original digitally signed PDF for verification and submit it separately if the recipient requires the signed file.",
      },
    ],
  },

  '/pdf/split': {
    slug: '/pdf/split',
    title: 'Split PDF Pages or Extract Ranges',
    metaTitle: 'Split PDF & Extract Specific Pages',
    description:
      'Extract selected pages or page ranges from a PDF. Preview thumbnails, pick odd or even pages and download a new PDF in your browser.',
    keywords: ['split pdf online', 'extract pdf pages', 'separate pdf pages free'],
    category: 'pdf',
    howToSteps: [
      { title: 'Open PDF file', text: 'Load any multi-page PDF to inspect total page count.' },
      { title: 'Select pages', text: 'Enter a range such as 1-3,5,8-10 or choose thumbnails in the page grid.' },
      { title: 'Download result', text: 'Download one PDF containing the selected pages. Repeat for another file.' },
    ],
    faqs: [
      {
        question: "How do I extract pages 1, 4 and 7 to 9 from a PDF?",
        answer: "Enter 1,4,7-9 in the range field or select those thumbnails. Check that five pages are selected, then download the extracted PDF.",
      },
      {
        question: "Can I save just one page of a PDF on my phone?",
        answer: "Choose the document, tap the page thumbnail you need and save the extracted PDF. Open the downloaded file and check that it has just one page.",
      },
      {
        question: "Why is the extracted page different from the number printed on the page?",
        answer: "The selector counts from the first sheet in the PDF. A cover and two contents pages can put printed page 1 at PDF position 4. Use the thumbnail to confirm the page.",
      },
      {
        question: "How do I split a PDF into two separate files?",
        answer: "For a 12-page document, extract 1-6 and save it with a clear name. Return to the original, select 7-12 and save a second file. Each extraction produces one PDF.",
      },
      {
        question: "Can I split a PDF by paper size instead of page numbers?",
        answer: "Yes. Use size-based splitting when A3 drawings or Legal sheets appear throughout a report. It finds matching sheet sizes without a manual list of page ranges.",
        related: { href: "/pdf/split-by-paper-size", label: "Group pages by paper size" },
      },
    ],
  },

  '/pdf/remove-blank-pages': {
    slug: '/pdf/remove-blank-pages',
    title: 'Remove Blank Pages from a PDF',
    metaTitle: 'Remove Blank Pages from Scanned PDF (No Upload)',
    description: 'Find likely blank pages in a scanned PDF. Review and remove empty backs, or split a batch scan at blank separator sheets. Free and private in your browser.',
    keywords: ['remove blank pages from pdf', 'delete blank pages from scanned pdf', 'split pdf by blank pages', 'blank separator sheets'],
    category: 'pdf',
    howToSteps: [
      { title: 'Add a scanned PDF', text: 'Choose one PDF from your device. The tool checks each page locally and shows a preview.' },
      { title: 'Review and mark pages', text: 'Inspect likely blanks and use the checkboxes to mark only the empty backs or separator sheets you want omitted.' },
      { title: 'Save your result', text: 'Create a single cleaned PDF, or split at the marked sheets and download the resulting PDFs as a ZIP.' },
    ],
    faqs: [
      {
        question: 'Can I remove empty back pages from a double-sided scan?',
        answer: 'Yes. Add the scan, review the suggested blank pages, and mark only the backs you want removed. Create a cleaned PDF to keep the remaining pages together and in order.',
      },
      {
        question: 'How do I split one scanned PDF by blank separator sheets?',
        answer: 'Select Split at blank sheets and mark the divider pages. Each run of pages between marked dividers becomes a separate PDF. Leading, trailing, or adjacent dividers do not create empty files.',
      },
      {
        question: 'What if my scanner adds shadows or shows faint writing?',
        answer: 'The detector is conservative: some blank sheets with shadows will not be suggested. Faint writing can also be missed. Inspect the previews and change the selection before creating the output.',
      },
      {
        question: 'Are the kept PDF pages converted to pictures?',
        answer: 'No. Previews are rendered for review, but the export copies the selected original pages. Visible detail and existing selectable text are preserved; bookmarks, forms, and signatures may not be.',
      },
      {
        question: 'Can I delete a nonblank cover without splitting the file?',
        answer: 'Yes. In Remove blank pages mode, mark the cover manually. For moving or rotating pages afterward, use the page organizer.',
        related: { href: '/pdf/organize', label: 'Organize and rotate PDF pages' },
      },
    ],
  },

  '/tools/exam-photo-resizer': {
    slug: '/tools/exam-photo-resizer',
    title: 'Exam Photo and Signature Resizer',
    metaTitle: 'Exam Photo and Signature Resizer in Pixels and KB',
    description: 'Resize a photo or signature for an application form. Enter exact pixels and a maximum KB limit, preview the crop and save a JPG on your device.',
    category: 'image',
    keywords: ['exam photo resizer', 'resize signature in pixels and KB', 'application photo JPG'],
    howToSteps: [
      { title: 'Read the form', text: 'Check whether the portal accepts an existing JPG. Copy the width, height and maximum file size for the field you are filling.' },
      { title: 'Check the edges', text: 'Fit keeps the whole image and adds white margins. Crop fills the frame. Move the crop until the parts you need are visible.' },
      { title: 'Save and verify', text: 'Choose Create JPG. Check the displayed byte count against both limits, then download and inspect the saved image before submitting.' },
    ],
    faqs: [
      {
        question: 'How do I keep the edges of my signature from being cut off?',
        answer: 'Choose Fit with white margins. For example, a 600 × 200 scan placed on a 140 × 60 canvas keeps the whole signature and leaves space above and below. Crop to fill can cut off the first or last stroke.',
      },
      {
        question: 'My form asks for a signature between 10 and 20 KB. What if the file is smaller?',
        answer: 'Set 20 as the maximum and check that the result is at least 10,000 bytes. If it falls below that, start with a clearer scan. The tool does not pad the file to reach a minimum.',
        related: { href: '/image/photo-size-checker', label: 'Check the saved JPG against a size range' },
      },
      {
        question: 'Can I upload a prepared photo instead of using the camera?',
        answer: 'Only use a saved image when the form permits it. Some recruitment portals require a live capture even when an uploaded signature is allowed.',
      },
      {
        question: 'Should my photo and signature be in the same JPG?',
        answer: 'For two upload fields, save two separate files. Use a combined image only if the instructions ask for both in a single file.',
        related: { href: '/tools/photo-signature-joiner', label: 'Join a photo and signature' },
      },
    ],
  },
  '/tools/photo-signature-joiner': {
    slug: '/tools/photo-signature-joiner',
    title: 'Photo and Signature Joiner',
    metaTitle: 'Combine a Photo and Signature into One JPG',
    description: 'Join a photo and signature in one JPG for forms with a single upload field. Put the photo on top, set an optional size limit and download privately.',
    keywords: ['photo and signature joiner', 'combine photo and signature in one jpg', 'merge photo and signature online'],
    category: 'image',
    howToSteps: [
      { title: 'Choose the photo and signature', text: 'Add the photo to the first box and a separate signature scan to the second box.' },
      { title: 'Set a limit if the form has one', text: 'Choose a file-size ceiling only if needed. The tool keeps both images visible without stretching them.' },
      { title: 'Create and save one JPG', text: 'Create a file with the photo above the signature. Save it, open it to check readability, and confirm the actual file size.' },
    ],
    faqs: [
      {
        question: 'Can I merge a photo and signature for one upload field?',
        answer: 'Yes. Add the two files separately and create one JPG. The photo appears on top and the signature underneath. Keep separate files if your application provides two upload fields.',
      },
      {
        question: 'How can I tell whether the combined JPG fits a 50 KB limit?',
        answer: 'Select 50 KB maximum before creating the file and review the size shown after export. The tool uses 50,000 bytes for that target and labels a best-effort result that goes over it.',
        related: { href: '/image/photo-size-checker', label: 'Verify the final JPG in bytes and pixels' },
      },
      {
        question: 'Will the joiner crop out part of my signature?',
        answer: 'It fits the entire image in its section. For an image with a lot of blank space, trim the background before combining, but leave all the ink within the crop.',
        related: { href: '/image/crop', label: 'Crop unwanted background' },
      },
      {
        question: 'Do my photo and signature leave the browser?',
        answer: 'The images are decoded and combined on your device. FileZenith does not upload the images as part of creating the JPG.',
      },
    ],
  },

  '/image/photo-size-checker': {
    slug: '/image/photo-size-checker',
    title: 'Photo Size Checker: KB, Pixels & Format',
    metaTitle: 'Check Photo Size in KB and Pixels Online',
    description: 'Check the exact KB, width, height and real format of a photo or signature. Compare with custom application form limits privately, before you upload.',
    keywords: ['check photo size in kb', 'check image size and dimensions', 'photo and signature size checker', 'check jpg pixels and file size'],
    category: 'image',
    howToSteps: [
      { title: 'Choose the file you will upload', text: 'Add the saved photo or signature rather than a screenshot of its preview.' },
      { title: 'Read the actual measurements', text: 'See the exact byte count, size in decimal KB, width and height in pixels, and true file format.' },
      { title: 'Compare with the form', text: 'Enter the required pixel count, KB range or JPEG restriction to see which technical checks match.' },
    ],
    faqs: [
      {
        question: 'How do I check whether my photo is between 20 and 50 KB?',
        answer: 'Choose your photo and select Enter my form’s requirements. Enter 20 as the minimum and 50 as the maximum. The tool compares the original file’s exact bytes, using 1 KB = 1,000 bytes, not its rounded display size.',
      },
      {
        question: 'Is a PNG renamed to .jpg accepted as a JPEG?',
        answer: 'Renaming the extension does not change the image format. The checker reads the image’s contents. If the form requires JPEG, export an actual JPEG and check the new file.',
        related: { href: '/image/png-to-jpg', label: 'Convert PNG to JPG' },
      },
      {
        question: 'Why does my form ask for both pixels and KB?',
        answer: 'Pixels describe the width and height of the image. KB describes the saved file’s size. A 140 × 60 signature can still fall outside a 10–20 KB range, so check both on the final file.',
      },
      {
        question: 'Does this check the current requirements for every IBPS exam?',
        answer: 'No. The reference examples come from the dated 2025 IBPS CSA XV notice. Use your specific recruitment notice for the current rules, and enter its exact limits if they differ. Matching technical checks does not guarantee acceptance.',
      },
      {
        question: 'What should I change first if a photo fails both checks?',
        answer: 'Crop to the right shape and set the required width and height first. Only then adjust the export quality if the file misses the KB range. Recheck the file you intend to upload.',
        related: { href: '/blog/how-to-resize-photo-for-online-application', label: 'Troubleshoot rejected form images' },
      },
    ],
  },

  '/pdf/organize': {
    slug: '/pdf/organize',
    title: 'Reorder, Rotate & Delete PDF Pages',
    metaTitle: 'Organize, Reorder & Rotate PDF Pages',
    description:
      'Rearrange PDF pages visually, rotate sideways scanner sheets, and remove blank or duplicate pages directly inside your browser.',
    keywords: ['organize pdf pages', 'rotate pdf pages', 'delete pages from pdf', 'reorder pdf'],
    category: 'pdf',
    howToSteps: [
      { title: 'Load pages grid', text: 'Render thumbnails of all pages locally in your browser.' },
      { title: 'Move, rotate or delete', text: 'Reorder cards, fix upside-down scans in 90-degree steps, or drop extra sheets.' },
      { title: 'Export clean PDF', text: 'Rebuild the PDF catalog in your updated order and save immediately.' },
    ],
    faqs: [
      {
        question: "How do I reorder individual pages in a PDF?",
        answer: "Use the move controls on the page thumbnails until they appear in reading order. Export the reorganized PDF and check the first and last pages.",
        related: { href: "/pdf/remove-blank-pages", label: "Find blank pages in a scan first" },
      },
      {
        question: "Can I rotate only the sideways pages in a scanned PDF?",
        answer: "Yes. Use the rotate control on each sideways thumbnail. Two quarter turns correct an upside-down page. Save the new PDF so the rotation travels with the file.",
      },
      {
        question: "How do I delete blank pages from a PDF scan?",
        answer: "Review the thumbnails and remove each blank sheet before exporting. Check for faint stamps or notes on the reverse of a scan before deleting it.",
      },
      {
        question: "Can I add a missing page from another PDF?",
        answer: "Merge the two documents first. Open the combined file here and move the extra page to the correct position. Keep a copy of the source documents.",
        related: { href: "/pdf/merge", label: "Combine the documents first" },
      },
      {
        question: "How can I save a few pages without deleting everything else?",
        answer: "Use Split PDF and select the pages you want to keep. For example, entering 3-5 saves those three pages together in a new document.",
        related: { href: "/pdf/split", label: "Extract selected pages" },
      },
    ],
  },

  '/pdf/edit': {
    slug: '/pdf/edit',
    title: 'Edit PDF Text, Sign & Whiteout Online',
    metaTitle: 'Edit PDF, Sign & Whiteout in Browser',
    description:
      'Type text on PDF forms, draw handwritten signatures, highlight lines, or add whiteout boxes in your browser without server uploads.',
    keywords: ['edit pdf online', 'sign pdf browser', 'whiteout pdf free', 'annotate pdf'],
    category: 'pdf',
    howToSteps: [
      { title: 'Open PDF canvas', text: 'Load any editable or scanned form into the browser page editor.' },
      { title: 'Add annotations', text: 'Place text fields, insert your signature image or drawing, or mask mistakes with whiteout.' },
      { title: 'Save edited copy', text: 'Bake annotations into the PDF and save the updated document.' },
    ],
    faqs: [
      {
        question: "Can I type on a PDF form that has no fillable fields?",
        answer: "Yes. Place a text annotation over the blank line and adjust its size to fit the space. Check the downloaded copy at normal zoom so letters do not overlap the next line.",
      },
      {
        question: "Can I change the original words in a PDF paragraph?",
        answer: "The editor adds content over the page. To rewrite a paragraph and reflow the lines, edit the source document or convert a text-based PDF to Word.",
        related: { href: "/pdf/pdf-to-word", label: "Convert PDF text to Word" },
      },
      {
        question: "Does PDF whiteout permanently remove sensitive text?",
        answer: "No. Whiteout can leave the original text or image under an opaque shape. For confidential information, use a dedicated redaction tool and verify the exported file before sharing.",
      },
      {
        question: "How do I add a handwritten signature to a PDF?",
        answer: "Use the signature control to place your mark on the correct page. Resize it to fit the signature line and check the exported copy. A visible signature image does not provide a digital certificate.",
        related: { href: "/tools/online-signature-maker", label: "Prepare a signature image" },
      },
      {
        question: "Why does a signature or text box look misplaced after editing?",
        answer: "Check the page orientation and zoom before positioning annotations. Save a test copy and reopen it in a second viewer, especially if the original scan was rotated.",
      },
    ],
  },

  '/pdf/pdf-to-excel': {
    slug: '/pdf/pdf-to-excel',
    title: 'Convert PDF Tables to Excel (XLSX)',
    metaTitle: 'PDF to Excel Converter Online (XLSX)',
    description:
      'Extract text rows and structured columns from bank statements, invoices, and reports into editable XLSX spreadsheets inside your browser.',
    keywords: ['pdf to excel converter', 'convert pdf table to xlsx', 'pdf statement to excel'],
    category: 'pdf',
    howToSteps: [
      { title: 'Upload digital PDF', text: 'Select a PDF containing selectable text tables, invoices, or statements.' },
      { title: 'Detect rows & columns', text: 'Coordinate grouping aligns X/Y text positions into clean spreadsheet cells.' },
      { title: 'Download XLSX', text: 'Open the generated Excel workbook in Microsoft Excel, Numbers, or Google Sheets.' },
    ],
    faqs: [
      {
        question: "How do I convert a PDF table into an Excel spreadsheet?",
        answer: "Choose a PDF with selectable text. Start with the smart table option, export XLSX and compare the first and last rows against the source. Check totals before using the data.",
      },
      {
        question: "Why is my Excel file empty after converting a scanned PDF?",
        answer: "A scan can be a picture of a table with no text to extract. Try selecting a cell in the PDF. If you cannot select it, use OCR to recover text and review the columns manually.",
        related: { href: "/pdf/ocr", label: "Read text from scanned pages" },
      },
      {
        question: "How can I stop two columns from merging into one?",
        answer: "Try the option that preserves text positions. It can help when a description column is close to a number column. Check wrapped rows for missing or shifted values.",
      },
      {
        question: "Can I put each PDF page on a different Excel sheet?",
        answer: "Yes. Choose the per-page sheet layout and export as XLSX. A single sheet is useful for one table that continues onto several pages.",
      },
      {
        question: "How can I preserve leading zeros in account or product numbers?",
        answer: "Turn off number parsing for identifiers. Check that codes such as 00125 stayed intact. If you use CSV, import those columns into your spreadsheet as text.",
      },
    ],
  },

  '/pdf/pdf-to-word': {
    slug: '/pdf/pdf-to-word',
    title: 'Convert PDF to Editable Word (DOCX)',
    metaTitle: 'PDF to Word Converter (DOCX) in Browser',
    description:
      'Turn selectable text PDFs into clean Word DOCX documents in your browser without sending resumes, legal drafts, or contracts to cloud servers.',
    keywords: ['pdf to word converter', 'convert pdf to docx', 'editable docx from pdf'],
    category: 'pdf',
    howToSteps: [
      { title: 'Choose your PDF', text: 'Load a text-based PDF resume, agreement, or article locally.' },
      { title: 'Reconstruct paragraphs', text: 'Extracts text lines and groups blocks into editable DOCX paragraphs.' },
      { title: 'Download Word file', text: 'Save the generated .docx document and refine layout in Word or Pages.' },
    ],
    faqs: [
      {
        question: "How do I convert a PDF to an editable Word document?",
        answer: "Choose the PDF, convert it and download the DOCX file. Open it in Word and try editing a sentence. Check the paragraph order before making extensive changes.",
      },
      {
        question: "Why is there no editable text in my converted Word file?",
        answer: "Try highlighting a sentence in the PDF. If the entire page behaves like an image, run OCR and copy the recognized text into Word. Proofread names, dates and numbers.",
        related: { href: "/pdf/ocr", label: "Extract text from a scan" },
      },
      {
        question: "Will the DOCX look exactly like the original PDF?",
        answer: "PDF pages fix words at specific positions. Word adjusts lines as you edit. Columns, floating images and unusual fonts can shift, so compare a complex page with the original.",
      },
      {
        question: "How do I convert a PDF table without losing the columns?",
        answer: "For a table you want to sort or calculate with, convert it to Excel first. Check the row boundaries, then paste just the verified cells into Word.",
        related: { href: "/pdf/pdf-to-excel", label: "Extract a table to Excel" },
      },
      {
        question: "Can I convert just a few PDF pages to Word?",
        answer: "Extract the pages into a smaller PDF first. This is useful for a single chapter or appendix and reduces the amount of text to check.",
        related: { href: "/pdf/split", label: "Choose the pages to convert" },
      },
    ],
  },

  '/pdf/word-to-pdf': {
    slug: '/pdf/word-to-pdf',
    title: 'Convert Word (DOCX) to PDF Online',
    metaTitle: 'Word to PDF Converter (DOCX to PDF)',
    description:
      'Convert Microsoft Word DOCX documents into fixed-layout PDFs inside your browser for job applications, contracts, and client sharing.',
    keywords: ['word to pdf converter', 'docx to pdf browser', 'convert docx to pdf free'],
    category: 'pdf',
    howToSteps: [
      { title: 'Select DOCX file', text: 'Pick any .docx resume, cover letter, or academic project file.' },
      { title: 'Render pages locally', text: 'HTML structure and headings paginate onto clean A4 sheets.' },
      { title: 'Save final PDF', text: 'Inspect margins and download a portable PDF file.' },
    ],
    faqs: [
      {
        question: "How do I convert a DOCX file to PDF without installing Word?",
        answer: "Choose the DOCX file in your browser and run the conversion. Download the PDF and check the page count, headings and final paragraph before sending it.",
      },
      {
        question: "Can I use an older .doc file in the Word to PDF converter?",
        answer: "The converter accepts DOCX. Open a legacy .doc in a compatible word processor and use Save As to create a DOCX. Renaming the extension leaves the old file format unchanged.",
      },
      {
        question: "Why did a one-page resume become two pages in the PDF?",
        answer: "Font substitution and line spacing can move a final line onto another page. Check long headings and extra blank paragraphs in the DOCX, or use the original editor to export when exact layout matters.",
      },
      {
        question: "Can I turn an Apple Pages document into a PDF on Windows?",
        answer: "If you have a .pages file, convert a copy to DOCX, check the text, then use Word to PDF. Ask the sender for a PDF export if you need the original layout.",
        related: { href: "/utility/pages-to-word", label: "Convert a Pages document to DOCX" },
      },
      {
        question: "How do I make the finished PDF fit US Letter paper?",
        answer: "Resize the PDF to Letter and inspect the scale. Print a test page at actual size so the printer does not shrink it a second time.",
        related: { href: "/pdf/resize-pages", label: "Resize a PDF for printing" },
      },
    ],
  },

  '/pdf/to-image': {
    slug: '/pdf/to-image',
    title: 'Convert PDF Pages to JPG or PNG Images',
    metaTitle: 'PDF to JPG & PNG Image Converter',
    description:
      'Convert PDF pages to JPG or PNG in your browser. Preview the pages, save a single image or download numbered files in a ZIP archive.',
    keywords: ['pdf to jpg converter', 'pdf to png', 'extract pdf pages as images'],
    category: 'pdf',
    howToSteps: [
      { title: 'Load PDF document', text: 'Drop any multi-page or single-page PDF into the viewer.' },
      { title: 'Choose a format', text: 'Choose JPG for a photo or PNG for a chart with fine lines, then convert the pages.' },
      { title: 'Save images or ZIP', text: 'Download individual pages directly or bundle all pages in a single ZIP archive.' },
    ],
    faqs: [
      {
        question: "Should I convert PDF pages to JPG or PNG?",
        answer: "Choose JPG for photo-heavy pages or smaller email attachments. PNG works well for diagrams, screenshots and fine text. Compare a sample at normal zoom before exporting a long report.",
      },
      {
        question: "How can I download one PDF page as an image?",
        answer: "Convert the document, then use the download link for the page you want. For a very long PDF, extract just that page before conversion to save memory.",
        related: { href: "/pdf/split", label: "Extract one PDF page" },
      },
      {
        question: "How do I convert a multi-page PDF into separate image files?",
        answer: "Choose the output format and run the conversion. Download the ZIP, then extract it. Each image has a page number in its filename so you can match it to the PDF.",
      },
      {
        question: "Will a PNG make a blurry PDF scan sharper?",
        answer: "PNG avoids additional JPEG compression during export. It cannot recover detail missing from a low-resolution scan. Use a higher-quality source or rescan the original sheet.",
      },
      {
        question: "Can I copy the text from a PDF page after saving it as a picture?",
        answer: "JPG and PNG capture the appearance of the page. For editable words, copy text from the source PDF or run OCR on the original scan.",
        related: { href: "/pdf/ocr", label: "Read the scanned text" },
      },
    ],
  },

  '/pdf/ocr': {
    slug: '/pdf/ocr',
    title: 'Extract Text from Scanned PDFs (OCR)',
    metaTitle: 'PDF OCR – Extract Text from Scanned PDFs',
    description:
      'Read editable text from scanned PDFs and receipts locally using Tesseract WebAssembly OCR without uploading sensitive documents.',
    keywords: ['pdf ocr online', 'extract text from scanned pdf', 'browser ocr'],
    category: 'pdf',
    howToSteps: [
      { title: 'Pick language & PDF', text: 'Load a scanned PDF and choose the document script.' },
      { title: 'Run OCR recognition', text: 'Downloads the compact Tesseract traineddata file once and recognizes characters per page locally.' },
      { title: 'Copy or save text', text: 'Copy clean extracted text or export to a TXT/DOCX draft.' },
    ],
    faqs: [
      {
        question: "How do I extract text from a scanned PDF?",
        answer: "Choose a PDF, select the language printed on the page and run OCR. Copy the result or download the text file. Compare a few lines with the scan before relying on it.",
      },
      {
        question: "Can I use PDF OCR for Hindi or Marathi documents?",
        answer: "Yes. Choose the language that matches the document. For pages that mix scripts, check the output carefully, especially names, vowel marks and numbers.",
      },
      {
        question: "Why does OCR confuse the number 0 with the letter O?",
        answer: "Small print, shadows and page skew can make similar characters hard to distinguish. Start with a straight, clear scan. Review reference numbers and dates against the original.",
      },
      {
        question: "Can I download a searchable PDF with the original layout?",
        answer: "This tool produces plain text you can copy or save as a TXT file. It does not add a hidden text layer to the PDF or reproduce the original table layout.",
      },
      {
        question: "Why does PDF OCR need an internet connection at first?",
        answer: "The browser may download recognition software and language files. It runs recognition on your device. If setup stalls, check the connection and try a smaller selection of pages.",
        related: { href: "/data-processing", label: "See which tools need network access" },
      },
    ],
  },

  '/pdf/protect': {
    slug: '/pdf/protect',
    title: 'Password Protect & Encrypt a PDF',
    metaTitle: 'Password Protect & Encrypt PDF Locally',
    description:
      'Lock salary slips, financial reports, and legal PDFs with an open password inside your browser before emailing or sharing them.',
    keywords: ['password protect pdf', 'encrypt pdf online', 'lock pdf with password'],
    category: 'pdf',
    howToSteps: [
      { title: 'Select PDF document', text: 'Pick an unprotected PDF document from your computer or phone.' },
      { title: 'Set strong open password', text: 'Type your encryption passphrase cleanly (note: lost passwords cannot be recovered).' },
      { title: 'Encrypt & save', text: 'Apply standard PDF password encryption locally and save the locked file.' },
    ],
    faqs: [
      {
        question: "How do I add an opening password to a PDF?",
        answer: "Select the original PDF, enter the same password twice and save the protected copy. Close it and reopen the downloaded copy in a PDF reader to check that it prompts for the password.",
      },
      {
        question: "Why can I still open a PDF after setting a password?",
        answer: "Check the filename. The original remains available and the tool creates a separate download. Some viewers also remember an open document during a session. Test the new copy in a fresh viewer.",
      },
      {
        question: "Can I stop a recipient from taking screenshots of a PDF?",
        answer: "An opening password controls who can open the document. Someone who can view the pages can still capture or share the contents. Remove unnecessary information before sharing.",
      },
      {
        question: "Should I merge or compress my documents before adding a password?",
        answer: "Finish page editing, merging and compression first. Check the final document, then protect the copy you intend to send. Some PDF tools cannot open an encrypted input.",
        related: { href: "/pdf/merge", label: "Merge files before protection" },
      },
      {
        question: "What happens if I forget the password I used?",
        answer: "FileZenith has no password recovery service. Keep the original in a safe place and retain the password in a password manager so you can reopen the protected copy.",
      },
    ],
  },

  '/pdf/remove-password': {
    slug: '/pdf/remove-password',
    title: 'Unlock Password-Protected PDFs You Own',
    metaTitle: 'Remove a Known PDF Password Online',
    description:
      'Remove open-password prompts from bank statements, invoices, and utility bills you already hold the password for—locally in your browser.',
    keywords: ['remove pdf password', 'unlock pdf statement', 'decrypt pdf locally'],
    category: 'pdf',
    howToSteps: [
      { title: 'Load locked PDF', text: 'Open your password-protected bill, payslip, or credit card statement.' },
      { title: 'Enter known password', text: 'Supply the legitimate open password required to unlock the document.' },
      { title: 'Save unlocked copy', text: 'Strip the prompt and download a standard unencrypted PDF ready for printing or merging.' },
    ],
    faqs: [
      {
        question: "Can I remove a PDF password if I know it?",
        answer: "For a file you are authorized to modify, select the PDF and enter its opening password. Download the new copy and confirm that it opens correctly before using it.",
      },
      {
        question: "Can FileZenith recover an unknown PDF password?",
        answer: "No. Ask the document owner for the password or a new copy. A file that already opens in a reader may be using a password saved by that reader.",
      },
      {
        question: "Why does a correct PDF password fail in the browser?",
        answer: "Check for a trailing space or a different keyboard layout. Verify the password in the original reader. Some encryption methods or damaged PDFs may be unsupported by the browser tool.",
      },
      {
        question: "How can I change an existing PDF password?",
        answer: "Open the document with the current password and save an unlocked copy. Apply a new password to that copy, then test the protected download before sharing it.",
        related: { href: "/pdf/protect", label: "Set a new opening password" },
      },
      {
        question: "Will removing the password also remove my name or address?",
        answer: "No. Anyone who opens the unlocked copy can read what is on the page. Check the visible content and document properties separately before sharing it.",
      },
    ],
  },

  '/pdf/pdf-to-azw3': {
    slug: '/pdf/pdf-to-azw3',
    title: 'Convert PDF E-Books to Kindle AZW3',
    metaTitle: 'PDF to AZW3 Kindle E-Book Converter',
    description:
      'Convert reflowable text PDFs into Amazon Kindle KF8/AZW3 files in your browser for USB sideloading without Send-to-Kindle limits.',
    keywords: ['pdf to azw3 converter', 'convert pdf to kindle azw3', 'pdf to kf8 local'],
    category: 'pdf',
    howToSteps: [
      { title: 'Open PDF book', text: 'Select a text-based PDF e-book or study manual cleanly in your browser.' },
      { title: 'Set Kindle metadata', text: 'Adjust chapter breaks, title, and author metadata if needed.' },
      { title: 'Build AZW3 file', text: 'Download the .azw3 package and copy it to your Kindle /documents folder via USB.' },
    ],
    faqs: [
      {
        question: "How do I turn a PDF into a reflowable Kindle book?",
        answer: "Choose a text-based PDF, set the title and author, then convert it to AZW3. Open the book on a compatible reader and change the font size to check how the paragraphs flow.",
      },
      {
        question: "Why does a scanned textbook produce very little ebook text?",
        answer: "A scanned page can contain only an image. Test whether you can select a sentence in the PDF. If you cannot, use OCR to recover the text and proofread it before preparing an ebook.",
        related: { href: "/pdf/ocr", label: "Check the scan with OCR" },
      },
      {
        question: "Will an AZW3 keep the exact layout of a PDF textbook?",
        answer: "Reflowing text changes page breaks and spacing. Keep the PDF for equations, complex diagrams and references to printed page numbers. Try AZW3 for continuous prose.",
      },
      {
        question: "Can I change the book title and author before downloading?",
        answer: "Yes. Fill in the title and author fields before exporting. Choose a distinct title when converting separate volumes so they are easier to identify on your reader.",
      },
      {
        question: "How can I convert one chapter at a time?",
        answer: "Extract the page range for that chapter, then convert the smaller PDF. Check the opening and closing paragraphs for text that came from the previous or next chapter.",
        related: { href: "/pdf/split", label: "Split out a chapter" },
      },
    ],
  },

  '/image/compress': {
    slug: '/image/compress',
    title: 'Compress Images to Exact KB Targets',
    metaTitle: 'Compress Images to a Target Size in KB',
    description:
      'Reduce JPG, PNG, and WebP file weight in your browser with target KB feedback for passport photos, websites, and web form uploads.',
    keywords: ['compress image online', 'reduce image size in kb', 'photo size reducer'],
    category: 'image',
    howToSteps: [
      { title: 'Pick image files', text: 'Drop JPG, PNG, or WebP photos from phone or computer.' },
      { title: 'Set KB or quality level', text: 'Choose a strict KB limit or drag compression percentage with live preview.' },
      { title: 'Download lighter photo', text: 'Verify clarity and exact KB readout before saving locally.' },
    ],
    faqs: [
      {
        question: "Should I choose a target file size or an image quality percentage?",
        answer: "Choose a KB target when a form sets a maximum file size. Use the quality setting when appearance matters more and you can compare several versions. A quality percentage does not predict a fixed file size.",
      },
      {
        question: "How do I compress a photo without making it look grainy?",
        answer: "Start from the original, crop unused background and choose the largest size the destination allows. Check hair, edges and small lettering at normal viewing size before reducing quality further.",
        related: { href: "/image/crop", label: "Trim the photo first" },
      },
      {
        question: "Can I reduce a photo to 50 KB and keep exact pixel dimensions?",
        answer: "Set the required pixel dimensions first, then compress a copy. A tight size target can reduce dimensions further. Inspect the exported width, height and byte count together.",
        related: { href: "/image/resize", label: "Choose the image dimensions" },
      },
      {
        question: "Why are two photos with the same width and height different sizes?",
        answer: "Detailed textures, shadows and camera noise take more data to encode than a plain background. Two photos with identical pixel counts can need different quality settings to fit one limit.",
      },
      {
        question: "Is a compressed JPG suitable for my transparent logo?",
        answer: "JPG cannot keep a transparent background. Use PNG when the logo must blend into different backgrounds. To reduce a PNG for a website, try smaller dimensions first.",
      },
    ],
  },

  '/image/compress-to-20kb': {
    slug: '/image/compress-to-20kb',
    title: 'Compress Image to 20KB Online (10–20KB)',
    metaTitle: 'Compress Image to 20KB Online in Browser',
    description:
      'Compress a signature or small photo toward 20 KB in your browser. Download a JPG and check its size and clarity before submitting a form.',
    keywords: ['compress image to 20kb', 'resize photo under 20kb', 'jpg size 10kb to 20kb'],
    category: 'image',
    howToSteps: [
      { title: 'Select photo or signature', text: 'Open your scanned signature, profile photo, or thumbnail image.' },
      { title: 'Compress toward 20 KB', text: 'The tool adjusts image dimensions and JPEG quality to target 20 KB.' },
      { title: 'Inspect & save JPG', text: 'Confirm sharp lines and sub-20KB file weight before upload.' },
    ],
    faqs: [
      {
        question: "How do I compress a signature image to below 20 KB?",
        answer: "Crop the empty paper around the signature, leaving space around the first and last strokes. Compress the cropped image and inspect the saved JPG at full size for broken lines.",
        related: { href: "/image/crop", label: "Crop the signature area" },
      },
      {
        question: "Can I make a signature between 10 KB and 20 KB?",
        answer: "The preset targets 20 KB and the result can be smaller than 10 KB. Check the exact size. If the form requires a minimum, start with a larger original or use the signature maker with a white background.",
        related: { href: "/tools/online-signature-maker", label: "Prepare a signature JPG" },
      },
      {
        question: "Why do thin strokes disappear after compression?",
        answer: "A full sheet of paper can leave only a few pixels for each pen stroke. Photograph the signature in even light and crop closer before compressing. Avoid saving the same JPG repeatedly.",
      },
      {
        question: "Why is a 20 KB signature still rejected by the upload form?",
        answer: "Check the width, height, aspect ratio, background and file type in the form instructions. A file displayed as 20 KB may also be just above the limit in bytes.",
      },
      {
        question: "How can I aim for 18 KB instead of 20 KB?",
        answer: "Open the general image compressor and choose a custom target of 18 KB. Use the original photo and check the downloaded size before submitting the form.",
        related: { href: "/image/compress", label: "Set a custom image size" },
      },
    ],
  },

  '/image/compress-to-50kb': {
    slug: '/image/compress-to-50kb',
    title: 'Compress Image to 50KB Online (20–50KB)',
    metaTitle: 'Compress Image to 50KB Online in Browser',
    description:
      'Compress portrait photos and application uploads safely between 20KB and 50KB in baseline JPG format inside your browser with live KB preview.',
    keywords: ['compress image to 50kb', 'photo 50kb reducer', 'resize jpg 20kb to 50kb'],
    category: 'image',
    howToSteps: [
      { title: 'Upload portrait photo', text: 'Pick any JPG, PNG, or HEIC portrait photo.' },
      { title: 'Target 20-50KB', text: 'Run the 50 KB preset. Check the result against both the minimum and maximum size.' },
      { title: 'Download portal JPG', text: 'Save the JPEG copy and verify dimensions before upload.' },
    ],
    faqs: [
      {
        question: "How can I reduce a photo to between 20 KB and 50 KB?",
        answer: "Start with a well-lit photo and run the 50 KB preset. Inspect the downloaded size. If it falls below 20 KB, retry from a higher-resolution original with a higher quality setting.",
        related: { href: "/image/compress", label: "Adjust JPEG quality" },
      },
      {
        question: "Should I crop a passport photo before reducing it to 50 KB?",
        answer: "Yes. Check the required shape and framing first. Cropping after compression changes the file size and can remove pixels the application requires.",
        related: { href: "/image/passport-maker", label: "Prepare the photo dimensions" },
      },
      {
        question: "How do I make a 200 × 230 pixel photo under 50 KB?",
        answer: "Crop to a 20:23 ratio, resize to 200 pixels wide by 230 pixels high, then compress if needed. Verify both dimensions after saving. Use these numbers only if they match your form.",
        related: { href: "/tools/exam-photo-resizer", label: "Set pixels and maximum KB together" },
      },
      {
        question: "Why is my 50 KB photo sharper on my phone than in the upload preview?",
        answer: "A small screen can hide compression artifacts. Open the saved file at its actual pixel size. If it looks clear there, the portal may be enlarging its preview.",
      },
      {
        question: "Does this preset save the photo as a PDF?",
        answer: "The output is a JPG image. If the form asks for a single PDF, combine the original photos in JPG to PDF and check the size of the final document separately.",
        related: { href: "/image/pics-to-pdf", label: "Turn photos into a PDF" },
      },
    ],
  },

  '/image/passport-maker': {
    slug: '/image/passport-maker',
    title: 'Passport & Visa Photo Maker with Print Sheet',
    metaTitle: 'Passport & Visa Photo Maker (4x6 Print)',
    description:
      'Crop passport and visa photos to US/OCI (2x2 in), Schengen (35x45mm), UK, Canada, and standard studio print sheets on 4x6-inch or A4 paper.',
    keywords: ['passport photo maker online', 'us visa photo 2x2', '35x45mm schengen photo', '4x6 print sheet'],
    category: 'image',
    howToSteps: [
      { title: 'Check dimensions', text: 'Check the issuing authority’s instructions and match the requested width and height.' },
      { title: 'Frame head & shoulders', text: 'Drag crop overlay cleanly inside official chin-to-crown guides.' },
      { title: 'Save a JPG or print sheet', text: 'Download one digital JPG or an A4 / 4x6-inch studio print layout with cut lines.' },
    ],
    faqs: [
      {
        question: "How do I make a 35 × 45 mm passport photo?",
        answer: "Select the matching preset or enter 35 mm for width and 45 mm for height. Position the face using the application’s framing instructions. Check the finished print with a ruler before cutting it.",
      },
      {
        question: "What pixel size is a 2 × 2 inch photo at 300 pixels per inch?",
        answer: "Two inches multiplied by 300 pixels per inch gives 600 pixels on each side. For online applications, follow the upload instructions separately because the digital requirements may differ.",
      },
      {
        question: "Should I download the single photo or the printable sheet?",
        answer: "Use the single JPG when a website asks for a portrait image. Choose a sheet for printing several copies. Pick a layout that matches the paper in the printer.",
        related: { href: "/blog/passport-size-photo-maker-guide", label: "Check the print layout" },
      },
      {
        question: "Can I use an edited background for an official passport application?",
        answer: "Some authorities require an original, unedited photo. Check the current instructions for your application. If editing is prohibited, retake the photo against the required background.",
      },
      {
        question: "Why are my passport photos printing too small on 4 × 6 paper?",
        answer: "Check the paper size and turn off automatic fitting. Some photo services crop or enlarge the entire sheet to fill the paper. Print one proof at actual size and measure a portrait before ordering more.",
      },
    ],
  },

  '/image/pics-to-pdf': {
    slug: '/image/pics-to-pdf',
    title: 'JPG to PDF Converter Online Free',
    metaTitle: 'JPG to PDF Free Online — No Upload',
    description:
      'Turn JPG, PNG, WebP or iPhone photos into one PDF. Add photos, create a PDF and download it free. Files stay on your device.',
    keywords: ['jpg to pdf free online', 'jpg to pdf online', 'convert jpg to pdf', 'images to pdf', 'photos to pdf'],
    category: 'image',
    howToSteps: [
      { title: 'Add photos or PDFs', text: 'Choose photos or PDF files. You can change the page order before creating the PDF.' },
      { title: 'Create the PDF', text: 'Use the default settings or open PDF settings if you need a different size, margin, or quality.' },
      { title: 'Download the PDF', text: 'Save the file. On iPhone, choose Save to Files if the Share menu opens.' },
    ],
    faqs: [
      {
        question: "How do I combine multiple JPG images into a single PDF?",
        answer: "Choose the photos together, arrange the pages if needed, then tap Create PDF and Download PDF. The default settings work without choosing a paper size or margins.",
      },
      {
        question: "Where does the PDF go on my iPhone?",
        answer: "Tap Download PDF. If the Share menu opens, tap Save to Files and choose a folder. If an in-app browser prevents downloads, open the tool in Safari and convert the photos there.",
      },
      {
        question: "Can I mix iPhone HEIC photos with JPG and PNG scans?",
        answer: "Yes. Review each preview before creating the PDF. If a particular HEIC image cannot be decoded, convert it to JPG first and add that copy instead.",
        related: { href: "/image/convert-heic", label: "Convert an iPhone photo to JPG" },
      },
      {
        question: "How do I fit a wide photo on A4 without cutting off the sides?",
        answer: "Use landscape orientation for a wide image and allow a small margin. If a photo includes extra background, crop the source first so the subject takes up more of the page.",
      },
      {
        question: "How can I make a PDF of photos smaller than 500 KB?",
        answer: "Remove duplicate shots and trim blank space before conversion. Try a smaller quality preset and inspect the PDF. If it is still over 500 KB, compress the finished document once.",
        related: { href: "/pdf/compress", label: "Set a PDF size target" },
      },
      {
        question: "Will the words in my photographed notes be searchable?",
        answer: "Each photo becomes an image on a PDF page. To copy the words, run OCR on the finished PDF and check any handwritten or faint lines manually.",
        related: { href: "/pdf/ocr", label: "Read text from the PDF" },
      },
    ],
  },

  '/image/remove-background': {
    slug: '/image/remove-background',
    title: 'Remove Image Background in Browser',
    metaTitle: 'Remove Image Background – Transparent PNG',
    description:
      'Separate portrait subjects from cluttered backgrounds inside your browser using local ONNX segmentation, then export transparent PNG or solid backdrop JPG.',
    keywords: ['remove background from image', 'white background portrait photo', 'transparent png maker'],
    category: 'image',
    howToSteps: [
      { title: 'Choose photo', text: 'Load a portrait, product shot, or ID photo cleanly into the browser workspace.' },
      { title: 'Run local cutout', text: 'Downloads compact ONNX model weights once on first use, then masks the subject locally.' },
      { title: 'Pick backdrop & save', text: 'Export as transparent PNG or apply solid white/light-blue backdrop JPG.' },
    ],
    faqs: [
      {
        question: "How do I remove a photo background and keep it transparent?",
        answer: "Choose the transparent background option, review the edges and download the PNG. Insert it over a colored shape to check for leftover patches or a white border.",
      },
      {
        question: "Why does my transparent PNG look black or white when I open it?",
        answer: "Some viewers display transparent pixels against a solid color. Place the saved PNG on two different backgrounds. If the color shows through both times, the transparency is intact.",
      },
      {
        question: "Can I make a plain white background for a product photo?",
        answer: "Yes. Choose white as the background and inspect the subject edges before saving. Check white products against a contrasting preview first so missing edges are easier to spot.",
      },
      {
        question: "How do I restore hair or parts of the subject removed by mistake?",
        answer: "Zoom in and use the restore brush with a small size. Switch to erase to clean up stray background pixels. Inspect the result against both a light and a dark background.",
      },
      {
        question: "Why does background removal take longer the first time?",
        answer: "The browser may need to download a segmentation model before it can work on your photo. If the tab runs out of memory, resize a copy and try again.",
        related: { href: "/image/resize", label: "Make a smaller working copy" },
      },
    ],
  },

  '/image/convert-heic': {
    slug: '/image/convert-heic',
    title: 'Convert iPhone HEIC Photos to JPG',
    metaTitle: 'HEIC to JPG Converter Online in Browser',
    description:
      'Convert iPhone HEIC and HEIF photos to JPG in your browser. Choose several images and download individual JPEGs or a ZIP archive.',
    keywords: ['heic to jpg converter', 'convert iphone heic photo', 'heif to jpeg online'],
    category: 'image',
    howToSteps: [
      { title: 'Select HEIC files', text: 'Pick one or multiple .heic / .heif images copied from your iPhone or iPad.' },
      { title: 'Convert the batch', text: 'Convert the selected photos to JPG and review their orientation.' },
      { title: 'Download your photos', text: 'Save individual photos or download the ZIP and extract the JPG files.' },
    ],
    faqs: [
      {
        question: "How do I convert iPhone HEIC photos to JPG on Windows?",
        answer: "Choose your HEIC or HEIF files and run the conversion. Save the JPG downloads, then open one in the application that previously rejected the iPhone photo.",
      },
      {
        question: "Can I convert several HEIC files at once?",
        answer: "Yes. Add multiple photos and download them individually or in a ZIP. If the browser slows down, use smaller batches and extract each archive into its own folder.",
      },
      {
        question: "Will changing .heic to .jpg convert the photo?",
        answer: "Renaming only changes the filename. A converter decodes the original image and writes JPEG data that other applications can read.",
      },
      {
        question: "Why is my converted JPG bigger than the HEIC file?",
        answer: "HEIC can store detailed photos efficiently. A JPEG copy of the same photo may need more bytes to retain similar detail. Compress the JPG if the upload site sets a limit.",
        related: { href: "/image/compress", label: "Shrink the converted JPG" },
      },
      {
        question: "Can I turn a set of HEIC photos into one PDF?",
        answer: "Yes. For a document made from several iPhone scans, arrange the photos in JPG to PDF and check the page orientation. Use converted JPG copies if a particular original fails to load.",
        related: { href: "/image/pics-to-pdf", label: "Combine photos into one PDF" },
      },
    ],
  },

  '/image/webp-to-jpg': {
    slug: '/image/webp-to-jpg',
    title: 'Convert WebP Images to Standard JPG',
    metaTitle: 'WebP to JPG Converter with White Fill',
    description:
      'Convert modern .webp web images to clean baseline .jpg files (flattening transparent layers onto white) directly in your browser.',
    keywords: ['webp to jpg converter', 'convert webp to jpeg', 'transparent webp to jpg'],
    category: 'image',
    howToSteps: [
      { title: 'Open WebP images', text: 'Drop one or several .webp files downloaded from Chrome or messaging apps.' },
      { title: 'Pick JPG quality', text: 'Sets clean white fill behind transparent pixels so black boxes never appear.' },
      { title: 'Save standard JPGs', text: 'Save each JPG, then check the converted file before uploading it.' },
    ],
    faqs: [
      {
        question: "How do I convert a WebP file to a JPG for an upload form?",
        answer: "Choose the WebP image, select the JPEG quality and choose a background fill if needed. Save the JPG and upload the new file instead of the original WebP.",
      },
      {
        question: "Why does renaming a WebP file to JPG fail?",
        answer: "The image data still uses WebP encoding. A site that checks the file contents can reject it even when the name ends in .jpg. Convert the file before renaming it.",
      },
      {
        question: "How can I prevent a black background when converting transparent WebP images?",
        answer: "Choose a solid background fill such as white before converting. JPG has no transparent pixels. Inspect the edges of logos and product images after export.",
      },
      {
        question: "Will my animated WebP keep moving after conversion?",
        answer: "No. A JPG is a single still image. Keep the WebP original when motion matters, and use a separate JPG for the thumbnail or preview.",
      },
      {
        question: "Can I convert a folder of WebP product photos in batches?",
        answer: "Select multiple files together. Check one product against the chosen background and quality before processing the rest. For large catalogs, use smaller groups to limit browser memory use.",
      },
    ],
  },

  '/image/jpg-to-png': {
    "slug": "/image/jpg-to-png",
    "title": "Convert JPG Images to PNG",
    "metaTitle": "JPG to PNG Converter Online",
    "description": "Convert JPG or JPEG photos to PNG in your browser. Pixel dimensions are preserved; the PNG won’t recover detail already lost in the JPG.",
    "keywords": [
      "jpg to png",
      "jpeg to png converter"
    ],
    "category": "image",
    "howToSteps": [
      {
        "title": "Add JPG photos",
        "text": "Choose JPEG images from your device."
      },
      {
        "title": "Convert to PNG",
        "text": "Convert the images without changing their pixel dimensions."
      },
      {
        "title": "Download results",
        "text": "Save each PNG image or download the batch as a ZIP."
      }
    ],
    "faqs": [
      {
        "question": "Does converting JPG to PNG change image size?",
        "answer": "Pixel dimensions stay the same. File size can change. PNG is useful when a site requires it, but photos often become larger than the original JPEG."
      },
      {
        "question": "Will converting a JPG to PNG make its background transparent?",
        "answer": "No. Converting a JPG keeps the pixels it already contains. A transparent background requires a separate editing step."
      }
    ]
  },

  '/image/jpg-to-webp': {
    "slug": "/image/jpg-to-webp",
    "title": "Convert JPG Images to WebP",
    "metaTitle": "JPG to WebP Converter Online",
    "description": "Convert JPG or JPEG photos to WebP in your browser. Adjust quality, compare output sizes, and download one image or a batch.",
    "keywords": [
      "jpg to webp",
      "jpeg to webp converter"
    ],
    "category": "image",
    "howToSteps": [
      {
        "title": "Add JPG photos",
        "text": "Choose JPEG images from your device."
      },
      {
        "title": "Convert to WebP",
        "text": "Set quality and convert the selected images."
      },
      {
        "title": "Download results",
        "text": "Save each WebP image or download the batch as a ZIP."
      }
    ],
    "faqs": [
      {
        "question": "Does converting JPG to WebP change image size?",
        "answer": "Pixel dimensions stay the same. File size can change. Lower quality can reduce size at the cost of detail. Compare the download with the original before replacing it."
      },
      {
        "question": "What WebP quality should I start with?",
        "answer": "Start with the default quality, then compare size and fine detail with the original. Lower the slider only if the saved image still looks right."
      }
    ]
  },

  '/image/png-to-jpg': {
    slug: '/image/png-to-jpg',
    title: 'Convert PNG Graphics to Compact JPG',
    metaTitle: 'PNG to JPG Converter Online in Browser',
    description:
      'Convert heavy PNG screenshots and transparent scans into compact standard JPG images with clean white background fill locally.',
    keywords: ['png to jpg converter', 'convert png to jpeg free', 'reduce png size to jpg'],
    category: 'image',
    howToSteps: [
      { title: 'Select PNG image', text: 'Drop screenshots, scanned signatures, or transparent logo PNGs.' },
      { title: 'Flatten background', text: 'Choose the background color that should replace transparent pixels in the JPG.' },
      { title: 'Save lighter JPG', text: 'Download the reduced JPG copy without server transfers.' },
    ],
    faqs: [
      {
        question: "How do I turn a PNG screenshot into a JPG?",
        answer: "Select the PNG, choose the background and set JPEG quality. Convert the image and inspect small labels at full size. Keep the original PNG if the lettering looks fuzzy.",
      },
      {
        question: "What happens to transparent areas when I convert PNG to JPG?",
        answer: "Transparent pixels take the solid background color you choose. For a logo on a white page, use white. Keep the PNG for designs that need to show whatever is underneath.",
      },
      {
        question: "Why is my new JPG larger than the original PNG?",
        answer: "A small icon or a chart with flat colors may compress very efficiently as PNG. JPEG is often more useful for photographs. Compare the actual sizes before replacing the original.",
      },
      {
        question: "How do I convert a PNG photo to a JPG under 100 KB?",
        answer: "Convert the photo, check the saved size and use a KB target if needed. Start from the original PNG again if detail becomes too soft.",
        related: { href: "/image/compress", label: "Set a 100 KB image target" },
      },
      {
        question: "Can I convert several PNG files with the same background color?",
        answer: "Yes. Add the files together and set the fill before conversion. Review light and dark logos separately because a fill that works for one can hide parts of another.",
      },
    ],
  },

  '/image/resize': {
    slug: '/image/resize',
    title: 'Resize Image Width & Height Pixels',
    metaTitle: 'Resize Image Pixels (Width x Height)',
    description:
      'Change image dimensions to exact pixels (e.g. 600x600, 1200x630, 1920x1080) or percentage scale directly inside your browser.',
    keywords: ['resize image online', 'image pixel resizer', 'change width height px'],
    category: 'image',
    howToSteps: [
      { title: 'Load photo', text: 'Drop any JPG, PNG, or WebP photo into the pixel resizer.' },
      { title: 'Enter exact px dimensions', text: 'Type exact width and height or lock aspect ratio to avoid squishing.' },
      { title: 'Save resized image', text: 'Choose output JPG/PNG/WebP format and download locally.' },
    ],
    faqs: [
      {
        question: "How do I resize an image to an exact width and height without stretching it?",
        answer: "Crop to the destination proportions first, then enter the required dimensions. For a 600 × 600 pixel result, start with a square crop. This keeps faces and circles in proportion.",
        related: { href: "/image/crop", label: "Crop to the right shape" },
      },
      {
        question: "Why does the height change when I enter a new width?",
        answer: "With proportions locked, the height follows the original aspect ratio. For example, resizing an 800 × 600 image to 400 pixels wide gives a height of 300 pixels.",
      },
      {
        question: "Does resizing an image also reduce its file size in KB?",
        answer: "Fewer pixels often reduce the file size, but compression and image content also matter. If the form sets a KB limit as well, check the resized download before compressing it.",
        related: { href: "/image/compress", label: "Reduce the file size" },
      },
      {
        question: "Can I enlarge a small photo without losing quality?",
        answer: "Enlarging adds pixels but cannot restore detail absent from the original. For a sharp print, start with the largest original available and avoid screenshots of a photo.",
      },
      {
        question: "Which export format should I choose for a resized image?",
        answer: "JPG is useful for photographs. PNG keeps transparent areas and crisp lines. WebP is useful for web images when the destination supports it. Check the allowed formats before uploading.",
      },
    ],
  },

  '/image/crop': {
    slug: '/image/crop',
    title: 'Crop, Rotate & Straighten Images',
    metaTitle: 'Crop Image Online & Aspect Ratio Tool',
    description:
      'Crop photographs cleanly to 1:1, 3.5:4.5, 4:3, or 16:9 aspect ratios, rotate 90 degrees, or flip horizontally inside your browser.',
    keywords: ['crop image online', 'photo aspect ratio cropper', 'rotate flip image browser'],
    category: 'image',
    howToSteps: [
      { title: 'Load image', text: 'Pick any JPG, PNG, or WebP file from your device.' },
      { title: 'Set crop box & angle', text: 'Choose freeform drag, passport 3.5:4.5, square 1:1, or widescreen 16:9 ratios.' },
      { title: 'Export cleanly', text: 'Save the trimmed copy at original clarity in your chosen format.' },
    ],
    faqs: [
      {
        question: "What is the difference between cropping and resizing a picture?",
        answer: "Cropping changes which part of the photo remains. Resizing changes the pixel dimensions of the selected image. Crop the composition first, then resize if you need an exact pixel count.",
        related: { href: "/image/resize", label: "Resize the cropped image" },
      },
      {
        question: "How do I crop a 35 × 45 mm portrait without stretching the face?",
        answer: "Set a custom ratio of 35 to 45, or 7 to 9, and move the crop around the face. A ratio sets the shape only. Set physical dimensions separately when preparing a print.",
        related: { href: "/image/passport-maker", label: "Set the printed photo size" },
      },
      {
        question: "How do I straighten a slightly tilted document photo?",
        answer: "Use the fine angle control until a printed line is level. Move the crop edges inside the blank corners left by rotation and check that all four edges of the document remain visible.",
      },
      {
        question: "Can I crop a wide image into a square profile photo?",
        answer: "Choose a 1:1 ratio and center the subject. Leave a little room around the face because some profile services mask the corners with a circular frame.",
      },
      {
        question: "How do I fix a mirrored photo of text?",
        answer: "Flip it horizontally and check a word you recognize. If the words also run sideways, rotate the picture by a quarter turn and check the final crop before saving.",
      },
    ],
  },

  '/utility/word-to-pages': {
    slug: '/utility/word-to-pages',
    title: 'Word to Pages',
    metaTitle: 'Word to Pages – Open DOCX or Recover Text as RTF',
    description:
      'Open a Word file in Apple Pages and save it as .pages. If the original DOCX has layout issues, make a simpler RTF or DOCX copy in your browser.',
    keywords: ['word to pages', 'docx to pages', 'convert word to apple pages', 'open docx in pages'],
    category: 'utility',
    howToSteps: [
      { title: 'Select .docx document', text: 'Try the original DOCX in Pages first. Select it here if you need a simpler copy.' },
      { title: 'Choose RTF or DOCX', text: 'Choose RTF for basic headings and emphasis or DOCX for plain paragraphs. Neither option preserves complex layouts.' },
      { title: 'Download & open in Pages', text: 'In Pages on Mac, use File → Open and select the copy. Check the text and choose File → Save for a .pages document.' },
    ],
    faqs: [
      {
        question: "How do I open a Word document in Apple Pages?",
        answer: "Try opening the original DOCX in Pages first. If the document has broken formatting, use this converter to prepare a simpler RTF or DOCX copy, then review the new file in Pages.",
      },
      {
        question: "Does the converter create a native .pages file?",
        answer: "It creates an RTF or DOCX that Pages can open. For a native .pages document, open the converted file in Apple Pages and save it there.",
      },
      {
        question: "Should I choose RTF or DOCX for Apple Pages?",
        answer: "Try RTF for text, headings and basic emphasis. Start with DOCX if you plan to send the file back to a Word user. Keep the original for tables and images. Both options focus on text.",
      },
      {
        question: "What can I do if a custom font changes in Pages?",
        answer: "Use a font available on both devices and compare the line breaks. A substitute font can push text onto a new page. Keep a PDF reference copy if the recipient needs to see the original layout.",
        related: { href: "/pdf/word-to-pdf", label: "Make a PDF reference copy" },
      },
      {
        question: "Can I use this tool for a .pages attachment I received?",
        answer: "That is the opposite conversion. Choose Pages to Word to turn the .pages attachment into an editable DOCX file.",
        related: { href: "/utility/pages-to-word", label: "Open a Pages file in Word" },
      },
    ],
  },

  '/utility/pages-to-word': {
    slug: '/utility/pages-to-word',
    title: 'Convert Apple Pages (.pages) to Word',
    metaTitle: 'Convert Apple Pages to Word (.docx) on Windows',
    description:
      'Recover text from a Pages document with an embedded PDF preview or legacy XML. Save a Word DOCX locally or use Pages to export complex files.',
    keywords: ['pages to word converter', 'open .pages file on windows', 'convert apple pages to docx'],
    category: 'utility',
    howToSteps: [
      { title: 'Select .pages file', text: 'Open a .pages file received from macOS or iOS on Windows, Android, or Linux.' },
      { title: 'Extract container locally', text: 'Unpacks zipped .pages XML/Preview data inside browser memory.' },
      { title: 'Download Word DOCX', text: 'Save the extracted document as standard .docx editable in Word or Google Docs.' },
    ],
    faqs: [
      {
        question: "How can I open a .pages file on Windows without iCloud?",
        answer: "Try the original attachment here. If it contains only modern IWA data without an embedded PDF, ask the sender to export a Word copy from Pages.",
      },
      {
        question: "Why does renaming a .pages file to .docx fail?",
        answer: "Pages and Word store document content differently. Renaming changes the file extension without translating the text and layout. Start with the original attachment and convert it.",
      },
      {
        question: "What should I do if a Pages document will not convert?",
        answer: "Download the complete file instead of a cloud shortcut. Check that it opens on the original device. If it is password protected, ask the sender for an accessible Word or PDF export.",
      },
      {
        question: "Will my Pages tables, photos and text boxes look the same in Word?",
        answer: "Complex layouts can change. Compare the first and last pages, captions and any text in floating boxes. Ask for an original PDF as a visual reference for a designed document.",
      },
      {
        question: "Can I edit the converted DOCX and send it back to a Mac user?",
        answer: "Yes. Save the edited DOCX and keep the original file as a backup. If Pages has trouble with the edited copy, prepare a simplified version for import.",
        related: { href: "/utility/word-to-pages", label: "Prepare a document for Pages" },
      },
    ],
  },

  '/utility/numbers-to-excel': {
    slug: '/utility/numbers-to-excel',
    title: 'Convert Apple Numbers (.numbers) to Excel',
    metaTitle: 'Convert Apple Numbers to Excel (.xlsx) on Windows',
    description:
      'Open Apple Mac/iPad .numbers spreadsheets on Windows or Android by converting sheets cleanly to .xlsx workbooks in your browser.',
    keywords: ['numbers to excel converter', 'open .numbers file windows', 'apple numbers to xlsx'],
    category: 'utility',
    howToSteps: [
      { title: 'Open .numbers file', text: 'Pick the .numbers spreadsheet received from a Mac, iPad, or iPhone user.' },
      { title: 'Parse tables in browser', text: 'Reads internal worksheet tables cleanly inside local memory.' },
      { title: 'Export Excel .xlsx', text: 'Save standard .xlsx sheets ready for Excel, Google Sheets, or LibreOffice Calc.' },
    ],
    faqs: [
      {
        question: "How do I convert an Apple Numbers file to Excel on Windows?",
        answer: "Select the .numbers workbook, convert it and save the XLSX download. Open the result in Excel and compare its sheet count and a few sample cells with the original.",
      },
      {
        question: "Will formulas and charts from Numbers still work in Excel?",
        answer: "Features specific to Numbers may change or appear only as values. Select a calculated cell and inspect its formula, then check totals and charts before relying on the workbook.",
      },
      {
        question: "Can I convert a Numbers spreadsheet to CSV?",
        answer: "First convert it to XLSX. Open the workbook in a spreadsheet application, choose the sheet you need and save a CSV copy. Repeat for other sheets because CSV holds one table at a time.",
      },
      {
        question: "Why did dates or long ID numbers change in the workbook?",
        answer: "A spreadsheet can interpret a date according to the local format or treat an ID as a number. Check day and month order, leading zeros and long identifiers against the original.",
      },
      {
        question: "Can I use this converter for a PDF of a spreadsheet?",
        answer: "Use Numbers to Excel for the original .numbers file. If the sender provided only a PDF with selectable text, use the PDF table extractor instead.",
        related: { href: "/pdf/pdf-to-excel", label: "Extract a table from PDF" },
      },
    ],
  },

  '/utility/metadata-remover': {
    slug: '/utility/metadata-remover',
    title: 'Remove EXIF GPS & PDF Metadata',
    metaTitle: 'Remove EXIF Location & PDF Metadata',
    description:
      'Inspect and scrub hidden GPS coordinates, phone camera details, and PDF author/producer tags inside your browser before posting files online.',
    keywords: ['remove exif metadata', 'strip gps from photo', 'scrub pdf metadata'],
    category: 'utility',
    howToSteps: [
      { title: 'Inspect tags first', text: 'Open a JPG, PNG, WebP, or PDF to view embedded EXIF GPS, camera, or author metadata.' },
      { title: 'Scrub clean copy', text: 'Re-encodes pixels cleanly or clears PDF trailer Info and XMP XML dictionaries locally.' },
      { title: 'Verify & save', text: 'Confirm zero location or software tags remain in the exported download.' },
    ],
    faqs: [
      {
        question: "How can I check whether a photo contains GPS coordinates?",
        answer: "Choose the original image and inspect the GPS section. A photo shared through another app may have lost its location tags already. Check the exact copy you plan to share.",
      },
      {
        question: "How do I remove EXIF details before posting a photo?",
        answer: "Inspect the file, create a cleaned copy and download it. Reopen that copy in the inspector to verify that the camera and location fields you wanted to remove are absent.",
      },
      {
        question: "Does removing PDF metadata erase visible names or signatures?",
        answer: "No. Document properties such as the author are separate from the text and images on the page. Review every visible page separately before sharing it.",
      },
      {
        question: "Will removing metadata change the quality of a picture?",
        answer: "The photo is redrawn to create a new file. Re-encoding can change fine detail, colors or file size. Compare the saved copy at full resolution and keep the original.",
      },
      {
        question: "Can a photo still reveal my location after GPS removal?",
        answer: "Yes. Street signs, reflections, addresses and landmarks can identify a place even with no GPS tags. Inspect the image itself and crop out unnecessary background details.",
        related: { href: "/image/crop", label: "Review and crop the visible photo" },
      },
    ],
  },

  '/utility/invoice-generator': {
    slug: '/utility/invoice-generator',
    title: 'Invoice & Rent Receipt PDF Generator',
    metaTitle: 'Proforma Invoice & Rent Receipt PDF Maker',
    description:
      'Build printable A4 tax invoices, proforma estimates, and rent receipts locally as clean vector PDFs without account creation or cloud databases.',
    keywords: ['invoice generator pdf', 'proforma invoice maker', 'rent receipt pdf generator'],
    category: 'utility',
    howToSteps: [
      { title: 'Select document type', text: 'Pick Tax Invoice, Proforma Estimate, or Rent Receipt mode.' },
      { title: 'Enter line items & totals', text: 'Add sender details, client name, line items, tax percentages, and payment notes.' },
      { title: 'Download A4 PDF', text: 'Saves clean vector text PDFs ready for client billing or bookkeeping.' },
    ],
    faqs: [
      {
        question: "How do I make an invoice PDF without a spreadsheet?",
        answer: "Choose the invoice format, replace the example names and enter the invoice number and date. Add each item with its quantity and rate. Review the preview and total before downloading.",
      },
      {
        question: "Can I create a proforma invoice instead of a standard invoice?",
        answer: "Yes. Select the proforma option before entering the details. Check that the exported heading, customer information, prices and currency match the document you intended to send.",
      },
      {
        question: "How do I create a rent receipt with this tool?",
        answer: "Choose the rent receipt format, replace the sample details and enter the relevant period and payment information. Check the names, amount and date on the finished PDF.",
      },
      {
        question: "What should I check if the invoice total looks wrong?",
        answer: "Review the quantity and unit price of every row, including any sample line items. Check the selected currency and any adjustments. Compare one line calculation with the displayed amount.",
      },
      {
        question: "Can I retrieve a previous invoice from FileZenith?",
        answer: "Keep your own copies of the completed PDFs and source details. The generator has no account-based invoice archive. Save the document before closing or reloading the tab.",
      },
    ],
  },

  '/utility/age-calculator': {
    slug: '/utility/age-calculator',
    title: 'Exact Age & Date Difference Calculator',
    metaTitle: 'Exact Age & Date Difference Calculator',
    description:
      'Calculate exact age in years, months, and days against today or any custom future or past cut-off date locally with leap-year accuracy.',
    keywords: ['age calculator', 'date difference calculator', 'exact age in months days'],
    category: 'utility',
    howToSteps: [
      { title: 'Enter Date of Birth', text: 'Pick your birth date or any starting calendar date.' },
      { title: 'Set reference date', text: 'Keep today or set any custom past or future target date.' },
      { title: 'Read Y/M/D result', text: 'View exact years, months, days, total weeks, and leap-year accurate counts.' },
    ],
    faqs: [
      {
        question: "How do I calculate my age on a specific date?",
        answer: "Enter your birth date and set the target date to the day you want to check. Read the years, months and days for that date. Reset the target to today for your current age.",
      },
      {
        question: "Why is my age one year less than the difference between the years?",
        answer: "A year counts as completed only after the birthday. For example, someone born on 20 June 2000 is 25 on 19 June 2026 and turns 26 the next day.",
      },
      {
        question: "Can I calculate the number of days between two dates?",
        answer: "Use the earlier date as the starting date and the later one as the target. Read the total days result. Check whether your own use case counts both the start and end dates.",
      },
      {
        question: "Why do calendar months and total days give different-looking results?",
        answer: "Calendar months can have 28, 29, 30 or 31 days. The calendar breakdown uses actual dates. Multiplying the month count by 30 can give a different answer.",
      },
      {
        question: "Which date should I use for an application age cutoff?",
        answer: "Enter the reference date printed in the application instructions. Check the day, month and year carefully, especially if the cutoff is close to your birthday. Use the issuer’s rules to decide eligibility.",
      },
    ],
  },

  '/social/youtube-thumbnail-downloader': {
    slug: '/social/youtube-thumbnail-downloader',
    title: 'YouTube Thumbnail Downloader',
    metaTitle: 'YouTube Thumbnail Downloader – HD JPGs and Shorts',
    description:
      'Download YouTube thumbnails as JPG images from public videos and Shorts. Compare actual pixel sizes and save the largest available cover.',
    keywords: [
      'youtube thumbnail downloader',
      'youtube cover photo download',
      'download youtube cover jpg',
      'youtube shorts thumbnail downloader',
    ],
    category: 'image',
    howToSteps: [
      { title: 'Paste YouTube link', text: 'Copy a YouTube watch link, Shorts link, or 11-character video ID and paste it into the field.' },
      { title: 'Preview available sizes', text: 'Read the pixel count under each preview. Check the full image for borders and compare the available crops.' },
      { title: 'Download JPG file', text: 'Save the highest resolution JPG thumbnail published for that video to your device.' },
    ],
    faqs: [
      {
        question: "Can I download a Full HD 1080p thumbnail from a YouTube video?",
        answer: "The video and thumbnail have separate resolutions. A 1080p video may offer a 1280 × 720 cover or a smaller image. Choose the largest available preview. Enlarging a JPG cannot recover missing detail.",
      },
      {
        question: "Does the YouTube Thumbnail Downloader work for Shorts links?",
        answer: "Yes. Paste any youtube.com/shorts link or mobile youtu.be link and the tool extracts the 11-character video ID to load its public cover frames.",
      },
      {
        question: "What file format do downloaded YouTube thumbnails use?",
        answer: "Standard YouTube cover previews are saved as JPG images directly from YouTube’s public image CDN.",
        related: { href: "/image/jpg-to-png", label: "Convert JPG thumbnails to PNG" },
      },
      {
        question: "Can I resize or compress a downloaded YouTube cover?",
        answer: "After saving the JPG thumbnail, open it in Resize Image or Compress Image to match banner or blog post dimensions.",
        related: { href: "/image/resize", label: "Resize thumbnail pixels" },
      },
      {
        question: "Does this thumbnail tool download YouTube video or audio streams?",
        answer: "No. It retrieves only public static cover preview images for design reference and channel assets.",
      },
    ],
  },

  '/utility/password-generator': {
    slug: '/utility/password-generator',
    title: 'Strong Random Password Generator',
    metaTitle: 'Strong Password Generator — Web Crypto Tool',
    description:
      'Generate strong random passwords and memorable word passphrases locally using Web Crypto entropy with customizable symbols and length.',
    keywords: [
      'strong password generator',
      'random password generator',
      'passphrase generator',
      'secure offline password maker',
    ],
    category: 'utility',
    howToSteps: [
      { title: 'Pick mode and length', text: 'Choose a random character password or multi-word passphrase and set the length.' },
      { title: 'Adjust character sets', text: 'Toggle uppercase letters, numbers, symbols, or exclude look-alike characters like 0/O and 1/l.' },
      { title: 'Copy password locally', text: 'Copy the generated password to your clipboard without sending any data over the network.' },
    ],
    faqs: [
      {
        question: "How does Web Crypto generate stronger random passwords than Math.random?",
        answer: "Web Crypto uses the operating system’s cryptographically secure random number source via window.crypto.getRandomValues instead of predictable pseudo-random math sequences.",
      },
      {
        question: "When should I pick a word passphrase instead of symbols?",
        answer: "A 5-word or 6-word passphrase is easier to type on phones and hardware logins while still providing high entropy against brute-force guesses.",
      },
      {
        question: "Does FileZenith log or transmit generated passwords?",
        answer: "No. Password generation and strength estimation run strictly inside browser memory and never contact a server.",
        related: { href: "/security", label: "Read security architecture" },
      },
      {
        question: "Why should I exclude similar characters like O, 0, I, and l?",
        answer: "If you ever need to read a password aloud or type it across two screens, hiding look-alike characters prevents manual transcription mistakes.",
      },
      {
        question: "What password length provides strong protection against offline attacks?",
        answer: "Aim for at least 14 to 16 mixed characters (or 5+ random words) and avoid reusing the same password across different websites.",
      },
    ],
  },
};

export function generateToolMetadata(slug: string): Metadata {
  const tool = SEO_REGISTRY[slug];
  if (!tool) {
    return {
      title: 'Tool Not Found | FileZenith',
      robots: { index: false, follow: false },
    };
  }

  const siteUrl = 'https://www.filezenith.com';
  const url = `${siteUrl}${tool.slug}`;
  const isNoindex = NOINDEX_SLUGS.has(tool.slug);
  const categoryLabel =
    tool.category === 'pdf'
      ? 'PDF Tools'
      : tool.category === 'image'
        ? 'Image Tools'
        : 'Utility Tools';

  const cleanStem = stripBrandSuffix(tool.metaTitle || tool.title);
  const ogTitle = normalizeTitle(cleanStem, true);
  const ogImageUrl = `${siteUrl}/filezenith-og.png`;

  return {
    title: metadataTitle(cleanStem),
    description: tool.description,
    keywords: tool.keywords,
    alternates: { canonical: url },
    robots: isNoindex
      ? { index: false, follow: true }
      : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
    openGraph: {
      title: ogTitle,
      description: tool.description,
      url,
      siteName: 'FileZenith',
      type: 'website',
      locale: 'en_US',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: cleanStem,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: tool.description,
      images: [ogImageUrl],
    },
  };
}

export function getCompleteToolFaqs(tool: ToolSEO): FaqItem[] {
  const deepDiveFaqs = TOOL_DEEP_DIVES[tool.slug]?.faqs ?? [];
  const merged: FaqItem[] = [];
  const seen = new Set<string>();

  for (const item of [...tool.faqs, ...deepDiveFaqs]) {
    const key = item.question.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    merged.push(item);
  }

  return merged;
}

export function generateToolSchemas(slug: string, { includeFaq = true } = {}): Record<string, unknown>[] {
  const tool = SEO_REGISTRY[slug];
  if (!tool) return [];

  const siteUrl = 'https://www.filezenith.com';
  const url = `${siteUrl}${tool.slug}`;
  const categoryHub =
    tool.category === 'pdf'
      ? { name: 'PDF Tools', url: `${siteUrl}/pdf-tools` }
      : tool.category === 'image'
        ? { name: 'Image Tools', url: `${siteUrl}/image-tools` }
        : { name: 'Utility Tools', url: `${siteUrl}/utility-tools` };

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: categoryHub.name, item: categoryHub.url },
      { '@type': 'ListItem', position: 3, name: tool.title, item: url },
    ],
  };

  const appSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.title,
    url,
    description: tool.description,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any (Web Browser)',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const schemas: Record<string, unknown>[] = [breadcrumbSchema, appSchema];

  if (tool.howToSteps.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: `How to use ${tool.title}`,
      step: tool.howToSteps.map((s, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: s.title,
        itemListElement: [
          {
            '@type': 'HowToDirection',
            text: s.text,
          },
        ],
      })),
    });
  }

  if (includeFaq) {
    const faqs = getCompleteToolFaqs(tool);
    if (faqs.length) schemas.push(faqSchema(faqs));
  }

  return schemas;
}

export { NOINDEX_SLUGS };

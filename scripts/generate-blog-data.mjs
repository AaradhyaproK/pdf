import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

const ROOT = process.cwd();
const BLOG_DIRECTORY = path.join(ROOT, 'content/blog');
const OUTPUT_PATH = path.join(ROOT, 'lib/blog-data.generated.json');

const DEFAULT_POST_IMAGES = {
  'compress-pdf-without-losing-quality': '/blog/pdf-compression.webp',
  'how-to-merge-pdf-files-free': '/blog/pdf-merge.webp',
  'how-to-convert-scanned-pdf-to-editable-word': '/blog/pdf-to-word.webp',
  'how-to-compress-pdf-to-200kb-online': '/blog/pdf-to-200kb.webp',
  'passport-size-photo-maker-guide': '/blog/passport-maker.webp',
  'how-to-remove-background-from-image-free': '/blog/remove-background.webp',
  'how-to-remove-password-from-pdf': '/blog/unlock-pdf.webp',
  'how-to-resize-signature-online': '/blog/signature-resizer.webp',
  'how-to-compress-image-to-20kb': '/blog/image-compression.webp',
  'how-to-compress-image-to-50kb': '/blog/image-compression.webp',
  'how-to-compress-image-to-100kb': '/blog/image-compression.webp',
  'how-to-reduce-image-size-without-losing-quality': '/blog/image-compression.webp',
  'ssc-photo-size-requirements': '/blog/exam-guide.webp',
  'upsc-photo-size-requirements': '/blog/exam-guide.webp',
  'neet-photo-size-requirements': '/blog/exam-guide.webp',
  'rrb-photo-size-requirements': '/blog/exam-guide.webp',
  'how-to-resize-photo-for-online-application': '/blog/exam-guide.webp',
  'jpeg-vs-png-for-online-forms': '/blog/image-compression.webp',
  'photo-size-and-file-size-explained': '/blog/image-compression.webp',
  'emi-calculator-guide': '/blog/emi-calculator.webp',
  'age-calculator-india': '/blog/age-calculator.webp',
  'how-to-convert-heic-to-jpg-free': '/blog/heic-to-jpg.webp',
  'how-to-convert-jpg-to-pdf-online': '/blog/jpg-to-pdf.webp',
  'how-to-calculate-sip-returns-wealth-guide': '/blog/sip-calculator.webp',
  'cgpa-to-percentage-conversion-guide': '/blog/cgpa-calculator.webp',
  'aadhaar-card-print-size-guide': '/blog/aadhaar-card-print.webp',
  'old-vs-new-tax-regime-calculator-guide': '/blog/income-tax-calculator.webp',
  'ctc-to-in-hand-salary-calculator-guide': '/blog/salary-calculator.webp',
  'ibps-sbi-po-photo-signature-guidelines': '/blog/ibps-sbi-po-photo-guide.webp',
  'how-to-calculate-electricity-bill-from-meter-reading': '/blog/electricity-bill-guide.webp',
  'jee-main-cuet-photo-signature-requirements': '/blog/jee-cuet-photo-guide.webp',
  'how-to-compress-pdf-to-100kb-without-losing-quality': '/blog/compress-pdf-100kb-guide.webp',
  'how-to-convert-webp-to-jpg-online-free': '/blog/image-compression.webp',
  'how-to-compress-pdf-to-1mb-without-losing-quality': '/blog/compress-pdf-100kb-guide.webp',
  'how-to-compress-pdf-to-50kb-online': '/blog/compress-pdf-100kb-guide.webp',
  'how-to-combine-10th-and-12th-marksheets-into-one-pdf-under-500kb': '/blog/pdf-merge.webp',
  'how-to-mask-aadhaar-card-online-offline-protect-privacy': '/blog/aadhaar-card-print.webp',
  'ctet-photo-and-signature-size-guidelines-2026': '/blog/exam-guide.webp',
  'how-to-create-printable-habit-tracker-planner-pdf': '/blog/pdf-compression.webp',
  'how-to-convert-pdf-to-excel-spreadsheet-free': '/blog/pdf-to-excel-guide.webp',
  'upsc-prelims-2026-exam-date-otr-registration-result-guide': '/blog/upsc-prelims-2026-guide.webp',
  'rrb-group-d-exam-date-2026-ntpc-apply-result-guide': '/blog/rrb-ntpc-group-d-guide.webp',
  'rrb-ntpc-photo-signature-guidelines-2026': '/blog/rrb-ntpc-group-d-guide.webp',
  'ssc-cgl-photo-signature-upload-rules-2026': '/blog/exam-guide.webp',
  'how-to-split-pdf-pages-online-free-privately': '/blog/pdf-merge.webp',
  'maharashtra-7-12-digital-satbara-utara-guide': '/blog/maharashtra-7-12-digital-satbara-guide.webp',
  'indian-army-agniveer-result-photo-guidelines-2026': '/blog/indian-army-agniveer-2026-guide.webp',
  'eway-bill-login-gst-portal-rules-pdf-download-guide': '/blog/eway-bill-guide.webp',
  'uppcl-view-bill-apdcl-bill-online-check-download-guide': '/blog/uppcl-apdcl-electricity-bill-guide.webp',
};

function preferWebpImage(imagePath) {
  if (!imagePath) return '/blog/pdf-compression.webp';
  if (/\.(jpg|jpeg|png)$/i.test(imagePath) && imagePath.startsWith('/')) {
    const webpCandidate = imagePath.replace(/\.(jpg|jpeg|png)$/i, '.webp');
    if (fs.existsSync(path.join(ROOT, 'public', webpCandidate))) {
      return webpCandidate;
    }
  }
  return imagePath;
}

function getMobileHeroImage(imagePath) {
  if (!imagePath || !imagePath.startsWith('/') || !imagePath.endsWith('.webp') || imagePath.endsWith('-800w.webp')) {
    return undefined;
  }
  const mobileCandidate = imagePath.replace(/\.webp$/, '-800w.webp');
  if (fs.existsSync(path.join(ROOT, 'public', mobileCandidate))) {
    return mobileCandidate;
  }
  return undefined;
}

function stripDuplicateHeroImage(content, heroImage) {
  if (!heroImage) return content;
  const heroStem = heroImage.replace(/\.(jpg|jpeg|png|webp)$/i, '');
  let stripped = false;
  return content.replace(/!\[[^\]]*\]\(([^)]+)\)[ \t]*\n?/g, (fullMatch, src) => {
    if (stripped) return fullMatch;
    const cleanSrc = String(src).trim().replace(/\.(jpg|jpeg|png|webp)$/i, '');
    if (cleanSrc === heroStem) {
      stripped = true;
      return '';
    }
    return fullMatch;
  });
}

function extractFaqsFromContent(content) {
  const faqs = [];
  const parts = content.split(/## [^a-zA-Z\n]*(?:Frequently Asked Questions|FAQ)/i);
  if (parts.length < 2) return faqs;

  const faqSection = parts[1].split(/\n## |\n---/)[0];
  const blocks = faqSection.split(/### /g).slice(1);

  for (const block of blocks) {
    const lines = block.trim().split('\n');
    const q = lines[0].replace(/[*#]/g, '').trim();
    let a = lines.slice(1).join(' ').trim();
    a = a
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_#`]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (q && a) {
      faqs.push({ q, a });
    }
  }
  return faqs;
}

if (!fs.existsSync(BLOG_DIRECTORY)) {
  console.error(`Missing blog directory at ${BLOG_DIRECTORY}`);
  process.exit(1);
}

const mdxFiles = fs
  .readdirSync(BLOG_DIRECTORY)
  .filter((f) => f.endsWith('.mdx'))
  .sort();

const posts = mdxFiles
  .map((fileName) => {
    const slug = fileName.replace(/\.mdx$/, '');
    const raw = fs.readFileSync(path.join(BLOG_DIRECTORY, fileName), 'utf8');
    const { data, content: rawContent } = matter(raw);
    const resolvedImage = preferWebpImage(data.image || DEFAULT_POST_IMAGES[slug] || '/blog/pdf-compression.webp');
    const mobileImage = getMobileHeroImage(resolvedImage);
    const content = stripDuplicateHeroImage(rawContent, resolvedImage);
    const stats = readingTime(content);
    const faqs = extractFaqsFromContent(content);

    return {
      slug,
      title: data.title || 'Untitled Post',
      ...(data.metaTitle ? { metaTitle: String(data.metaTitle) } : {}),
      description: data.description || '',
      date: data.date ? new Date(data.date).toISOString().split('T')[0] : '2026-12-08',
      tags: Array.isArray(data.tags) ? data.tags : [],
      readingTime: stats.text,
      content,
      tool: data.tool || null,
      image: resolvedImage,
      ...(mobileImage ? { mobileImage } : {}),
      faqs,
    };
  })
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

fs.writeFileSync(OUTPUT_PATH, JSON.stringify(posts));
console.log(`Generated ${posts.length} blog posts -> ${path.relative(ROOT, OUTPUT_PATH)}`);

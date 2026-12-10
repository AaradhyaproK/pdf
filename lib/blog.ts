import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import bundledPosts from './blog-data.generated.json';

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogPostSummary {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readingTime: string;
  tool: string | null;
  image?: string;
  mobileImage?: string;
}

export interface BlogPost extends BlogPostSummary {
  content: string;
  faqs?: BlogFaq[];
}

const BLOG_DIRECTORY = path.join(process.cwd(), 'content/blog');

const DEFAULT_POST_IMAGES: Record<string, string> = {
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

function preferWebpImage(imagePath: string): string {
  if (!imagePath) return '/blog/pdf-compression.webp';
  if (/\.(jpg|jpeg|png)$/i.test(imagePath) && imagePath.startsWith('/')) {
    const webpCandidate = imagePath.replace(/\.(jpg|jpeg|png)$/i, '.webp');
    if (fs.existsSync(path.join(process.cwd(), 'public', webpCandidate))) {
      return webpCandidate;
    }
  }
  return imagePath;
}

function getMobileHeroImage(imagePath: string): string | undefined {
  if (!imagePath || !imagePath.startsWith('/') || !imagePath.endsWith('.webp') || imagePath.endsWith('-800w.webp')) {
    return undefined;
  }
  const mobileCandidate = imagePath.replace(/\.webp$/, '-800w.webp');
  if (fs.existsSync(path.join(process.cwd(), 'public', mobileCandidate))) {
    return mobileCandidate;
  }
  return undefined;
}

function stripDuplicateHeroImage(content: string, heroImage: string): string {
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

// Helper function to extract FAQs for Google FAQPage Schema
export function extractFaqsFromContent(content: string): BlogFaq[] {
  const faqs: BlogFaq[] = [];
  const parts = content.split(/## [^a-zA-Z\n]*(?:Frequently Asked Questions|FAQ)/i);
  if (parts.length < 2) return faqs;

  // Only take content up to the next ## heading or horizontal rule divider
  const faqSection = parts[1].split(/\n## |\n---/)[0];
  const blocks = faqSection.split(/### /g).slice(1);

  blocks.forEach((block) => {
    const lines = block.trim().split('\n');
    const q = lines[0].replace(/[*#]/g, '').trim();
    let a = lines.slice(1).join(' ').trim();

    // Clean markdown formatting for Google Rich Results Schema
    a = a
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Convert [link text](url) -> link text
      .replace(/[*_#`]/g, '') // Strip markdown formatting symbols
      .replace(/\s+/g, ' ') // Collapse extra whitespace
      .trim();

    if (q && a) {
      faqs.push({ q, a });
    }
  });

  return faqs;
}

function getBundledPosts(): BlogPost[] {
  return bundledPosts as BlogPost[];
}

function hasFilesystemBlogDir(): boolean {
  try {
    return fs.existsSync(BLOG_DIRECTORY);
  } catch {
    return false;
  }
}

// Get static MDX posts from filesystem when available (Node dev/build), falling back to build-time JSON bundle on Workers/Edge runtimes
export function getAllPosts(): BlogPost[] {
  if (!hasFilesystemBlogDir()) {
    return getBundledPosts();
  }

  try {
    const fileNames = fs.readdirSync(BLOG_DIRECTORY);
    const mdxFiles = fileNames.filter((fileName) => fileName.endsWith('.mdx'));
    if (mdxFiles.length === 0) {
      return getBundledPosts();
    }

    const posts = mdxFiles
      .map((fileName) => {
        const slug = fileName.replace(/\.mdx$/, '');
        return getPostBySlug(slug);
      })
      .filter((post): post is BlogPost => post !== null);

    if (posts.length === 0) {
      return getBundledPosts();
    }

    // Sort descending by date
    return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch {
    return getBundledPosts();
  }
}

// Lightweight list summary without heavy full MDX content for index & homepage cards
export function getAllPostSummaries(): BlogPostSummary[] {
  return getAllPosts().map(({ content: _c, faqs: _f, ...summary }) => summary);
}

export function getPostBySlug(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(BLOG_DIRECTORY, `${slug}.mdx`);
    if (!fs.existsSync(fullPath)) {
      return getBundledPosts().find((p) => p.slug === slug) ?? null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content: rawContent } = matter(fileContents);
    const resolvedImage = preferWebpImage(data.image || DEFAULT_POST_IMAGES[slug] || '/blog/pdf-compression.webp');
    const mobileImage = getMobileHeroImage(resolvedImage);
    const content = stripDuplicateHeroImage(rawContent, resolvedImage);
    const stats = readingTime(content);
    const faqs = extractFaqsFromContent(content);

    return {
      slug,
      title: data.title || 'Untitled Post',
      description: data.description || '',
      date: data.date ? new Date(data.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      tags: Array.isArray(data.tags) ? data.tags : [],
      readingTime: stats.text,
      content,
      tool: data.tool || null,
      image: resolvedImage,
      mobileImage,
      faqs,
    };
  } catch (error) {
    const fallback = getBundledPosts().find((p) => p.slug === slug);
    if (fallback) return fallback;
    console.error(`Error reading blog post ${slug}:`, error);
    return null;
  }
}

// Stub functions for backward compatibility (Static SSG posts only, Zero Firebase)
export async function getFirestorePosts(): Promise<BlogPost[]> {
  return [];
}

export async function saveBlogPostToFirestore(_post: BlogPost): Promise<void> {
  // Static content only
}

export async function deleteBlogPostFromFirestore(_slug: string): Promise<void> {
  // Static content only
}

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

const ROOT = process.cwd();
const BLOG_DIRECTORY = path.join(ROOT, 'content/blog');
const OUTPUT_PATH = path.join(ROOT, 'lib/blog-data.generated.json');

const DEFAULT_POST_IMAGES = {
  'jpg-to-pdf-guide': '/blog/jpg-to-pdf.webp',
  'word-to-apple-pages-guide': '/blog/pdf-to-word.webp',
  'passport-size-photo-maker-guide': '/blog/passport-maker.webp',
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
      ...(data.editorial === true ? { editorial: true } : {}),
      ...(data.metaTitle ? { metaTitle: String(data.metaTitle) } : {}),
      description: data.description || '',
      ...(data.updated ? { updated: new Date(data.updated).toISOString().split('T')[0] } : {}),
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

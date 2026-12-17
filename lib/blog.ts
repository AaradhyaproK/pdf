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
  metaTitle?: string;
  editorial?: boolean;
  description: string;
  date: string;
  updated?: string;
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
  'jpg-to-pdf-guide': '/blog/jpg-to-pdf.webp',
  'word-to-apple-pages-guide': '/blog/pdf-to-word.webp',
  'passport-size-photo-maker-guide': '/blog/passport-maker.webp',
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

// Extract question and answer text from the visible guide section.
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

    // Match the rendered text without Markdown formatting.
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
      ...(data.editorial === true ? { editorial: true } : {}),
      ...(data.metaTitle ? { metaTitle: String(data.metaTitle) } : {}),
      description: data.description || '',
      ...(data.updated ? { updated: new Date(data.updated).toISOString().split('T')[0] } : {}),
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

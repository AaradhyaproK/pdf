import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

/**
 * Generates responsive 800w mobile hero WebP variants (<38 KB target, min quality 58)
 * alongside existing 1200w blog hero images and homepage/blog hub banners.
 */
async function resize800(srcPath, outPath, targetBytes = 32 * 1024) {
  let q = 72;
  let buf = await sharp(srcPath).resize({ width: 800, withoutEnlargement: true }).webp({ quality: q }).toBuffer();
  while (buf.length > targetBytes && q > 58) {
    q -= 4;
    buf = await sharp(srcPath).resize({ width: 800, withoutEnlargement: true }).webp({ quality: q }).toBuffer();
  }
  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, q };
}

async function run() {
  const blogDir = path.join(process.cwd(), 'public', 'blog');
  const blogWebps = fs.readdirSync(blogDir).filter((f) => f.endsWith('.webp') && !f.endsWith('-800w.webp'));

  for (const file of blogWebps) {
    const stem = file.replace(/\.webp$/, '');
    let src = path.join(blogDir, file);
    for (const ext of ['.png', '.jpg', '.jpeg']) {
      const candidate = path.join(blogDir, stem + ext);
      if (fs.existsSync(candidate)) {
        src = candidate;
        break;
      }
    }
    const out = path.join(blogDir, `${stem}-800w.webp`);
    const res = await resize800(src, out, 32 * 1024);
    console.log(`${out.replace(process.cwd() + '/', '')}: ${(res.bytes / 1024).toFixed(1)}KB (q=${res.q})`);
  }

  for (const [srcRel, outRel] of [
    ['public/bging.png', 'public/bging-800w.webp'],
    ['public/bg-blog.jpg', 'public/bg-blog-800w.webp'],
  ]) {
    const src = path.join(process.cwd(), srcRel);
    if (!fs.existsSync(src)) continue;
    const out = path.join(process.cwd(), outRel);
    const res = await resize800(src, out, 32 * 1024);
    console.log(`${outRel}: ${(res.bytes / 1024).toFixed(1)}KB (q=${res.q})`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

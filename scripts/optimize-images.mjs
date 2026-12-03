import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const PUBLIC_DIR = path.resolve('public');
const BLOG_DIR = path.join(PUBLIC_DIR, 'blog');
const MAX_WIDTH = 1200;
const MAX_BYTES = 150 * 1024; // 150 KB target

async function encodeWebpUnderLimit(inputBufferOrPath, maxWidth = MAX_WIDTH, maxBytes = MAX_BYTES) {
  const widths = [maxWidth, 1000, 900];
  const qualities = [80, 75, 70, 62, 55, 48];

  let bestBuffer = null;
  for (const width of widths) {
    for (const quality of qualities) {
      const buf = await sharp(inputBufferOrPath)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality, effort: 6 })
        .toBuffer();

      bestBuffer = buf;
      if (buf.byteLength <= maxBytes) {
        return { buffer: buf, widthUsed: width, qualityUsed: quality };
      }
    }
  }
  return { buffer: bestBuffer, widthUsed: widths.at(-1), qualityUsed: qualities.at(-1) };
}

async function encodeJpegUnderLimit(inputPath, maxWidth = 1024, maxBytes = MAX_BYTES) {
  const srcBuf = await fs.readFile(inputPath);
  const widths = [maxWidth, 850];
  const qualities = [78, 70, 62, 54];
  let best = srcBuf;
  for (const width of widths) {
    for (const quality of qualities) {
      const buf = await sharp(srcBuf)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .jpeg({ quality, mozjpeg: true })
        .toBuffer();
      best = buf;
      if (buf.byteLength <= maxBytes) return buf;
    }
  }
  return best;
}

async function run() {
  const results = [];
  const entries = await fs.readdir(BLOG_DIR);
  const jpgFiles = entries.filter((f) => /\.(jpg|jpeg|png)$/i.test(f)).sort();

  for (const file of jpgFiles) {
    const srcPath = path.join(BLOG_DIR, file);
    const stem = file.replace(/\.(jpg|jpeg|png)$/i, '');
    const destPath = path.join(BLOG_DIR, `${stem}.webp`);

    const srcStat = await fs.stat(srcPath);
    let existingWebpSize = null;
    try {
      const wStat = await fs.stat(destPath);
      existingWebpSize = wStat.size;
    } catch {
      existingWebpSize = null;
    }

    const { buffer, qualityUsed, widthUsed } = await encodeWebpUnderLimit(srcPath);

    // Keep an already-valid smaller .webp only if it is <= MAX_BYTES AND <= newly encoded size
    if (existingWebpSize !== null && existingWebpSize <= MAX_BYTES && existingWebpSize <= buffer.byteLength) {
      results.push({
        source: `blog/${file}`,
        output: `blog/${stem}.webp`,
        sourceKB: +(srcStat.size / 1024).toFixed(1),
        outputKB: +(existingWebpSize / 1024).toFixed(1),
        savedKB: +((srcStat.size - existingWebpSize) / 1024).toFixed(1),
        note: 'kept existing <=150KB webp',
      });
      continue;
    }

    await fs.writeFile(destPath, buffer);
    results.push({
      source: `blog/${file}`,
      output: `blog/${stem}.webp`,
      sourceKB: +(srcStat.size / 1024).toFixed(1),
      outputKB: +(buffer.byteLength / 1024).toFixed(1),
      savedKB: +((srcStat.size - buffer.byteLength) / 1024).toFixed(1),
      note: `w<=${widthUsed}, q=${qualityUsed}`,
    });
  }

  // Also check any standalone .webp files in public/blog/ that exceed MAX_BYTES (e.g. without a .jpg source)
  const webpFiles = entries.filter((f) => /\.webp$/i.test(f)).sort();
  for (const file of webpFiles) {
    const webpPath = path.join(BLOG_DIR, file);
    const stat = await fs.stat(webpPath);
    if (stat.size > MAX_BYTES) {
      const srcBuf = await fs.readFile(webpPath);
      const { buffer, qualityUsed, widthUsed } = await encodeWebpUnderLimit(srcBuf);
      await fs.writeFile(webpPath, buffer);
      results.push({
        source: `blog/${file} (oversized)`,
        output: `blog/${file}`,
        sourceKB: +(stat.size / 1024).toFixed(1),
        outputKB: +(buffer.byteLength / 1024).toFixed(1),
        savedKB: +((stat.size - buffer.byteLength) / 1024).toFixed(1),
        note: `recompressed w<=${widthUsed}, q=${qualityUsed}`,
      });
    }
  }

  // Compress public/bging.png -> public/bging.webp
  const bgingPngPath = path.join(PUBLIC_DIR, 'bging.png');
  const bgingWebpPath = path.join(PUBLIC_DIR, 'bging.webp');
  try {
    const pngStat = await fs.stat(bgingPngPath);
    const { buffer, qualityUsed, widthUsed } = await encodeWebpUnderLimit(bgingPngPath);
    let existingSize = Infinity;
    try {
      existingSize = (await fs.stat(bgingWebpPath)).size;
    } catch {}
    // Only overwrite if existing doesn't exist, is > MAX_BYTES, or new buffer is smaller
    if (existingSize === Infinity || existingSize > MAX_BYTES || buffer.byteLength < existingSize) {
      await fs.writeFile(bgingWebpPath, buffer);
      results.push({
        source: 'bging.png',
        output: 'bging.webp',
        sourceKB: +(pngStat.size / 1024).toFixed(1),
        outputKB: +(buffer.byteLength / 1024).toFixed(1),
        savedKB: +((pngStat.size - buffer.byteLength) / 1024).toFixed(1),
        note: `w<=${widthUsed}, q=${qualityUsed}`,
      });
    } else {
      results.push({
        source: 'bging.png',
        output: 'bging.webp',
        sourceKB: +(pngStat.size / 1024).toFixed(1),
        outputKB: +(existingSize / 1024).toFixed(1),
        savedKB: +((pngStat.size - existingSize) / 1024).toFixed(1),
        note: 'existing bging.webp already smaller',
      });
    }
  } catch (err) {
    console.warn('Skipping bging.png:', err.message);
  }

  // Compress public/ad-poster.jpg -> public/ad-poster.webp and compress ad-poster.jpg <150KB
  const adPosterPath = path.join(PUBLIC_DIR, 'ad-poster.jpg');
  const adPosterWebpPath = path.join(PUBLIC_DIR, 'ad-poster.webp');
  try {
    const adStat = await fs.stat(adPosterPath);
    const { buffer, qualityUsed, widthUsed } = await encodeWebpUnderLimit(adPosterPath);
    await fs.writeFile(adPosterWebpPath, buffer);
    const compressedJpg = await encodeJpegUnderLimit(adPosterPath);
    await fs.writeFile(adPosterPath, compressedJpg);
    results.push({
      source: 'ad-poster.jpg',
      output: 'ad-poster.webp (+ad-poster.jpg)',
      sourceKB: +(adStat.size / 1024).toFixed(1),
      outputKB: +(buffer.byteLength / 1024).toFixed(1),
      savedKB: +((adStat.size - buffer.byteLength) / 1024).toFixed(1),
      note: `webp w<=${widthUsed}, q=${qualityUsed}; jpg=${(compressedJpg.byteLength / 1024).toFixed(1)}KB`,
    });
  } catch (err) {
    console.warn('Skipping ad-poster.jpg:', err.message);
  }

  // Compress public/filezenith-logo.png -> resized max 192w lossless palette PNG
  const logoPath = path.join(PUBLIC_DIR, 'filezenith-logo.png');
  try {
    const logoStat = await fs.stat(logoPath);
    const logoBuf = await sharp(logoPath)
      .resize({ width: 192, withoutEnlargement: true })
      .png({ palette: true, compressionLevel: 9, quality: 85 })
      .toBuffer();
    if (logoBuf.byteLength < logoStat.size) {
      await fs.writeFile(logoPath, logoBuf);
      results.push({
        source: 'filezenith-logo.png',
        output: 'filezenith-logo.png',
        sourceKB: +(logoStat.size / 1024).toFixed(1),
        outputKB: +(logoBuf.byteLength / 1024).toFixed(1),
        savedKB: +((logoStat.size - logoBuf.byteLength) / 1024).toFixed(1),
        note: 'w<=192 palette png',
      });
    }
  } catch (err) {
    console.warn('Skipping filezenith-logo.png:', err.message);
  }

  console.table(results);
  const totalSrcKB = results.reduce((acc, r) => acc + r.sourceKB, 0);
  const totalOutKB = results.reduce((acc, r) => acc + r.outputKB, 0);
  console.log(
    `\nProcessed ${results.length} assets: ${totalSrcKB.toFixed(1)} KB -> ${totalOutKB.toFixed(1)} KB (Saved ${(totalSrcKB - totalOutKB).toFixed(1)} KB)`
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

import { NextRequest } from 'next/server';

export const runtime = 'nodejs';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wrapLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (words.length > 0 && lines.length === maxLines) {
    const joined = lines.join(' ');
    if (joined.length < text.trim().length) {
      lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S{1,4}$/, '') + '...';
    }
  }
  return lines.length ? lines : [text.slice(0, maxChars)];
}

/**
 * Ultra-fast zero-WASM SVG Open Graph image endpoint (<1ms CPU on Cloudflare Workers).
 * Eliminates next/og Satori/Resvg Worker exceededResources (503) crashes.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawTitle = (searchParams.get('title') || 'Free PDF, Image & Office Tools Online').slice(0, 90);
  const rawCategory = (searchParams.get('category') || 'Browser Tools').slice(0, 40);
  const rawDesc = (searchParams.get('desc') || '100% browser-based workflows. No account, no watermarks.').slice(0, 150);
  const rawBadge = (searchParams.get('badge') || 'No Upload Needed').slice(0, 32);

  const titleLines = wrapLines(rawTitle, 32, 2);
  const descLines = wrapLines(rawDesc, 68, 2);

  const titleSvg = titleLines
    .map(
      (line, idx) =>
        `<text x="72" y="${265 + idx * 66}" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif" font-size="52" font-weight="800" fill="#f8fafc" letter-spacing="-1">${escapeXml(line)}</text>`
    )
    .join('');

  const descSvg = descLines
    .map(
      (line, idx) =>
        `<text x="72" y="${418 + idx * 34}" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif" font-size="24" font-weight="500" fill="#94a3b8">${escapeXml(line)}</text>`
    )
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d172a"/>
      <stop offset="100%" stop-color="#132544"/>
    </linearGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#205ded"/>
      <stop offset="100%" stop-color="#3b82f6"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="180" cy="120" r="220" fill="#205ded" opacity="0.14"/>
  <circle cx="1040" cy="520" r="240" fill="#07866f" opacity="0.12"/>
  <rect x="72" y="64" width="52" height="52" rx="14" fill="url(#brand)"/>
  <path d="M98 78 L82 86 L98 94 L114 86 Z M82 98 L98 106 L114 98" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="142" y="99" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif" font-size="32" font-weight="800" fill="#ffffff" letter-spacing="-0.8">FileZenith</text>
  <rect x="910" y="68" width="218" height="44" rx="22" fill="#1e3a6e" stroke="#3b82f6" stroke-opacity="0.4"/>
  <text x="1019" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#dbeafe">${escapeXml(rawCategory)}</text>
  <circle cx="80" cy="184" r="6" fill="#34d399"/>
  <text x="98" y="190" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif" font-size="17" font-weight="700" fill="#34d399" letter-spacing="1">${escapeXml(rawBadge.toUpperCase())}</text>
  ${titleSvg}
  ${descSvg}
  <line x1="72" y1="530" x2="1128" y2="530" stroke="#94a3b8" stroke-opacity="0.2"/>
  <text x="72" y="572" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif" font-size="18" font-weight="600" fill="#cbd5e1">Local Browser Processing  ·  No Sign-Up  ·  No Watermarks</text>
  <text x="1128" y="572" text-anchor="end" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif" font-size="20" font-weight="800" fill="#60a5fa">www.filezenith.com</text>
</svg>`;

  return new Response(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=2592000, stale-while-revalidate=86400',
    },
  });
}

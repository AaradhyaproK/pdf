import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const GONE_410_PATHS = new Set<string>([
  '/pdf/habit-tracker-planner',
  '/image/color-palette-extractor',
  '/image/polaroid-maker',
  '/image/greeting-card-maker',
  '/social/youtube-tag-extractor',
  '/social/youtube-thumbnail-downloader',
  '/social/whatsapp-direct-chat',
  '/social/instagram-caption-copier',
  '/social/youtube-downloader',
  '/social/youtube-shorts-downloader',
  '/social/twitter-downloader',
  '/social/linkedin-downloader',
  '/social/instagram-downloader',
  '/social/instagram-reels-downloader',
  '/utility/base64',
  '/utility/bike-emi-calculator',
  '/utility/bmi-calculator',
  '/utility/case-converter',
  '/utility/cgpa-to-percentage',
  '/utility/coin-flip',
  '/utility/dice-roller',
  '/utility/roll-the-dice',
  '/utility/electricity-bill-calculator',
  '/utility/emi-calculator',
  '/utility/epf-calculator',
  '/utility/excel-to-numbers',
  '/utility/fancy-text-generator',
  '/utility/glassmorphism-generator',
  '/utility/gst-calculator',
  '/utility/hash-generator',
  '/utility/income-tax-calculator',
  '/utility/json-formatter',
  '/utility/keynote-to-powerpoint',
  '/utility/love-calculator',
  '/utility/markdown-editor',
  '/utility/number-to-words',
  '/utility/password-generator',
  '/utility/percentage-calculator',
  '/utility/pomodoro-timer',
  '/utility/qr-generator',
  '/utility/random-number-picker',
  '/utility/salary-calculator',
  '/utility/sip-calculator',
  '/utility/spin-the-wheel',
  '/utility/step-up-sip-calculator',
  '/utility/text-repeater',
  '/utility/text-to-speech',
  '/utility/typing-speed-test',
  '/utility/url-encoder-decoder',
  '/utility/word-counter',
  '/utility/word-to-pages',
  '/blog/ctc-to-in-hand-salary-calculator-guide',
  '/blog/old-vs-new-tax-regime-calculator-guide',
  '/blog/income-tax-slabs-fy-2025-26',
  '/blog/emi-calculator-guide',
  '/blog/how-to-calculate-sip-returns-wealth-guide',
  '/blog/how-to-calculate-electricity-bill-from-meter-reading',
  '/blog/uppcl-view-bill-apdcl-bill-online-check-download-guide',
  '/blog/how-to-create-printable-habit-tracker-planner-pdf',
  '/guides/ctc-to-in-hand-salary-calculator-guide',
  '/guides/old-vs-new-tax-regime-calculator-guide',
  '/guides/emi-calculator-guide',
  '/guides/how-to-calculate-sip-returns-wealth-guide',
  '/guides/how-to-calculate-electricity-bill-from-meter-reading',
]);

export function proxy(request: NextRequest) {
  const rawHost = (request.headers.get('host') || request.nextUrl.host || '')
    .split(':')[0]
    .toLowerCase();

  // Enforce 301 canonical redirect from apex domain and *.workers.dev previews
  const isNonWww = rawHost === 'filezenith.com';
  const isWorkersDev = rawHost.endsWith('.workers.dev');

  if (isNonWww || isWorkersDev) {
    const url = request.nextUrl.clone();
    url.protocol = 'https:';
    url.host = 'www.filezenith.com';
    url.port = '';

    const isAdsTxt =
      isNonWww && (url.pathname === '/ads.txt' || url.pathname === '/app-ads.txt');

    if (!isAdsTxt) {
      return NextResponse.redirect(url, 301);
    }
  }

  const normalizedPath =
    request.nextUrl.pathname.length > 1
      ? request.nextUrl.pathname.replace(/\/+$/, '')
      : request.nextUrl.pathname;

  if (GONE_410_PATHS.has(normalizedPath)) {
    return new NextResponse(
      '410 Gone — This page has been permanently removed.',
      {
        status: 410,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
          'Cache-Control': 'public, max-age=86400, s-maxage=86400',
        },
      }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff|woff2|ttf|eot|mjs|wasm|json|css|js)$).*)',
  ],
};

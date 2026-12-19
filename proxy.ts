import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const GONE_410_PREFIXES = ['/hi', '/mr', '/presets/'];

const GONE_410_PATHS = new Set<string>([
  '/csc-cyber-cafe-tools',
  '/govt-job-tools',
  '/pdf/mask-aadhaar',
  '/tools/aadhaar-card-print',
  '/tools/pan-card-photo-resizer',
  '/tools/ssc-photo-resizer',
  '/tools/upsc-photo-resizer',
  '/tools/ibps-sbi-photo-resizer',
  '/tools/rrb-railway-photo-resizer',
  '/tools/neet-photo-resizer',
  '/tools/jee-cuet-photo-resizer',
  '/tools/photo-name-date-generator',
  '/tools/railway-rrb-photo-resizer',
  '/tools/ibps-photo-resizer',
  '/tools/sbi-po-photo-resizer',
  '/tools/ssc-cgl-photo-signature-resizer',
  '/tools/upsc-otr-photo-resizer',
  '/tools/jee-photo-resizer',
  '/tools/cuet-photo-resizer',
  '/tools/ctet-photo-signature-resizer',
  '/tools/bpsc-photo-resizer',
  '/tools/mpsc-photo-resizer',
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
  '/tools/cgpa-to-percentage',
  '/calculators/cgpa-to-percentage',
  '/blog/cgpa-to-percentage-conversion-guide',
  '/guides/cgpa-to-percentage-conversion-guide',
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
  // Retired Aadhaar, exam & financial blogs
  '/blog/aadhaar-card-print-size-guide',
  '/blog/how-to-mask-aadhaar-card-online-offline-protect-privacy',
  '/blog/ibps-sbi-po-photo-signature-guidelines',
  '/blog/jee-main-cuet-photo-signature-requirements',
  '/blog/pan-card-photo-and-signature-size-guidelines-2026',
  '/blog/rrb-ntpc-photo-signature-guidelines-2026',
  '/blog/ssc-gd-constable-photo-signature-resizer-guide-2026',
  '/blog/ctet-photo-and-signature-size-guidelines-2026',
  '/blog/neet-photo-size-requirements',
  '/blog/rrb-photo-size-requirements',
  '/blog/ssc-cgl-photo-signature-upload-rules-2026',
  '/blog/ssc-photo-size-requirements',
  '/blog/upsc-photo-size-requirements',
  '/blog/how-to-resize-photo-for-online-application',
  '/blog/maharashtra-7-12-digital-satbara-utara-guide',
  '/blog/indian-army-agniveer-result-photo-guidelines-2026',
  '/blog/rrb-group-d-exam-date-2026-ntpc-apply-result-guide',
  '/blog/upsc-prelims-2026-exam-date-otr-registration-result-guide',
  '/blog/ctc-to-in-hand-salary-calculator-guide',
  '/blog/old-vs-new-tax-regime-calculator-guide',
  '/blog/income-tax-slabs-fy-2025-26',
  '/blog/emi-calculator-guide',
  '/blog/how-to-calculate-sip-returns-wealth-guide',
  '/blog/how-to-calculate-electricity-bill-from-meter-reading',
  '/blog/uppcl-view-bill-apdcl-bill-online-check-download-guide',
  '/blog/how-to-create-printable-habit-tracker-planner-pdf',
  '/guides/aadhaar-card-print-size-guide',
  '/guides/how-to-mask-aadhaar-card-online-offline-protect-privacy',
  '/guides/ibps-sbi-po-photo-signature-guidelines',
  '/guides/jee-main-cuet-photo-signature-requirements',
  '/guides/pan-card-photo-and-signature-size-guidelines-2026',
  '/guides/rrb-ntpc-photo-signature-guidelines-2026',
  '/guides/ssc-gd-constable-photo-signature-resizer-guide-2026',
  '/guides/ctet-photo-and-signature-size-guidelines-2026',
  '/guides/neet-photo-size-requirements',
  '/guides/rrb-photo-size-requirements',
  '/guides/ssc-cgl-photo-signature-upload-rules-2026',
  '/guides/ssc-photo-size-requirements',
  '/guides/upsc-photo-size-requirements',
  '/guides/how-to-resize-photo-for-online-application',
  '/guides/maharashtra-7-12-digital-satbara-utara-guide',
  '/guides/indian-army-agniveer-result-photo-guidelines-2026',
  '/guides/rrb-group-d-exam-date-2026-ntpc-apply-result-guide',
  '/guides/upsc-prelims-2026-exam-date-otr-registration-result-guide',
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

  const isGonePrefix = GONE_410_PREFIXES.some(
    (prefix) => normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`) || (prefix.endsWith('/') && normalizedPath.startsWith(prefix))
  );

  if (GONE_410_PATHS.has(normalizedPath) || isGonePrefix) {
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

import type { NextConfig } from "next";

const PRUNED_BLOG_REDIRECTS: Array<{ source: string; destination: string }> = [
  { source: 'age-calculator-india', destination: '/utility/age-calculator' },
  { source: 'cgpa-to-percentage-conversion-guide', destination: '/pdf/combine-marksheets' },
  { source: 'compress-pdf-without-losing-quality', destination: '/pdf/compress' },
  { source: 'ctet-photo-and-signature-size-guidelines-2026', destination: '/govt-job-tools' },
  { source: 'how-to-combine-10th-and-12th-marksheets-into-one-pdf-under-500kb', destination: '/pdf/combine-marksheets' },
  { source: 'how-to-compress-image-to-100kb', destination: '/image/compress' },
  { source: 'how-to-compress-image-to-20kb', destination: '/image/compress-to-20kb' },
  { source: 'how-to-compress-image-to-50kb', destination: '/image/compress-to-50kb' },
  { source: 'how-to-compress-pdf-to-100kb-without-losing-quality', destination: '/pdf/compress-to-100kb' },
  { source: 'how-to-compress-pdf-to-1mb-without-losing-quality', destination: '/pdf/compress' },
  { source: 'how-to-compress-pdf-to-200kb-online', destination: '/pdf/compress-to-200kb' },
  { source: 'how-to-compress-pdf-to-50kb-online', destination: '/pdf/compress' },
  { source: 'how-to-convert-heic-to-jpg-free', destination: '/image/convert-heic' },
  { source: 'how-to-convert-jpg-to-pdf-online', destination: '/image/pics-to-pdf' },
  { source: 'how-to-convert-pdf-to-excel-spreadsheet-free', destination: '/pdf/pdf-to-excel' },
  { source: 'how-to-convert-scanned-pdf-to-editable-word', destination: '/pdf/pdf-to-word' },
  { source: 'how-to-convert-webp-to-jpg-online-free', destination: '/image/webp-to-jpg' },
  { source: 'how-to-merge-pdf-files-free', destination: '/pdf/merge' },
  { source: 'how-to-reduce-image-size-without-losing-quality', destination: '/image/compress' },
  { source: 'how-to-remove-background-from-image-free', destination: '/image/remove-background' },
  { source: 'how-to-remove-password-from-pdf', destination: '/pdf/remove-password' },
  { source: 'how-to-resize-photo-for-online-application', destination: '/govt-job-tools' },
  { source: 'how-to-resize-signature-online', destination: '/tools/signature-resizer-10-to-20kb' },
  { source: 'how-to-split-pdf-pages-online-free-privately', destination: '/pdf/split' },
  { source: 'hra-rent-receipt-format-income-tax-exemption-guide', destination: '/utility/invoice-generator' },
  { source: 'jpeg-vs-png-for-online-forms', destination: '/image/png-to-jpg' },
  { source: 'neet-photo-size-requirements', destination: '/tools/neet-photo-resizer' },
  { source: 'photo-size-and-file-size-explained', destination: '/image/resize' },
  { source: 'rrb-photo-size-requirements', destination: '/blog/rrb-ntpc-photo-signature-guidelines-2026' },
  { source: 'ssc-cgl-photo-signature-upload-rules-2026', destination: '/blog/ssc-gd-constable-photo-signature-resizer-guide-2026' },
  { source: 'ssc-photo-size-requirements', destination: '/blog/ssc-gd-constable-photo-signature-resizer-guide-2026' },
  { source: 'upsc-photo-size-requirements', destination: '/tools/upsc-photo-resizer' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  transpilePackages: ["lucide-react"],
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "sonner"],
    globalNotFound: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
  },
  outputFileTracingExcludes: {
    '*': [
      'node_modules/@swc/core-linux-x64-gnu',
      'node_modules/@swc/core-linux-x64-musl',
      'node_modules/@esbuild',
      'node_modules/webpack',
      'node_modules/terser',
    ],
  },
  async headers() {
    return [
      {
        source: "/ads.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400, s-maxage=86400" },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
      {
        source: "/app-ads.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400, s-maxage=86400" },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400, s-maxage=86400" },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
      {
        source: "/llms-full.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400, s-maxage=86400" },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
      {
        source: "/.well-known/security.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400, s-maxage=86400" },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
      ...(process.env.NODE_ENV === "production"
        ? [
            {
              source: "/_next/static/:path*",
              headers: [
                { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
              ],
            },
          ]
        : []),
      {
        source: "/blog/:path*.webp",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|ico|gif|woff|woff2|ttf|eot|mp3|mp4)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:all*(wasm|mjs)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/",
        headers: [
          { key: "CDN-Cache-Control", value: "public, s-maxage=86400, stale-while-revalidate=604800" },
        ],
      },
      {
        source: "/blog/:path*",
        headers: [
          { key: "CDN-Cache-Control", value: "public, s-maxage=86400, stale-while-revalidate=604800" },
        ],
      },
      {
        source: "/(pdf|image|tools|utility|hi|mr|govt-job-tools|csc-cyber-cafe-tools|utility-tools|pdf-tools|image-tools|about|privacy|terms|security|data-processing|contact|sitemap)/:path*",
        headers: [
          { key: "CDN-Cache-Control", value: "public, s-maxage=86400, stale-while-revalidate=604800" },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // 1. Consolidated Hubs & Retired Meta Routes (1 hop)
      { source: '/calculators', destination: '/utility-tools', permanent: true },
      { source: '/private-file-tools', destination: '/security', permanent: true },
      { source: '/studio', destination: '/pdf-tools', permanent: true },
      { source: '/download-app', destination: '/', permanent: true },
      { source: '/affiliate-disclosure', destination: '/privacy', permanent: true },
      { source: '/editorial-policy', destination: '/about', permanent: true },

      // 2. PDF Consolidation (1 hop)
      { source: '/pdf/compress-to-50kb', destination: '/pdf/compress', permanent: true },
      { source: '/pdf/compress-to-300kb', destination: '/pdf/compress', permanent: true },
      { source: '/pdf/compress-to-500kb', destination: '/pdf/compress', permanent: true },
      { source: '/pdf/compress-to-1mb', destination: '/pdf/compress', permanent: true },
      { source: '/pdf/redact', destination: '/pdf/edit', permanent: true },
      { source: '/pdf/watermark', destination: '/pdf/edit', permanent: true },
      { source: '/pdf/page-numbers', destination: '/pdf/edit', permanent: true },

      // 3. Image Consolidation (1 hop)
      { source: '/image/compress-to-100kb', destination: '/image/compress', permanent: true },
      { source: '/image/visa-photo-maker', destination: '/image/passport-maker', permanent: true },
      { source: '/image/jpg-to-png', destination: '/image/png-to-jpg', permanent: true },
      { source: '/image/jpg-to-webp', destination: '/image/webp-to-jpg', permanent: true },
      { source: '/image/svg-converter', destination: '/image/png-to-jpg', permanent: true },
      { source: '/image/convert', destination: '/image/png-to-jpg', permanent: true },
      { source: '/image/heic-to-jpg', destination: '/image/convert-heic', permanent: true },
      { source: '/image/to-pdf', destination: '/image/pics-to-pdf', permanent: true },
      { source: '/image/png-to-pdf', destination: '/image/pics-to-pdf', permanent: true },
      { source: '/image/passport-photo-maker', destination: '/image/passport-maker', permanent: true },
      { source: '/image/resize-signature', destination: '/tools/signature-resizer-10-to-20kb', permanent: true },

      // 4. Exam & Portal Preset Consolidation (1 hop)
      { source: '/tools/railway-rrb-photo-resizer', destination: '/tools/rrb-railway-photo-resizer', permanent: true },
      { source: '/tools/ibps-photo-resizer', destination: '/tools/ibps-sbi-photo-resizer', permanent: true },
      { source: '/tools/sbi-po-photo-resizer', destination: '/tools/ibps-sbi-photo-resizer', permanent: true },
      { source: '/tools/ssc-cgl-photo-signature-resizer', destination: '/tools/ssc-photo-resizer', permanent: true },
      { source: '/tools/upsc-otr-photo-resizer', destination: '/tools/upsc-photo-resizer', permanent: true },
      { source: '/tools/jee-photo-resizer', destination: '/tools/jee-cuet-photo-resizer', permanent: true },
      { source: '/tools/cuet-photo-resizer', destination: '/tools/jee-cuet-photo-resizer', permanent: true },
      { source: '/tools/clean-black-white-signature', destination: '/tools/signature-resizer-10-to-20kb', permanent: true },
      { source: '/tools/gate-signature-resizer', destination: '/tools/signature-resizer-10-to-20kb', permanent: true },
      { source: '/tools/photo-signature-joiner', destination: '/tools/ibps-sbi-photo-resizer', permanent: true },
      { source: '/tools/ctet-photo-signature-resizer', destination: '/govt-job-tools', permanent: true },
      { source: '/tools/bpsc-photo-resizer', destination: '/govt-job-tools', permanent: true },
      { source: '/tools/mpsc-photo-resizer', destination: '/govt-job-tools', permanent: true },
      { source: '/tools/compress-image-to-20kb', destination: '/image/compress-to-20kb', permanent: true },
      { source: '/tools/pdf-to-excel', destination: '/pdf/pdf-to-excel', permanent: true },
      { source: '/tools/compress-image-to-50kb', destination: '/image/compress-to-50kb', permanent: true },
      { source: '/tools/compress-image-to-100kb', destination: '/image/compress', permanent: true },
      { source: '/tools/exam-age-calculator', destination: '/utility/age-calculator', permanent: true },
      { source: '/tools/cgpa-to-percentage', destination: '/pdf/combine-marksheets', permanent: true },
      { source: '/calculators/age-calculator', destination: '/utility/age-calculator', permanent: true },
      { source: '/calculators/cgpa-to-percentage', destination: '/pdf/combine-marksheets', permanent: true },

      // 5. Legacy Preset & Guide Aliases (explicit rules before wildcards to prevent 2-hop chains)
      { source: '/presets/ssc-pdf-200kb', destination: '/pdf/compress-to-200kb', permanent: true },
      { source: '/presets/upsc-pdf-300kb', destination: '/pdf/compress', permanent: true },
      { source: '/presets/clean-black-white-signature', destination: '/tools/signature-resizer-10-to-20kb', permanent: true },
      { source: '/presets/gate-signature-resizer', destination: '/tools/signature-resizer-10-to-20kb', permanent: true },
      { source: '/presets/photo-signature-joiner', destination: '/tools/ibps-sbi-photo-resizer', permanent: true },
      { source: '/presets/ctet-photo-signature-resizer', destination: '/govt-job-tools', permanent: true },
      { source: '/presets/bpsc-photo-resizer', destination: '/govt-job-tools', permanent: true },
      { source: '/presets/mpsc-photo-resizer', destination: '/govt-job-tools', permanent: true },
      { source: '/presets/railway-rrb-photo-resizer', destination: '/tools/rrb-railway-photo-resizer', permanent: true },
      { source: '/presets/ibps-photo-resizer', destination: '/tools/ibps-sbi-photo-resizer', permanent: true },
      { source: '/presets/sbi-po-photo-resizer', destination: '/tools/ibps-sbi-photo-resizer', permanent: true },
      { source: '/presets/ssc-cgl-photo-signature-resizer', destination: '/tools/ssc-photo-resizer', permanent: true },
      { source: '/presets/upsc-otr-photo-resizer', destination: '/tools/upsc-photo-resizer', permanent: true },
      { source: '/presets/jee-photo-resizer', destination: '/tools/jee-cuet-photo-resizer', permanent: true },
      { source: '/presets/cuet-photo-resizer', destination: '/tools/jee-cuet-photo-resizer', permanent: true },
      { source: '/presets/:slug', destination: '/tools/:slug', permanent: true },

      // 6. Legacy Regional Consolidated Marathi Stubs (1 hop)
      { source: '/mr/pdf-compress-200kb', destination: '/pdf/compress-to-200kb', permanent: true },
      { source: '/mr/pan-card-photo-resizer', destination: '/tools/pan-card-photo-resizer', permanent: true },
      { source: '/mr/signature-resizer-10-to-20kb', destination: '/tools/signature-resizer-10-to-20kb', permanent: true },

      // 7. Category Hub & Legal Aliases (1 hop)
      { source: '/pdf', destination: '/pdf-tools', permanent: true },
      { source: '/image', destination: '/image-tools', permanent: true },
      { source: '/utility', destination: '/utility-tools', permanent: true },
      { source: '/social', destination: '/image-tools', permanent: true },
      { source: '/ai-tools', destination: '/image-tools', permanent: true },
      { source: '/social-tools', destination: '/image-tools', permanent: true },
      { source: '/developer-tools', destination: '/utility-tools', permanent: true },
      { source: '/text-tools', destination: '/utility-tools', permanent: true },
      { source: '/productivity-tools', destination: '/utility-tools', permanent: true },
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/terms-of-service', destination: '/terms', permanent: true },
      { source: '/terms-and-conditions', destination: '/terms', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/guides', destination: '/blog', permanent: true },

      // 8. Pruned Duplicate Blogs -> Exact Tool or Guide Winners (both /blog/* and /guides/* before wildcard)
      ...PRUNED_BLOG_REDIRECTS.flatMap(({ source, destination }) => [
        { source: `/blog/${source}`, destination, permanent: true },
        { source: `/guides/${source}`, destination, permanent: true },
      ]),
      { source: '/blog/maharashtra-7-12-digital-satbara-utara-guide', destination: '/mr/satbara-utara-pdf', permanent: true },
      { source: '/guides/maharashtra-7-12-digital-satbara-utara-guide', destination: '/mr/satbara-utara-pdf', permanent: true },
      { source: '/blog/indian-army-agniveer-result-photo-guidelines-2026', destination: '/tools/ssc-photo-resizer', permanent: true },
      { source: '/guides/indian-army-agniveer-result-photo-guidelines-2026', destination: '/tools/ssc-photo-resizer', permanent: true },
      { source: '/blog/rrb-group-d-exam-date-2026-ntpc-apply-result-guide', destination: '/tools/rrb-railway-photo-resizer', permanent: true },
      { source: '/guides/rrb-group-d-exam-date-2026-ntpc-apply-result-guide', destination: '/tools/rrb-railway-photo-resizer', permanent: true },
      { source: '/blog/upsc-prelims-2026-exam-date-otr-registration-result-guide', destination: '/tools/upsc-photo-resizer', permanent: true },
      { source: '/guides/upsc-prelims-2026-exam-date-otr-registration-result-guide', destination: '/tools/upsc-photo-resizer', permanent: true },
      { source: '/blog/eway-bill-login-gst-portal-rules-pdf-download-guide', destination: '/pdf/compress-to-200kb', permanent: true },
      { source: '/guides/eway-bill-login-gst-portal-rules-pdf-download-guide', destination: '/pdf/compress-to-200kb', permanent: true },
      { source: '/guides/:slug', destination: '/blog/:slug', permanent: true },
    ];
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const PRUNED_BLOG_REDIRECTS: Array<{ source: string; destination: string }> = [
  { source: 'age-calculator-india', destination: '/utility/age-calculator' },
  { source: 'compress-pdf-without-losing-quality', destination: '/pdf/compress' },
  { source: 'how-to-combine-10th-and-12th-marksheets-into-one-pdf-under-500kb', destination: '/pdf/combine-marksheets' },
  { source: 'how-to-compress-image-to-100kb', destination: '/image/compress?target=100kb' },
  { source: 'how-to-compress-image-to-20kb', destination: '/image/compress-to-20kb' },
  { source: 'how-to-compress-image-to-50kb', destination: '/image/compress-to-50kb' },
  { source: 'how-to-compress-pdf-to-100kb-without-losing-quality', destination: '/pdf/compress-to-100kb' },
  { source: 'how-to-compress-pdf-to-1mb-without-losing-quality', destination: '/pdf/compress?target=1mb' },
  { source: 'how-to-compress-pdf-to-200kb-online', destination: '/pdf/compress-to-200kb' },
  { source: 'how-to-compress-pdf-to-50kb-online', destination: '/pdf/compress?target=50kb' },
  { source: 'how-to-convert-heic-to-jpg-free', destination: '/image/convert-heic' },
  { source: 'how-to-convert-jpg-to-pdf-online', destination: '/image/pics-to-pdf' },
  { source: 'how-to-convert-pdf-to-excel-spreadsheet-free', destination: '/pdf/pdf-to-excel' },
  { source: 'how-to-convert-scanned-pdf-to-editable-word', destination: '/pdf/pdf-to-word' },
  { source: 'how-to-convert-webp-to-jpg-online-free', destination: '/image/webp-to-jpg' },
  { source: 'how-to-merge-pdf-files-free', destination: '/pdf/merge' },
  { source: 'how-to-reduce-image-size-without-losing-quality', destination: '/image/compress' },
  { source: 'how-to-remove-background-from-image-free', destination: '/image/remove-background' },
  { source: 'how-to-remove-password-from-pdf', destination: '/pdf/remove-password' },
  { source: 'how-to-resize-signature-online', destination: '/tools/online-signature-maker' },
  { source: 'how-to-split-pdf-pages-online-free-privately', destination: '/pdf/split' },
  { source: 'hra-rent-receipt-format-income-tax-exemption-guide', destination: '/utility/invoice-generator' },
  { source: 'jpeg-vs-png-for-online-forms', destination: '/image/png-to-jpg' },
  { source: 'photo-size-and-file-size-explained', destination: '/blog/how-to-resize-photo-for-online-application' },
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
        // Require a dot before the extension so HTML routes such as /image/png-to-jpg are not immutable.
        source: "/:path*.:ext(svg|jpg|jpeg|png|webp|avif|ico|gif|woff|woff2|ttf|eot|mp3|mp4)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:path*.:ext(wasm|mjs)",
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
      { source: '/pdf/compress-to-50kb', destination: '/pdf/compress?target=50kb', permanent: true },
      { source: '/pdf/compress-to-300kb', destination: '/pdf/compress?target=300kb', permanent: true },
      { source: '/pdf/compress-to-500kb', destination: '/pdf/compress?target=500kb', permanent: true },
      { source: '/pdf/compress-to-1mb', destination: '/pdf/compress?target=1mb', permanent: true },
      { source: '/pdf/redact', destination: '/pdf/edit', permanent: true },
      { source: '/pdf/watermark', destination: '/pdf/edit', permanent: true },
      { source: '/pdf/page-numbers', destination: '/pdf/edit', permanent: true },
      { source: '/pdf/pdf-to-jpg', destination: '/pdf/to-image', permanent: true },

      // 3. Image Consolidation (1 hop)
      { source: '/image/compress-to-100kb', destination: '/image/compress?target=100kb', permanent: true },
      { source: '/image/visa-photo-maker', destination: '/image/passport-maker', permanent: true },
      { source: '/image/svg-converter', destination: '/image/png-to-jpg', permanent: true },
      { source: '/image/convert', destination: '/image/png-to-jpg', permanent: true },
      { source: '/image/heic-to-jpg', destination: '/image/convert-heic', permanent: true },
      { source: '/image/jpg-to-pdf', destination: '/image/pics-to-pdf', permanent: true },
      { source: '/image/to-pdf', destination: '/image/pics-to-pdf', permanent: true },
      { source: '/image/png-to-pdf', destination: '/image/pics-to-pdf', permanent: true },
      { source: '/image/passport-photo-maker', destination: '/image/passport-maker', permanent: true },
      { source: '/image/resize-signature', destination: '/tools/online-signature-maker', permanent: true },

      // These forms used to have separate resize screens. Keep only the shared
      // workflow and let applicants supply the current pixel and file limits.
      { source: '/tools/ssc-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/upsc-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/ibps-sbi-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/rrb-railway-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/neet-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/jee-cuet-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/railway-rrb-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/ibps-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/sbi-po-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/ssc-cgl-photo-signature-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/upsc-otr-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/jee-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/cuet-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/ctet-photo-signature-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/bpsc-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },
      { source: '/tools/mpsc-photo-resizer', destination: '/tools/exam-photo-resizer', permanent: true },

      // 4. Consolidated Tool Aliases (1 hop)
      { source: '/tools/signature-resizer-10-to-20kb', destination: '/tools/online-signature-maker', permanent: true },
      { source: '/tools/clean-black-white-signature', destination: '/tools/online-signature-maker', permanent: true },
      { source: '/tools/gate-signature-resizer', destination: '/tools/online-signature-maker', permanent: true },
      { source: '/tools/compress-image-to-20kb', destination: '/image/compress-to-20kb', permanent: true },
      { source: '/tools/pdf-to-excel', destination: '/pdf/pdf-to-excel', permanent: true },
      { source: '/tools/compress-image-to-50kb', destination: '/image/compress-to-50kb', permanent: true },
      { source: '/tools/compress-image-to-100kb', destination: '/image/compress?target=100kb', permanent: true },
      { source: '/tools/exam-age-calculator', destination: '/utility/age-calculator', permanent: true },
      { source: '/calculators/age-calculator', destination: '/utility/age-calculator', permanent: true },

      // 5. Legacy Preset Aliases pointing to surviving routes (1 hop)
      { source: '/presets/ssc-pdf-200kb', destination: '/pdf/compress-to-200kb', permanent: true },
      { source: '/presets/upsc-pdf-300kb', destination: '/pdf/compress?target=300kb', permanent: true },
      { source: '/presets/clean-black-white-signature', destination: '/tools/online-signature-maker', permanent: true },
      { source: '/presets/gate-signature-resizer', destination: '/tools/online-signature-maker', permanent: true },
      { source: '/presets/photo-signature-joiner', destination: '/tools/photo-signature-joiner', permanent: true },

      // 6. Legacy Regional Consolidated Stub pointing to surviving EN tool (1 hop)
      { source: '/mr/signature-resizer-10-to-20kb', destination: '/tools/online-signature-maker', permanent: true },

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
      { source: '/guides/how-to-resize-photo-for-online-application', destination: '/blog/how-to-resize-photo-for-online-application', permanent: true },

      // 8. Pruned Duplicate Blogs -> Exact Tool Winners (both /blog/* and /guides/*)
      ...PRUNED_BLOG_REDIRECTS.flatMap(({ source, destination }) => [
        { source: `/blog/${source}`, destination, permanent: true },
        { source: `/guides/${source}`, destination, permanent: true },
      ]),
      { source: '/blog/eway-bill-login-gst-portal-rules-pdf-download-guide', destination: '/pdf/compress-to-200kb', permanent: true },
      { source: '/guides/eway-bill-login-gst-portal-rules-pdf-download-guide', destination: '/pdf/compress-to-200kb', permanent: true },
    ];
  },
};

export default nextConfig;

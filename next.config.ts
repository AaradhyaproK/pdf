import type { NextConfig } from "next";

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
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=86400",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
      {
        source: "/app-ads.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=86400",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=86400",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
      {
        source: "/llms-full.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=86400",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
      {
        source: "/.well-known/security.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=86400",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
      ...(process.env.NODE_ENV === "production"
        ? [
            {
              source: "/_next/static/:path*",
              headers: [
                {
                  key: "Cache-Control",
                  value: "public, max-age=31536000, immutable",
                },
              ],
            },
          ]
        : []),
      {
        source: "/blog/:path*.webp",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|ico|gif|woff|woff2|ttf|eot|mp3|mp4)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:all*(wasm|mjs)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/",
        headers: [
          {
            key: "CDN-Cache-Control",
            value: "public, s-maxage=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/blog/:path*",
        headers: [
          {
            key: "CDN-Cache-Control",
            value: "public, s-maxage=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/pdf/compress-to-50kb',
        destination: '/pdf/compress',
        permanent: true,
      },

      // 3. Duplicate Exam & Portal Presets Consolidation
      {
        source: '/tools/railway-rrb-photo-resizer',
        destination: '/tools/rrb-railway-photo-resizer',
        permanent: true,
      },
      {
        source: '/tools/ibps-photo-resizer',
        destination: '/tools/ibps-sbi-photo-resizer',
        permanent: true,
      },
      {
        source: '/tools/sbi-po-photo-resizer',
        destination: '/tools/ibps-sbi-photo-resizer',
        permanent: true,
      },
      {
        source: '/tools/ssc-cgl-photo-signature-resizer',
        destination: '/tools/ssc-photo-resizer',
        permanent: true,
      },
      {
        source: '/tools/upsc-otr-photo-resizer',
        destination: '/tools/upsc-photo-resizer',
        permanent: true,
      },
      {
        source: '/tools/jee-photo-resizer',
        destination: '/tools/jee-cuet-photo-resizer',
        permanent: true,
      },
      {
        source: '/tools/cuet-photo-resizer',
        destination: '/tools/jee-cuet-photo-resizer',
        permanent: true,
      },

      // 4. Duplicate Novelty Tool
      {
        source: '/utility/roll-the-dice',
        destination: '/utility/dice-roller',
        permanent: true,
      },

      // 5. Category Hub Aliases
      {
        source: '/pdf',
        destination: '/pdf-tools',
        permanent: true,
      },
      {
        source: '/image',
        destination: '/image-tools',
        permanent: true,
      },
      {
        source: '/utility',
        destination: '/utility-tools',
        permanent: true,
      },
      {
        source: '/social',
        destination: '/image-tools',
        permanent: true,
      },
      {
        source: '/ai-tools',
        destination: '/image-tools',
        permanent: true,
      },
      {
        source: '/social-tools',
        destination: '/image-tools',
        permanent: true,
      },
      {
        source: '/developer-tools',
        destination: '/utility-tools',
        permanent: true,
      },
      {
        source: '/text-tools',
        destination: '/utility-tools',
        permanent: true,
      },
      {
        source: '/productivity-tools',
        destination: '/utility-tools',
        permanent: true,
      },

      // 6. Legacy & Established Site Redirects
      {
        source: '/image/heic-to-jpg',
        destination: '/image/convert-heic',
        permanent: true,
      },
      {
        source: '/image/to-pdf',
        destination: '/image/pics-to-pdf',
        permanent: true,
      },
      {
        source: '/image/png-to-pdf',
        destination: '/image/pics-to-pdf',
        permanent: true,
      },
      {
        source: '/image/passport-photo-maker',
        destination: '/image/passport-maker',
        permanent: true,
      },
      {
        source: '/image/resize-signature',
        destination: '/tools/signature-resizer-10-to-20kb',
        permanent: true,
      },
      {
        source: '/image/convert',
        destination: '/image/jpg-to-png',
        permanent: true,
      },
      {
        source: '/guides/:slug',
        destination: '/blog/:slug',
        permanent: true,
      },
      {
        source: '/guides',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/presets/ssc-pdf-200kb',
        destination: '/pdf/compress-to-200kb',
        permanent: true,
      },
      {
        source: '/presets/upsc-pdf-300kb',
        destination: '/pdf/compress-to-300kb',
        permanent: true,
      },
      {
        source: '/blog/income-tax-slabs-fy-2025-26',
        destination: '/blog/old-vs-new-tax-regime-calculator-guide',
        permanent: true,
      },
      {
        source: '/tools/compress-image-to-20kb',
        destination: '/image/compress-to-20kb',
        permanent: true,
      },
      {
        source: '/tools/pdf-to-excel',
        destination: '/pdf/pdf-to-excel',
        permanent: true,
      },
      {
        source: '/tools/compress-image-to-50kb',
        destination: '/image/compress-to-50kb',
        permanent: true,
      },
      {
        source: '/tools/compress-image-to-100kb',
        destination: '/image/compress-to-100kb',
        permanent: true,
      },
      {
        source: '/tools/exam-age-calculator',
        destination: '/utility/age-calculator',
        permanent: true,
      },
      {
        source: '/tools/cgpa-to-percentage',
        destination: '/utility/cgpa-to-percentage',
        permanent: true,
      },
      {
        source: '/calculators/age-calculator',
        destination: '/utility/age-calculator',
        permanent: true,
      },
      {
        source: '/calculators/cgpa-to-percentage',
        destination: '/utility/cgpa-to-percentage',
        permanent: true,
      },
      {
        source: '/utility/love-calculator',
        destination: '/image-tools',
        permanent: true,
      },
      {
        source: '/presets/:slug',
        destination: '/tools/:slug',
        permanent: true,
      },
      {
        source: '/privacy-policy',
        destination: '/privacy',
        permanent: true,
      },
      {
        source: '/terms-of-service',
        destination: '/terms',
        permanent: true,
      },
      {
        source: '/terms-and-conditions',
        destination: '/terms',
        permanent: true,
      },
      {
        source: '/contact-us',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/about-us',
        destination: '/about',
        permanent: true,
      },

      // 7. Retired Social Video Downloaders -> Image Tools Hub (1 hop, no chain)
      {
        source: '/social/youtube-downloader',
        destination: '/image-tools',
        permanent: true,
      },
      {
        source: '/social/youtube-shorts-downloader',
        destination: '/image-tools',
        permanent: true,
      },
      {
        source: '/social/twitter-downloader',
        destination: '/image-tools',
        permanent: true,
      },
      {
        source: '/social/linkedin-downloader',
        destination: '/image-tools',
        permanent: true,
      },
      {
        source: '/social/instagram-downloader',
        destination: '/image-tools',
        permanent: true,
      },
      {
        source: '/social/instagram-reels-downloader',
        destination: '/image-tools',
        permanent: true,
      },

      // 8. Pruned Clickbait / Off-Niche Portal Blogs -> Core Tool Hubs / Regional Pages (1 hop)
      {
        source: '/blog/maharashtra-7-12-digital-satbara-utara-guide',
        destination: '/mr/satbara-utara-pdf',
        permanent: true,
      },
      {
        source: '/blog/indian-army-agniveer-result-photo-guidelines-2026',
        destination: '/tools/ssc-photo-resizer',
        permanent: true,
      },
      {
        source: '/blog/rrb-group-d-exam-date-2026-ntpc-apply-result-guide',
        destination: '/tools/rrb-railway-photo-resizer',
        permanent: true,
      },
      {
        source: '/blog/upsc-prelims-2026-exam-date-otr-registration-result-guide',
        destination: '/tools/upsc-photo-resizer',
        permanent: true,
      },
      {
        source: '/blog/eway-bill-login-gst-portal-rules-pdf-download-guide',
        destination: '/pdf/compress-to-200kb',
        permanent: true,
      },
      {
        source: '/blog/uppcl-view-bill-apdcl-bill-online-check-download-guide',
        destination: '/utility/electricity-bill-calculator',
        permanent: true,
      },
      {
        source: '/blog/how-to-create-printable-habit-tracker-planner-pdf',
        destination: '/pdf-tools',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

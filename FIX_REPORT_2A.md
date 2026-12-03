# Phase 2A Report — Restore Indexing (`fix/seo-recovery-dec2026`)

**Branch:** `fix/seo-recovery-dec2026` (branched from `origin/main` at `24ce01a`)  
**Scope:** Phase 2A indexing, canonical, redirect, 404, robots, and sitemap fixes only (zero design or tool functionality changes).

---

## Summary of Fixes Implemented

### 1. Fixed `#hash` Internal Links & Restored Target Pages
- Replaced all internal `#hash` links across UI components, data registries, and 31 MDX blog posts:
  - `/pdf/compress#100kb` → `/pdf/compress-to-100kb`
  - `/pdf/compress#200kb` → `/pdf/compress-to-200kb`
  - `/pdf/compress#300kb` → `/pdf/compress-to-300kb`
  - `/pdf/compress#500kb` → `/pdf/compress-to-500kb`
  - `/pdf/compress#1mb` → `/pdf/compress-to-1mb`
  - `/image/compress#20kb` → `/image/compress-to-20kb`
  - `/image/compress#50kb` → `/image/compress-to-50kb`
  - `/image/compress#100kb` → `/image/compress-to-100kb`
  - `/tools/online-signature-maker#resize` → `/tools/signature-resizer-10-to-20kb`
  - `/tools/online-signature-maker#gate` → `/tools/gate-signature-resizer`
  - `/tools/online-signature-maker#clean` → `/tools/clean-black-white-signature`
  - `/tools/ssc-photo-resizer#cgl` → `/tools/ssc-photo-resizer`
  - `/tools/upsc-photo-resizer#otr` → `/tools/upsc-photo-resizer`
  - `/tools/jee-cuet-photo-resizer#jee` & `#cuet` → `/tools/jee-cuet-photo-resizer`
- Restored `/tools/signature-resizer-10-to-20kb`, `/tools/gate-signature-resizer`, and `/tools/clean-black-white-signature` as live `200 OK` pages by removing them from `CONSOLIDATED_PRESET_SLUGS` in [app/tools/[slug]/page.tsx](file:///Volumes/PortableSSD/Macfiles/pdf/app/tools/%5Bslug%5D/page.tsx), removing their redirect rules in [next.config.ts](file:///Volumes/PortableSSD/Macfiles/pdf/next.config.ts), and removing them from `REDIRECTED_SLUGS` in [app/sitemap.ts](file:///Volumes/PortableSSD/Macfiles/pdf/app/sitemap.ts).
- Also fixed duplicate React key collisions in [components/Navbar.tsx](file:///Volumes/PortableSSD/Macfiles/pdf/components/Navbar.tsx) (`key={tool.slug}` → `key={tool.id}`).
- Removed all 8 reverted target-KB compression entries and the 3 restored signature entries from [public/redirect-map.json](file:///Volumes/PortableSSD/Macfiles/pdf/public/redirect-map.json), stripped `#hash` fragments from remaining destinations, and added the 6 retired social downloader redirects.

### 2. Removed `noindex` from All Public Tools
- Emptied `NOINDEX_SLUGS` (`new Set<string>([])`) in [lib/seo-config.ts](file:///Volumes/PortableSSD/Macfiles/pdf/lib/seo-config.ts).
- Removed unused `NOINDEX_SLUGS` filtering from [components/MobileBottomNav.tsx](file:///Volumes/PortableSSD/Macfiles/pdf/components/MobileBottomNav.tsx).
- Verified `/utility/coin-flip`, `/utility/spin-the-wheel`, `/utility/random-number-picker`, `/utility/glassmorphism-generator`, and `/utility/dice-roller` emit `index, follow` in built HTML (`/utility/roll-the-dice` cleanly 308-redirects in 1 hop to `/utility/dice-roller`, which is indexable).
- Added explicit `robots: { index: false, follow: true }` metadata to [app/not-found.tsx](file:///Volumes/PortableSSD/Macfiles/pdf/app/not-found.tsx) only.

### 3. Eliminated Redirect Chains & Overlapping Route Files
- Removed overlapping redirect stub files where `next.config.ts` 308 permanent redirects are the single source of truth:
  - Deleted `app/pdf/page.tsx`, `app/image/page.tsx`, `app/utility/page.tsx`, `app/social/page.tsx`
  - Deleted `app/image/to-pdf/page.tsx`, `app/image/to-pdf/layout.tsx`, `app/image/png-to-pdf/page.tsx`, `app/image/png-to-pdf/layout.tsx`
  - Deleted `app/utility/roll-the-dice/page.tsx`
  - Deleted `app/guides/[slug]/page.tsx`
- Updated redirect destinations in [next.config.ts](file:///Volumes/PortableSSD/Macfiles/pdf/next.config.ts) to point directly to final `200 OK` URLs without `#hash` fragments (`/image/resize-signature` → `/tools/signature-resizer-10-to-20kb`, `/presets/ssc-pdf-200kb` → `/pdf/compress-to-200kb`, `/presets/upsc-pdf-300kb` → `/pdf/compress-to-300kb`, `/tools/compress-image-to-20kb|50kb|100kb` → `/image/compress-to-20kb|50kb|100kb`, `/tools/ssc-cgl-photo-signature-resizer` → `/tools/ssc-photo-resizer`, `/tools/upsc-otr-photo-resizer` → `/tools/upsc-photo-resizer`, `/tools/jee-photo-resizer` & `/tools/cuet-photo-resizer` → `/tools/jee-cuet-photo-resizer`).
- Updated all internal links pointing to redirected URLs:
  - `/image/png-to-pdf` → `/image/pics-to-pdf` (or `/image/compress-to-50kb` in `SEOContent.tsx` image cluster)
  - `/guides/*` links in [components/SEOContent.tsx](file:///Volumes/PortableSSD/Macfiles/pdf/components/SEOContent.tsx) → `/blog/*`
  - `/tools/ibps-photo-resizer` → `/tools/ibps-sbi-photo-resizer` in [content/blog/ibps-sbi-po-photo-signature-guidelines.mdx](file:///Volumes/PortableSSD/Macfiles/pdf/content/blog/ibps-sbi-po-photo-signature-guidelines.mdx)
  - `/tools/railway-rrb-photo-resizer` → `/tools/rrb-railway-photo-resizer` in [content/blog/rrb-group-d-exam-date-2026-ntpc-apply-result-guide.mdx](file:///Volumes/PortableSSD/Macfiles/pdf/content/blog/rrb-group-d-exam-date-2026-ntpc-apply-result-guide.mdx)

### 4. Fixed 404 URLs & Broken MDX Internal Links
- Added 1-hop permanent redirects in [next.config.ts](file:///Volumes/PortableSSD/Macfiles/pdf/next.config.ts) for the 6 deleted social downloader pages directly to `/social-tools` (avoiding a 2-hop chain through `/social`):
  - `/social/youtube-downloader` → `/social-tools`
  - `/social/youtube-shorts-downloader` → `/social-tools`
  - `/social/twitter-downloader` → `/social-tools`
  - `/social/linkedin-downloader` → `/social-tools`
  - `/social/instagram-downloader` → `/social-tools`
  - `/social/instagram-reels-downloader` → `/social-tools`
- Fixed 3 broken 404 links in blog MDX posts:
  - [content/blog/how-to-split-pdf-pages-online-free-privately.mdx](file:///Volumes/PortableSSD/Macfiles/pdf/content/blog/how-to-split-pdf-pages-online-free-privately.mdx): `/pdf/pdf-to-jpg` → `/pdf/to-image`
  - [content/blog/indian-army-agniveer-result-photo-guidelines-2026.mdx](file:///Volumes/PortableSSD/Macfiles/pdf/content/blog/indian-army-agniveer-result-photo-guidelines-2026.mdx): `/tools/passport-size-photo-maker` → `/image/passport-maker`
  - [content/blog/hra-rent-receipt-format-income-tax-exemption-guide.mdx](file:///Volumes/PortableSSD/Macfiles/pdf/content/blog/hra-rent-receipt-format-income-tax-exemption-guide.mdx): `/utility/in-hand-salary-calculator` → `/utility/salary-calculator`

### 5. Fixed Canonicals, `robots.txt`, and `workers.dev`
- Removed global `alternates.canonical: '/'` from [app/layout.tsx](file:///Volumes/PortableSSD/Macfiles/pdf/app/layout.tsx) so subpages cannot inherit homepage canonical.
- Fixed `SEO_REGISTRY['/tools/signature-resizer-10-to-20kb'].slug` in [lib/seo-config.ts](file:///Volumes/PortableSSD/Macfiles/pdf/lib/seo-config.ts) to `'/tools/signature-resizer-10-to-20kb'`.
- Set `"workers_dev": false` in [wrangler.jsonc](file:///Volumes/PortableSSD/Macfiles/pdf/wrangler.jsonc).
- Updated [proxy.ts](file:///Volumes/PortableSSD/Macfiles/pdf/proxy.ts) to 301-redirect `*.workers.dev` and `filezenith.com` to `https://www.filezenith.com` (excluding `ads.txt` / `app-ads.txt` on `filezenith.com`).
- Updated [app/robots.ts](file:///Volumes/PortableSSD/Macfiles/pdf/app/robots.ts) to `allow: ['/', '/api/og']` and `disallow: '/api/'` so OG image routes are crawlable while other API routes stay blocked.

### 6. Regenerated Clean Sitemap
- Updated [app/sitemap.ts](file:///Volumes/PortableSSD/Macfiles/pdf/app/sitemap.ts) (`siteBuildDate` → `2026-12-03`, restored signature presets, added retired social downloader slugs to `REDIRECTED_SLUGS`).
- Built `sitemap.xml` now emits **179** `200 OK`, indexable, self-canonical URLs including all 8 target-KB compression pages, all 3 restored signature pages, and the 4 un-noindexed live utility tools (`coin-flip`, `spin-the-wheel`, `random-number-picker`, `glassmorphism-generator`).

---

## Files Changed

- **Modified App & Config Files (17):**
  - `app/blog/page.tsx`
  - `app/layout.tsx`
  - `app/not-found.tsx`
  - `app/pdf/compress-to-100kb/page.tsx`
  - `app/pdf/compress-to-1mb/page.tsx`
  - `app/robots.ts`
  - `app/sitemap.ts`
  - `app/studio/page.tsx`
  - `app/tools/[slug]/page.tsx`
  - `app/tools/aadhaar-card-print/page.tsx`
  - `app/tools/online-signature-maker/page.tsx`
  - `app/tools/pan-card-photo-resizer/page.tsx`
  - `next.config.ts`
  - `proxy.ts`
  - `public/redirect-map.json`
  - `wrangler.jsonc`
- **Modified Components & Lib Files (10):**
  - `components/Footer.tsx`
  - `components/HomepageCSCBanner.tsx`
  - `components/LandingToolGrid.tsx`
  - `components/MobileBottomNav.tsx`
  - `components/Navbar.tsx`
  - `components/SEOContent.tsx`
  - `lib/categories-data.ts`
  - `lib/guides-data.ts`
  - `lib/presets-data.ts`
  - `lib/seo-config.ts`
- **Modified Blog MDX Files (31):**
  - `content/blog/aadhaar-card-print-size-guide.mdx`
  - `content/blog/compress-pdf-without-losing-quality.mdx`
  - `content/blog/eway-bill-login-gst-portal-rules-pdf-download-guide.mdx`
  - `content/blog/how-to-combine-10th-and-12th-marksheets-into-one-pdf-under-500kb.mdx`
  - `content/blog/how-to-compress-image-to-100kb.mdx`
  - `content/blog/how-to-compress-image-to-20kb.mdx`
  - `content/blog/how-to-compress-image-to-50kb.mdx`
  - `content/blog/how-to-compress-pdf-to-100kb-without-losing-quality.mdx`
  - `content/blog/how-to-compress-pdf-to-1mb-without-losing-quality.mdx`
  - `content/blog/how-to-compress-pdf-to-200kb-online.mdx`
  - `content/blog/how-to-compress-pdf-to-50kb-online.mdx`
  - `content/blog/how-to-convert-heic-to-jpg-free.mdx`
  - `content/blog/how-to-convert-jpg-to-pdf-online.mdx`
  - `content/blog/how-to-reduce-image-size-without-losing-quality.mdx`
  - `content/blog/how-to-remove-background-from-image-free.mdx`
  - `content/blog/how-to-resize-signature-online.mdx`
  - `content/blog/how-to-split-pdf-pages-online-free-privately.mdx`
  - `content/blog/hra-rent-receipt-format-income-tax-exemption-guide.mdx`
  - `content/blog/ibps-sbi-po-photo-signature-guidelines.mdx`
  - `content/blog/indian-army-agniveer-result-photo-guidelines-2026.mdx`
  - `content/blog/jee-main-cuet-photo-signature-requirements.mdx`
  - `content/blog/jpeg-vs-png-for-online-forms.mdx`
  - `content/blog/pan-card-photo-and-signature-size-guidelines-2026.mdx`
  - `content/blog/passport-size-photo-maker-guide.mdx`
  - `content/blog/photo-size-and-file-size-explained.mdx`
  - `content/blog/rrb-group-d-exam-date-2026-ntpc-apply-result-guide.mdx`
  - `content/blog/rrb-ntpc-photo-signature-guidelines-2026.mdx`
  - `content/blog/rrb-photo-size-requirements.mdx`
  - `content/blog/ssc-gd-constable-photo-signature-resizer-guide-2026.mdx`
  - `content/blog/ssc-photo-size-requirements.mdx`
  - `content/blog/uppcl-view-bill-apdcl-bill-online-check-download-guide.mdx`
- **Deleted Overlapping Redirect Route Files (10 files across 8 routes):**
  - `app/guides/[slug]/page.tsx`
  - `app/image/page.tsx`
  - `app/image/png-to-pdf/layout.tsx`, `app/image/png-to-pdf/page.tsx`
  - `app/image/to-pdf/layout.tsx`, `app/image/to-pdf/page.tsx`
  - `app/pdf/page.tsx`
  - `app/social/page.tsx`
  - `app/utility/page.tsx`
  - `app/utility/roll-the-dice/page.tsx`
- **Added Audit / Report Files (2):**
  - `SEO_AUDIT.md`
  - `FIX_REPORT_2A.md`

---

## Verification Results

- `npx next typegen && npm run typecheck`: **Passed** (`0` TypeScript errors).
- `npm run build`: **Passed** (`192/192` static pages generated cleanly on Next.js `16.3.3`).
- Built HTML audit across all `181` `.next/server/app/**/*.html` files:
  - Pages containing `noindex`: `['/_not-found']` only (`0` public pages).
  - Public pages missing canonical: `0` (only `/_not-found` and `/_global-error` omit canonical).
  - Non-self canonicals across all `179` public pages: `0` (`/` normalizes to `https://www.filezenith.com`).
  - Internal `<a href="...">` crawl across `179` built pages: `0` links pointing to redirects, `0` links pointing to 404s, `0` hash-fragment tool links.
  - Built `sitemap.xml`: `179` URLs; `0` redirected/noindex/404 URLs; all 8 target-KB compression pages, all 3 restored signature pages, and all 4 newly un-noindexed utility tools present.
  - Built `robots.txt`: `Allow: /` and `Allow: /api/og`, `Disallow: /api/`.
- Grep verification:
  - `grep -rn "compress#" app components lib content public`: `0` matches.
  - `NOINDEX_SLUGS`: `export const NOINDEX_SLUGS = new Set<string>([]);` (`0` public tools).

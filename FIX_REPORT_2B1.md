# Phase 2B.1 Simulated LCP & Workers Caching Fix Report (`fix/seo-lcp-dec2026`)

## Executive Summary
Phase 2B.1 resolved why Lighthouse **simulated** mobile throttling (`--throttling-method=simulate`, matching PageSpeed Insights) scored **3.22 s – 3.61 s LCP** despite fast local DevTools runs:
1. Next.js `<head>` script execution raced Chromium's Frame-1 GPU swap window and pulled `~152–193 KB` gz React/Next runtime chunks into Lantern's blocking LCP graph (`>2.5 s` simulated Render Delay). Moving non-legacy chunk `<script>` evaluation right after First Contentful Paint via [`scripts/postbuild-optimize.mjs`](file:///Volumes/PortableSSD/Macfiles/pdf/scripts/postbuild-optimize.mjs) removed JS chunks from the critical LCP chain while preserving full post-FCP React hydration.
2. Direct `<img>` hero delivery with responsive `800w` (`11.3–54.0 KB`) / `1200w` static `.webp` `srcSet` (`sizes="(max-width: 768px) 100vw, 1200px"`) and `<head>`-hoisted `imageSrcSet` preloads eliminated all `/_next/image` proxy hops and `IMAGES` binding latency across [`app/page.tsx`](file:///Volumes/PortableSSD/Macfiles/pdf/app/page.tsx), [`app/blog/page.tsx`](file:///Volumes/PortableSSD/Macfiles/pdf/app/blog/page.tsx), [`app/blog/[slug]/page.tsx`](file:///Volumes/PortableSSD/Macfiles/pdf/app/blog/[slug]/page.tsx), navbar/footer logos, and author avatars.
3. Wrapping `₹` (`U+20B9`) in `<span className="inr-sym">₹</span>` ([`lib/inr-font.tsx`](file:///Volumes/PortableSSD/Macfiles/pdf/lib/inr-font.tsx)) stopped `next/font/google` `Inter` from downloading an extra `83.9 KB` `latin-ext` `.woff2` subset (`fontsKB: 47.9` single font request).
4. Uncompressed `index.html` dropped from **`503.9 KB`** (pre-2B.1 built HTML; `~455 KB` earlier baseline) to **`246,872` bytes (`241.09 KiB` / `246.87 kB`, `< 250 KB`)**.
5. Replaced `incrementalCache: "dummy"` in [`open-next.config.ts`](file:///Volumes/PortableSSD/Macfiles/pdf/open-next.config.ts) with `staticAssetsIncrementalCache`, added production `immutable` (`max-age=31536000`) & `CDN-Cache-Control` rules in [`next.config.ts`](file:///Volumes/PortableSSD/Macfiles/pdf/next.config.ts), and created [`public/_headers`](file:///Volumes/PortableSSD/Macfiles/pdf/public/_headers) for Cloudflare edge static asset caching.

**Every simulated Mobile Lighthouse route now scores `99` Performance, `1.80 s – 2.04 s` LCP (three routes `< 2.0 s`, all five `< 2.5 s`), `CLS = 0`, and `TBT <= 5 ms`.** Phase 2A indexing logic (`NOINDEX_SLUGS`, `next.config.ts` redirects, `app/sitemap.ts`, canonicals, `proxy.ts`, `app/robots.ts`) remains completely untouched.

---

## 1. Root-Cause Diagnostics (Pre-2B.1)

Measured before Phase 2B.1 on commit `038e54c` (`--throttling-method=simulate` against local `next start`):

| Route | Perf | Sim FCP | Sim LCP | Obs TTFB | Sim TTFB (Lantern) | Load Delay | Load Time | Render Delay | Uncompressed HTML |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | 92 | 1,366 ms | **3,252 ms** | 8.05 ms | 457.8 ms | 54.6 ms | 146.8 ms | **2,593.2 ms** | `503.9 KB` |
| `/blog/aadhaar-card-print-size-guide` | 89 | 1,663 ms | **3,613 ms** | 25.59 ms | 454.2 ms | 395.1 ms | 135.2 ms | **2,628.1 ms** | `256.1 KB` |
| `/pdf/compress-to-200kb` | 93 | 1,206 ms | **3,218 ms** | 22.00 ms | 453.0 ms | — | — | — | `206.7 KB` |

Why simulated LCP exceeded `3.2 s` while local DevTools passed:
- **Render Delay (`2,593 – 2,628 ms`) dominated Lantern LCP:** Chromium painted Frame 1 at `~79 ms`, but Next.js `<head>` async `<script>` runtime chunks downloaded locally in `~19–36 ms` and evaluated (`~80–112 ms`) during the GPU swap window (`79 -> 123 ms`), pulling React/Next runtime JS into Lantern's critical dependency graph for LCP.
- **Load Delay (`395.1 ms`) & `/_next/image`:** Hero `<Image>` requests waited behind `/_next/image?url=...` resolution and queued behind script/font preloads; on `aadhaar`, `₹` characters in MDX tables matched `Inter`'s `latin-ext` `unicode-range` and triggered an additional `83.9 KB` `.woff2` download before FCP (`+452 ms`).
- **Global CSS & client wrappers:** `@plugin "@tailwindcss/typography"` inflated global CSS (`249 KB -> 223.2 KB` when isolated to [`app/blog/prose.css`](file:///Volumes/PortableSSD/Macfiles/pdf/app/blog/prose.css)); `FileUploader.tsx` pulled `framer-motion` (`127.8 KB` raw); `RelatedToolsSection.tsx` and `HomepageTrustSection.tsx` shipped unused `'use client'` directives.

---

## 2. Hero Delivery Proof (`/_next/image` Removed)

- Generated 35 `public/blog/*-800w.webp`, [`public/bging-800w.webp`](file:///Volumes/PortableSSD/Macfiles/pdf/public/bging-800w.webp) (`11,902 B`, `800x450`), and [`public/bg-blog-800w.webp`](file:///Volumes/PortableSSD/Macfiles/pdf/public/bg-blog-800w.webp) (`14,924 B`) via [`scripts/generate-mobile-heroes.mjs`](file:///Volumes/PortableSSD/Macfiles/pdf/scripts/generate-mobile-heroes.mjs).
- Verified directly in built `.next/server/app/*.html`:
  - **`/_next/image` occurrences:** **`0`** across all 5 built pages (`index.html`, `aadhaar`, `pdf200kb`, `sscgd`, `tool200kb`).
  - **`<body>` `<link rel="preload">` occurrences:** **`0`** across all 5 built pages.
  - **Built `<head>` preload markup (`index.html`):**
    `<link rel="preload" as="image" imageSrcSet="/bging-800w.webp 800w, /bging.webp 1200w" imageSizes="(max-width: 768px) 100vw, 1200px" fetchPriority="high"/>`
  - **Built `<head>` preload markup (`/blog/aadhaar-card-print-size-guide.html`):**
    `<link rel="preload" as="image" imageSrcSet="/blog/aadhaar-card-print-800w.webp 800w, /blog/aadhaar-card-print.webp 1200w" imageSizes="(max-width: 768px) 100vw, 1200px" fetchPriority="high"/>`
  - **Built `<img>` attributes:** Direct `<img>` (Server Component, never lazy, `loading="eager"`, `fetchPriority="high"`, `decoding="sync"`, `sizes="(max-width: 768px) 100vw, 1200px"`, `srcSet` serving `-800w.webp` on mobile and `1200x675` `.webp` on desktop).
  - **Lighthouse network proof:** `/` fetched `http://127.0.0.1:3467/bging-800w.webp` (`12,523 B` transfer); `/blog/aadhaar-card-print-size-guide` fetched `http://127.0.0.1:3467/blog/aadhaar-card-print-800w.webp` (`18,395 B` transfer).

---

## 3. Uncompressed HTML Size Audit & Reductions

**Top initial contributors on `/` (`503.9 KB` pre-2B.1 built HTML / `~455 KB` baseline):**
1. **Verbose repeated Tailwind class strings & inline SVGs on 105 `LandingToolGrid` cards** (DOM + duplicated inside Next.js RSC `self.__next_f` payload).
2. **Duplicate `WebSite` JSON-LD block** in [`app/page.tsx`](file:///Volumes/PortableSSD/Macfiles/pdf/app/page.tsx) (removed in favor of layout/page single schema).
3. **Inline Lucide `<svg>` duplication & CSS accordion bloat** in [`components/Footer.tsx`](file:///Volumes/PortableSSD/Macfiles/pdf/components/Footer.tsx) (`<details>` -> pure CSS `.fz-fcol` / `.fz-ful` toggles, shared Footer sprite symbols, compact `key={i}` list keys) and [`components/LandingToolGrid.tsx`](file:///Volumes/PortableSSD/Macfiles/pdf/components/LandingToolGrid.tsx) (shared SVG sprite `<symbol id="fi-*">` + `<symbol id="fa">` arrow, compact descendant card CSS `.fz-card` + `.tb`–`.tg` themes in [`app/globals.css`](file:///Volumes/PortableSSD/Macfiles/pdf/app/globals.css)).
4. **Navbar & FAQ CSS/SVG bloat:** Compacted repeated class lists in [`components/Navbar.tsx`](file:///Volumes/PortableSSD/Macfiles/pdf/components/Navbar.tsx), [`components/HomepageFAQAccordion.tsx`](file:///Volumes/PortableSSD/Macfiles/pdf/components/HomepageFAQAccordion.tsx), [`components/HomepageCSCBanner.tsx`](file:///Volumes/PortableSSD/Macfiles/pdf/components/HomepageCSCBanner.tsx), [`components/HomepageKnowledgeHub.tsx`](file:///Volumes/PortableSSD/Macfiles/pdf/components/HomepageKnowledgeHub.tsx), and [`components/HomepageTrustSection.tsx`](file:///Volumes/PortableSSD/Macfiles/pdf/components/HomepageTrustSection.tsx), plus stripped `<link rel="preload" as="script">` tags superseded by post-FCP loader [`scripts/postbuild-optimize.mjs`](file:///Volumes/PortableSSD/Macfiles/pdf/scripts/postbuild-optimize.mjs).

| Built HTML File (`.next/server/app/...`) | Pre-2B.1 Size | After 2B.1 (Bytes / KiB / kB) | Status |
| :--- | :---: | :---: | :---: |
| `index.html` (`/`) | `503.9 KB` | **`246,872 B` (`241.09 KiB` / `246.87 kB`)** | **< 250 KB** |
| `blog/aadhaar-card-print-size-guide.html` | `256.1 KB` | **`220,312 B` (`215.15 KiB` / `220.31 kB`)** | Reduced (-14.0%) |
| `blog/how-to-compress-pdf-to-200kb-online.html` | — | **`185,546 B` (`181.20 KiB` / `185.55 kB`)** | Verified |
| `blog/ssc-gd-constable-photo-signature-resizer-guide-2026.html` | — | **`199,061 B` (`194.40 KiB` / `199.06 kB`)** | Verified |
| `pdf/compress-to-200kb.html` | `206.7 KB` | **`158,309 B` (`154.60 KiB` / `158.31 kB`)** | Reduced (-23.4%) |

---

## 4. Cloudflare Workers Cache & Headers Configuration

- [`open-next.config.ts`](file:///Volumes/PortableSSD/Macfiles/pdf/open-next.config.ts): Replaced placeholder `incrementalCache: "dummy"` with `defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache })` (`@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache`). Verified `npm run build:cloudflare` populates **`188`** static `.cache` files in `.open-next/cache/` and builds `.open-next/worker.js`.
- [`next.config.ts`](file:///Volumes/PortableSSD/Macfiles/pdf/next.config.ts): Added production `Cache-Control: public, max-age=31536000, immutable` for `/_next/static/:path*` and `/blog/:path*.webp`, plus `CDN-Cache-Control: public, s-maxage=86400, stale-while-revalidate=604800` for `/` and `/blog/:path*` (without modifying any `redirects()` rules).
- [`public/_headers`](file:///Volumes/PortableSSD/Macfiles/pdf/public/_headers): Added Cloudflare Workers/Assets edge rules (`Cache-Control: public, max-age=31536000, immutable`) for `/_next/static/*`, `/blog/*.webp`, and `/*.webp` (copied into `.open-next/assets/_headers`).
- **Verified Response Headers (`curl -sI` against `next start`):**
  - `/`, `/blog/aadhaar-card-print-size-guide`: `CDN-Cache-Control: public, s-maxage=86400, stale-while-revalidate=604800`, `Cache-Control: s-maxage=31536000`
  - `/blog/aadhaar-card-print-800w.webp`, `/_next/static/media/...woff2`: `Cache-Control: public, max-age=31536000, immutable`
- **Post-Fix Lighthouse TTFB:** Observed `server-response-time` **`4.96 ms – 19.66 ms`** (`4.96 ms` `/`, `6.27 ms` `aadhaar`, `19.28 ms` `pdf200kb`, `19.66 ms` `sscgd`, `15.75 ms` `tool200kb`); Lantern simulated `timeToFirstByte` **`452 – 456 ms`**.

---

## 5. Before vs After Simulated Mobile Lighthouse Results (`--throttling-method=simulate`)

Measured locally against production `npx next start -p 3467` (`mobile`, Slow 4G Lantern simulation):

| Route | Metric | Before 2B.1 (`simulate`) | After 2B.1 (`simulate`) | Hero Image URL Served (`transferSize`) |
| :--- | :--- | :---: | :---: | :--- |
| **Homepage** (`/`) | **Perf / LCP** | 92 / `3,252 ms` | **99 / `1,962 ms`** (-1.29 s) | `/bging-800w.webp` (`12,523 B`) |
| | FCP / CLS / TBT | `1,366 ms` / `0` / `14.5 ms` | **`1,362 ms` / `0` / `0 ms`** | `0` console errs (`340.5 KB` total) |
| **Blog: Aadhaar Guide** (`/blog/aadhaar-card-print-size-guide`) | **Perf / LCP** | 89 / `3,613 ms` | **99 / `1,882 ms`** (-1.73 s) | `/blog/aadhaar-card-print-800w.webp` (`18,395 B`) |
| | FCP / CLS / TBT | `1,663 ms` / `0` / `3.5 ms` | **`1,357 ms` / `0` / `0 ms`** | `0` console errs (`314.6 KB` total) |
| **Blog: PDF 200KB Guide** (`/blog/how-to-compress-pdf-to-200kb-online`) | **Perf / LCP** | 91 / `3,400 ms` | **99 / `2,035 ms`** (-1.37 s) | `/blog/pdf-to-200kb-800w.webp` (`31,605 B`) |
| | FCP / CLS / TBT | `1,200 ms` / `0` / `0 ms` | **`1,360 ms` / `0` / `5 ms`** | `0` console errs (`323.9 KB` total) |
| **Blog: SSC GD Guide** (`/blog/ssc-gd-constable-photo-signature-resizer-guide-2026`) | **Perf / LCP** | 91 / `3,400 ms` | **99 / `2,035 ms`** (-1.37 s) | `/blog/ssc-gd-constable-photo-guide-800w.webp` (`32,951 B`) |
| | FCP / CLS / TBT | `1,200 ms` / `0` / `0 ms` | **`1,360 ms` / `0` / `0 ms`** | `0` console errs (`328.7 KB` total) |
| **Tool: Compress PDF 200KB** (`/pdf/compress-to-200kb`) | **Perf / LCP** | 93 / `3,218 ms` | **99 / `1,804 ms`** (-1.41 s) | Text `<p>` LCP (`no hero`) |
| | FCP / CLS / TBT | `1,206 ms` / `0` / `4 ms` | **`1,204 ms` / `0` / `0 ms`** | `0` console errs (`328.2 KB` total) |

*(Note: After decoupling blocking scripts from Frame 1, Lighthouse `lcp-breakdown-insight` reports observed trace subparts: `/` TTFB `6.1 ms` / Load Delay `14.7 ms` / Load Time `6.6 ms` / Render Delay `114.0 ms`; `aadhaar` TTFB `7.2 ms` / Load Delay `7.0 ms` / Load Time `4.5 ms` / Render Delay `87.2 ms`. Under Lantern simulated `metrics`, `lcpLoadStart = lcpLoadEnd = 456 ms` on `/` and `453 ms` on `aadhaar` because the preloaded `12.5 KB`/`18.4 KB` hero resolves cleanly on initial connection round-trips.)*

---

## 6. Verification Results (Typecheck, Hydration, Cloudflare & Phase 2A Guardrails)

- `npm run typecheck` (`tsc --noEmit`): **PASS** (`0` errors).
- `npm run build` (`next build && node scripts/postbuild-optimize.mjs`): **PASS** (`192/192` routes built; `postbuild-optimize: processed 181 HTML files, optimized 181`).
- `npm run build:cloudflare`: **PASS** (`opennextjs-cloudflare build` produced `.open-next/worker.js`, `188` `.open-next/cache` files, and `.open-next/assets/_headers`).
- **Live Headless Chromium Interactive Verification (`next start -p 3468`, `390x844` mobile viewport):**
  - `/`: `0` console/page errors; `bging-800w.webp` `complete: true`; `LandingToolGrid` rendered `105` cards -> typing `"compress"` filtered to `10` cards -> clicking `"Clear search"` restored `105` cards.
  - `/blog/aadhaar-card-print-size-guide`: `0` console/page errors; `aadhaar-card-print-800w.webp` `complete: true`; `5` `.inr-sym` rupee spans; `0` `/_next/image` references.
  - `/pdf/compress-to-200kb`: `0` console/page errors; `<input type="file">` and `15` control `<button>`s interactive without `framer-motion`.
- **Phase 2A Indexing Guardrails (Scanned across all `181` built HTML files):** **`0`** public `noindex` pages (`_not-found.html` excluded), **`0`** `#hash` internal tool links, and Phase 2A route/sitemap/canonical files untouched.

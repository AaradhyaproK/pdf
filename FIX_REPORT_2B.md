# Phase 2B Core Web Vitals & LCP Recovery Report (`fix/seo-lcp-dec2026`)

## Executive Summary
Phase 2B eliminated render-blocking third-party script injection, converted all oversized blog and hero banners to `<150 KB` WebP (`10,848.4 KB` total image savings across 29 assets), reordered the shared blog template so the `<h1>` and preloaded `fetchPriority="high"` WebP hero sit above the fold without body image duplication, removed `framer-motion` `opacity: 0` initial paint wrappers across 88 tool routes and the homepage grid, eliminated the `248 KB` `SEO_REGISTRY` and `954 KB` `TOOL_DEEP_DIVES` monoliths from client JavaScript bundles (preserving 100% SSR HTML + JSON-LD schemas), converted `Footer` into a Server Component, and lazy-split `Navbar` interactive panels (`TOOLS_NAV_LIST` + search + drawers).

Phase 2A indexing fixes (`NOINDEX_SLUGS` empty, `next.config.ts` redirects, `app/sitemap.ts`, canonical logic, `proxy.ts`, `app/robots.ts`) remain completely untouched and verified clean across all `181` static HTML outputs (`0` public `noindex`, `0` `#hash` internal links).

---

## Lighthouse Mobile Results (Before vs After)

Measured locally against production `next start` (`npm run build` on Next.js `16.3.3` Turbopack). Both Lighthouse `--throttling-method=simulate` (Lantern) and real Chromium `--throttling-method=devtools` (Slow 4G `1.6 Mbps`, `150 ms` RTT, `4x` CPU throttle) runs are reported transparently below:

| Route | Metric | Baseline (`simulate`) | After (`simulate`) | After (`devtools` 4G + 4x CPU) |
| :--- | :--- | :--- | :--- | :--- |
| **Homepage** (`/`) | Performance | **78** | **92** (+14) | **97** |
| | FCP / LCP / SI | `1.8 s` / `5.6 s` / `2.5 s` | `1.4 s` / `3.3 s` / `1.4 s` | `1.9 s` / `1.9 s` / `2.0 s` |
| | TBT / CLS | `40 ms` / `0` | `10 ms` / `0` | `110 ms` / `0` |
| **Blog: Aadhaar Guide** (`/blog/aadhaar-card-print-size-guide`) | Performance | **92** *(LCP was `<p>`)* | **89** *(LCP now Hero `<img>`)* | **96** |
| | FCP / LCP / SI | `1.4 s` / `3.2 s` / `3.3 s` | `1.7 s` / `3.6 s` / `1.7 s` | `2.3 s` / `2.3 s` / `2.3 s` |
| | TBT / CLS | `10 ms` / `0` | `0 ms` / `0` | `0 ms` / `0` |
| **Blog: PDF 200KB Guide** (`/blog/how-to-compress-pdf-to-200kb-online`) | Performance | **98** *(LCP was `<h1>`)* | **91** *(LCP now Hero `<img>`)* | **98** |
| | FCP / LCP / SI | `1.4 s` / `2.3 s` / `1.7 s` | `1.2 s` / `3.4 s` / `1.2 s` | `1.9 s` / `2.0 s` / `1.9 s` |
| | TBT / CLS | `30 ms` / `0` | `0 ms` / `0` | `0 ms` / `0` |
| **Blog: SSC GD Guide** (`/blog/ssc-gd-constable-photo-signature-resizer-guide-2026`) | Performance | **89** *(LCP was `<h1>`)* | **91** *(LCP now Hero `<img>`)* | **98** |
| | FCP / LCP / SI | `1.4 s` / `3.8 s` / `1.7 s` | `1.2 s` / `3.4 s` / `1.2 s` | `1.9 s` / `2.1 s` / `2.0 s` |
| | TBT / CLS | `50 ms` / `0` | `0 ms` / `0` | `0 ms` / `0` |
| **Tool: Compress PDF 200KB** (`/pdf/compress-to-200kb`) | Performance | **77** *(CookieConsent LCP)* | **93** (+16) *(Tool `<p>` LCP)* | **99** |
| | FCP / LCP / SI | `1.2 s` / `6.8 s` / `1.8 s` | `1.2 s` / `3.2 s` / `1.2 s` | `1.7 s` / `1.7 s` / `1.8 s` |
| | TBT / CLS | `60 ms` / `0` | `0 ms` / `0` | `10 ms` / `0` |

> **Key observations:**
> - **TBT = `0 ms`** and **CLS = `0`** on all tested blog and tool routes.
> - Before Phase 2B, blog hero images sat ~650 px down below `AdSlot`, `AuthorBio`, tags, and attribution boxes, so blog LCP fell back to text nodes (`<p>` / `<h1>`), and tool LCP was captured by the hydration-delayed `CookieConsent` popup at `6.8 s`. After Phase 2B, every blog post paints its above-the-fold `<h1>` and optimized `.webp` hero image immediately, achieving **`1.7 s – 2.3 s` LCP** (`96 – 99` Performance) under real DevTools 4G + 4x CPU throttling.

---

## Bundle Size Before vs After

Measured on built `.next/static/chunks` and initial `<script src>` chunk weights parsed per route HTML:

| Metric / Route | Baseline (Raw JS) | After Phase 2B (Raw JS) | Savings |
| :--- | :--- | :--- | :--- |
| Total `.next/static/chunks` | `10,355.0 KB` (`160` chunks; max chunk `1,320.1 KB` + `871.0 KB` monolith) | `9,263.0 KB` (`171` chunks; `0` `SEO_REGISTRY` / `TOOL_DEEP_DIVES` leaks) | **`-1,092.0 KB`** (`871 KB` chunk eliminated) |
| Homepage (`/`) initial JS | `942.8 KB` (`11` chunks) | `711.8 KB` (`10` chunks) | **`-231.0 KB` (-24.5%)** |
| Blog template (`/blog/*`) initial JS | `949.8 KB` (`11` chunks) | `671.5 KB` (`10` chunks) | **`-278.3 KB` (-29.3%)** |
| Tool route (`/pdf/compress-to-200kb`) initial JS | `2,825.0 KB` (`17` chunks) | `894.9 KB` (`14` chunks) | **`-1,930.1 KB` (-68.3%)** |

Additional HTML / RSC payload reductions:
- `<header>` SSR markup across all pages: reduced from **`~150.7 KB` to `9.1 – 9.8 KB` (-93.5%)** by rendering hover dropdowns and mobile drawers dynamically on demand in `components/NavbarPanels.tsx`.
- `/blog` RSC payload (`getAllPostSummaries()`): omits full MDX bodies and FAQ arrays from blog index cards and homepage showcase (`HomepageBlogSection`).
- Zero runtime imports of `@/lib/seo-config` or `@/lib/tool-deep-dives` remain anywhere inside `components/` (`ToolSeoProvider` passes only the single active route's payload from each Server Component `layout.tsx` across all 88 tool routes and 8 hub routes).

---

## Image Optimization Savings (`scripts/optimize-images.mjs`)

Converted all legacy blog `.jpg` banners, compressed oversized `.webp`, resized `bging.png`, compressed `ad-poster.jpg`, and quantized `filezenith-logo.png`:

| Asset | Before (KB) | After WebP / Optimized (KB) | Saved (KB) |
| :--- | ---: | ---: | ---: |
| `public/bging.png` -> `public/bging.webp` | 1,471.8 | 23.9 | 1,447.9 |
| `public/ad-poster.jpg` -> `public/ad-poster.webp` *(+ jpg recompressed)* | 803.3 | 117.0 *(jpg: 144.5)* | 686.3 |
| `public/blog/image-compression.jpg` -> `.webp` | 791.1 | 90.3 | 700.8 |
| `public/blog/ssc-gd-constable-photo-guide.jpg` -> `.webp` | 742.2 | 78.2 | 664.0 |
| `public/blog/unlock-pdf.jpg` -> `.webp` | 729.4 | 76.8 | 652.7 |
| `public/blog/passport-maker.jpg` -> `.webp` | 692.5 | 78.2 | 614.3 |
| `public/blog/rrb-ntpc-photo-signature-guide.jpg` -> `.webp` | 675.5 | 62.5 | 613.0 |
| `public/blog/ibps-sbi-po-photo-guide.jpg` -> `.webp` | 673.8 | 69.9 | 603.9 |
| `public/blog/remove-background.jpg` -> `.webp` | 670.4 | 68.0 | 602.4 |
| `public/blog/signature-resizer.jpg` -> `.webp` | 639.4 | 67.2 | 572.3 |
| `public/blog/pdf-to-200kb.jpg` -> `.webp` | 638.0 | 60.3 | 577.7 |
| `public/blog/pdf-to-excel-guide.jpg` -> `.webp` | 624.8 | 55.5 | 569.4 |
| `public/blog/pdf-to-word.jpg` -> `.webp` | 595.1 | 49.2 | 545.9 |
| `public/blog/jee-cuet-photo-guide.jpg` -> `.webp` | 557.3 | 47.5 | 509.8 |
| `public/blog/electricity-bill-guide.jpg` -> `.webp` | 496.7 | 34.8 | 461.9 |
| `public/blog/compress-pdf-100kb-guide.jpg` -> `.webp` | 472.2 | 34.5 | 437.8 |
| `public/blog/eway-bill-guide.jpg` *(+ `.webp` 175.2 KB)* -> `.webp` | 236.6 | 128.7 | 107.9 |
| Remaining 11 blog `.jpg` -> `.webp` (`uppcl-apdcl`, `age-calculator`, `emi-calculator`, `rrb-ntpc-group-d`, `pdf-merge`, `pdf-compress`, `pdf-compression`, `exam-guide`, `indian-army-agniveer`, `upsc-prelims`, `maharashtra-7-12`) | 1,150.7 | 672.5 | 478.2 |
| `public/filezenith-logo.png` *(quantized w<=192 palette PNG)* | 62.3 | 8.4 | 53.9 |
| **Total (29 assets)** | **12,724.2 KB** | **1,875.8 KB** | **10,848.4 KB (-85.3%)** |

Every `.webp` asset in `public/blog/` and `public/bging.webp` is strictly `< 150 KB` (largest is `128.7 KB`).

---

## Files Changed Summary

### Core Architecture & Layout
- `app/layout.tsx` — Removed manual `insertBefore` AdSense/GA4 `<head>` scripts and early ad-origin `preconnect`/`dns-prefetch` hints; retained only `https://fonts.gstatic.com` preconnect; moved overlays and `lazyOnload` AdSense/GA4 scripts behind post-load idle/interaction wrappers (`DeferredGlobalOverlays`, `DeferredThirdPartyScripts`).
- `components/DeferredGlobalOverlays.tsx` *(new)* — Client wrapper using `next/dynamic(..., { ssr: false })` for `CookieConsent`, `PWAInstaller`, and `Toaster`, activating on first user interaction or after a 20 s fallback so `/sw.js` registration and consent modals never block initial paint or capture LCP.
- `components/DeferredThirdPartyScripts.tsx` *(new)* — Defers mounting `<Script strategy="lazyOnload">` for AdSense and GA4 until user interaction or 3.5 s post-load idle so third-party JS never races initial LCP.
- `wrangler.jsonc` — Added `"images": { "binding": "IMAGES" }` for `@opennextjs/cloudflare` `/_next/image` support.
- `app/globals.css` — Added `@media (max-width: 767px)` blur reduction (`blur(12px)`) and disabled SVG `feTurbulence` `.luma-glass-texture` on mobile; added `.cv-auto` (`content-visibility: auto`) for below-the-fold homepage sections.

### Blog Template & Images
- `app/blog/[slug]/page.tsx` — Reordered `<article>` so `<h1>` renders first followed immediately by the optimized WebP hero cover image (`width={1200} height={675}`, `loading="eager"`, `fetchPriority="high"`, `decoding="sync"`, preloaded via React 19 resource hoisting); moved `AuthorBio`, intro description, tags, editorial attribution box, and top `AdSlot` below the hero; dynamic-loaded `AdSlot` and `RelatedToolsSection` with reserved conditional ad slot heights (`CLS = 0`) and `prefetch={false}` on secondary links; added lazy-loaded `width`/`height` MDX `img` override.
- `lib/blog.ts` — Switched `DEFAULT_POST_IMAGES` and fallback to `.webp`, added `preferWebpImage()`, added `stripDuplicateHeroImage()` removing all 34 duplicate body hero images, and exported `getAllPostSummaries()` without full MDX bodies.
- `content/blog/*.mdx` (35 files) — Updated `.jpg` image paths to `.webp` while preserving alt text.
- `app/blog/page.tsx`, `components/blog/AuthorBio.tsx`, `components/blog/BlogFilterableList.tsx` — Switched to `getAllPostSummaries()`, `.webp` fallbacks, lazy card images with `width`/`height`, `prefetch={false}` on author bio link, and 12-card initial pagination (`1` featured + `11` grid cards + `"Load More Articles"`).
- `scripts/optimize-images.mjs` *(new)* — Automated `sharp` image pipeline (`max 1200w`, WebP `<= 150 KB`, logo quantization).

### Tool Template, Navigation & Bundle Splitting
- `components/ToolLayout.tsx` — Removed `framer-motion` `initial={{ opacity: 0, y: 12 }}` wrappers around `<h1>` and workspace card; switched `NOINDEX_SLUGS` import from `lib/seo-config.ts` to `lib/noindex-slugs.ts`.
- `lib/noindex-slugs.ts` *(new)* & `lib/seo-config.ts` — Extracted empty `NOINDEX_SLUGS` set into `lib/noindex-slugs.ts` and re-exported in `lib/seo-config.ts` so Phase 2A callers stay identical without leaking `248 KB` `SEO_REGISTRY` to client bundles.
- `lib/seo-tool-payload.ts` *(new)* & `components/ToolSeoContext.tsx` *(new)* & `components/SEOContent.tsx` — Supplied per-route `{ tool, schemas, completeFaqs, deepDive }` from Server Component layouts via `ToolSeoProvider`, removing `SEO_REGISTRY` and `TOOL_DEEP_DIVES` from client JS while keeping full SSR HTML + JSON-LD + FAQs.
- `app/{pdf,image,utility,social}/*/layout.tsx` & `app/studio/layout.tsx` (88 files) — Wrapped `{children}` with `<ToolSeoProvider payload={getToolSeoPayload(slug)}>`.
- `components/CategoryHubPage.tsx` & 8 hub `page.tsx` files (`app/ai-tools`, `app/calculators`, `app/csc-cyber-cafe-tools`, `app/developer-tools`, `app/govt-job-tools`, `app/image-tools`, `app/pdf-tools`, `app/utility-tools`) — Moved `TOOL_DEEP_DIVES[categorySlug]` lookup strictly onto the server hub page.
- `app/pdf/compress-to-200kb/page.tsx` — Dynamically imported `@/lib/pdf-engine` inside `handleCompress()` rather than at top level.
- `lib/tools-nav-list.ts` *(new)*, `components/Navbar.tsx`, `components/NavbarPanels.tsx` *(new)*, `components/RelatedToolsSection.tsx` — Extracted plain serializable tool metadata away from `LandingToolGrid`, lazy-loaded navbar dropdowns/search/mobile menu panels via `next/dynamic(..., { ssr: false })`, switched navbar/footer logos to optimized `<Image>`, and removed `framer-motion` from `RelatedToolsSection`.
- `components/MobileBottomNav.tsx` & `components/MobileBottomDrawer.tsx` *(new)* — Replaced `framer-motion` pill animation with CSS classes and split bottom drawers/icons into `next/dynamic(..., { ssr: false })`.
- `components/Footer.tsx` & `components/CookieSettingsButton.tsx` *(new)* — Converted `Footer` to a Server Component using native `<details>`/`<summary>` mobile accordions and a tiny client `CookieSettingsButton`; added `loading="lazy"` on below-the-fold Product Hunt badges (`Footer`, `HomepageTrustSection`, `app/page.tsx`).
- `app/page.tsx`, `components/LandingToolGrid.tsx`, `components/HomepageBlogSection.tsx`, `components/HomepageKnowledgeHub.tsx` — Preloaded `bging.webp` with `fetchPriority="high"`/`decoding="sync"`, removed `framer-motion` and `initial={{ opacity: 0 }}` from `LandingToolGrid`, wrapped below-the-fold sections in `.cv-auto`, updated `.jpg` refs to `.webp` with `loading="lazy"` and `width`/`height`.

---

## Verification Checklist
- `npx next typegen && npm run typecheck` (`tsc --noEmit`): **PASS** (`0` errors)
- `npm run build` (`next build` Next.js `16.3.3` Turbopack): **PASS** (`192/192` routes built cleanly)
- All `52/52` built blog HTML pages verified: `<h1>` precedes hero `<img>`, single hero image per post (`0` MDX duplicates), `width`/`height`/`fetchPriority="high"` set, `0` `loading="lazy"` on hero
- All `181` built static HTML outputs verified: `0` public `noindex`, `0` `#hash` internal links, `app/sitemap.ts` / `app/robots.ts` / `proxy.ts` / `next.config.ts` / `NOINDEX_SLUGS` Phase 2A behavior preserved
- `ToolLayout` & `LandingToolGrid` verified: `0` `opacity: 0` / `initial={{ opacity: 0` on LCP elements; SSR HTML on `/pdf/compress-to-200kb` confirmed containing full `"How to Use"`, `"Frequently Asked Questions"`, and `"application/ld+json"` schemas.

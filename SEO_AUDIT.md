# FileZenith (`filezenith.com`) — Phase 1 Technical SEO & Core Web Vitals Audit

**Audit Date:** 2026-12-03  
**Audited Target:** `origin/main` (`24ce01a`, 2026-11-26)  
**Local Working Tree State:** `main` is at `2b32c93` (2026-10-13) — **108 commits behind `origin/main`**, and `node_modules/` is not installed locally. *(No code changes were made in Phase 1; pulling `origin/main` and installing dependencies is the first prerequisite before Phase 2 edits.)*

---

## Executive Summary: Why Traffic Dropped from ~2,500–2,918/day to ~25–30/day

1. **Self-inflicted Nov 8, 2026 De-indexing (`36b627b`):**
   - **301-redirected 8 high-traffic target-KB pages** (`/pdf/compress-to-100kb`, `200kb`, `300kb`, `500kb`, `1mb`, `/image/compress-to-20kb`, `50kb`, `100kb`) to **`#hash` fragment URLs** (`/pdf/compress#200kb`, `/image/compress#50kb`), which Google strips and cannot index separately.
   - **Added `noindex, follow`** (`NOINDEX_SLUGS`) to **14 tool URLs** (including `/social/youtube-thumbnail-downloader`, `/social/youtube-tag-extractor`, `/utility/pomodoro-timer`, `/utility/typing-speed-test`, `/utility/fancy-text-generator`, `/utility/text-repeater`, `/utility/dice-roller`, `/social/whatsapp-direct-chat`, `/social/instagram-caption-copier`), while initially injecting an invalid `<head><meta name="robots" content="noindex, follow"></head>` inside `<body>` in `components/ToolLayout.tsx` (later moved to Metadata API in `c1bba7e`).
   - **Rewrote internal navigation & blog links to `#hash` URLs** across `components/Footer.tsx`, `components/Navbar.tsx`, `components/LandingToolGrid.tsx`, `components/MobileBottomNav.tsx`, `lib/categories-data.ts`, `lib/presets-data.ts`, and `content/blog/*.mdx`.
   - **Nov 26 partial revert (`0769bcc`) was incomplete:** It removed those 8 compression redirects from `next.config.ts` and `app/sitemap.ts` and reduced `NOINDEX_SLUGS` from 14 to 5, **but left every internal link pointing to `/pdf/compress#200kb` / `/image/compress#50kb` / `/tools/online-signature-maker#resize`**, leaving the restored target-KB pages orphaned of internal PageRank.
2. **Nov 8–11 Hosting & `<head>` Script Changes (`3626505`..`3fef0f8`, `c1bba7e`, `396bcf1`):**
   - Migrated from Vercel to **Cloudflare Workers (`@opennextjs/cloudflare`)** with `incrementalCache: "dummy"`, `wrangler.jsonc` `"workers_dev": true` (exposing an unblocked duplicate `.workers.dev` origin), and `next.config.ts` `images` optimization without an `IMAGES` binding in `wrangler.jsonc`.
   - `app/layout.tsx` injects Google AdSense (`adsbygoogle.js`) and GA4 (`gtag/js`) at the **very top of `<head>`** (`n.parentNode.insertBefore(s, n)`), ahead of stylesheets and font preloads.
   - `396bcf1` enforced `MAX_TITLE_LENGTH = 65` via `lib/seo-title.ts`, silently truncating **46/52 blog titles** and **108/145 site titles** right before the Nov 14–24 ranking collapse.
3. **Site-wide Mobile LCP Failure (128 URLs > 2.5s, Group LCP 3.9s):**
   - **Blog template (`app/blog/[slug]/page.tsx`):** Raw `<img>` cover image with no `width`/`height`, no `fetchPriority="high"`, no `<link rel="preload" as="image">`, no responsive `srcSet`/`sizes`; **39/52 posts** reference `.jpg` or >150 KB images (up to **791 KB**), and **34/52 MDX posts** embed a **second duplicate raw `<img>`** in the body. Above-the-fold mobile space is pushed down ~600–750px by leaderboard ad slot, breadcrumb, H1, `AuthorBio`, description, tags, and a boilerplate box.
   - **Global Root Shell (`app/layout.tsx`):** Hydrates heavy client components on every blog & tool page — `Navbar` imports `ALL_TOOLS` from `LandingToolGrid.tsx` (80 KB `'use client'` + `framer-motion` + ~60 Lucide icons); `MobileBottomNav` imports `NOINDEX_SLUGS` from `lib/seo-config.ts` (248 KB, which imports `lib/tool-deep-dives.ts` 954 KB!); `Footer` (40 KB `'use client'`), `CookieConsent` (renders a large fixed GDPR modal on cold mobile loads over the viewport), `PWAInstaller` (registers `public/sw.js` which precaches 9 routes on first visit), `NavigationProgressBar`, and `Toaster` (`sonner`).
   - **Tool pages (`components/ToolLayout.tsx`, ~88 routes):** Wraps the entire page including `<h1>` and interactive studio in `<motion.div initial={{ opacity: 0, y: 12 }}>`, hiding the LCP element (`opacity: 0`) until `framer-motion` + `SEOContent.tsx` + `lib/tool-deep-dives.ts` (954 KB) + `lib/seo-config.ts` (248 KB) download and hydrate on the client.

---

## 1. Architecture & Stack Inventory

| Component | Current State on `origin/main` | Issues Found |
| :--- | :--- | :--- |
| **Framework** | Next.js `16.3.3` App Router, React `19.2.8`, Tailwind CSS v4 + `@tailwindcss/typography` | Next.js 16 `proxy.ts` used; local `node_modules` missing; `next/dist/docs` not yet synced |
| **Hosting / Build** | Cloudflare Workers via `@opennextjs/cloudflare` `1.20.16` (`open-next.config.ts`, `wrangler.jsonc`) | `"workers_dev": true` exposes duplicate `*.workers.dev` domain; `incrementalCache: "dummy"`; `next.config.ts` configures `images.formats` without Cloudflare `IMAGES` binding |
| **Root Layout** | `app/layout.tsx` | Prepends `adsbygoogle.js` + `gtag/js` above CSS in `<head>`; sets global `alternates.canonical: '/'`; mounts heavy `'use client'` shell (`Navbar`, `Footer`, `MobileBottomNav`, `CookieConsent`, `PWAInstaller`, `Toaster`) on all pages |
| **Blog Template** | `app/blog/[slug]/page.tsx`, `app/blog/layout.tsx`, `app/blog/page.tsx`, `lib/blog.ts`, `components/blog/AuthorBio.tsx`, `components/blog/BlogFilterableList.tsx` | Raw `<img>` hero (no preload, no `fetchPriority="high"`, no `width`/`height`, no `srcSet`), duplicate MDX image, eager client `AdSlot`/`RelatedToolsSection`, no related-posts links, `datePublished === dateModified`, truncated titles/descriptions, generic portal-notice boilerplate |
| **Homepage** | `app/page.tsx`, `components/LandingToolGrid.tsx`, `components/HomepageKnowledgeHub.tsx`, `components/HomepageTrustSection.tsx`, `components/HomepageCSCBanner.tsx`, `components/HomepageFAQAccordion.tsx` | Raw `<img>` for `/bging.webp`, 2 live external requests to `api.producthunt.com` SVGs, `framer-motion` `initial={{ opacity: 0 }}` on tool cards, `HomepageKnowledgeHub` lists only 43 of 52 blog posts (missing the 9 newest Nov posts) |
| **Tool & Category Pages** | `components/ToolLayout.tsx`, `components/SEOContent.tsx`, `components/CategoryHubPage.tsx`, `app/tools/[slug]/page.tsx`, `app/tools/*.tsx` | `ToolLayout` hides content with `<motion.div initial={{ opacity: 0 }}>`; `SEOContent` & `CategoryHubPage` are `'use client'` importing `SEO_REGISTRY` (248 KB) + `TOOL_DEEP_DIVES` (975 KB total); `/tools/aadhaar-card-print` has a 77-char title |
| **Fonts & CSS** | `Inter` via `next/font/google` (`display: 'swap'`), `app/globals.css` | Heavy `backdrop-filter: blur(28px..36px)` + inline SVG `feTurbulence` noise texture; `scroll-behavior: smooth` |
| **Robots & Sitemap** | `app/robots.ts`, `app/sitemap.ts`, `app/feed.xml/route.ts`, `proxy.ts` | `robots.ts` blocks `/api/`, which blocks `/api/og` OG images; `sitemap.ts` emits 172 URLs; `proxy.ts` only redirects exact host `filezenith.com` (not `*.workers.dev`) |

---

## 2. Git History Timeline (Nov 2026 Regression Analysis)

| Date | Commit | Change | SEO / CWV Impact |
| :--- | :--- | :--- | :--- |
| 2026-10-05 | `b3fefd4` | Removed 4 social downloader pages (`youtube-downloader`, `youtube-shorts-downloader`, `twitter-downloader`, `linkedin-downloader`) without redirects (earlier `6f63914` deleted `instagram-downloader`, `instagram-reels-downloader`) | **6 URLs returning 404** (exact match to GSC "Not found (404): 6") |
| 2026-11-01 | `6e40828`, `1d75c20`, `df235e3` | Removed Firebase from blog, switched to static MDX, added font swap | Positive static shift, but left large JPG banners unoptimized |
| 2026-11-02 | `75e82b8`, `0358b9f` | Added `force-static`, `dynamicParams = false`, `proxy.ts` matching `.txt`/`.xml` | OK for static routes |
| 2026-11-06 | `c6383d4` | Added `prefetch={false}` on nav links, blocked AI/scraper bots in `robots.ts`, fixed sitemap build date | Safe |
| **2026-11-08** | **`36b627b`** | **Consolidated 23 URLs via 301s (8 target-KB pages -> `#hash`), added `NOINDEX_SLUGS` (14 tools), rewrote nav/blog links to `#hash` URLs** | **Major root cause:** De-indexed top compression & utility pages; spiked "Page with redirect" (27) & "Excluded by noindex" (11) |
| **2026-11-08..11** | `3626505`..`3fef0f8` | Migrated to **Cloudflare Workers (`@opennextjs/cloudflare`)** | Exposed `.workers.dev`; `next/image` lacks CF Images binding; dummy cache config |
| **2026-11-11** | `c1bba7e` | Moved AdSense & GA4 loaders into inline `<head>` prepending scripts before CSS; added `CookieConsent` modal + reserved `AdSlot` heights | Delayed FCP/LCP on mobile; fixed Consent popup covers mobile viewport on first load |
| **2026-11-11** | `396bcf1` | Enforced `MAX_TITLE_LENGTH = 65` via `lib/seo-title.ts` | Truncated **46/52 blog titles** & **108/145 tool titles**, cutting keyword modifiers |
| 2026-11-11 | `07cebe4`, `c1f5803` | Deleted `app/admin/*` (6 routes); added bike EMI & step-up SIP calculators + `/pdf/compress-to-50kb` redirect | `/admin/*` returns 404 if previously discovered |
| 2026-11-13 | `65092e9`..`89aa4bb` | Added 9 new Nov blog guides (UPSC Prelims, RRB Group D, Maharashtra 7/12, Army Agniveer, E-Way Bill, UPPCL, etc.) | **Never added to `HomepageKnowledgeHub.tsx`** -> orphan / low internal link equity -> Crawled/Discovered not indexed |
| 2026-11-26 | `0769bcc` | Removed 8 compression redirects from `next.config.ts` & `sitemap.ts`; trimmed `NOINDEX_SLUGS` from 14 to 5 | **Incomplete fix:** Internal links still point to `#hash` URLs; 5 tools still `noindex`; `redirect-map.json` still lists old redirects |

---

## 3. Complete Issue & File Inventory

### A. Core Web Vitals / Mobile LCP (> 2.5s on 128 URLs, Group LCP 3.9s)
1. **`app/layout.tsx`**:
   - Inline scripts `google-adsense-loader` and `ga4-loader` use `n.parentNode.insertBefore(s, n)`, placing external third-party scripts at index 0 of `<head>` ahead of `<link rel="stylesheet">` and font preloads.
   - Imports & mounts heavy `'use client'` global chrome on every route: `Navbar`, `Footer`, `MobileBottomNav`, `PWAInstaller`, `CookieConsent`, `NavigationProgressBar`, `Toaster`.
   - Missing `<link rel="preconnect">` for `fonts.gstatic.com` (and unnecessary early `preconnect` to 3 Google ad/consent origins competing with critical assets).
2. **`app/blog/[slug]/page.tsx`**:
   - Imports `Image` from `next/image` at line 3 but renders a raw `<img src={post.image} loading="eager" className="w-full h-full object-cover" />` without `width`/`height`, without `fetchPriority="high"`, without `<link rel="preload" as="image">`, and without responsive `srcSet`/`sizes`.
   - Places leaderboard `AdSlot`, breadcrumb, H1, `AuthorBio`, full description, tags, and a generic 5-line attribution box above the hero image, pushing the hero image to the bottom of / below the initial mobile fold.
   - Eagerly bundles `'use client'` `AdSlot` and `RelatedToolsSection` above/below content without code-splitting below-the-fold widgets.
3. **`content/blog/*.mdx` & `lib/blog.ts` & `public/blog/*`**:
   - **34 of 52 MDX posts** embed a duplicate `![...](/blog/...)` image inside the article body right below the template's hero image, rendered as a raw `<img>` without `loading="lazy"` or `width`/`height`.
   - **39 of 52 blog posts** reference `.jpg` or >150 KB images — even where a `.webp` already exists (`eway-bill-guide.webp`, `uppcl-apdcl-electricity-bill-guide.webp`, `rrb-ntpc-group-d-guide.webp`, `age-calculator.webp`, `emi-calculator.webp`, `pdf-merge.webp`, `pdf-compression.webp`, `exam-guide.webp`).
   - **14 blog `.jpg` images have NO `.webp`/`.avif` version** and weigh **472 KB – 791 KB**:
     - `public/blog/image-compression.jpg` (791.1 KB)
     - `public/blog/ssc-gd-constable-photo-guide.jpg` (742.2 KB)
     - `public/blog/unlock-pdf.jpg` (729.4 KB)
     - `public/blog/passport-maker.jpg` (692.5 KB)
     - `public/blog/rrb-ntpc-photo-signature-guide.jpg` (675.5 KB)
     - `public/blog/ibps-sbi-po-photo-guide.jpg` (673.8 KB)
     - `public/blog/remove-background.jpg` (670.4 KB)
     - `public/blog/signature-resizer.jpg` (639.4 KB)
     - `public/blog/pdf-to-200kb.jpg` (638.0 KB)
     - `public/blog/pdf-to-excel-guide.jpg` (624.8 KB)
     - `public/blog/pdf-to-word.jpg` (595.1 KB)
     - `public/blog/jee-cuet-photo-guide.jpg` (557.3 KB)
     - `public/blog/electricity-bill-guide.jpg` (496.7 KB)
     - `public/blog/compress-pdf-100kb-guide.jpg` (472.2 KB)
   - Also `public/bging.png` (1,471.8 KB) and `public/ad-poster.jpg` (803.3 KB) sit unoptimized in `public/`.
4. **`app/blog/page.tsx` & `components/blog/BlogFilterableList.tsx`**:
   - `BlogFilterableList` is `'use client'` and renders raw `<img>` tags for **all 52 posts simultaneously** with no `loading="lazy"` and no `width`/`height`.
5. **`components/Navbar.tsx` (66 KB), `components/LandingToolGrid.tsx` (80 KB), `components/MobileBottomNav.tsx` (27.9 KB), `components/Footer.tsx` (40 KB)**:
   - `Navbar` imports `ALL_TOOLS` from `LandingToolGrid.tsx`, bundling `framer-motion` + ~60 icons + 100+ tool search definitions into every page.
   - `MobileBottomNav` imports `NOINDEX_SLUGS` from `lib/seo-config.ts` (248 KB, which imports `lib/tool-deep-dives.ts` 954 KB).
   - `Navbar` and `Footer` render raw `<img>` tags for `/filezenith-logo.png` (62.3 KB) without `width`/`height` on `Footer`.
6. **`components/ToolLayout.tsx` (29.9 KB), `components/SEOContent.tsx` (37.5 KB), `components/CategoryHubPage.tsx` (58.4 KB)**:
   - `ToolLayout` wraps its `<h1>` and studio in `<motion.div initial={{ opacity: 0, y: 12 }}>` on ~88 routes, blocking LCP paint until hydration.
   - `SEOContent` and `CategoryHubPage` are `'use client'`, bundling `SEO_REGISTRY` (248 KB) + `TOOL_DEEP_DIVES` (954 KB + 21 KB) into client JS.
7. **`app/page.tsx` & `components/HomepageTrustSection.tsx`**:
   - Raw `<img>` for `/bging.webp` (no `width`/`height` or `<link rel="preload">`).
   - Two external requests to `https://api.producthunt.com/widgets/embed-image/v1/product_review.svg?...` (one directly in the hero above the fold).
8. **`components/CookieConsent.tsx`, `components/PWAInstaller.tsx`, `public/sw.js`, `app/globals.css`**:
   - `CookieConsent` renders a large fixed overlay on initial unconsented mobile load (`bottom-[5.5rem] z-[60]`).
   - `PWAInstaller` registers `public/sw.js` immediately on mount, precaching 9 routes in the background during initial page load.
   - `app/globals.css` applies expensive `backdrop-filter: blur(28px..36px)` + inline SVG `feTurbulence` noise texture.

---

### B. Page Indexing Failures (59 Not Indexed in GSC)

1. **Page with redirect — 27 URLs (Failed):**
   - `next.config.ts` defines **42** 301 redirect rules (`redirects()`).
   - **7 overlapping route files** exist simultaneously with `next.config.ts` redirects: `app/pdf/page.tsx`, `app/image/page.tsx`, `app/utility/page.tsx`, `app/social/page.tsx`, `app/image/to-pdf/page.tsx` (307 `redirect()`), `app/image/png-to-pdf/page.tsx` (307 `redirect()`), `app/utility/roll-the-dice/page.tsx` (307 `redirect()`).
   - **Internal links pointing to 301-redirected URLs:**
     - `/image/png-to-pdf` (`app/studio/page.tsx`, `components/Footer.tsx`, `components/SEOContent.tsx`, `lib/seo-config.ts`)
     - `/image/to-pdf` (`lib/seo-config.ts`)
     - `/tools/ibps-photo-resizer` (`content/blog/ibps-sbi-po-photo-signature-guidelines.mdx`)
     - `/tools/railway-rrb-photo-resizer` (`content/blog/rrb-group-d-exam-date-2026-ntpc-apply-result-guide.mdx`)
     - `/tools/signature-resizer-10-to-20kb` (`content/blog/how-to-resize-signature-online.mdx`, `content/blog/rrb-ntpc-photo-signature-guidelines-2026.mdx`)
     - `/guides/ssc-photo-size-requirements`, `/guides/upsc-photo-size-requirements`, `/guides/jpeg-vs-png-for-online-forms`, `/guides/photo-size-and-file-size-explained` (`components/SEOContent.tsx`)
   - **Leftover `#hash` internal links from `36b627b` starving dedicated target pages:**
     - `/pdf/compress#100kb` (11 files), `#200kb` (22 files), `#300kb` (2 files), `#500kb` (3 files), `#1mb` (5 files)
     - `/image/compress#20kb` (11 files), `#50kb` (16 files), `#100kb` (7 files)
   - `public/redirect-map.json` still lists the 8 reverted target-KB redirects.
   - `proxy.ts` redirects `filezenith.com` -> `www.filezenith.com` (301).

2. **Not found (404) — 6 URLs (Failed):**
   - **6 deleted social downloader pages** (removed in `b3fefd4` & `6f63914` with no redirect/410 mapping): `/social/youtube-downloader`, `/social/youtube-shorts-downloader`, `/social/twitter-downloader`, `/social/linkedin-downloader`, `/social/instagram-downloader`, `/social/instagram-reels-downloader` (plus 6 deleted `/admin/*` pages from `07cebe4`).
   - **3 active broken 404 internal links in blog MDX:**
     - `/pdf/pdf-to-jpg` in `content/blog/how-to-split-pdf-pages-online-free-privately.mdx` (valid route: `/pdf/to-image`)
     - `/tools/passport-size-photo-maker` in `content/blog/indian-army-agniveer-result-photo-guidelines-2026.mdx` (valid route: `/image/passport-maker`)
     - `/utility/in-hand-salary-calculator` in `content/blog/hra-rent-receipt-format-income-tax-exemption-guide.mdx` (valid route: `/utility/salary-calculator`)

3. **Excluded by `noindex` tag — 11 URLs:**
   - Commit `36b627b` (Nov 8) added `noindex, follow` via `NOINDEX_SLUGS` in `lib/seo-config.ts` to 14 public tools (13 active routes). `0769bcc` (Nov 26) removed 9 of them, leaving **5 public tools still `noindex`**: `/utility/coin-flip`, `/utility/roll-the-dice`, `/utility/spin-the-wheel`, `/utility/random-number-picker`, `/utility/glassmorphism-generator`.
   - Conversely, `app/not-found.tsx` and the `!post` guard in `app/blog/[slug]/page.tsx` lack `robots: { index: false }` (falling back to `index: true` from `app/layout.tsx`).

4. **Duplicate, Google chose different canonical than user — 1 URL:**
   - `app/layout.tsx` sets `alternates: { canonical: '/' }` at the root, causing any unconfigured or error route to declare the homepage `/` as its canonical.
   - `SEO_REGISTRY['/tools/signature-resizer-10-to-20kb'].slug` in `lib/seo-config.ts` still points to `'/tools/online-signature-maker#resize'`.
   - `wrangler.jsonc` has `"workers_dev": true`, allowing Google to access and potentially canonicalize a duplicate `*.workers.dev` origin.
   - `app/robots.ts` sets `disallow: '/api/'`, blocking `/api/og?...` OpenGraph images referenced by ~115 pages.

5. **Crawled - currently not indexed (6) & Discovered - currently not indexed (8):**
   - **9 newest Nov 2026 blog posts** (`eway-bill-login-gst-portal-rules-pdf-download-guide`, `how-to-convert-pdf-to-excel-spreadsheet-free`, `how-to-split-pdf-pages-online-free-privately`, `indian-army-agniveer-result-photo-guidelines-2026`, `maharashtra-7-12-digital-satbara-utara-guide`, `rrb-group-d-exam-date-2026-ntpc-apply-result-guide`, `ssc-cgl-photo-signature-upload-rules-2026`, `uppcl-view-bill-apdcl-bill-online-check-download-guide`, `upsc-prelims-2026-exam-date-otr-registration-result-guide`) are **completely absent from `components/HomepageKnowledgeHub.tsx`**.
   - **31 of 52 blog posts** have `< 2` inbound links outside `BlogFilterableList`/`KnowledgeHub`, and **`app/blog/[slug]/page.tsx` renders zero related blog post links**.
   - **16 of 52 blog posts have < 800 words** (lowest: `emi-calculator-guide` 261w, `age-calculator-india` 265w, `how-to-merge-pdf-files-free` 329w, `compress-pdf-without-losing-quality` 360w, `upsc-photo-size-requirements` 533w, `rrb-photo-size-requirements` 535w, `neet-photo-size-requirements` 538w, `how-to-reduce-image-size-without-losing-quality` 541w, `how-to-compress-image-to-100kb` 567w, `jpeg-vs-png-for-online-forms` 576w, `photo-size-and-file-size-explained` 576w, `how-to-resize-photo-for-online-application` 627w, `how-to-compress-image-to-50kb` 658w, `how-to-resize-signature-online` 687w, `ssc-photo-size-requirements` 696w, `how-to-compress-image-to-20kb` 739w).
   - `app/blog/[slug]/page.tsx` injects an identical 5-line generic portal-dimensions attribution box onto every post, including unrelated financial/utility posts.

---

### C. On-Page SEO & CTR Issues (0.6% CTR, Avg Position 16)

- **Titles:** `46/52` blog posts have titles outside 50–60 chars (most 70–99 chars) and get truncated mid-thought by `lib/seo-title.ts` (`MAX_TITLE_LENGTH = 65`). `app/tools/aadhaar-card-print/page.tsx` renders a 77-char title bypassing `metadataTitle()`. `app/blog/[slug]/page.tsx` mismatches `openGraph.title` (`normalizeTitle`) vs `twitter.title` (raw `post.title`).
- **Meta Descriptions:** `27/52` blog posts, `32/100` `SEO_REGISTRY` tools, and `11/23` `PRESET_REGISTRY` items fall outside 130–165 chars (up to 229 chars), causing SERP truncation.
- **Schema / Freshness:** `app/blog/[slug]/page.tsx` sets `dateModified: post.date` (identical to `datePublished`), `lib/blog.ts` ignores `dateModified` frontmatter even though `components/blog/AuthorBio.tsx` reads it, and `articleJsonLd` sets `inLanguage: 'en-US'` while `openGraph.locale` is `en_IN`. `app/blog/page.tsx` uses `Organization` ("FileZenith Editorial Team") in `Blog` schema while individual posts use `Person` ("Aaradhya Pathak") + `Snab Innovations`.

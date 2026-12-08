# FileZenith Technical SEO & Compliance Implementation Plan (`SEO-IMPLEMENTATION-PLAN.md`)

Changes are grouped into Critical, High Priority, and Medium Priority workstreams, executed incrementally on a dedicated branch created from clean commit `732e3ef` (`main`), preserving all file-processing capabilities and Phase 2B/2B.1 CWV optimizations.

---

## Critical Priority

### C1. Fix Privacy, Legal Compliance, Encryption Accuracy & Disclose Network Behavior
- **Files to edit:** `app/privacy/page.tsx`, `app/security/page.tsx`, `app/about/page.tsx`, `app/terms/page.tsx`, `app/contact/page.tsx`, `app/api/contact/route.ts`, `app/tools/html-to-pdf/page.tsx`, `app/tools/pan-card-photo-resizer/page.tsx`, `app/tools/online-signature-maker/page.tsx`, `app/tools/aadhaar-card-print/page.tsx`, `app/pdf/mask-aadhaar/page.tsx`, `app/pdf/combine-marksheets/page.tsx`, `app/image/visa-photo-maker/page.tsx`, `components/CategoryHubPage.tsx`, `components/ToolLayout.tsx`, `components/LandingToolGrid.tsx`, `components/Footer.tsx`, `components/Navbar.tsx`, `lib/seo-config.ts`, `lib/categories-data.ts`, `lib/tools-nav-list.ts`, `lib/tool-deep-dives.ts`, affected `content/blog/*.mdx`, `public/llm.txt`, `public/llms.txt`, `public/llms-full.txt`, `lib/image-engine.ts`.
- **Files to create:** `app/data-processing/page.tsx`, `lib/tool-processing-modes.ts` (authoritative mapping of purely local JS/Canvas vs CDN-assisted WASM/model tools vs server/network-assisted tools).
- **Routes affected:** `/privacy`, `/security`, `/about`, `/terms`, `/contact`, `/data-processing`, `/api/contact`, `/tools/*`, `/pdf/*`, `/image/*`, `/social/*`, `/utility/*`, category hubs, blog articles.
- **Expected outcome:** Zero unverified `HIPAA`/`GDPR`/`SOX`/`UIDAI`/`RBI`/100%-acceptance claims; accurate description of `128-bit RC4` PDF password encryption; clear disclosure of `/api/fetch-url`, `/api/download-image`, `/api/contact`, `@imgly/background-removal` (`staticimgly.com`), `tesseract.js` (`cdn.jsdelivr.net`), YouTube `oembed`/`noembed`, Google Fonts (Signature Maker), third-party embeds, browser memory/file limits, and tab-close behavior; `ToolLayout` accurately labels local `speechSynthesis` vs network tools; `api/contact` stops logging PII to `console.error`; `lib/image-engine.ts:404` stops embedding `file.name` in errors.
- **Regression risk:** Low (copy + config changes only; zero impact on PDF/image processing algorithms).
- **Validation method:** Repo-wide regex check for forbidden compliance/guarantee/review terms; automated & Playwright HTML check verifying local vs network trust notice near upload controls; `tsc --noEmit` & production build.

### C2. Repair PWA Service Worker Offline Behavior & Manifest Icons
- **Files to edit:** `public/sw.js`, `public/manifest.json`, `components/PWAInstaller.tsx`, `components/DeferredGlobalOverlays.tsx`, `app/download-app/page.tsx`, `app/layout.tsx`.
- **Files to delete:** Root `sw.js` duplicate stub.
- **Files to create:** Square `public/icon-192x192.png` and `public/icon-512x512.png` (using `sharp` from existing logo on solid background so `192x192` & `512x512` dimensions match strictly).
- **Routes affected:** Global root layout, `/download-app`, `manifest.json`, `/sw.js`.
- **Expected outcome:** Valid PWA installability (`192x192` & `512x512` PNGs, valid `purpose`); `public/sw.js` safely caches only `response.ok` same-origin GETs + `/_next/static/*` assets required for offline hydration without claiming offline support for network-dependent tools; clean mobile overlay z-index/spacing; remove duplicated SW registration & adjust honest copy.
- **Regression risk:** Medium (service worker caching bugs can stick stale chunks; mitigate by bumping cache version key and checking `response.ok` + `same-origin`).
- **Validation method:** Verify PNG dimensions with `sharp`/`file`; inspect `manifest.json` & `/sw.js` syntax; run Puppeteer/Lighthouse PWA & console checks.

### C3. Fix Structured Data Duplication, Redirected Breadcrumb URLs, Invisible `FAQPage`, Duplicate `<h1>`
- **Files to edit:** `lib/seo-config.ts`, `lib/seo-tool-payload.ts`, `components/CategoryHubPage.tsx`, `components/SEOContent.tsx`, `app/utility/pages-to-word/layout.tsx`, `app/utility/word-to-pages/layout.tsx`, `app/utility/markdown-editor/page.tsx`.
- **Routes affected:** All `~90` tool routes, all `11+` category hubs, `/utility/markdown-editor`, `/utility/pages-to-word`, `/utility/word-to-pages`, `/govt-job-tools`.
- **Expected outcome:** Strictly `1` `<h1>` on every route (fix `/utility/markdown-editor` preview H1); `0` duplicate JSON-LD types (`WebSite`, `Organization`, `FAQPage`, `BreadcrumbList`, `WebApplication`, `HowTo`) across tool & hub pages; `100%` of `FAQPage` questions verified visible in SSR `<main>` text (especially `/govt-job-tools`); `BreadcrumbList` links to canonical `*-tools` / `/govt-job-tools` URLs (zero 301-redirect items).
- **Regression risk:** Low.
- **Validation method:** Build-time JSON-LD parser & validator test script over every built HTML page checking uniqueness, schema validity, canonical URLs, no ratings, and 100% visible FAQ text matching.

### C4. Technical Foundation Guardrails (`eslint.config.mjs`, `robots.ts`, `sitemap.ts`, `next.config.ts`, `proxy.ts`, `not-found.tsx`)
- **Files to edit:** `eslint.config.mjs`, `app/robots.ts`, `app/sitemap.ts`, `next.config.ts`, `proxy.ts`, `app/not-found.tsx`.
- **Routes affected:** Global headers/redirects, `/robots.txt`, `/sitemap.xml`, `404` page.
- **Expected outcome:** `npm run lint` runs cleanly without OOM (ignoring `.open-next/**`); `robots.ts` explicitly supports `Googlebot` and `Bingbot` and `/api/og` while blocking `/api/`; `sitemap.ts` uses maintainable non-stale per-route `lastModified` dates (`content/blog/*.mdx` mtimes + explicit config dates) and clean `/api/og` images; `next.config.ts` stops marking mutable `/pdf.worker.min.mjs` as 1-year `immutable` while keeping `/_next/static/*` & versioned media cached; `/llms-full.txt` gets text headers; `proxy.ts` excludes only truly exempt asset routes while keeping non-www `manifest.json` canonical if needed; `app/not-found.tsx` cleans unused imports and ensures proper non-indexed 404 rendering.
- **Regression risk:** Low (keep `redirects()` 1-hop invariant & `filezenith.com -> www.filezenith.com` 301 intact).
- **Validation method:** Run `npm run lint`, `npm run typecheck`, `npm run build`, and validate `sitemap.xml` & `robots.txt` HTTP responses & URL integrity.

---

## High Priority

### H1. Normalize Metadata, Build-Time Validation, OG Images & Broken `SearchAction`
- **Files to edit:** `lib/seo-config.ts`, `lib/categories-data.ts`, `lib/presets-data.ts`, `app/layout.tsx`, `app/studio/page.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/contact/layout.tsx`, `app/download-app/layout.tsx`, `app/editorial-policy/page.tsx`, `app/affiliate-disclosure/page.tsx`, `content/blog/*.mdx` (overlong titles/descriptions), `lib/seo-tool-payload.ts`.
- **Files to create:** `scripts/validate-seo.mjs` (build/test gate validating required tool SEO fields, canonical URLs, indexability, unique non-excessive titles/descriptions, JSON-LD, sitemap, robots, and no self/redirected related links).
- **Routes affected:** All indexable routes (especially `94` descriptions `> 160` chars, `56` titles `> 60` chars, `6` short titles, `3` short descriptions, `/editorial-policy`, `/affiliate-disclosure`, `/studio?q=...`).
- **Expected outcome:** Every indexable tool, hub, trust page, and guide has an intent-matched `45–60` char title (where natural without awkward truncation), `140–160` char description, self-referencing `www` canonical, lightweight `/api/og` / image metadata (`og:*` & `twitter:*`), and working `?q=` initial query handling in `/studio` (wrapped safely in `<Suspense>` for static prerendering).
- **Regression risk:** Low.
- **Validation method:** Automated assertions in `scripts/validate-seo.mjs` + Playwright check of `/studio?q=compress`.

### H2. Tool Template Parity, Priority Route Differentiation & Exam Source Citations
- **Files to edit:** `lib/presets-data.ts`, `lib/seo-config.ts`, `lib/tool-deep-dives.ts`, `components/SEOContent.tsx`, `components/ToolLayout.tsx`, `app/tools/[slug]/page.tsx`, `app/tools/pan-card-photo-resizer/page.tsx`, `app/tools/online-signature-maker/page.tsx`, `app/tools/aadhaar-card-print/page.tsx`, `app/image/passport-maker/page.tsx`, `app/image/visa-photo-maker/page.tsx`, `app/pdf/compress-to-*/page.tsx`, `app/image/compress-to-*/page.tsx`.
- **Routes affected:** All `~90` tool pages + `14` `/tools/[slug]` + `4` `/tools/*` pages.
- **Expected outcome:** Consistent tool template sections (Breadcrumbs, H1, 2–3 sentence intro, accurate privacy note near uploader, working tool, 3–6 step How to Use, When to Use, specs/compatibility, troubleshooting, contextual workflow related tools without self-links, visible FAQs matching FAQPage JSON-LD, links to `/privacy` and `/security` and `/data-processing`); exam/form/size pages include official verification notice (*"File requirements can change. Confirm the latest dimensions, format and size limits on the official application portal before uploading."*) and per-exam official portal citations (`ssc.gov.in`, `upsconline.nic.in`, `ibps.in`, `rrbcdg.gov.in`, Protean NSDL/UTIITSL, Passport Seva, UIDAI, NTA); clear intent differentiation between `/tools/signature-resizer-10-to-20kb` (10–20 KB exam compressor) vs `/tools/online-signature-maker` (canvas draw/type/sign), and `/image/passport-maker` vs `/image/visa-photo-maker`; fill missing `TOOL_DEEP_DIVES` entries (IBPS, RRB, PAN, online-signature-maker, clean-black-white-signature, gate-signature-resizer); clean redirected orphan keys out of `SEO_REGISTRY` & `TOOL_DEEP_DIVES`.
- **Regression risk:** Low.
- **Validation method:** Visual/HTML word-count, breadcrumb, disclaimer, and related-link checks via `scripts/validate-seo.mjs` + Playwright inspection.

### H3. Internal Linking Architecture: Navbar, Footer, `/sitemap` HTML Directory & `/social-tools` Fix
- **Files to edit:** `components/Navbar.tsx`, `components/NavbarPanels.tsx`, `components/Footer.tsx`, `lib/categories-data.ts`, `app/social-tools/page.tsx`, `app/productivity-tools/page.tsx`, `app/text-tools/page.tsx`, `components/ToolLayout.tsx`.
- **Files to create:** `app/sitemap/page.tsx` (clean crawlable HTML tool & guide directory grouped by hub & priority workflows, including `/utility/text-repeater` and `/data-processing` and `/private-file-tools`).
- **Routes affected:** All pages (global nav/footer), `/sitemap`, `/social-tools`, `/productivity-tools`, `/text-tools`, `/utility/text-repeater`, `/pdf/*`, `/image/*`, `/tools/*`.
- **Expected outcome:** Top nav links clearly to `PDF Tools` (`/pdf-tools`), `Image Tools` (`/image-tools`), `Government Tools` (`/govt-job-tools`), `Utility Tools` (`/utility-tools`), `Guides` (`/blog`), and `Privacy` (`/privacy`); Footer uses Next `<Link>` consistently and links `About`, `Contact`, `Privacy`, `Security`, `Data Processing`, `Terms`, `Editorial Policy`, `Affiliate Disclosure`, `HTML Sitemap` (`/sitemap`), and all major hubs cleanly; `0` orphan routes (`/utility/text-repeater` linked properly); `/social-tools` lists the actual `/social/*` tools cleanly and `deepDive` renders on all 11 existing hubs; `"Explore Hub"` & related links in `ToolLayout`/`SEOContent` use contextual workflow clusters without self-links.
- **Regression risk:** Low (keep navbar/footer DOM compact so HTML size stays `< 250 KB` on `/`!).
- **Validation method:** HTML crawl verifying `0` orphan routes, `0` broken links, `0` redirect-target links, `0` self-links, and `/` uncompressed HTML stays `< 250 KB`.

### H4. Accessibility Remediation (WCAG AA Interactive & Semantic Audit)
- **Files to edit:** `app/globals.css`, `components/FileUploader.tsx`, `components/ToolLayout.tsx`, `components/SEOContent.tsx`, `components/HomepageFAQAccordion.tsx`, `components/Navbar.tsx`, `components/NavbarPanels.tsx`, `components/Footer.tsx`, `components/MobileBottomDrawer.tsx`, `components/CookieConsent.tsx`, `components/FileReadyModal.tsx`, `components/PWAInstaller.tsx`, `components/FullPageViewerModal.tsx`, `components/DocCropperModal.tsx`, `components/PDFPageGridList.tsx`, `components/CategoryHubPage.tsx`, `components/tools/ExamResizerStudio.tsx`, `components/tools/AadhaarPrintStudio.tsx`, `components/tools/PanCardResizerStudio.tsx`, `components/tools/SignatureMakerStudio.tsx`, `components/tools/HtmlToPdfStudio.tsx`, plus icon-only buttons / FAQ button headings in `app/image|pdf|utility/*/page.tsx`.
- **Routes affected:** All tool & hub pages globally.
- **Expected outcome:** Keyboard-operable dropzones/upload triggers (`tabIndex={0}`, `role="button"`, `Enter`/`Space` handling), ARIA live status/progress regions (`role="status"`, `aria-live="polite"`, `role="progressbar"` with `aria-valuenow`), `aria-label` on all icon-only buttons, keyboard-accessible desktop nav dropdowns (`aria-expanded`, `onClick`/Escape toggle), zero headings inside `<button>` elements, logical H1->H2->H3 hierarchy, global `:focus-visible` outlines, `@media (prefers-reduced-motion: reduce)` handling, WCAG AA contrast (`text-slate-600` instead of `slate-400`/`slate-300` for readable copy), and `aria-hidden="true"` on decorative SVGs.
- **Regression risk:** Medium (broad DOM touch across tool components — validate functionality carefully with Playwright tests + simulated Lighthouse Accessibility score).
- **Validation method:** Lighthouse Accessibility audit (`target >= 95`), Playwright keyboard navigation + ARIA attribute assertions, interactive file upload & processing smoke tests.

### H5. Dynamic Heavy-Library Splitting & Performance Preservation
- **Files to edit:** `lib/pdf-engine.ts`, `lib/image-engine.ts`, `lib/apple-engine.ts`, `lib/pdf-excel-engine.ts`, `lib/metadata-parser.ts`, `lib/unprotect.ts`, tool `app/**/page.tsx` & studio components importing `pdf-lib`/`xlsx` statically at module top level, `package.json` (remove unused `@ffmpeg-installer/ffmpeg`), `components/CategoryHubPage.tsx` (add `width`/`height` on hub background image).
- **Routes affected:** `/pdf/*` (19 pages), `/image/*` (7 pages), `/utility/*` (6 pages), `/tools/*` (3 studios), `/studio`, category hubs.
- **Expected outcome:** Heavy processing engines (`pdf-lib`, `xlsx`, `pdfjs-dist`, `tesseract.js`, `@imgly/background-removal`, `heic2any`, `docx`, `mammoth`) load dynamically on user interaction instead of bloating initial JS bundles; keep Phase 2B.1 simulated Mobile LCP `< 2.5 s` (`< 2.0 s` target), `CLS < 0.1`, `TBT < 200 ms`, `index.html < 250 KB`.
- **Regression risk:** Medium (must keep every converter call working seamlessly via `await import(...)`).
- **Validation method:** `tsc --noEmit`, `npm run build`, automated chunk inspection confirming `pdf-lib`/`xlsx` deferred, Playwright real PDF/image tool execution, and simulated Mobile Lighthouse on homepage + hubs + blogs + top tools.

---

## Medium Priority

### M1. Create `/private-file-tools` Hub & Expand `/download-app` Thin Content + Remove Unverified Social Proof
- **Files to edit:** `lib/categories-data.ts`, `app/download-app/page.tsx`, `components/CategoryHubPage.tsx`, `app/image/polaroid-maker/page.tsx`, `app/pdf/habit-tracker-planner/page.tsx`, `components/tools/HtmlToPdfStudio.tsx`.
- **Files to create:** `app/private-file-tools/page.tsx`.
- **Routes affected:** `/private-file-tools`, `/download-app`, category hubs, `/image/polaroid-maker`, `/pdf/habit-tracker-planner`.
- **Expected outcome:** `/private-file-tools` serves as an authoritative hub explaining local browser processing vs server/CDN exceptions, linking all core local-first tools + guides + `/data-processing` + `/security` + `/privacy`; `/download-app` grows beyond thin-content threshold (`> 400` honest words, no misleading `"100% offline"` tool claim); remove unverified `"★ Top Rated"` / `"★ Trending"` / `"Thousands of creators"` copy; add `openGraph` / `twitter` image metadata to `/editorial-policy`, `/affiliate-disclosure`, `/privacy`, `/terms`, `/contact`, `/download-app`.
- **Regression risk:** Low.
- **Validation method:** Built HTML word-count, OG tag, and wording checks.

### M2. Phase 8/9 Automated QA Suite & Deliverables
- **Files to create:** `scripts/validate-seo.mjs`, `tests/seo-and-jsonld.test.mjs` (Node built-in `node --test` suite wired into `"test"` in `package.json`), `SEO-CONTENT-MAP.md`, `REDIRECT-MAP.csv`, `VALIDATION-REPORT.md`, `SEARCH-CONSOLE-CHECKLIST.md`.
- **Validation scope:** Lint, `tsc --noEmit`, unit/SEO tests (`npm test`), production build, all hubs + homepage + top 20 tools + trust pages + `404` + `robots.txt` + `sitemap.xml` + `/api/og`, mobile navigation, real file conversion tests (PDF compress/merge + image resize/convert), simulated Mobile Lighthouse scores & accessibility checks.

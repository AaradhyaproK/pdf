# Google Search Console & Post-Deployment SEO Checklist (`SEARCH-CONSOLE-CHECKLIST.md`)

**Target Property:** `https://www.filezenith.com/` (canonical origin; non-www `filezenith.com/*` and `*.workers.dev/*` return `301` via [`proxy.ts`](file:///Volumes/PortableSSD/Macfiles/pdf/proxy.ts)).

---

## 1. Property, Canonicals & Redirect Verification (Day 0 — Immediately After Deploy)

1. Confirm DNS/CDN and Worker deployment serve `https://www.filezenith.com/` with `200 OK` and that `https://filezenith.com/` (excluding `/ads.txt` and `/app-ads.txt`) returns a single `301` redirect to `https://www.filezenith.com/`.
2. Confirm any `*.workers.dev` preview hostname returns `301` to `https://www.filezenith.com/` so preview deployments cannot enter Google's index.
3. Spot-check representative legacy and consolidated `308` redirects in production (`curl -ILs -o /dev/null -w '%{http_code} %{redirect_url}\n'`):
   - `/pdf/compress-to-50kb` → `/pdf/compress` (1 hop)
   - `/image/to-pdf` and `/image/png-to-pdf` → `/image/pics-to-pdf` (1 hop)
   - `/tools/ssc-cgl-photo-signature-resizer` → `/tools/ssc-photo-resizer` (1 hop)
   - `/tools/upsc-otr-photo-resizer` → `/tools/upsc-photo-resizer` (1 hop)
   - `/pdf` → `/pdf-tools`, `/image` → `/image-tools`, `/utility` → `/utility-tools`, `/social` → `/social-tools` (1 hop)
   - `/social/youtube-downloader` → `/social-tools` (1 hop)
4. Verify `/does-not-exist-check` returns HTTP `404` with `<meta name="robots" content="noindex, follow">` (never soft-404 `200`).
5. Verify `/ads.txt` works directly with `200 OK` on both `https://filezenith.com/ads.txt` and `https://www.filezenith.com/ads.txt`.

---

## 2. Sitemaps & Crawl Directives (Day 0)

1. Verify `https://www.filezenith.com/robots.txt` (`200 OK`, `text/plain`) declares `User-agent: Googlebot`, `User-agent: Bingbot`, allows `/api/og`, disallows `/api/`, and references `Sitemap: https://www.filezenith.com/sitemap.xml`.
2. Verify `https://www.filezenith.com/sitemap.xml` returns `200 OK`, contains all **182** canonical URLs (including `/govt-job-tools`, `/private-file-tools`, `/data-processing`, `/sitemap`, `/utility/text-repeater`, 52 blog articles, and 18 `/tools/*` routes), and contains zero `#` fragment URLs or `308` redirect sources.
3. In Google Search Console → **Indexing → Sitemaps**:
   - Remove any stale non-`www` sitemap submissions if present.
   - Submit `https://www.filezenith.com/sitemap.xml`.
4. Submit the same sitemap in **Bing Webmaster Tools** (`https://www.filezenith.com/sitemap.xml`).

---

## 3. URL Inspection & Priority Re-Indexing (Days 0–3)

Run **URL Inspection → Test Live URL → Request Indexing** on priority groups first:

1. **Homepage & Navigation Hubs:**
   - `/`
   - `/sitemap`
   - `/govt-job-tools`, `/pdf-tools`, `/image-tools`, `/utility-tools`, `/social-tools`, `/private-file-tools`, `/csc-cyber-cafe-tools`
2. **Trust & Architecture Pages:**
   - `/data-processing`, `/privacy`, `/security`, `/about`, `/editorial-policy`
3. **Top Previously Affected / High-Intent Tool URLs:**
   - `/pdf/compress`, `/pdf/compress-to-100kb`, `/pdf/compress-to-200kb`, `/pdf/compress-to-300kb`, `/pdf/compress-to-500kb`, `/pdf/compress-to-1mb`, `/pdf/merge`, `/pdf/mask-aadhaar`
   - `/image/compress`, `/image/compress-to-20kb`, `/image/compress-to-50kb`, `/image/compress-to-100kb`, `/image/passport-maker`, `/image/pics-to-pdf`
   - `/tools/ssc-photo-resizer`, `/tools/upsc-photo-resizer`, `/tools/pan-card-photo-resizer`, `/tools/signature-resizer-10-to-20kb`, `/tools/online-signature-maker`, `/tools/aadhaar-card-print`
   - `/utility/text-repeater` (previously orphaned; now linked from footer/hub/HTML sitemap)
4. **Top Blog Template Sample:**
   - `/blog`, `/blog/aadhaar-card-print-size-guide`, `/blog/ssc-cgl-photo-signature-upload-rules-2026`

---

## 4. Rich Results, Schema & Indexing Issue Validation (Days 1–14)

1. In GSC → **Indexing → Pages**, click **Validate Fix** on legacy issue buckets once deployed:
   - *Page with redirect* (confirm only intentional 308 sources appear; internal links now point directly to destinations)
   - *Excluded by ‘noindex’* (confirm public tools/hubs index cleanly while only 404/error templates emit `noindex`)
   - *Not found (404)* & *Crawled - currently not indexed*
2. Spot-check live HTML via Google **Rich Results Test** on:
   - `/` (`WebSite`, `Organization`, `SoftwareApplication`, `FAQPage`)
   - `/govt-job-tools` (`CollectionPage`, `BreadcrumbList`, `WebApplication`, `FAQPage` — verify visible accordion parity)
   - `/pdf/compress-to-100kb` (`BreadcrumbList`, `WebApplication`, `HowTo`, `FAQPage`)
   - `/blog/aadhaar-card-print-size-guide` (`Article`/`BlogPosting`, `BreadcrumbList`, `FAQPage`)
3. Confirm Search Console **Enhancements → FAQ / Breadcrumbs / Sitelinks Searchbox** report `0` parse or duplicate-field errors.

---

## 5. Core Web Vitals & Search Performance Monitoring (Weeks 1–4)

1. Re-run **PageSpeed Insights** (Mobile & Desktop) on production URLs `/` and `/blog/aadhaar-card-print-size-guide` to verify real edge TTFB + simulated Mobile LCP (`< 2.5 s`, `< 2.0 s` local baseline), `CLS < 0.1`, and `TBT < 200 ms`.
2. In GSC → **Experience → Core Web Vitals (Mobile)**, open the >2.5 s LCP issue group (`128 URLs`) and click **Validate Fix** after confirming live CrUX/PSI metrics on the blog template and homepage.
3. Track **Search Results → Performance** weekly (by country = India vs Global, query clusters for `compress pdf 100kb`, `ssc photo resizer`, `signature resizer 10-20kb`, `aadhaar card print size`, and CTR recovery).
4. Re-check Cloudflare Worker / Edge logs (anonymized HTTP status metrics only; zero PII/filenames logged in app routes) after deploy to ensure `/api/og` returns `200` with PNG images and no 5xx spikes occur.

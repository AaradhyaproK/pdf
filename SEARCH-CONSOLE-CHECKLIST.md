# Google Search Console & Post-Deployment SEO Checklist (`SEARCH-CONSOLE-CHECKLIST.md`)

**Target Property:** `https://www.filezenith.com/` (canonical origin; non-www `filezenith.com/*` and `*.workers.dev/*` return `301` via [`proxy.ts`](file:///Volumes/PortableSSD/Macfiles/pdf/proxy.ts)).

---

## 1. Property Verification, Canonicals & Redirects (Day 0 — Immediately After Deploy)

1. Verify both the **Domain property** (`filezenith.com`) and canonical **HTTPS `www` URL-prefix property** (`https://www.filezenith.com/`) in Google Search Console.
2. Confirm DNS/CDN and Worker deployment serve `https://www.filezenith.com/` with `200 OK`, and that `https://filezenith.com/` (excluding `/ads.txt` and `/app-ads.txt`) returns a single `301` redirect to `https://www.filezenith.com/`.
3. Confirm `*.workers.dev/*` preview hostnames return `301` to `https://www.filezenith.com/` so preview deployments cannot enter Google's index.
4. Spot-check representative legacy and consolidated `308` redirects in production (`curl -ILs -o /dev/null -w '%{http_code} %{redirect_url}\n'`):
   - `/pdf/compress-to-50kb` → `/pdf/compress` (1 hop)
   - `/image/to-pdf` and `/image/png-to-pdf` → `/image/pics-to-pdf` (1 hop)
   - `/tools/ssc-cgl-photo-signature-resizer` → `/tools/ssc-photo-resizer` (1 hop)
   - `/tools/upsc-otr-photo-resizer` → `/tools/upsc-photo-resizer` (1 hop)
   - `/pdf` → `/pdf-tools`, `/image` → `/image-tools`, `/utility` → `/utility-tools`, `/social` → `/social-tools` (1 hop)
   - `/social/youtube-downloader` → `/social-tools` (1 hop)
5. Verify `/does-not-exist-check` returns HTTP `404` with `<meta name="robots" content="noindex, follow">` (never soft-404 `200`).
6. Verify `/ads.txt` and `/app-ads.txt` return `200 OK` on both `https://filezenith.com/ads.txt` and `https://www.filezenith.com/ads.txt`.

---

## 2. Submit Sitemaps & Verify Crawl Directives (Day 0)

1. Verify `https://www.filezenith.com/robots.txt` (`200 OK`, `text/plain`) declares `User-agent: Googlebot`, `User-agent: Bingbot`, allows `/api/og`, disallows `/api/`, and references `Sitemap: https://www.filezenith.com/sitemap.xml`.
2. Verify `https://www.filezenith.com/sitemap.xml` returns `200 OK`, lists all **182** canonical URLs (including `/govt-job-tools`, `/private-file-tools`, `/data-processing`, `/sitemap`, `/utility/text-repeater`, 52 blog articles, and 18 `/tools/*` routes), and contains zero `#` fragments or `308` redirect sources.
3. In Google Search Console → **Indexing → Sitemaps**:
   - Remove any stale non-`www` sitemap submissions if present.
   - Submit `https://www.filezenith.com/sitemap.xml` and verify `Success` status with ~182 discovered URLs.
4. Submit `https://www.filezenith.com/sitemap.xml` in **Bing Webmaster Tools**.

---

## 3. URL Inspection & Request Indexing (Only After Validation Passes)

> **Important:** Do **not** click *Request Indexing* until **URL Inspection → Test Live URL** confirms HTTP `200`, the expected `https://www.filezenith.com/...` Google-selected/user-declared canonical, indexable status, rendered `<title>` / `<h1>`, and valid Rich Results on the deployed production origin.

Run **Test Live URL → Verify → Request Indexing** on priority groups first:

1. **Homepage & Directory:** `/` and `/sitemap`
2. **All Category Hubs:** `/govt-job-tools`, `/pdf-tools`, `/image-tools`, `/utility-tools`, `/social-tools`, `/private-file-tools`, `/csc-cyber-cafe-tools`, `/calculators`, `/developer-tools`, `/text-tools`, `/productivity-tools`, `/ai-tools`
3. **Trust & Architecture Pages:** `/data-processing`, `/privacy`, `/security`, `/about`, `/editorial-policy`
4. **Top Tool Routes:**
   - `/pdf/compress`, `/pdf/compress-to-100kb`, `/pdf/compress-to-200kb`, `/pdf/compress-to-300kb`, `/pdf/compress-to-500kb`, `/pdf/compress-to-1mb`, `/pdf/merge`, `/pdf/split`, `/pdf/pdf-to-excel`, `/pdf/pdf-to-word`, `/pdf/ocr`, `/pdf/mask-aadhaar`
   - `/image/compress`, `/image/compress-to-20kb`, `/image/compress-to-50kb`, `/image/compress-to-100kb`, `/image/passport-maker`, `/image/pics-to-pdf`, `/image/convert-heic`, `/image/webp-to-jpg`
   - `/tools/ssc-photo-resizer`, `/tools/upsc-photo-resizer`, `/tools/ibps-sbi-photo-resizer`, `/tools/rrb-railway-photo-resizer`, `/tools/pan-card-photo-resizer`, `/tools/signature-resizer-10-to-20kb`, `/tools/online-signature-maker`, `/tools/aadhaar-card-print`
   - `/utility/text-repeater` (previously orphaned; now linked from footer, `/text-tools`, and `/sitemap`)
5. **Blog & Top Guide Template Sample:** `/blog`, `/blog/aadhaar-card-print-size-guide`, `/blog/ssc-cgl-photo-signature-upload-rules-2026`

---

## 4. Review Search Console Indexing, HTTPS, Manual Actions & Security Reports

1. **Review Page Indexing Report (`Indexing → Pages`):**
   - Inspect and click **Validate Fix** on legacy issue buckets:
     - *Page with redirect* (`27 URLs`) — confirm legacy `#hash` internal links are gone and remaining sources are clean 1-hop `308` redirects
     - *Excluded by ‘noindex’* (`11 URLs`) — confirm `/utility/coin-flip`, `/utility/spin-the-wheel`, `/utility/random-number-picker`, `/utility/glassmorphism-generator`, and all public tools index properly while only 404/error routes remain `noindex`
     - *Not found (404)* (`6 URLs`) & *Crawled - currently not indexed* (`6 URLs`) & *Discovered - currently not indexed* (`8 URLs`)
2. **Review HTTPS Report (`Experience → HTTPS`):**
   - Confirm `0` Non-HTTPS URLs, valid SSL/TLS certificate chain on Cloudflare edge, active HSTS (`max-age=63072000; includeSubDomains; preload`), and no mixed-content asset warnings.
3. **Review Manual Actions (`Security & Manual Actions → Manual actions`):**
   - Confirm **"No issues detected"** (critical given past programmatic SEO overlap and unverified guarantee/rating risk now remediated).
4. **Review Security Issues (`Security & Manual Actions → Security issues`):**
   - Confirm **"No issues detected"** (no deceptive downloads, malicious redirects, or social-engineering warnings).
5. **Rich Results Validation (`Enhancements`):**
   - Test `/` (`WebSite`, `Organization`, `SoftwareApplication`, `FAQPage`), `/govt-job-tools` (`CollectionPage`, `BreadcrumbList`, `WebApplication`, `FAQPage`), `/pdf/compress-to-100kb` (`BreadcrumbList`, `WebApplication`, `HowTo`, `FAQPage`), and `/blog/aadhaar-card-print-size-guide` (`Article`/`BlogPosting`, `BreadcrumbList`, `FAQPage`) via Rich Results Test to confirm `0` errors.

---

## 5. Core Web Vitals & Search Performance Monitoring (Weeks 1–4)

1. Run **PageSpeed Insights** (Mobile & Desktop) on live production `/` and `/blog/aadhaar-card-print-size-guide` to confirm edge TTFB and simulated Mobile LCP (`< 2.5 s`, local baseline `1.8–2.1 s`), `CLS < 0.1`, and `TBT < 200 ms`.
2. In GSC → **Experience → Core Web Vitals (Mobile)**, open the >2.5 s LCP issue group (`128 URLs`) and click **Validate Fix** once production PSI passes.
3. In **Performance → Search results**, monitor weekly trend lines (with India vs. Global country filters):
   - Total impressions, clicks, average CTR (recovery from `0.6%`), and average position (recovery from `16`)
   - Top query clusters (`compress pdf 100kb`, `compress pdf 200kb`, `signature resizer 10-20kb`, `ssc photo resizer`, `pan card photo resizer`, `aadhaar card print size`)
4. Review Cloudflare Analytics / Worker error rates to verify `0` elevated 5xx responses on `/api/og`, `/api/fetch-url`, `/api/download-image`, and `/api/contact`.

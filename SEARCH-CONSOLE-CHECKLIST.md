# FileZenith search launch checklist

Use the verified property covering [www.filezenith.com](https://www.filezenith.com/). Capture the deployment date and the previous 28 complete days of clicks, impressions, click-through rate and position before evaluating changes. The new pages start without a baseline.

## What to test first

The priorities below come from reviewing search results on 17 December 2026. Search volume, difficulty scores and ranking dates are unknown. Start with the A3 and A4 use case. Several dedicated sorters already serve US Letter and Legal users.

| Priority | Canonical path | Searches to monitor | Useful result for the visitor |
| --- | --- | --- | --- |
| 1 | /pdf/split-by-paper-size | extract A3 pages from PDF, separate A4 and A3, split letter and legal pages | Individual files for each paper size, with original page order in a CSV |
| 2 | /pdf/page-size-checker | PDF page size checker in mm, find different page sizes in a PDF | A list of dimensions and page ranges across the whole file |
| 3 | /blog/print-mixed-page-sizes-pdf | print mixed size PDF single tray, print letter and legal in order | Worked example for one tray, two trays or a print shop |
| 4 | /pdf/resize-pages | make merged PDF pages same size, resize legal to letter without cropping | A print copy with a scale preview and optional margins |

The workflows are grounded in [a request to sort a mixed PDF by dimensions](https://community.adobe.com/questions-9/javascript-page-size-query-1269254), [Adobe’s mixed-size printing instructions](https://helpx.adobe.com/acrobat/desktop/print-documents/set-up-and-print-pdfs/mixed-sizes.html) and existing tools such as [Notary Rotary](https://www.notaryrotary.com/mc/pdfsorter.asp) and [PageCaliper](https://pagecaliper.pages.dev/). The existence of alternatives supports the use case but cannot establish traffic potential.

## Before and after publishing

1. Run `npm run build`, `npm test` and `npm run validate:seo`. Compare the number of indexable pages to the sitemap count. The print tools release has 54 of each. Use the current build as the reference for later releases.
2. After deployment, check that the homepage, PDF hub, guide and three new tools return HTTP 200 on the HTTPS www host. Confirm a request to the bare domain lands on the corresponding www page. Check that a made-up path returns 404. Retired exam and calculator URLs that intentionally return 410 should stay out of the sitemap.
3. Check [robots.txt](https://www.filezenith.com/robots.txt) and [sitemap.xml](https://www.filezenith.com/sitemap.xml). Confirm the new paths are present in the live XML. Check the sitemap submission in [Google Search Console](https://search.google.com/search-console) and submit it if missing. Check [Bing Webmaster Tools](https://www.bing.com/webmasters/) if configured.
4. Use [URL Inspection](https://support.google.com/webmasters/answer/9012289?hl=en) to test the four pages above. Check crawl access, the declared canonical, the rendered heading and working links. Request indexing for new pages once live. Review the Google-selected canonical in the indexed report when available. Repeated requests do not accelerate crawling.
5. On a phone and a desktop, open the sample and save all groups as a ZIP. Expect three A4, two A3, two Letter pages and one Legal page. Check that the CSV maps original page 8 to A3 sheet 2. Download a resized A4 copy and verify eight pages. Check the diagram, mobile layout and social image for the guide.
6. Check the HTTPS and indexing reports, manual actions, security issues and Cloudflare errors. Investigate a redirect, noindex or error affecting an active page before changing its copy.

## First 28 days

- **First week** — Track whether each page has been crawled, indexed and shown for a relevant query. Check the links from the homepage, PDF hub and related tools if discovery is slow.
- **Weekly** — In [Search results performance](https://support.google.com/webmasters/answer/7576553?hl=en), filter by the individual URLs above. Compare queries, impressions, clicks, CTR and position by device and country. Look separately at existing pages for PDF merging, 100KB compression, Pages to Word and Numbers to Excel. Prioritize pages already receiving impressions near the first page of results.
- **At four weeks** — For queries with impressions and low CTR, check whether the title and description clearly promise the available output. If two URLs compete for one query, give the guide the printing instructions and the tool the conversion task. If there are clicks but little use, test the file picker, errors and download flow on that device before adding more pages.
- **Product signal** — Where analytics consent is granted and GA4 is loaded, check `download_clicked` with `toolSlug` and `presetName`. The print tools send action labels `paper_csv`, `paper_group`, `paper_zip` or `resize_pdf`. Sample exports are excluded. The event counts download attempts. A visitor can still cancel the save. Avoid sending file names or document contents.

Google documents [how sitemaps work](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) and [how to request a recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl). Indexing and rankings are not guaranteed.

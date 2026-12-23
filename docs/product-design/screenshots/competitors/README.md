# Product-page reference archive

This archive records the public pages named in all ten workflow-family files in `bayesforce_ref/docs/workflow-book/workflow-families`, the named lead-to-order examples, and additional investment research references. The [gallery](index.html) groups the captures by product and company. The [manifest](manifest.json) records the original URL, final URL, HTTP result, capture state, viewport, and image paths for each of the 133 attempted pages. Contact sheets provide a quick visual comparison.

Captured on 22 December 2026 at 1440 × 1000. The archive contains 120 content captures, three challenge or access blocks, and ten unavailable pages. A screenshot of an error or challenge is **not** evidence of that company's design. Some links redirect to a new brand. The gallery preserves those states instead of silently substituting another site.

The user-provided local `yc_startup_explorer` supplied discovery metadata. [yc-company-index.json](yc-company-index.json) lists the 51 matched companies and local source paths. Cached descriptions and statuses are leads; current product claims were checked against the public site or YC profile. Signed asset URLs and the explorer's raw metadata have not been copied into this archive.

To update the archive from the repository root, use the Playwright capture script, then rebuild the gallery:

```sh
CHROME_BIN=/home/sagar/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome \
PW_TEST_SCREENSHOT_NO_FONTS_READY=1 \
node docs/product-design/screenshots/competitors/capture.mjs
node docs/product-design/screenshots/competitors/build-gallery.mjs
```

The script skips completed captures and records redirects and errors. It visits only public pages and makes no account or form submissions. Public sites can change, so the archive is a dated design reference rather than a current account of their product capabilities.

Research conclusions and Bayesforce section scripts: [reference analysis](../../research/reference-analysis.md) and [product storylines](../../research/product-storylines.md).

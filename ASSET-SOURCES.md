# MELANGE EDU Visual Asset Sources

Date: 2026-09-03

Scope: Hero right-side floating visual composition and Technical/Data Analysis left-side visual composition.

## Source Decision

I reviewed the requested asset direction: "Floating 3D Academic Illustration Assets", "Isolated 3D Education Objects", and "3D Research & Analytics Illustration Assets". Public web asset libraries commonly return mixed-style, premium-only, attribution-gated, or watermarked packs for this exact visual language, so I did not use third-party downloaded art in these two compositions.

Instead, the replacement assets below were generated as original isolated 3D-style objects for this MELANGE EDU project, then cleaned locally into transparent WebP files. No third-party images are hotlinked, scraped from competitor sites, or used with watermarks.

## Asset Library Audit

| Source Considered | License / Practical Note | Decision |
| --- | --- | --- |
| Icons8 / Ouch: https://icons8.com/license | Free website/app usage requires an Icons8 credit link, while paid plans remove attribution. | Not used to avoid attribution dependency and pack-style mismatch. |
| Storyset: https://storyset.com/faqs | Free usage requires Storyset attribution; the available style is mostly flat/vector rather than premium soft 3D. | Not used. |
| Freepik: https://www.freepik.com/legal/terms-of-use | Free usage generally requires attribution; commercial/no-attribution usage depends on subscription and permitted download terms. | Not used because a license-backed pack was not available in this workspace. |
| DrawKit: https://www.drawkit.com/past-license and https://www.drawkit.com/plans | Some free/commercial usage is allowed depending on pack/plan, but available assets were not a consistent academic 3D object pack for this composition. | Not used. |

## Generated Assets

| File | Used For | Notes |
| --- | --- | --- |
| `public/visuals/hero/open-book-clean.webp` | Hero anchor object | Open academic book with charts and research-style markings; replaced the earlier matte-contaminated book asset. |
| `public/visuals/hero/books-cap-3d.webp` | Hero secondary object | Complete book stack with attached graduation cap/tassel. |
| `public/visuals/shared/laptop-analytics-clean.webp` | Hero and Technical sections | Complete laptop with analytics dashboard, charts, scatter plot, and table; replaced the earlier floor-shadow-contaminated laptop asset. |
| `public/visuals/hero/manuscript-clean.webp` | Hero and Technical support object | Complete academic manuscript/document object; replaced the earlier faint-background document asset. |
| `public/visuals/hero/magnifier-clean.webp` | Hero support object | Complete magnifying glass over research paper; replaced the earlier small/matte-contaminated magnifier asset. |
| `public/visuals/hero/pen-clean.webp` | Hero support object | Complete fountain pen object with connected nib/body; replaced the earlier white-matte pen asset. |
| `public/visuals/analysis/regression-card-3d.webp` | Hero data card and Technical support chart | Complete regression/scatter analytics card. |
| `public/visuals/analysis/spreadsheet-3d.webp` | Technical support object | Complete spreadsheet/data-table slab. |
| `public/visuals/analysis/calculator-report-3d.webp` | Technical support object | Complete calculator and report object. |

## Licensing

Generated assets are original project assets created for this site using OpenAI image generation, then optimized and stored locally in the repository. They are not copied from external libraries and do not require external attribution.

## Asset QA

- Exported locally as transparent WebP assets.
- No watermarks.
- No hotlinked files.
- No JPEG/white-card object backgrounds.
- Complete-object animation only; no object is assembled from detached SVG fragments.
- Problem assets were inspected against black, white, and sage-green backgrounds. The open book, laptop, and pen were replaced with chroma-keyed clean versions after the previous files showed baked matte/floor-shadow remnants.

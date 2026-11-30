# S&P 500 Volatility evidence

Screenshots and browser checks for issue #11, the S&P 500 Volatility Featured project.
Captures use the built site at 1440, 768, 390, and 375, plus 1200, 360, 1920, and 2560 for
the layout, overflow, and wide-viewport checks.

| File                   | Viewport | State                                      |
| :--------------------- | :------- | :----------------------------------------- |
| `before-1440.webp`     | 1440     | Full page before the S&P 500 section       |
| `before-768.webp`      | 768      | Full page before the S&P 500 section       |
| `before-390.webp`      | 390      | Full page before the S&P 500 section       |
| `before-375.webp`      | 375      | Full page before the S&P 500 section       |
| `after-1440.webp`      | 1440     | Full page with the S&P 500 section         |
| `after-768.webp`       | 768      | Full page with the S&P 500 section         |
| `after-390.webp`       | 390      | Full page with the S&P 500 section         |
| `after-375.webp`       | 375      | Full page with the S&P 500 section         |
| `section-1440.webp`    | 1440     | S&P 500 section only                       |
| `section-1200.webp`    | 1200     | Section, full-width cards below 1440       |
| `section-768.webp`     | 768      | S&P 500 section only                       |
| `section-390.webp`     | 390      | S&P 500 section only                       |
| `section-375.webp`     | 375      | S&P 500 section only                       |
| `section-360.webp`     | 360      | Section, overflow check                    |
| `validation-1440.webp` | 1440     | Validation card and walk-forward diagram   |
| `benchmark-1440.webp`  | 1440     | Benchmark card and QLIKE comparison        |
| `advantage-1440.webp`  | 1440     | Where-it-holds card and volatility groups  |
| `explore-1440.webp`    | 1440     | Explore the project card                   |
| `wide-1920.webp`       | 1920     | Section, grid follows the centered content |
| `wide-2560.webp`       | 2560     | Section, grid follows the centered content |
| `focus-1440.webp`      | 1440     | GitHub repository link, keyboard focus     |

The S&P 500 section is inserted after the Portfolio Construction Engine and before the
deferred Experience section. It adds no anchor; `#projects` still resolves to the shared
Featured projects opener. The Figma frames include the "Browse all work" band, which belongs
to #12/#13 and is intentionally not part of this slice.

## Acceptance criteria

| Criterion                                     | Evidence                                                                                                                                                                                                                                                                                   |
| :-------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Content and diagrams at 1440, 768 and 390     | `section-1440/768/390.webp`, card close-ups, and the Figma frames. Owner-approved changes: PCE card typography, full-width mobile panels, card glows, benchmark glow, raised/content-relative background grid, short mobile dividers, and `Final report`.                                  |
| Reuse without duplicating shared visual rules | `Card`, `Chip`, `Button`, `.section-grid`, `.shell-container`, shared type roles and semantic tokens are reused. The chart/evidence-card wrappers are section-specific because the shared PCE `EvidenceCard`/`EvidencePanel` have a different layout and API; Elara and PCE are unchanged. |
| Accessible HTML/CSS/SVG diagrams              | The three diagrams are inline SVG with visible labels and a visually hidden `figcaption` per panel. Headings are `h2 → h3 → h4`; all 17 `aria-labelledby` references resolve; there are no duplicate IDs or broken images. The section adds no client-side interaction.                    |
| No horizontal overflow                        | `document.documentElement.scrollWidth === innerWidth` at 320, 360, 375, 390, 430, 767, 768, 1024, 1199, 1200, 1280, 1440, 1600, 1920 and 2560. Cards, panels, stack and buttons keep `scrollWidth === clientWidth`.                                                                        |
| Verify and screenshots                        | `npm run verify` passes; before/after captures exist at 1440, 768, 390 and 375, plus section, card, wide and focus evidence.                                                                                                                                                               |
| No console errors or broken internal links    | Production preview console has no errors. Both external links return HTTP 200 with `rel="noopener noreferrer"`. `#projects` resolves; no internal anchor was added.                                                                                                                        |

## Browser checks

- **No horizontal overflow:** `document.documentElement.scrollWidth` equals the viewport at
  320, 360, 375, 390, 430, 767, 768, 1024, 1199, 1200, 1280, 1440, 1600, 1920, and 2560.
- **Cards unclipped:** at 1440, 768, 390, 375, and 360 each `.volatility-card` and
  `.volatility-panel` reports `scrollWidth === clientWidth`. From 768 to 1439 the evidence
  cards are full-width horizontal cards; the three-column row starts at 1440. This keeps the
  diagram labels readable instead of shrinking them into 246–330px panels.
- **Card content:** the copy outside each diagram uses the same typographic roles as
  PCE's evidence cards: `type-label-caps` (14px), `type-heading-l` (24px), `type-body-m`
  (15px), and `type-body-caption` (13px) for the data label.
- **Chart panels:** they are SVG with a 336:296 viewBox, centered at 334px wide on tablet
  and intermediate widths, and scaled to the card width on mobile (293px at 375, 308px at
  390, 330px at 412, 348px at 430), matching the PCE diagram panels at every width. Visible
  chart labels are paired with visually hidden figure descriptions that summarise the folds,
  QLIKE values, and volatility-group advantage.
- **Benchmark glow:** the benchmark panel reproduces Figma's blue glow below the `27.25%`
  figure: a 130×90 solid ellipse at 22% `#7B9BFF`, blurred 35px, placed at the panel's
  top-left.
- **Section background:** the grid mask is centered on the violet background glow and
  positioned from the centered shell content, so at 1920 and 2560 it follows the content
  instead of anchoring to the viewport edge.
- **Card ambient glow:** the validation card renders Figma's violet ambient glow
  (`#B89BFF` at 12%) behind the chart panel; the where-it-holds card renders the matching
  amber glow at 9%. Both use a 224×175 ellipse with a solid core to 45% and a long falloff
  to transparent, and both sit 40px above the card bottom. At desktop and mobile the violet
  center is 309px from the left and the amber center 73px; on tablet and intermediate
  widths both are 75px from the right edge, under the diagram panel. The holdout zone inside
  the panel keeps its own violet gradient.
- **Tech stack:** one pill row on desktop and tablet with distributed cells; on mobile,
  `Machine Learning` spans the first row, followed by a 2×2 grid of Python, XGBoost,
  Parquet and pytest, with short centred column dividers. It reports
  `scrollWidth === clientWidth` at every checked width.
- **Buttons:** the two explore links sit side by side at 220px each on desktop, split the
  card width on tablet, and stack at full card width on mobile; neither overflows. The
  report action reads `Final report`.
- **Accessibility:** the three panels expose hidden figure descriptions; all headings and
  labelled sections have a valid reference; no duplicate IDs or broken images were found.
- **Console:** no console errors on the production preview page.
- **Links:** both external links return HTTP 200, open in a new tab, and carry
  `rel="noopener noreferrer"`. No internal links were added.
- **Earlier sections:** the page above the S&P 500 section is visually unchanged from the
  before captures. The pixel difference in the cropped comparison is below 0.04%, caused by
  WebP encoding of the two captures.

## Final audit

```text
documentElement.scrollWidth === innerWidth
  320, 360, 375, 390, 430, 767, 768, 1024, 1199, 1200, 1280,
  1439, 1440, 1600, 1920, 2560

card / panel / stack / link scrollWidth === clientWidth
  all checked widths; card data labels wrap at 360 and below

console errors
  0

https://github.com/andresbetov/sp500-dataset-ml-pipeline
  200
https://github.com/andresbetov/sp500-dataset-ml-pipeline/blob/main/docs/reports/model-performance-and-rigor.md
  200

aria-labelledby references
  17/17 resolve

duplicate ids
  0

broken images
  0

figure descriptions
  3
```

## Verification

```text
> npm run verify

Prettier: All matched files use Prettier code style!
ESLint: passed
Stylelint: passed
Astro check:
Result (41 files):
- 0 errors
- 0 warnings
- 0 hints
Build: 1 page built, complete
```

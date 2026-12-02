# Tablet section-title sizing evidence

Screenshots and browser checks for the tablet section-title adjustment on
`feature/visual-adjustments`. The desktop fit rule now starts at 768px, so the
three non-contact titles share one computed size, stay on one line, and fill
the tablet content shell at 768-1199. Desktop (>=1200px) and mobile (<768px)
are unchanged.

Captures use the Astro dev server at `http://localhost:4321` at 1440, 768, 834,
1024, 1199, 390, and 375. The before images are `c5775ac` (the desktop fit,
with tablet titles fixed at 64px); the after images are the tablet change. The
page was reloaded between captures. The production build was separately checked
at 768, 834, 1024, 1199, 1200, 1440, 390, and 375 and matches the dev
measurements.

This tablet slice uses `docs/evidence/section-titles-tablet/`; the earlier
desktop slice remains in `docs/evidence/section-titles/`. The footer-anchors
README points to both per-slice folders, and the anchor, back-to-top, and
footer checks are repeated here because the brief's Done criteria apply to
every change in this session.

## Files

| Viewport             | Before                               | After                               |
| :------------------- | :----------------------------------- | :---------------------------------- |
| 1440 (desktop check) | `tablet-regression-before-1440.webp` | `tablet-regression-after-1440.webp` |
| 768                  | `tablet-before-768.webp`             | `tablet-after-768.webp`             |
| 834                  | `tablet-before-834.webp`             | `tablet-after-834.webp`             |
| 1024                 | `tablet-before-1024.webp`            | `tablet-after-1024.webp`            |
| 1199                 | `tablet-before-1199.webp`            | `tablet-after-1199.webp`            |
| 390 (mobile check)   | `tablet-regression-before-390.webp`  | `tablet-regression-after-390.webp`  |
| 375 (mobile check)   | `tablet-regression-before-375.webp`  | `tablet-regression-after-375.webp`  |

| Viewport | Title crop before                        | Title crop after                        |
| :------: | :--------------------------------------- | :-------------------------------------- |
|   768    | `tablet-before-title-projects-768.webp`  | `tablet-after-title-projects-768.webp`  |
|   834    | `tablet-before-title-projects-834.webp`  | `tablet-after-title-projects-834.webp`  |
|   1024   | `tablet-before-title-projects-1024.webp` | `tablet-after-title-projects-1024.webp` |
|   1199   | `tablet-before-title-projects-1199.webp` | `tablet-after-title-projects-1199.webp` |

## Anchor captures

| File                                 | Viewport | Focused target      |
| :----------------------------------- | :------: | :------------------ |
| `tablet-anchor-projects-768.webp`    |   768    | `H2#projects-title` |
| `tablet-anchor-experience-768.webp`  |   768    | `H2#experience`     |
| `tablet-anchor-education-768.webp`   |   768    | `H2#education`      |
| `tablet-anchor-contact-768.webp`     |   768    | `H2#contact`        |
| `tablet-anchor-projects-1024.webp`   |   1024   | `H2#projects-title` |
| `tablet-anchor-experience-1024.webp` |   1024   | `H2#experience`     |
| `tablet-anchor-education-1024.webp`  |   1024   | `H2#education`      |
| `tablet-anchor-contact-1024.webp`    |   1024   | `H2#contact`        |
| `tablet-anchor-projects-1199.webp`   |   1199   | `H2#projects-title` |
| `tablet-anchor-experience-1199.webp` |   1199   | `H2#experience`     |
| `tablet-anchor-education-1199.webp`  |   1199   | `H2#education`      |
| `tablet-anchor-contact-1199.webp`    |   1199   | `H2#contact`        |
| `tablet-anchor-projects-1440.webp`   |   1440   | `H2#projects-title` |
| `tablet-anchor-experience-1440.webp` |   1440   | `H2#experience`     |
| `tablet-anchor-education-1440.webp`  |   1440   | `H2#education`      |
| `tablet-anchor-contact-1440.webp`    |   1440   | `H2#contact`        |
| `tablet-anchor-projects-390.webp`    |   390    | `H2#projects-title` |
| `tablet-anchor-experience-390.webp`  |   390    | `H2#experience`     |
| `tablet-anchor-education-390.webp`   |   390    | `H2#education`      |
| `tablet-anchor-contact-390.webp`     |   390    | `H2#contact`        |

`tablet-focus-back-to-top-1440.webp` shows the keyboard focus on the Back to
Top control; `tablet-focus-back-to-top-landed-1440.webp` shows the page top with
the brand focused after Enter.

## Acceptance criteria

| Criterion                                                              | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| :--------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| All three tablet titles share one font size                            | At 768/834/1024/1199 the computed font-size is identical for `#projects-title`, `#experience`, and `#education`: 69.1461px, 75.7793px, 94.8748px, and 112.463px.                                                                                                                                                                                                                                                                                                                                              |
| Each tablet title occupies one line                                    | At each tablet width the H2 height equals its line-height and font size: 69.14px at 768, 75.78px at 834, 94.88px at 1024, and 112.47px at 1199. Every text Range rect on each title shares one top offset.                                                                                                                                                                                                                                                                                                    |
| The titles use the largest shared size within the tablet shell         | The shell is 688px at 768, 754px at 834, 944px at 1024, and 1119px at 1199. The widest title ends 1.00px, 0.98px, 1.23px, and 1.37px before the shell's right edge. The same 9.95 divisor used on desktop leaves a small guard at the 688px tablet shell, and `100cqi` follows the actual content box instead of `100vw`, so a classic scrollbar cannot make the title wider than the shell.                                                                                                                  |
| Desktop is unchanged                                                   | At 1200/1280/1440/1920/2560 the computed font sizes remain 96.4829px, 104.523px, 120.604px, 120.604px, and 120.604px, with the same widths and gaps as the desktop slice. The 1440 page height remains 8386px. The full 1440 before/after comparison differs by 0.042%, limited to particle and WebP/anti-alias noise.                                                                                                                                                                                        |
| Mobile was unchanged at this tablet slice                              | At this tablet slice, 390 and 375 remained 44px, the titles remained two lines (88px high), and the page heights remained 14168px and 14324px. The mobile follow-up changes the mobile sizes; see [`section-titles-mobile`](../section-titles-mobile/README.md). The 390 full-page comparison was pixel-identical; 375 differed by 0.015% at text and particle edges. At this slice, 767 stayed at 44px and the fit rule started at 768.                                                                      |
| The footer contact title is unchanged                                  | `#contact` stays 64px at tablet/desktop and 44px at mobile. Its box is 153.97px (two lines) at 768, 76.98px (one line) at 1024/1199/1440, and 158.77px at 390/375, matching the before captures. The fit rule remains scoped with `:not(.section-opener-contact)`.                                                                                                                                                                                                                                            |
| Breakpoint inversion is accepted                                       | At 1199 the tablet shell is 1119px and the widest title is 112.463px; at 1200 the desktop gutter jumps from 40px to 120px, the shell becomes 960px, and the title becomes 96.4829px. The tablet title is therefore larger than the desktop title at the breakpoint, but it follows the actual content width. Capping it at the desktop size would leave a 159px gap at 1199 and break the fill requirement. At this tablet slice, 767 was 44px; the mobile follow-up changes it, while 768 remains 69.1461px. |
| Page heights grow only by the title line boxes                         | 768: 10884 -> 10900 (+16); 834: 10753 -> 10788 (+35); 1024: 10677 -> 10769 (+92); 1199: 10731 -> 10876 (+145). 1440: 8386 unchanged at this slice; the mobile follow-up changes 390/375 from their 14168/14324 baseline. The growth equals the three title line boxes growing from 64px to the tablet fit.                                                                                                                                                                                                    |
| No horizontal overflow                                                 | `documentElement.scrollWidth === innerWidth` and `body.scrollWidth === innerWidth` at 320, 360, 375, 390, 767, 768, 834, 1024, 1199, 1200, 1280, 1440, and 1920.                                                                                                                                                                                                                                                                                                                                              |
| Projects, Experience, Education, and Contact anchors resolve and focus | At 768, 1024, 1199, 1440, and 390 the primary nav was activated for each target and `document.activeElement` was `H2#projects-title`, `H2#experience`, `H2#education`, and `H2#contact`; the captures cover 768/1024/1199 plus the 1440/390 regression widths, and the mobile menu closed after activation.                                                                                                                                                                                                   |
| Back-to-top works with the keyboard                                    | At 1440, focus `.footer-cv`, press Tab: focus moves to `.footer-back-to-top` with the visible outline in `tablet-focus-back-to-top-1440.webp`. Press Enter: `scrollY` becomes 0 and `.brand` receives focus, shown in `tablet-focus-back-to-top-landed-1440.webp`.                                                                                                                                                                                                                                            |
| Footer links work                                                      | The footer Projects/Experience/Education links focus `H2#projects-title`, `H2#experience`, and `H2#education` at 768, 1440, and 390. The email is `mailto:contact@andresbetov.com`; the CV returns HTTP 200; GitHub and X return 200; LinkedIn returns 999 to the bot request as before. There are no `href="#"` placeholders and every hash target exists.                                                                                                                                                   |
| No new console errors                                                  | Console capture is empty after load and after activating the anchors at 1440, 768, 1024, 1199, and 390.                                                                                                                                                                                                                                                                                                                                                                                                       |
| No visual seams between sections                                       | The Projects, Experience, Education, and Footer boundaries were inspected at 1024 and 1199. The section seams are section-top-relative and remain continuous; the content below each opener moves down with the larger title line box, and the grids/glows continue to follow their section tops.                                                                                                                                                                                                             |
| Earlier sections still match their before shots                        | The content above the Projects title (top 800px) differs by 0.19% at 768, 0.025% at 834, 0.082% at 1024, and 0.001% at 1199, limited to particle/anti-alias noise. The 1440 and mobile comparisons are within the same noise floor.                                                                                                                                                                                                                                                                           |
| `npm run verify` passes                                                | Output below.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

## Browser measurements

The titles are measured after `document.fonts.ready` with the viewport set after
navigation. Widths are the H2 border boxes; the shell is the centered
`.shell-container` content width.

| Viewport | Font size | Projects W | Experience W | Education W | Shell W | Widest gap | H2 height |
| :------: | --------: | ---------: | -----------: | ----------: | ------: | ---------: | --------: |
|   768    | 69.1461px |     687.00 |       656.80 |      686.09 |     688 |     1.00px |     69.14 |
|   834    | 75.7793px |     753.02 |       719.91 |      752.02 |     754 |     0.98px |     75.78 |
|   1024   | 94.8748px |     942.77 |       901.33 |      941.53 |     944 |     1.23px |     94.88 |
|   1199   | 112.463px |    1117.63 |      1068.48 |     1116.16 |    1119 |     1.37px |    112.47 |
|   1200   | 96.4829px |     958.77 |       916.63 |      957.50 |     960 |     1.23px |     96.48 |
|   1440   | 120.604px |    1198.53 |      1145.84 |     1196.97 |    1200 |     1.47px |    120.61 |

At 1200 the desktop rule takes over; the 1199 measurement is the largest
tablet size. At 768 the tablet rule starts; 767 remains the mobile 44px.

## Implementation

- `src/components/SectionOpener.astro` is the only production change: the
  existing fit block starts at `(width >= 768px)` instead of
  `(width >= 1200px)`. It keeps the same non-contact scope,
  `font-size: calc(100cqi / 9.95)`, and `line-height: 1`.
- No token changes are needed. The tablet `--type-section-size` /
  `--type-section-line-height` values remain as the fallback for browsers
  without container query units; the fit rule overrides them in supporting
  browsers. The tablet 4rem token is not removed.
- The contact opener stays excluded from both `container-type` and the fit
  font size, so its 64px/44px size and wrapping are unchanged.
- The 9.95 divisor is the same measured font-metric constant used on desktop.
  The guard is about 1px at 768 and grows to 1.37px at 1199; no `nowrap` is
  added, so text that exceeds the shell wraps rather than overflowing.
- The one-line check is Chromium-only in this environment; Firefox and Safari
  were not available. The guard is the same relative 0.12% used on desktop,
  the font is self-hosted and preloaded, and the production build matches the
  dev measurements.
- The 1199-to-1200 size drop is the existing gutter/shell breakpoint: the
  title follows the content width from 1119px to 960px. Capping the tablet
  title at the desktop size would leave a 159px gap at 1199, so the inversion
  is accepted as the cost of filling the tablet shell.

## Verification

```text

> andresbetov-portfolio@0.0.0 verify
> npm run format:check && npm run lint && npm run stylelint && npm run check && npm run build


> andresbetov-portfolio@0.0.0 format:check
> prettier --check .

Checking formatting...
All matched files use Prettier code style!

> andresbetov-portfolio@0.0.0 lint
> eslint .


> andresbetov-portfolio@0.0.0 stylelint
> stylelint "src/**/*.{css,astro}"


> andresbetov-portfolio@0.0.0 check
> astro check

20:09:02 [types] Generated 42ms
20:09:02 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

20:09:05 [types] Generated 46ms
20:09:05 [build] output: "static"
20:09:05 [build] mode: "static"
20:09:05 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
20:09:05 [build] Collecting build info...
20:09:05 [build] ✓ Completed in 61ms.
20:09:05 [build] Building static entrypoints...
20:09:05 [vite] ✓ built in 221ms
20:09:05 [vite] ✓ built in 24ms
20:09:05 [build] Rearranging server assets...

 generating static routes
20:09:05   ├─ /index.html (+16ms)
20:09:05 ✓ Completed in 24ms.

20:09:05 [build] ✓ Completed in 326ms.
20:09:05 [build] 1 page(s) built in 393ms
20:09:05 [build] Complete!
```

## Later evidence

The mobile follow-up lives in
[`docs/evidence/section-titles-mobile/`](../section-titles-mobile/README.md).
This README's mobile row and 767 note describe the state before that follow-up;
use the mobile README for the current mobile sizes.

# Desktop section-title sizing evidence

Screenshots and browser checks for the desktop section-title adjustment on
`feat/visual-adjustments`. The three non-contact section titles now share one
font size, stay on one line, and use the largest shared size that fits the
content shell. Tablet, mobile, and the footer contact title are unchanged.

Captures use the Astro dev server at `http://localhost:4321` at 1440, 768, 390,
and 375. The before images are the source at `origin/develop` before the change;
the after images are the same source with the change applied. The page was
reloaded between captures.

The brief named `docs/evidence/footer-anchors/`, but that folder holds the
previous Footer and anchor slice. This change keeps its evidence in a new
per-slice folder so those captures stay intact, following the repository's
`docs/evidence/<slice>/` convention.

## Files

| File                                 | Viewport | State                                  |
| :----------------------------------- | :------: | :------------------------------------- |
| `before-1440.webp`                   |   1440   | Full page before                       |
| `after-1440.webp`                    |   1440   | Full page after                        |
| `before-768.webp`                    |   768    | Full page before                       |
| `after-768.webp`                     |   768    | Full page after                        |
| `before-390.webp`                    |   390    | Full page before                       |
| `after-390.webp`                     |   390    | Full page after                        |
| `before-375.webp`                    |   375    | Full page before, overflow-check width |
| `after-375.webp`                     |   375    | Full page after, overflow-check width  |
| `before-title-projects-1440.webp`    |   1440   | Widest title before, 1181×119          |
| `after-title-projects-1440.webp`     |   1440   | Widest title after, 1199×121           |
| `focus-back-to-top-1440.webp`        |   1440   | Back-to-top with keyboard focus        |
| `focus-back-to-top-landed-1440.webp` |   1440   | Page top after Enter, brand focused    |

## Acceptance criteria

| Criterion                                                              | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| :--------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| All three desktop titles share one font size                           | At 1200/1280/1440/1920/2560 the computed font-size is identical for `#projects-title`, `#experience`, and `#education`: 96.4829px, 104.523px, 120.604px, 120.604px, and 120.604px.                                                                                                                                                                                                                                                                          |
| Each desktop title occupies one line                                   | At every desktop width the H2 height equals `line-height` and the font size: 96.48px at 1200, 104.52px at 1280, 120.61px at 1440 and above. Every text Range rect on each title shares one top offset. The measured text widths are 958.77/916.63/957.50 at 1200, 1038.73/993.08/1037.36 at 1280, and 1198.53/1145.84/1196.97 at 1440.                                                                                                                      |
| The titles use the largest shared size within the page shell           | The shell is 960px at 1200, 1040px at 1280, and 1200px at 1440 and above. The widest title (ENGINEERING PROJECTS) ends 1.23px, 1.27px, and 1.47px before the shell's right edge. The widest title measures 9.9373em at `wdth` 88; the 9.95 divisor leaves that small guard so the title keeps one line without `nowrap`, and `100cqi` follows the actual content box instead of `100vw`, so a classic scrollbar cannot make the title wider than the shell. |
| Tablet and mobile titles are unchanged                                 | At 768 the font size remains 64px, the three H2s remain on one line, and the page height is 10884px. At 390 and 375 the font size remains 44px, the H2s remain two lines (88px high), and the page heights remain 14168px and 14324px. Full-page before/after comparisons are pixel-identical at 768 and 390; 375 differs by 0.11% at text and particle edges (WebP/anti-alias noise).                                                                      |
| The footer contact title is unchanged                                  | `#contact` stays 64px with a 76.98px one-line box at 1440, 64px with a 153.97px two-line box at 1200, and 44px with a 158.77px box at 390/375. The new rule is scoped with `:not(.section-opener-contact)`, so `container-type` does not reach the contact opener.                                                                                                                                                                                          |
| No horizontal overflow                                                 | `documentElement.scrollWidth === innerWidth` at 320, 360, 375, 390, 768, 1024, 1199, 1200, 1280, 1440, and 1920. `body.scrollWidth` matches the viewport at all of them.                                                                                                                                                                                                                                                                                    |
| Projects, Experience, Education, and Contact anchors resolve and focus | At 1440, 768, and 390 the primary nav was activated for each target and `document.activeElement` was `H2#projects-title` ("ENGINEERING PROJECTS"), `H2#experience` ("INDUSTRY EXPERIENCE"), `H2#education` ("ACADEMIC FOUNDATION"), and `H2#contact` ("Let's build something reliable."). The mobile menu closes after activation.                                                                                                                          |
| Back-to-top works with the keyboard                                    | At 1440, focus `.footer-cv`, press Tab: focus moves to `.footer-back-to-top` with the visible outline in `focus-back-to-top-1440.webp`. Press Enter: `scrollY` becomes 0 and `.brand` receives focus, shown in `focus-back-to-top-landed-1440.webp`.                                                                                                                                                                                                        |
| Footer links work                                                      | The footer Projects/Experience/Education links focus `H2#projects-title`, `H2#experience`, and `H2#education` at 1440 and 390. The email is `mailto:contact@andresbetov.com`; the CV returns HTTP 200; GitHub and X return 200; LinkedIn returns 999 to the bot request as before. There are no `href="#"` placeholders and every hash target exists.                                                                                                       |
| No new console errors                                                  | Console capture is empty after load and after activating all four anchors at 1440, 768, and 390.                                                                                                                                                                                                                                                                                                                                                            |
| No visual seams between sections                                       | The Experience, Education, and Footer boundaries were inspected in the full-page captures at 1440, 768, and 390. The amber seam and background bands are continuous; the only vertical shift is the expected increase in the title line box.                                                                                                                                                                                                                |
| Earlier sections still match their before shots                        | The page above the Projects title (top 1000px at 1440) differs by 0.014%, limited to particle/anti-alias noise. Tablet and mobile full pages are identical (0 changed pixels at 768/390). The desktop page grows by 6px total because each title's line box grows by 1.79px; content above Projects does not move.                                                                                                                                          |
| `npm run verify` passes                                                | Output below.                                                                                                                                                                                                                                                                                                                                                                                                                                               |

## Browser measurements

The titles are measured after `document.fonts.ready` with the viewport set after
navigation. Widths are the H2 border boxes; the shell is the centered
`.shell-container` content width.

| Viewport | Font size | Projects W | Experience W | Education W | Shell W | Widest gap |
| :------: | --------: | ---------: | -----------: | ----------: | ------: | ---------: |
|   1200   | 96.4829px |     958.77 |       916.63 |      957.50 |     960 |     1.23px |
|   1280   | 104.523px |    1038.73 |       993.08 |     1037.36 |    1040 |     1.27px |
|   1440   | 120.604px |    1198.53 |      1145.84 |     1196.97 |    1200 |     1.47px |
|   1920   | 120.604px |    1198.53 |      1145.84 |     1196.97 |    1200 |     1.47px |
|   2560   | 120.604px |    1198.53 |      1145.84 |     1196.97 |    1200 |     1.47px |

At 1199 the desktop media query is off and the titles remain at 64px; at 1200
they switch to 96.4829px, matching the existing tablet-to-desktop breakpoint.

## Implementation

- `src/components/SectionOpener.astro` is the only source change. The
  desktop-only rule scopes a size container to non-contact openers and sets
  `font-size: calc(100cqi / 9.95)` with `line-height: 1`. The 9.95 divisor is
  the widest title's measured 9.9373em width at the existing `wdth` 88, leaving
  a 1.2-1.5px guard so all three titles keep one line. The contact opener keeps
  its own 4rem size and wrapping; tablet and mobile keep the existing tokens.
- No token changes are needed: the desktop fit is derived from the actual
  opener width, and the tablet/mobile `--type-section-size` overrides remain
  the single source for their sizes.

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

19:15:36 [types] Generated 47ms
19:15:36 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

19:15:39 [types] Generated 43ms
19:15:39 [build] output: "static"
19:15:39 [build] mode: "static"
19:15:39 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
19:15:39 [build] Collecting build info...
19:15:39 [build] ✓ Completed in 61ms.
19:15:39 [build] Building static entrypoints...
19:15:39 [vite] ✓ built in 237ms
19:15:39 [vite] ✓ built in 20ms
19:15:39 [build] Rearranging server assets...

 generating static routes
19:15:39   ├─ /index.html (+18ms)
19:15:39 ✓ Completed in 26ms.

19:15:39 [build] ✓ Completed in 338ms.
19:15:39 [build] 1 page(s) built in 405ms
19:15:39 [build] Complete!
```

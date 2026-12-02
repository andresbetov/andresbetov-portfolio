# Mobile section-title sizing evidence

Screenshots and browser checks for the mobile section-title adjustment on
`feature/visual-adjustments`. The mobile rule sizes the three non-contact
titles so the longest word fills the phone shell and the second word wraps to
its own line: each title is exactly two lines, one word per line, at a shared
font size. Tablet (>=768px), desktop, and the footer contact title are unchanged.

Captures use production builds served statically: the before build is
`c5369a0` (tablet/desktop fit, mobile at 44px); the after build is the mobile
change. Widths are 320, 375, 390, 430, 600, 767, 768, and 1440. The page was
reloaded between captures. The dev server measurements match the production
build.

This mobile slice uses `docs/evidence/section-titles-mobile/`. The desktop and
tablet slices remain in `docs/evidence/section-titles/` and
`docs/evidence/section-titles-tablet/`; the footer-anchors README points to all
three. The anchor, back-to-top, and footer checks are repeated here because the
brief's Done criteria apply to every change in this session.

## Files

| Viewport | Before                    | After                    |
| :------: | :------------------------ | :----------------------- |
|   1440   | `mobile-before-1440.webp` | `mobile-after-1440.webp` |
|   768    | `mobile-before-768.webp`  | `mobile-after-768.webp`  |
|   767    | `mobile-before-767.webp`  | `mobile-after-767.webp`  |
|   600    | `mobile-before-600.webp`  | `mobile-after-600.webp`  |
|   430    | `mobile-before-430.webp`  | `mobile-after-430.webp`  |
|   390    | `mobile-before-390.webp`  | `mobile-after-390.webp`  |
|   375    | `mobile-before-375.webp`  | `mobile-after-375.webp`  |
|   320    | `mobile-before-320.webp`  | `mobile-after-320.webp`  |

| Viewport | Title crop before                       | Title crop after                       |
| :------: | :-------------------------------------- | :------------------------------------- |
|   320    | `mobile-before-title-projects-320.webp` | `mobile-after-title-projects-320.webp` |
|   390    | `mobile-before-title-projects-390.webp` | `mobile-after-title-projects-390.webp` |
|   767    | `mobile-before-title-projects-767.webp` | `mobile-after-title-projects-767.webp` |

## Anchor captures

| File                                | Viewport | Focused target      |
| :---------------------------------- | :------: | :------------------ |
| `mobile-anchor-projects-390.webp`   |   390    | `H2#projects-title` |
| `mobile-anchor-experience-390.webp` |   390    | `H2#experience`     |
| `mobile-anchor-education-390.webp`  |   390    | `H2#education`      |
| `mobile-anchor-contact-390.webp`    |   390    | `H2#contact`        |
| `mobile-anchor-projects-375.webp`   |   375    | `H2#projects-title` |
| `mobile-anchor-experience-375.webp` |   375    | `H2#experience`     |
| `mobile-anchor-education-375.webp`  |   375    | `H2#education`      |
| `mobile-anchor-contact-375.webp`    |   375    | `H2#contact`        |

`mobile-focus-back-to-top-390.webp` shows the keyboard focus on the Back to Top
control; `mobile-focus-back-to-top-landed-390.webp` shows the page top with the
brand focused after Enter.

## Acceptance criteria

| Criterion                                                              | Evidence                                                                                                                                                                                                                                                                                                                                                                                                   |
| :--------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| All three mobile titles share one font size                            | At 320/375/390/430/600/767 the computed font-size is identical for `#projects-title`, `#experience`, and `#education`: 49.2957px, 58.9788px, 61.6196px, 68.6618px, 98.5914px, and 127.993px. The mobile rule is scoped to non-contact openers; the contact title remains 44px.                                                                                                                             |
| Each mobile title occupies exactly two lines, one word per line        | Every mobile H2 is two line boxes high (98.59/117.97/123.25/137.31/197.19/256px at the six widths), and each line contains one word. The first word is ENGINEERING/INDUSTRY/ACADEMIC; the last word is the existing gradient span on the second line.                                                                                                                                                      |
| The titles use the largest shared size within the phone shell          | The widest word is ENGINEERING at 5.6595em; `calc(100cqi / 5.68)` leaves a 1.09px guard at 320, 1.27px at 375, 1.31px at 390, 1.44px at 430, 2.09px at 600, and 2.67px at 767. The first word ends inside the shell at every width; the other titles use the same size even where their own first word is narrower.                                                                                        |
| Tablet and desktop are unchanged                                       | At 768 the titles remain 69.1461px, one line, with the shell 688px and page height 10900px; the 768 full-page before/after comparison is pixel-identical. At 1024/1199 the tablet fit is unchanged, and at 1200/1280/1440/1920/2560 the desktop sizes remain 96.4829/104.523/120.604/120.604/120.604px with page height 8386px at 1440. The 1440 full-page comparison differs by 0.010% at particle edges. |
| The footer contact title is unchanged                                  | `#contact` stays 44px at 390/375 (158.77px box) and 64px at 768/1440; the mobile fit rule excludes `.section-opener-contact`. Its position moves with the preceding sections, but its size and wrapping do not change.                                                                                                                                                                                     |
| The 767-to-768 breakpoint jump is understood and accepted              | At 767 the mobile two-line title is 127.993px (256px high) in the 727px shell; at 768 the tablet one-line title is 69.1461px in the 688px shell. The mobile title is larger because it fits one word to a wider shell, while the tablet fits the full title to a narrower shell. Capping would leave a gap and break the fill requirement; the page height moves 15033px -> 10900px at the breakpoint.     |
| Page heights grow only by the mobile title line boxes                  | 320: 15279 -> 15311 (+32); 375: 14324 -> 14414 (+90); 390: 14168 -> 14274 (+106); 430: 14012 -> 14160 (+148); 600: 13842 -> 14302 (+460); 767: 14397 -> 15033 (+636). 768: 10900 unchanged; 1440: 8386 unchanged. The growth is the three titles moving from 44px to the fitted two-line size.                                                                                                             |
| No horizontal overflow                                                 | `documentElement.scrollWidth === innerWidth` and `body.scrollWidth === innerWidth` at 320, 360, 375, 390, 430, 600, 767, 768, 1024, 1199, 1200, 1280, 1440, and 1920.                                                                                                                                                                                                                                      |
| Projects, Experience, Education, and Contact anchors resolve and focus | At 390 and 375 the mobile menu was opened, each target activated, and `document.activeElement` was `H2#projects-title`, `H2#experience`, `H2#education`, and `H2#contact`; the menu closed after activation. The captures are in the table above. The 768 and 1440 anchor captures remain valid from the tablet/desktop slices.                                                                            |
| Back-to-top works with the keyboard                                    | At 390, focus `.footer-cv`, press Tab: focus moves to `.footer-back-to-top` with the visible outline in `mobile-focus-back-to-top-390.webp`. Press Enter: `scrollY` becomes 0 and `.brand` receives focus, shown in `mobile-focus-back-to-top-landed-390.webp`.                                                                                                                                            |
| Footer links work                                                      | The footer Projects/Experience/Education links focus `H2#projects-title`, `H2#experience`, and `H2#education` at 390. The email is `mailto:contact@andresbetov.com`; the CV returns HTTP 200; GitHub and X return 200; LinkedIn returns 999 to the bot request as before. There are no `href="#"` placeholders and every hash target exists.                                                               |
| No new console errors                                                  | Console capture is empty after load and after activating all four mobile anchors at 390/375.                                                                                                                                                                                                                                                                                                               |
| No visual seams between sections                                       | The Projects, Experience, Education, and Footer boundaries were inspected at 390 and 767. The section seams remain continuous; the section content below each opener moves down with the larger title line box, and the grids/glows continue to follow their section tops.                                                                                                                                 |
| Earlier sections still match their before shots                        | The content above the Projects title (top 800px) differs by 0.027% at 320, 0.058% at 375, 0.032% at 390, 0.001% at 430, 0.189% at 600, and 0.022% at 767, limited to particle/anti-alias noise. The 768 comparison is pixel-identical; 1440 differs by 0.010%.                                                                                                                                             |
| `npm run verify` passes                                                | Output below.                                                                                                                                                                                                                                                                                                                                                                                              |

## Browser measurements

The titles are measured after the production page loads, with the viewport set
after navigation. Widths are the H2 border boxes; the first-word width is the
first text Range rect; the shell is the centered `.shell-container` content
width.

| Viewport | Font size | First word W | Shell W |  Guard | H2 height | Lines |
| :------: | --------: | -----------: | ------: | -----: | --------: | ----: |
|   320    | 49.2957px |       278.91 |     280 | 1.09px |     98.59 |     2 |
|   375    | 58.9788px |       333.73 |     335 | 1.27px |    117.97 |     2 |
|   390    | 61.6196px |       348.69 |     350 | 1.31px |    123.25 |     2 |
|   430    | 68.6618px |       388.56 |     390 | 1.44px |    137.31 |     2 |
|   600    | 98.5914px |       557.91 |     560 | 2.09px |    197.19 |     2 |
|   767    | 127.993px |       724.33 |     727 | 2.67px |       256 |     2 |
|   768    | 69.1461px |       687.00 |     688 | 1.00px |     69.14 |     1 |
|   1440   | 120.604px |      1198.53 |    1200 | 1.47px |    120.61 |     1 |

At 768 the tablet rule takes over; at 1200 the desktop rule. Mobile applies
only below 768 and never forces a third line.

## Implementation

- `src/components/SectionOpener.astro` adds a mobile-only fit block at the end
  of the existing `@media (width <= 767.98px)` section:
  `container-type: inline-size` on non-contact openers and
  `font-size: calc(100cqi / 5.68)`, `line-height: 1`.
- 5.6595em is the measured width of ENGINEERING at the existing `wdth` 88,
  weight 600, and -0.02em tracking. The 5.68 divisor leaves the 1px-scale
  guard in the table.
- No `display: block`, `<br>`, or `nowrap` is used: at this size the full title
  is wider than the shell, so the existing space between the words is the
  break and the last word naturally lands on its own line with the existing
  gradient span.
- The contact opener remains excluded from both the container and font-size
  rules, and the mobile `2.75rem` token remains the fallback for browsers
  without container query units.
- The 767-to-768 size drop is the cost of fitting the mobile two-line
  composition to a wider mobile shell and the tablet one-line composition to a
  narrower tablet shell; it is documented as accepted above.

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

20:23:46 [types] Generated 40ms
20:23:46 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

20:23:49 [types] Generated 46ms
20:23:49 [build] output: "static"
20:23:49 [build] mode: "static"
20:23:49 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
20:23:49 [build] Collecting build info...
20:23:49 [build] ✓ Completed in 60ms.
20:23:49 [build] Building static entrypoints...
20:23:49 [vite] ✓ built in 218ms
20:23:49 [vite] ✓ built in 19ms
20:23:49 [build] Rearranging server assets...

 generating static routes
20:23:49   ├─ /index.html (+18ms)
20:23:49 ✓ Completed in 26ms.

20:23:49 [build] ✓ Completed in 318ms.
20:23:49 [build] 1 page(s) built in 385ms
20:23:49 [build] Complete!
```

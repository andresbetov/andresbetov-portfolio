# Mobile hero-title sizing evidence

Screenshots and browser checks for the mobile-only hero-title adjustment on
`feature/visual-adjustments`. The H1 "ANDRÉS / BERMÚDEZ" now sizes from the
phone shell so the widest line (BERMÚDEZ) fills the width, with both words on
their own lines at one shared font size. Tablet (>=768px), desktop, the orbit,
and the footer contact title are unchanged.

Captures use production builds served statically: the before build is
`82bbcbf` (the mobile section-title fit, with the hero mobile title at its old
72px clamp); the after build is `5650f6c` (the hero mobile fit). Widths are
320, 375, 390, 430, 600, 767, 768, 1024, 1199, 1200, 1280, 1360, 1440, and 1920. The page was reloaded between captures. The dev server measurements
match the production build.

This hero slice uses `docs/evidence/hero-title/`. The section-title slices
remain in `docs/evidence/section-titles*/`; the footer-anchors README points to
the per-slice evidence folders. The anchor, back-to-top, and footer checks are
repeated here because the brief's Done criteria apply to every change.

## Files

| Viewport | Before                  | After                  |
| :------: | :---------------------- | :--------------------- |
|   1920   | `hero-before-1920.webp` | `hero-after-1920.webp` |
|   1440   | `hero-before-1440.webp` | `hero-after-1440.webp` |
|   1360   | `hero-before-1360.webp` | `hero-after-1360.webp` |
|   1280   | `hero-before-1280.webp` | `hero-after-1280.webp` |
|   1200   | `hero-before-1200.webp` | `hero-after-1200.webp` |
|   1199   | `hero-before-1199.webp` | `hero-after-1199.webp` |
|   1024   | `hero-before-1024.webp` | `hero-after-1024.webp` |
|   768    | `hero-before-768.webp`  | `hero-after-768.webp`  |
|   767    | `hero-before-767.webp`  | `hero-after-767.webp`  |
|   600    | `hero-before-600.webp`  | `hero-after-600.webp`  |
|   430    | `hero-before-430.webp`  | `hero-after-430.webp`  |
|   390    | `hero-before-390.webp`  | `hero-after-390.webp`  |
|   375    | `hero-before-375.webp`  | `hero-after-375.webp`  |
|   320    | `hero-before-320.webp`  | `hero-after-320.webp`  |

| Viewport | Hero crop before             | Hero crop after             |
| :------: | :--------------------------- | :-------------------------- |
|   1440   | `hero-before-hero-1440.webp` | `hero-after-hero-1440.webp` |
|   768    | `hero-before-hero-768.webp`  | `hero-after-hero-768.webp`  |
|   767    | `hero-before-hero-767.webp`  | `hero-after-hero-767.webp`  |
|   600    | `hero-before-hero-600.webp`  | `hero-after-hero-600.webp`  |
|   430    | `hero-before-hero-430.webp`  | `hero-after-hero-430.webp`  |
|   390    | `hero-before-hero-390.webp`  | `hero-after-hero-390.webp`  |
|   375    | `hero-before-hero-375.webp`  | `hero-after-hero-375.webp`  |
|   320    | `hero-before-hero-320.webp`  | `hero-after-hero-320.webp`  |

## Anchor captures

| File                               | Viewport | Focused target      |
| :--------------------------------- | :------: | :------------------ |
| `hero-anchor-projects-1440.webp`   |   1440   | `H2#projects-title` |
| `hero-anchor-experience-1440.webp` |   1440   | `H2#experience`     |
| `hero-anchor-education-1440.webp`  |   1440   | `H2#education`      |
| `hero-anchor-contact-1440.webp`    |   1440   | `H2#contact`        |
| `hero-anchor-projects-390.webp`    |   390    | `H2#projects-title` |
| `hero-anchor-experience-390.webp`  |   390    | `H2#experience`     |
| `hero-anchor-education-390.webp`   |   390    | `H2#education`      |
| `hero-anchor-contact-390.webp`     |   390    | `H2#contact`        |

`hero-focus-back-to-top-390.webp` shows the keyboard focus on the Back to Top
control; `hero-focus-back-to-top-landed-390.webp` shows the page top with the
brand focused after Enter.

## Acceptance criteria

| Criterion                                                              | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| :--------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The mobile hero uses one shared size and two lines, one word per line  | The H1 is a single element with two block lines. At 320/375/390/430/600/767 the font sizes are 56.9106/68.0894/71.1382/79.2683/113.821/147.764px and the H1 heights are 113.81/136.19/142.28/158.53/227.66/295.53px (exactly twice the font size). Each line contains ANDRÉS or BERMÚDEZ.                                                                                                                                                                                                       |
| The widest line fills the phone shell                                  | BERMÚDEZ is 279.33/334.16/349.13/389.00/558.66/725.23px wide in shells of 280/335/350/390/560/727px, leaving 0.67/0.84/0.87/1.00/1.34/1.77px. ANDRÉS is shorter and starts on the first line; the second line is the widest.                                                                                                                                                                                                                                                                    |
| The old mobile overflow is removed                                     | Before this slice the H1 was 289.91px in a 280px shell at 320, 339.77 in 335 at 375, and 353.34 in 350 at 390, so it extended into the 20px side gutter; the `.hero` clip was the viewport backstop, not a shell-level fix. After the fit the H1 is 279.33/334.16/349.13, so the glyph edge stays inside the shell. At 360 the H1 is 319.2px in 320px.                                                                                                                                          |
| Tablet and desktop are unchanged                                       | At 768/1024/1199 the H1 remains 140px, 661.44px wide, 280px high, with page heights 10900/10769/10876. At 1200/1280/1360/1440/1920 it remains 191px, 902.38px wide, 382px high; page heights remain 10201/9176/9135/8386/8386. Full-page comparisons are pixel-identical at 768/1024/1199/1360/1440/1920; 1200 is pixel-identical in the independent rebuild (one capture pair differed by 0.0043% at particle edges). The 768 and 1440 hero crops are identical (0 and 0.012% particle noise). |
| The orbit is unchanged and has no mobile collision                     | The orbit remains `display:none` below 1360px, so it does not appear on any changed viewport. At 1360/1440/1920 the H1 stays 191px and the orbit badges/rings are untouched; the desktop hero composition is unchanged.                                                                                                                                                                                                                                                                         |
| Page heights change only by the mobile H1 line boxes                   | 320: 15311 -> 15307 (-4); 375: 14414 -> 14412 (-2); 390: 14274 -> 14272 (-2); 430: 14160 -> 14175 (+15); 600: 14302 -> 14385 (+83); 767: 15033 -> 15184 (+151). 768/1024/1199/1200/1280/1360/1440/1920 are unchanged. The mobile deltas are the two line boxes growing or shrinking from the old 72px clamp.                                                                                                                                                                                    |
| The 767-to-768 hero step is understood                                 | The mobile hero is 147.764px (295.53px high) at 767; the tablet hero is 140px (280px high) at 768. The 5.3% font drop follows the wdth 93 -> 90 and 727px -> 688px shell change; both compositions remain two lines. The larger page-height drop at 768 is dominated by the already-shipped section-title breakpoint.                                                                                                                                                                           |
| Section titles are unchanged                                           | At 320/390/767 the section titles remain 49.2957/61.6196/127.993px with 98.59/123.25/256px heights; at 768/1440 they remain 69.1461/120.604px with 69.14/120.61px heights. Only `.hero-content`/`.hero-name` mobile rules changed.                                                                                                                                                                                                                                                              |
| No horizontal overflow                                                 | `documentElement.scrollWidth === innerWidth` and `body.scrollWidth === innerWidth` at 320, 360, 375, 390, 430, 600, 767, 768, 1024, 1199, 1200, 1280, 1360, 1440, and 1920.                                                                                                                                                                                                                                                                                                                     |
| Projects, Experience, Education, and Contact anchors resolve and focus | At 390 and 1440 the primary nav was activated for each target and `document.activeElement` was `H2#projects-title`, `H2#experience`, `H2#education`, and `H2#contact`; the mobile menu closed after activation. Captures are in the table above.                                                                                                                                                                                                                                                |
| Back-to-top works with the keyboard                                    | At 390, focus `.footer-cv`, press Tab: focus moves to `.footer-back-to-top`; press Enter: `scrollY` becomes 0, `#top` is set, and `.brand` receives focus, shown in the two focus captures.                                                                                                                                                                                                                                                                                                     |
| Footer links work                                                      | The footer Projects/Experience/Education links focus `H2#projects-title`, `H2#experience`, and `H2#education` at 390. There are no `href="#"` placeholders and every hash target exists; the email/CV/social links are unchanged.                                                                                                                                                                                                                                                               |
| No new console errors                                                  | Console capture is empty after load and after activating the anchors at 390 and 1440.                                                                                                                                                                                                                                                                                                                                                                                                           |
| No visual seams between sections                                       | The hero and the following section boundaries were inspected in the full-page captures at 390 and 767; the hero role, statement, actions, and scroll cue follow the H1 without overlap, and the section seams remain continuous.                                                                                                                                                                                                                                                                |
| Earlier sections still match their before shots                        | The top 120px (header/eyebrow) differs by 0.042% at 320, 0.001% at 375, 0.0007% at 390, 0.020% at 430, 0.007% at 600, and 0.012% at 767, limited to particle/anti-alias noise. Tablet/desktop full pages are pixel-identical.                                                                                                                                                                                                                                                                   |
| `npm run verify` passes                                                | Output below.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

## Browser measurements

The H1 is measured after the production page loads, with the viewport set after
navigation. The shell is the centered `.shell-container` content width; the H1
width is the max-content width of the widest line.

| Viewport | Font size | H1 width | Shell |    Guard | H1 height | Page before -> after |
| :------: | --------: | -------: | ----: | -------: | --------: | -------------------: |
|   320    | 56.9106px |   279.33 |   280 |   0.67px |    113.81 |       15311 -> 15307 |
|   375    | 68.0894px |   334.16 |   335 |   0.84px |    136.19 |       14414 -> 14412 |
|   390    | 71.1382px |   349.13 |   350 |   0.87px |    142.28 |       14274 -> 14272 |
|   430    | 79.2683px |   389.00 |   390 |   1.00px |    158.53 |       14160 -> 14175 |
|   600    | 113.821px |   558.66 |   560 |   1.34px |    227.66 |       14302 -> 14385 |
|   767    | 147.764px |   725.23 |   727 |   1.77px |    295.53 |       15033 -> 15184 |
|   768    |     140px |   661.44 |   688 |  26.56px |       280 |       10900 -> 10900 |
|   1024   |     140px |   661.44 |   944 | 282.56px |       280 |       10769 -> 10769 |
|   1199   |     140px |   661.44 |  1119 | 457.56px |       280 |       10876 -> 10876 |
|   1200   |     191px |   902.38 |   960 |  57.62px |       382 |       10201 -> 10201 |
|   1280   |     191px |   902.38 |  1040 | 137.62px |       382 |         9176 -> 9176 |
|   1360   |     191px |   902.38 |  1120 | 217.62px |       382 |         9135 -> 9135 |
|   1440   |     191px |   902.38 |  1200 | 297.62px |       382 |         8386 -> 8386 |
|   1920   |     191px |   902.38 |  1200 | 297.62px |       382 |         8386 -> 8386 |

At 768 the tablet rule resumes; at 1200 the desktop rule. The mobile fit only
applies below 768 and does not touch the orbit or the tablet/desktop sizes.

## Implementation

- `src/components/Hero.astro` is the only production change: inside the
  existing `@media (width <= 767.98px)` block, `.hero-content` becomes an
  inline-size container and `.hero-name` gets
  `font-size: calc(100cqi / 4.92)` while keeping `wdth` 93.
- BERMÚDEZ measures 4.9075em at wdth 93; 4.92 leaves the 0.67-1.77px guard in
  the table. The base clamp, the >=768 8.75rem rule, the >=1200 11.9375rem
  rule, the wdth 90 setting, and `HeroOrbit.astro` are untouched.
- No token changes and no nowrap/display additions: the two spans are already
  block lines, and the fit keeps the widest one inside the shell.
- The previous mobile size was a viewport clamp capped at 4.5rem; it underfilled
  larger phones and extended the widest glyph into the 20px side gutter on
  narrow ones. The fit replaces it only below 768 and follows the same
  content-shell limit as the section-title work, which is why 320/375/390 are
  1-2px smaller than the old overflowing clamp.
- The guard is 0.67-1.77px. Measurements are Chromium; the font is preloaded,
  and `.hero { overflow: clip }` remains the viewport backstop if a fallback
  font is briefly wider.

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

21:32:14 [types] Generated 40ms
21:32:14 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

21:32:17 [types] Generated 45ms
21:32:17 [build] output: "static"
21:32:17 [build] mode: "static"
21:32:17 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
21:32:17 [build] Collecting build info...
21:32:17 [build] ✓ Completed in 60ms.
21:32:17 [build] Building static entrypoints...
21:32:17 [vite] ✓ built in 208ms
21:32:17 [vite] ✓ built in 23ms
21:32:17 [build] Rearranging server assets...

 generating static routes
21:32:17   ├─ /index.html (+16ms)
21:32:17 ✓ Completed in 24ms.

21:32:17 [build] ✓ Completed in 309ms.
21:32:17 [build] 1 page(s) built in 375ms
21:32:17 [build] Complete!
```

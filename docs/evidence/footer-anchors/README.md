# Footer, anchors, and final polish evidence

Screenshots and browser checks for issue #13, the Footer plus final anchor resolution.
Captures use the built site (`npm run build` and a static server) at 1440, 768, 390, and 375.
The before images are the `origin/develop` build at `c4039ad`, before this slice.

| File                                 | Viewport | State                                                    |
| :----------------------------------- | :------: | :------------------------------------------------------- |
| `before-1440.webp`                   |   1440   | Full page before the Footer                              |
| `before-768.webp`                    |   768    | Full page before the Footer                              |
| `before-390.webp`                    |   390    | Full page before the Footer                              |
| `before-375.webp`                    |   375    | Full page before the Footer                              |
| `after-1440.webp`                    |   1440   | Full page with the Footer                                |
| `after-768.webp`                     |   768    | Full page with the Footer                                |
| `after-390.webp`                     |   390    | Full page with the Footer                                |
| `after-375.webp`                     |   375    | Full page with the Footer                                |
| `footer-1440.webp`                   |   1440   | Footer only, frame `366:229`                             |
| `footer-768.webp`                    |   768    | Footer only, frame `521:1276`                            |
| `footer-390.webp`                    |   390    | Footer only, frame `521:1324`                            |
| `footer-375.webp`                    |   375    | Footer only at the overflow check width                  |
| `footer-1920.webp`                   |   1920   | Footer at a wide viewport, atmosphere follows the shell  |
| `footer-2560.webp`                   |   2560   | Footer at a wide viewport, atmosphere follows the shell  |
| `focus-back-to-top-1440.webp`        |   1440   | Back-to-top with the keyboard focus outline              |
| `focus-back-to-top-landed-1440.webp` |   1440   | Page top after activation, brand link focused            |
| `focus-footer-nav-390.webp`          |   390    | Footer Projects link with the keyboard focus outline     |
| `anchor-projects-1440.webp`          |   1440   | `#projects`, focused on `H2#projects-title`              |
| `anchor-contact-1440.webp`           |   1440   | `#contact`, focused on `H2#contact`                      |
| `anchor-experience-768.webp`         |   768    | `#experience`, focused on `H2#experience`                |
| `anchor-education-768.webp`          |   768    | `#education`, focused on `H2#education`                  |
| `anchor-projects-390.webp`           |   390    | `#projects`, focused on `H2#projects-title`              |
| `anchor-experience-390.webp`         |   390    | `#experience`, focused on `H2#experience`                |
| `anchor-education-390.webp`          |   390    | `#education`, focused on `H2#education`                  |
| `anchor-contact-390.webp`            |   390    | `#contact` from the mobile menu, focused on `H2#contact` |

## Acceptance criteria

| Criterion                                                      | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| :------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Footer content and responsive behaviour match the Figma        | `footer-1440/768/390.webp` against frames `366:229`, `521:1276`, `521:1324`. The footer is 704, 877, and 1023 high at 1440/768/390; the 390 footer is 3px taller than the frame because the mobile email is deliberately larger (26px). At 1440 the main row is 288, the divider is at 416, the wordmark bar is at 449, and the legal row is at 591, matching the frame to the pixel. At 768 the main row is 545 and the footer matches the frame's 877. At 390 the contact band is 371, links column 310, wordmark bar 56, and legal row 77; the footer is 1023. At 375 the copyright wraps, the email is 316px in the 335px content width (19px margin), and the footer is 1038. At 360 the email is 305px in 320 (15px margin); at 320 it is 275px in 280 (5px margin). The email never fills the available width. |
| Contact email, location, CV, socials, copyright, back-to-top   | Copy lives in `src/data/footer.ts`; the email is `contact@andresbetov.com`, the location is in the static copyright line, the CV is `/cv/andres-bermudez-cv.pdf` with `download`, socials come from `site.socials`, and the date starts as the static `12/01/2026` fallback and updates to the visitor's current local date with the correct year when the Footer enters view. The frame email conflicts with #6 and the Footer Notes, which specify `info.andresbetov@gmail.com`; the frame copy was selected for this slice. `andresbetov.com` currently has no DNS record, so the site-wide address and Hero are to be reconciled in a follow-up session.                                                                                                                                                          |
| `#contact` resolves to the Footer                              | `#contact` is the `id` of the Footer section-opener `H2` inside `<footer aria-labelledby="contact">`. The anchor matrix at 1440, 768, and 390 focuses `H2#contact` with the title "Let's build something reliable."                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Projects, Experience, Education, and Contact resolve           | The 1440/768/390 matrix clicks each header nav target and records `activeElement`: `H2#projects-title`, `H2#experience`, `H2#education`, and `H2#contact`. `#projects` targets the section and the focus enhancement selects its first heading. The anchor screenshots show the headings at the top where the page can scroll that far; `#contact` at 1440 is limited by the document end because the footer is shorter than the viewport.                                                                                                                                                                                                                                                                                                                                                                            |
| Back-to-top works and is keyboard accessible                   | The control is a real `<a href="#top">` and `#top` is the `<body>` id, so it works without JavaScript. Keyboard test: focus the Download CV link, press Tab (focus lands on `footer-back-to-top`), press Enter; the page scrolls to 0 and focus lands on the `andresbetov` brand link with its visible focus ring. The no-JS path is the native fragment scroll; the focus move is progressive enhancement.                                                                                                                                                                                                                                                                                                                                                                                                           |
| Cross-section spacing, backgrounds, glows, type are consistent | The Footer uses the `04 — CONTACT` opener, the section grid, and the new `--color-surface-footer-start/end`, `--color-glow-footer`, and footer border tokens. The amber full-width seam marks the boundary; the footer background, grid, and glow fill the band with no accidental seam. The glow and grid mask are anchored to the centered shell, and a grid cell is centered on the glow, so the effect stays 140px from the content edge at 1600/1920/2560 instead of drifting to the viewport edge. Cropping each after capture to the before height and comparing at a 2% colour tolerance gives 0.0008% changed pixels at 1440, 0.114% at 768, 0.0014% at 390, and 0.092% at 375; the differences are anti-aliasing and WebP encoding at text edges.                                                           |
| No horizontal overflow                                         | `documentElement.scrollWidth === innerWidth` at 320, 360, 375, 390, 768, 1024, 1199, 1200, 1280, 1440, and 1920. The Footer `scrollWidth === clientWidth` at those widths, and Footer content elements report no rect outside the viewport from 320 to 1440.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `verify` passes and screenshots are included                   | The verification block below is the output of `npm run verify`; the table lists the captures.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| No new console errors, broken anchors, or primary actions      | The production build console is empty at 1440, 768, and 390. Every `href="#…"` target exists; there are no `href="#"` placeholders; the CV returns HTTP 200; GitHub and X return HTTP 200; LinkedIn returns 999 to a bot request, which is its anti-bot response, and the link matches `site.socials`. The email uses a `mailto:` link.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

## Browser checks

- **Layout:** the Footer is inserted after Education and before `</body>`, outside `<main>`, so it is a page-level `contentinfo` landmark. `SectionOpener` gains an optional `variant="contact"` and an optional `meta`; the footer opener uses a 64px title at desktop/tablet and 44px at mobile, no meta rule, and stays on the Figma line breaks. Existing `SectionOpener` usages render unchanged.
- **Type:** the self-hosted Bricolage Grotesque renders wider than the Figma text. The contact title and email use `wdth 96` to restore the frame's 820px one-line desktop title and 583px email link; the title is 817px wide and the email link 579px at desktop (314px at 390/375). The wordmark uses a container-relative 8.16cqw so it fills 1200, 688, and 350 without clipping.
- **Contrast:** the NAVIGATE and ELSEWHERE labels use 0.7 opacity instead of the frame's 0.6, lifting the 12px text from 4.14:1 to 5.25:1 against the footer gradient so it clears WCAG AA.
- **Mobile email:** fluid 26px at 390, 25.1px at 375, 24.1px at 360, and 21.4px at 320, with `wdth` 90 instead of 86/84. The link is 327px at 390 (23px margin), 316px at 375 (19px), 305px at 360 (15px), and 275px at 320 (5px), so it stays on one line without filling the content width. The text uses `wdth` 90 with a 24px icon and 8px gap. The taller 50px link grows the 390/375 footer by 3px; no overflow.
- **Background:** the footer uses the frame's `#080B1A` to `#04070F` gradient, a violet ambient glow at 9% with an 80px blur, the shared 96/80px grid at 40% opacity, and the full-width amber seam. The glow and grid are anchored to the centered shell (`--footer-shell-left`): the glow center stays 140px from the content edge at 1440/1600/1920/2560 (260/340/500/820), 120px at 768, and 20px at 390/375. The grid mask uses the same shell-relative offset, and the grid background is offset by half a cell so a cell center lands on the glow center; the luminous effect follows the page when zooming out. The seam is full-bleed in frame `366:229`, so the Footer reuses `.section-seam` with the shell inset overridden to 0; the Experience and Education seams remain inset.
- **Controls:** the footer frame's 72px Download CV link and 36px availability chip do not match the existing 48px `Button` pill or 30px `Chip`, so they are footer-local anchors that reuse the semantic tokens. `Chip` and `Card` are not used in this frame.
- **Data:** footer copy lives in `src/data/footer.ts`; the footer's Projects, Experience, and Education links are derived from `navigation.ts` by excluding the Contact item. Email, CV, and social URLs come from `site.ts` except the frame-selected contact address in `footer.ts`.
- **Mobile menu:** with the menu open, both `main` and the new Footer are `inert` and `aria-hidden`; closing restores them and the page-level anchor handler focuses the selected heading. The Footer sits outside `main`, so this extension is required for the full-screen menu to remain modal to assistive technology.
- **Anchors:** the header nav links and the footer nav links focus the target heading through the progressive enhancement in `BaseLayout`. Direct hash navigation still scrolls without JavaScript. `#contact` is the footer opener `H2`; `#projects` remains the section target and focuses `H2#projects-title`.
- **Console:** the production build console is empty at 1440, 768, and 390 after loading and after activating each anchor.
- **Earlier sections:** the before and after full pages have identical heights above the Footer (7265, 9561, 12660, and 12801), so the Footer did not shift any earlier section.

- **Footer date:** the built HTML carries the static `12/01/2026` and `2026` fallback. When the Footer enters the viewport, the page formats the visitor's current local date as MM/DD/YYYY, updates the `<time datetime>` and the copyright year, and re-runs on re-entry, visibility change, and the next local midnight. The footer location remains Bogotá; the date uses the visitor's local timezone by request. Tested by replacing the rendered values with `01/01/2020` / `2020`, scrolling the Footer into view, and observing `12/01/2026` / `2026` return. No-JS keeps the static fallback.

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

16:39:16 [types] Generated 40ms
16:39:16 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (49 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

16:39:19 [types] Generated 47ms
16:39:19 [build] output: "static"
16:39:19 [build] mode: "static"
16:39:19 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
16:39:19 [build] Collecting build info...
16:39:19 [build] ✓ Completed in 62ms.
16:39:19 [build] Building static entrypoints...
16:39:19 [vite] ✓ built in 216ms
16:39:19 [vite] ✓ built in 21ms
16:39:19 [build] Rearranging server assets...

 generating static routes
16:39:19   ├─ /index.html (+17ms)
16:39:19 ✓ Completed in 25ms.

16:39:19 [build] ✓ Completed in 317ms.
16:39:19 [build] 1 page(s) built in 385ms
16:39:19 [build] Complete!
```

## Later evidence

The section-title sizing changes on `feature/visual-adjustments` store their
captures and checks in
[`docs/evidence/section-titles/`](../section-titles/README.md) (desktop),
[`docs/evidence/section-titles-tablet/`](../section-titles-tablet/README.md)
(tablet), and
[`docs/evidence/section-titles-mobile/`](../section-titles-mobile/README.md)
(mobile). The mobile hero-title slice lives in
[`docs/evidence/hero-title/`](../hero-title/README.md). This folder's Footer and
anchor captures remain the baseline for the earlier slice.

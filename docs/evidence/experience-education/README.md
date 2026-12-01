# Professional Experience and Education evidence

Screenshots and browser checks for issue #12, the Professional Experience and Education
sections. Captures use the built site at 1440, 768, 390, and 375.

The sections are inserted after the S&P 500 Volatility project, in that order. `#experience`
and `#education` are the `id`s of the two section-opener `h2` elements; `#contact` remains
unresolved until the footer slice.

| File                            | Viewport | State                                      |
| :------------------------------ | :------- | :----------------------------------------- |
| `before-1440.webp`              | 1440     | Full page before Experience and Education  |
| `before-768.webp`               | 768      | Full page before Experience and Education  |
| `before-390.webp`               | 390      | Full page before Experience and Education  |
| `before-375.webp`               | 375      | Full page before Experience and Education  |
| `after-1440.webp`               | 1440     | Full page with Experience and Education    |
| `after-768.webp`                | 768      | Full page with Experience and Education    |
| `after-390.webp`                | 390      | Full page with Experience and Education    |
| `after-375.webp`                | 375      | Full page with Experience and Education    |
| `section-experience-1440.webp`  | 1440     | Experience section only                    |
| `section-experience-768.webp`   | 768      | Experience section only                    |
| `section-experience-390.webp`   | 390      | Experience section only                    |
| `section-experience-375.webp`   | 375      | Experience section only                    |
| `section-education-1440.webp`   | 1440     | Education section only                     |
| `section-education-768.webp`    | 768      | Education section only                     |
| `section-education-390.webp`    | 390      | Education section only                     |
| `section-education-375.webp`    | 375      | Education section only                     |
| `nav-focus-experience-390.webp` | 390      | Mobile nav, heading focus on `#experience` |
| `nav-focus-education-390.webp`  | 390      | Mobile nav, heading focus on `#education`  |
| `focus-credential-1440.webp`    | 1440     | First credential link, keyboard focus      |

## Acceptance criteria

| Criterion                                    | Evidence                                                                                                                                                                                                                                                                                                                                                                                                           |
| :------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Experience content and responsive behaviour  | `section-experience-1440/768/390.webp` against frames `326:229`, `521:1040`, `521:1158`. Section height is 910 at 1440, 1093 at 768, and 1271 at 390 (Figma 910, 1093, 1272). Identity and contributions stack below 1200; contribution cards keep the number and text side by side.                                                                                                                               |
| Education content and responsive behaviour   | `section-education-1440/768/390.webp` against frames `271:208`, `521:778`, `521:909`. Section height is 1189 at 1440, 1572 at 768, and 1856 at 390 (Figma 1183, 1572, 1856). Degree rows stack at and below 1199; the credential button keeps its 200px desktop measure and fills the row content width below 1200. The 6px difference at 1440 is each degree row rendering at 150px instead of the frame's 148px. |
| `#experience` and `#education` resolve       | Both ids are on the section-opener `h2` elements. `nav-focus-*-390.webp` show the closed menu, the focused `h2`, and the heading at the top of the viewport.                                                                                                                                                                                                                                                       |
| Established Section primitives are reused    | `SectionOpener`, `Card`, and `Button` are reused; `SectionOpener` gains a `balanced` variant used only by the two new sections. `.section-grid` provides the masked section grid with per-section mask variables; `.shell-container`, the `.type-*` roles, and semantic tokens are reused.                                                                                                                         |
| No horizontal overflow                       | `documentElement.scrollWidth === innerWidth` at 320, 360, 375, 390, 768, 1024, 1199, 1200, 1280, 1440, and 1920. Step cards, degree rows, and credential buttons report `scrollWidth === clientWidth` from 360px up.                                                                                                                                                                                               |
| `verify` passes and screenshots are included | The verification block below is the output of `npm run verify`; the table above lists the captures.                                                                                                                                                                                                                                                                                                                |
| No console errors or broken internal links   | Production preview console is empty. `#main`, `#projects`, `#experience`, and `#education` resolve; `#contact` is intentionally unresolved. All three credential links return HTTP 200 with `rel="noopener noreferrer"`.                                                                                                                                                                                           |

## Browser checks

- **Experience:** the card is a two-column grid at 1200px and above and stacks below 1200.
  The contribution cards keep the number and copy side by side at 768 and 390; the number
  steps from 56px to 44px on mobile. At 768 the description measure is capped at 26.5rem so
  the Figma line breaks and 134px step cards are preserved; the section is 1093px tall
  against the frame's 1093px. The card surface keeps Figma's 70% radial fade and the section
  glow uses `#2EBDD6` at 26% with 80px, 70px, and 55px blur at desktop, tablet, and mobile.
  Its 1px border has a `#22305E` base, matching the last Volatility card, with green
  `#3FD6C0` at the top-left and orange `#FF8A3D` at the bottom-right, both mixed 45% with
  the base and covering `14 × 10rem` around each corner. The card carries no internal line
  grid or dot texture; the orange bottom-right glow is 38×22rem at 12% with 64px blur above
  the vignette. The three steps use the same context border at 20% over their background.
- **Education:** the institution cards use a flat `#0F1A38` surface, a 1px `#22305E`
  border, and 28/20/20px radii, matching the last Volatility card. The diagonal hatch runs
  at 0.7 opacity and, below 1200, tiles vertically to cover the full card height. All four
  card edges carry a periwinkle glow: 40/35/25px on the outer edges and 20/17.5/12.5px on
  the inner facing edges, with a 12/9.5/6/3/1% outer gradient and a 7/5.5/3.5/1.5/0.5% inner
  gradient behind the content. The section glow is `#7B9BFF` at 26% with 80/70/55px blur,
  above the masked grid; the grid is centered on that glow and follows the page-relative
  shell. At 768 and 390 the degree rows stack title, details, then the credential button;
  the button fills the row content width (572px at 768, 235px at 375). At 1440 the section
  is 6px taller than the frame because each degree row renders at 150px instead of the
  frame's fixed 148px; the row content remains unclipped.
- **Header rhythm:** the section seam spans the card width. In both new sections the eyebrow
  and title block are optically centered between the seam and the meta rule, compensating
  for the title's descender space; the rule and the content below stay in place.
- **Mobile names:** "Universidad El Bosque" is one line at 375 and 390. Below 375 it wraps
  inside the card rather than being clipped.
- **Focus:** the credential link shows the shared 2px teal focus outline at a 2px offset and
  is not clipped by the degree row. The mobile menu's existing focus handling lands on
  `H2#experience` and `H2#education`, with `tabindex="-1"` and `data-nav-focus-target` set at
  runtime.
- **Reuse:** `Chip` and `FeatureRow` do not appear in either frame, so they are not used; the
  sections reuse the primitives the design actually needs. The two new primitives are
  limited to `ExperienceContribution` and `DegreeRow`. The shared 1px seam and top fade are
  `.section-seam` and `.section-fade`; the seam is constrained to the card width in these
  sections, and no visual rule is duplicated between them.
- **Anchors:** `#experience` and `#education` are the only anchors added. The additional
  `id`s (`experience-role`, `experience-contributions-label`, and the institution titles) are
  `aria-labelledby` references, not navigation targets.
- **Console:** the production preview page reports no console entries.
- **Credentials:** the three Figma-extracted URLs return HTTP 200. The two Xertify links open
  the program certificates linked from the design; the Google Drive link opens the Misión TIC
  credential.
- **Earlier sections:** cropping each after capture to the before height and comparing with a
  2% colour tolerance gives 0.066% changed pixels at 1440, 0.099% at 768, 0.113% at 390, and
  0.106% at 375. The differences are anti-aliasing and WebP encoding at text edges; there is
  no layout change above the new sections.

## Verification

```text
> npm run verify

> npm run format:check && npm run lint && npm run stylelint && npm run check && npm run build

Checking formatting...
All matched files use Prettier code style!

> eslint .

> stylelint "src/**/*.{css,astro}"

Result (47 files):
- 0 errors
- 0 warnings
- 0 hints

> astro build

generating static routes
  ├─ /index.html (+18ms)
✓ Completed in 27ms.

1 page(s) built in 381ms.
Complete!
```

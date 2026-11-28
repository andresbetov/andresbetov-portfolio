# Portfolio Construction Engine evidence

Screenshots and browser checks for issue #10, the Portfolio Construction Engine Featured
project. Captures use the built site at 1440, 768, 390, and 375, plus 1200 for the
intermediate desktop cards and 1920 and 2560 for the content-relative background glow.

| File                     | Viewport | State                                       |
| :----------------------- | :------- | :------------------------------------------ |
| `before-1440.webp`       | 1440     | Full page before the PCE section            |
| `before-768.webp`        | 768      | Full page before the PCE section            |
| `before-390.webp`        | 390      | Full page before the PCE section            |
| `before-375.webp`        | 375      | Full page before the PCE section            |
| `after-1440.webp`        | 1440     | Full page with the PCE section              |
| `after-768.webp`         | 768      | Full page with the PCE section              |
| `after-390.webp`         | 390      | Full page with the PCE section              |
| `after-375.webp`         | 375      | Full page with the PCE section              |
| `section-1440.webp`      | 1440     | PCE section only                            |
| `section-768.webp`       | 768      | PCE section only                            |
| `section-390.webp`       | 390      | PCE section only                            |
| `section-375.webp`       | 375      | PCE section only                            |
| `bento-1440.webp`        | 1440     | Bento evidence cards and walk-forward panel |
| `walk-forward-1440.webp` | 1440     | Walk-forward panel close-up                 |
| `focus-1440.webp`        | 1440     | GitHub repository link, keyboard focus      |
| `explore-1200.webp`      | 1200     | Explore card, stacked intermediate layout   |
| `explore-1440.webp`      | 1440     | Explore card, single desktop row            |
| `walk-forward-1200.webp` | 1200     | Walk-forward card, constrained intermediate |
| `wide-1920.webp`         | 1920     | PCE section, glow follows centred content   |
| `wide-2560.webp`         | 2560     | PCE section, glow follows centred content   |

The Hero and Elara sections match their `projects-elara` before shots. The PCE section is
inserted after Elara without adding an anchor; `#projects` still resolves to the shared
Featured projects opener.

## Browser checks

- **No horizontal overflow:** `document.documentElement.scrollWidth` equals the viewport at
  1600, 1440, 1280, 1200, 1199, 1024, 768, 767, 390, 375, and 360.
- **Intermediate explore width:** at 1200, 1280, 1399, and 1440 both the card and
  `.portfolio-engine-explore` have equal `scrollWidth` and `clientWidth`. From 1200 to
  1439 the stack spans the card and the buttons sit below in two columns; at 1440 the
  Figma single row returns. `explore-1200.webp` and `explore-1440.webp` show both states.
- **Wide content-relative glow:** at 1920 and 2560 the left ambient glow keeps a 180px
  offset from the centred 1200px content instead of sticking to the viewport edge;
  `wide-1920.webp` and `wide-2560.webp` show the section at those widths.
- **Console:** no console errors on the production preview page.
- **Bento layout:** at 1440 the left stack and the walk-forward card share a 776/400 row; at
  768 all evidence cards stack with centered native-size panels; at 390 and 375 the copy
  precedes each full-width panel. At 1200–1439 the 776/400 row stays and the walk-forward
  panel fills its narrower card.
- **Walk-forward clipping:** at 1200, 1220, 1260, 1280, 1300, 1320, 1400, 1439, and 1440
  the `.walk` and `.evidence-panel` have equal `scrollWidth` and `clientWidth`; the
  intermediate card is no longer clipped and `walk-forward-1200.webp` shows it at 1200.
- **Card backgrounds:** cards 01 and 02 render the Figma dot grid — 2.5px dots on a 16px
  step, `#B7C6FF` at 15%, inset 12px from the card edge — with a top-to-bottom fade that
  clears by 70% of the card height. Cards 01 and 02 also keep the two Figma ambient glows
  behind their panels: blue/violet for 01 and amber/blue for 02. Card 03 remains without the
  dots, as in the Figma frame.
- **Card 03 background:** the top-right orbit rings (`r40`, `r72`, `r104`) and the amber and
  violet satellite dots are reproduced from Figma, with the violet top glow and the amber
  bottom glow behind the panel.
- **Tablet and mobile effects:** the 01/02 ambient glows sit inside the tablet card; on
  mobile they re-anchor to the bottom-right so the lower halo stays visible. The 03 violet
  glow is centred beneath the top-right orbit on every width; the amber glow sits at the
  bottom-left. The amber satellite sits on the second orbit (`r72`) near the right edge. On
  tablet, the amber satellite stays in the right margin while the violet one remains on the
  inner ring (`r40`) above the panel. On mobile the orbit stays at the card edge with both
  satellite dots visible.
- **Mobile panel spacing:** all three evidence cards separate the internal panel from the
  copy above and the card bottom by 24px (25px including the border).
- **Diagrams:** the correlation matrix, hierarchy tree, allocation bars, and walk-forward
  chart are accessible HTML/CSS/SVG. Visible chart text is paired with a visually hidden
  figure description summarising the data and structure; the correlation description names
  both clusters (ABBV, MRK, JNJ and CVX, JPM, WMT) and the hierarchy that separates them.
- **Tech stack dividers:** vertical separators are the Figma short 1×16px lines, centred
  between cells; mobile rows keep full-width horizontal separators.
- **Focus:** the GitHub repository link shows the shared `:focus-visible` outline (2px
  teal, 2px offset) in `focus-1440.webp`.
- **Links:** the two new external links open in a new tab with
  `rel="noopener noreferrer"`; no new internal anchors were added.
- **Passing gate:** `npm run verify` passes: Prettier, ESLint, Stylelint, Astro check
  (0 errors, 0 warnings, 0 hints), and the static build complete.

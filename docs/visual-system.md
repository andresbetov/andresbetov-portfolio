# Visual system

Durable source of truth for layout, spacing, anchors, atmosphere, and
responsive behavior. This file records the decisions that should survive future
slices; historical screenshot archives are not versioned.

Review screenshots and `verify` logs belong in the PR or CI artifact, not in the
repository.

## Breakpoints and shell

| Range        | Name    | Notes                               |
| :----------- | :------ | :---------------------------------- |
| `< 768px`    | Mobile  | 20px layout gutter; 80px grid cell  |
| `768–1199px` | Tablet  | 40px layout gutter; 96px grid cell  |
| `≥ 1200px`   | Desktop | 120px layout gutter; 96px grid cell |
| `≥ 1360px`   | Desktop | Hero orbit becomes visible          |

- The content shell is `min(100% - 2 × gutter, 75rem)`.
- Breakpoints are written as `(width >= 768px)`, `(width >= 1200px)`, etc., so
  the tablet range ends before the desktop gutter change.
- With JavaScript, the header is fixed above a spacer that preserves the
  expanded offset, so the content never reflows when the header condenses.
  Without JavaScript the header stays in flow and the mobile menu remains
  visible. The masked gradient
  backdrop and the nav-rule fade start with the first scroll pixel; the height
  condenses after 12px. The backdrop fades into the content below, so the
  transition has no hard edge. `--header-offset` is 93px on mobile/tablet and
  97px on desktop (top padding, nav height, 12px gap, 1px rule); the condensed
  offset is 69px. Anchors use the condensed offset; the skip link uses the full
  offset. See “Navigation and anchors”.

### Mobile menu

- With JavaScript, under 768px the menu is a fixed full-screen overlay inside
  the header. It opens with a top-down `clip-path` reveal (320ms) and closes
  with the same edge retracting (240ms). The opaque panel never fades, so page
  content cannot show through it.
- Opening locks body scroll and makes `main` and the Footer `inert` plus
  `aria-hidden`. The closed menu is `visibility: hidden`, has pointer events
  off, and is clipped, so it is out of the tab and accessibility order. The menu
  is inert while closed.
- Opening resets the menu scroll and focuses the first link once the overlay is
  visible. Escape closes it and returns focus to the toggle. A link click closes
  it; for internal anchors, the in-page click enhancement then focuses the
  destination indicator. A breakpoint change closes it and focuses the first
  desktop nav link.
- The overlay uses the current header offset for its top padding: 93px/97px
  expanded and 69px condensed.
- The local reduced-motion override zeroes the close delay, and the global
  reduced-motion rule shortens the transition to near-instant.

## Vertical rhythm

| Measurement                       | Mobile | Tablet | Desktop |
| :-------------------------------- | -----: | -----: | ------: |
| Section boundary gap              |   80px |   96px |   120px |
| Seam → section indicator          |   33px | 41.5px |    55px |
| Hero nav row → hero content       |   64px |   80px |   104px |
| Hero actions → Projects seam      |   96px |  112px |   136px |
| Opener → card / featured project  | 4.5rem | 5.5rem |    7rem |
| Last card → next section boundary |   5rem |   6rem |  7.5rem |

- `.section-seam` marks the top of Experience, Education, Projects, and the
  Footer. It is a 1px amber gradient inset to the content shell; the Footer
  seam is full-bleed.
- Experience and Education use `3.4375rem` desktop, `2.5938rem` tablet, and
  `2.0625rem` mobile top padding so the seam sits 55/41.5/33px above the
  indicator. The values are exposed as `--section-seam-gap` and also feed the
  section top padding, so the seam and the nav anchor cannot drift apart.
- Projects uses the same three top-padding values so its new seam matches the
  other sections. Its bottom padding stays `2.5rem`.
- The “Beyond the featured work” block is tuned so the visual gap above and
  below is 120/96/80px, measured from the bottom of the last perceptible
  stacked layer.

## Hero

- The hero content sits 16px above the vertical center. The nav row → content
  gap is 64/80/104px and the actions → Projects seam gap is 96/112/136px; the
  section height is unchanged because the space was moved from the top to the
  bottom.
- The top padding subtracts the header’s 12px gap and 1px rule: the measured
  gap starts at the nav row, not at the header border.
- The “SCROLL ↓ 01 SELECTED WORK” cue was removed deliberately. Do not
  reintroduce it without a design decision; the Projects seam is the separator.
- Hero name sizes: `11.9375rem` desktop, `8.75rem` tablet, and
  `calc(100cqi / 4.92)` with `wdth 93` on mobile. The mobile fluid size is the
  only responsive title fit.
- The orbit canvas is 1440 × 900px, shown at `≥ 1360px`. The composition sat 5px
  too high; the `0.3125rem` offset corrects it. From the two-line title center,
  the ring center is lowered by 15% of the two-line title block (`3.5812rem`, 15%
  of 2 × `11.9375rem`), and it follows the Hero’s 16px top-space reduction.
- At `≥ 1360px` the whole Hero composition shifts left by half the orbit’s
  overhang so its visible center lands on the Projects seam center: from
  `3.5rem` at 1360px to `2.25rem` at 1440px and wider. The Hero content and
  orbit move together; the Figma positions inside the Hero are unchanged.
- Hero actions hover: the inverse “View CV” button shifts to a lavender-tinted
  off-white and moves its arrow 2px up-right; Contact and social buttons reuse
  the dark link edge tint, faint surface fill and icon brightening. The Hero
  hover/focus treatment does not extend to Footer actions: the Footer email
  underline strengthens, Footer navigation links underline, and the Footer
  “View CV” button darkens as documented.
- All three “View CV” actions (Hero, mobile menu, Footer) use `site.cv`, open in
  a new tab with `rel="noopener noreferrer"`, and temporarily point to the
  owner’s LinkedIn profile. The confirmed final CV URL is not enabled yet;
  switching `site.cv` is the only change needed when it is.

## Education hatch

- The two academic card hatch backgrounds drift horizontally by one 28px line
  period over 3.5s in a linear loop. Because the diagonal pattern is periodic,
  the loop closes without a jump. The motion uses `background-position` only,
  is clipped by the card, and stops under reduced motion. The duration and
  period are exposed as `--education-hatch-duration` and
  `--education-hatch-period`.

## Section titles

- Section openers own the fluid fit: `calc(100cqi / 9.95)` at `≥ 768px` and
  `calc(100cqi / 5.68)` on mobile.
- The contact opener is excluded from the fluid rule and keeps its own
  multi-line sizing.
- Each section title keeps its stable H2 id for `aria-labelledby`; navigation
  targets the indicator instead (see below).
- Comments beside the magic divisors record the measured em widths. Keep those
  comments if the typeface or width axis changes.

## Atmosphere

- The Hero glows live on a 1440px composition and fade by `75rem` desktop,
  `69.5625rem` tablet, and `69.0625rem` mobile. The mask is on a full-width
  layer so glow blur can bleed past the composition. The CSS blur is `60px`
  for Figma's 140 layer blur; translating the radius 1:1 washes the base
  color. Glow opacity is `1` desktop, `0.75` tablet, and `0.5` mobile.
- The particle field is 270rem wide (three 90rem tiles), centred on the page,
  and tiles across that width and down the page. It runs behind every main
  section and stops visually at the Footer because the Footer paints an opaque
  gradient over it.
- There is no section-local Projects particle layer; the removed
  `projects-particles-*.svg` assets should not be restored without a new
  decision.
- The “Beyond the featured work” card particles are an inline SVG
  (`src/assets/beyond-featured-work-particles.svg`). Each particle gets a
  random six-point path, duration, phase and direction at runtime, so the field
  does not move in groups. The path starts and ends at the resting point
  (`translate(0, 0)`), so each loop closes without jumps. The motion is
  JS-driven and decorative, clipped by the card, and paused while the card is
  off screen; without JavaScript or with reduced motion the particles stay
  static. The page-wide particle field stays static.
- Layer order: atmosphere `0`, main `1`, header `20` (menu `1` and menu controls
  `2` inside the header stacking context), skip link `100`. Decorative
  atmosphere and seams are `aria-hidden`.

## Featured project stacks

| Project            | 768–1199px                  | 1200–1439px         | ≥ 1440px / mobile         |
| :----------------- | :-------------------------- | :------------------ | :------------------------ |
| Elara              | Compact cells, left-aligned | Compact desktop row | Compact / two-column grid |
| Portfolio Engine   | Compact, 10px cell padding  | Distributed cells   | Compact / two-column grid |
| S&P 500 Volatility | Compact, default padding    | Distributed cells   | Compact / two-column grid |

- In the compact tablet state the pill fills the row, cells keep their natural
  width, and the remaining pill width stays empty.
- Portfolio uses 10px horizontal cell padding at 768–1199px because its five
  labels need 647px naturally and the pill is 630px at the 768px boundary. S&P
  500 totals 515px and uses the default 14px padding.
- The 1200–1439px distribution is retained only for S&P 500 and Portfolio,
  where the explore area becomes a column. Elara is already in its desktop row
  at that width. Revisit this band if the three projects should match exactly.
- The mobile stacks are two-column grids; S&P’s first cell spans both columns
  and Portfolio’s last cell does the same.
- Primary project resource buttons reuse the hero inverse hover: a
  lavender-tinted background and a 2px up-right arrow shift.
- Dark secondary link buttons (project resources and credential links) hover
  with a soft edge tint, a faint surface fill, a brighter leading icon and a
  2px up-right arrow shift.
- The Footer “View CV” button darkens with a translucent footer-end fill and
  brightens its arrow without moving it.
- The “Beyond the featured work” CTA lifts 2px on hover, strengthens its amber
  glow, brightens its border and shifts the badge arrow 2px up-right.

## Portfolio evaluation reveal

- The “Out-of-sample evaluation” chart plays once when 99% of the figure is
  visible, not as soon as it enters the viewport: 99% of the figure when it fits
  in the viewport, or 99% of the viewport when the figure is taller. A
  `requestAnimationFrame` visibility check covers the taller case. The bars,
  values, labels and note are already present; the chart is never rebuilt.
- The dashed baseline starts at the plot floor and slides up to its value. When
  it arrives, the `Δ +0.046` label fades in.
- The legend rows then illuminate in the order B → A → C. Each row's background
  tint and its related bar's brightness/glow run on the same delay, so the bar
  and its information light together.
- The effect only uses transform, opacity, background-color, box-shadow and
  filter; it does not change bar height or count values up, and it does not
  loop.
- Without JavaScript the final chart is visible. The reduced-motion override
  zeroes the animation delays and the transition to the final state is instant.

## Validation scan

- The “Validation” chart plays once when at least 35% of the figure is visible.
  A single scan line crosses the fold lanes from left to right while the chart
  stays fully visible; no bars are hidden or rebuilt.
- Each fold reacts to the same cursor. The train block brightens when the scan
  reaches its right edge, the purge stripes blink and the cursor holds for 70ms,
  and the test block flares once as the cursor enters it. Because the windows
  step right, the test flares cascade diagonally.
- The scan decelerates after the last test and stops in the gap before `FUTURE`
  and the lock tile. It never enters the holdout. The holdout tile border, lock
  and a single seal ring pulse once, then the scan line fades.
- The script moves the scan transform and toggles classes; the CSS uses
  opacity, filter, transform, stroke/fill/stroke-width. It does not count values
  up, grow bars or loop.
- Without JavaScript the overlay stays hidden and the static chart is
  unchanged. Reduced motion skips the script and removes the overlay.

## Elara request pulse

- The “Journey of a request” card lights the solid request path in sequence:
  client → api-gateway → inventory-service → unit-of-measure-service → unit
  database. The dashed platform-support paths stay static.
- Connectors pulse through brightness and drop-shadow. Desktop uses the
  individual connector images; mobile uses the band links and the right-hand
  data arrow that reaches the unit database. At tablet the combined connector
  image is static; only client → gateway and inventory → unit have separate
  pulse elements, so gateway → inventory and unit → database are carried by node
  glows.
- An IntersectionObserver runs the pulse while the figure is visible and pauses
  it when it leaves the viewport. Reduced motion removes the animation, and
  without JavaScript the figure stays static.

## Navigation and anchors

| Link                | Target element                 | Heading for aria-labelledby |
| :------------------ | :----------------------------- | :-------------------------- |
| `#projects`         | Projects indicator `<p>`       | `#projects-title`           |
| `#experience`       | Experience indicator `<p>`     | `#experience-title`         |
| `#education`        | Education indicator `<p>`      | `#education-title`          |
| `#contact`          | Footer contact indicator `<p>` | `#contact-title`            |
| `#elara`            | Elara header `<header>`        | `#elara-title`              |
| `#portfolio-engine` | Portfolio Engine `<header>`    | `#pce-title`                |
| `#sp500`            | S&P 500 header `<header>`      | `#sp500-title`              |

- `navigation.ts` owns the four hrefs. The Footer nav excludes Contact by
  filtering `#contact`.
- Featured project anchors target each project header with
  `scroll-margin-block-start: calc(var(--header-offset-condensed) + 48px)` and
  focus the project `<h3>` on direct loads and Back/Forward. The hashes are the
  showcase URLs; `/elara`, `/portfolio-engine`, and `/sp500` are the repository
  redirects. The heading is a non-interactive focus target, so it suppresses the
  global focus outline; section indicators keep theirs.
- With JavaScript, the section indicator carries `data-nav-focus-target` and a
  `scroll-margin-block-start` of the condensed header offset, the 8px
  `--section-anchor-gap`, and the responsive `--section-seam-gap`. The section
  seam lands 8px below the condensed fixed header and the indicator follows at
  the 55/41.5/33px gap (96/56/40px in the Footer). Without JavaScript the header
  is in flow, so the scroll offsets are not applied. Clicked links, direct hash
  loads, and Back/Forward add `tabindex="-1"` and focus the indicator without
  scrolling. `#main` uses the full `--header-offset` for the skip link.
- The brand carries a small amber mark, and the top rule is a horizontal
  gradient that fades at the edges.
- Clicked in-page links (header, footer, and back-to-top) animate through the
  `BaseLayout.astro` enhancement: `scrollIntoView` with smooth behavior and a
  `pushState` history entry. The destination's scroll margin still positions the
  target, focus moves without scrolling, and the reduced-motion preference
  falls back to an instant jump. Direct hash loads and Back/Forward focus the
  matching indicator and scroll instantly without adding a history entry; an
  empty hash on history traversal does not force focus or scroll. The skip link
  keeps its native behavior, and navigation still works without JavaScript.
- Keyboard focus on the destination indicator and `#main` leaves the global
  `:focus-visible` outline visible; programmatic or mouse focus does not force a
  ring.
- The public contact address is `andres@andresbetov.com`. `site.email` feeds the
  Hero/menu action and the Footer.

## 404 surface

- The 404 route reuses the page shell, the type roles, and the design tokens; it
  adds no new palette or typeface. It omits the site header to match the Figma
  frame, keeping the header offset as top padding so the composition stays at
  its documented position. Three local decorative SVG layers — particles, a
  masked 96px grid, and blurred glows — sit over an opaque `--color-bg-base`
  fill, so the shared atmosphere is covered here without a second stack.
- Content starts at y=200 (the header offset kept as padding + 103px section
  padding): the eyebrow
  `00 — PAGE NOT FOUND`, a giant `404` with a `+22/+22` outline echo and a
  white-to-lilac gradient, the `h1` “This route doesn’t resolve.”, the
  requested-page copy, and two same-tab actions — primary “Back to home” (`/`)
  and secondary “Report a broken link” (`mailto:` from `site.email`).
- The mark uses `min(23.75rem, calc(100cqi / 1.7368))` with `wdth 100`, `opsz 14`,
  `line-height: 0.88`, and an echo shift of 1/30 of the mark width; 1.7368 is
  the measured em width of `404` and must be verified in the browser.
- The hero is two columns at 1440px and above, stacks below that, and uses
  full-width stacked actions at 767.98px and below. The status row sits 45px
  above the section bottom: a rose dot, a rose-to-ink rule, and
  `ERR_ROUTE_NOT_FOUND · HTTP 404` in mono, in flow on mobile.
- The 404 document is `noindex`; Wrangler serves it for unknown paths through
  `not_found_handling: "404-page"`.

## Footer wordmark

- The wordmark is outline-only when `-webkit-text-stroke` is supported. A
  duplicate 1.2px near-white/lilac stroke stays deliberately subtle; a wider
  blurred lilac stroke sits behind it as an outward halo. The fill is never
  shown.
- The light is a radial spotlight, not a vertical band: the core uses a `3.6em`
  mask and the halo a `4.8em` mask, both moving from `-70%` to `170%` in a
  single 2.4s pass. It does not repeat or return. The edge stays subtle while
  the halo blooms around the contour.
- The sweep runs once when the whole wordmark is visible (99%), then the
  observer disconnects and the effect never replays. Without JavaScript the
  class is never added, so the static outline remains. Reduced motion removes
  the animation; without mask support the static outline remains.

## QA and evidence policy

- Minimum browser matrix: 375px and 1440px, plus the affected breakpoint
  (768, 1024, 1200, 1360, or 1440) for responsive changes.
- Check `document.documentElement.scrollWidth === innerWidth`, console errors,
  every internal anchor target, the `mailto:` address, and the mobile menu.
- Respect `prefers-reduced-motion`; the global override is intentional.
- Attach before/after screenshots and `verify` logs to the PR or CI artifact.
  Do not commit them. Record durable decisions here instead.

# Beyond the featured work CTA evidence

Screenshots and browser checks for issue #23, the CTA at the end of the Featured projects area.
Captures use the built site (`npm run build` and `astro preview`) at 1440, 768, 390, and 375,
plus 320 and 374 for the sub-375 button-label guard. The before images are the
`origin/develop` build at `9c27671`, captured with the same browser settings.

| File               | Viewport | State                                              |
| :----------------- | :------: | :------------------------------------------------- |
| `before-1440.webp` |   1440   | Full page before the CTA                           |
| `before-768.webp`  |   768    | Full page before the CTA                           |
| `before-390.webp`  |   390    | Full page before the CTA                           |
| `before-375.webp`  |   375    | Full page before the CTA                           |
| `after-1440.webp`  |   1440   | Full page with the CTA                             |
| `after-768.webp`   |   768    | Full page with the CTA                             |
| `after-390.webp`   |   390    | Full page with the CTA                             |
| `after-375.webp`   |   375    | Full page with the CTA                             |
| `cta-1440.webp`    |   1440   | Card and stack, frames `349:229` / `352:251`       |
| `cta-768.webp`     |   768    | Card and stack, frames `517:14858` / `517:14855`   |
| `cta-390.webp`     |   390    | Card and stack, frames `517:15158` / `517:15155`   |
| `cta-375.webp`     |   375    | Card and stack at the overflow check width         |
| `cta-320.webp`     |   320    | Small-phone guard: two-line button label           |
| `cta-374.webp`     |   374    | Sub-375 boundary; the label still fits on one line |
| `focus-1440.webp`  |   1440   | CTA link with the keyboard focus outline           |

## Acceptance criteria

| Criterion                                               | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| :------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Content, layout, and responsive behaviour match Figma   | Copy is the frame copy in `src/data/beyond-featured-work.ts`. The card is 1200×291 at 1440 against the 1200×290 frame, 688×342 at 768 against `517:14858`, and 350×413 at 390 against `517:15158`; the 1px desktop growth is the natural line box plus the 1px borders. The stack is 1200×331, 688×382, and 350×453 against 1200×330, 688×382, and 350×453. The button is 316×66 at 1440 and 768, and 300×66 at 390 and 375 (capped at 300 below), leaving 8px on each side at 390. Type is 40/48 desktop, 38/46 tablet, 40/48 mobile; the description is 16/21; the eyebrow is `Code/Caps M`. The title holds the frame line breaks: one line at 1440 and 768, two lines at 390 and 375. At 1440 the 40px line measures 632.75px against the frame's 611px because the self-hosted Bricolage is wider; it stays one line and centered, and the card, stack, button, and copy positions are unchanged. At mobile the display line uses `wdth` 96 because the same font renders “More engineering” at 327px in the 316px content at `wdth` 100; 96 narrows it to 314.55px, within the content, and restores the frame's two-line break. |
| CTA sits after S&P 500 Volatility and before Experience | `Projects.astro` renders `<BeyondFeaturedWork />` after `<Sp500Volatility />` and before the closing section. The gap from the last S&P card to the stack is 120/88/72px at 1440/768/390, matching the Figma project-gap rhythm; the gap from the stack to the Experience section is 96/56/40px. The CTA block adds 411/446/485/485px to the page, equal to the stack plus its margins.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Shared CTA component, not S&P project data              | `src/components/BeyondFeaturedWork.astro` owns the CTA; `src/data/beyond-featured-work.ts` owns its typed copy. `sp500-volatility.ts`, `Sp500Volatility.astro`, and the other Featured sections are unchanged.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Link, new tab, safe rel, and visible keyboard focus     | The anchor is `https://github.com/andresbetov?tab=repositories` with `target="_blank"` and `rel="noopener noreferrer"`. Activating it opened a new tab titled “Your Repositories” at that URL; `curl -I` returns 200. Focusing the previous S&P link and pressing Tab lands on `.beyond-action` with `:focus-visible`, a 2px `rgba(63, 214, 192, 0.75)` outline at 2px offset; see `focus-1440.webp`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| No new anchor or navigation item                        | The only new `id` is `beyond-featured-work-title` on the `H3`, used as the article's accessible name. The `.beyond` wrapper has no `id`; there is no `#browse-all-work` or `#collection` link, no new nav item, and the before/after hash-link lists are identical. `#projects` still resolves to `SECTION.projects`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Reuse primitives, no new dependencies                   | The card composes `Card` and overrides its surface through `:global(.card.beyond-card)`, the same pattern as Experience. The eyebrow uses `type-code-caps-m`; layout uses `.shell-container`; colours, type, spacing, radius, shadow, and focus use semantic tokens. `Button` is not reused because this frame is a 66px gold gradient pill with a 48px dark arrow badge, while the shared `Button` is a 48px pill with a leading icon and a 14px arrow; extending it would change a shared primitive and scope. No dependency was added.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| No horizontal overflow or clipped content               | `documentElement.scrollWidth === innerWidth` at 320, 360, 375, 390, 430, 767, 768, 1024, 1199, 1200, 1280, 1440, 1600, 1920, and 2560. The action and stack stay inside the card at 1440/768/390/375. The card's only wider layer is the decorative 1200px particle field, intentionally clipped by `Card`'s `overflow: clip`. At 320 the button label wraps to two lines while the button stays 66px; the 300px cap keeps it on one line at 374/375. See `cta-320.webp` and `cta-374.webp`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `verify` passes and screenshots are included            | The verification block below is the final `npm run verify`; the table lists the captures.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| No new console errors or broken links                   | The built page console is empty at 1440, 768, and 390 after load and a full-page scroll. The CTA link, arrow SVG, and particle SVG all return 200; all images load; every `href="#…"` target resolves.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Scope is the CTA only                                   | The diff adds the CTA component and its data, the two Figma assets, the CTA tokens, the Projects insertion, and corrects the now-stale “Browse all work belongs to #12/#13” sentence in the S&P evidence. S&P, PCE, Elara, Experience, Education, Footer, nav, shared primitives, CI, and package.json are unchanged.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |

## Browser checks

- **Frames:** desktop card `349:229`, stack `352:251`, button `350:236`; tablet `517:14858`, `517:14855`, `517:14954`; mobile `517:15158`, `517:15155`, `517:15254`.
- **Desktop title:** the 40px line measures 632.75px against the frame's 611px. The self-hosted Bricolage is wider than the frame text, but the line stays one line, centered; the card, stack, button, and copy positions are unchanged.
- **Tablet title:** the 38px line measures 601px in the 590px content box, so the title block is allowed to use the card's 686px inner width. It stays centered and the extra 11px sits in the 48px side padding; the frame's 582px line is not reproducible with this font build without dropping below the frame's 38px.
- **Card surface:** `#17254d` → `#0e1834` vertical gradient, `#22305e` 1px border, 28px radius, `0 18px 40px -12px` 35% shadow. The two ambient glows are 420×260 at `759,59` (amber 10%) and 520×300 at `-141,-161` (amber 6%), both blurred 60px and clipped by the card.
- **Stack:** two 100px rounded layers behind the card, inset 24/48px desktop, 28/56px tablet, and 14/28px mobile, extending 18px and 36px below the card. They are anchored to the card bottom so the mobile card's extra height moves them together. The card is `z-index` 2, the near layer 1, and the far layer 0, and the near layer uses an opaque surface and border, so the farther layer cannot read through it. Figma's sibling order and 80%/45% alpha put the far layer over and through the near one; the owner asked for that to be corrected. The visible slivers and insets are unchanged.
- **Button:** 316×66 at 1440/768 and 300×66 at 390/375, left padding 32, right padding 8, block padding 8, 48px navy arrow badge, 22px gap, 17/22 Geist Medium label, `#ffd175` → `#ffa838` gradient, `rgba(255,235,191,0.7)` border, and a `0 8px 16px` 45% amber drop shadow. The label and badge use `--color-beyond-action-ink` (`navy/700`, `#22305e`) instead of the page black, at the owner's request; the contrast on the gold remains AA. The 300px mobile pill uses a 24px left padding and 14px gap so the label fits without overflowing its box, leaving 8px on each side at 390.
- **Spacing:** the CTA's own margins are 24/56px desktop, 48/16px tablet, and 32/0px mobile. Combined with the unchanged S&P bottom padding (96/40/40) and Projects bottom padding (40), the Figma 120/88/72px and 96/56/40px gaps are reproduced without changing the S&P or Projects spacing.
- **Earlier sections:** no layout or structure changed above the CTA. Cropping at the last S&P card bottom (5030/6816/9452/9572) and comparing at a 2% channel threshold changes 0.12%, 0.22%, 0.18%, and 0.22% of pixels; at 5% it changes 0.07%, 0.09%, 0.13%, and 0.14%. The differences are anti-aliasing and WebP encoding at text and diagram edges, with no structural or offset difference.
- **Console:** empty at 1440, 768, and 390 after reload and full scroll.
- **Responsive edge:** at 375 and 374 the 300px pill keeps the button label on one line and ends before the badge. At 320 the label wraps to two lines while the button height stays 66px, which prevents the 17px label from colliding with the badge.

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

17:58:17 [types] Generated 45ms
17:58:17 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

17:58:20 [types] Generated 49ms
17:58:20 [build] output: "static"
17:58:20 [build] mode: "static"
17:58:20 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
17:58:20 [build] Collecting build info...
17:58:20 [build] ✓ Completed in 64ms.
17:58:20 [build] Building static entrypoints...
17:58:21 [vite] ✓ built in 215ms
17:58:21 [vite] ✓ built in 20ms
17:58:21 [build] Rearranging server assets...

 generating static routes
17:58:21   ├─ /index.html (+19ms)
17:58:21 ✓ Completed in 27ms.

17:58:21 [build] ✓ Completed in 318ms.
17:58:21 [build] 1 page(s) built in 387ms
17:58:21 [build] Complete!
```

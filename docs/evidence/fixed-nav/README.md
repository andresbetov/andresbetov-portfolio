# Fixed navigation

The site header now stays pinned to the top of the viewport while scrolling.
It uses `position: sticky` so it remains in the initial layout flow, and gets
an opaque `--color-bg-base` background after 8px of scroll. At the top of the
page it stays transparent, keeping the hero atmosphere visible.

The scroll state is updated through `requestAnimationFrame` and is applied on
load, so refreshing mid-page starts with the solid header.

## Anchor offset

Internal section links now account for the pinned header. The indicator
`scroll-margin-block-start` is `var(--header-offset) + 48px`, so the focused
section indicator lands 48px below the header instead of underneath it.

Measured at 1440px after clicking `#02-experience`:

| Measurement   |   Value |
| :------------ | ------: |
| Header bottom |    97px |
| Indicator top | 145.4px |
| Visible gap   |  48.4px |

The same offset applies to Projects, Education, and Contact. The mobile menu
keeps its fixed full-screen overlay, with the header and CLOSE control above
it. The page height is unchanged because sticky elements remain in flow.

## Screenshots

- `before-1440.png` — header scrolled away, top of Experience visible.
- `after-1440.png` — header pinned with the solid background.
- `before-390.png` / `after-390.png` — same check on mobile.
- `menu-390.png` — mobile menu with the pinned header and CLOSE control.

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

17:31:54 [types] Generated 39ms
17:31:54 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

17:31:56 [types] Generated 48ms
17:31:56 [build] output: "static"
17:31:56 [build] mode: "static"
17:31:56 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
17:31:56 [build] Collecting build info...
17:31:56 [build] ✓ Completed in 48ms.
17:31:56 [build] Building static entrypoints...
17:31:57 [vite] ✓ built in 224ms
17:31:57 [vite] ✓ built in 20ms
17:31:57 [build] Rearranging server assets...

 generating static routes
17:31:57   ├─ /index.html (+18ms)
17:31:57   ✓ Completed in 27ms.

17:31:57 [build] 1 page(s) built in 401ms
17:31:57 [build] Complete!
```

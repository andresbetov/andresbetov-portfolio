# Section indicator anchor offset

The indicator anchors now stop 48px below the viewport top instead of landing
flush against the page edge.

`.section-opener-eyebrow` gets `scroll-margin-block-start: var(--space-48)`.
At the desktop check viewport, the nav links resolve to:

| Link             | Indicator top after navigation |
| :--------------- | -----------------------------: |
| `#01-projects`   |                           48px |
| `#02-experience` |                         48.4px |
| `#03-education`  |                           48px |
| `#04-contact`    |   380.6px (document end limit) |

The focused element remains the indicator paragraph; the heading stays below
it. No markup or other spacing changed.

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

08:04:05 [types] Generated 40ms
08:04:05 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

08:04:08 [types] Generated 49ms
08:04:08 [build] output: "static"
08:04:08 [build] mode: "static"
08:04:08 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
08:04:08 [build] Collecting build info...
08:04:08 [build] ✓ Completed in 67ms.
08:04:08 [build] Building static entrypoints...
08:04:09 [vite] ✓ built in 237ms
08:04:09 [vite] ✓ built in 22ms
08:04:09 [build] Rearranging server assets...

 generating static routes
08:04:09   ├─ /index.html (+20ms)
08:04:09 ✓ Completed in 28ms.

08:04:09 [build] ✓ Completed in 357ms.
08:04:09 [build] 1 page(s) built in 430ms
08:04:09 [build] Complete!
```

# Section indicator anchor offset

The indicator anchors now stop 32px below the viewport top instead of landing
flush against the page edge.

`.section-opener-eyebrow` gets `scroll-margin-block-start: var(--space-32)`.
At the desktop check viewport, the nav links resolve to:

| Link             | Indicator top after navigation |
| :--------------- | -----------------------------: |
| `#01-projects`   |                           32px |
| `#02-experience` |                         32.4px |
| `#03-education`  |                           32px |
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

07:59:28 [types] Generated 43ms
07:59:28 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

07:59:31 [types] Generated 50ms
07:59:31 [build] output: "static"
07:59:31 [build] mode: "static"
07:59:31 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
07:59:31 [build] Collecting build info...
07:59:31 [build] ✓ Completed in 67ms.
07:59:31 [build] Building static entrypoints...
07:59:32 [vite] ✓ built in 223ms
07:59:32 [vite] ✓ built in 22ms
07:59:32 [build] Rearranging server assets...

 generating static routes
07:59:32   ├─ /index.html (+19ms)
07:59:32 ✓ Completed in 27ms.

07:59:32 [build] 1 page(s) built in 420ms.
07:59:32 [build] Complete!
```

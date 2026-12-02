# Hero contact button email

The hero Contact button now opens `contact@andresbetov.com`. It already used a
`mailto:` link, but the site-level address was
`info.andresbetov@gmail.com`. Updating `site.email` changes the hero button and
the menu variant that shares the same component.

Browser check:

| Link                | Before                              | After                            |
| :------------------ | :---------------------------------- | :------------------------------- |
| Hero Contact        | `mailto:info.andresbetov@gmail.com` | `mailto:contact@andresbetov.com` |
| Mobile menu Contact | `mailto:info.andresbetov@gmail.com` | `mailto:contact@andresbetov.com` |
| Footer email        | `mailto:contact@andresbetov.com`    | `mailto:contact@andresbetov.com` |

All three `mailto:` links on the page now point at the same address. The
button label and styling are unchanged.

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

17:40:51 [types] Generated 41ms
17:40:51 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

17:40:54 [types] Generated 46ms
17:40:54 [build] output: "static"
17:40:54 [build] mode: "static"
17:40:54 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
17:40:54 [build] Collecting build info...
17:40:54 [build] ✓ Completed in 62ms.
17:40:54 [build] Building static entrypoints...
17:40:54 [vite] ✓ built in 217ms
17:40:54 [vite] ✓ built in 22ms
17:40:54 [build] Rearranging server assets...

 generating static routes
17:40:54   ├─ /index.html (+20ms)
17:40:54   ✓ Completed in 29ms.

17:40:54 [build] 1 page(s) built in 394ms
17:40:54 [build] Complete!
```

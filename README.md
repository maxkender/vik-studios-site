# Vik Studios — website

Marketing site for [Vik Studios](https://vikstudios.com), the AI-native mobile app studio behind Sophia, Micabo and UnSwipe.

Static site built with [Astro](https://astro.build). English at `/` (the base language), French at `/fr/`. The only library is [matter-js](https://brm.io/matter-js/), for the physics in the hero.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/ locally
npm run check      # type-check
```

Requires Node 20+.

## Where things live

| What | Where |
| --- | --- |
| Contact email, social links, founders | `src/config.ts` |
| All copy (English / French) | `src/content/en.ts`, `src/content/fr.ts` |
| Headline numbers (downloads, ARR, countries) | `numbers.rows` and `hero.pills` in the content files |
| App list, glow colour per app | `src/data/apps.ts` |
| App icons and App Store links | `src/data/app-store.json` — generated |
| Page sections | `src/components/*.astro` |
| Styles (tokens at the top) | `src/styles/global.css` |
| Menu, count-up, icon tilt, reveals | `src/scripts/main.ts` |
| Hero physics (falling icons and tiles) | `src/scripts/pit.ts` |
| Logo, favicons, share image | `public/brand/`, `public/` |

## Common edits

**Refresh app icons and links from the App Store**

```bash
npm run sync:apps
```

This rewrites `src/data/app-store.json` and `public/apps/`. Commit the result.

**Add an app**

1. Add its App Store id to `APPS` in `scripts/sync-app-store.mjs` and run `npm run sync:apps`.
2. Add an entry (name + colour) to `src/data/apps.ts`.
3. Add its one-line description under `apps.items` in both `src/content/en.ts` and `src/content/fr.ts`.

**Add founder photos or LinkedIn links** — put the images in `public/team/` and fill `photo` / `linkedin` in `src/config.ts`. Without a photo the card shows the founder's initial.

**Add social links** — fill `site.socials` in `src/config.ts`; empty ones stay hidden.

## Brand

- Navy `#00113D` · violet `#8B45FF` · cyan `#21AFFF` · blue `#004DFF` · amber `#FFBB45` · coral `#FF5050`
- Type: Plus Jakarta Sans.
- `public/brand/logo.svg` and `logo-white.svg` are vector traces of the supplied JPG logo. If you have the original vector file, replace them and update the path in `src/data/logo.ts`.

## Deploy

Any static host works. On Vercel, Netlify or Cloudflare Pages: import the repository, keep the detected Astro preset (build `npm run build`, output `dist`). Set the production domain in `astro.config.mjs` (`site`) and `src/config.ts` (`site.url`) if it is not `vikstudios.com`.

## Accessibility notes

- With `prefers-reduced-motion`, the hero objects sit in a static row and nothing animates.
- Works without JavaScript: the content is server-rendered.
- On touch screens the hero objects react to taps only, so swiping over them still scrolls the page.

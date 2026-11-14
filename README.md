# Vik Studios — website

Marketing site for [Vik Studios](https://vikstudios.com), the AI-native mobile app studio behind Sophia, Micabo and UnSwipe.

Static site built with [Astro](https://astro.build), animated with [GSAP](https://gsap.com) and [Lenis](https://lenis.darkroom.engineering), plus a small hand-written WebGL shader for the hero. English at `/`, French at `/fr/`.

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
| App list, colours per app | `src/data/apps.ts` |
| Live App Store facts (ratings, links, screenshots) | `src/data/app-store.json` — generated |
| Page sections | `src/components/*.astro` |
| Styles (tokens at the top) | `src/styles/global.css` |
| Animations | `src/scripts/main.ts` |
| Hero shader | `src/scripts/tiles.ts` |
| Logo, favicons, share image | `public/brand/`, `public/` |

## Common edits

**Refresh ratings, screenshots and icons from the App Store**

```bash
npm run sync:apps
```

This rewrites `src/data/app-store.json` and `public/apps/`. Commit the result.

**Add an app**

1. Add its App Store id to `APPS` in `scripts/sync-app-store.mjs` and run `npm run sync:apps`.
2. Add an entry (name + colours) to `src/data/apps.ts`.
3. Add its copy under `apps.items` in both `src/content/en.ts` and `src/content/fr.ts`.

**Add founder photos or LinkedIn links** — put the images in `public/team/` and fill `photo` / `linkedin` in `src/config.ts`. Without a photo the card shows the generated tile artwork.

**Add social links** — fill `site.socials` in `src/config.ts`; empty ones stay hidden.

## Brand

- Navy `#00113D` · violet `#8B45FF` · cyan `#21AFFF` · blue `#004DFF` · amber `#FFBB45` · coral `#FF5050`
- Type: Plus Jakarta Sans (bold + light pairing, like the logo) and Geist Mono for labels.
- `public/brand/logo.svg` and `logo-white.svg` are vector traces of the supplied JPG logo. If you have the original vector file, replace them and update the path in `src/data/logo.ts`.

## Deploy

Any static host works. On Vercel, Netlify or Cloudflare Pages: import the repository, keep the detected Astro preset (build `npm run build`, output `dist`). Set the production domain in `astro.config.mjs` (`site`) and `src/config.ts` (`site.url`) if it is not `vikstudios.com`.

## Accessibility and performance notes

- Honours `prefers-reduced-motion`: no smooth scroll, no loader, static hero.
- Works without JavaScript (content is server-rendered; animations are progressive).
- The shader pauses when the hero is off screen or the tab is hidden.

# Vik Studios — website

Website for [Vik Studios](https://vikstudios.com), the app studio behind Sophia, Micabo and UnSwipe.

Static site built with [Astro](https://astro.build). Animation uses [GSAP](https://gsap.com) and [Lenis](https://lenis.darkroom.engineering) (smooth scroll). English is the base language at `/`; French mirrors every page under `/fr/`.

| Page | English | French |
| --- | --- | --- |
| Home | `/` | `/fr/` |
| Apps | `/apps/` | `/fr/apps/` |
| Who we are | `/about/` | `/fr/about/` |
| Work with us | `/work-with-us/` | `/fr/work-with-us/` |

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
| Contact email, social links, founders, photo slots | `src/config.ts` |
| All copy, including the headline numbers | `src/content/en.ts`, `src/content/fr.ts` |
| App list, Google Play links, colours | `src/data/apps.ts` |
| App icons and App Store links | `src/data/app-store.json` — generated |
| One file per page | `src/components/views/*.astro` |
| Shared pieces (nav, footer, hero orbit, …) | `src/components/*.astro` |
| Styles (tokens at the top) | `src/styles/global.css` |
| All animation (intro, hero, rolling numbers, marquee, app deck) | `src/scripts/main.ts` |
| Logo, favicons, share image | `public/brand/`, `public/` |

## Common edits

**Add the photos** — put the files in `public/photos/`, then in `src/config.ts`:

- founders' portraits (about 4:5): `photo: '/photos/adrien.jpg'` on each founder;
- the wide studio picture on "Who we are" (about 16:9): `photos.studio: '/photos/studio.jpg'`.

Until a path is set, the page shows a branded panel in its place.

**Change a number or a line of copy** — edit `src/content/en.ts`, then mirror it in `src/content/fr.ts`.

**Refresh app icons and App Store links**

```bash
npm run sync:apps
```

**Add an app**

1. Add its App Store id to `APPS` in `scripts/sync-app-store.mjs` and run `npm run sync:apps`.
2. Add an entry to `src/data/apps.ts` (name, colour, Google Play link if there is one, position around the logo).
3. Add its copy under `apps.items` in both content files.

**Add a Google Play link** — set `play` on the app in `src/data/apps.ts`; an empty value hides the button.

**Add social or LinkedIn links** — fill `site.socials` and the founders' `linkedin` in `src/config.ts`; empty ones stay hidden.

## Brand

- Navy `#00113D` · violet `#8B45FF` · cyan `#21AFFF` · blue `#004DFF` · amber `#FFBB45` · coral `#FF5050`
- Type: Plus Jakarta Sans, with Geist Mono for small labels.
- `public/brand/logo.svg` and `logo-white.svg` are vector traces of the supplied JPG logo. If you have the original vector file, replace them and update the path in `src/data/logo.ts`.

## Deploy

Any static host works. On Vercel, Netlify or Cloudflare Pages: import the repository, keep the detected Astro preset (build `npm run build`, output `dist`). Set the production domain in `astro.config.mjs` (`site`) and `src/config.ts` (`site.url`) if it is not `vikstudios.com`.

## Accessibility notes

- With `prefers-reduced-motion`, the intro, smooth scroll and scroll animations are all switched off.
- Works without JavaScript: every page is server-rendered.

# Vik Studios — website

Website for [Vik Studios](https://vikstudios.com), the app studio behind Sophia, Atala, Artura, Bovary, Micabo, Spinoza and UnSwipe.

Static site built with [Astro](https://astro.build). English is the base language at `/`; French mirrors every page under `/fr/`.

| Page | English | French |
| --- | --- | --- |
| Home | `/` | `/fr/` |
| Apps | `/apps/` | `/fr/apps/` |
| Who we are | `/about/` | `/fr/about/` |
| Work with us | `/work-with-us/` | `/fr/work-with-us/` |

## The idea

The home page is one phone. It stays still while you scroll: its screen, the words and the colour of the page change from app to app, one verb each. Each `.panel` clips its own fixed stage (`clip-path` in `src/styles/global.css`, section 4), so there is no scroll script. The site itself is white and navy; colour only comes from the apps.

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
| Contact email, social links, photo | `src/config.ts` |
| All copy, including the verbs and the headline numbers | `src/content/en.ts`, `src/content/fr.ts` |
| App list, Google Play links, each app's colours | `src/data/apps.ts` |
| What the phone shows for each app (640 x 1216, top of a real screen) | `public/screens/<slug>-<locale>.webp` |
| App Store captures of the Apps page (480 x 1040) | `public/shots/<slug>-<locale>-<1 to 4>.webp` |
| App icons and App Store links | `src/data/app-store.json` — generated |
| One file per page | `src/components/views/*.astro` |
| Shared pieces (nav, footer, phone, …) | `src/components/*.astro` |
| Styles (tokens at the top) | `src/styles/global.css` |
| Mobile menu, keyboard on the home page | `src/scripts/main.ts` |
| Logo, favicons, share image | `public/brand/`, `public/` |

## Common edits

**Change a number or a line of copy** — edit `src/content/en.ts`, then mirror it in `src/content/fr.ts`.

**Refresh app icons and App Store links**

```bash
npm run sync:apps
```

**Add an app**

1. Add its App Store id to `APPS` in `scripts/sync-app-store.mjs` and run `npm run sync:apps`.
2. Add an entry to `src/data/apps.ts` (name, colours, Google Play link if there is one).
3. Add its screen and captures to `public/screens/` and `public/shots/`, in both languages.
4. Add its copy under `apps.items` in both content files.

**Add a Google Play link** — set `play` on the app in `src/data/apps.ts`; an empty value hides the button.

**Add social links** — fill `site.socials` in `src/config.ts`; empty ones stay hidden.

## Brand

- Navy `#00113D` · violet `#8B45FF` · cyan `#21AFFF` · blue `#004DFF` · amber `#FFBB45` · coral `#FF5050`
- Type: Geist.
- `public/brand/logo.svg` and `logo-white.svg` are vector traces of the supplied JPG logo. If you have the original vector file, replace them and update the path in `src/data/logo.ts`.

## Deploy

Any static host works. On Vercel, Netlify or Cloudflare Pages: import the repository, keep the detected Astro preset (build `npm run build`, output `dist`). Set the production domain in `astro.config.mjs` (`site`) and `src/config.ts` (`site.url`) if it is not `vikstudios.com`.

## Accessibility notes

- With `prefers-reduced-motion`, smooth scrolling and the icons' entrance are switched off.
- Works without JavaScript: every page is server-rendered.

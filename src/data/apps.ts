import store from './app-store.json';
import type { Locale } from '../config';

/**
 * The studio's apps.
 * - Icons and App Store links come from src/data/app-store.json (refresh with `npm run sync:apps`).
 * - `play` is the Google Play listing; leave it empty to hide the button.
 * - `color` is the glow used behind the icon.
 * - `orbit` is the icon's position around the logo in the home hero (degrees, clockwise from the right).
 * - `link`: a short link (taap.it) used for the download button instead of the App Store URL.
 * - An app with neither a store entry nor a `link` is shown as « coming soon ».
 */
export const apps = [
  {
    slug: 'sophia',
    name: 'Sophia',
    color: '#FF8FB1',
    orbit: 196,
    play: 'https://play.google.com/store/apps/details?id=app.rork.sophia',
  },
  {
    slug: 'micabo',
    name: 'Micabo',
    color: '#2D8CFF',
    orbit: -58,
    play: 'https://play.google.com/store/apps/details?id=com.micabo.app',
  },
  {
    slug: 'unswipe',
    name: 'UnSwipe',
    color: '#A9D4FF',
    orbit: 54,
    play: '',
  },
  {
    slug: 'artura',
    name: 'Artura',
    color: '#E8B04A',
    orbit: 126,
    play: '',
    link: 'https://taap.it/artura',
  },
  {
    slug: 'bovary',
    name: 'Bovary',
    color: '#9B6BD6',
    orbit: 252,
    play: '',
    /** Not on the App Store lookup yet: its icon lives in public/apps/bovary/, its link is a taap.it short link. */
    link: 'https://taap.it/bovary',
  },
  {
    slug: 'atala',
    name: 'Atala',
    color: '#FF7A45',
    orbit: 0,
    play: '',
    link: 'https://taap.it/atala.run',
  },
] as const;

export type AppSlug = (typeof apps)[number]['slug'];

export const isSoon = (slug: AppSlug) => !storeData(slug, 'en').url;

export function storeData(slug: AppSlug, locale: Locale): { icon: string; name: string; url: string; play: string } {
  const app = apps.find((a) => a.slug === slug)!;
  const entry = (store.apps as Record<string, (typeof store.apps)['sophia'] | undefined>)[slug];
  const play = app.play ? `${app.play}&hl=${locale}` : '';
  const link = 'link' in app ? app.link : '';
  if (!entry) return { icon: `/apps/${slug}/icon-512.webp`, name: app.name, url: link, play };
  return { icon: entry.icon, ...entry[locale], ...(link ? { url: link } : {}), play };
}

import store from './app-store.json';
import type { Locale } from '../config';

/**
 * The studio's apps.
 * - Icons and App Store links come from src/data/app-store.json (refresh with `npm run sync:apps`).
 * - `play` is the Google Play listing; leave it empty to hide the button.
 * - `color` is the glow used behind the icon.
 * - `orbit` is the icon's position around the logo in the home hero (degrees, clockwise from the right).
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
] as const;

export type AppSlug = (typeof apps)[number]['slug'];

export function storeData(slug: AppSlug, locale: Locale) {
  const entry = store.apps[slug];
  const play = apps.find((a) => a.slug === slug)!.play;
  return { icon: entry.icon, ...entry[locale], play: play ? `${play}&hl=${locale}` : '' };
}

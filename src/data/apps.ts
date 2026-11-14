import store from './app-store.json';
import type { Locale } from '../config';

/**
 * Editorial side of each app. Live facts (names, ratings, screenshots, links)
 * come from src/data/app-store.json — refresh them with `npm run sync:apps`.
 */
export const apps = [
  {
    slug: 'sophia',
    name: 'Sophia',
    theme: { bg: '#14274F', bg2: '#22407F', ink: '#FFFFFF', accent: '#FFA8C0', onAccent: '#14274F' },
  },
  {
    slug: 'micabo',
    name: 'Micabo',
    theme: { bg: '#081233', bg2: '#12318A', ink: '#FFFFFF', accent: '#4FA3FF', onAccent: '#04102E' },
  },
  {
    slug: 'unswipe',
    name: 'UnSwipe',
    theme: { bg: '#050609', bg2: '#141A26', ink: '#FFFFFF', accent: '#A9D4FF', onAccent: '#050609' },
  },
] as const;

export type AppSlug = (typeof apps)[number]['slug'];

type StoreEntry = (typeof store.apps)[AppSlug];

export function storeData(slug: AppSlug, locale: Locale) {
  const entry: StoreEntry = store.apps[slug];
  return { ...entry, ...entry[locale] };
}

/** Best rating across storefronts is not the point — we show the home (FR) store, which has the most reviews. */
export function headlineRating(slug: AppSlug) {
  const entry: StoreEntry = store.apps[slug];
  return entry.fr.ratingCount >= entry.en.ratingCount ? entry.fr.rating : entry.en.rating;
}

export const totalApps = apps.length;
export const maxLanguages = Math.max(...apps.map((a) => store.apps[a.slug].languages));

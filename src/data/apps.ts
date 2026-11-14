import store from './app-store.json';
import type { Locale } from '../config';

/**
 * The studio's apps. Icons and App Store links come from src/data/app-store.json
 * (refresh with `npm run sync:apps`); `color` is the glow used behind each icon.
 */
export const apps = [
  { slug: 'sophia', name: 'Sophia', color: '#FF8FB1' },
  { slug: 'micabo', name: 'Micabo', color: '#2D8CFF' },
  { slug: 'unswipe', name: 'UnSwipe', color: '#A9D4FF' },
] as const;

export type AppSlug = (typeof apps)[number]['slug'];

export function storeData(slug: AppSlug, locale: Locale) {
  const entry = store.apps[slug];
  return { icon: entry.icon, ...entry[locale] };
}

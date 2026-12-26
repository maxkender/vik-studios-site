import store from './app-store.json';
import type { Locale } from '../config';

/**
 * The apps the site shows, in the order of the home page. The other apps keep their legal pages only.
 * - Icons and App Store links come from src/data/app-store.json (refresh with `npm run sync:apps`).
 * - `bg`, `fg` and `accent` are the app's own colours: the whole page takes them while the app is on screen.
 * - `play` is the Google Play listing; leave it empty to hide the button.
 * - `link`: a short link (taap.it) used for the download button instead of the App Store URL.
 * - The phone's three screens are public/screens/<slug>-<locale>-<1 to 3>.webp (640 x 1216, the top of a real screen);
 *   the captures of the Apps page are public/shots/<slug>-<locale>-<1 to 4>.webp.
 */
const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export const apps = [
  { slug: 'sophia', name: 'Sophia', bg: '#F7A6C9', fg: '#1C0A13', accent: '#1C0A13', play: play('app.rork.sophia') },
  { slug: 'artura', name: 'Artura', bg: '#EFD08D', fg: '#14284E', accent: '#14284E', play: play('com.vikstudios.artura'), link: 'https://taap.it/artura' },
  { slug: 'bovary', name: 'Bovary', bg: '#0B5FE0', fg: '#FFFFFF', accent: '#FFC02E', play: play('com.vikstudios.bovary'), link: 'https://taap.it/bovary' },
] as const;

export type AppSlug = (typeof apps)[number]['slug'];

export function storeData(slug: AppSlug, locale: Locale): { icon: string; name: string; url: string; play: string } {
  const app = apps.find((a) => a.slug === slug)!;
  const entry = (store.apps as Record<string, (typeof store.apps)['sophia'] | undefined>)[slug];
  const play = app.play ? `${app.play}&hl=${locale}` : '';
  const link = 'link' in app ? app.link : '';
  if (!entry) return { icon: `/apps/${slug}/icon-512.webp`, name: app.name, url: link, play };
  return { icon: entry.icon, ...entry[locale], ...(link ? { url: link } : {}), play };
}

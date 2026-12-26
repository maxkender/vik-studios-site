import store from './app-store.json';
import type { Locale } from '../config';

/**
 * The studio's apps, in the order of the home page.
 * - Icons and App Store links come from src/data/app-store.json (refresh with `npm run sync:apps`).
 * - `bg`, `fg` and `accent` are the app's own colours: the whole page takes them while the app is on screen.
 * - `play` is the Google Play listing; leave it empty to hide the button.
 * - `link`: a short link (taap.it) used for the download button instead of the App Store URL.
 * - The phone's screen is public/screens/<slug>-<locale>.webp (640 x 1216, the top of a real screen);
 *   the captures of the Apps page are public/shots/<slug>-<locale>-<1 to 4>.webp.
 */
const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export const apps = [
  { slug: 'sophia', name: 'Sophia', bg: '#F7A6C9', fg: '#1C0A13', accent: '#1C0A13', play: play('app.rork.sophia') },
  { slug: 'atala', name: 'Atala', bg: '#12382C', fg: '#F4F1EA', accent: '#FF8A4C', play: play('com.atala.app'), link: 'https://taap.it/atala.run' },
  { slug: 'artura', name: 'Artura', bg: '#EFD08D', fg: '#14284E', accent: '#14284E', play: play('com.vikstudios.artura'), link: 'https://taap.it/artura' },
  { slug: 'bovary', name: 'Bovary', bg: '#0B5FE0', fg: '#FFFFFF', accent: '#FFC02E', play: play('com.vikstudios.bovary'), link: 'https://taap.it/bovary' },
  { slug: 'micabo', name: 'Micabo', bg: '#DCE4FF', fg: '#0C1130', accent: '#2F5BFF', play: play('com.micabo.app') },
  { slug: 'spinoza', name: 'Spinoza', bg: '#3E4A9E', fg: '#FFFFFF', accent: '#F0BE5A', play: play('com.vikstudios.spinoza') },
  { slug: 'unswipe', name: 'UnSwipe', bg: '#07080B', fg: '#FFFFFF', accent: '#A9D4FF', play: play('com.vikstudios.noreel') },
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

#!/usr/bin/env node
/**
 * Pulls the live App Store listings (names, ratings, icons, screenshots)
 * for every Vik Studios app and writes them into the site:
 *
 *   src/data/app-store.json     facts used by the pages
 *   public/apps/<slug>/*.webp   optimised icon + screenshots
 *
 * Run with:  npm run sync:apps
 * Add an app: append it to APPS below, then describe it in src/data/apps.ts.
 */
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const APPS = [
  { slug: 'sophia', id: 6760919622 },
  { slug: 'micabo', id: 6806651497 },
  { slug: 'unswipe', id: 6814633088 },
];

/** Site locale -> App Store storefront. */
const STORES = { en: 'us', fr: 'fr' };

const SHOT_WIDTH = 720;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function lookup(id, country) {
  const res = await fetch(`https://itunes.apple.com/lookup?id=${id}&country=${country}`);
  if (!res.ok) throw new Error(`App Store lookup failed for ${id} (${country}): ${res.status}`);
  const { results } = await res.json();
  if (!results?.length) throw new Error(`App ${id} is not listed on the "${country}" store`);
  return results[0];
}

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed (${res.status}): ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

/** mzstatic serves any size: swap the trailing "<w>x<h>bb.<ext>" segment. */
const resized = (url, size) => `${url.slice(0, url.lastIndexOf('/'))}/${size}`;

const data = { syncedAt: new Date().toISOString().slice(0, 10), apps: {} };

for (const { slug, id } of APPS) {
  const dir = path.join(root, 'public', 'apps', slug);
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });

  const entry = { id };
  for (const [locale, country] of Object.entries(STORES)) {
    const app = await lookup(id, country);

    if (!entry.icon) {
      const icon = await download(resized(app.artworkUrl512, '1024x1024bb.png'));
      await sharp(icon).resize(512).webp({ quality: 90 }).toFile(path.join(dir, 'icon-512.webp'));
      await sharp(icon).resize(192).webp({ quality: 90 }).toFile(path.join(dir, 'icon-192.webp'));
      entry.icon = `/apps/${slug}/icon-512.webp`;
      entry.iconSmall = `/apps/${slug}/icon-192.webp`;
      entry.languages = app.languageCodesISO2A?.length ?? 1;
      entry.releaseDate = app.releaseDate?.slice(0, 10);
      entry.version = app.version;
      entry.genre = app.primaryGenreName;
    }

    const screenshots = [];
    for (const [i, url] of app.screenshotUrls.entries()) {
      const file = `${locale}-${String(i + 1).padStart(2, '0')}.webp`;
      const png = await download(resized(url, '1320x2868bb.png'));
      const info = await sharp(png)
        .resize({ width: SHOT_WIDTH })
        .webp({ quality: 80 })
        .toFile(path.join(dir, file));
      screenshots.push({ src: `/apps/${slug}/${file}`, width: info.width, height: info.height });
    }

    entry[locale] = {
      name: app.trackName,
      url: app.trackViewUrl.split('?')[0],
      rating: Math.round(app.averageUserRating * 10) / 10,
      ratingCount: app.userRatingCount,
      screenshots,
    };
    console.log(`✓ ${slug} (${country}) — ${app.trackName} · ${screenshots.length} screenshots`);
  }
  data.apps[slug] = entry;
}

await writeFile(
  path.join(root, 'src', 'data', 'app-store.json'),
  JSON.stringify(data, null, 2) + '\n',
);
console.log('\nWrote src/data/app-store.json');

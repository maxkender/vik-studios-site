/**
 * Everything you are likely to change lives here.
 */
export const site = {
  name: 'Vik Studios',
  legalName: 'Vik Studios SAS',
  url: 'https://vikstudios.com',
  email: 'maximilien@vikstudios.com',
  appStoreDeveloper: {
    en: 'https://apps.apple.com/us/developer/vik-studios-sas/id1896332407',
    fr: 'https://apps.apple.com/fr/developer/vik-studios-sas/id1896332407',
  },
  /** Leave a link empty to hide it. */
  socials: {
    linkedin: '',
    instagram: '',
    tiktok: '',
    x: '',
  },
  /**
   * Photos. Drop the files in /public/photos and set the paths, e.g. '/photos/studio.jpg'.
   * While a path is empty, the page shows a branded panel instead.
   */
  photos: {
    /** Wide picture on the "Who we are" page (landscape, about 16:9). */
    studio: '',
  },
};

export const founders = [
  {
    name: 'Adrien',
    initial: 'A',
    school: 'HEC Paris',
    /** Portrait, about 4:5 — e.g. '/photos/adrien.jpg'. */
    photo: '',
    linkedin: '',
    color: 'violet',
  },
  {
    name: 'Maximilien',
    initial: 'M',
    school: 'HEC Paris',
    photo: '',
    linkedin: '',
    color: 'blue',
  },
] as const;

export type Locale = 'en' | 'fr';
export const locales: Locale[] = ['en', 'fr'];

/** The site's pages. English lives at the root, French under /fr/. */
export const pages = {
  home: '',
  apps: 'apps/',
  about: 'about/',
  work: 'work-with-us/',
} as const;
export type PageKey = keyof typeof pages;

export const href = (locale: Locale, page: PageKey = 'home') => (locale === 'fr' ? '/fr/' : '/') + pages[page];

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
   * Story photos, shown on the home page and on "Who we are".
   * Replace the files in /public/photos (or change the paths) to swap them.
   */
  photos: {
    wide: { src: '/photos/vik-plane.webp', alt: 'Adrien and Maximilien sitting on the plane wreck on the black sand near Vík, Iceland' },
    tall: { src: '/photos/vik-beach.webp', alt: 'Looking out at the sea stacks from the black sand beach at Vík, Iceland' },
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

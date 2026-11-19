/**
 * Everything you are likely to change lives here.
 */
export const site = {
  name: 'Vik Studios',
  legalName: 'Vik Studios SAS',
  url: 'https://vikstudios.com',
  /** Main contact address (also used on the privacy pages). */
  email: 'maximilien@vikstudios.com',
  /** Address shown on the apps' support pages. */
  supportEmail: 'support@vikstudios.com',
  /** Every address shown in the footer and on "Work with us". */
  emails: ['maximilien@vikstudios.com', 'adrien@vikstudios.com'],
  appStoreDeveloper: {
    en: 'https://apps.apple.com/us/developer/vik-studios-sas/id1896332407',
    fr: 'https://apps.apple.com/fr/developer/vik-studios-sas/id1896332407',
  },
  /** Leave a link empty to hide it. */
  socials: {
    linkedin: 'https://www.linkedin.com/company/vik-studios',
    instagram: '',
    tiktok: '',
    x: '',
  },
  /**
   * Photo shown on "Who we are". Replace the file in /public/photos or change the path.
   */
  photos: {
    story: {
      src: '/photos/vik-plane.webp',
      alt: 'Maximilien and Adrien sitting on the plane wreck on the black sand near Vík, Iceland',
    },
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

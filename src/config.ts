/**
 * Everything you are likely to change lives here.
 */
export const site = {
  name: 'Vik Studios',
  legalName: 'Vik Studios SAS',
  url: 'https://vikstudios.com',
  /** TODO: confirm the address you want people to write to. */
  email: 'hello@vikstudios.com',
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
};

export const founders = [
  {
    name: 'Adrien',
    initial: 'A',
    school: 'HEC Paris',
    /** Optional: drop a portrait in /public/team and set e.g. '/team/adrien.jpg'. */
    photo: '',
    linkedin: '',
    /** Colours of the placeholder shown until a photo is set. */
    tiles: ['violet', 'cyan', 'blue'],
  },
  {
    name: 'Maximilien',
    initial: 'M',
    school: 'HEC Paris',
    photo: '',
    linkedin: '',
    tiles: ['blue', 'amber', 'coral'],
  },
] as const;

export type Locale = 'en' | 'fr';
export const locales: Locale[] = ['en', 'fr'];
export const localePath: Record<Locale, string> = { en: '/', fr: '/fr/' };

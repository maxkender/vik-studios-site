const en = {
  meta: {
    title: 'Vik Studios — Two founders. One million downloads.',
    description:
      'Vik Studios is an AI-native mobile app studio: 1M+ downloads, $1M in combined ARR and users in 40 countries, with Sophia, Micabo and UnSwipe.',
  },
  nav: {
    numbers: 'Numbers',
    apps: 'Apps',
    studio: 'Studio',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    switchLabel: 'Passer en français',
    skip: 'Skip to content',
  },
  hero: {
    eyebrow: 'AI-native app studio',
    title: ['Two founders.', 'One million downloads.'],
    sub: 'We build mobile apps with AI at every step — and people keep downloading them. Three apps, 40 countries, $1M in combined ARR.',
    primary: 'Meet the apps',
    secondary: 'Get in touch',
    hintDrag: 'Go on. Throw them around.',
    hintTap: 'Tap them. They jump.',
    pills: [
      { value: '1M+', label: 'downloads' },
      { value: '$1M', label: 'ARR' },
      { value: '40', label: 'countries' },
    ],
  },
  numbers: {
    label: 'By the numbers',
    rows: [
      { prefix: '', value: 1000000, suffix: '+', label: 'downloads', note: 'and counting' },
      { prefix: '$', value: 1000000, suffix: '', label: 'combined ARR', note: 'across three apps' },
      { prefix: '', value: 40, suffix: '', label: 'countries', note: 'where people use our apps' },
    ],
  },
  apps: {
    label: 'The apps',
    title: ['Three apps.', 'All homemade.'],
    store: 'App Store',
    items: {
      sophia: 'General knowledge, daily',
      micabo: 'Study with AI',
      unswipe: 'Social, minus the scroll',
    },
  },
  studio: {
    label: 'The studio',
    title: 'We’d rather ship than pitch.',
    text: 'Vik Studios is Adrien and Maximilien, two HEC Paris students building consumer apps with AI in every part of the process. No office. No fifty-slide roadmap. Just products, released fast and sharpened by the people who use them.',
    role: 'Co-founder',
  },
  contact: {
    label: 'Contact',
    title: 'Got something big?',
    text: 'Press, partnerships or a wild idea. It all lands in the same inbox.',
    copy: 'Copy address',
    copied: 'Copied',
  },
  footer: {
    rights: 'All rights reserved.',
    developer: 'App Store',
    top: 'Back to top',
  },
  notFound: {
    title: 'Nothing here.',
    text: 'This page does not exist, or it moved.',
    back: 'Back to home',
  },
};

export default en;
export type Content = typeof en;

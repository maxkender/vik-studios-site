const en = {
  meta: {
    title: 'Vik Studios — Apps that move you forward',
    description:
      'Vik Studios is a mobile app studio. We design and publish Sophia, Micabo and UnSwipe: apps to learn, to study and to take back your time.',
  },
  nav: {
    studio: 'Studio',
    apps: 'Apps',
    approach: 'Approach',
    team: 'Team',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    switchLabel: 'Passer en français',
    skip: 'Skip to content',
  },
  hero: {
    eyebrow: 'Mobile app studio',
    title: 'Apps that move you forward.',
    sub: 'Vik Studios designs and publishes mobile apps that are useful every day: to learn, to study and to take back your time.',
    primary: 'Discover our apps',
    secondary: 'Contact us',
  },
  studio: {
    label: 'The studio',
    title: 'Apps people keep, because they are genuinely useful.',
    text: [
      'Every product starts from a concrete need. We design it with care, release it, then improve it week after week based on what the people using it tell us.',
      'Artificial intelligence is at the heart of how we work. It lets the two of us move fast without compromising on quality.',
    ],
    stats: [
      { value: '3', label: 'apps on the App Store' },
      { value: '500K+', label: 'learners on Sophia' },
      { value: '4.7', label: 'average rating for Sophia' },
      { value: '29', label: 'languages available' },
    ],
  },
  apps: {
    label: 'Our apps',
    title: 'Three apps, one standard.',
    intro: 'Be useful from the first minute, and stay that way.',
    download: 'Download on the',
    store: 'App Store',
    ratingLabel: 'on the App Store',
    languages: 'languages',
    screenshots: 'screenshots',
    items: {
      sophia: {
        category: 'Education',
        tagline: 'General knowledge, ten minutes a day.',
        description:
          'Short lessons in history, science, philosophy, geopolitics and economics. Each one ends with a quiz, so the essentials stay with you.',
        features: ['Hundreds of lessons', 'A quiz after every course', 'Progress you can see, day after day'],
      },
      micabo: {
        category: 'Education',
        tagline: 'Your courses, turned into summaries and flashcards.',
        description:
          'Import a PDF, a photo of the whiteboard or a video. Micabo writes the summary, creates the cards and plans your revision up to exam day.',
        features: ['Import PDF, photo, Word or YouTube', 'AI-generated summaries and flashcards', 'Spaced repetition and exam mode'],
      },
      unswipe: {
        category: 'Productivity',
        tagline: 'Your social apps, without the endless scroll.',
        description:
          'UnSwipe removes Reels, Shorts and For You feeds from Instagram, TikTok, YouTube and X. Your messages and the accounts you follow stay exactly as they are.',
        features: ['Reels, Shorts and For You hidden', 'Settings for each app', 'A strict mode that helps you stick with it'],
      },
    },
  },
  approach: {
    label: 'Our approach',
    title: 'A simple method, applied consistently.',
    steps: [
      {
        title: 'Start from a real need',
        text: 'Every app answers a problem we have faced ourselves, or watched closely.',
      },
      {
        title: 'Build fast, with care',
        text: 'AI speeds up research, design and development. The attention to detail remains ours.',
      },
      {
        title: 'Listen, then improve',
        text: 'We release early, in more than twenty languages, and keep each app evolving with feedback.',
      },
    ],
  },
  team: {
    label: 'The team',
    title: 'Two co-founders.',
    text: 'Vik Studios was founded by Adrien and Maximilien, students at HEC Paris. They design, build and publish every app in the studio themselves.',
    role: 'Co-founder',
  },
  contact: {
    label: 'Contact',
    title: 'Let’s talk.',
    text: 'Press, partnerships, hiring or a simple question: write to us, we answer every message.',
    copy: 'Copy address',
    copied: 'Address copied',
  },
  footer: {
    tagline: 'Apps that move you forward.',
    rights: 'All rights reserved.',
    developer: 'App Store profile',
    sitemap: 'The studio',
    appsTitle: 'Apps',
    top: 'Back to top',
  },
  notFound: {
    title: 'Page not found.',
    text: 'The page you are looking for does not exist or has moved.',
    back: 'Back to home',
  },
};

export default en;
export type Content = typeof en;

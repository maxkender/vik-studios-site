const en = {
  meta: {
    title: 'Vik Studios — Fast-Forward Innovation',
    description:
      'Vik Studios is an AI-native mobile app studio. We imagine, build and launch apps like Sophia, Micabo and UnSwipe — apps that give people something back.',
  },
  nav: {
    apps: 'Apps',
    studio: 'Studio',
    method: 'Method',
    team: 'Team',
    contact: 'Contact',
    cta: 'Say hi',
    menu: 'Menu',
    close: 'Close',
    switchLabel: 'Passer en français',
    skip: 'Skip to content',
  },
  hero: {
    eyebrow: 'AI-native app studio',
    title: ['Fast-Forward', 'Innovation.'],
    sub: 'We imagine, build and launch mobile apps at the speed of AI. Small team, big ambitions, zero patience.',
    primary: 'Explore our apps',
    secondary: 'Get in touch',
    dock: 'Live on the App Store',
    scroll: 'Scroll',
    place: 'HEC Paris — France',
  },
  marquee: ['AI-native', 'Mobile-first', 'Ship fast', 'Learn faster', 'Design-obsessed', 'Born at HEC Paris'],
  studio: {
    label: 'The studio',
    // *asterisks* mark the words that light up in colour.
    text: 'We are a new kind of app studio. No endless roadmaps, no forty-person squads — just two founders and *AI woven into every step,* from the first idea to the last pixel. We build apps that give people something back: *knowledge, focus, time.*',
    stats: [
      { value: '3', label: 'apps live on the App Store' },
      { value: '500K+', label: 'learners on Sophia' },
      { value: '4.7', label: 'average rating for Sophia' },
      { value: '29', label: 'languages supported' },
    ],
  },
  apps: {
    label: 'Our apps',
    title: ['Apps that give back', 'more than they take.'],
    intro: 'Three products, one conviction: your phone should leave you smarter, sharper and freer than it found you.',
    download: 'Download on the',
    store: 'App Store',
    ratingLabel: 'App Store',
    languages: 'languages',
    screenshots: 'screenshots',
    items: {
      sophia: {
        category: 'Education',
        tagline: 'Get smarter every day.',
        description:
          'General knowledge in 10 minutes a day. Bite-sized lessons in history, science, philosophy, geopolitics and more — each with a quiz, so it actually sticks.',
        features: ['10-minute daily lessons', 'Hundreds of courses, dozens of topics', 'Quizzes, XP and collections'],
        extra: { value: '500K+', label: 'learners' },
      },
      micabo: {
        category: 'Education · AI',
        tagline: 'Study with AI.',
        description:
          'Drop in a handout, a photo of the whiteboard or a YouTube link. Micabo writes the summary, builds the flashcards and plans your revision around your exam date.',
        features: ['Import PDF, photos, Word or YouTube', 'AI summaries and flashcards', 'Spaced repetition and exam mode'],
        extra: { value: 'Mika', label: 'your AI tutor' },
      },
      unswipe: {
        category: 'Productivity',
        tagline: 'Get your hours back.',
        description:
          'Instagram, TikTok, YouTube and X — without the part that keeps you there. UnSwipe removes Reels, Shorts and For You feeds, and keeps your messages, your friends and the people you follow.',
        features: ['Blocks Reels, Shorts and For You', 'Tune every app, feed by feed', 'Strict mode for the weak moments'],
        extra: { value: '4', label: 'platforms tamed' },
      },
    },
  },
  method: {
    label: 'Method',
    title: ['From idea to App Store,', 'on fast-forward.'],
    intro: 'Four moves, on repeat. AI does the heavy lifting; taste and obsession do the rest.',
    steps: [
      {
        title: 'Spot',
        text: 'We start from real frustrations — ours, and those of the people around us. If it does not fix something daily, we do not build it.',
      },
      {
        title: 'Prototype',
        text: 'AI sits in every part of the workflow: research, design, code, copy. A testable build takes days, not quarters.',
      },
      {
        title: 'Ship',
        text: 'We launch early and worldwide — every app goes out in more than twenty languages from day one.',
      },
      {
        title: 'Scale',
        text: 'Then the data decides. We measure, iterate every week and double down on what people love.',
      },
    ],
    terminal: {
      title: 'vik — ship',
      command: 'vik ship micabo',
      lines: [
        'problem validated',
        'prototype generated',
        'design polished',
        'localized · 24 languages',
        'submitted to App Store',
      ],
      done: 'live. next idea →',
    },
  },
  team: {
    label: 'Team',
    title: ['Two founders.', 'One obsession: shipping.'],
    text: 'Vik Studios is led by Adrien and Maximilien, co-founders and students at HEC Paris. Between two classes they design, build and launch apps used around the world.',
    role: 'Co-founder',
  },
  contact: {
    label: 'Contact',
    title: ['Let’s build', 'what’s next.'],
    text: 'Press, partnerships, talent — or simply a great idea. Our inbox is open.',
    copy: 'Copy address',
    copied: 'Copied',
  },
  footer: {
    tagline: 'Fast-Forward Innovation.',
    rights: 'All rights reserved.',
    developer: 'App Store profile',
    sitemap: 'Sitemap',
    appsTitle: 'Apps',
    top: 'Back to top',
    made: 'Designed and built in-house — with a little help from AI.',
  },
  notFound: {
    title: 'This page skipped ahead.',
    text: 'The page you are looking for does not exist — or not yet.',
    back: 'Back to home',
  },
};

export default en;
export type Content = typeof en;

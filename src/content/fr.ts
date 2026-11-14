import type { Content } from './en';

const fr: Content = {
  meta: {
    title: 'Vik Studios — Fast-Forward Innovation',
    description:
      'Vik Studios est un studio d’applications mobiles AI-native. Nous imaginons, concevons et lançons des apps comme Sophia, Micabo et UnSwipe — des apps qui vous rendent quelque chose.',
  },
  nav: {
    apps: 'Apps',
    studio: 'Studio',
    method: 'Méthode',
    team: 'Équipe',
    contact: 'Contact',
    cta: 'Nous écrire',
    menu: 'Menu',
    close: 'Fermer',
    switchLabel: 'Switch to English',
    skip: 'Aller au contenu',
  },
  hero: {
    eyebrow: 'Studio d’apps AI-native',
    title: ['Fast-Forward', 'Innovation.'],
    sub: 'Nous imaginons, concevons et lançons des apps mobiles à la vitesse de l’IA. Petite équipe, grandes ambitions, zéro patience.',
    primary: 'Découvrir nos apps',
    secondary: 'Nous contacter',
    dock: 'Disponibles sur l’App Store',
    scroll: 'Défiler',
    place: 'HEC Paris — France',
  },
  marquee: ['AI-native', 'Mobile-first', 'Lancer vite', 'Apprendre plus vite', 'Obsédés du design', 'Nés à HEC Paris'],
  studio: {
    label: 'Le studio',
    text: 'Nous sommes un studio d’apps d’un nouveau genre. Pas de roadmap interminable, pas d’équipe de quarante personnes — deux fondateurs et *l’IA à chaque étape,* de la première idée au dernier pixel. Nous créons des apps qui vous rendent quelque chose : *du savoir, de la concentration, du temps.*',
    stats: [
      { value: '3', label: 'apps en ligne sur l’App Store' },
      { value: '500K+', label: 'apprenants sur Sophia' },
      { value: '4,7', label: 'note moyenne de Sophia' },
      { value: '29', label: 'langues disponibles' },
    ],
  },
  apps: {
    label: 'Nos apps',
    title: ['Des apps qui donnent', 'plus qu’elles ne prennent.'],
    intro: 'Trois produits, une conviction : votre téléphone doit vous laisser plus cultivé, plus concentré et plus libre qu’il ne vous a trouvé.',
    download: 'Télécharger dans l’',
    store: 'App Store',
    ratingLabel: 'App Store',
    languages: 'langues',
    screenshots: 'captures d’écran',
    items: {
      sophia: {
        category: 'Éducation',
        tagline: 'Plus cultivé chaque jour.',
        description:
          'La culture générale en 10 minutes par jour. Des leçons courtes en histoire, sciences, philosophie, géopolitique et plus encore — chacune suivie d’un quiz, pour vraiment retenir.',
        features: ['Des leçons de 10 minutes par jour', 'Des centaines de cours, des dizaines de sujets', 'Quiz, XP et collections'],
        extra: { value: '500K+', label: 'apprenants' },
      },
      micabo: {
        category: 'Éducation · IA',
        tagline: 'Révise avec l’IA.',
        description:
          'Dépose un polycopié, une photo du tableau ou un lien YouTube. Micabo écrit la fiche, crée les cartes et planifie tes révisions jusqu’à la date de ton examen.',
        features: ['Import PDF, photos, Word ou YouTube', 'Fiches et flashcards générées par l’IA', 'Répétition espacée et mode examen'],
        extra: { value: 'Mika', label: 'ton tuteur IA' },
      },
      unswipe: {
        category: 'Productivité',
        tagline: 'Récupère tes heures.',
        description:
          'Instagram, TikTok, YouTube et X — sans la partie qui te retient. UnSwipe retire les Reels, les Shorts et les fils Pour toi, et garde tes messages, tes amis et les comptes que tu suis.',
        features: ['Bloque Reels, Shorts et Pour toi', 'Réglable app par app, fil par fil', 'Mode strict pour les jours sans volonté'],
        extra: { value: '4', label: 'plateformes domptées' },
      },
    },
  },
  method: {
    label: 'Méthode',
    title: ['De l’idée à l’App Store,', 'en avance rapide.'],
    intro: 'Quatre mouvements, en boucle. L’IA fait le gros du travail ; le goût et l’obsession font le reste.',
    steps: [
      {
        title: 'Repérer',
        text: 'Nous partons de vraies frustrations — les nôtres, et celles de notre entourage. Si ça ne règle rien au quotidien, nous ne le construisons pas.',
      },
      {
        title: 'Prototyper',
        text: 'L’IA est présente à chaque étape : recherche, design, code, textes. Une version testable prend des jours, pas des trimestres.',
      },
      {
        title: 'Lancer',
        text: 'Nous sortons tôt, et partout — chaque app est disponible dans plus de vingt langues dès le premier jour.',
      },
      {
        title: 'Scaler',
        text: 'Ensuite, les données décident. Nous mesurons, itérons chaque semaine et misons sur ce que les gens adorent.',
      },
    ],
    terminal: {
      title: 'vik — ship',
      command: 'vik ship micabo',
      lines: [
        'problème validé',
        'prototype généré',
        'design peaufiné',
        'localisé · 24 langues',
        'soumis à l’App Store',
      ],
      done: 'en ligne. idée suivante →',
    },
  },
  team: {
    label: 'Équipe',
    title: ['Deux fondateurs.', 'Une obsession : livrer.'],
    text: 'Vik Studios est mené par Adrien et Maximilien, co-fondateurs et étudiants à HEC Paris. Entre deux cours, ils conçoivent, développent et lancent des apps utilisées dans le monde entier.',
    role: 'Co-fondateur',
  },
  contact: {
    label: 'Contact',
    title: ['Construisons', 'la suite.'],
    text: 'Presse, partenariats, talents — ou simplement une très bonne idée. Notre boîte mail est ouverte.',
    copy: 'Copier l’adresse',
    copied: 'Copié',
  },
  footer: {
    tagline: 'Fast-Forward Innovation.',
    rights: 'Tous droits réservés.',
    developer: 'Profil App Store',
    sitemap: 'Plan du site',
    appsTitle: 'Apps',
    top: 'Retour en haut',
    made: 'Conçu et développé en interne — avec un petit coup de main de l’IA.',
  },
  notFound: {
    title: 'Cette page a pris de l’avance.',
    text: 'La page que vous cherchez n’existe pas — ou pas encore.',
    back: 'Retour à l’accueil',
  },
};

export default fr;

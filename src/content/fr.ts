import type { Content } from './en';

const fr: Content = {
  meta: {
    home: {
      title: 'Vik Studios — Nous créons les apps que vous aimez',
      description:
        'Vik Studios est un petit studio d’apps parisien. Nous concevons, développons et faisons grandir des apps mobiles disponibles en 26 langues, utilisées dans plus de 40 pays.',
    },
    apps: {
      title: 'Nos apps — Vik Studios',
      description: 'Sophia, Micabo, UnSwipe, Artura, Bovary et Atala : les apps mobiles conçues, développées et portées par Vik Studios.',
    },
    about: {
      title: 'Qui sommes-nous — Vik Studios',
      description: 'Un petit studio d’apps parisien, autofinancé et rentable, fondé par deux étudiants d’HEC Paris.',
    },
    work: {
      title: 'Travailler avec nous — Vik Studios',
      description: 'Partenariats, presse et talents : comment joindre Vik Studios.',
    },
  },
  nav: {
    apps: 'Apps',
    about: 'Qui sommes-nous',
    work: 'Travailler avec nous',
    menu: 'Menu',
    close: 'Fermer',
    switchLabel: 'Switch to English',
    skip: 'Aller au contenu',
  },
  home: {
    title: ['Nous créons les apps', 'que vous aimez'],
    intro:
      'Vik Studios est un petit studio d’apps parisien. Nous concevons, développons et faisons grandir des apps mobiles disponibles en 26 langues, utilisées dans plus de 40 pays. Autofinancé, rentable, et ce n’est que le début.',
    primary: 'Voir nos apps',
    secondary: 'Travailler avec nous',
    stats: [
      { value: '40+', label: 'pays' },
      { value: '26', label: 'langues' },
      { value: '4,7★', label: 'pour Sophia' },
      { value: '0 €', label: 'levés' },
    ],
    figures: {
      label: 'En chiffres',
      value: '1 000 000',
      unit: 'téléchargements',
      note: 'en 6 mois',
      statement: 'L’un des studios d’apps à la croissance la plus rapide, entièrement autofinancé.',
    },
    marquee: ['Sophia', 'Micabo', 'UnSwipe', 'Plus de 40 pays', '26 langues'],
    apps: {
      label: 'Nos apps',
      title: 'Nos apps',
      cta: 'Voir toutes les apps',
    },
    cta: {
      title: 'Nous contacter',
      text: 'Partenariats, presse et recrutement.',
      button: 'Travailler avec nous',
    },
  },
  apps: {
    label: 'Nos apps',
    title: 'Nos apps',
    intro:
      'Six apps, chacune conçue, développée et gérée par nous.',
    download: 'Télécharger dans l’',
    store: 'App Store',
    getPlay: 'Disponible sur',
    play: 'Google Play',
    soon: 'Bientôt sur l’App Store',
    soonTag: 'Bientôt',
    soonLead: 'Bientôt sur l’',
    items: {
      sophia: {
        category: 'Éducation',
        line: 'La culture générale, au quotidien',
        tagline: 'La culture générale, dix minutes par jour.',
        description:
          'Des leçons courtes en histoire, sciences, philosophie, géopolitique ou économie. Chacune se termine par un quiz, pour retenir l’essentiel.',
        features: ['Des centaines de leçons', 'Un quiz après chaque cours', 'Notée 4,7★ sur l’App Store'],
        demo: ["Pourquoi Rome est-elle tombée ?", "C’est quoi l’indice de Gini ?", "Kant en cinq minutes", "Qui a tracé les frontières de l’Afrique ?"],
      },
      micabo: {
        category: 'Éducation · IA',
        line: 'Réviser avec l’IA',
        tagline: 'Vos cours, transformés en fiches et en cartes de révision.',
        description:
          'Importez un PDF, une photo du tableau ou une vidéo. Micabo rédige la fiche, crée les cartes et planifie vos révisions jusqu’au jour de l’examen.',
        features: ['Import PDF, photo, Word ou YouTube', 'Fiches et cartes générées par l’IA', 'Répétition espacée et mode examen'],
        demo: ["biologie.pdf → 12 cartes", "tableau.jpg → fiche de révision", "cours.mp4 → plan d’examen"],
      },
      unswipe: {
        category: 'Productivité',
        line: 'Les réseaux, sans le scroll',
        tagline: 'Vos réseaux sociaux, sans le défilement infini.',
        description:
          'UnSwipe retire les Reels, les Shorts et les fils « Pour toi » d’Instagram, TikTok, YouTube et X. Vos messages et vos abonnements, eux, ne changent pas.',
        features: ['Reels, Shorts et « Pour toi » masqués', 'Des réglages application par application', 'Un mode strict pour tenir dans la durée'],
        demo: ["Reels Instagram · masqués", "« Pour toi » TikTok · masqué", "Shorts YouTube · masqués", "Messages · intacts"],
      },
      artura: {
        category: "Éducation · Art",
        line: "Un chef-d’œuvre par jour",
        tagline: "Un chef-d’œuvre par jour, et l’histoire qui se cache derrière.",
        description:
          "Faites défiler les grands tableaux, puis laissez la caméra zoomer sur ce qui les rend grandioses : la touche, la lumière, les symboles cachés. Un petit quiz aide à tout retenir.",
        features: ["Un nouveau chef-d’œuvre chaque jour", "Des zooms guidés dans chaque détail", "Notée 4,8★ sur l’App Store"],
        demo: ["La Nuit étoilée · Van Gogh, 1889", "La Jeune Fille à la perle · Vermeer, v. 1665", "La Grande Vague · Hokusai, v. 1831", "Les Ménines · Velázquez, 1656"],
      },
      bovary: {
        category: "Éducation · Vocabulaire",
        line: "Vocabulaire en 1 min par jour",
        tagline: "Enrichir son vocabulaire, un mot à la fois, en une minute par jour.",
        description:
          "Chaque jour, des mots adaptés à votre niveau, avec leur sens, leur prononciation, un exemple et leur origine. Dix thèmes, des émotions aux sciences en passant par la littérature, et de petits jeux pour les retenir.",
        features: ["Des mots adaptés à votre niveau, chaque jour", "Dix thèmes, des émotions à la littérature", "De petits jeux pour retenir les mots"],
        demo: ["Ineffable — qu’on ne peut exprimer par des mots", "Pétrichor — l’odeur de la pluie sur la terre sèche", "Sérendipité — trouver ce qu’on ne cherchait pas", "Alcyon — un calme heureux"],
      },
      atala: {
        category: "Santé · Running",
        line: "Ton coach de running",
        tagline: "Un coach de running dans la poche.",
        description:
          "Donnez à Atala votre objectif, votre niveau et les jours où vous pouvez courir : il construit un plan qui s'adapte à votre vie, puis vous guide à chaque séance, avec l'allure en direct et un coach qui répond à vos questions.",
        features: ["Un plan construit autour de votre objectif et de votre semaine", "L'allure guidée en direct à chaque sortie", "Un coach qui ajuste le plan à la demande"],
        demo: ["Premier 5 km · semaine 3 sur 8", "Fractionné · 6 × 400 m à 5:10/km", "Sortie longue · 10 km en endurance", "Prédiction · 10 km en 54:30"],
      },
    },
  },
  about: {
    label: 'Qui sommes-nous',
    title: 'Maximilien et Adrien',
    intro:
      'Vik Studios est un petit studio d’apps parisien. Nous concevons, développons et faisons grandir des apps mobiles disponibles en 26 langues, utilisées dans plus de 40 pays. Autofinancé, rentable, et ce n’est que le début.',
    photoCaption: 'Vík, Islande',
    story: {
      title: 'Pourquoi « Vik » ?',
      text: [
        'Vik Studios a été fondé par Maximilien et Adrien, deux amis étudiants à HEC Paris.',
        'Le nom vient de Vík, une ville de la côte sud de l’Islande. Nous concevons, développons et publions chaque app nous-mêmes.',
      ],
    },
    principles: {
      label: 'Notre façon de faire',
      title: 'Notre façon de travailler',
      items: [
        {
          title: 'Petit, par choix',
          text: 'Deux fondateurs, aucun intermédiaire. Ceux qui conçoivent une app sont ceux qui répondent à ses utilisateurs.',
        },
        {
          title: 'L’IA à chaque étape',
          text: 'Nous utilisons l’IA pour la recherche, le design, le code et la traduction. Elle donne à une petite équipe la portée d’une grande.',
        },
        {
          title: 'International dès le premier jour',
          text: 'Nos apps sont disponibles en 26 langues et utilisées dans plus de 40 pays.',
        },
        {
          title: 'Autofinancé',
          text: '0 € levés. Le studio est rentable, ce qui nous laisse libres de construire ce que nos utilisateurs demandent.',
        },
      ],
    },
    timeline: {
      label: 'Jusqu’ici',
      title: 'Chronologie',
      items: [
        { date: 'Avril 2026', text: 'Sophia arrive sur l’App Store.' },
        { date: 'Septembre 2026', text: 'Lancement de Micabo.' },
        { date: 'Octobre 2026', text: 'Lancement d’UnSwipe.' },
        { date: 'Aujourd’hui', text: '1 000 000 de téléchargements, dans plus de 40 pays.' },
      ],
    },
    founders: {
      label: 'Les fondateurs',
      title: 'Les fondateurs',
      role: 'Co-fondateur',
    },
  },
  work: {
    label: 'Travailler avec nous',
    title: 'Travailler avec nous',
    intro:
      'Pour les partenariats, la presse et le recrutement, écrivez-nous directement.',
    lanes: [
      {
        title: 'Partenariats',
        text: 'Marques, écoles, créateurs et partenaires de distribution qui veulent toucher nos utilisateurs, ou proposer l’une de nos apps aux leurs.',
      },
      {
        title: 'Presse',
        text: 'Vous écrivez sur les apps grand public, les produits conçus avec l’IA ou les fondateurs étudiants ? Parlons-en.',
      },
      {
        title: 'Nous rejoindre',
        text: 'Nous aimons rencontrer des designers, des développeurs et des profils growth qui livrent. Envoyez-nous ce que vous avez construit.',
      },
    ],
    contact: {
      title: 'Écrivez-nous',
      text: 'Écrivez à l’un de nous deux.',
      copy: 'Copier l’adresse',
      copied: 'Copié',
    },
  },
  footer: {
    tagline: 'Nous créons les apps que vous aimez',
    rights: 'Tous droits réservés.',
    developer: 'App Store',
    privacy: 'Confidentialité',
    top: 'Retour en haut',
  },
  notFound: {
    title: 'Rien ici.',
    text: 'Cette page n’existe pas, ou elle a été déplacée.',
    back: 'Retour à l’accueil',
  },
};

export default fr;

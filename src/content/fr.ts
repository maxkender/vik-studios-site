import type { Content } from './en';

const fr: Content = {
  meta: {
    home: {
      title: "Vik Studios — Des apps d’exception pour progresser et apprendre",
      description:
        "Nous créons des apps d’exception pour progresser et apprendre : Sophia, Atala, Artura, Bovary, Micabo, Spinoza et UnSwipe. Un studio indépendant à Paris.",
    },
    apps: {
      title: 'Nos apps — Vik Studios',
      description: "Sophia, Atala, Artura, Bovary, Micabo, Spinoza et UnSwipe : les apps mobiles conçues, développées et portées par Vik Studios.",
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
    title: "Nous créons des apps d’exception pour progresser et apprendre.",
    intro: "Touchez une app, ou faites défiler.",
    primary: "Voir nos apps",
    /** The widget on the phone's home screen. */
    widget: { value: "1 000 000", unit: "téléchargements en 6 mois" },
    studio: {
      title: "Deux amis, sept apps, 0 € levés.",
      text: "Nous concevons, développons et faisons grandir chaque app nous-mêmes, en 26 langues, pour des utilisateurs dans plus de 40 pays. Le studio est rentable et n’a aucun investisseur.",
      link: "Qui sommes-nous",
    },
  },
  apps: {
    title: 'Nos apps',
    intro: "Sept apps, chacune conçue, développée et gérée par nous.",
    download: 'Télécharger dans l’',
    store: 'App Store',
    getPlay: 'Disponible sur',
    play: 'Google Play',
    shots: 'captures d’écran',
    items: {
      sophia: {
        /** One word for what the app helps you do: the big word on the home page. */
        verb: "Savoir",
        category: 'Éducation',
        tagline: 'La culture générale, dix minutes par jour.',
        description:
          'Des leçons courtes en histoire, sciences, philosophie, géopolitique ou économie. Chacune se termine par un quiz, pour retenir l’essentiel.',
        rating: "Notée 4,7★ sur l’App Store",
      },
      micabo: {
        verb: "Réviser",
        category: 'Éducation · IA',
        tagline: 'Vos cours, transformés en fiches et en cartes de révision.',
        description:
          'Importez un PDF, une photo du tableau ou une vidéo. Micabo rédige la fiche, crée les cartes et planifie vos révisions jusqu’au jour de l’examen.',
        rating: "",
      },
      unswipe: {
        verb: "Décrocher",
        category: 'Productivité',
        tagline: 'Vos réseaux sociaux, sans le défilement infini.',
        description:
          'UnSwipe retire les Reels, les Shorts et les fils « Pour toi » d’Instagram, TikTok, YouTube et X. Vos messages et vos abonnements, eux, ne changent pas.',
        rating: "",
      },
      artura: {
        verb: "Regarder",
        category: "Éducation · Art",
        tagline: "Un chef-d’œuvre par jour, et l’histoire qui se cache derrière.",
        description:
          "Faites défiler les grands tableaux, puis laissez la caméra zoomer sur ce qui les rend grandioses : la touche, la lumière, les symboles cachés. Un petit quiz aide à tout retenir.",
        rating: "Notée 4,8★ sur l’App Store",
      },
      bovary: {
        verb: "Parler",
        category: "Éducation · Vocabulaire",
        tagline: "Enrichir son vocabulaire, un mot à la fois, en une minute par jour.",
        description:
          "Chaque jour, des mots adaptés à votre niveau, avec leur sens, leur prononciation, un exemple et leur origine. Dix thèmes, des émotions aux sciences en passant par la littérature, et de petits jeux pour les retenir.",
        rating: "",
      },
      atala: {
        verb: "Courir",
        category: "Santé · Running",
        tagline: "Un coach de running dans la poche.",
        description:
          "Donnez à Atala votre objectif, votre niveau et les jours où vous pouvez courir : il construit un plan qui s'adapte à votre vie, puis vous guide à chaque séance, avec l'allure en direct et un coach qui répond à vos questions.",
        rating: "",
      },
      spinoza: {
        verb: "Penser",
        category: "Éducation · Philosophie",
        tagline: "La philosophie, trois minutes à la fois.",
        description:
          "Des leçons courtes et illustrées sur les grands penseurs et les questions qui comptent : le bonheur, la liberté, la justice, la vérité. Des dilemmes, une pensée du jour et de petits jeux aident à retenir les idées.",
        rating: "",
      },
    },
  },
  about: {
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
      title: 'Chronologie',
      items: [
        { date: "Avril 2026", text: "Sophia arrive sur l’App Store." },
        { date: "Mai 2026", text: "Lancement d’Artura." },
        { date: "Septembre 2026", text: "Lancement de Micabo." },
        { date: "Octobre 2026", text: "Lancement d’UnSwipe." },
        { date: "Décembre 2026", text: "Lancement de Bovary, Atala et Spinoza. 1 000 000 de téléchargements, dans plus de 40 pays." },
      ],
    },
  },
  work: {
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
    },
  },
  footer: {
    tagline: "Nous créons des apps d’exception pour progresser et apprendre.",
    rights: 'Tous droits réservés.',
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

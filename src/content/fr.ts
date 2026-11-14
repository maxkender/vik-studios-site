import type { Content } from './en';

const fr: Content = {
  meta: {
    title: 'Vik Studios — Des apps qui vous font avancer',
    description:
      'Vik Studios est un studio d’applications mobiles. Nous concevons et éditons Sophia, Micabo et UnSwipe : des apps pour apprendre, réviser et reprendre la main sur son temps.',
  },
  nav: {
    studio: 'Studio',
    apps: 'Applications',
    approach: 'Approche',
    team: 'Équipe',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Fermer',
    switchLabel: 'Switch to English',
    skip: 'Aller au contenu',
  },
  hero: {
    eyebrow: 'Studio d’applications mobiles',
    title: 'Des apps qui vous font avancer.',
    sub: 'Vik Studios conçoit et édite des applications mobiles utiles au quotidien : pour apprendre, réviser et reprendre la main sur son temps.',
    primary: 'Découvrir nos applications',
    secondary: 'Nous contacter',
  },
  studio: {
    label: 'Le studio',
    title: 'Des applications que l’on garde, parce qu’elles servent à quelque chose.',
    text: [
      'Chaque produit part d’un besoin concret. Nous le concevons avec soin, nous le publions, puis nous l’améliorons semaine après semaine à partir des retours de celles et ceux qui l’utilisent.',
      'L’intelligence artificielle est au cœur de notre façon de travailler. Elle nous permet d’avancer vite, à deux, sans rien céder sur la qualité.',
    ],
    stats: [
      { value: '3', label: 'applications sur l’App Store' },
      { value: '500K+', label: 'apprenants sur Sophia' },
      { value: '4,7', label: 'note moyenne de Sophia' },
      { value: '29', label: 'langues disponibles' },
    ],
  },
  apps: {
    label: 'Nos applications',
    title: 'Trois applications, une même exigence.',
    intro: 'Être utile dès la première minute, et le rester.',
    download: 'Télécharger dans l’',
    store: 'App Store',
    ratingLabel: 'sur l’App Store',
    languages: 'langues',
    screenshots: 'captures d’écran',
    items: {
      sophia: {
        category: 'Éducation',
        tagline: 'La culture générale, dix minutes par jour.',
        description:
          'Des leçons courtes en histoire, sciences, philosophie, géopolitique ou économie. Chacune se termine par un quiz, pour retenir l’essentiel.',
        features: ['Des centaines de leçons', 'Un quiz après chaque cours', 'Une progression visible, jour après jour'],
      },
      micabo: {
        category: 'Éducation',
        tagline: 'Vos cours, transformés en fiches et en cartes de révision.',
        description:
          'Importez un PDF, une photo du tableau ou une vidéo. Micabo rédige la fiche, crée les cartes et planifie vos révisions jusqu’au jour de l’examen.',
        features: ['Import PDF, photo, Word ou YouTube', 'Fiches et cartes générées par l’IA', 'Répétition espacée et mode examen'],
      },
      unswipe: {
        category: 'Productivité',
        tagline: 'Vos réseaux sociaux, sans le défilement infini.',
        description:
          'UnSwipe retire les Reels, les Shorts et les fils « Pour toi » d’Instagram, TikTok, YouTube et X. Vos messages et vos abonnements, eux, ne changent pas.',
        features: ['Reels, Shorts et « Pour toi » masqués', 'Des réglages application par application', 'Un mode strict pour tenir dans la durée'],
      },
    },
  },
  approach: {
    label: 'Notre approche',
    title: 'Une méthode simple, appliquée avec constance.',
    steps: [
      {
        title: 'Partir d’un vrai besoin',
        text: 'Chaque application répond à un problème que nous avons rencontré nous-mêmes, ou observé de près.',
      },
      {
        title: 'Construire vite, avec soin',
        text: 'L’IA accélère la recherche, le design et le développement. Le souci du détail, lui, reste le nôtre.',
      },
      {
        title: 'Écouter, puis améliorer',
        text: 'Nous publions tôt, dans plus de vingt langues, et faisons évoluer chaque application au fil des retours.',
      },
    ],
  },
  team: {
    label: 'L’équipe',
    title: 'Deux co-fondateurs.',
    text: 'Vik Studios a été fondé par Adrien et Maximilien, étudiants à HEC Paris. Ils conçoivent, développent et publient eux-mêmes chaque application du studio.',
    role: 'Co-fondateur',
  },
  contact: {
    label: 'Contact',
    title: 'Parlons-en.',
    text: 'Presse, partenariats, recrutement ou simple question : écrivez-nous, nous répondons à chaque message.',
    copy: 'Copier l’adresse',
    copied: 'Adresse copiée',
  },
  footer: {
    tagline: 'Des apps qui vous font avancer.',
    rights: 'Tous droits réservés.',
    developer: 'Profil App Store',
    sitemap: 'Le studio',
    appsTitle: 'Applications',
    top: 'Retour en haut',
  },
  notFound: {
    title: 'Page introuvable.',
    text: 'La page que vous cherchez n’existe pas ou a été déplacée.',
    back: 'Retour à l’accueil',
  },
};

export default fr;

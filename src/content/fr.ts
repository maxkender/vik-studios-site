import type { Content } from './en';

const fr: Content = {
  meta: {
    title: 'Vik Studios — Deux fondateurs. Un million de téléchargements.',
    description:
      'Vik Studios est un studio d’apps mobiles AI-native : plus d’un million de téléchargements, 1 M$ d’ARR cumulé et des utilisateurs dans 40 pays, avec Sophia, Micabo et UnSwipe.',
  },
  nav: {
    numbers: 'Chiffres',
    apps: 'Apps',
    studio: 'Studio',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Fermer',
    switchLabel: 'Switch to English',
    skip: 'Aller au contenu',
  },
  hero: {
    eyebrow: 'Studio d’apps AI-native',
    title: ['Deux fondateurs.', 'Un million de téléchargements.'],
    sub: 'Nous créons des apps mobiles avec l’IA à chaque étape — et les gens continuent de les télécharger. Trois apps, 40 pays, 1 M$ d’ARR cumulé.',
    primary: 'Voir les apps',
    secondary: 'Nous écrire',
    hintDrag: 'Allez-y. Lancez-les.',
    hintTap: 'Touchez-les. Elles sautent.',
    pills: [
      { value: '1M+', label: 'téléchargements' },
      { value: '1 M$', label: 'd’ARR' },
      { value: '40', label: 'pays' },
    ],
  },
  numbers: {
    label: 'En chiffres',
    rows: [
      { prefix: '', value: 1000000, suffix: '+', label: 'téléchargements', note: 'et ça continue' },
      { prefix: '', value: 1000000, suffix: ' $', label: 'd’ARR cumulé', note: 'sur trois apps' },
      { prefix: '', value: 40, suffix: '', label: 'pays', note: 'où nos apps sont utilisées' },
    ],
  },
  apps: {
    label: 'Les apps',
    title: ['Trois apps.', 'Faites maison.'],
    store: 'App Store',
    items: {
      sophia: 'La culture générale, au quotidien',
      micabo: 'Réviser avec l’IA',
      unswipe: 'Les réseaux, sans le scroll',
    },
  },
  studio: {
    label: 'Le studio',
    title: 'On préfère livrer que pitcher.',
    text: 'Vik Studios, c’est Adrien et Maximilien, deux étudiants d’HEC Paris qui créent des apps grand public avec l’IA à chaque étape. Pas de bureau. Pas de roadmap en cinquante slides. Des produits, sortis vite, puis affinés par celles et ceux qui les utilisent.',
    role: 'Co-fondateur',
  },
  contact: {
    label: 'Contact',
    title: 'Une idée en tête ?',
    text: 'Presse, partenariats ou idée folle. Tout arrive dans la même boîte mail.',
    copy: 'Copier l’adresse',
    copied: 'Copié',
  },
  footer: {
    rights: 'Tous droits réservés.',
    developer: 'App Store',
    top: 'Retour en haut',
  },
  notFound: {
    title: 'Rien ici.',
    text: 'Cette page n’existe pas, ou elle a été déplacée.',
    back: 'Retour à l’accueil',
  },
};

export default fr;

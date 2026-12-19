// Toutes les informations de l'entreprise et les textes du site sont ici.
// Contenu repris du site hygienedelourq.bolt.host.

export const site = {
  name: "Hygiène de l'Ourcq & Fils",
  shortName: "Hygiène de l'Ourcq",
  description:
    "Hygiène de l'Ourcq — Expert en dératisation, désinsectisation, désinfection et débarras en Seine-et-Marne et Île-de-France depuis 1990. Intervention rapide 7j/7. Devis gratuit.",
  since: '1990',
  years: '35',
  director: 'Julian Gadi',
  takeoverMonth: 'septembre',
  url: 'https://hygienedelourcq.bolt.host',
  qrCodePath: '/img/qr-site.svg',
  instagramHref: 'https://www.instagram.com/hygienedelourcq.fils?hvrq=OXJtZHNwaXlvdWw2',
  siret: '108 856 626 00016',
  phoneFixe: '01 60 25 61 82',
  phoneFixeHref: 'tel:+33160256182',
  phone: '07 68 81 90 54',
  phoneHref: 'tel:+33768819054',
  email: 'hygienedelourcq.fils@gmail.com',
  address: '12 bis, rue de Lizy',
  city: '77440 Mary-sur-Marne',
  tagline: 'Entreprise familiale depuis 1990 · Lutte anti-parasitaire',
  audience: 'Particuliers & Professionnels',
  hours: 'Lun - Sam : 8h - 20h',
  emergency: 'Urgences 7j/7',
  area: "Seine-et-Marne & Île-de-France",
}

export const history = {
  title: `De père en fils depuis ${site.since}`,
  handover: `Depuis ${site.takeoverMonth}, ${site.director} reprend les rênes de l’entreprise fondée par son père en ${site.since}.`,
  ambition:
    'Son ambition : donner un nouvel élan à l’entreprise familiale tout en gardant le sens du travail bien fait et la proximité avec ses clients en Seine-et-Marne et en Île-de-France.',
}

export const stats = [
  { value: site.since, label: 'Année de création' },
  { value: `+${site.years} ans`, label: "D'expertise" },
  { value: '7j/7', label: 'Intervention rapide' },
  { value: '77', label: 'Basés en Seine-et-Marne' },
]

export type Service = {
  id: string
  title: string
  pest: string
  description: string
  icon: 'rat' | 'bug' | 'bed' | 'wasp' | 'spray' | 'bird' | 'caterpillar' | 'box'
}

export const services: Array<Service> = [
  {
    id: 'deratisation',
    title: 'Dératisation',
    pest: 'Rats & souris',
    description:
      'Élimination efficace des rongeurs avec des méthodes professionnelles et sécurisées pour votre habitation ou local.',
    icon: 'rat',
  },
  {
    id: 'desinsectisation',
    title: 'Désinsectisation',
    pest: 'Cafards, punaises, blattes',
    description:
      "Traitement complet contre tous types d'insectes nuisibles : cafards, punaises de lit, blattes, fourmis.",
    icon: 'bug',
  },
  {
    id: 'guepes',
    title: 'Guêpes & frelons',
    pest: 'Frelons européens & asiatiques',
    description:
      'Intervention rapide et sécurisée pour la destruction de nids de guêpes et frelons européens et asiatiques.',
    icon: 'wasp',
  },
  {
    id: 'desinfection',
    title: 'Désinfection',
    pest: 'Locaux & surfaces',
    description:
      'Désinfection professionnelle de vos locaux contre virus, bactéries et agents pathogènes.',
    icon: 'spray',
  },
  {
    id: 'chenilles',
    title: 'Chenilles processionnaires',
    pest: 'Pose de pièges',
    description:
      'Installation de pièges écologiques contre les chenilles processionnaires du pin et du chêne. Protection de vos arbres et de votre famille.',
    icon: 'caterpillar',
  },
  {
    id: 'pigeons',
    title: 'Anti-pigeons',
    pest: 'Dépigeonnisation',
    description:
      'Solutions durables contre les pigeons : pics, filets, répulsifs et nettoyage des déjections.',
    icon: 'bird',
  },
  {
    id: 'debarras',
    title: 'Débarras',
    pest: 'Caves, greniers, logements',
    description:
      'Débarras et nettoyage de caves, greniers, garages ou logements encombrés, souvent en complément d’un traitement anti-nuisibles.',
    icon: 'box',
  },
  {
    id: 'produits',
    title: 'Vente de produits',
    pest: 'Collectivités & particuliers',
    description:
      'Vente de produits professionnels spécial collectivités accessibles aux particuliers. Conseils personnalisés.',
    icon: 'box',
  },
]

export type Pest = {
  id: string
  name: string
  icon: Service['icon']
  description: string
  signs: Array<string>
  risks: Array<string>
  prevention: Array<string>
}

export const pests: Array<Pest> = [
  {
    id: 'rats',
    name: 'Rats & souris',
    icon: 'rat',
    description:
      'Les rongeurs sont des nuisibles très répandus qui peuvent causer des dégâts importants.',
    signs: [
      'Excréments noirs de 1-2 cm',
      'Traces de grignotage sur câbles et bois',
      'Bruits de grattement la nuit',
      'Odeur musquée caractéristique',
    ],
    risks: [
      'Transmission de maladies (leptospirose, salmonellose)',
      'Dégâts matériels (câbles électriques, isolation)',
      'Contamination alimentaire',
    ],
    prevention: [
      'Boucher les ouvertures de plus de 6 mm',
      'Ne pas laisser de nourriture accessible',
      'Maintenir une bonne hygiène',
      "Éliminer les points d'eau stagnante",
    ],
  },
  {
    id: 'cafards',
    name: 'Cafards & blattes',
    icon: 'bug',
    description:
      'Les cafards sont des insectes nocturnes qui se reproduisent très rapidement.',
    signs: [
      "Présence d'insectes la nuit",
      'Excréments ressemblant à du marc de café',
      'Odeur désagréable',
      "Oothèques (poches d'œufs) dans les recoins",
    ],
    risks: [
      'Allergies et asthme',
      'Transmission de bactéries',
      'Contamination alimentaire',
    ],
    prevention: [
      'Nettoyer régulièrement cuisine et sanitaires',
      'Ne pas laisser de vaisselle sale',
      'Boucher les fissures',
      "Réparer les fuites d'eau",
    ],
  },
  {
    id: 'punaises',
    name: 'Punaises de lit',
    icon: 'bed',
    description:
      'Les punaises de lit sont de petits insectes qui se nourrissent de sang humain pendant le sommeil.',
    signs: [
      'Piqûres en ligne sur la peau',
      'Petites taches de sang sur les draps',
      'Points noirs sur le matelas',
      'Insectes plats brunâtres de 5-7 mm',
    ],
    risks: [
      'Démangeaisons intenses',
      'Troubles du sommeil',
      'Stress et anxiété',
      'Infections secondaires par grattage',
    ],
    prevention: [
      'Inspecter les bagages après un voyage',
      "Examiner les meubles d'occasion",
      'Laver le linge à 60 °C minimum',
      'Aspirer régulièrement',
    ],
  },
  {
    id: 'guepes',
    name: 'Guêpes & frelons',
    icon: 'wasp',
    description:
      "Les guêpes et frelons construisent des nids pouvant abriter des milliers d'individus.",
    signs: [
      "Présence d'insectes jaune et noir",
      'Nid en papier mâché',
      "Activité intense autour d'un point fixe",
      'Bourdonnement caractéristique',
    ],
    risks: [
      'Piqûres douloureuses',
      'Réactions allergiques graves (choc anaphylactique)',
      'Agressivité si le nid est dérangé',
    ],
    prevention: [
      "Ne pas laisser de nourriture sucrée à l'extérieur",
      'Boucher les cavités dans les murs',
      'Faire inspecter les toitures au printemps',
      'Ne jamais intervenir soi-même sur un nid',
    ],
  },
  {
    id: 'pigeons',
    name: 'Pigeons',
    icon: 'bird',
    description:
      'Les pigeons causent des nuisances importantes par leurs fientes et leurs nids.',
    signs: [
      'Accumulation de fientes',
      'Présence de plumes et nids',
      'Dégradation des façades',
      'Bruit constant',
    ],
    risks: [
      'Maladies respiratoires',
      'Détérioration des bâtiments',
      'Parasites (puces, tiques)',
      'Obstruction des gouttières',
    ],
    prevention: [
      'Installer des pics ou filets',
      'Supprimer les sources de nourriture',
      'Boucher les accès aux toitures',
      'Nettoyage régulier des surfaces',
    ],
  },
  {
    id: 'chenilles',
    name: 'Chenilles processionnaires',
    icon: 'caterpillar',
    description:
      "Les chenilles processionnaires sont très dangereuses pour l'homme et les animaux.",
    signs: [
      'Nids blancs soyeux dans les pins / chênes',
      'Processions de chenilles en file indienne',
      'Défoliation des arbres',
      'Poils urticants au sol',
    ],
    risks: [
      'Réactions allergiques graves',
      'Problèmes respiratoires',
      'Lésions oculaires',
      'Danger mortel pour les animaux domestiques',
    ],
    prevention: [
      'Installer des pièges à phéromones',
      'Poser des éco-pièges sur les troncs',
      'Faire intervenir un professionnel',
      'Éviter de toucher nids et chenilles',
    ],
  },
]

export const reasons = [
  {
    title: 'Intervention rapide',
    text: 'Disponibles 7j/7, nous intervenons rapidement pour résoudre vos problèmes de nuisibles.',
  },
  {
    title: 'Produits agréés',
    text: "Utilisation exclusive de produits agréés, respectueux de l'environnement et de votre santé.",
  },
  {
    title: 'Techniciens qualifiés',
    text: "Notre équipe possède plus de 35 ans d'expérience dans la lutte contre les nuisibles.",
  },
  {
    title: 'Solutions durables',
    text: 'Des traitements efficaces avec suivi pour garantir des résultats pérennes.',
  },
]

export const expertise = [
  'Désinsectisation',
  'Dératisation - Désourisation',
  'Désinfection',
  'Dépigeonnisation',
  'Taupes',
  'Vente de produits',
  'Débarras',
]

export const steps = [
  {
    title: 'Diagnostic',
    text: "Inspection complète de votre site pour identifier la nature et l'étendue de l'infestation.",
  },
  {
    title: 'Traitement',
    text: 'Application de solutions adaptées avec des produits professionnels et techniques éprouvées.',
  },
  {
    title: 'Prévention',
    text: 'Conseils et mesures préventives pour éviter toute réinfestation future.',
  },
]

export const cities = [
  'Meaux',
  'Coulommiers',
  'Melun',
  'Marne-la-Vallée',
  'Créteil',
  'Versailles',
  'Roissy-en-France',
  'Chelles',
  'Lagny-sur-Marne',
  'Claye-Souilly',
  "Val d'Europe",
  'Torcy',
  'Pontault-Combault',
  'Bussy-Saint-Georges',
  'Chessy',
  'Serris',
  'Senlis',
  'Crépy-en-Valois',
  'La Ferté-sous-Jouarre',
  'Lizy-sur-Ourcq',
  'Mary-sur-Marne',
]

export const testimonials = [
  {
    name: 'Clarisse Binet',
    rating: 5,
    text: 'Très bonne expérience avec cette société. Travail sérieux, propre et efficace, avec beaucoup de professionnalisme. Une personne très gentille, à l’écoute et …',
  },
  {
    name: 'mathis franck',
    rating: 5,
    text: 'intervention très efficace, l’analyse de mon problème a été très rapide. très professionnel dans les explications, et les conseils préventifs. je recommande !',
  },
  {
    name: 'ANTHONY DAHAN',
    rating: 5,
    text: 'Très réactif et pro je recommande.',
  },
]

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name} ${site.address} ${site.city}`)}`

export const interventionVehicle = {
  file: 'galerie/camionnette.jpg',
  alt: `Véhicule d’intervention d’${site.name}`,
}

export const gallery = [
  interventionVehicle,
  { file: 'galerie/pulverisation.jpg', alt: 'Traitement par pulvérisation dans un logement' },
  { file: 'galerie/poste-appatage.jpg', alt: 'Pose de piège à rongeurs' },
  { file: 'galerie/nid-facade.jpg', alt: 'Destruction de nid de guêpes et frelons' },
  { file: 'galerie/traitement-evier.jpg', alt: 'Traitement des cafards' },
]

// Choix proposés dans le formulaire « Type de problème »
export const problemTypes = [
  'Rats / Souris',
  'Cafards / Blattes',
  'Punaises de lit',
  'Guêpes / Frelons',
  'Fourmis',
  'Pigeons',
  'Taupes',
  'Débarras',
  'Chenilles processionnaires',
  'Désinfection',
  'Achat de produit',
  'Autre',
]

export const devisForm = {
  name: 'devis',
  accessKey: '983abd44-768b-4a6c-a6e7-70718f2b85f6',
  endpoint: 'https://api.web3forms.com/submit',
}

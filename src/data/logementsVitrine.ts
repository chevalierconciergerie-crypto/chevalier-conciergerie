/*
  Les logements mis en avant sur l'accueil, sous les avis, et leur fiche
  complète (/logements/<slug>) : les plus beaux appartements de la
  conciergerie, réservables en direct.

  Le contenu du Vernet reprend son annonce Airbnb (octobre 2026) : photos
  par pièce, description, équipements, couchages, notes, règlement. Les
  photos sont dans public/logements/<slug>/photos (1600 px, plein écran) et
  /vignettes (800 px, grilles), sous le même nom de fichier.

  Pour ajouter un logement : une entrée de plus ici, ses photos dans
  public/logements/<slug>/, sa route dans scripts/seo-routes.mjs.
  `reservation` est la page de réservation directe du logement dans
  Chevalier PMS (chevalier-pms.com/shop/…) ; vide, le bouton mène à /contact.
*/
export interface Photo {
  fichier: string;
  largeur: number;
  hauteur: number;
}

export interface Piece {
  piece: string;
  equipements?: string[];
  photos: Photo[];
}

export interface LogementVitrine {
  slug: string;
  nom: string;
  lieu: string;
  /** « Maison entière », etc. ; par défaut « Appartement entier ». */
  type?: string;
  /** Titre de la page, identique à celui du prérendu (scripts/logements-seo.json). */
  titrePage?: string;
  accroche: string;
  details: string[];
  /** Note publique de l'annonce, telle qu'affichée sur Airbnb. */
  /** `nouveau` : moins de 5 avis, la carte affiche « Nouveau » plutôt qu'une note. */
  note: { valeur: string; avis: number; nouveau?: boolean; categories: { nom: string; valeur: string }[] };
  /** « Coup de cœur voyageurs » sur Airbnb : badge sur la carte et encadré en tête de fiche. */
  coupDeCoeur?: boolean;
  /** Photo de la carte sur l'accueil (recadrée en 4:5). */
  photo: { src: string; largeur: number; hauteur: number; alt: string };
  /** Les cinq photos de la mosaïque en tête de fiche, la première en grand. */
  mosaique: string[];
  pieces: Piece[];
  couchages: { piece: string; lit: string; photo: string }[];
  description: { intro: string[]; titre: string; texte: string; listes: { titre: string; elements: string[] }[]; fin: string[] };
  equipements: { categorie: string; elements: string[] }[];
  nonInclus: string[];
  arrivee: string;
  depart: string;
  /** Conditions d'annulation, en une phrase (le détail est dans /cgv#location). */
  annulation: string;
  /** Numéro d'enregistrement en mairie, obligatoire sur toute annonce ; affiché dès qu'il est renseigné. */
  numeroEnregistrement: string;
  reglement: string[];
  securite: string[];
  quartier: string[];
  reservation: string;
}

export const dossierLogement = (slug: string) => `/logements/${slug}`;
/** La ville, comme sur les cartes Airbnb : « Avignon » pour tout ce qui est dans Avignon. */
export const villeDe = (l: LogementVitrine) => (l.lieu.startsWith("Avignon") ? "Avignon" : l.lieu);
/** Le type, en entier (« Appartement entier ») et en court (« Appartement ») pour les cartes. */
export const typeDe = (l: LogementVitrine) => l.type ?? "Appartement entier";
export const typeCourt = (l: LogementVitrine) => typeDe(l).split(" ")[0];
/** « 4,80 » en français, « 4.80 » en anglais. */
export const chiffreNote = (v: string, langue: "fr" | "en") => (langue === "en" ? v.replace(",", ".") : v);
export const photoPleine = (slug: string, f: string) => `/logements/${slug}/photos/${f}.jpg`;
export const vignette = (slug: string, f: string) => `/logements/${slug}/vignettes/${f}.jpg`;

export const LOGEMENTS_VITRINE: LogementVitrine[] = [
  {
    slug: "le-vernet",
    nom: "Le Vernet",
    lieu: "Avignon intra-muros",
    accroche:
      "Un T3 rénové au deuxième étage, dans une rue calme du centre historique : hauts plafonds, moulures, cheminée en marbre et fenêtres sur une cour intérieure.",
    details: ["4 voyageurs", "2 chambres", "2 lits", "1 salle de bain"],
    note: { valeur: "4,71", avis: 14, categories: [{ nom: "Propreté", valeur: "4,9" }, { nom: "Précision", valeur: "4,9" }, { nom: "Arrivée", valeur: "4,8" }, { nom: "Communication", valeur: "4,6" }, { nom: "Emplacement", valeur: "5,0" }, { nom: "Qualité-prix", valeur: "4,8" }] },
    photo: {
      src: "/logements/le-vernet/photo-table.jpg",
      largeur: 720,
      hauteur: 900,
      alt: "Le séjour du Vernet : table dressée devant une fenêtre ouverte sur la cour",
    },
    mosaique: ["salon-6", "salon-4", "chambre1-3", "chambre2-4", "salon-2"],
    pieces: [
      {
        piece: "Salon",
        equipements: ["Canapé-lit", "Livres et de quoi lire", "Système audio", "Chauffage", "Climatisation"],
        photos: [
          { fichier: "salon-1", largeur: 1200, hauteur: 1600 },
          { fichier: "salon-2", largeur: 1600, hauteur: 1200 },
          { fichier: "salon-3", largeur: 1200, hauteur: 1600 },
          { fichier: "salon-4", largeur: 1600, hauteur: 1200 },
          { fichier: "salon-5", largeur: 1600, hauteur: 1200 },
          { fichier: "salon-6", largeur: 1600, hauteur: 1200 },
        ],
      },
      {
        piece: "Cuisine",
        equipements: ["Plaques de cuisson", "Four", "Lave-vaisselle", "Réfrigérateur", "Congélateur", "Cafetière", "Café", "Bouilloire électrique", "Vaisselle et couverts", "Verres à vin", "Tout le nécessaire pour cuisiner"],
        photos: [
          { fichier: "cuisine-1", largeur: 1600, hauteur: 1200 },
          { fichier: "cuisine-2", largeur: 1200, hauteur: 1600 },
          { fichier: "cuisine-3", largeur: 1600, hauteur: 1200 },
          { fichier: "cuisine-4", largeur: 1200, hauteur: 1600 },
          { fichier: "cuisine-5", largeur: 1200, hauteur: 1600 },
          { fichier: "cuisine-6", largeur: 1200, hauteur: 1600 },
          { fichier: "cuisine-7", largeur: 1600, hauteur: 1200 },
        ],
      },
      {
        piece: "Espace repas",
        equipements: ["Table à manger", "Verres à vin", "Chauffage", "Climatisation"],
        photos: [
          { fichier: "repas-1", largeur: 1600, hauteur: 1067 },
        ],
      },
      {
        piece: "Chambre 1",
        equipements: ["Lit queen size", "Linge de lit", "Oreillers et couvertures supplémentaires", "Rideaux occultants", "Rangements pour les vêtements", "Cintres", "Fer à repasser", "Chauffage", "Climatisation"],
        photos: [
          { fichier: "chambre1-1", largeur: 1600, hauteur: 1200 },
          { fichier: "chambre1-2", largeur: 1600, hauteur: 1200 },
          { fichier: "chambre1-3", largeur: 1600, hauteur: 1200 },
          { fichier: "chambre1-4", largeur: 1600, hauteur: 1200 },
          { fichier: "chambre1-5", largeur: 1600, hauteur: 1200 },
          { fichier: "chambre1-6", largeur: 1600, hauteur: 1200 },
          { fichier: "chambre1-7", largeur: 1600, hauteur: 1200 },
          { fichier: "chambre1-8", largeur: 1200, hauteur: 1600 },
        ],
      },
      {
        piece: "Chambre 2",
        equipements: ["Lit queen size", "Bureau", "Climatisation"],
        photos: [
          { fichier: "chambre2-1", largeur: 1600, hauteur: 1281 },
          { fichier: "chambre2-2", largeur: 1600, hauteur: 1281 },
          { fichier: "chambre2-3", largeur: 1600, hauteur: 1200 },
          { fichier: "chambre2-4", largeur: 1600, hauteur: 1200 },
        ],
      },
      {
        piece: "Salle de bain",
        equipements: ["Douche", "Eau chaude", "Sèche-cheveux", "Shampoing", "Gel douche", "Savon pour le corps", "Chauffage"],
        photos: [
          { fichier: "sdb-1", largeur: 1200, hauteur: 1600 },
          { fichier: "sdb-2", largeur: 1200, hauteur: 1600 },
          { fichier: "sdb-3", largeur: 1200, hauteur: 1600 },
          { fichier: "sdb-4", largeur: 1200, hauteur: 1600 },
          { fichier: "sdb-5", largeur: 1600, hauteur: 1200 },
        ],
      },
      {
        piece: "Cour et jardin",
        photos: [
          { fichier: "jardin-1", largeur: 1200, hauteur: 1600 },
          { fichier: "jardin-2", largeur: 1200, hauteur: 1600 },
          { fichier: "jardin-3", largeur: 1200, hauteur: 1600 },
          { fichier: "jardin-4", largeur: 1200, hauteur: 1600 },
          { fichier: "jardin-5", largeur: 1200, hauteur: 1600 },
          { fichier: "jardin-6", largeur: 1600, hauteur: 900 },
        ],
      },
      {
        piece: "Entrée",
        photos: [
          { fichier: "entree-1", largeur: 1200, hauteur: 1600 },
          { fichier: "entree-2", largeur: 1281, hauteur: 1600 },
          { fichier: "entree-3", largeur: 1200, hauteur: 1600 },
          { fichier: "entree-4", largeur: 1600, hauteur: 1200 },
        ],
      },
    ],
    couchages: [
      { piece: "Chambre 1", lit: "1 lit queen size", photo: "chambre1-3" },
      { piece: "Chambre 2", lit: "1 lit queen size", photo: "chambre2-4" },
      { piece: "Salon", lit: "1 canapé convertible", photo: "salon-2" },
    ],
    description: {
      intro: [
        "Bienvenue dans ce charmant T3 entièrement rénové au cœur d'Avignon intra-muros, alliant cachet et modernité. Belle hauteur sous plafond et grande fenêtre lumineuse avec vue sur la cour intérieure.",
        "Situé au deuxième étage d'une rue calme intra-muros, vous profitez d'un emplacement privilégié : commerces, restaurants, Les Halles, théâtres et gare SNCF sont accessibles à pied en quelques minutes. Tout se fait facilement sans voiture.",
      ],
      titre: "Le logement",
      texte: "Appartement chaleureux et confortable, parfait pour découvrir Avignon tout en profitant du calme. Capacité maximale : 4 personnes.",
      listes: [
        { titre: "Chambre 1", elements: ["1 lit double 160 × 190 cm", "Espace de rangement"] },
        { titre: "Chambre 2", elements: ["1 lit double 160 × 190 cm", "Espace de rangement", "Bureau", "Climatisation"] },
        { titre: "Linge de maison fourni", elements: ["Draps, housse de couette, taies d'oreiller", "Serviettes de bain", "Tapis de bain", "Torchon de cuisine"] },
        { titre: "Cuisine équipée", elements: ["Plaque de cuisson", "Lave-vaisselle", "Four", "Réfrigérateur", "Cafetière (capsules offertes)", "Vaisselle et nécessaire pour cuisiner"] },
        { titre: "Salle de bain", elements: ["Douche", "Sèche-cheveux", "WC"] },
        { titre: "Équipements", elements: ["WiFi gratuit et illimité", "Seconde climatisation dans le salon", "Le ménage comprend le lavage et le blanchissage du linge"] },
      ],
      fin: [
        "Pour les séjours de moyenne durée, un ménage supplémentaire peut être organisé sur demande.",
        "Nous serons ravis de vous accueillir pour votre séjour à Avignon.",
      ],
    },
    equipements: [
      { categorie: "Cuisine et salle à manger", elements: ["Cuisine", "Réfrigérateur", "Congélateur", "Four", "Cuisinière", "Plaques de cuisson", "Lave-vaisselle", "Cafetière", "Café", "Bouilloire électrique", "Vaisselle et couverts", "Verres à vin", "Tout le nécessaire pour cuisiner", "Table à manger"] },
      { categorie: "Chambre et linge", elements: ["Linge de lit", "Oreillers et couvertures supplémentaires", "Rideaux occultants", "Rangements pour les vêtements", "Cintres", "Fer à repasser"] },
      { categorie: "Salle de bain", elements: ["Sèche-cheveux", "Shampoing", "Gel douche", "Savon pour le corps", "Eau chaude"] },
      { categorie: "Chauffage et climatisation", elements: ["Climatisation", "Chauffage"] },
      { categorie: "Internet et bureau", elements: ["Wifi", "Espace de travail dédié"] },
      { categorie: "Divertissement", elements: ["Système audio", "Livres et de quoi lire"] },
      { categorie: "Sécurité", elements: ["Détecteur de fumée", "Détecteur de monoxyde de carbone"] },
    ],
    nonInclus: ["Télévision", "Lave-linge"],
    arrivee: "entre 17:00 et 00:00",
    depart: "avant 10:00",
    annulation: "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
    numeroEnregistrement: "8400700271032",
    reglement: [
      "Jusqu'à 4 voyageurs",
      "Pas d'animaux (animaux d'assistance uniquement)",
      "Logement non-fumeur, vapotage compris",
      "Pas de fête ni de soirée",
      "Calme à respecter de 22:00 à 08:00",
      "Chaussures retirées à l'entrée",
    ],
    securite: [
      "Une caméra de surveillance est installée à l'intérieur de l'immeuble, pour des raisons de sécurité. Elle ne filme aucun espace privé.",
      "Détecteur de fumée et détecteur de monoxyde de carbone installés.",
    ],
    quartier: [
      "Au deuxième étage d'une rue calme d'Avignon intra-muros. Commerces, restaurants, Les Halles, théâtres et gare SNCF sont à quelques minutes à pied.",
      "Les voyageurs disent que les environs sont calmes et que le logement est facilement accessible à pied. L'adresse exacte est communiquée après la réservation.",
    ],
    reservation: "https://chevalier-pms.com/shop/cmsq61itg000104ktepz5feex#reservation",
  },
{
  "slug": "l-adresse",
  "coupDeCoeur": true,
  "nom": "L'Adresse",
  "lieu": "Avignon intra-muros",
  "accroche": "Un appartement de 70 m² dans un immeuble bourgeois du quartier des Halles, au calme sur cour, à cinq minutes du Palais des Papes.",
  "details": [
    "4 voyageurs",
    "2 chambres",
    "4 lits",
    "1 salle de bain"
  ],
  "note": {"valeur": "4,80", "avis": 113, "nouveau": false, "categories": [{"nom": "Propreté", "valeur": "4,8"}, {"nom": "Précision", "valeur": "4,9"}, {"nom": "Arrivée", "valeur": "4,8"}, {"nom": "Communication", "valeur": "4,9"}, {"nom": "Emplacement", "valeur": "4,9"}, {"nom": "Qualité-prix", "valeur": "4,8"}]},
  "photo": {
    "src": "/logements/l-adresse/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "L'Adresse, Avignon"
  },
  "mosaique": ["salon-5", "chambre-1-2", "salon-3", "salon-6", "patio-2"],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-4",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-5",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-6",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Chambre 1",
      "photos": [
        {
          "fichier": "chambre-1-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-1-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-1-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ],
      "equipements": [
        "Lit king size",
        "Lit queen size"
      ]
    },
    {
      "piece": "Chambre 2",
      "photos": [
        {
          "fichier": "chambre-2-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-2-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-2-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ],
      "equipements": [
        "2 lits simples",
        "Cintres",
        "Linge de lit",
        "Fer à repasser"
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Patio",
      "photos": [
        {
          "fichier": "patio-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "patio-2",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-4",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-5",
          "largeur": 1600,
          "hauteur": 1068
        },
        {
          "fichier": "autres-photos-6",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-7",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-8",
          "largeur": 1600,
          "hauteur": 1065
        },
        {
          "fichier": "autres-photos-9",
          "largeur": 1600,
          "hauteur": 1198
        },
        {
          "fichier": "autres-photos-10",
          "largeur": 1600,
          "hauteur": 973
        },
        {
          "fichier": "autres-photos-11",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-12",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-13",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-14",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Chambre 1",
      "lit": "1 lit king size ; 1 lit queen size",
      "photo": "chambre-1-1"
    },
    {
      "piece": "Chambre 2",
      "lit": "2 lits simples",
      "photo": "chambre-2-1"
    }
  ],
  "description": {
    "intro": [
      "Bel appartement de 70 m2 dans immeuble ancien intra-muros, quartier des Halles-5 mn Palais des papes ; Au calme, sur cour intérieure arrière du bâtiment, rénové, confortable, il comprend un grand salon-SAM de 30m2 ainsi qu'une cuisine séparée intégralement équipée, deux chambres dont une avec un lit 160; Une douce lumière pénètre par ses grandes fenêtres et illumine le parquet, le voisinage est paisible; les équipements sont complets: WIFI, TV sur box , stéréo/CD, buffet-bar..."
    ],
    "titre": "Le logement",
    "texte": "Vous pénétrez dans la cour intérieure d'un immeuble bourgeois où se trouve l'appartement. En entrant, vous traversez la cour et vous entrez dans l'appartement par une grande entrée située au RDC ; Vous prenez l'escalier intérieur pour accéder aux pièces principales de l'appartement. Un couloir, très aéré et intégré dans le volume de l'escalier, dessert les différentes pièces ; un grand salon-Salle à manger de 30 m2 avec un plafond haut (à la française) éclairée par deux grandes fenêtres-WIFI- TV HD ; cuisine équipée avec mange debout ; une salle de bain avec baignoire ; un WC séparé ; une chambre parentale avec son lit 160 et son espace bureau ; une chambre d'amis avec deux lits d'1 place insérés dans une charmante alcôve ainsi qu'un portant muni de cintres. Bel appartement grand et lumineux (70m2) dans un immeuble ancien au cœur de la ville, proche des Halles. Il s'agit d'un endroit calme, donnant sur une cour intérieure entièrement rénovée. Confortable, il comprend une grande salle de vie (30m2) et une cuisine séparée et entièrement équipée, ainsi que deux chambres (4 personnes). Le salon est également entièrement équipé, avec Wi-Fi, télévision par satellite, chaîne stéréo/CD, buffet-bar, désodorisant... Le logement Entrez dans la cour intérieure d'un immeuble bourgeois où se trouve l'appartement. Traversez la cour et entrez dans l'appartement, prenez l'escalier intérieur privé pour accéder aux pièces principales de l'appartement. Le très grand couloir dessert les différentes pièces ; un grand salon-salle à manger de 30 m2 avec un très haut plafond (style français) éclairé par deux grandes fenêtres ; une cuisine équipée avec une table de stand-up ; une salle de bain avec baignoire ; un WC séparé ; une chambre principale avec son lit de 160 cm et son espace bureau ; une chambre d'amis avec deux lits simples insérés dans une charmante alcôve à côté d'un placard avec cintres. Accès facile pour les voyageurs L'appartement est facilement accessible en train. Depuis l'gare TGV d'Avignon : prendre une navette ou un train jusqu'à la gare d'Avignon Centre. Depuis la gare d'Avignon Centre, il est à 15 minutes à pied ou prenez une navette (10 minutes) vous emmenant à 5 minutes de l'appartement. À cet endroit, vous serez à deux pas du marché des Halles d'Avignon, de la Place Pie, de la Place de l'Horloge, du Palais des Papes... de tous les meilleurs endroits. Vous vivrez au cœur de la ville des Papes. Prenez le temps de faire le tour des remparts, de visiter le pont d'Avignon et les musées, asseyez-vous pour prendre un verre dans la célèbre rue des Teinturiers. Le quartier est très paisible et tout est à proximité (commerces, transports, parking (Halles), restaurants, artisans, petites boutiques...). Passez un bon séjour !",
    "listes": [],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Sèche-cheveux",
        "Produits de nettoyage",
        "Savon pour le corps",
        "Eau chaude",
        "Gel douche"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Produits de base",
        "Cintres",
        "Linge de lit",
        "Oreillers et couvertures supplémentaires",
        "Fer à repasser",
        "Étendoir à linge"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "TV HD avec télévision par câble haut de gamme",
        "Système audio chaine stéréo",
        "Livres et de quoi lire"
      ]
    },
    {
      "categorie": "Famille",
      "elements": [
        "Jeux de société"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Ventilateurs portables"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi",
        "Espace de travail dédié"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Four à micro-ondes",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Congélateur",
        "Lave-vaisselle",
        "Four",
        "Bouilloire électrique",
        "Cafetière : machine à expresso",
        "Verres à vin",
        "Grille-pain",
        "Plaques de cuisson",
        "Table à manger"
      ]
    },
    {
      "categorie": "Caractéristiques de l'emplacement",
      "elements": [
        "Entrée privée",
        "Laverie automatique à proximité"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Dépôt de bagages autorisé",
        "Clés remises par l'hôte"
      ]
    }
  ],
  "nonInclus": [
    "Lave-linge",
    "Climatisation"
  ],
  "arrivee": "entre 17:00 et 22:00",
  "depart": "avant 11:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "840072110711E",
  "reglement": [
    "Jusqu'à 4 voyageurs",
    "Pas d'animaux (animaux d'assistance uniquement)",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Calme à respecter de 23:00 à 08:00",
    "Pas de fête ni de soirée",
    "Aucune photographie commerciale (les tournages à des fins commerciales sont également concernés)"
  ],
  "securite": [
    "Détecteur de monoxyde de carbone non requis",
    "Détecteur de fumée installé",
    "Certains espaces sont partagés",
    "Le logement comprend des marches ou escaliers"
  ],
  "quartier": [
    "Quartier piétonnier, parking gratuit avec navette centre ville 10 mn max",
    "Vous pouvez accéder par le train, il y a une navette entre la gare TGV et la gare centre qui est à 10 mn de l'appartement.",
    "Vous serez à deux pas du marché des Halles d'Avignon et de la place Pie, toujours très animée. En effet, vous pourrez vivre au cœur battant de la cité des Papes. Tout est à proximité (commerces, transports, parking (des Halles) , restaurants, artisans d'art, boutiques...)",
    "Les voyageurs disent que les environs sont calmes et que le logement est facilement accessible à pied.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmtof0yt3000304kyfby82ory#reservation"
},
{
  "slug": "le-cornue",
  "nom": "Le Cornue",
  "lieu": "Avignon intra-muros",
  "accroche": "Un appartement climatisé avec patio, au calme en plein hypercentre d'Avignon.",
  "details": [
    "2 voyageurs",
    "1 chambre",
    "1 lit",
    "1 salle de bain"
  ],
  "note": {"valeur": "4,79", "avis": 19, "nouveau": false, "categories": [{"nom": "Propreté", "valeur": "4,7"}, {"nom": "Précision", "valeur": "4,6"}, {"nom": "Arrivée", "valeur": "4,8"}, {"nom": "Communication", "valeur": "4,8"}, {"nom": "Emplacement", "valeur": "4,8"}, {"nom": "Qualité-prix", "valeur": "4,7"}]},
  "photo": {
    "src": "/logements/le-cornue/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "Le Cornue, Avignon"
  },
  "mosaique": ["exterieur-2", "chambre-1", "cuisine-1", "salle-de-bain-2", "exterieur-4"],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salon-2",
          "largeur": 1600,
          "hauteur": 1208
        }
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-4",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-5",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-6",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Chambre",
      "photos": [
        {
          "fichier": "chambre-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-3",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "chambre-4",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-5",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-6",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-7",
          "largeur": 1145,
          "hauteur": 1600
        },
        {
          "fichier": "chambre-8",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1600,
          "hauteur": 1275
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salle-de-bain-4",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Extérieur",
      "photos": [
        {
          "fichier": "exterieur-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "exterieur-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "exterieur-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "exterieur-4",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "exterieur-5",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    }
  ],
  "couchages": [],
  "description": {
    "intro": [
      "Simplifiez-vous la vie dans ce logement paisible et central."
    ],
    "titre": "Le logement",
    "texte": "",
    "listes": [
      {
        "titre": "Couchage",
        "elements": [
          "Chambre 1 : 1 lit double 140x190 cm, espace de rangement ,climatisation, salon"
        ]
      },
      {
        "titre": "Cuisine équipée",
        "elements": [
          "Plaque de cuisson",
          "Four",
          "Réfrigérateur",
          "Cafetière (capsules offertes)",
          "Vaisselle et tout le nécessaire pour cuisiner"
        ]
      },
      {
        "titre": "Salle de bain",
        "elements": [
          "Douche",
          "Sèche-cheveux",
          "WC"
        ]
      },
      {
        "titre": "Linge de maison fourni",
        "elements": [
          "Draps, housse de couette, taies d'oreiller",
          "Serviettes de bain",
          "Tapis de bain",
          "Torchon de cuisine"
        ]
      },
      {
        "titre": "Équipements",
        "elements": [
          "WiFi gratuit et illimité",
          "TV, climatisation",
          "Ménage, lavage et blanchissage du linge inclus"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Eau chaude"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Cintres",
        "Linge de lit",
        "Fer à repasser",
        "Espace de rangement pour les vêtements"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Télévision"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Climatisation",
        "Chauffage"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Congélateur",
        "Four",
        "Plaques de cuisson",
        "Table à manger",
        "Café"
      ]
    },
    {
      "categorie": "Extérieur",
      "elements": [
        "Patio ou balcon",
        "Jardin",
        "Mobilier d'extérieur",
        "Espace repas en plein air",
        "Barbecue"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Ménage disponible pendant le séjour"
      ]
    }
  ],
  "nonInclus": [
    "Lave-linge"
  ],
  "arrivee": "à partir de 17:00",
  "depart": "avant 11:00",
  "annulation": "Annulation gratuite jusqu'à la veille de l'arrivée, 17:00. Ensuite, toutes les nuits sont remboursées sauf la première.",
  "numeroEnregistrement": "84007003067UI",
  "reglement": [
    "Jusqu'à 2 voyageurs",
    "Pas d'animaux (animaux d'assistance uniquement)",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Au cœur d'Avignon intra-muros.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmsqazyco000a04l1x8ugu0dv#reservation"
},
{
  "slug": "la-loge",
  "nom": "La Loge",
  "lieu": "Avignon intra-muros",
  "accroche": "Un studio climatisé de 33 m² sur la place de l'Horloge, à une minute du Palais des Papes.",
  "details": [
    "4 voyageurs",
    "Studio",
    "2 lits",
    "1 salle de bain"
  ],
  "note": {"valeur": "4,71", "avis": 126, "nouveau": false, "categories": [{"nom": "Propreté", "valeur": "4,8"}, {"nom": "Précision", "valeur": "4,8"}, {"nom": "Arrivée", "valeur": "4,9"}, {"nom": "Communication", "valeur": "4,9"}, {"nom": "Emplacement", "valeur": "4,9"}, {"nom": "Qualité-prix", "valeur": "4,6"}]},
  "photo": {
    "src": "/logements/la-loge/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "La Loge, Avignon"
  },
  "mosaique": ["espace-de-vie-6", "espace-de-vie-4", "espace-de-vie-3", "espace-de-vie-5", "cuisine-1"],
  "pieces": [
    {
      "piece": "Espace de vie",
      "photos": [
        {
          "fichier": "espace-de-vie-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "espace-de-vie-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "espace-de-vie-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "espace-de-vie-4",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "espace-de-vie-5",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "espace-de-vie-6",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-de-vie-7",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-de-vie-8",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-de-vie-9",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-de-vie-10",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    },
    {
      "piece": "Kitchenette",
      "photos": [
        {
          "fichier": "kitchenette-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "kitchenette-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "kitchenette-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "kitchenette-4",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    },
    {
      "piece": "Espace repas",
      "photos": [
        {
          "fichier": "espace-repas-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "espace-repas-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "espace-repas-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "espace-repas-4",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salle-de-bain-4",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Espace chambre",
      "photos": [
        {
          "fichier": "espace-chambre-1",
          "largeur": 1600,
          "hauteur": 1200
        }
      ],
      "equipements": [
        "2 canapés convertibles"
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1600,
          "hauteur": 1131
        },
        {
          "fichier": "autres-photos-3",
          "largeur": 1600,
          "hauteur": 1131
        },
        {
          "fichier": "autres-photos-4",
          "largeur": 1600,
          "hauteur": 1131
        },
        {
          "fichier": "autres-photos-5",
          "largeur": 1600,
          "hauteur": 1131
        },
        {
          "fichier": "autres-photos-6",
          "largeur": 1600,
          "hauteur": 1131
        },
        {
          "fichier": "autres-photos-7",
          "largeur": 1600,
          "hauteur": 1131
        },
        {
          "fichier": "autres-photos-8",
          "largeur": 1600,
          "hauteur": 1131
        },
        {
          "fichier": "autres-photos-9",
          "largeur": 1600,
          "hauteur": 1131
        },
        {
          "fichier": "autres-photos-10",
          "largeur": 1600,
          "hauteur": 1131
        },
        {
          "fichier": "autres-photos-11",
          "largeur": 1600,
          "hauteur": 1131
        },
        {
          "fichier": "autres-photos-12",
          "largeur": 1600,
          "hauteur": 1131
        },
        {
          "fichier": "autres-photos-13",
          "largeur": 1600,
          "hauteur": 1131
        },
        {
          "fichier": "autres-photos-14",
          "largeur": 1600,
          "hauteur": 1131
        }
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Espace chambre",
      "lit": "2 canapés convertibles",
      "photo": "espace-chambre-1"
    }
  ],
  "description": {
    "intro": [
      "Profitez d'un logement à la DECORATION SOIGNEE pour votre séjour à Avignon.",
      "Bienvenue en plein cœur HISTORIQUE d'Avignon intra-muros, situé place de l’horloge, dans un logement agréable et LUMINEUX, à proximité immédiate du COEUR de ville, des commerces et transports. Vous pourrez découvrir et visiter la ville à pied.",
      "Tout le confort nécessaire se trouve dans l'appartement pour profiter au maximum de votre séjour."
    ],
    "titre": "Le logement",
    "texte": "Emplacement numéro 1 sur Avignon, venez profitez de ce MAGNFIQUE studio AVEC CLIM de 33 m2 ! LUMINEUX avec une BELLE vue donnant sur la SPLENDIDE place de l'Horloge et à quelques pas du Palais des Papes . Idéalement placé au cœur du CENTRE HISTORIQUE d'Avignon, classé au PATRIMOINE MONDIAL de l'Unesco . Ce JOLI STUDIO de 30m², pouvant accueillir jusqu'à 4 convives, entièrement meublé, offre à ses convives espace et tranquillité. DEUX canapés lits très CONFORTABLES. TV ECRAN PLAT pour se détendre devant un bon film. WIFI pour consulter internet à tout moment. FOUR, MICRO-ONDE et PLAQUE DE CUISSON pour jouer les chefs étoilés et savourer la gastronomie provençale. MACHINE à CAFE, BOUILLOIRE et GRILLE PAIN pour prendre des forces lors d'un petit déjeuner complet. MACHINE à LAVER le linge et LAVE VAISSELLE pour un séjour sans contrainte. Une SALLE DE BAIN avec DOUCHE pour se relaxer après une journée intense de visite. KIT DE REPASSAGE pour éviter les robes et chemises froissées. CLIMATISATION pour se rafraîchir en cas de grosses chaleurs. DRAPS et SERVIETTES fournis.",
    "listes": [],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Vues panoramiques",
      "elements": [
        "Vue panoramique sur la ville"
      ]
    },
    {
      "categorie": "Salle de bain",
      "elements": [
        "Sèche-cheveux",
        "Produits de nettoyage",
        "Eau chaude"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Lave-linge (Gratuit) dans le logement",
        "Produits de base",
        "Cintres",
        "Linge de lit",
        "Oreillers et couvertures supplémentaires",
        "Fer à repasser",
        "Étendoir à linge",
        "Espace de rangement pour les vêtements"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Connexion Ethernet",
        "Télévision"
      ]
    },
    {
      "categorie": "Famille",
      "elements": [
        "Lit pour bébé : disponible sur demande",
        "Lit parapluie : disponible sur demande"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Climatisation centrale",
        "Chauffage"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée",
        "Trousse de premiers secours"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi",
        "Routeur wifi portable"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Four à micro-ondes",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Congélateur",
        "Cuisinière à induction",
        "Four",
        "Bouilloire électrique",
        "Cafetière",
        "Verres à vin",
        "Grille-pain",
        "Plaques de cuisson",
        "Table à manger",
        "Café"
      ]
    },
    {
      "categorie": "Caractéristiques de l'emplacement",
      "elements": [
        "Laverie automatique à proximité"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Séjours longue durée autorisés",
        "Arrivée autonome",
        "Boîte à clé sécurisée"
      ]
    }
  ],
  "nonInclus": [],
  "arrivee": "entre 17:00 et 21:00",
  "depart": "avant 11:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "84007000456JH",
  "reglement": [
    "Jusqu'à 4 voyageurs",
    "Pas d'animaux (animaux d'assistance uniquement)",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Calme à respecter de 22:00 à 09:00",
    "Pas de fête ni de soirée",
    "Photographie commerciale autorisée (inclut les tournages à des fins commerciales)",
    "Fermeture à clé au moment du départ"
  ],
  "securite": [
    "Aucun détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "TOUT le logement est mis à disposition des voyageurs.",
    "La GARE d'Avignon - centre se trouve à 850m.",
    "La GARE TGV se trouve à 20 minutes en voiture.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmu475ly1000304jv7zauhaut#reservation"
},
{
  "slug": "le-vernet-lumineux",
  "nom": "Le Vernet Lumineux",
  "lieu": "Avignon intra-muros",
  "accroche": "Un T3 rénové et lumineux au deuxième étage, dans une rue calme d'Avignon intra-muros.",
  "details": [
    "4 voyageurs",
    "2 chambres",
    "2 lits",
    "1 salle de bain"
  ],
  "note": {"valeur": "3,33", "avis": 3, "nouveau": true, "categories": []},
  "photo": {
    "src": "/logements/le-vernet-lumineux/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "Le Vernet Lumineux, Avignon"
  },
  "mosaique": ["salon-1", "chambre-1-1", "cuisine-1", "chambre-2-1", "salle-de-bain-1"],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Chambre 1",
      "photos": [
        {
          "fichier": "chambre-1-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-1-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-1-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Chambre 2",
      "photos": [
        {
          "fichier": "chambre-2-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-2-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-2-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    }
  ],
  "couchages": [],
  "description": {
    "intro": [
      "Bienvenue dans ce charmant T3 entièrement rénové au cœur d’Avignon intra-muros, alliant cachet et modernité. Belle hauteur sous plafond et grande fenêtre lumineuse.",
      "Situé au 2ème étage d’une rue calme intra-muros, vous profitez d’un emplacement privilégié : commerces, restaurants, Les Halles, théâtres et gare SNCF sont accessibles à pied en quelques minutes. Tout se fait facilement sans voiture."
    ],
    "titre": "Le logement",
    "texte": "Appartement chaleureux et confortable, parfait pour découvrir Avignon tout en profitant du calme. Capacité maximale : 4 personnes Une caméra de surveillance est installée à l'intérieur de l'immeuble, pour des raisons de sécurité. Elle ne filme aucun espace privé. Pour les séjours de moyenne durée, un ménage supplémentaire peut être organisé sur demande. Nous serons ravis de vous accueillir pour votre séjour à Avignon.",
    "listes": [
      {
        "titre": "Chambre 1",
        "elements": [
          "1 lit double 140x190 cm",
          "Espace de rangement"
        ]
      },
      {
        "titre": "Chambre 2",
        "elements": [
          "1 lit double 140x190 cm",
          "Espace de rangement",
          "Bureau"
        ]
      },
      {
        "titre": "Linge de maison fourni",
        "elements": [
          "Draps, housse de couette, taies d’oreiller",
          "Serviettes de bain",
          "Tapis de bain",
          "Torchon de cuisine"
        ]
      },
      {
        "titre": "Cuisine équipée",
        "elements": [
          "Plaque de cuisson",
          "Lave-vaisselle",
          "Four",
          "Réfrigérateur",
          "Cafetière (capsules offertes)",
          "Vaisselle et nécessaire pour cuisiner"
        ]
      },
      {
        "titre": "Salle de bain",
        "elements": [
          "Baignoire",
          "WC indépendante"
        ]
      },
      {
        "titre": "Équipements",
        "elements": [
          "WiFi gratuit et illimité",
          "Les frais de ménage incluent également le lavage et le blanchissage du linge.",
          "Seconde climatisation dans le salon"
        ]
      },
      {
        "titre": "Règlement intérieur",
        "elements": [
          "Enlever les chaussures à l'entrée",
          "Résidence calme",
          "Fêtes et soirées interdites",
          "Maximum 4 personnes",
          "Logement non-fumeur",
          "Pas d'animaux",
          "Merci de limiter le bruit après 22h"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Baignoire",
        "Produits de nettoyage",
        "Eau chaude"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Linge de lit"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Télévision"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Ventilateurs portables",
        "Chauffage"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi",
        "Espace de travail dédié"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Four à micro-ondes",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Lave-vaisselle",
        "Four",
        "Plaques de cuisson",
        "Table à manger",
        "Café"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Séjours longue durée autorisés",
        "Ménage disponible pendant le séjour"
      ]
    }
  ],
  "nonInclus": [
    "Lave-linge",
    "Climatisation"
  ],
  "arrivee": "entre 17:00 et 21:00",
  "depart": "avant 11:00",
  "annulation": "Annulation gratuite jusqu'à la veille de l'arrivée, 17:00. Ensuite, toutes les nuits sont remboursées sauf la première.",
  "numeroEnregistrement": "840070033908D",
  "reglement": [
    "Jusqu'à 4 voyageurs",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Calme à respecter de 20:00 à 08:00",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Au cœur d'Avignon intra-muros.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmtv7xdl7000w04lavrqipkw4#reservation"
},
{
  "slug": "l-incontournable",
  "nom": "L'Incontournable",
  "lieu": "Avignon intra-muros",
  "accroche": "Un appartement lumineux sur la place Pie, au cœur d'Avignon, avec deux chambres au calme à l'arrière.",
  "details": [
    "4 voyageurs",
    "2 chambres",
    "2 lits",
    "1 salle de bain"
  ],
  "note": {"valeur": "4,00", "avis": 4, "nouveau": true, "categories": []},
  "photo": {
    "src": "/logements/l-incontournable/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "L'Incontournable, Avignon"
  },
  "mosaique": ["salon-1", "chambre-2-1", "autres-photos-2", "cuisine-1", "chambre-1-1"],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Chambre 1",
      "photos": [
        {
          "fichier": "chambre-1-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-1-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-1-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-1-4",
          "largeur": 1600,
          "hauteur": 1200
        }
      ],
      "equipements": [
        "Lit double"
      ]
    },
    {
      "piece": "Chambre 2",
      "photos": [
        {
          "fichier": "chambre-2-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-2-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-2-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ],
      "equipements": [
        "Lit double"
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1193,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-3",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Chambre 1",
      "lit": "1 lit double",
      "photo": "chambre-1-1"
    },
    {
      "piece": "Chambre 2",
      "lit": "1 lit double",
      "photo": "chambre-2-1"
    }
  ],
  "description": {
    "intro": [
      "Idéalement situé sur la place Pie, au cœur d'Avignon, cet appartement au 2e étage vous plonge dans l'ambiance vivante de la ville : cafés, halles gourmandes et commerces à vos pieds. Très lumineux, il offre un bel espace de vie agréable à tout moment de la journée. Les deux chambres, situées à l'arrière du logement et bien isolées, vous garantissent des nuits parfaitement calmes. Le compromis idéal entre l'animation provençale et le repos, à quelques minutes à pied du Palais des Papes."
    ],
    "titre": "Le logement",
    "texte": "",
    "listes": [
      {
        "titre": "Couchage",
        "elements": [
          "Chambre 1 : 1 lit double 140x190 cm, espace de rangement, ventilateur, bureau, Une partie du plafond d'une chambre est un peu abîmé, mais cela est simplement esthétique.",
          "Chambre 2 : 1 lit double 140x190 cm, espace de rangement ,ventilateur"
        ]
      },
      {
        "titre": "Cuisine équipée",
        "elements": [
          "Plaque de cuisson",
          "Four",
          "Boulloire",
          "Réfrigérateur",
          "Cafetière (capsules offertes)",
          "Vaisselle et tout le nécessaire pour cuisiner"
        ]
      },
      {
        "titre": "Salle de bain",
        "elements": [
          "Douche",
          "WC"
        ]
      },
      {
        "titre": "Linge de maison fourni",
        "elements": [
          "Draps, housse de couette, taies d'oreiller",
          "Serviettes de bain",
          "Tapis de bain",
          "Torchon de cuisine"
        ]
      },
      {
        "titre": "Équipements",
        "elements": [
          "WiFi gratuit et illimité",
          "TV, ventilateur",
          "Ménage, lavage et blanchissage du linge inclus"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Produits de nettoyage",
        "Eau chaude"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Lave-linge",
        "Cintres",
        "Linge de lit",
        "Espace de rangement pour les vêtements"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Télévision"
      ]
    },
    {
      "categorie": "Famille",
      "elements": [
        "Table à langer"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Ventilateurs portables",
        "Chauffage"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi",
        "Espace de travail dédié"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Congélateur",
        "Lave-vaisselle",
        "Four",
        "Bouilloire électrique",
        "Cafetière",
        "Plaques de cuisson",
        "Table à manger",
        "Café"
      ]
    },
    {
      "categorie": "Caractéristiques de l'emplacement",
      "elements": [
        "Laverie automatique à proximité"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement payant à l'extérieur de la propriété"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Séjours longue durée autorisés",
        "Ménage disponible pendant le séjour"
      ]
    }
  ],
  "nonInclus": [
    "Climatisation"
  ],
  "arrivee": "entre 17:00 et 23:00",
  "depart": "avant 11:00",
  "annulation": "Annulation gratuite jusqu'à la veille de l'arrivée, 17:00. Ensuite, toutes les nuits sont remboursées sauf la première.",
  "numeroEnregistrement": "84007003380Y2",
  "reglement": [
    "Jusqu'à 4 voyageurs",
    "Pas d'animaux (animaux d'assistance uniquement)",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Des places de stationnement payantes sont disponibles à proximité immédiate de l’appartement, vous permettant de garer votre véhicule en toute sérénité, notamment le Parking des Halles, situé à environ 3 minutes à pied (≈ 250 m).",
    "Nous vous souhaitons un excellent séjour et espérons que vous profiterez pleinement de cet espace confortable idéalement situé au cœur de la ville d’Avignon.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmthpk9e5000404jvactbdynt#reservation"
},
{
  "slug": "la-bastide",
  "nom": "La Bastide",
  "lieu": "Villeneuve-lès-Avignon",
  "type": "Maison entière",
  "titrePage": "La Bastide — Maison à Villeneuve-lès-Avignon | Réservation directe | Chevalier Conciergerie",
  "accroche": "Une maison lumineuse et climatisée au cœur de Villeneuve-lès-Avignon, avec terrasse et parking, pour quatre voyageurs.",
  "details": [
    "4 voyageurs",
    "2 chambres",
    "2 lits",
    "1 salle de bain"
  ],
  "note": {"valeur": "4,75", "avis": 8, "nouveau": false, "categories": [{"nom": "Propreté", "valeur": "4,6"}, {"nom": "Précision", "valeur": "4,9"}, {"nom": "Arrivée", "valeur": "4,5"}, {"nom": "Communication", "valeur": "4,6"}, {"nom": "Emplacement", "valeur": "4,9"}, {"nom": "Qualité-prix", "valeur": "4,8"}]},
  "photo": {
    "src": "/logements/la-bastide/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "La Bastide, Avignon"
  },
  "mosaique": ["salon-1", "exterieur-1", "espace-repas-1", "chambre-2-1", "salle-de-bain-1"],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-4",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-4",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Espace repas",
      "photos": [
        {
          "fichier": "espace-repas-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-repas-2",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Chambre 1",
      "photos": [
        {
          "fichier": "chambre-1-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "chambre-1-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-1-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-1-4",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "chambre-1-5",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Chambre 2",
      "photos": [
        {
          "fichier": "chambre-2-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-2-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-2-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-2-4",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-2-5",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-4",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-5",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salle-de-bain-6",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Extérieur",
      "photos": [
        {
          "fichier": "exterieur-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "exterieur-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "exterieur-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "exterieur-4",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-4",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-5",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-6",
          "largeur": 1142,
          "hauteur": 1600
        }
      ]
    }
  ],
  "couchages": [],
  "description": {
    "intro": [
      "Au cœur de Villeneuve-lès-Avignon, Cette maison qui allie charme et confort. Une belle luminosité et hauteur sous plafond en pleine nature.",
      "Le matin, votre café sur la terrasse, avant de partir explorer la ville à pied. Le soir, vous rentrez dans un cocon calme, loin du bruit mais à deux pas de l'animation.",
      "Idéal pour une famille, jusqu'à 4 voyageurs."
    ],
    "titre": "Le logement",
    "texte": "Appartement chaleureux et confortable, pensé pour découvrir Villeneuve-lès-Avignon tout en profitant du calme. Capacité maximale : 4 personnes.",
    "listes": [
      {
        "titre": "Couchage",
        "elements": [
          "Chambre 1 : 1 lit double 140x190 cm, espace de rangement",
          "Chambre 2 : 1 lit double 140x190 cm, espace de rangement"
        ]
      },
      {
        "titre": "Cuisine équipée",
        "elements": [
          "Plaque de cuisson",
          "Four",
          "Lave-vaisselle",
          "Réfrigérateur",
          "Cafetière (capsules offertes)",
          "Vaisselle et tout le nécessaire pour cuisiner"
        ]
      },
      {
        "titre": "Salle de bain",
        "elements": [
          "Douche",
          "Sèche-cheveux",
          "WC"
        ]
      },
      {
        "titre": "Linge de maison fourni",
        "elements": [
          "Draps, housse de couette, taies d'oreiller",
          "Serviettes de bain",
          "Tapis de bain",
          "Torchon de cuisine"
        ]
      },
      {
        "titre": "Équipements",
        "elements": [
          "Climatisation salon",
          "Ménage, lavage et blanchissage du linge inclus"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Lave-linge"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Climatisation"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine"
      ]
    },
    {
      "categorie": "Extérieur",
      "elements": [
        "Espace repas en plein air"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement gratuit sur place"
      ]
    }
  ],
  "nonInclus": [
    "Wifi",
    "Télévision",
    "Chauffage"
  ],
  "arrivee": "entre 17:00 et 22:00",
  "depart": "avant 10:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "",
  "reglement": [
    "Jusqu'à 4 voyageurs",
    "Pas d'animaux (animaux d'assistance uniquement)",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Calme à respecter de 17:00 à 09:00",
    "Pas de fête ni de soirée",
    "Aucune photographie commerciale (les tournages à des fins commerciales sont également concernés)"
  ],
  "securite": [
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Emplacement privilégié : Piscine municipal, terrain de tennis, stade de foot accessibles à pied en quelques minutes. Tout se fait sans voiture.",
    "Stationnement : parking privée gratuit sur place.",
    "Arrivée autonome boîte à clés : vous accédez au logement en toute autonomie, à partir de 17h.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmsq8zwsj000104juv2u73rw1#reservation"
},
{
  "slug": "l-intramuros",
  "nom": "L'Intramuros",
  "lieu": "Avignon intra-muros",
  "type": "Appartement entier",
  "titrePage": "L'Intramuros — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un studio rénové et climatisé, au calme dans le centre historique d'Avignon, pour deux voyageurs.",
  "details": [
    "2 voyageurs",
    "Studio",
    "1 lit",
    "1 salle de bain"
  ],
  "note": {"valeur": "4,58", "avis": 12, "nouveau": false, "categories": [{"nom": "Propreté", "valeur": "4,4"}, {"nom": "Précision", "valeur": "4,5"}, {"nom": "Arrivée", "valeur": "4,8"}, {"nom": "Communication", "valeur": "4,8"}, {"nom": "Emplacement", "valeur": "4,8"}, {"nom": "Qualité-prix", "valeur": "4,2"}]},
  "photo": {
    "src": "/logements/l-intramuros/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "L'Intramuros, Avignon"
  },
  "mosaique": ["espace-chambre-1", "cuisine-1", "cuisine-2", "cuisine-3", "espace-repas-1"],
  "pieces": [
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Espace repas",
      "photos": [
        {
          "fichier": "espace-repas-1",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salle-de-bain-4",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Extérieur",
      "photos": [
        {
          "fichier": "exterieur-1",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Espace chambre",
      "photos": [
        {
          "fichier": "espace-chambre-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-chambre-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-chambre-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-4",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-5",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-6",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-7",
          "largeur": 1600,
          "hauteur": 900
        },
        {
          "fichier": "autres-photos-8",
          "largeur": 1600,
          "hauteur": 900
        },
        {
          "fichier": "autres-photos-9",
          "largeur": 1600,
          "hauteur": 900
        },
        {
          "fichier": "autres-photos-10",
          "largeur": 1600,
          "hauteur": 900
        },
        {
          "fichier": "autres-photos-11",
          "largeur": 1600,
          "hauteur": 900
        }
      ]
    }
  ],
  "couchages": [],
  "description": {
    "intro": [
      "Bienvenue dans ce studio chaleureux et fonctionnel, entièrement rénové avec soin pour vous offrir un séjour confortable et agréable. Situé dans un quartier calme et pratique, ce logement combine design moderne, équipements complets et ambiance cosy.",
      "Le logement a reçu quelques petits dégâts récemment au dessus de la porte d’entrée, ce n’est rien de dangereux seulement pas esthétique."
    ],
    "titre": "Le logement",
    "texte": "Coin nuit douillet avec un lit double, literie de qualité et espace séparé par une étagère design. Cuisine entièrement équipée : four, plaques, micro-ondes, machine à café, ustensiles… tout pour cuisiner comme à la maison. Espace repas lumineux avec table ronde et chaises design. Salle de bain élégante avec douche à effet pluie, faïence naturelle, et rangements. Climatisation réversible pour un confort toute l’année. Équipements pratiques : fer à repasser vapeur, vaisselle, rangements, sèche-cheveux. Dans Avignon Intra muros. À quelques minutes à pied des commerces, restaurants et transports. Accès rapide au centre-ville / plage / gare / lieux touristiques. Couples ou solo travelers. Séjours pro ou week-ends détente. Voyageurs cherchant confort, calme et style. Nous restons disponibles tout au long de votre séjour pour vous conseiller et répondre à vos besoins. Ce logement est identique aux photos : ce que vous voyez, c’est ce que vous aurez !",
    "listes": [],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Sèche-cheveux",
        "Eau chaude"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Produits de base",
        "Cintres",
        "Linge de lit",
        "Fer à repasser",
        "Étendoir à linge",
        "Espace de rangement pour les vêtements"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Télévision"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Climatisation",
        "Chauffage"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Four à micro-ondes",
        "Vaisselle et couverts",
        "Mini réfrigérateur",
        "Four",
        "Plaques de cuisson",
        "Table à manger"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement payant sur place"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Clés remises par l'hôte"
      ]
    }
  ],
  "nonInclus": [
    "Lave-linge"
  ],
  "arrivee": "entre 17:00 et 00:00",
  "depart": "avant 10:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "84007000935YC",
  "reglement": [
    "Jusqu'à 2 voyageurs",
    "Pas d'animaux (animaux d'assistance uniquement)",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Calme à respecter de 22:00 à 07:00",
    "Pas de fête ni de soirée",
    "Aucune photographie commerciale (les tournages à des fins commerciales sont également concernés)"
  ],
  "securite": [
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Au cœur d'Avignon intra-muros.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmsq0pa51000104l8rluc0008#reservation"
},
{
  "slug": "le-havre",
  "nom": "Le Havre",
  "lieu": "Avignon intra-muros",
  "type": "Appartement entier",
  "titrePage": "Le Havre — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un appartement climatisé avec patio, au calme en plein hypercentre d'Avignon, pour deux voyageurs.",
  "details": [
    "2 voyageurs",
    "1 chambre",
    "1 lit",
    "1 salle de bain"
  ],
  "note": {"valeur": "", "avis": 0, "nouveau": true, "categories": []},
  "photo": {
    "src": "/logements/le-havre/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "Le Havre, Avignon"
  },
  "mosaique": ["exterieur-2", "chambre-1", "salon-1", "exterieur-1", "espace-repas-1"],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Espace repas",
      "photos": [
        {
          "fichier": "espace-repas-1",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Chambre",
      "photos": [
        {
          "fichier": "chambre-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-2",
          "largeur": 1200,
          "hauteur": 1600
        }
      ],
      "equipements": [
        "Canapé-lit"
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Extérieur",
      "photos": [
        {
          "fichier": "exterieur-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "exterieur-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "exterieur-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Chambre",
      "lit": "1 canapé convertible",
      "photo": "chambre-1"
    }
  ],
  "description": {
    "intro": [
      "Simplifiez-vous la vie dans ce logement paisible et central."
    ],
    "titre": "Le logement",
    "texte": "",
    "listes": [],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Eau chaude"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Produits de base",
        "Cintres",
        "Linge de lit",
        "Espace de rangement pour les vêtements"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Télévision"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Climatisation",
        "Chauffage"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Congélateur",
        "Verres à vin",
        "Plaques de cuisson",
        "Table à manger"
      ]
    },
    {
      "categorie": "Extérieur",
      "elements": [
        "Espace repas en plein air"
      ]
    }
  ],
  "nonInclus": [
    "Lave-linge"
  ],
  "arrivee": "entre 17:00 et 21:00",
  "depart": "",
  "annulation": "Annulation gratuite jusqu'à la veille de l'arrivée, 17:00. Ensuite, toutes les nuits sont remboursées sauf la première.",
  "numeroEnregistrement": "840070033693V",
  "reglement": [
    "Jusqu'à 2 voyageurs",
    "Pas d'animaux (animaux d'assistance uniquement)",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Calme à respecter de 22:00 à 08:00",
    "Pas de fête ni de soirée",
    "Aucune photographie commerciale (les tournages à des fins commerciales sont également concernés)"
  ],
  "securite": [
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Au cœur d'Avignon intra-muros.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmt79uy5z000604jsv3zr9gth#reservation"
},
{
  "slug": "la-coulisse",
  "nom": "La Coulisse",
  "lieu": "Avignon intra-muros",
  "type": "Appartement entier",
  "titrePage": "La Coulisse — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un studio rénové et lumineux en rez-de-chaussée, dans une rue calme du cœur d'Avignon, pour deux voyageurs.",
  "details": [
    "2 voyageurs",
    "1 chambre",
    "1 lit",
    "1 salle de bain"
  ],
  "note": {"valeur": "4,88", "avis": 8, "nouveau": false, "categories": [{"nom": "Propreté", "valeur": "4,8"}, {"nom": "Précision", "valeur": "4,6"}, {"nom": "Arrivée", "valeur": "5,0"}, {"nom": "Communication", "valeur": "4,8"}, {"nom": "Emplacement", "valeur": "4,9"}, {"nom": "Qualité-prix", "valeur": "4,8"}]},
  "photo": {
    "src": "/logements/la-coulisse/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "La Coulisse, Avignon"
  },
  "mosaique": ["chambre-1", "espace-repas-1", "cuisine-1", "exterieur-1", "chambre-2"],
  "pieces": [
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "cuisine-4",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-5",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Espace repas",
      "photos": [
        {
          "fichier": "espace-repas-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "espace-repas-2",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Chambre",
      "photos": [
        {
          "fichier": "chambre-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-2",
          "largeur": 1600,
          "hauteur": 747
        },
        {
          "fichier": "chambre-3",
          "largeur": 1600,
          "hauteur": 1212
        },
        {
          "fichier": "chambre-4",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-4",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-5",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Extérieur",
      "photos": [
        {
          "fichier": "exterieur-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "exterieur-2",
          "largeur": 720,
          "hauteur": 1600
        },
        {
          "fichier": "exterieur-3",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "exterieur-4",
          "largeur": 721,
          "hauteur": 1600
        },
        {
          "fichier": "exterieur-5",
          "largeur": 1600,
          "hauteur": 721
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1600,
          "hauteur": 1151
        },
        {
          "fichier": "autres-photos-3",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-4",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    }
  ],
  "couchages": [],
  "description": {
    "intro": [
      "Charmant studio entièrement rénové il y a 2 ans, alliant cachet et modernité, baigné de lumière grâce à sa grande fenêtre.",
      "Au rez-de-chaussée d'une rue calme intra-muros, en plein cœur d'Avignon : commerces, restaurants, Palais des Papes et théâtres à quelques minutes à pied. Tout se fait sans voiture.",
      "Un cocon lumineux pour découvrir Avignon et vivre le Festival au plus près !"
    ],
    "titre": "Le logement",
    "texte": "Appartement chaleureux et confortable, parfait pour découvrir Avignon tout en profitant du calme. Capacité maximale : 2 personnes Une caméra de surveillance est installée à l'intérieur de l'immeuble, pour des raisons de sécurité. Elle ne filme aucun espace privé. Pour les séjours de moyenne durée, un ménage supplémentaire peut être organisé sur demande. Nous serons ravis de vous accueillir pour votre séjour à Avignon.",
    "listes": [
      {
        "titre": "Couchage",
        "elements": [
          "1 lit double 160x190 cm"
        ]
      },
      {
        "titre": "Linge de maison fourni",
        "elements": [
          "Draps, housse de couette, taies d’oreiller",
          "Serviettes de bain",
          "Tapis de bain",
          "Torchon de cuisine"
        ]
      },
      {
        "titre": "Cuisine équipée",
        "elements": [
          "Plaque de cuisson",
          "Micro-ondes/Four",
          "Réfrigérateur",
          "Cafetière (capsules offertes)",
          "Vaisselle et nécessaire pour cuisiner"
        ]
      },
      {
        "titre": "Salle de bain",
        "elements": [
          "Douche",
          "gel douche fournis"
        ]
      },
      {
        "titre": "Équipements",
        "elements": [
          "WiFi gratuit et illimité",
          "TV avec accès Netflix",
          "Les frais de ménage incluent également le lavage et le blanchissage du linge."
        ]
      },
      {
        "titre": "Règlement intérieur",
        "elements": [
          "Résidence calme",
          "Fêtes et soirées interdites",
          "Maximum 2 personnes",
          "Logement non-fumeur",
          "Merci de limiter le bruit après 22h"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Produits de nettoyage",
        "Eau chaude",
        "Gel douche"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Linge de lit",
        "Fer à repasser",
        "Espace de rangement pour les vêtements"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Télévision"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Climatisation",
        "Ventilateur au plafond",
        "Chauffage"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi",
        "Espace de travail dédié"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Four à micro-ondes",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Bouilloire électrique",
        "Cafetière",
        "Verres à vin",
        "Plaques de cuisson",
        "Table à manger",
        "Café"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement payant sur place"
      ]
    }
  ],
  "nonInclus": [
    "Lave-linge"
  ],
  "arrivee": "entre 17:00 et 00:00",
  "depart": "avant 10:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "840070026342F",
  "reglement": [
    "Jusqu'à 2 voyageurs",
    "Pas d'animaux (animaux d'assistance uniquement)",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Au cœur d'Avignon intra-muros.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmsq4ydh2000x04lc33zm5zjb#reservation"
},
{
  "slug": "le-central",
  "nom": "Le Central",
  "lieu": "Avignon centre-ville",
  "type": "Appartement entier",
  "titrePage": "Le Central — Appartement à Avignon centre-ville | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un studio confortable en centre-ville d'Avignon, près des commerces et des théâtres, avec navette parking, pour deux voyageurs.",
  "details": [
    "2 voyageurs",
    "Studio",
    "1 lit",
    "1 salle de bain"
  ],
  "note": {"valeur": "4,70", "avis": 50, "nouveau": false, "categories": [{"nom": "Propreté", "valeur": "4,7"}, {"nom": "Précision", "valeur": "4,8"}, {"nom": "Arrivée", "valeur": "4,9"}, {"nom": "Communication", "valeur": "4,9"}, {"nom": "Emplacement", "valeur": "4,9"}, {"nom": "Qualité-prix", "valeur": "4,6"}]},
  "photo": {
    "src": "/logements/le-central/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "Le Central, Avignon"
  },
  "mosaique": ["espace-chambre-1", "espace-de-vie-1", "cuisine-1", "salle-de-bain-2", "espace-repas-1"],
  "pieces": [
    {
      "piece": "Espace de vie",
      "photos": [
        {
          "fichier": "espace-de-vie-1",
          "largeur": 1600,
          "hauteur": 1200
        }
      ],
      "equipements": [
        "Chauffage",
        "Télévision"
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ],
      "equipements": [
        "Bouilloire électrique",
        "Cafetière",
        "Café",
        "Four",
        "Plaques de cuisson",
        "Mini réfrigérateur",
        "Vaisselle et couverts",
        "Verres à vin",
        "Tout le nécessaire pour cuisiner"
      ]
    },
    {
      "piece": "Espace repas",
      "photos": [
        {
          "fichier": "espace-repas-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-repas-2",
          "largeur": 1200,
          "hauteur": 1600
        }
      ],
      "equipements": [
        "Chauffage",
        "Table à manger",
        "Verres à vin"
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1200,
          "hauteur": 1600
        }
      ],
      "equipements": [
        "Eau chaude",
        "Gel douche",
        "Produits de nettoyage"
      ]
    },
    {
      "piece": "Espace chambre",
      "photos": [
        {
          "fichier": "espace-chambre-1",
          "largeur": 1600,
          "hauteur": 1200
        }
      ],
      "equipements": [
        "Lit double",
        "Cintres",
        "Linge de lit",
        "Détecteur de fumée",
        "Espace de rangement pour les vêtements",
        "Télévision",
        "Ventilateurs portables"
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1600,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-3",
          "largeur": 1600,
          "hauteur": 844
        }
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Espace chambre",
      "lit": "1 lit double",
      "photo": "espace-chambre-1"
    }
  ],
  "description": {
    "intro": [
      "Bienvenue au cœur de la ville d'Avignon !",
      "Ce studio confortable est l'endroit idéal pour votre séjour dans cette charmante ville historique.",
      "Situé à proximité des commerces et théâtres, vous pourrez profiter pleinement de tout ce que le centre ville d'Avignon a à offrir,",
      "En train : La gare centre d'Avignon est à seulement 700 mètres,",
      "En voiture : Vous pourrez vous garer au PARKING RELAIS DES ITALIENS, la navette vous déposera à quelques pas de votre studio ! ( GRATUIT )"
    ],
    "titre": "Le logement",
    "texte": "Le studio est équipé avec tout le nécessaire pour votre séjour à Avignon ; Il est doté d'une TV ( chaîne TNT ) , d'une cuisine équipée , d'un LIT CONFORTABLE dissimulé dans une armoire pratique d'utilisation, et d'une agréable salle d'eau avec WC et gel douche à votre disposition. Le linge de lit et serviettes de toilettes sont fournis. Café et thé offerts pour votre arrivée Au plaisir de vous recevoir !",
    "listes": [],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Produits de nettoyage",
        "Savon pour le corps",
        "Eau chaude",
        "Gel douche"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Produits de base",
        "Cintres",
        "Linge de lit",
        "Espace de rangement pour les vêtements : placard"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Télévision"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Ventilateurs portables",
        "Chauffage radiant"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Caméras de surveillance extérieures présentes sur place",
        "Détecteur de fumée",
        "Trousse de premiers secours"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Mini réfrigérateur",
        "Four Candy",
        "Bouilloire électrique",
        "Cafetière : machine à expresso",
        "Verres à vin",
        "Plaques de cuisson",
        "Table à manger",
        "Café"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement payant sur place"
      ]
    }
  ],
  "nonInclus": [
    "Wifi",
    "Lave-linge",
    "Climatisation"
  ],
  "arrivee": "entre 17:00 et 00:00",
  "depart": "avant 11:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "840070007196V",
  "reglement": [
    "Jusqu'à 2 voyageurs",
    "Pas d'animaux (animaux d'assistance uniquement)",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Caméras de surveillance extérieures présentes sur place",
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Au cœur d'Avignon intra-muros.",
    "Les voyageurs qui ont séjourné ici au cours de la dernière année ont adoré l'emplacement.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmsq5c1x0001l04lcvm2h2pz5#reservation"
},
{
  "slug": "la-scene",
  "nom": "La Scène",
  "lieu": "Avignon intra-muros",
  "type": "Appartement entier",
  "titrePage": "La Scène — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un studio lumineux et rénové, avec poutres apparentes et vue sur les toits, en plein cœur d'Avignon, pour deux voyageurs.",
  "details": [
    "2 voyageurs",
    "Studio",
    "1 lit",
    "1 salle de bain"
  ],
  "note": {"valeur": "4,36", "avis": 11, "nouveau": false, "categories": [{"nom": "Propreté", "valeur": "4,4"}, {"nom": "Précision", "valeur": "4,6"}, {"nom": "Arrivée", "valeur": "4,9"}, {"nom": "Communication", "valeur": "5,0"}, {"nom": "Emplacement", "valeur": "4,8"}, {"nom": "Qualité-prix", "valeur": "4,4"}]},
  "photo": {
    "src": "/logements/la-scene/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "La Scène, Avignon"
  },
  "mosaique": ["espace-chambre-2", "espace-chambre-1", "espace-repas-1", "espace-repas-3", "espace-chambre-3"],
  "pieces": [
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Espace repas",
      "photos": [
        {
          "fichier": "espace-repas-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-repas-2",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "espace-repas-3",
          "largeur": 1131,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1131,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Extérieur",
      "photos": [
        {
          "fichier": "exterieur-1",
          "largeur": 1600,
          "hauteur": 900
        },
        {
          "fichier": "exterieur-2",
          "largeur": 1600,
          "hauteur": 900
        },
        {
          "fichier": "exterieur-3",
          "largeur": 1600,
          "hauteur": 900
        },
        {
          "fichier": "exterieur-4",
          "largeur": 1600,
          "hauteur": 900
        },
        {
          "fichier": "exterieur-5",
          "largeur": 1600,
          "hauteur": 900
        }
      ]
    },
    {
      "piece": "Espace chambre",
      "photos": [
        {
          "fichier": "espace-chambre-1",
          "largeur": 1600,
          "hauteur": 1168
        },
        {
          "fichier": "espace-chambre-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "espace-chambre-3",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-3",
          "largeur": 1600,
          "hauteur": 1202
        }
      ]
    }
  ],
  "couchages": [],
  "description": {
    "intro": [
      "Bienvenue dans ce charmant studio entièrement rénové au cœur d’Avignon intra-muros, alliant cachet et modernité. Poutres apparentes, belle hauteur sous plafond et grande fenêtre lumineuse avec vue sur les toits et les pierres anciennes.",
      "Situé au 2ème étage d’une rue calme intra-muros, vous profitez d’un emplacement privilégié : commerces, restaurants, Les Halles, théâtres et gare SNCF sont accessibles à pied en quelques minutes. Tout se fait facilement sans voiture."
    ],
    "titre": "Le logement",
    "texte": "Appartement chaleureux et confortable, parfait pour découvrir Avignon tout en profitant du calme. Capacité maximale : 2 personnes Une caméra de surveillance est installée à l'intérieur de l'immeuble, pour des raisons de sécurité. Elle ne filme aucun espace privé. Pour les séjours de moyenne durée, un ménage supplémentaire peut être organisé sur demande. Nous serons ravis de vous accueillir pour votre séjour à Avignon.",
    "listes": [
      {
        "titre": "Couchage",
        "elements": [
          "1 lit double 140x190 cm",
          "Espace de rangement"
        ]
      },
      {
        "titre": "Linge de maison fourni",
        "elements": [
          "Draps, housse de couette, taies d’oreiller",
          "Serviettes de bain",
          "Tapis de bain",
          "Torchon de cuisine"
        ]
      },
      {
        "titre": "Cuisine équipée",
        "elements": [
          "Plaque de cuisson",
          "Micro-ondes",
          "Réfrigérateur",
          "Cafetière (capsules offertes)",
          "Vaisselle et nécessaire pour cuisiner"
        ]
      },
      {
        "titre": "Salle de bain",
        "elements": [
          "Douche",
          "Shampoing et gel douche fournis"
        ]
      },
      {
        "titre": "Équipements",
        "elements": [
          "WiFi gratuit et illimité",
          "TV avec accès Netflix",
          "Les frais de ménage incluent également le lavage et le blanchissage du linge."
        ]
      },
      {
        "titre": "Règlement intérieur",
        "elements": [
          "Résidence calme",
          "Fêtes et soirées interdites",
          "Maximum 2 personnes",
          "Logement non-fumeur",
          "Merci de limiter le bruit après 22h"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Produits de nettoyage",
        "Shampoing",
        "Savon pour le corps",
        "Eau chaude",
        "Gel douche"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Produits de base",
        "Linge de lit",
        "Oreillers et couvertures supplémentaires",
        "Espace de rangement pour les vêtements"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Télévision"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Chauffage"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Four à micro-ondes",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Cafetière",
        "Verres à vin",
        "Plaques de cuisson",
        "Café"
      ]
    },
    {
      "categorie": "Caractéristiques de l'emplacement",
      "elements": [
        "Entrée privée"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement payant sur place"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Ménage disponible pendant le séjour"
      ]
    }
  ],
  "nonInclus": [
    "Lave-linge",
    "Climatisation"
  ],
  "arrivee": "à partir de 17:00",
  "depart": "",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "84007000810O7",
  "reglement": [
    "Jusqu'à 2 voyageurs",
    "Pas d'animaux (animaux d'assistance uniquement)",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Des places de stationnement payantes sont disponibles à proximité immédiate de l’appartement, vous permettant de garer votre véhicule en toute sérénité, notamment le Parking des Halles, situé à environ 3 minutes à pied (≈ 250 m).",
    "Nous vous souhaitons un excellent séjour et espérons que vous profiterez pleinement de cet espace confortable idéalement situé au cœur de la ville d’Avignon.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmsp0kd6k000204jsryzsezua#reservation"
},
{
  "slug": "le-cocon",
  "nom": "Le Cocon d'Intramuros",
  "lieu": "Avignon intra-muros",
  "type": "Appartement entier",
  "titrePage": "Le Cocon d'Intramuros — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un studio climatisé et entièrement équipé au cœur du centre historique d'Avignon, pour deux voyageurs.",
  "details": [
    "2 voyageurs",
    "Studio",
    "1 lit",
    "1 salle de bain"
  ],
  "note": {"valeur": "4,50", "avis": 4, "nouveau": true, "categories": []},
  "photo": {
    "src": "/logements/le-cocon/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "Le Cocon d'Intramuros, Avignon"
  },
  "mosaique": ["espace-chambre-4", "espace-chambre-2", "espace-chambre-3", "espace-repas-1", "cuisine-1"],
  "pieces": [
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Espace repas",
      "photos": [
        {
          "fichier": "espace-repas-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-repas-2",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Espace chambre",
      "photos": [
        {
          "fichier": "espace-chambre-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "espace-chambre-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-chambre-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-chambre-4",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-chambre-5",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-chambre-6",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    }
  ],
  "couchages": [],
  "description": {
    "intro": [
      "Bienvenue au Cocon d’Intramuros !",
      "Séjournez dans un studio climatisé et entièrement équipé, idéal pour 2 voyageurs, au cœur du centre historique d’Avignon.",
      "À pied : Palais des Papes, Pont Saint-Bénézet, Halles et théâtres du Festival d’Avignon.",
      "Gare d’Avignon Centre à pied. Parking Relais des Italiens + navette gratuite.",
      "Idéal pour profiter du Festival d’Avignon.",
      "Au plaisir de vous accueillir !"
    ],
    "titre": "Le logement",
    "texte": "Appartement chaleureux et confortable, pensé pour découvrir Avignon tout en profitant du calme. Capacité maximale : 2 personnes.",
    "listes": [
      {
        "titre": "Couchage",
        "elements": [
          "Chambre 1 : 1 lit double 140x190 cm, espace de rangement"
        ]
      },
      {
        "titre": "Cuisine équipée",
        "elements": [
          "Plaque de cuisson",
          "Réfrigérateur",
          "Vaisselle et tout le nécessaire pour cuisiner",
          "micro-ondes"
        ]
      },
      {
        "titre": "Salle de bain",
        "elements": [
          "Douche",
          "WC"
        ]
      },
      {
        "titre": "Linge de maison fourni",
        "elements": [
          "Draps, housse de couette, taies d'oreiller",
          "Serviettes de bain",
          "Tapis de bain",
          "Torchon de cuisine"
        ]
      },
      {
        "titre": "Équipements",
        "elements": [
          "WiFi gratuit et illimité",
          "Climatisation",
          "TV",
          "Netflix",
          "Ménage, lavage et blanchissage du linge inclus"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Produits de nettoyage",
        "Eau chaude"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Linge de lit"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Télévision"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Climatisation",
        "Chauffage"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Four à micro-ondes",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Plaques de cuisson",
        "Table à manger"
      ]
    },
    {
      "categorie": "Caractéristiques de l'emplacement",
      "elements": [
        "Entrée privée",
        "Laverie automatique à proximité"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement payant à l'extérieur de la propriété"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Ménage disponible pendant le séjour"
      ]
    }
  ],
  "nonInclus": [
    "Lave-linge"
  ],
  "arrivee": "entre 17:00 et 21:00",
  "depart": "avant 11:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "84007003034FZ",
  "reglement": [
    "Jusqu'à 2 voyageurs",
    "Pas d'animaux (animaux d'assistance uniquement)",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Calme à respecter de 22:00 à 07:00",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Logement au rez-de-chaussée d'une rue calme d'Avignon. Emplacement privilégié : commerces, restaurants, théâtres et gare SNCF accessibles à pied en quelques minutes. Tout se fait sans voiture.",
    "Stationnement : parking payant à proximité (Parking les Halles)",
    "Arrivée autonome [boîte à clés ] : vous accédez au logement en toute autonomie, à partir de 17h.",
    "Au cours de la dernière année, 100 % des voyageurs ont attribué 5 étoiles à l'emplacement du logement.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmsq4m6hq000104lclqieigtl#reservation"
},
{
  "slug": "le-saint-charles",
  "coupDeCoeur": true,
  "nom": "Le Saint-Charles",
  "lieu": "Avignon intra-muros",
  "type": "Appartement entier",
  "titrePage": "Le Saint-Charles — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un appartement de trois chambres et deux salles d'eau dans les remparts d'Avignon, ouvert sur un jardin arboré, climatisé, pour six voyageurs.",
  "details": [
    "6 voyageurs",
    "3 chambres",
    "3 lits",
    "2 salles de bain"
  ],
  "note": {
    "valeur": "4,93",
    "avis": 44,
    "nouveau": false,
    "categories": [
      {
        "nom": "Propreté",
        "valeur": "4,9"
      },
      {
        "nom": "Précision",
        "valeur": "4,9"
      },
      {
        "nom": "Arrivée",
        "valeur": "5,0"
      },
      {
        "nom": "Communication",
        "valeur": "5,0"
      },
      {
        "nom": "Emplacement",
        "valeur": "5,0"
      },
      {
        "nom": "Qualité-prix",
        "valeur": "4,8"
      }
    ]
  },
  "photo": {
    "src": "/logements/le-saint-charles/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "Le Saint-Charles, Avignon"
  },
  "mosaique": [
    "salon-1",
    "chambre-3-1",
    "chambre-2-5",
    "cuisine-1",
    "espace-repas-2"
  ],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-1",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "salon-2",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "salon-3",
          "largeur": 1600,
          "hauteur": 1195
        }
      ],
      "equipements": [
        "Climatisation",
        "Télévision",
        "Livres et de quoi lire",
        "Wifi"
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "cuisine-4",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "cuisine-5",
          "largeur": 1195,
          "hauteur": 1600
        }
      ],
      "equipements": [
        "Réfrigérateur",
        "Four",
        "Four à micro-ondes",
        "Lave-vaisselle",
        "Bouilloire électrique",
        "Cafetière",
        "Grille-pain",
        "Plaques de cuisson",
        "Cuisinière",
        "Vaisselle et couverts",
        "Tout le nécessaire pour cuisiner",
        "Verres à vin"
      ]
    },
    {
      "piece": "Espace repas",
      "photos": [
        {
          "fichier": "espace-repas-1",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "espace-repas-2",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "espace-repas-3",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "espace-repas-4",
          "largeur": 1600,
          "hauteur": 1195
        }
      ],
      "equipements": [
        "Table à manger",
        "Climatisation"
      ]
    },
    {
      "piece": "Chambre 1",
      "photos": [
        {
          "fichier": "chambre-1-1",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "chambre-1-2",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "chambre-1-3",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "chambre-1-4",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "chambre-1-5",
          "largeur": 1600,
          "hauteur": 1195
        }
      ],
      "equipements": [
        "Lit double",
        "Chauffage",
        "Cintres",
        "Espace de rangement pour les vêtements",
        "Linge de lit"
      ]
    },
    {
      "piece": "Chambre 2",
      "photos": [
        {
          "fichier": "chambre-2-1",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "chambre-2-2",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "chambre-2-3",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "chambre-2-4",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "chambre-2-5",
          "largeur": 1600,
          "hauteur": 1195
        }
      ],
      "equipements": [
        "Lit double",
        "Chauffage",
        "Cintres",
        "Espace de rangement pour les vêtements",
        "Linge de lit"
      ]
    },
    {
      "piece": "Chambre 3",
      "photos": [
        {
          "fichier": "chambre-3-1",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "chambre-3-2",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "chambre-3-3",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "chambre-3-4",
          "largeur": 1195,
          "hauteur": 1600
        },
        {
          "fichier": "chambre-3-5",
          "largeur": 1600,
          "hauteur": 1200
        }
      ],
      "equipements": [
        "Lit double",
        "Chauffage",
        "Cintres",
        "Espace de rangement pour les vêtements",
        "Linge de lit",
        "Espace de travail dédié"
      ]
    },
    {
      "piece": "Salle de bains entière 1",
      "photos": [
        {
          "fichier": "salle-de-bains-entiere-1-1",
          "largeur": 1195,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bains-entiere-1-2",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "salle-de-bains-entiere-1-3",
          "largeur": 1195,
          "hauteur": 1600
        }
      ],
      "equipements": [
        "Eau chaude",
        "Produits de base"
      ]
    },
    {
      "piece": "Salle de bains entière 2",
      "photos": [
        {
          "fichier": "salle-de-bains-entiere-2-1",
          "largeur": 1600,
          "hauteur": 1195
        },
        {
          "fichier": "salle-de-bains-entiere-2-2",
          "largeur": 1195,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bains-entiere-2-3",
          "largeur": 1195,
          "hauteur": 1600
        }
      ],
      "equipements": [
        "Eau chaude",
        "Produits de base"
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Chambre 1",
      "lit": "1 lit double",
      "photo": "chambre-1-1"
    },
    {
      "piece": "Chambre 2",
      "lit": "1 lit double",
      "photo": "chambre-2-1"
    },
    {
      "piece": "Chambre 3",
      "lit": "1 lit double",
      "photo": "chambre-3-1"
    }
  ],
  "description": {
    "intro": [
      "Le Saint-Charles est un appartement de 3 chambres et 2 salles d'eau, au rez-de-chaussée d'une résidence sécurisée dans les remparts d'Avignon. Le séjour s'ouvre par une grande baie vitrée sur le jardin arboré de la résidence : vous êtes au calme, à 2 minutes de la rue de la République. Salon climatisé, cuisine équipée, table pour 6, wifi et TV connectée. Gare Avignon-Centre à 6 min à pied, Palais des Papes à 10 min. Idéal pour une famille ou un groupe d'amis jusqu'à 6 personnes."
    ],
    "titre": "Le logement",
    "texte": "L'appartement accueille jusqu'à 6 personnes, avec trois chambres séparées et deux salles d'eau.",
    "listes": [
      {
        "titre": "Le séjour",
        "elements": [
          "Grande baie vitrée sur le jardin arboré de la résidence",
          "Canapé, deux fauteuils et TV connectée",
          "Climatisation",
          "Grande table pour 6"
        ]
      },
      {
        "titre": "La cuisine (ouverte sur le séjour)",
        "elements": [
          "Plaque à induction, four, hotte, réfrigérateur, lave-vaisselle, micro-ondes",
          "Cafetière filtre, machine à café à capsules, bouilloire, grille-pain",
          "Vaisselle, ustensiles, huile, sel et poivre"
        ]
      },
      {
        "titre": "Les chambres",
        "elements": [
          "Chambre 1 : lit double, penderie, fenêtre sur la verdure",
          "Chambre 2 : lit double, penderie et salle d'eau privative attenante",
          "Chambre 3 : lit double, bureau, penderie et miroir sur pied"
        ]
      },
      {
        "titre": "Les salles d'eau",
        "elements": [
          "Salle d'eau 1 : douche à effet pluie, vasque, WC",
          "Salle d'eau 2 (attenante à la chambre 2) : douche à effet pluie, vasque"
        ]
      },
      {
        "titre": "Linge et entretien",
        "elements": [
          "Draps et serviettes fournis",
          "Lave-linge, fer à repasser, sèche-cheveux",
          "Chauffage et ventilateurs d'appoint",
          "Wifi dans tout l'appartement"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Vues panoramiques",
      "elements": [
        "Vue sur le jardin"
      ]
    },
    {
      "categorie": "Salle de bain",
      "elements": [
        "Sèche-cheveux",
        "Produits de nettoyage",
        "Eau chaude"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Lave-linge",
        "Produits de base",
        "Cintres",
        "Linge de lit",
        "Fer à repasser",
        "Espace de rangement pour les vêtements : armoire"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "TV HD avec Netflix",
        "Livres et de quoi lire"
      ]
    },
    {
      "categorie": "Famille",
      "elements": [
        "Lit parapluie : disponible sur demande"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Climatisation : système split sans évacuation",
        "Ventilateurs portables",
        "Chauffage"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi",
        "Espace de travail dédié"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Four à micro-ondes",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Lave-vaisselle",
        "Cuisinière à induction Other",
        "Four",
        "Bouilloire électrique",
        "Cafetière : cafetière filtre",
        "Verres à vin",
        "Grille-pain",
        "Plaques de cuisson",
        "Table à manger"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement payant dans la rue",
        "Logement de plain-pied"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Clés remises par l'hôte"
      ]
    }
  ],
  "nonInclus": [],
  "arrivee": "entre 17:00 et 21:00",
  "depart": "avant 11:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "84007001855NJ",
  "reglement": [
    "Jusqu'à 6 voyageurs",
    "Pas d'animaux",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Aucun détecteur de monoxyde de carbone",
    "Détecteur de fumée installé",
    "Pas d'espace de stationnement sur place"
  ],
  "quartier": [
    "Vous disposez de l'appartement en entier, au rez-de-chaussée d'une résidence fermée et sécurisée.",
    "Arrivée entre 17 h et 21 h : nous vous accueillons sur place pour vous remettre les clés et vous montrer l'appartement. Départ avant 11 h.",
    "Une arrivée plus tôt ou un départ plus tard sont possibles selon les disponibilités : demandez-nous par message.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmwyttwdw000208jpasvo9ynx#reservation"
},
{
  "slug": "le-paul-sain",
  "nom": "Le Paul-Saïn",
  "lieu": "Avignon intra-muros",
  "type": "Appartement entier",
  "titrePage": "Le Paul-Saïn — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un appartement de deux chambres climatisées entre les Halles et la place des Carmes, à huit minutes à pied du Palais des Papes, pour quatre voyageurs.",
  "details": [
    "4 voyageurs",
    "2 chambres",
    "2 lits",
    "1 salle de bain"
  ],
  "note": {
    "valeur": "",
    "avis": 0,
    "nouveau": true,
    "categories": []
  },
  "photo": {
    "src": "/logements/le-paul-sain/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "Le Paul-Saïn, Avignon"
  },
  "mosaique": [
    "espace-repas-2",
    "chambre-2-1",
    "espace-repas-3",
    "salon-1",
    "cuisine-1"
  ],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-1",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "salon-2",
          "largeur": 1600,
          "hauteur": 1194
        }
      ],
      "equipements": [
        "Climatisation",
        "Télévision"
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1194,
          "hauteur": 1600
        },
        {
          "fichier": "cuisine-4",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "cuisine-5",
          "largeur": 1600,
          "hauteur": 1194
        }
      ],
      "equipements": [
        "Bouilloire électrique",
        "Cafetière",
        "Four",
        "Four à micro-ondes",
        "Plaques de cuisson",
        "Réfrigérateur",
        "Vaisselle et couverts"
      ]
    },
    {
      "piece": "Espace repas",
      "photos": [
        {
          "fichier": "espace-repas-1",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "espace-repas-2",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "espace-repas-3",
          "largeur": 1600,
          "hauteur": 1194
        }
      ],
      "equipements": [
        "Table à manger",
        "Climatisation"
      ]
    },
    {
      "piece": "Chambre 1",
      "photos": [
        {
          "fichier": "chambre-1-1",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "chambre-1-2",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "chambre-1-3",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "chambre-1-4",
          "largeur": 1600,
          "hauteur": 1194
        }
      ],
      "equipements": [
        "Lit double",
        "Climatisation",
        "Espace de rangement pour les vêtements",
        "Linge de lit"
      ]
    },
    {
      "piece": "Chambre 2",
      "photos": [
        {
          "fichier": "chambre-2-1",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "chambre-2-2",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "chambre-2-3",
          "largeur": 1600,
          "hauteur": 1194
        }
      ],
      "equipements": [
        "Lit double",
        "Climatisation",
        "Espace de rangement pour les vêtements",
        "Linge de lit"
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1194,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1194,
          "hauteur": 1600
        }
      ],
      "equipements": [
        "Eau chaude"
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Chambre 1",
      "lit": "1 lit double",
      "photo": "chambre-1-1"
    },
    {
      "piece": "Chambre 2",
      "lit": "1 lit double",
      "photo": "chambre-2-1"
    }
  ],
  "description": {
    "intro": [
      "Le Paul-Saïn est un appartement de 2 chambres au cœur de l'intra-muros, entre les Halles et la place des Carmes. Les deux chambres ont un lit double, une grande penderie et la climatisation, tout comme le séjour. Cuisine équipée séparée, salle d'eau avec douche à l'italienne, wifi et TV avec Netflix. À pied : les Halles à 4 min, le Palais des Papes à 8 min, la gare Avignon-Centre à 15 min. Idéal pour 4 voyageurs, en famille ou entre amis."
    ],
    "titre": "Le logement",
    "texte": "L'appartement accueille jusqu'à 4 personnes, avec deux chambres séparées.",
    "listes": [
      {
        "titre": "Le séjour",
        "elements": [
          "Canapé, table basse et TV avec Netflix",
          "Table ronde pour 4",
          "Climatisation",
          "Grand placard de rangement"
        ]
      },
      {
        "titre": "La cuisine (séparée)",
        "elements": [
          "Plaque à induction, four, micro-ondes, hotte, réfrigérateur",
          "Machine à café à capsules, bouilloire"
        ]
      },
      {
        "titre": "Les chambres",
        "elements": [
          "Chambre 1 : lit double, grande penderie, climatisation",
          "Chambre 2 : lit double, grande penderie, climatisation"
        ]
      },
      {
        "titre": "La salle d'eau",
        "elements": [
          "Douche à l'italienne, vasque, miroir lumineux"
        ]
      },
      {
        "titre": "Linge et confort",
        "elements": [
          "Draps et serviettes fournis",
          "Wifi et chauffage"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Eau chaude"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Produits de base",
        "Linge de lit",
        "Espace de rangement pour les vêtements"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "TV HD avec Netflix"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Climatisation : système split sans évacuation",
        "Chauffage"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Four à micro-ondes",
        "Vaisselle et couverts",
        "Four",
        "Bouilloire électrique",
        "Cafetière",
        "Plaques de cuisson",
        "Table à manger"
      ]
    }
  ],
  "nonInclus": [
    "Lave-linge"
  ],
  "arrivee": "à partir de 15:00",
  "depart": "",
  "annulation": "Annulation gratuite jusqu'à la veille de l'arrivée, 17:00. Ensuite, toutes les nuits sont remboursées sauf la première.",
  "numeroEnregistrement": "8400700342426",
  "reglement": [
    "Jusqu'à 4 voyageurs"
  ],
  "securite": [
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Aucune indication de la présence d'un détecteur de fumée"
  ],
  "quartier": [
    "Vous disposez de l'appartement en entier : rien n'est partagé avec d'autres voyageurs.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmx3spchm000608jph5rc0p71#reservation"
},
{
  "slug": "le-belvedere",
  "nom": "Le Belvédère des Papes",
  "lieu": "Avignon intra-muros",
  "type": "Appartement entier",
  "titrePage": "Le Belvédère des Papes — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un studio climatisé dans l'intra-muros, avec une terrasse qui donne sur le Palais des Papes, pour deux voyageurs.",
  "details": [
    "2 voyageurs",
    "Studio",
    "1 lit",
    "1 salle de bain"
  ],
  "note": {
    "valeur": "",
    "avis": 0,
    "nouveau": true,
    "categories": []
  },
  "photo": {
    "src": "/logements/le-belvedere/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "Le Belvédère des Papes, Avignon"
  },
  "mosaique": ["exterieur-1", "espace-de-vie-3", "espace-de-vie-2", "exterieur-2", "espace-de-vie-1"],
  "pieces": [
    {
      "piece": "Espace de vie",
      "photos": [
        {
          "fichier": "espace-de-vie-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "espace-de-vie-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-de-vie-3",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Extérieur",
      "photos": [
        {
          "fichier": "exterieur-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "exterieur-2",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    }
  ],
  "couchages": [],
  "description": {
    "intro": [
      "Un studio climatisé au cœur de l'intra-muros d'Avignon, avec une terrasse sur les toits d'où l'on voit le Palais des Papes. Il accueille deux voyageurs : un lit, un coin cuisine et une salle de bain."
    ],
    "titre": "Le logement",
    "texte": "",
    "listes": [],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Produits de nettoyage",
        "Eau chaude"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Lave-linge",
        "Produits de base",
        "Cintres",
        "Linge de lit",
        "Espace de rangement pour les vêtements"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Climatisation",
        "Chauffage"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur"
      ]
    },
    {
      "categorie": "Caractéristiques de l'emplacement",
      "elements": [
        "Entrée privée",
        "Laverie automatique à proximité"
      ]
    },
    {
      "categorie": "Extérieur",
      "elements": [
        "Mobilier d'extérieur",
        "Espace repas en plein air"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Séjours longue durée autorisés",
        "Service de ménage"
      ]
    }
  ],
  "nonInclus": [
    "Télévision"
  ],
  "arrivee": "à partir de 15:00",
  "depart": "",
  "annulation": "Annulation gratuite jusqu'à la veille de l'arrivée, 17:00. Ensuite, toutes les nuits sont remboursées sauf la première.",
  "numeroEnregistrement": "84007003529ZO",
  "reglement": [
    "Jusqu'à 2 voyageurs"
  ],
  "securite": [
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Au cœur d'Avignon intra-muros.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmx5y6gn9000a08jgy7s0el3r#reservation"
},
{
  "slug": "l-ecrin",
  "nom": "L'Écrin",
  "lieu": "Avignon intra-muros",
  "type": "Appartement entier",
  "titrePage": "L'Écrin — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un studio aux poutres apparentes et aux pierres anciennes, à deux pas de la place des Corps Saints, pour deux voyageurs.",
  "details": [
    "2 voyageurs",
    "1 chambre",
    "1 lit",
    "1 salle de bain"
  ],
  "note": {
    "valeur": "4,60",
    "avis": 5,
    "nouveau": false,
    "categories": [
      {
        "nom": "Propreté",
        "valeur": "4,4"
      },
      {
        "nom": "Précision",
        "valeur": "4,2"
      },
      {
        "nom": "Arrivée",
        "valeur": "4,6"
      },
      {
        "nom": "Communication",
        "valeur": "4,8"
      },
      {
        "nom": "Emplacement",
        "valeur": "4,8"
      },
      {
        "nom": "Qualité-prix",
        "valeur": "3,6"
      }
    ]
  },
  "photo": {
    "src": "/logements/l-ecrin/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "L'Écrin, Avignon"
  },
  "mosaique": [
    "salon-1",
    "salon-2",
    "cuisine-1",
    "salon-3",
    "chambre-1"
  ],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-4",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Chambre",
      "photos": [
        {
          "fichier": "chambre-1",
          "largeur": 1600,
          "hauteur": 1200
        }
      ],
      "equipements": [
        "Lit double"
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Chambre",
      "lit": "1 lit double",
      "photo": "chambre-1"
    }
  ],
  "description": {
    "intro": [
      "Au cœur d'Avignon, ce studio authentique séduit par ses poutres apparentes et ses belles pierres, à deux pas de la place des Corps Saints.",
      "Le matin, votre café face à la fenêtre, avant de partir explorer la ville à pied. Le soir, vous rentrez dans un cocon calme, mais à deux pas de l'animation.",
      "Idéal pour un couple, jusqu'à 2 voyageurs."
    ],
    "titre": "Le logement",
    "texte": "Appartement chaleureux et confortable, pensé pour découvrir Avignon tout en profitant du calme. Capacité maximale : 2 personnes.",
    "listes": [
      {
        "titre": "Couchage",
        "elements": [
          "Chambre 1 : 1 lit double 140x190 cm"
        ]
      },
      {
        "titre": "Cuisine équipée",
        "elements": [
          "Plaque de cuisson",
          "Four",
          "Réfrigérateur",
          "Cafetière",
          "Vaisselle et tout le nécessaire pour cuisiner"
        ]
      },
      {
        "titre": "Salle de bain",
        "elements": [
          "Baignoire",
          "WC"
        ]
      },
      {
        "titre": "Linge de maison fourni",
        "elements": [
          "Draps, housse de couette, taies d'oreiller",
          "Serviettes de bain",
          "Tapis de bain",
          "Torchon de cuisine"
        ]
      },
      {
        "titre": "Équipements",
        "elements": [
          "Lave-linge",
          "Ventilateur",
          "Ménage, lavage et blanchissage du linge inclus"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Baignoire",
        "Produits de nettoyage",
        "Eau chaude"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Lave-linge",
        "Linge de lit",
        "Espace de rangement pour les vêtements"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Ventilateurs portables",
        "Chauffage"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée",
        "Détecteur de monoxyde de carbone",
        "Extincteur",
        "Trousse de premiers secours"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Four",
        "Cafetière",
        "Verres à vin",
        "Grille-pain",
        "Plaques de cuisson",
        "Table à manger"
      ]
    },
    {
      "categorie": "Caractéristiques de l'emplacement",
      "elements": [
        "Entrée privée"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement payant à l'extérieur de la propriété",
        "Logement de plain-pied"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Service de ménage"
      ]
    }
  ],
  "nonInclus": [
    "Télévision",
    "Climatisation"
  ],
  "arrivee": "entre 16:00 et 20:00",
  "depart": "avant 10:00",
  "annulation": "Annulation gratuite jusqu'à la veille de l'arrivée, 17:00. Ensuite, toutes les nuits sont remboursées sauf la première.",
  "numeroEnregistrement": "84007003174GM",
  "reglement": [
    "Jusqu'à 2 voyageurs",
    "Pas d'animaux",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Détecteur de monoxyde de carbone installé",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Logement au rez de chaussée d'une rue calme d'Avignon. Emplacement privilégié : commerces, restaurants, théâtres et gare SNCF accessibles à pied en quelques minutes. Tout se fait sans voiture.",
    "Stationnement : parking payant à proximité",
    "Arrivée autonome boîte à clés : vous accédez au logement en toute autonomie, à partir de 17h.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmtv7wx8k000604la9o9d2mcg#reservation"
},
{
  "slug": "l-epi",
  "nom": "L'Épi",
  "lieu": "Avignon",
  "type": "Appartement entier",
  "titrePage": "L'Épi — Appartement à Avignon | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un studio rénové et climatisé dans une résidence sécurisée, à dix minutes des remparts, avec stationnement facile, pour deux voyageurs.",
  "details": [
    "2 voyageurs",
    "Studio",
    "1 lit",
    "1 salle de bain"
  ],
  "note": {
    "valeur": "4,67",
    "avis": 6,
    "nouveau": false,
    "categories": [
      {
        "nom": "Propreté",
        "valeur": "5,0"
      },
      {
        "nom": "Précision",
        "valeur": "4,5"
      },
      {
        "nom": "Arrivée",
        "valeur": "4,7"
      },
      {
        "nom": "Communication",
        "valeur": "4,3"
      },
      {
        "nom": "Emplacement",
        "valeur": "4,2"
      },
      {
        "nom": "Qualité-prix",
        "valeur": "4,7"
      }
    ]
  },
  "photo": {
    "src": "/logements/l-epi/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "L'Épi, Avignon"
  },
  "mosaique": [
    "espace-de-vie-7",
    "espace-de-vie-2",
    "espace-de-vie-1",
    "espace-de-vie-6",
    "cuisine-1"
  ],
  "pieces": [
    {
      "piece": "Espace de vie",
      "photos": [
        {
          "fichier": "espace-de-vie-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-de-vie-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-de-vie-3",
          "largeur": 1600,
          "hauteur": 1420
        },
        {
          "fichier": "espace-de-vie-4",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "espace-de-vie-5",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "espace-de-vie-6",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "espace-de-vie-7",
          "largeur": 1600,
          "hauteur": 1200
        }
      ],
      "equipements": [
        "Lit double",
        "Chauffage",
        "Climatisation",
        "Télévision",
        "Ascenseur",
        "Bouilloire électrique",
        "Cintres",
        "Cuisine",
        "Détecteur de fumée",
        "Eau chaude",
        "Espace de rangement pour les vêtements",
        "Four à micro-ondes",
        "Laverie automatique à proximité",
        "Linge de lit",
        "Cafetière",
        "Plaques de cuisson",
        "Réfrigérateur",
        "Stationnement gratuit dans la rue",
        "Sèche-cheveux",
        "Table à manger",
        "Vaisselle et couverts",
        "Verres à vin",
        "Wifi",
        "Tout le nécessaire pour cuisiner"
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-3",
          "largeur": 1600,
          "hauteur": 1068
        },
        {
          "fichier": "autres-photos-4",
          "largeur": 1253,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-5",
          "largeur": 1600,
          "hauteur": 920
        },
        {
          "fichier": "autres-photos-6",
          "largeur": 1600,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-7",
          "largeur": 859,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-8",
          "largeur": 1600,
          "hauteur": 800
        },
        {
          "fichier": "autres-photos-9",
          "largeur": 1178,
          "hauteur": 1600
        }
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Espace de vie",
      "lit": "1 lit double",
      "photo": "espace-de-vie-1"
    }
  ],
  "description": {
    "intro": [
      "Charmant studio climatisé à Avignon situé à 10 minutes du cœur de ville.",
      "Profitez d'un séjour tout confort dans ce studio entièrement rénové avec goût, situé dans une résidence sécurisée et parfaitement entretenue.",
      "Que vous soyez en visite culturelle, de passage pour profiter du célèbre Festival d'Avignon ou en déplacement professionnel, ce pied-à-terre est le point de départ idéal pour découvrir la cité des Papes."
    ],
    "titre": "Le logement",
    "texte": "Capacité maximale : 2 personnes Pour les séjours de moyenne durée, un ménage supplémentaire peut être organisé sur demande. Nous serons ravis de vous accueillir pour votre séjour à Avignon.",
    "listes": [
      {
        "titre": "Couchage",
        "elements": [
          "1 lit double 140x200 cm",
          "Espace de rangement"
        ]
      },
      {
        "titre": "Linge de maison fourni",
        "elements": [
          "Draps, housse de couette, taies d’oreiller",
          "Serviettes de bain",
          "Tapis de bain",
          "Torchon de cuisine"
        ]
      },
      {
        "titre": "Cuisine équipée",
        "elements": [
          "Plaque de cuisson 2 feux",
          "Micro-ondes",
          "Réfrigérateur",
          "Cafetière",
          "Vaisselle et nécessaire pour cuisiner"
        ]
      },
      {
        "titre": "Salle de bain",
        "elements": [
          "Douche",
          "WC"
        ]
      },
      {
        "titre": "Équipements",
        "elements": [
          "WiFi gratuit et illimité",
          "TV",
          "Climatisation",
          "Les frais de ménage incluent également le lavage et le blanchissage du linge."
        ]
      },
      {
        "titre": "Règlement intérieur",
        "elements": [
          "Résidence calme",
          "Fêtes et soirées interdites",
          "Maximum 2 personnes",
          "Logement non-fumeur et pas d'animaux",
          "Merci de limiter le bruit après 22h"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Sèche-cheveux",
        "Eau chaude"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Sèche-linge : dans l'immeuble",
        "Cintres",
        "Linge de lit",
        "Espace de rangement pour les vêtements : placard et commode"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Télévision"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Climatisation",
        "Chauffage"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Caméras de surveillance extérieures présentes sur place",
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Four à micro-ondes",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Bouilloire électrique",
        "Cafetière : machine à expresso",
        "Verres à vin",
        "Plaques de cuisson",
        "Table à manger"
      ]
    },
    {
      "categorie": "Caractéristiques de l'emplacement",
      "elements": [
        "Laverie automatique à proximité"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement gratuit dans la rue",
        "Ascenseur"
      ]
    }
  ],
  "nonInclus": [
    "Lave-linge"
  ],
  "arrivee": "entre 16:00 et 20:00",
  "depart": "avant 10:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "840070027212N",
  "reglement": [
    "Jusqu'à 2 voyageurs",
    "Pas d'animaux",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Caméras de surveillance extérieures présentes sur place",
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Oubliez la voiture ! Tout est à portée de main :",
    "À pied : Les remparts et la Faculté à 10 min, supermarché à 500m.",
    "Transports : Arrêt de bus au pied de l'immeuble direction le centre-ville et proximité d'une station de location de vélos.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmsq3zq2q000004jl7k3hu44z#reservation"
},
{
  "slug": "le-guillaume-puy",
  "nom": "Les Carmes",
  "lieu": "Avignon intra-muros",
  "type": "Appartement entier",
  "titrePage": "Les Carmes — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un appartement de charme en souplex, aux pierres apparentes et au sol en travertin, au cœur de l'intra-muros d'Avignon, pour deux voyageurs.",
  "details": [
    "2 voyageurs",
    "1 chambre",
    "1 lit",
    "1 salle de bain"
  ],
  "note": {
    "valeur": "",
    "avis": 0,
    "nouveau": true,
    "categories": []
  },
  "photo": {
    "src": "/logements/le-guillaume-puy/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "Le salon des Carmes, avec son mur en pierres apparentes"
  },
  "mosaique": [
    "salon-vue-fenetre",
    "chambre-lit-et-fauteuil",
    "cuisine-vue-d-ensemble",
    "salle-d-eau-vue-d-ensemble",
    "escalier-en-pierre"
  ],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-vue-fenetre",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "salon-canape",
          "largeur": 1600,
          "hauteur": 1199
        },
        {
          "fichier": "salon-coin-tv",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "salon-vers-la-cuisine",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "niche-etageres",
          "largeur": 1195,
          "hauteur": 1600
        },
        {
          "fichier": "niche-et-escalier",
          "largeur": 1200,
          "hauteur": 1600
        }
      ],
      "equipements": [
        "Télévision",
        "Livres et de quoi lire",
        "Chauffage"
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-vue-d-ensemble",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-table-dressee",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "coin-repas",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "cuisine-evier-et-cafe",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "cuisine-plaque",
          "largeur": 1195,
          "hauteur": 1600
        }
      ],
      "equipements": [
        "Plaques de cuisson",
        "Four",
        "Réfrigérateur",
        "Congélateur",
        "Cafetière",
        "Café",
        "Bouilloire électrique",
        "Grille-pain",
        "Vaisselle et couverts",
        "Verres à vin",
        "Table à manger"
      ]
    },
    {
      "piece": "Chambre",
      "photos": [
        {
          "fichier": "chambre-lit-et-fauteuil",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "chambre-lit-de-face",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "chambre-lit-et-escalier",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "chambre-vue-d-ensemble",
          "largeur": 1600,
          "hauteur": 1201
        },
        {
          "fichier": "chambre-armoire-et-bureau",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "chambre-vue-du-lit",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "escalier-en-pierre",
          "largeur": 1200,
          "hauteur": 1600
        }
      ],
      "equipements": [
        "Lit double",
        "Linge de lit",
        "Oreillers et couvertures supplémentaires",
        "Espace de rangement pour les vêtements",
        "Cintres",
        "Fer à repasser",
        "Chauffage",
        "Lit parapluie",
        "Produits de base"
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-d-eau-vue-d-ensemble",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "salle-d-eau-douche",
          "largeur": 1195,
          "hauteur": 1600
        },
        {
          "fichier": "salle-d-eau-vasque",
          "largeur": 1600,
          "hauteur": 1194
        },
        {
          "fichier": "salle-d-eau-detail",
          "largeur": 1600,
          "hauteur": 1194
        }
      ],
      "equipements": [
        "Douche",
        "Eau chaude",
        "Sèche-cheveux",
        "Shampoing",
        "Gel douche"
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Chambre",
      "lit": "1 lit double",
      "photo": "chambre-lit-et-fauteuil"
    }
  ],
  "description": {
    "intro": [
      "Les Carmes est un appartement de charme pour deux, au cœur de l'intra-muros : mur en pierres apparentes, sol en travertin et chambre en souplex, naturellement fraîche l'été.",
      "À pied : la place des Carmes à 3 min, les Halles à 8 min, le Palais des Papes à 12 min. Idéal pour un séjour en couple."
    ],
    "titre": "Le logement",
    "texte": "L'appartement accueille 2 personnes. Il est en souplex : le salon et la cuisine donnent sur la rue, la chambre se trouve au niveau inférieur, où l'on descend par un escalier tournant.",
    "listes": [
      {
        "titre": "Le salon",
        "elements": [
          "Mur en pierres apparentes et fenêtre sur la rue",
          "Canapé, tables basses et TV",
          "Livres à disposition"
        ]
      },
      {
        "titre": "La cuisine, ouverte sur le salon",
        "elements": [
          "Plaque de cuisson, four, hotte, réfrigérateur et congélateur",
          "Machine Nespresso avec café, bouilloire, grille-pain",
          "Vaisselle, couverts et verres à vin",
          "Table bistrot pour 2"
        ]
      },
      {
        "titre": "La chambre, au niveau inférieur",
        "elements": [
          "Lit double et lampes de chevet",
          "Grande armoire avec miroir, tablette murale et fauteuil",
          "Petite fenêtre en hauteur",
          "Second escalier, en pierre ancienne"
        ]
      },
      {
        "titre": "La salle d'eau",
        "elements": [
          "Douche en travertin avec pommeau à effet pluie",
          "Vasque et miroir",
          "Sèche-cheveux, gel douche et shampoing"
        ]
      },
      {
        "titre": "Linge et confort",
        "elements": [
          "Draps, serviettes et peignoirs fournis",
          "Wifi et chauffage",
          "Pas de climatisation : les murs en pierre gardent la fraîcheur l'été, et des ventilateurs sont à votre disposition",
          "Fer à repasser, lit parapluie sur demande"
        ]
      }
    ],
    "fin": [
      "L'escalier tournant ne convient pas aux personnes à mobilité réduite.",
      "Pas de place de stationnement privée : dans les rues voisines, il est payant en semaine."
    ]
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Sèche-cheveux",
        "Shampoing",
        "Gel douche",
        "Eau chaude"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Produits de base",
        "Cintres",
        "Linge de lit",
        "Oreillers et couvertures supplémentaires",
        "Fer à repasser",
        "Espace de rangement pour les vêtements"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Télévision",
        "Livres et de quoi lire"
      ]
    },
    {
      "categorie": "Famille",
      "elements": [
        "Lit parapluie : disponible sur demande"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Ventilateurs portables",
        "Chauffage radiant"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée",
        "Trousse de premiers secours"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Congélateur",
        "Four",
        "Plaques de cuisson",
        "Cafetière : machine à expresso",
        "Café",
        "Bouilloire électrique",
        "Grille-pain",
        "Vaisselle et couverts",
        "Verres à vin",
        "Table à manger"
      ]
    },
    {
      "categorie": "Caractéristiques de l'emplacement",
      "elements": [
        "Laverie automatique à proximité"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement payant dans la rue"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Arrivée autonome",
        "Boîte à clé sécurisée"
      ]
    }
  ],
  "nonInclus": [
    "Lave-linge",
    "Climatisation"
  ],
  "arrivee": "entre 16:00 et 20:00",
  "depart": "avant 10:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "840072426317U",
  "reglement": [
    "Jusqu'à 2 voyageurs",
    "Pas d'animaux",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Pas de fête ni de soirée",
    "Photographie commerciale autorisée (inclut les tournages à des fins commerciales)"
  ],
  "securite": [
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé"
  ],
  "quartier": [
    "Le logement se trouve dans l'est de l'intra-muros, à 3 minutes de la place des Carmes. Les Halles, le marché couvert d'Avignon, et les terrasses de la place Pie sont à 8 minutes. La rue des Teinturiers, avec son canal et ses roues à aubes, est à 9 minutes.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmxhqgkfd000g08jkurbop5gh#reservation"
},
{
  "slug": "le-15",
  "nom": "Le 15",
  "lieu": "Villeneuve-lès-Avignon",
  "type": "Maison entière",
  "titrePage": "Le 15 — Maison à Villeneuve-lès-Avignon | Réservation directe | Chevalier Conciergerie",
  "accroche": "Une maison climatisée de 160 m² avec trois suites, une cheminée, des terrasses face au fort Saint-André et une piscine ouverte l'été, pour six voyageurs.",
  "details": [
    "6 voyageurs",
    "3 chambres",
    "3 lits",
    "3 salles de bain"
  ],
  "note": {
    "valeur": "5,00",
    "avis": 53,
    "nouveau": false,
    "categories": [
      {
        "nom": "Propreté",
        "valeur": "5,0"
      },
      {
        "nom": "Précision",
        "valeur": "5,0"
      },
      {
        "nom": "Arrivée",
        "valeur": "5,0"
      },
      {
        "nom": "Communication",
        "valeur": "5,0"
      },
      {
        "nom": "Emplacement",
        "valeur": "5,0"
      },
      {
        "nom": "Qualité-prix",
        "valeur": "4,9"
      }
    ]
  },
  "photo": {
    "src": "/logements/le-15/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "Le 15, Villeneuve-lès-Avignon"
  },
  "mosaique": [
    "salon-4",
    "terrasses-4",
    "cuisine-2",
    "chambre-3-3",
    "chambre-1-1"
  ],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-3",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "salon-4",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-5",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-6",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-7",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "salon-8",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-9",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-10",
          "largeur": 1067,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "cuisine-4",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    },
    {
      "piece": "Espace repas",
      "photos": [
        {
          "fichier": "espace-repas-1",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "espace-repas-2",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "espace-repas-3",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    },
    {
      "piece": "Chambre 1",
      "photos": [
        {
          "fichier": "chambre-1-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-1-2",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "chambre-1-3",
          "largeur": 1600,
          "hauteur": 1067
        }
      ],
      "equipements": [
        "Lit king size"
      ]
    },
    {
      "piece": "Chambre 2",
      "photos": [
        {
          "fichier": "chambre-2-1",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "chambre-2-2",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "chambre-2-3",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "chambre-2-4",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "chambre-2-5",
          "largeur": 1067,
          "hauteur": 1600
        }
      ],
      "equipements": [
        "Lit queen size"
      ]
    },
    {
      "piece": "Chambre 3",
      "photos": [
        {
          "fichier": "chambre-3-1",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "chambre-3-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-3-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-3-4",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-3-5",
          "largeur": 1600,
          "hauteur": 1067
        }
      ],
      "equipements": [
        "Lit king size"
      ]
    },
    {
      "piece": "Salle de bain 1",
      "photos": [
        {
          "fichier": "salle-de-bain-1-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salle-de-bain-1-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salle-de-bain-1-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salle-de-bain-1-4",
          "largeur": 1064,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Salle de bain 2",
      "photos": [
        {
          "fichier": "salle-de-bain-2-1",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-2-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salle-de-bain-2-3",
          "largeur": 1067,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Salle de bain 3",
      "photos": [
        {
          "fichier": "salle-de-bain-3-1",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-3-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salle-de-bain-3-3",
          "largeur": 1067,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Terrasses",
      "photos": [
        {
          "fichier": "terrasses-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "terrasses-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "terrasses-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "terrasses-4",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "terrasses-5",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "terrasses-6",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    },
    {
      "piece": "Piscine",
      "photos": [
        {
          "fichier": "piscine-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "piscine-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "piscine-3",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "piscine-4",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "piscine-5",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "autres-photos-4",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-5",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-6",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-7",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-8",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-9",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-10",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-11",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-12",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-13",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-14",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-15",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-16",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Chambre 1",
      "lit": "1 lit king size",
      "photo": "chambre-1-1"
    },
    {
      "piece": "Chambre 2",
      "lit": "1 lit queen size",
      "photo": "chambre-2-1"
    },
    {
      "piece": "Chambre 3",
      "lit": "1 lit king size",
      "photo": "chambre-3-1"
    }
  ],
  "description": {
    "intro": [
      "Au cœur du centre historique de Villeneuve-lès-Avignon, cette maison de village de 160 m² réunit un salon avec cheminée, une cuisine haut de gamme, une salle à manger et trois suites, chacune avec sa salle de bains.",
      "Dehors, plusieurs terrasses avec salons de jardin regardent le fort Saint-André. La piscine au sel, partagée avec Le 15 dans les arbres, est ouverte l'été.",
      "Idéal pour une famille ou des amis, jusqu'à 6 voyageurs."
    ],
    "titre": "Le logement",
    "texte": "On entre dans un hall qui mène d'un côté au salon, avec sa cheminée et son accès à la terrasse, de l'autre à la cuisine et à la salle à manger. Deux suites sont à l'étage, la troisième au niveau inférieur, sous les voûtes de pierre. Toute la maison est climatisée.",
    "listes": [
      {
        "titre": "Couchage",
        "elements": [
          "À l'étage : une suite avec un lit de 180 cm et une baignoire",
          "À l'étage : une suite avec un lit de 160 cm et une douche",
          "Au niveau inférieur : une suite voûtée avec un lit de 180 cm et une douche"
        ]
      },
      {
        "titre": "Cuisine équipée",
        "elements": [
          "Plaques de cuisson et four",
          "Lave-vaisselle",
          "Réfrigérateur et congélateur",
          "Micro-ondes",
          "Machine Nespresso, bouilloire et grille-pain",
          "Café, thé, sucre et épicerie de base à l'arrivée"
        ]
      },
      {
        "titre": "Linge de maison fourni",
        "elements": [
          "Draps et serviettes de toilette",
          "Draps de bain",
          "Produits de toilette"
        ]
      },
      {
        "titre": "Équipements",
        "elements": [
          "Climatisation",
          "Cheminée",
          "Wifi et télévision",
          "Espace de travail",
          "Lave-linge et sèche-linge"
        ]
      },
      {
        "titre": "Extérieur",
        "elements": [
          "Terrasses avec salons de jardin",
          "Jardin et chaises longues",
          "Piscine au sel non chauffée, partagée avec Le 15 dans les arbres, ouverte l'été"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Vues panoramiques",
      "elements": [
        "Vue panoramique sur la ville",
        "Vue sur le jardin",
        "Vue sur la montagne"
      ]
    },
    {
      "categorie": "Salle de bain",
      "elements": [
        "Baignoire",
        "Sèche-cheveux",
        "Produits de nettoyage",
        "Shampoing",
        "Savon pour le corps",
        "Eau chaude",
        "Gel douche"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Lave-linge",
        "Sèche-linge",
        "Produits de base",
        "Cintres",
        "Linge de lit",
        "Oreillers et couvertures supplémentaires",
        "Stores ou rideaux occultants",
        "Fer à repasser",
        "Étendoir à linge",
        "Espace de rangement pour les vêtements : placard, armoire et commode"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Télévision"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Climatisation centrale",
        "Cheminée ou poêle (intérieur) : à bois",
        "Chauffage central"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi",
        "Espace de travail dédié"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Four à micro-ondes",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Congélateur",
        "Lave-vaisselle",
        "Four en acier inoxydable",
        "Bouilloire électrique",
        "Cafetière : Nespresso",
        "Verres à vin",
        "Grille-pain",
        "Plaques de cuisson",
        "Blender",
        "Table à manger",
        "Café"
      ]
    },
    {
      "categorie": "Caractéristiques de l'emplacement",
      "elements": [
        "Entrée privée",
        "Laverie automatique à proximité"
      ]
    },
    {
      "categorie": "Extérieur",
      "elements": [
        "Privé : patio ou balcon",
        "Arrière-cour privée – Clôture intégrale",
        "Mobilier d'extérieur",
        "Espace repas en plein air",
        "Chaises longues"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement gratuit dans la rue",
        "Piscine extérieure partagée, ouverte l'été"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Arrivée autonome",
        "Boîte à clé sécurisée"
      ]
    }
  ],
  "nonInclus": [],
  "arrivee": "à partir de 16:00",
  "depart": "avant 10:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "",
  "reglement": [
    "Jusqu'à 6 voyageurs",
    "Pas d'animaux",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Calme à respecter de 22:00 à 09:00",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Piscine/jacuzzi sans clôture ni verrou",
    "Aucun détecteur de monoxyde de carbone",
    "Détecteur de fumée installé",
    "Certains espaces sont partagés",
    "Le logement comprend des marches ou escaliers",
    "Pas d'espace de stationnement sur place"
  ],
  "quartier": [
    "Dans le centre historique médiéval de Villeneuve-lès-Avignon, face à la colline des Mourgues. La Chartreuse, l'abbaye Saint-André et ses jardins, la tour Philippe-le-Bel et le musée Pierre-de-Luxembourg sont tout proches, les commerces et les restaurants à quelques minutes à pied.",
    "Le marché provençal se tient le jeudi matin place Charles-David, la brocante le samedi matin. Avignon et le Palais des Papes sont juste de l'autre côté du Rhône.",
    "Stationnement gratuit dans la rue et sur le petit parking en face de l'entrée.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmxnpnwjt001h08jwfefj6nyi#reservation"
},
{
  "slug": "le-15-dans-les-arbres",
  "nom": "Le 15 dans les arbres",
  "lieu": "Villeneuve-lès-Avignon",
  "type": "Appartement entier",
  "titrePage": "Le 15 dans les arbres — Appartement à Villeneuve-lès-Avignon | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un cocon pour deux ouvert sur les arbres : sauna, jacuzzi privatif sur la terrasse, balcon face au fort Saint-André et piscine partagée l'été.",
  "details": [
    "2 voyageurs",
    "1 chambre",
    "1 lit",
    "1 salle de bain"
  ],
  "note": {
    "valeur": "4,94",
    "avis": 87,
    "nouveau": false,
    "categories": [
      {
        "nom": "Propreté",
        "valeur": "4,8"
      },
      {
        "nom": "Précision",
        "valeur": "4,9"
      },
      {
        "nom": "Arrivée",
        "valeur": "5,0"
      },
      {
        "nom": "Communication",
        "valeur": "4,9"
      },
      {
        "nom": "Emplacement",
        "valeur": "5,0"
      },
      {
        "nom": "Qualité-prix",
        "valeur": "4,7"
      }
    ]
  },
  "photo": {
    "src": "/logements/le-15-dans-les-arbres/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "Le 15 dans les arbres, Villeneuve-lès-Avignon"
  },
  "mosaique": [
    "jacuzzi-5",
    "cuisine-5",
    "cuisine-4",
    "chambre-1",
    "jacuzzi-7"
  ],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-3",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "salon-4",
          "largeur": 1600,
          "hauteur": 1259
        },
        {
          "fichier": "salon-5",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-6",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "salon-7",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-8",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "cuisine-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "cuisine-4",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "cuisine-5",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "cuisine-6",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    },
    {
      "piece": "Chambre",
      "photos": [
        {
          "fichier": "chambre-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-4",
          "largeur": 1600,
          "hauteur": 1067
        }
      ],
      "equipements": [
        "Lit queen size"
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-4",
          "largeur": 1067,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Patio",
      "photos": [
        {
          "fichier": "patio-1",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "patio-2",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "patio-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "patio-4",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "patio-5",
          "largeur": 1067,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Extérieur",
      "photos": [
        {
          "fichier": "exterieur-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "exterieur-2",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "exterieur-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "exterieur-4",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "exterieur-5",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "exterieur-6",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "exterieur-7",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Piscine",
      "photos": [
        {
          "fichier": "piscine-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "piscine-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "piscine-3",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "piscine-4",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "piscine-5",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "piscine-6",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "piscine-7",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "piscine-8",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Jacuzzi",
      "photos": [
        {
          "fichier": "jacuzzi-1",
          "largeur": 1600,
          "hauteur": 1066
        },
        {
          "fichier": "jacuzzi-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "jacuzzi-3",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "jacuzzi-4",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "jacuzzi-5",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "jacuzzi-6",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "jacuzzi-7",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "jacuzzi-8",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "jacuzzi-9",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "jacuzzi-10",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-3",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-4",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-5",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-6",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-7",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-8",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-9",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-10",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-11",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Chambre",
      "lit": "1 lit queen size",
      "photo": "chambre-1"
    }
  ],
  "description": {
    "intro": [
      "En plein centre historique de Villeneuve-lès-Avignon, cet appartement contemporain s'ouvre sur les arbres par de larges baies vitrées, avec une vue dégagée sur le fort Saint-André.",
      "Pour se détendre : un sauna à l'intérieur, un jacuzzi privatif sur la terrasse, disponible toute l'année, et la piscine au sel partagée avec Le 15, ouverte l'été.",
      "Pensé pour deux voyageurs."
    ],
    "titre": "Le logement",
    "texte": "La pièce à vivre réunit un salon confortable et une cuisine haut de gamme. Le balcon, avec sa table et ses chaises, longe le séjour. La chambre a un lit de 160 cm, la salle d'eau une douche à l'italienne. L'appartement est climatisé.",
    "listes": [
      {
        "titre": "Couchage",
        "elements": [
          "1 lit 160 cm",
          "Peignoirs fournis"
        ]
      },
      {
        "titre": "Cuisine équipée",
        "elements": [
          "Plaques de cuisson et four",
          "Lave-vaisselle",
          "Réfrigérateur et congélateur",
          "Micro-ondes",
          "Machine Nespresso, bouilloire et grille-pain",
          "Café, thé, sucre et épicerie de base à l'arrivée"
        ]
      },
      {
        "titre": "Bien-être",
        "elements": [
          "Sauna privé, dans l'appartement",
          "Jacuzzi privé sur la terrasse, toute l'année",
          "Piscine au sel non chauffée, partagée avec Le 15, ouverte l'été"
        ]
      },
      {
        "titre": "Linge de maison fourni",
        "elements": [
          "Draps et serviettes de toilette",
          "Draps de bain",
          "Produits de toilette"
        ]
      },
      {
        "titre": "Équipements",
        "elements": [
          "Climatisation",
          "Wifi rapide et espace de travail",
          "Livres et de quoi lire"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Vues panoramiques",
      "elements": [
        "Vue panoramique sur la ville",
        "Vue sur la montagne"
      ]
    },
    {
      "categorie": "Salle de bain",
      "elements": [
        "Sèche-cheveux",
        "Produits de nettoyage",
        "Shampoing",
        "Savon pour le corps",
        "Eau chaude",
        "Gel douche"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Produits de base",
        "Cintres",
        "Linge de lit",
        "Oreillers et couvertures supplémentaires",
        "Stores ou rideaux occultants",
        "Fer à repasser",
        "Espace de rangement pour les vêtements : dressing, placard, armoire et commode"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Livres et de quoi lire"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Climatisation centrale",
        "Chauffage central"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi rapide (412 Mbit/s)",
        "Espace de travail dédié",
        "Routeur wifi portable"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Four à micro-ondes",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Congélateur",
        "Lave-vaisselle",
        "Four en acier inoxydable",
        "Bouilloire électrique",
        "Cafetière : Nespresso",
        "Verres à vin",
        "Grille-pain",
        "Plaques de cuisson",
        "Table à manger",
        "Café"
      ]
    },
    {
      "categorie": "Caractéristiques de l'emplacement",
      "elements": [
        "Entrée privée",
        "Laverie automatique à proximité"
      ]
    },
    {
      "categorie": "Extérieur",
      "elements": [
        "Privé : patio ou balcon",
        "Arrière-cour privée – Clôture intégrale",
        "Mobilier d'extérieur",
        "Espace repas en plein air",
        "Chaises longues"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement gratuit dans la rue",
        "Piscine extérieure partagée, ouverte l'été",
        "Jacuzzi privé, disponible toute l'année",
        "Sauna privé"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Arrivée autonome",
        "Boîte à clé sécurisée"
      ]
    }
  ],
  "nonInclus": [
    "Télévision",
    "Lave-linge"
  ],
  "arrivee": "à partir de 16:00",
  "depart": "avant 10:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "",
  "reglement": [
    "Jusqu'à 2 voyageurs",
    "Pas d'animaux",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Calme à respecter de 22:00 à 09:00",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Ne convient pas aux enfants (2-12 ans)",
    "Piscine/jacuzzi sans clôture ni verrou",
    "Aucun détecteur de monoxyde de carbone",
    "Détecteur de fumée installé",
    "Certains espaces sont partagés",
    "Le logement comprend des marches ou escaliers",
    "Pas d'espace de stationnement sur place"
  ],
  "quartier": [
    "Dans le centre historique médiéval de Villeneuve-lès-Avignon, face à la colline des Mourgues. La Chartreuse, l'abbaye Saint-André et ses jardins, la tour Philippe-le-Bel et le musée Pierre-de-Luxembourg sont tout proches, les commerces et les restaurants à quelques minutes à pied.",
    "Le marché provençal se tient le jeudi matin place Charles-David, la brocante le samedi matin. Avignon et le Palais des Papes sont juste de l'autre côté du Rhône.",
    "Stationnement gratuit dans la rue et sur le petit parking en face de l'entrée.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmxnpmn3r000908jwe8ambltb#reservation"
},
{
  "slug": "le-11",
  "nom": "Le 11",
  "lieu": "Villeneuve-lès-Avignon",
  "type": "Maison entière",
  "titrePage": "Le 11 — Maison à Villeneuve-lès-Avignon | Réservation directe | Chevalier Conciergerie",
  "accroche": "Une maison de village médiévale, pierres et poutres apparentes, cheminée ancienne et cuisine avec vue sur le fort Saint-André, pour quatre voyageurs.",
  "details": [
    "4 voyageurs",
    "2 chambres",
    "2 lits",
    "1 salle de bain"
  ],
  "note": {
    "valeur": "5,00",
    "avis": 12,
    "nouveau": false,
    "categories": [
      {
        "nom": "Propreté",
        "valeur": "4,9"
      },
      {
        "nom": "Précision",
        "valeur": "5,0"
      },
      {
        "nom": "Arrivée",
        "valeur": "4,9"
      },
      {
        "nom": "Communication",
        "valeur": "5,0"
      },
      {
        "nom": "Emplacement",
        "valeur": "5,0"
      },
      {
        "nom": "Qualité-prix",
        "valeur": "4,8"
      }
    ]
  },
  "photo": {
    "src": "/logements/le-11/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "Le 11, Villeneuve-lès-Avignon"
  },
  "mosaique": [
    "salon-5",
    "salon-6",
    "cuisine-et-espace-repas-1",
    "chambre-1-2",
    "chambre-2-1"
  ],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-3",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-4",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "salon-5",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-6",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-7",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-8",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "salon-9",
          "largeur": 1067,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Cuisine et espace repas",
      "photos": [
        {
          "fichier": "cuisine-et-espace-repas-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "cuisine-et-espace-repas-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "cuisine-et-espace-repas-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "cuisine-et-espace-repas-4",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "cuisine-et-espace-repas-5",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Chambre 1",
      "photos": [
        {
          "fichier": "chambre-1-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-1-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-1-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-1-4",
          "largeur": 1600,
          "hauteur": 1200
        }
      ],
      "equipements": [
        "Lit king size",
        "Chauffage",
        "Linge de lit",
        "Espace de rangement pour les vêtements",
        "Fer à repasser",
        "Oreillers et couvertures supplémentaires",
        "Stores ou rideaux occultants",
        "Produits de base"
      ]
    },
    {
      "piece": "Chambre 2",
      "photos": [
        {
          "fichier": "chambre-2-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-2-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-2-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-2-4",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-2-5",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-2-6",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-2-7",
          "largeur": 1600,
          "hauteur": 1067
        }
      ],
      "equipements": [
        "Lit queen size",
        "Chauffage",
        "Linge de lit",
        "Espace de rangement pour les vêtements",
        "Fer à repasser",
        "Stores ou rideaux occultants",
        "Oreillers et couvertures supplémentaires",
        "Produits de base"
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-4",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-5",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "autres-photos-3",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "autres-photos-4",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Chambre 1",
      "lit": "1 lit king size",
      "photo": "chambre-1-1"
    },
    {
      "piece": "Chambre 2",
      "lit": "1 lit queen size",
      "photo": "chambre-2-1"
    }
  ],
  "description": {
    "intro": [
      "Dans le centre historique de Villeneuve-lès-Avignon, cette maison médiévale allie le cachet de l'ancien, le confort d'aujourd'hui et une décoration soignée.",
      "Les monuments, les commerces et les restaurants sont à quelques minutes à pied, et le stationnement est gratuit dans la rue, juste en face de l'entrée.",
      "Jusqu'à 4 voyageurs."
    ],
    "titre": "Le logement",
    "texte": "On entre directement dans le salon, aux pierres et aux poutres apparentes, avec sa cheminée ancienne. Quelques marches descendent à la cuisine, dont la fenêtre donne sur le fort Saint-André. Un escalier ancien mène aux deux chambres et à la salle d'eau.",
    "listes": [
      {
        "titre": "Couchage",
        "elements": [
          "Chambre 1 : 1 lit 180 cm",
          "Chambre 2 : 1 lit 160 cm",
          "Lit parapluie sur demande"
        ]
      },
      {
        "titre": "Cuisine équipée",
        "elements": [
          "Plaques de cuisson et four",
          "Lave-vaisselle",
          "Réfrigérateur et congélateur",
          "Micro-ondes",
          "Machine Nespresso, bouilloire et grille-pain",
          "Café, thé, sucre et épicerie de base à l'arrivée"
        ]
      },
      {
        "titre": "Salle d'eau",
        "elements": [
          "Douche à l'italienne",
          "Sèche-cheveux"
        ]
      },
      {
        "titre": "Linge de maison fourni",
        "elements": [
          "Draps et serviettes de toilette",
          "Draps de bain",
          "Produits de toilette"
        ]
      },
      {
        "titre": "Équipements",
        "elements": [
          "Wifi et télévision",
          "Lave-linge et étendoir",
          "Chauffage"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Sèche-cheveux",
        "Produits de nettoyage",
        "Shampoing",
        "Savon pour le corps",
        "Eau chaude",
        "Gel douche"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Lave-linge",
        "Produits de base",
        "Cintres",
        "Linge de lit",
        "Oreillers et couvertures supplémentaires",
        "Stores ou rideaux occultants",
        "Fer à repasser",
        "Étendoir à linge",
        "Espace de rangement pour les vêtements : placard, armoire et commode"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "TV HD"
      ]
    },
    {
      "categorie": "Famille",
      "elements": [
        "Lit parapluie (payant) : disponible sur demande"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Chauffage radiant"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Four à micro-ondes",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Congélateur",
        "Lave-vaisselle",
        "Four double en acier inoxydable",
        "Bouilloire électrique",
        "Cafetière : Nespresso",
        "Verres à vin",
        "Grille-pain",
        "Plaques de cuisson",
        "Table à manger",
        "Café"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement gratuit dans la rue"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Arrivée autonome",
        "Boîte à clé sécurisée"
      ]
    }
  ],
  "nonInclus": [
    "Climatisation"
  ],
  "arrivee": "à partir de 16:00",
  "depart": "avant 10:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "",
  "reglement": [
    "Jusqu'à 4 voyageurs",
    "Pas d'animaux",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Calme à respecter de 22:00 à 09:00",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Aucune indication de la présence d'un détecteur de monoxyde de carbone",
    "Détecteur de fumée installé",
    "Le logement comprend des marches ou escaliers",
    "Pas d'espace de stationnement sur place"
  ],
  "quartier": [
    "Dans le centre historique médiéval de Villeneuve-lès-Avignon, face à la colline des Mourgues. La Chartreuse, l'abbaye Saint-André et ses jardins, la tour Philippe-le-Bel et le musée Pierre-de-Luxembourg sont tout proches, les commerces et les restaurants à quelques minutes à pied.",
    "Le marché provençal se tient le jeudi matin place Charles-David, la brocante le samedi matin. Avignon et le Palais des Papes sont juste de l'autre côté du Rhône.",
    "Stationnement gratuit dans la rue et sur le petit parking en face de l'entrée.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmxp8eh4o000308i7y41240dc#reservation"
},
{
  "slug": "le-studio-du-11",
  "nom": "Le studio du 11",
  "lieu": "Villeneuve-lès-Avignon",
  "type": "Appartement entier",
  "titrePage": "Le studio du 11 — Appartement à Villeneuve-lès-Avignon | Réservation directe | Chevalier Conciergerie",
  "accroche": "Un studio voûté au cachet médiéval, avec un lit de 180 cm et une petite terrasse avec vue, caché au cœur de Villeneuve-lès-Avignon, pour deux voyageurs.",
  "details": [
    "2 voyageurs",
    "1 chambre",
    "1 lit",
    "1 salle de bain"
  ],
  "note": {
    "valeur": "5,00",
    "avis": 1,
    "nouveau": true,
    "categories": []
  },
  "photo": {
    "src": "/logements/le-studio-du-11/photo-carte.jpg",
    "largeur": 720,
    "hauteur": 900,
    "alt": "Le studio du 11, Villeneuve-lès-Avignon"
  },
  "mosaique": [
    "chambre-4",
    "salon-4",
    "salon-3",
    "salle-de-bain-1",
    "exterieur-1"
  ],
  "pieces": [
    {
      "piece": "Salon",
      "photos": [
        {
          "fichier": "salon-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-2",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salon-4",
          "largeur": 1600,
          "hauteur": 1067
        }
      ]
    },
    {
      "piece": "Cuisine",
      "photos": [
        {
          "fichier": "cuisine-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "cuisine-2",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Espace repas",
      "photos": [
        {
          "fichier": "espace-repas-1",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "espace-repas-2",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "espace-repas-3",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    },
    {
      "piece": "Chambre",
      "photos": [
        {
          "fichier": "chambre-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-2",
          "largeur": 1600,
          "hauteur": 1200
        },
        {
          "fichier": "chambre-3",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-4",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "chambre-5",
          "largeur": 1600,
          "hauteur": 1200
        }
      ],
      "equipements": [
        "Lit king size"
      ]
    },
    {
      "piece": "Salle de bain",
      "photos": [
        {
          "fichier": "salle-de-bain-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "salle-de-bain-2",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-3",
          "largeur": 1200,
          "hauteur": 1600
        },
        {
          "fichier": "salle-de-bain-4",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Extérieur",
      "photos": [
        {
          "fichier": "exterieur-1",
          "largeur": 1600,
          "hauteur": 1067
        },
        {
          "fichier": "exterieur-2",
          "largeur": 1067,
          "hauteur": 1600
        },
        {
          "fichier": "exterieur-3",
          "largeur": 1200,
          "hauteur": 1600
        }
      ]
    },
    {
      "piece": "Autres photos",
      "photos": [
        {
          "fichier": "autres-photos-1",
          "largeur": 1600,
          "hauteur": 1200
        }
      ]
    }
  ],
  "couchages": [
    {
      "piece": "Chambre",
      "lit": "1 lit king size",
      "photo": "chambre-1"
    }
  ],
  "description": {
    "intro": [
      "Installé dans une pièce voûtée au cachet médiéval, ce studio à l'abri des regards se trouve au cœur du centre historique de Villeneuve-lès-Avignon.",
      "Une paroi vitrée sépare la cuisine équipée de la chambre. Dehors, une petite terrasse offre une belle vue sur les collines et les monuments.",
      "Pensé pour deux voyageurs."
    ],
    "titre": "Le logement",
    "texte": "Le grand lit de 180 cm est installé sous les voûtes, la salle d'eau a une douche à l'italienne. On rejoint le studio par un passage privé assez escarpé depuis la rue : il ne convient pas aux personnes à mobilité réduite.",
    "listes": [
      {
        "titre": "Couchage",
        "elements": [
          "1 lit 180 cm"
        ]
      },
      {
        "titre": "Cuisine équipée",
        "elements": [
          "Plaques de cuisson et four",
          "Lave-vaisselle",
          "Réfrigérateur et congélateur",
          "Micro-ondes",
          "Machine Nespresso, bouilloire et grille-pain",
          "Café, thé, sucre et épicerie de base à l'arrivée"
        ]
      },
      {
        "titre": "Linge de maison fourni",
        "elements": [
          "Draps et serviettes de toilette",
          "Draps de bain",
          "Produits de toilette"
        ]
      },
      {
        "titre": "Équipements",
        "elements": [
          "Wifi et télévision",
          "Chauffage",
          "Petite terrasse avec vue"
        ]
      }
    ],
    "fin": []
  },
  "equipements": [
    {
      "categorie": "Salle de bain",
      "elements": [
        "Sèche-cheveux",
        "Produits de nettoyage",
        "Shampoing",
        "Savon pour le corps",
        "Eau chaude",
        "Gel douche"
      ]
    },
    {
      "categorie": "Chambre et linge",
      "elements": [
        "Produits de base",
        "Linge de lit",
        "Oreillers et couvertures supplémentaires",
        "Stores ou rideaux occultants",
        "Espace de rangement pour les vêtements : placard, armoire et commode"
      ]
    },
    {
      "categorie": "Divertissement",
      "elements": [
        "Télévision"
      ]
    },
    {
      "categorie": "Chauffage et climatisation",
      "elements": [
        "Chauffage radiant"
      ]
    },
    {
      "categorie": "Sécurité à la maison",
      "elements": [
        "Détecteur de fumée"
      ]
    },
    {
      "categorie": "Internet et bureau",
      "elements": [
        "Wifi"
      ]
    },
    {
      "categorie": "Cuisine et salle à manger",
      "elements": [
        "Cuisine",
        "Réfrigérateur",
        "Four à micro-ondes",
        "Tout le nécessaire pour cuisiner",
        "Vaisselle et couverts",
        "Congélateur",
        "Lave-vaisselle",
        "Four double en acier inoxydable",
        "Bouilloire électrique",
        "Cafetière : Nespresso",
        "Verres à vin",
        "Grille-pain",
        "Plaques de cuisson",
        "Table à manger",
        "Café"
      ]
    },
    {
      "categorie": "Parking et installations",
      "elements": [
        "Stationnement gratuit dans la rue"
      ]
    },
    {
      "categorie": "Services",
      "elements": [
        "Arrivée autonome",
        "Boîte à clé sécurisée"
      ]
    }
  ],
  "nonInclus": [
    "Lave-linge",
    "Climatisation"
  ],
  "arrivee": "à partir de 16:00",
  "depart": "avant 10:00",
  "annulation": "Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est remboursé, sauf la première nuit.",
  "numeroEnregistrement": "",
  "reglement": [
    "Jusqu'à 2 voyageurs",
    "Pas d'animaux",
    "Non fumeur (le vapotage et les cigarettes électroniques sont également concernés)",
    "Calme à respecter de 22:00 à 09:00",
    "Pas de fête ni de soirée"
  ],
  "securite": [
    "Détecteur de monoxyde de carbone non requis",
    "Détecteur de fumée installé",
    "Le logement comprend des marches ou escaliers",
    "Pas d'espace de stationnement sur place"
  ],
  "quartier": [
    "Dans le centre historique médiéval de Villeneuve-lès-Avignon, face à la colline des Mourgues. La Chartreuse, l'abbaye Saint-André et ses jardins, la tour Philippe-le-Bel et le musée Pierre-de-Luxembourg sont tout proches, les commerces et les restaurants à quelques minutes à pied.",
    "Le marché provençal se tient le jeudi matin place Charles-David, la brocante le samedi matin. Avignon et le Palais des Papes sont juste de l'autre côté du Rhône.",
    "Stationnement gratuit dans la rue, à quelques mètres de l'entrée.",
    "L'adresse exacte est communiquée après la réservation."
  ],
  "reservation": "https://chevalier-pms.com/shop/cmxp8fza8000108jr5b8v1ibr#reservation"
}
];

export const logementParSlug = (slug: string | undefined) => LOGEMENTS_VITRINE.find((l) => l.slug === slug);

/*
  L'ordre de la grille : les logements les mieux notés et les plus spacieux d'abord,
  Le 15 et La Bastide (Villeneuve-lès-Avignon) dans la deuxième rangée.
  Un logement ajouté sans être nommé ici se range à la fin, dans l'ordre du fichier.
*/
const ORDRE_AFFICHAGE = [
  "le-saint-charles", "l-adresse", "le-vernet", "le-cornue",
  "le-15", "la-bastide", "le-15-dans-les-arbres", "la-loge",
  "le-paul-sain", "le-havre", "le-11", "le-belvedere",
  "le-guillaume-puy", "le-vernet-lumineux", "l-incontournable", "l-intramuros",
  "la-coulisse", "le-central", "l-ecrin", "la-scene",
  "le-cocon", "l-epi", "le-studio-du-11",
];
const rang = (slug: string) => {
  const i = ORDRE_AFFICHAGE.indexOf(slug);
  return i === -1 ? ORDRE_AFFICHAGE.length : i;
};

/** Les logements dans l'ordre d'affichage ; `premier` passe un ou plusieurs logements en tête, dans cet ordre
 *  (ceux de Villeneuve-lès-Avignon sur les pages de Villeneuve et des Angles). */
export const logementsAffiches = (premier?: string | string[]) => {
  const tete = premier === undefined ? [] : Array.isArray(premier) ? premier : [premier];
  const place = (slug: string) => {
    const i = tete.indexOf(slug);
    return i === -1 ? tete.length + rang(slug) : i;
  };
  return [...LOGEMENTS_VITRINE].sort((a, b) => place(a.slug) - place(b.slug));
};

/** Les logements de Villeneuve-lès-Avignon, dans l'ordre où les pages de Villeneuve et des Angles les montrent. */
export const LOGEMENTS_VILLENEUVE = ["le-15", "le-15-dans-les-arbres", "le-11", "la-bastide", "le-studio-du-11"];

/*
  Les chiffres du site, tirés des fiches : ils suivent tout seuls l'ajout d'un logement
  ou la mise à jour des notes Airbnb. La moyenne est pondérée par le nombre d'avis.
*/
const avecAvis = LOGEMENTS_VITRINE.filter((l) => l.note.avis > 0 && l.note.valeur);
const totalAvis = avecAvis.reduce((n, l) => n + l.note.avis, 0);
const sommeNotes = avecAvis.reduce((n, l) => n + parseFloat(l.note.valeur.replace(",", ".")) * l.note.avis, 0);
export const CHIFFRES_LOGEMENTS = {
  logements: LOGEMENTS_VITRINE.length,
  avis: totalAvis,
  /** Arrondie au dixième, comme sur Airbnb. */
  moyenne: Math.round((sommeNotes / Math.max(1, totalAvis)) * 10) / 10,
};

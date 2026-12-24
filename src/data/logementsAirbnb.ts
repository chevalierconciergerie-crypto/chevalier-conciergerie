/*
  Généré par ~/Documents/claude/logements-outils/preparer-site.py à partir des annonces
  Airbnb : ne pas modifier à la main, relancer le script.

  Pour la fiche façon Airbnb de chaque logement : position (approximative, comme sur
  Airbnb), répartition des notes de 5 à 1 étoile en %, points forts de l'annonce en
  français et en anglais, temps de trajet (itinéraires OpenStreetMap, hors trafic).
  Les commentaires sont dans public/logements/<slug>/avis-<langue>.json.
*/
export type Texte = { fr: string; en: string };
export type IconePoint = "lieu" | "voyageurs" | "parking" | "exterieur" | "cuisine" | "clim" | "chambre" | "maison";
export type TypeLieu = "monument" | "pont" | "marche" | "gare" | "train" | "avion";
export interface Trajet {
  id: string;
  lieu: Texte;
  type: TypeLieu;
  mode: "pied" | "voiture";
  minutes: number;
  km: number;
  lat: number;
  lng: number;
}
export interface InfosAirbnb {
  airbnb: string;
  position: { lat: number; lng: number };
  repartition: number[];
  coupDeCoeur: boolean;
  pointsForts: { icone: IconePoint; titre: Texte; texte: Texte }[];
  trajets: Trajet[];
}

export const INFOS_AIRBNB: Record<string, InfosAirbnb> = {
 "l-adresse": {
  "airbnb": "51156786",
  "position": {
   "lat": 43.9475,
   "lng": 4.8111
  },
  "repartition": [
   83,
   13,
   4,
   0,
   0
  ],
  "coupDeCoeur": true,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Dans la vieille ville fortifiée d'Avignon",
     "en": "In Avignon's walled old town"
    },
    "texte": {
     "fr": "La place Pie est juste à l'extérieur, et le Palais des Papes et le Rocher des Doms sont à environ 10 minutes à pied.",
     "en": "Place Pie is right outside, with Palais des Papes and Rocher des Doms about a 10-min walk away."
    }
   },
   {
    "icone": "cuisine",
    "titre": {
     "fr": "Aménagement spacieux dans un bâtiment historique",
     "en": "Spacious layout in a historic building"
    },
    "texte": {
     "fr": "Un appartement de 70 m² avec de hauts plafonds, une cuisine séparée entièrement équipée et un salon de 30 m².",
     "en": "A 70 sq m apartment with high ceilings, a separate fully equipped kitchen, and a 30 sq m living room."
    }
   },
   {
    "icone": "voyageurs",
    "titre": {
     "fr": "Havre de paix dans une ville animée",
     "en": "Calm retreat in a lively city"
    },
    "texte": {
     "fr": "Les voyageurs soulignent à quel point l'appartement est calme et confortable, même pendant la saison du festival d'Avignon.",
     "en": "Guests highlight how quiet and comfortable the apartment is, even during Avignon's festival season."
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 10,
    "km": 0.7,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 16,
    "km": 1.2,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 2,
    "km": 0.1,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 15,
    "km": 1.1,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 17,
    "km": 8.6,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 62,
    "km": 83.3,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-cocon": {
  "airbnb": "1719537900200467000",
  "position": {
   "lat": 43.9465,
   "lng": 4.8128
  },
  "repartition": [
   50,
   50,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Dans la vieille ville fortifiée d'Avignon",
     "en": "In Avignon's walled old town"
    },
    "texte": {
     "fr": "La place Pie est à quelques pas, et le jardin des Carmes ainsi que la maison Jean-Vilar sont à environ 5 minutes à pied.",
     "en": "Place Pie is steps away, with Carmes Garden and Maison Jean-Vilar about a 5-min walk."
    }
   },
   {
    "icone": "cuisine",
    "titre": {
     "fr": "Studio climatisé avec cuisine",
     "en": "Air-conditioned studio with kitchen"
    },
    "texte": {
     "fr": "Climatisation, cuisine avec plaque de cuisson et réfrigérateur, et arrivée autonome grâce à une boîte à clé sécurisée.",
     "en": "Air conditioning, a kitchen with a cooktop and fridge, and self check-in with a lockbox."
    }
   },
   {
    "icone": "voyageurs",
    "titre": {
     "fr": "Confortable et bien placé",
     "en": "Cozy and well placed"
    },
    "texte": {
     "fr": "Les voyageurs décrivent le studio comme étant bien situé et pratique, et l'un d'entre eux le qualifie de confortable.",
     "en": "Guests describe the studio as well located and practical, with one calling it cozy."
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 13,
    "km": 0.9,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 19,
    "km": 1.4,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 5,
    "km": 0.3,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 15,
    "km": 1.1,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 14,
    "km": 7.5,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 61,
    "km": 78.0,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-cornue": {
  "airbnb": "1707832072374112097",
  "position": {
   "lat": 43.947,
   "lng": 4.8136
  },
  "repartition": [
   79,
   21,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Dans la vieille ville d'Avignon",
     "en": "In Avignon's old town"
    },
    "texte": {
     "fr": "À quelques pas de la place Pie et du jardin des Carmes, avec des musées et des cafés dans toute la vieille ville.",
     "en": "A short walk to Place Pie and Carmes Garden, with museums and cafés throughout the old town"
    }
   },
   {
    "icone": "exterieur",
    "titre": {
     "fr": "Rénovée, avec une cour privée",
     "en": "Renovated with a private courtyard"
    },
    "texte": {
     "fr": "Un appartement récemment rénové avec une cour privée pour se détendre ou dîner à l'extérieur.",
     "en": "A recently renovated apartment with a private courtyard for relaxing or dining outside"
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 12,
    "km": 0.9,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 19,
    "km": 1.4,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 5,
    "km": 0.3,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 16,
    "km": 1.2,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 14,
    "km": 7.5,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 61,
    "km": 78.0,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-havre": {
  "airbnb": "1757070439452965399",
  "position": {
   "lat": 43.947,
   "lng": 4.8136
  },
  "repartition": [
   0,
   0,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Au cœur de la vieille ville d'Avignon",
     "en": "In the heart of Avignon's old town"
    },
    "texte": {
     "fr": "À quelques pas de la place Pie et du musée du Mont-de-Piété, et à environ 5 minutes à pied du jardin des Carmes",
     "en": "Steps from Place Pie and the Musée du Mont de Piété, with Carmes Garden about a 5-min walk away"
    }
   },
   {
    "icone": "exterieur",
    "titre": {
     "fr": "Cuisine et patio pour les repas en plein air",
     "en": "Kitchen and patio for alfresco dining"
    },
    "texte": {
     "fr": "Une cuisine entièrement équipée avec une table à manger et un patio pour les repas en plein air en Provence",
     "en": "A full kitchen with a dining table and a patio for outdoor meals in Provence"
    }
   },
   {
    "icone": "clim",
    "titre": {
     "fr": "Commande de la climatisation à l'année",
     "en": "Climate control year-round"
    },
    "texte": {
     "fr": "La climatisation et le chauffage permettent de maintenir l'appartement confortable pendant les étés chauds et les hivers froids de Provence.",
     "en": "AC and heating keep the apartment comfortable through Provence's hot summers and cool winters"
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 12,
    "km": 0.9,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 19,
    "km": 1.4,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 5,
    "km": 0.3,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 16,
    "km": 1.2,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 14,
    "km": 7.5,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 61,
    "km": 78.0,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "l-ecrin": {
  "airbnb": "1715061228114807201",
  "position": {
   "lat": 43.9449,
   "lng": 4.8078
  },
  "repartition": [
   60,
   40,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Dans le centre de la vieille ville d'Avignon",
     "en": "In central Avignon's old town"
    },
    "texte": {
     "fr": "À quelques pas de la place Agricol Perdiguier, avec le musée Calvet à environ 5 minutes à pied",
     "en": "Steps from Square Agricol Perdiguier, with Musée Calvet about a 5-min walk away"
    }
   },
   {
    "icone": "cuisine",
    "titre": {
     "fr": "Cuisine complète avec espace repas",
     "en": "Full kitchen with dining space"
    },
    "texte": {
     "fr": "Une cuisine entièrement équipée avec four, cafetière et table à manger pour cuisiner à votre rythme",
     "en": "A full kitchen with oven, coffee maker, and dining table for cooking in on your own schedule"
    }
   },
   {
    "icone": "voyageurs",
    "titre": {
     "fr": "Central mais calme, par voyageur",
     "en": "Central yet calm, per guests"
    },
    "texte": {
     "fr": "Les voyageurs soulignent l'emplacement central et le calme de la rue la nuit",
     "en": "Guests highlight the central location and how quiet the street is at night"
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 12,
    "km": 0.8,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 18,
    "km": 1.3,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 9,
    "km": 0.6,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 8,
    "km": 0.6,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 15,
    "km": 7.3,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 62,
    "km": 78.4,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "l-epi": {
  "airbnb": "1676147085221635573",
  "position": {
   "lat": 43.9423,
   "lng": 4.8222
  },
  "repartition": [
   67,
   33,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "À Avignon, près de la vieille ville",
     "en": "In Avignon, near the old town"
    },
    "texte": {
     "fr": "À environ 15 minutes à pied de la place Pie et du jardin des Carmes, dans le centre historique d'Avignon",
     "en": "About a 15-min walk to Place Pie and the Carmes Garden in Avignon's historic center"
    }
   },
   {
    "icone": "cuisine",
    "titre": {
     "fr": "Studio équipé avec machine à expresso et climatisation",
     "en": "Equipped studio with espresso and AC"
    },
    "texte": {
     "fr": "Une machine à expresso, une cuisine équipée et la climatisation pour les chaudes journées provençales",
     "en": "An espresso machine, full kitchen, and air conditioning for warm Provençal days"
    }
   },
   {
    "icone": "voyageurs",
    "titre": {
     "fr": "Impeccable, par voyageur",
     "en": "Spotless, per guests"
    },
    "texte": {
     "fr": "Les voyageurs soulignent la propreté et le bon niveau d'équipement du logement, avec des notes parfaites dans tous les commentaires.",
     "en": "Guests highlight how clean and well-equipped the space is, with spotless marks across reviews"
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 26,
    "km": 1.9,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "voiture",
    "minutes": 5,
    "km": 2.6,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 18,
    "km": 1.3,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 24,
    "km": 1.8,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 13,
    "km": 7.8,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 57,
    "km": 76.9,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "l-incontournable": {
  "airbnb": "1764724277167563446",
  "position": {
   "lat": 43.9484,
   "lng": 4.8107
  },
  "repartition": [
   50,
   0,
   50,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Dans le centre historique d'Avignon",
     "en": "In Avignon's historic center"
    },
    "texte": {
     "fr": "La place Pie est juste à côté, et le Palais des Papes est à environ 10 minutes à pied.",
     "en": "Place Pie is right outside, with the Palais des Papes about a 10-minute walk away."
    }
   },
   {
    "icone": "cuisine",
    "titre": {
     "fr": "Cuisine équipée",
     "en": "Equipped kitchen"
    },
    "texte": {
     "fr": "Cuisinez grâce au four, aux plaques de cuisson et aux ustensiles de cuisine de base présents dans l'appartement.",
     "en": "Cook with an oven, stovetop, and kitchen essentials in the apartment."
    }
   },
   {
    "icone": "voyageurs",
    "titre": {
     "fr": "Arrivée et accueil agréables.",
     "en": "Helpful arrival and hosting"
    },
    "texte": {
     "fr": "Quelques voyageurs mentionnent des instructions d'arrivée claires, un accès facile à trouver ou des hôtes réactifs.",
     "en": "A few guests mention clear arrival instructions, easy-to-find access, or responsive hosts."
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 9,
    "km": 0.6,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 15,
    "km": 1.1,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 2,
    "km": 0.1,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 16,
    "km": 1.2,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 17,
    "km": 8.5,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 61,
    "km": 83.3,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "l-intramuros": {
  "airbnb": "1444130890507558607",
  "position": {
   "lat": 43.95238,
   "lng": 4.81768
  },
  "repartition": [
   67,
   25,
   8,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Dans la vieille ville fortifiée d'Avignon",
     "en": "In Avignon's walled old town"
    },
    "texte": {
     "fr": "Le jardin des Carmes est à quelques pas, et la place Pie ainsi que le Rocher des Doms sont à environ 10 minutes à pied.",
     "en": "Carmes Garden is a short walk away, with Place Pie and Rocher des Doms about a 10-min walk"
    }
   },
   {
    "icone": "cuisine",
    "titre": {
     "fr": "Cuisine complète dans un studio confortable",
     "en": "Full kitchen in a cozy studio"
    },
    "texte": {
     "fr": "Une cuisine entièrement équipée avec four, micro-ondes et cafetière pour préparer vos propres repas",
     "en": "A fully equipped kitchen with oven, microwave, and coffee maker for preparing meals on your own"
    }
   },
   {
    "icone": "voyageurs",
    "titre": {
     "fr": "Victor est un hôte réactif",
     "en": "Victor is a responsive host"
    },
    "texte": {
     "fr": "Les voyageurs soulignent l'emplacement central et décrivent l'hôte, Victor, comme réactif et flexible",
     "en": "Guests highlight the central location and describe the host Victor as responsive and flexible"
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 17,
    "km": 1.2,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 14,
    "km": 1.0,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 14,
    "km": 1.0,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 27,
    "km": 2.0,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 12,
    "km": 7.2,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 58,
    "km": 82.7,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "la-bastide": {
  "airbnb": "1693499702341271653",
  "position": {
   "lat": 43.9751,
   "lng": 4.8034
  },
  "repartition": [
   75,
   25,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "À Villeneuve-lès-Avignon",
     "en": "In Villeneuve-lès-Avignon"
    },
    "texte": {
     "fr": "L'hôte situe le logement dans le centre de Villeneuve-lès-Avignon, une ville à explorer à pied.",
     "en": "The host places the home in central Villeneuve-lès-Avignon, with the town to explore on foot."
    }
   },
   {
    "icone": "parking",
    "titre": {
     "fr": "Parking privatif gratuit",
     "en": "Free private parking"
    },
    "texte": {
     "fr": "Une place de parking privée gratuite permet d'aller et venir facilement en voiture.",
     "en": "A free private parking spot makes it easy to come and go by car."
    }
   },
   {
    "icone": "voyageurs",
    "titre": {
     "fr": "Maison spacieuse et reposante",
     "en": "Spacious, restful home"
    },
    "texte": {
     "fr": "Plusieurs voyageurs récents font l'éloge du logement spacieux et bien équipé, ainsi que de son cadre paisible.",
     "en": "Several recent guests praise the spacious, well-equipped home and its calm setting."
    }
   }
  ],
  "trajets": [
   {
    "id": "fort",
    "lieu": {
     "fr": "Fort Saint-André",
     "en": "Fort Saint-André"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 22,
    "km": 1.6,
    "lat": 43.966229,
    "lng": 4.8011903
   },
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "voiture",
    "minutes": 12,
    "km": 6.0,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "voiture",
    "minutes": 11,
    "km": 5.4,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "voiture",
    "minutes": 14,
    "km": 6.2,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "voiture",
    "minutes": 11,
    "km": 6.5,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 16,
    "km": 10.4,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 67,
    "km": 88.1,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "la-coulisse": {
  "airbnb": "1675465622179282210",
  "position": {
   "lat": 43.9513,
   "lng": 4.8119
  },
  "repartition": [
   88,
   12,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Au cœur d'Avignon",
     "en": "In the heart of Avignon"
    },
    "texte": {
     "fr": "À quelques pas du jardin des Carmes et de la place Pie, dans le centre historique fortifié d'Avignon",
     "en": "Steps from Carmes Garden and Place Pie, in Avignon's walled historic center"
    }
   },
   {
    "icone": "cuisine",
    "titre": {
     "fr": "Cuisine équipée avec climatisation",
     "en": "Equipped kitchen with air conditioning"
    },
    "texte": {
     "fr": "Une cuisine avec cafetière, four à micro-ondes et table à manger, ainsi que la climatisation pour les chaudes journées provençales.",
     "en": "A kitchen with coffee maker, microwave, and dining table, plus AC for warm Provençal days"
    }
   },
   {
    "icone": "voyageurs",
    "titre": {
     "fr": "Calme, central et bien accueilli",
     "en": "Quiet, central, and well hosted"
    },
    "texte": {
     "fr": "Les voyageurs soulignent l'emplacement central mais calme, et plusieurs d'entre eux font l'éloge de la réactivité de l'hôte, Victor.",
     "en": "Guests highlight the central yet quiet location, and several praise host Victor's responsiveness"
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 9,
    "km": 0.6,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 12,
    "km": 0.8,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 7,
    "km": 0.5,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 20,
    "km": 1.5,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 15,
    "km": 7.3,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 61,
    "km": 82.9,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "la-loge": {
  "airbnb": "21074153",
  "position": {
   "lat": 43.94966,
   "lng": 4.80672
  },
  "repartition": [
   81,
   13,
   2,
   2,
   1
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Au cœur de l'Avignon historique",
     "en": "In the heart of historic Avignon"
    },
    "texte": {
     "fr": "À quelques pas du Palais des Papes, avec le Rocher des Doms et le musée Calvet à quelques minutes à pied.",
     "en": "Steps from the Palais des Papes, with Rocher des Doms and Musée Calvet a short walk away"
    }
   },
   {
    "icone": "cuisine",
    "titre": {
     "fr": "Studio bien équipé avec climatisation",
     "en": "Well-equipped studio with A/C"
    },
    "texte": {
     "fr": "Un studio avec climatisation, une cuisine avec four et plaques à induction, et un lave-linge dans le logement",
     "en": "A studio with air conditioning, a kitchen with oven and induction stove, and an in-unit washer"
    }
   },
   {
    "icone": "voyageurs",
    "titre": {
     "fr": "Espace lumineux dans un emplacement privilégié",
     "en": "Bright space in a prime spot"
    },
    "texte": {
     "fr": "Les voyageurs soulignent l'emplacement central et le logement lumineux, décoré avec goût.",
     "en": "Guests highlight the central location and the bright, tastefully decorated space"
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 3,
    "km": 0.2,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 10,
    "km": 0.7,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 8,
    "km": 0.6,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 14,
    "km": 1.0,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 15,
    "km": 7.1,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 64,
    "km": 84.2,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "la-scene": {
  "airbnb": "1619568173869846739",
  "position": {
   "lat": 43.94608,
   "lng": 4.80939
  },
  "repartition": [
   45,
   45,
   9,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Dans la vieille ville historique d'Avignon",
     "en": "In Avignon's historic old town"
    },
    "texte": {
     "fr": "À quelques pas de la place Pie, avec le musée Calvet et le Rocher des Doms à environ 10 minutes à pied",
     "en": "Steps from Place Pie, with Musée Calvet and Rocher des Doms about a 10-min walk away"
    }
   },
   {
    "icone": "exterieur",
    "titre": {
     "fr": "Studio indépendant sur cour",
     "en": "Self-contained studio on a courtyard"
    },
    "texte": {
     "fr": "Un studio calme donnant sur la cour, avec une cuisine, une cafetière et une entrée privée",
     "en": "A quiet courtyard-facing studio with a kitchen, coffee maker, and private entrance"
    }
   },
   {
    "icone": "voyageurs",
    "titre": {
     "fr": "Victor est réactif et serviable",
     "en": "Victor is responsive and helpful"
    },
    "texte": {
     "fr": "Les voyageurs soulignent les réponses rapides de Victor et l'emplacement central accessible à pied",
     "en": "Guests highlight Victor's quick responses and the central, walkable location"
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 11,
    "km": 0.8,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 17,
    "km": 1.3,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 5,
    "km": 0.3,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 12,
    "km": 0.9,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 14,
    "km": 7.2,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 61,
    "km": 78.2,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-central": {
  "airbnb": "1090587620606963444",
  "position": {
   "lat": 43.94777,
   "lng": 4.81431
  },
  "repartition": [
   82,
   10,
   6,
   0,
   2
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Dans la vieille ville fortifiée du centre d'Avignon",
     "en": "In central Avignon's walled old town"
    },
    "texte": {
     "fr": "La place Pie est à quelques pas, et le jardin des Carmes ainsi que la synagogue d'Avignon sont à environ 5 minutes à pied.",
     "en": "Place Pie is steps away, with Carmes Garden and the Avignon Synagogue about a 5-min walk"
    }
   },
   {
    "icone": "cuisine",
    "titre": {
     "fr": "Cuisine avec machine à expresso",
     "en": "Kitchen with espresso machine"
    },
    "texte": {
     "fr": "Une machine à expresso, un four, un mini-réfrigérateur et une table à manger facilitent les repas entre les sorties.",
     "en": "An espresso machine, oven, mini fridge, and dining table make it easy to eat in between outings"
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 14,
    "km": 1.0,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 18,
    "km": 1.3,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 6,
    "km": 0.4,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 18,
    "km": 1.3,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 16,
    "km": 8.5,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 61,
    "km": 83.3,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-vernet-lumineux": {
  "airbnb": "1771579022913771400",
  "position": {
   "lat": 43.9455,
   "lng": 4.8049
  },
  "repartition": [
   33,
   33,
   0,
   0,
   33
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Près de la place Agricol Perdiguier",
     "en": "Near Square Agricol Perdiguier"
    },
    "texte": {
     "fr": "Le square Agricol Perdiguier se trouve à quelques pas, et le musée Calvet est à environ 5 minutes à pied.",
     "en": "Square Agricol Perdiguier is a short walk away, with the Musée Calvet about a 5-min walk away."
    }
   },
   {
    "icone": "cuisine",
    "titre": {
     "fr": "Cachet historique, cuisine moderne",
     "en": "Historic character, modern kitchen"
    },
    "texte": {
     "fr": "L'appartement rénové allie moulures d'époque et parquet à une cuisine équipée et un lave-vaisselle.",
     "en": "The renovated apartment pairs period moldings and parquet with an equipped kitchen and dishwasher."
    }
   },
   {
    "icone": "chambre",
    "titre": {
     "fr": "Aménagement flexible de la chambre",
     "en": "Flexible bedroom layout"
    },
    "texte": {
     "fr": "L'appartement dispose de deux chambres doubles, dont une chambre familiale avec une mezzanine pour les enfants.",
     "en": "The apartment has two double bedrooms, including a family room with a mezzanine for children."
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 11,
    "km": 0.8,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 16,
    "km": 1.2,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 11,
    "km": 0.8,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 7,
    "km": 0.5,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 13,
    "km": 6.6,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 63,
    "km": 79.1,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-vernet": {
  "airbnb": "1683883568806972464",
  "position": {
   "lat": 43.94672,
   "lng": 4.80362
  },
  "repartition": [
   71,
   29,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Au cœur de la vieille ville d'Avignon",
     "en": "In the heart of Avignon's old town"
    },
    "texte": {
     "fr": "À quelques pas du musée Calvet et de l'église Saint-Agricol, avec des cafés et des restaurants tout autour",
     "en": "Steps from Musée Calvet and Église Saint-Agricol, with cafés and restaurants all around"
    }
   },
   {
    "icone": "cuisine",
    "titre": {
     "fr": "Appartement élégant avec une cuisine entièrement équipée",
     "en": "Stylish apartment with a full kitchen"
    },
    "texte": {
     "fr": "Un appartement décoré avec goût avec une cuisine entièrement équipée, un lave-vaisselle et la climatisation",
     "en": "A tastefully decorated apartment with a full kitchen, dishwasher, and air conditioning"
    }
   },
   {
    "icone": "voyageurs",
    "titre": {
     "fr": "Impeccable et pleine de caractère",
     "en": "Spotless and full of character"
    },
    "texte": {
     "fr": "Les voyageurs décrivent un appartement spacieux et impeccable, avec une décoration soignée et un cadre intérieur calme",
     "en": "Guests describe a spacious, spotless apartment with thoughtful décor and a calm interior setting"
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 10,
    "km": 0.7,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 14,
    "km": 1.0,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 11,
    "km": 0.8,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 10,
    "km": 0.7,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 13,
    "km": 6.6,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 63,
    "km": 84.4,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-saint-charles": {
  "airbnb": "32685830",
  "position": {
   "lat": 43.94593,
   "lng": 4.80423
  },
  "repartition": [
   93,
   7,
   0,
   0,
   0
  ],
  "coupDeCoeur": true,
  "pointsForts": [
   {
    "icone": "lieu",
    "titre": {
     "fr": "Dans le centre de la vieille ville d'Avignon",
     "en": "In central Avignon's old town"
    },
    "texte": {
     "fr": "Le musée Calvet et la place Agricol Perdiguier sont à environ 3 minutes à pied, et la gare est à proximité.",
     "en": "The Musée Calvet and Square Agricol Perdiguier are about a 3-min walk, with the train station nearby."
    }
   },
   {
    "icone": "cuisine",
    "titre": {
     "fr": "Cuisine entièrement équipée",
     "en": "Fully equipped kitchen"
    },
    "texte": {
     "fr": "Une cuisine entièrement équipée avec lave-vaisselle, four et plaque de cuisson pour cuisiner à la maison lors de séjours de longue durée.",
     "en": "A fully equipped kitchen with dishwasher, oven, and stovetop for cooking at home during longer stays."
    }
   }
  ],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 10,
    "km": 0.7,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 14,
    "km": 1.0,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 10,
    "km": 0.7,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 9,
    "km": 0.6,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 12,
    "km": 6.5,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 63,
    "km": 79.0,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-paul-sain": {
  "airbnb": "1830677535045751540",
  "position": {
   "lat": 43.94875,
   "lng": 4.81139
  },
  "repartition": [
   0,
   0,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 9,
    "km": 0.6,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 15,
    "km": 1.1,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 3,
    "km": 0.2,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 17,
    "km": 1.3,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 16,
    "km": 8.5,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 61,
    "km": 83.3,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-belvedere": {
  "airbnb": "1826995609763344885",
  "position": {
   "lat": 43.9495,
   "lng": 4.8108
  },
  "repartition": [
   0,
   0,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 7,
    "km": 0.5,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 14,
    "km": 1.0,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 5,
    "km": 0.3,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 18,
    "km": 1.3,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 16,
    "km": 8.5,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 61,
    "km": 83.2,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-guillaume-puy": {
  "airbnb": "1199064805489396374",
  "position": {
   "lat": 43.9501,
   "lng": 4.8142
  },
  "repartition": [
   0,
   0,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [],
  "trajets": [
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 12,
    "km": 0.8,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "pied",
    "minutes": 15,
    "km": 1.1,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "pied",
    "minutes": 8,
    "km": 0.5,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "pied",
    "minutes": 21,
    "km": 1.5,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 15,
    "km": 8.2,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 59,
    "km": 83.0,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-15": {
  "airbnb": "751862591608048903",
  "position": {
   "lat": 43.9614,
   "lng": 4.7978
  },
  "repartition": [
   100,
   0,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [],
  "trajets": [
   {
    "id": "fort",
    "lieu": {
     "fr": "Fort Saint-André",
     "en": "Fort Saint-André"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 11,
    "km": 0.8,
    "lat": 43.966229,
    "lng": 4.8011903
   },
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "voiture",
    "minutes": 10,
    "km": 4.5,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "voiture",
    "minutes": 8,
    "km": 4.0,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "voiture",
    "minutes": 12,
    "km": 4.7,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "voiture",
    "minutes": 9,
    "km": 5.0,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 14,
    "km": 8.9,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 65,
    "km": 86.6,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-15-dans-les-arbres": {
  "airbnb": "745435928337440818",
  "position": {
   "lat": 43.9614,
   "lng": 4.7978
  },
  "repartition": [
   94,
   6,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [],
  "trajets": [
   {
    "id": "fort",
    "lieu": {
     "fr": "Fort Saint-André",
     "en": "Fort Saint-André"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 11,
    "km": 0.8,
    "lat": 43.966229,
    "lng": 4.8011903
   },
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "voiture",
    "minutes": 10,
    "km": 4.5,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "voiture",
    "minutes": 8,
    "km": 4.0,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "voiture",
    "minutes": 12,
    "km": 4.7,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "voiture",
    "minutes": 9,
    "km": 5.0,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 14,
    "km": 8.9,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 65,
    "km": 86.6,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-11": {
  "airbnb": "1117953088284745690",
  "position": {
   "lat": 43.9615,
   "lng": 4.7977
  },
  "repartition": [
   100,
   0,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [],
  "trajets": [
   {
    "id": "fort",
    "lieu": {
     "fr": "Fort Saint-André",
     "en": "Fort Saint-André"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 11,
    "km": 0.8,
    "lat": 43.966229,
    "lng": 4.8011903
   },
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "voiture",
    "minutes": 10,
    "km": 4.5,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "voiture",
    "minutes": 8,
    "km": 4.0,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "voiture",
    "minutes": 12,
    "km": 4.7,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "voiture",
    "minutes": 9,
    "km": 5.0,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 14,
    "km": 8.9,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 65,
    "km": 86.6,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 },
 "le-studio-du-11": {
  "airbnb": "1146885092487586461",
  "position": {
   "lat": 43.9615,
   "lng": 4.7977
  },
  "repartition": [
   0,
   0,
   0,
   0,
   0
  ],
  "coupDeCoeur": false,
  "pointsForts": [],
  "trajets": [
   {
    "id": "fort",
    "lieu": {
     "fr": "Fort Saint-André",
     "en": "Fort Saint-André"
    },
    "type": "monument",
    "mode": "pied",
    "minutes": 11,
    "km": 0.8,
    "lat": 43.966229,
    "lng": 4.8011903
   },
   {
    "id": "palais",
    "lieu": {
     "fr": "Palais des Papes",
     "en": "Palais des Papes"
    },
    "type": "monument",
    "mode": "voiture",
    "minutes": 10,
    "km": 4.5,
    "lat": 43.9507081,
    "lng": 4.8076851
   },
   {
    "id": "pont",
    "lieu": {
     "fr": "Pont d'Avignon",
     "en": "Pont d'Avignon"
    },
    "type": "pont",
    "mode": "voiture",
    "minutes": 8,
    "km": 4.0,
    "lat": 43.9537488,
    "lng": 4.8050933
   },
   {
    "id": "halles",
    "lieu": {
     "fr": "Les Halles d'Avignon",
     "en": "Les Halles food market"
    },
    "type": "marche",
    "mode": "voiture",
    "minutes": 12,
    "km": 4.7,
    "lat": 43.9476394,
    "lng": 4.810267
   },
   {
    "id": "gare",
    "lieu": {
     "fr": "Gare d'Avignon Centre",
     "en": "Avignon Centre station"
    },
    "type": "gare",
    "mode": "voiture",
    "minutes": 9,
    "km": 5.0,
    "lat": 43.941688,
    "lng": 4.8052782
   },
   {
    "id": "tgv",
    "lieu": {
     "fr": "Gare d'Avignon TGV",
     "en": "Avignon TGV station"
    },
    "type": "train",
    "mode": "voiture",
    "minutes": 14,
    "km": 8.9,
    "lat": 43.9218326,
    "lng": 4.7857609
   },
   {
    "id": "aeroport",
    "lieu": {
     "fr": "Aéroport Marseille Provence",
     "en": "Marseille Provence Airport"
    },
    "type": "avion",
    "mode": "voiture",
    "minutes": 65,
    "km": 86.6,
    "lat": 43.4434016,
    "lng": 5.2202145
   }
  ]
 }
};

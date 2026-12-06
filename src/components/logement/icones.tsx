import type { LucideIcon } from "lucide-react";
import {
  Accessibility,
  AlarmSmoke,
  Archive,
  Armchair,
  Baby,
  Bath,
  BedDouble,
  Blinds,
  BookOpen,
  BriefcaseMedical,
  Building2,
  CalendarDays,
  Car,
  Cctv,
  CircleCheck,
  Coffee,
  CookingPot,
  Dices,
  DoorClosed,
  Droplets,
  Fan,
  FireExtinguisher,
  Flame,
  Heater,
  House,
  KeyRound,
  Landmark,
  Laptop,
  Luggage,
  Map as IconeCarte,
  MapPin,
  MessageSquare,
  Microwave,
  Package,
  Plane,
  Refrigerator,
  Sandwich,
  Shirt,
  ShowerHead,
  Snowflake,
  Speaker,
  SprayCan,
  Store,
  Tag,
  TrainFront,
  TramFront,
  Trees,
  Tv,
  Users,
  Utensils,
  UtensilsCrossed,
  WashingMachine,
  Wifi,
  Wind,
  Wine,
} from "lucide-react";
import type { IconePoint, TypeLieu } from "@/data/logementsAirbnb";

/*
  Une icône par équipement, au trait fin comme sur Airbnb. Les noms viennent des annonces
  (« Cafetière : machine à expresso », « TV HD avec Netflix »…) : on reconnaît le début ou un
  mot clé plutôt que le nom exact, pour qu'un logement ajouté ait aussi ses icônes.
*/
const REGLES: [RegExp, LucideIcon][] = [
  [/wifi|ethernet|routeur/i, Wifi],
  [/climatisation/i, Snowflake],
  [/ventilateur/i, Fan],
  [/chauffage/i, Heater],
  [/^tv|télévision/i, Tv],
  [/micro-ondes/i, Microwave],
  [/réfrigérateur|congélateur/i, Refrigerator],
  [/lave-vaisselle/i, Droplets],
  [/lave-linge|sèche-linge|laverie/i, WashingMachine],
  [/^four|barbecue|plaques de cuisson/i, Flame],
  [/cuisin|tout le nécessaire pour cuisiner/i, CookingPot],
  [/café|cafetière|bouilloire/i, Coffee],
  [/verres à vin/i, Wine],
  [/grille-pain/i, Sandwich],
  [/table à manger|espace repas/i, UtensilsCrossed],
  [/vaisselle/i, Utensils],
  [/linge de lit|oreillers/i, BedDouble],
  [/^lit |table à langer/i, Baby],
  [/cintres|fer à repasser|étendoir/i, Shirt],
  [/rangement/i, Archive],
  [/rideaux|stores/i, Blinds],
  [/baignoire/i, Bath],
  [/sèche-cheveux/i, Wind],
  [/eau chaude|gel douche|savon|shampoing/i, ShowerHead],
  [/produits de nettoyage|ménage/i, SprayCan],
  [/produits de base/i, Package],
  [/fumée|monoxyde/i, AlarmSmoke],
  [/extincteur/i, FireExtinguisher],
  [/premiers secours/i, BriefcaseMedical],
  [/caméra/i, Cctv],
  [/espace de travail/i, Laptop],
  [/livres/i, BookOpen],
  [/audio/i, Speaker],
  [/jeux/i, Dices],
  [/entrée privée/i, DoorClosed],
  [/arrivée autonome|boîte à clé|clés/i, KeyRound],
  [/longue durée/i, CalendarDays],
  [/bagages/i, Luggage],
  [/stationnement|parking/i, Car],
  [/ascenseur|vue sur la ville|vue panoramique/i, Building2],
  [/plain-pied/i, Accessibility],
  [/mobilier d'extérieur/i, Armchair],
  [/jardin|patio|balcon/i, Trees],
];
export const iconeEquipement = (nom: string): LucideIcon => REGLES.find(([r]) => r.test(nom))?.[1] ?? CircleCheck;

export const ICONES_NOTES: Record<string, LucideIcon> = {
  Propreté: SprayCan,
  Précision: CircleCheck,
  Arrivée: KeyRound,
  Communication: MessageSquare,
  Emplacement: IconeCarte,
  "Qualité-prix": Tag,
};

export const ICONES_TRAJETS: Record<TypeLieu, LucideIcon> = {
  monument: Landmark,
  pont: MapPin,
  marche: Store,
  gare: TramFront,
  train: TrainFront,
  avion: Plane,
};

export const ICONES_POINTS: Record<IconePoint, LucideIcon> = {
  lieu: MapPin,
  voyageurs: Users,
  parking: Car,
  exterieur: Trees,
  cuisine: CookingPot,
  clim: Snowflake,
  chambre: BedDouble,
  maison: House,
};

/** L'étoile pleine des notes. */
export function Etoile({ taille = 12 }: { taille?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={taille} height={taille} aria-hidden="true" fill="currentColor" style={{ display: "inline-block", flex: "none" }}>
      <path d="M15.1 1.58l-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z" />
    </svg>
  );
}

import { useEffect, useRef, useState } from "react";
import { useLangue, useT } from "@/i18n/langue";
import type { Trajet } from "@/data/logementsAirbnb";

/*
  La carte de l'emplacement, comme sur Airbnb : un cercle autour du quartier (l'adresse
  exacte n'est donnée qu'après la réservation), la maison au centre, les lieux proches en
  étiquettes. MapLibre et les tuiles libres d'OpenFreeMap (données OpenStreetMap), chargés
  seulement quand la carte approche de l'écran. Molette + Ctrl (⌘ sur Mac) pour zoomer,
  deux doigts sur téléphone : la page continue de défiler normalement.
*/

const STYLE = "https://tiles.openfreemap.org/styles/liberty";
const RAYON_M = 250;
/* Dans les remparts, tout est à quelques rues : on part assez près pour lire le quartier. */
const zoomDepart = (el: HTMLElement | null) => (el && el.clientHeight < 400 ? 14.2 : 14.8);
const MAISON =
  '<svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M17.7 3.3a2.5 2.5 0 0 0-3.4 0L3.4 13.6A2 2 0 0 0 4.8 17H6v10a2 2 0 0 0 2 2h5v-7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v7h5a2 2 0 0 0 2-2V17h1.2a2 2 0 0 0 1.4-3.4z"/></svg>';

function cercle(lat: number, lng: number, rayon: number) {
  const points: [number, number][] = [];
  for (let k = 0; k <= 64; k++) {
    const a = (k / 64) * 2 * Math.PI;
    points.push([lng + (rayon / (111320 * Math.cos((lat * Math.PI) / 180))) * Math.cos(a), lat + (rayon / 111320) * Math.sin(a)]);
  }
  return { type: "Feature" as const, properties: {}, geometry: { type: "Polygon" as const, coordinates: [points] } };
}

type Lib = typeof import("maplibre-gl");

export default function CarteEmplacement({ position, trajets, actif, choisir }: { position: { lat: number; lng: number }; trajets: Trajet[]; actif: Trajet | null; choisir: (t: Trajet | null) => void }) {
  const t = useT();
  const { langue } = useLangue();
  const boite = useRef<HTMLDivElement>(null);
  const carte = useRef<InstanceType<Lib["Map"]> | null>(null);
  const etiquettes = useRef<Map<string, HTMLElement>>(new Map());
  const [visible, setVisible] = useState(false);
  const [prete, setPrete] = useState(false);
  const [echec, setEchec] = useState(false);
  const { lat, lng } = position;

  useEffect(() => {
    const el = boite.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && setVisible(true), { rootMargin: "500px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !boite.current) return;
    let annule = false;
    const pastilles = etiquettes.current;
    (async () => {
      try {
        const mod = await import("maplibre-gl");
        await import("maplibre-gl/dist/maplibre-gl.css");
        const ml = ((mod as unknown as { default?: Lib }).default ?? mod) as Lib;
        if (annule || !boite.current) return;
        const map = new ml.Map({
          container: boite.current,
          style: STYLE,
          center: [lng, lat],
          zoom: zoomDepart(boite.current),
          minZoom: 7,
          maxZoom: 17,
          cooperativeGestures: true,
          attributionControl: { compact: true },
          locale: {
            "CooperativeGesturesHandler.WindowsHelpText": t("Utilisez Ctrl + molette pour zoomer sur la carte"),
            "CooperativeGesturesHandler.MacHelpText": t("Utilisez ⌘ + molette pour zoomer sur la carte"),
            "CooperativeGesturesHandler.MobileHelpText": t("Utilisez deux doigts pour déplacer la carte"),
            "NavigationControl.ZoomIn": t("Zoom avant"),
            "NavigationControl.ZoomOut": t("Zoom arrière"),
          },
        });
        carte.current = map;
        map.addControl(new ml.NavigationControl({ showCompass: false }), "top-right");

        map.on("load", () => {
          map.addSource("zone", { type: "geojson", data: cercle(lat, lng, RAYON_M) });
          map.addLayer({ id: "zone", type: "fill", source: "zone", paint: { "fill-color": "#ff385c", "fill-opacity": 0.16 } });
          // Les crédits restent derrière le petit « i », comme le logo discret d'Airbnb.
          boite.current?.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show");
          setPrete(true);
        });
        map.on("error", (e) => {
          if (!map.loaded() && (e as { error?: { status?: number } }).error?.status) setEchec(true);
        });

        const maison = document.createElement("div");
        maison.className = "lgt-carte__maison";
        maison.innerHTML = MAISON;
        maison.setAttribute("aria-label", t("Le logement (emplacement approximatif)"));
        new ml.Marker({ element: maison }).setLngLat([lng, lat]).addTo(map);

        for (const tr of trajets) {
          const enveloppe = document.createElement("div");
          const pastille = document.createElement("button");
          pastille.type = "button";
          pastille.className = "lgt-carte__lieu";
          pastille.textContent = tr.lieu[langue];
          pastille.addEventListener("click", (ev) => {
            ev.stopPropagation();
            choisir(tr);
          });
          enveloppe.appendChild(pastille);
          pastilles.set(tr.id, pastille);
          new ml.Marker({ element: enveloppe, anchor: "bottom", offset: [0, -4] }).setLngLat([tr.lng, tr.lat]).addTo(map);
        }
      } catch {
        setEchec(true);
      }
    })();
    return () => {
      annule = true;
      carte.current?.remove();
      carte.current = null;
      pastilles.clear();
    };
    // La carte n'est créée qu'une fois par logement (la fiche est remontée à chaque logement).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  useEffect(() => {
    const map = carte.current;
    etiquettes.current.forEach((el, id) => el.classList.toggle("is-actif", id === actif?.id));
    if (!map || !prete) return;
    if (actif) {
      // Les étiquettes sont centrées sur leur point : assez de marge pour qu'elles ne débordent pas.
      const marge = (boite.current?.clientWidth ?? 600) < 500 ? 100 : 80;
      map.fitBounds(
        [
          [Math.min(lng, actif.lng), Math.min(lat, actif.lat)],
          [Math.max(lng, actif.lng), Math.max(lat, actif.lat)],
        ],
        { padding: { top: 70, bottom: 50, left: marge, right: marge }, maxZoom: 15.5, duration: 900 },
      );
    } else {
      map.flyTo({ center: [lng, lat], zoom: zoomDepart(boite.current), duration: 900 });
    }
  }, [actif, prete, lat, lng]);

  return (
    <div className="lgt-carte">
      <div ref={boite} className="lgt-carte__fond" />
      {!prete && <p className="lgt-carte__attente">{echec ? t("La carte n'a pas pu être chargée.") : t("Chargement de la carte…")}</p>}
      {actif && prete && (
        <button type="button" className="lgt-carte__recentrer" onClick={() => choisir(null)}>
          {t("Revenir au logement")}
        </button>
      )}
    </div>
  );
}

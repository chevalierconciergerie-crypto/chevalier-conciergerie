import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, LayoutGrid, Share } from "lucide-react";
import Visionneuse from "@/components/accueil/Visionneuse";
import { useLangue, useT } from "@/i18n/langue";
import { photoPleine, vignette, type LogementVitrine, type Photo } from "@/data/logementsVitrine";
import { useVerrouDefilement } from "./Fenetre";

/* Une photo de la fiche, rangée avec le nom de sa pièce. */
export interface PhotoPiece extends Photo {
  piece: string;
}

/** Toutes les photos, dans l'ordre des pièces (celui de la visite photo et de la visionneuse). */
export const photosDe = (l: LogementVitrine): PhotoPiece[] => l.pieces.flatMap((p) => p.photos.map((ph) => ({ ...ph, piece: p.piece })));

function Image({ logement, photo, grande = false, chargement = "lazy", tailles = "100vw" }: { logement: LogementVitrine; photo: PhotoPiece; grande?: boolean; chargement?: "lazy" | "eager"; tailles?: string }) {
  const t = useT();
  return (
    <img
      src={grande ? photoPleine(logement.slug, photo.fichier) : vignette(logement.slug, photo.fichier)}
      srcSet={`${vignette(logement.slug, photo.fichier)} 800w, ${photoPleine(logement.slug, photo.fichier)} 1600w`}
      sizes={tailles}
      width={photo.largeur}
      height={photo.hauteur}
      alt={`${t(photo.piece)} — ${logement.nom}`}
      loading={chargement}
      decoding="async"
    />
  );
}

/* Les cinq photos du haut de l'annonce, sur ordinateur et tablette. */
export function Mosaique({ logement, photos, ouvrir }: { logement: LogementVitrine; photos: PhotoPiece[]; ouvrir: (piece?: string) => void }) {
  const t = useT();
  return (
    <div className="lgt-mosaique">
      {logement.mosaique.map((nom, i) => {
        const photo = photos.find((p) => p.fichier === nom) ?? photos[i];
        if (!photo) return null;
        return (
          <button key={nom} type="button" className={`lgt-mosaique__case lgt-mosaique__case--${i}`} onClick={() => ouvrir(photo.piece)} aria-label={`${t("Voir les photos :")} ${t(photo.piece)}`}>
            <Image logement={logement} photo={photo} grande={i === 0} chargement={i === 0 ? "eager" : "lazy"} tailles={i === 0 ? "50vw" : "25vw"} />
          </button>
        );
      })}
      <button type="button" className="lgt-mosaique__tout" onClick={() => ouvrir()}>
        <LayoutGrid size={16} strokeWidth={1.8} />
        {t("Afficher toutes les photos")}
      </button>
    </div>
  );
}

/* Sur téléphone : toutes les photos à faire glisser, avec le compteur en bas à droite. */
export function CarrouselMobile({ logement, photos, ouvrir, partager }: { logement: LogementVitrine; photos: PhotoPiece[]; ouvrir: (piece?: string) => void; partager: () => void }) {
  const t = useT();
  const { lien } = useLangue();
  const piste = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);

  const defiler = () => {
    const el = piste.current;
    if (!el) return;
    setI(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
  };

  return (
    <div className="lgt-carrousel">
      <div className="lgt-carrousel__piste" ref={piste} onScroll={defiler}>
        {photos.map((p, k) => (
          <button key={p.fichier} type="button" className="lgt-carrousel__photo" onClick={() => ouvrir(p.piece)} aria-label={`${t("Photo")} ${k + 1} / ${photos.length} : ${t(p.piece)}`}>
            <Image logement={logement} photo={p} chargement={k === 0 ? "eager" : "lazy"} />
          </button>
        ))}
      </div>
      <div className="lgt-carrousel__boutons">
        <Link className="lgt-rond lgt-rond--blanc" to={`${lien("/")}#logements`} aria-label={t("Retour aux logements")}>
          <ChevronLeft size={18} strokeWidth={2.2} />
        </Link>
        <button type="button" className="lgt-rond lgt-rond--blanc" onClick={partager} aria-label={t("Partager")}>
          <Share size={16} strokeWidth={2} />
        </button>
      </div>
      <p className="lgt-carrousel__compteur" aria-hidden="true">
        {i + 1} / {photos.length}
      </p>
    </div>
  );
}

/*
  « Afficher toutes les photos » : la visite photo d'Airbnb, pièce par pièce (vignettes des
  pièces en haut, puis les photos de chacune). Un clic sur une photo l'ouvre en plein écran.
*/
export function VisitePhotos({ logement, photos, piece, fermer }: { logement: LogementVitrine; photos: PhotoPiece[]; piece?: string; fermer: () => void }) {
  const t = useT();
  const corps = useRef<HTMLDivElement>(null);
  const [vue, setVue] = useState<number | null>(null);
  useVerrouDefilement();

  const photosVisionneuse = useMemo(
    () => photos.map((p) => ({ src: photoPleine(logement.slug, p.fichier), legende: `${t(p.piece)} · ${logement.nom}` })),
    [photos, logement, t],
  );
  const fermerVue = useCallback(() => setVue(null), []);

  const aller = useCallback((p: string, doux = true) => {
    const boite = corps.current;
    const el = [...(boite?.querySelectorAll<HTMLElement>("[data-piece]") ?? [])].find((x) => x.dataset.piece === p);
    if (!boite || !el) return;
    boite.scrollTo({ top: el.offsetTop - 72, behavior: doux ? "smooth" : "auto" });
  }, []);

  useEffect(() => {
    corps.current?.focus({ preventScroll: true });
    if (piece) requestAnimationFrame(() => aller(piece, false));
  }, [piece, aller]);

  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (e.key === "Escape" && vue === null) fermer();
    };
    window.addEventListener("keydown", touche);
    return () => window.removeEventListener("keydown", touche);
  }, [fermer, vue]);

  return (
    <div className="lgt-visite" data-lenis-prevent role="dialog" aria-modal="true" aria-label={t("Visite photo")} ref={corps} tabIndex={-1}>
      <div className="lgt-visite__barre">
        <button type="button" className="lgt-rond" onClick={fermer} aria-label={t("Fermer la visite photo")}>
          <ChevronLeft size={20} strokeWidth={2} />
        </button>
      </div>
      <div className="lgt-visite__contenu">
        <h2 className="lgt-visite__titre">{t("Visite photo")}</h2>
        <ul className="lgt-visite__pieces">
          {logement.pieces.map((p) => {
            const premiere = p.photos[0];
            if (!premiere) return null;
            return (
              <li key={p.piece}>
                <button type="button" onClick={() => aller(p.piece)}>
                  <img src={vignette(logement.slug, premiere.fichier)} alt="" width={premiere.largeur} height={premiere.hauteur} loading="lazy" decoding="async" />
                  <span>{t(p.piece)}</span>
                </button>
              </li>
            );
          })}
        </ul>
        {logement.pieces.map((p) => {
          const liste = photos.filter((ph) => ph.piece === p.piece);
          const impair = (liste.length - 1) % 2 === 1;
          return (
            <section key={p.piece} className="lgt-visite__piece" data-piece={p.piece}>
              <h3>{t(p.piece)}</h3>
              <div className={`lgt-visite__grille${impair ? " lgt-visite__grille--impair" : ""}`}>
                {liste.map((ph) => (
                  <button key={ph.fichier} type="button" onClick={() => setVue(photos.indexOf(ph))} aria-label={`${t("Agrandir la photo")} — ${t(ph.piece)}`}>
                    <Image logement={logement} photo={ph} tailles="(min-width: 744px) 50vw, 100vw" />
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      {vue !== null && <Visionneuse photos={photosVisionneuse} depart={vue} fermer={fermerVue} />}
    </div>
  );
}

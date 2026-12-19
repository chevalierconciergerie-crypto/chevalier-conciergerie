import { useState } from "react";
import { Link } from "react-router-dom";
import { useLangue, useT } from "@/i18n/langue";
import { CHIFFRES_LOGEMENTS, chiffreNote, dossierLogement, logementsAffiches, photoPleine, typeCourt, villeDe, vignette, type LogementVitrine } from "@/data/logementsVitrine";
import { ChiffreDefile, Revele, TitreAnime } from "./Primitives";

/** Sur téléphone, les premières cartes ; les autres derrière « Afficher les 18 logements ». */
const PREMIERES_MOBILE = 6;

/*
  Une carte par logement, dessinée comme celles d'Airbnb (demande de Victor, 6 déc. 2026,
  après celle du site de Serge : une seule photo, la plus belle, avec le même cadre) : photo
  aux coins arrondis, « Coup de cœur voyageurs » posé dessus quand l'annonce l'a, puis
  « Appartement · Avignon » et la note, le nom et les chambres en gris.
*/
function CarteLogement({ logement: l, rang }: { logement: LogementVitrine; rang: number }) {
  const t = useT();
  const { langue, lien } = useLangue();
  const couverture = l.mosaique[0];
  const pieces = l.details.filter((d) => !/voyageur|salle/.test(d));
  return (
    <Revele as="li" delai={(rang % 4) * 80} className={rang >= PREMIERES_MOBILE ? "chv-carte-logement--suite" : undefined}>
      <Link to={lien(dossierLogement(l.slug))} className="chv-carte-logement">
        <span className="chv-carte-logement__photo">
          <img
            src={vignette(l.slug, couverture)}
            srcSet={`${vignette(l.slug, couverture)} 800w, ${photoPleine(l.slug, couverture)} 1600w`}
            sizes="(min-width: 1200px) 290px, (min-width: 560px) 45vw, 100vw"
            alt={`${l.nom}, ${t(l.lieu)}`}
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
          />
          {l.coupDeCoeur && <span className="chv-carte-logement__badge">{t("Coup de cœur voyageurs")}</span>}
        </span>
        <span className="chv-carte-logement__texte">
          <span className="chv-carte-logement__ligne">
            <span className="chv-carte-logement__type">
              {t(typeCourt(l))} · {villeDe(l)}
            </span>
            <span className="chv-carte-logement__note">
              <svg viewBox="0 0 32 32" width="12" height="12" fill="currentColor" aria-hidden="true">
                <path d="M15.1 1.58l-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z" />
              </svg>
              {l.note.nouveau || !l.note.avis ? (
                t("Nouveau")
              ) : (
                <>
                  <span className="chv-visuel-cache">{t("Note moyenne")} </span>
                  {chiffreNote(l.note.valeur, langue)} ({l.note.avis})
                </>
              )}
            </span>
          </span>
          <span className="chv-carte-logement__gris">{l.nom}</span>
          <span className="chv-carte-logement__gris">{pieces.map((d) => t(d)).join(" · ")}</span>
        </span>
      </Link>
    </Revele>
  );
}

/*
  Nos logements, sous les avis : quatre cartes par rangée sur ordinateur ; sur téléphone,
  une par rangée comme dans l'appli Airbnb, les six premières puis un bouton pour le reste
  (toutes restent dans la page, pour Google). Sous le titre, le parc en une ligne : combien
  de logements, et ce qu'en disent les voyageurs sur Airbnb (chiffres calculés depuis les fiches).

  `premier` met un ou plusieurs logements en tête : ceux de Villeneuve-lès-Avignon sur la page de Villeneuve.
*/
export function LogementsAccueil({ premier }: { premier?: string | string[] }) {
  const t = useT();
  const { langue } = useLangue();
  const [tout, setTout] = useState(false);
  const { logements, avis, moyenne } = CHIFFRES_LOGEMENTS;
  const liste = logementsAffiches(premier);
  return (
    <section id="logements" className="chv-section chv-logements" aria-labelledby="chv-titre-logements">
      <div id="chv-titre-logements" className="chv-entete-section">
        <TitreAnime lignes={[t("Nos logements")]} />
      </div>
      <Revele as="p" className="chv-logements__chapeau">
        <span className="chv-logements__parc">
          <ChiffreDefile valeur={logements} /> {t("logements à Avignon et à")} <span className="chv-logements__ville">Villeneuve-lès-Avignon</span>
        </span>
        <span className="chv-logements__point" aria-hidden="true"> · </span>
        <span className="chv-logements__note">
          ★ {chiffreNote(moyenne.toFixed(1).replace(".", ","), langue)} {t("de moyenne sur")} <ChiffreDefile valeur={avis} /> {t("avis Airbnb")}
        </span>
      </Revele>
      <ul className={`chv-logements__grille${tout ? " est-complete" : ""}`}>
        {liste.map((l, i) => (
          <CarteLogement key={l.slug} logement={l} rang={i} />
        ))}
      </ul>
      {!tout && liste.length > PREMIERES_MOBILE && (
        <p className="chv-logements__plus">
          <button type="button" onClick={() => setTout(true)}>
            {t("Afficher les")} {liste.length} {t("logements")}
          </button>
        </p>
      )}
    </section>
  );
}

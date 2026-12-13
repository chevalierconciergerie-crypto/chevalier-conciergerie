import { Link } from "react-router-dom";
import { CalendarCheck, KeyRound, Users } from "lucide-react";
import { useLangue, useT } from "@/i18n/langue";
import { TELEPHONE, lienWhatsApp } from "@/data/accueil";
import { chiffreNote, typeDe, villeDe, type LogementVitrine } from "@/data/logementsVitrine";
import { Etoile } from "./icones";

/*
  La réservation, du dessin d'Airbnb mais sans dates ni voyageurs à choisir : le bouton mène
  à la page du logement dans Chevalier PMS, où l'on voit le calendrier, le prix, et où l'on
  paie (réservation directe). Sans page de réservation, il mène au formulaire de contact.
*/

/** Le bouton rose « Réserver » de la carte et de la barre du bas. */
function BoutonRose({ logement, className = "" }: { logement: LogementVitrine; className?: string }) {
  const t = useT();
  const { lien } = useLangue();
  const classes = `lgt-bouton-rose ${className}`;
  if (logement.reservation) {
    return (
      <a className={classes} href={logement.reservation} target="_blank" rel="noopener">
        {t("Réserver")}
      </a>
    );
  }
  return (
    <Link className={classes} to={lien("/contact")}>
      {t("Réserver")}
    </Link>
  );
}

/** « ★ 4,71 · 14 commentaires », ou « Nouveau » tant qu'il y a moins de cinq avis. */
export function NoteCourte({ logement, entre = " · " }: { logement: LogementVitrine; entre?: string }) {
  const t = useT();
  const { langue } = useLangue();
  if (logement.note.nouveau || !logement.note.avis) return <>{t("Nouveau")}</>;
  return (
    <>
      <strong>{chiffreNote(logement.note.valeur, langue)}</strong>
      {entre}
      {logement.note.avis} {t(logement.note.avis > 1 ? "commentaires" : "commentaire")}
    </>
  );
}

/** La carte collée à droite sur ordinateur. */
export function CarteReservation({ logement: l }: { logement: LogementVitrine }) {
  const t = useT();
  const { langue } = useLangue();
  const [premiere, ...suite] = t(l.annulation).split(/(?<=\.)\s+/);
  const voyageurs = l.details.find((d) => /voyageur/.test(d));
  const reste = l.details.filter((d) => d !== voyageurs);
  return (
    <div className="lgt-reserver">
      <p className="lgt-reserver__titre">
        {langue === "en" ? `${t(typeDe(l))} in ${villeDe(l)}` : `${typeDe(l)} à ${villeDe(l)}`}
      </p>
      <p className="lgt-reserver__note-haut">
        <Etoile taille={12} /> <NoteCourte logement={l} />
      </p>

      <ul className="lgt-reserver__liste">
        <li>
          <Users size={22} strokeWidth={1.6} aria-hidden="true" />
          <span>
            <strong>{voyageurs ? `${t("Jusqu'à")} ${t(voyageurs)}` : l.nom}</strong>
            {reste.map((d) => t(d)).join(" · ")}
          </span>
        </li>
        <li>
          <KeyRound size={22} strokeWidth={1.6} aria-hidden="true" />
          <span>
            <strong>
              {t("Arrivée")} {t(l.arrivee)}
            </strong>
            {l.depart && (
              <>
                {t("Départ")} {t(l.depart)}
              </>
            )}
          </span>
        </li>
        <li>
          <CalendarCheck size={22} strokeWidth={1.6} aria-hidden="true" />
          <span>
            <strong>{premiere}</strong>
            {suite.join(" ")}
          </span>
        </li>
      </ul>

      <BoutonRose logement={l} />
      <p className="lgt-reserver__note">{t("Dates, prix et paiement sécurisé à l'étape suivante.")}</p>
    </div>
  );
}

/** Sous la carte : une question, sur WhatsApp ou par téléphone. */
export function QuestionHote({ logement }: { logement: LogementVitrine }) {
  const t = useT();
  return (
    <p className="lgt-reserver__question">
      {t("Une question avant de réserver ?")}
      <br />
      <a href={lienWhatsApp(`${t("Bonjour, j'ai une question sur le logement")} ${logement.nom}.`)} target="_blank" rel="noopener">
        {t("Écrivez-nous sur WhatsApp")}
      </a>{" "}
      {t("ou appelez le")} <a href={TELEPHONE.lien}>{TELEPHONE.affiche}</a>
    </p>
  );
}

/* La barre collée en bas de l'écran sur téléphone et tablette. */
export function BarreReservation({ logement: l }: { logement: LogementVitrine }) {
  const t = useT();
  const { langue } = useLangue();
  const gratuite = /^Annulation gratuite/.test(l.annulation);
  return (
    <div className="lgt-barre">
      <div className="lgt-barre__infos">
        <p className="lgt-barre__principal">
          {l.note.nouveau || !l.note.avis ? (
            <>
              <Etoile taille={12} /> {t("Nouveau")}
            </>
          ) : (
            <>
              <Etoile taille={12} /> {chiffreNote(l.note.valeur, langue)} ({l.note.avis})
            </>
          )}
        </p>
        <p className="lgt-barre__secondaire">{gratuite ? t("Annulation gratuite") : l.nom}</p>
      </div>
      <BoutonRose logement={l} className="lgt-barre__bouton" />
    </div>
  );
}

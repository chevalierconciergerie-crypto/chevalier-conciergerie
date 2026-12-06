import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, MessageCircle, Share, ShieldCheck } from "lucide-react";
import { Helmet } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotFound from "./NotFound";
import { useLangue, useT } from "@/i18n/langue";
import { lienWhatsApp } from "@/data/accueil";
import { CHIFFRES_LOGEMENTS, chiffreNote, logementParSlug, photoPleine, typeDe, vignette, villeDe, type LogementVitrine } from "@/data/logementsVitrine";
import { INFOS_AIRBNB, type InfosAirbnb, type Trajet } from "@/data/logementsAirbnb";
import { CarrouselMobile, Mosaique, VisitePhotos, photosDe } from "@/components/logement/Galerie";
import { BarreReservation, CarteReservation, NoteCourte, QuestionHote } from "@/components/logement/Reservation";
import CarteEmplacement from "@/components/logement/CarteEmplacement";
import Fenetre from "@/components/logement/Fenetre";
import { Etoile, ICONES_NOTES, ICONES_POINTS, ICONES_TRAJETS, iconeEquipement } from "@/components/logement/icones";
import "@/components/accueil/chevalier.css";
import "@/components/logement/logement.css";

const SITE = "https://chevalier-conciergerie.com";

/*
  /logements/<slug> — la fiche d'un logement, sur le modèle exact d'une annonce Airbnb
  (demande de Victor, 6 déc. 2026 : « la même chose pour mes annonces », après la fiche faite
  pour le site de Serge) : mosaïque de photos et visite photo, résumé, points forts,
  description, couchages, équipements, carte de réservation collée à droite, commentaires,
  emplacement sur une vraie carte avec les temps de trajet, hôte, « À savoir ».

  La réservation reste directe : le bouton « Réserver » mène à la page du logement dans
  Chevalier PMS (dates, prix, paiement), sans dates à choisir ici. La barre du haut et le
  pied de page restent ceux du site. Les données propres à Airbnb (position, points forts,
  trajets) sont dans logementsAirbnb.ts, les commentaires dans public/logements/<slug>/.

  Le texte lisible sans JavaScript (scripts/seo-routes.mjs) reprend le contenu de la fiche.
*/

type FenetreOuverte = "description" | "equipements" | "avis" | "reglement" | "annulation" | null;
/** Un commentaire : nom, ancienneté sur Airbnb, étoiles, date, séjour, texte, traduit (0/1). */
type Avis = [string, string, number, string, string, string, number];

const COULEURS = ["#3d4b5c", "#5c4b3d", "#3d5c4f", "#5c3d52", "#4b3d5c", "#5c573d"];
const couleur = (nom: string) => COULEURS[[...nom].reduce((s, c) => s + c.charCodeAt(0), 0) % COULEURS.length];
const ADRESSE_APRES = "L'adresse exacte est communiquée après la réservation.";

/* Les équipements montrés en premier, comme Airbnb met en avant les plus recherchés. */
const PRIORITE = [/^wifi/i, /^cuisine$/i, /^climatisation/i, /^lave-linge/i, /^tv|^télévision/i, /espace de travail/i, /^lave-vaisselle/i, /stationnement gratuit/i, /jardin|patio|balcon/i, /expresso|^cafetière/i, /^four$/i, /^sèche-cheveux/i, /^réfrigérateur/i, /^linge de lit/i, /^chauffage/i, /^eau chaude/i];
const rangEquipement = (nom: string) => {
  const i = PRIORITE.findIndex((r) => r.test(nom));
  return i === -1 ? PRIORITE.length : i;
};

function allerVers(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const barre = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--chv-barre")) || 76;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - barre - 16, behavior: "smooth" });
}

/* Les commentaires du logement, dans la langue de la page (repli sur le français). */
function useAvis(slug: string, actif: boolean) {
  const { langue } = useLangue();
  const [avis, setAvis] = useState<Avis[] | null>(null);
  useEffect(() => {
    if (!actif) return;
    let annule = false;
    const lire = (l: string) => fetch(`/logements/${slug}/avis-${l}.json`).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
    lire(langue)
      .catch(() => lire("fr"))
      .then((a: Avis[]) => !annule && setAvis(a))
      .catch(() => !annule && setAvis([]));
    return () => {
      annule = true;
    };
  }, [slug, langue, actif]);
  return avis;
}

function Description({ l, complete }: { l: LogementVitrine; complete: boolean }) {
  const t = useT();
  const d = l.description;
  return (
    <>
      <div className="lgt-texte-section">
        <div className="lgt-texte-bloc">
          {d.intro.map((p) => (
            <p key={p}>{t(p)}</p>
          ))}
        </div>
      </div>
      {complete && (d.texte || d.listes.length > 0) && (
        <div className="lgt-texte-section">
          {d.titre && <h3 className="lgt-texte-section__titre">{t(d.titre)}</h3>}
          {d.texte && (
            <div className="lgt-texte-bloc">
              <p>{t(d.texte)}</p>
            </div>
          )}
          {d.listes.map((liste) => (
            <div key={liste.titre} className="lgt-texte-bloc">
              <p className="lgt-texte-bloc__sous">{t(liste.titre)}</p>
              <ul>
                {liste.elements.map((e) => (
                  <li key={e}>{t(e)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {complete && d.fin.length > 0 && (
        <div className="lgt-texte-section">
          <div className="lgt-texte-bloc">
            {d.fin.map((p) => (
              <p key={p}>{t(p)}</p>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function UnAvis({ a, entier = false }: { a: Avis; entier?: boolean }) {
  const t = useT();
  const [nom, anciennete, etoiles, date, sejour, texte, traduit] = a;
  return (
    <article className="lgt-un-avis">
      <div className="lgt-un-avis__haut">
        <span className="lgt-un-avis__avatar" style={{ background: couleur(nom) }} aria-hidden="true">
          {nom.charAt(0)}
        </span>
        <div>
          <p className="lgt-un-avis__nom">{nom}</p>
          <p className="lgt-un-avis__anciennete">{anciennete}</p>
        </div>
      </div>
      <p className="lgt-un-avis__meta">
        <span className="lgt-un-avis__etoiles" role="img" aria-label={`${etoiles} ${t("étoiles sur 5")}`}>
          {Array.from({ length: etoiles }, (_, k) => (
            <Etoile key={k} taille={9} />
          ))}
        </span>
        <span aria-hidden="true">·</span>
        <strong>{date}</strong>
        {sejour && (
          <>
            <span aria-hidden="true">·</span>
            <span className="lgt-gris">{sejour}</span>
          </>
        )}
      </p>
      <p className={`lgt-un-avis__texte${entier ? " is-entier" : ""}`}>{texte}</p>
      {traduit === 1 && <p className="lgt-un-avis__traduit">{t("Traduit de la langue d'origine")}</p>}
    </article>
  );
}

function ResumeNotes({ l, infos }: { l: LogementVitrine; infos?: InfosAirbnb }) {
  const t = useT();
  const { langue } = useLangue();
  return (
    <div className="lgt-notes">
      <div className="lgt-notes__bloc lgt-notes__bloc--global">
        <p className="lgt-notes__nom">{t("Évaluation globale")}</p>
        <ol className="lgt-repartition">
          {(infos?.repartition ?? []).map((part, i) => (
            <li key={i}>
              <span>{5 - i}</span>
              <span className="lgt-repartition__barre" role="img" aria-label={`${5 - i} ${t("étoiles")} : ${part} %`}>
                <span style={{ width: `${part}%` }} />
              </span>
            </li>
          ))}
        </ol>
      </div>
      {l.note.categories.map((c) => {
        const Icone = ICONES_NOTES[c.nom];
        return (
          <div key={c.nom} className="lgt-notes__bloc">
            <p className="lgt-notes__nom">{t(c.nom)}</p>
            <p className="lgt-notes__valeur">{chiffreNote(c.valeur, langue)}</p>
            {Icone && <Icone size={30} strokeWidth={1.3} aria-hidden="true" />}
          </div>
        );
      })}
    </div>
  );
}

/* L'encadré « Coup de cœur voyageurs » d'Airbnb, en tête de fiche. */
function CoupDeCoeur({ l }: { l: LogementVitrine }) {
  const t = useT();
  const { langue } = useLangue();
  return (
    <button type="button" className="lgt-cdc" onClick={() => allerVers("avis")}>
      <span className="lgt-cdc__titre">{t("Coup de cœur voyageurs")}</span>
      <span className="lgt-cdc__texte">{t("Un des logements préférés sur Airbnb, d'après les voyageurs")}</span>
      <span className="lgt-cdc__chiffres">
        <span className="lgt-cdc__case">
          <strong>{chiffreNote(l.note.valeur, langue)}</strong>
          <span className="lgt-resume__etoiles" aria-hidden="true">
            {Array.from({ length: 5 }, (_, k) => (
              <Etoile key={k} taille={9} />
            ))}
          </span>
        </span>
        <span className="lgt-cdc__case">
          <strong>{l.note.avis}</strong>
          <span className="lgt-souligne">{t("commentaires")}</span>
        </span>
      </span>
    </button>
  );
}

function Fiche({ l }: { l: LogementVitrine }) {
  const t = useT();
  const { langue, lien } = useLangue();
  const infos: InfosAirbnb | undefined = INFOS_AIRBNB[l.slug];
  const photos = useMemo(() => photosDe(l), [l]);
  const [visite, setVisite] = useState<{ piece?: string } | null>(null);
  const [fenetre, setFenetre] = useState<FenetreOuverte>(null);
  const [lieu, setLieu] = useState<Trajet | null>(null);
  const [message, setMessage] = useState("");
  const avecNote = !l.note.nouveau && l.note.avis > 0;
  const avis = useAvis(l.slug, avecNote);

  const fermerFenetre = useCallback(() => setFenetre(null), []);
  const fermerVisite = useCallback(() => setVisite(null), []);
  const ouvrirVisite = useCallback((piece?: string) => setVisite({ piece }), []);

  const partager = useCallback(async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: l.nom, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setMessage(t("Lien copié"));
    } catch {
      /* partage annulé */
    }
  }, [l.nom, t]);

  useEffect(() => {
    if (!message) return;
    const minuteur = setTimeout(() => setMessage(""), 2200);
    return () => clearTimeout(minuteur);
  }, [message]);

  const tousEquipements = useMemo(() => l.equipements.flatMap((g) => g.elements), [l]);
  const apercu = useMemo(
    () => [...new Set(tousEquipements)].sort((a, b) => rangEquipement(a) - rangEquipement(b)).slice(0, 10),
    [tousEquipements],
  );
  const quartier = l.quartier.filter((q) => q !== ADRESSE_APRES);
  const departement = l.lieu.startsWith("Villeneuve") ? "Gard" : "Vaucluse";
  const nombre = (n: number) => n.toLocaleString(langue === "en" ? "en-GB" : "fr-FR");

  const chemin = `/logements/${l.slug}`;
  const canonique = `${SITE}${langue === "en" ? `/en${chemin}` : chemin}`;
  const titre = l.titrePage ?? `${l.nom} — ${t("Appartement à Avignon intra-muros")} | ${t("Réservation directe")} | Chevalier Conciergerie`;

  return (
    <>
      <Helmet>
        <title>{titre}</title>
        <meta name="description" content={t(l.accroche)} />
        <meta property="og:title" content={`${l.nom} — ${t("Appartement à Avignon intra-muros")}`} />
        <meta property="og:description" content={t(l.accroche)} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${SITE}${photoPleine(l.slug, l.mosaique[0])}`} />
        <link rel="canonical" href={canonique} />
      </Helmet>

      <Header />

      <main className="lgt">
        <CarrouselMobile logement={l} photos={photos} ouvrir={ouvrirVisite} partager={partager} />

        <div className="lgt-conteneur lgt-page">
          <div className="lgt-entete">
            <h1 className="lgt-titre">{l.nom}</h1>
            <div className="lgt-actions">
              <button type="button" className="lgt-action" onClick={partager}>
                <Share size={16} strokeWidth={2} />
                {t("Partager")}
              </button>
            </div>
          </div>

          <Mosaique logement={l} photos={photos} ouvrir={ouvrirVisite} />

          <div className="lgt-corps">
            <div className="lgt-principal">
              <section className="lgt-resume" aria-label={t("En bref")}>
                <h2 className="lgt-resume__type">
                  {t(typeDe(l))} · {t(l.lieu)}, France
                </h2>
                <p className="lgt-resume__specs">{l.details.map((d) => t(d)).join(" · ")}</p>
                {l.coupDeCoeur && avecNote ? (
                  <CoupDeCoeur l={l} />
                ) : (
                  <>
                    <p className="lgt-resume__note">
                      <Etoile taille={14} />
                      {avecNote ? (
                        <>
                          <strong>{chiffreNote(l.note.valeur, langue)}</strong>
                          <span aria-hidden="true">·</span>
                          <button type="button" className="lgt-souligne" onClick={() => allerVers("avis")}>
                            {l.note.avis} {t("commentaires")}
                          </button>
                        </>
                      ) : (
                        <strong>{t("Nouveau")}</strong>
                      )}
                    </p>
                    {avecNote && (
                      <button type="button" className="lgt-resume__boite" onClick={() => allerVers("avis")}>
                        <span className="lgt-resume__case">
                          <strong>{chiffreNote(l.note.valeur, langue)}</strong>
                          <span className="lgt-resume__etoiles" aria-hidden="true">
                            {Array.from({ length: 5 }, (_, k) => (
                              <Etoile key={k} taille={9} />
                            ))}
                          </span>
                        </span>
                        <span className="lgt-resume__case">
                          <strong>{l.note.avis}</strong>
                          <span className="lgt-souligne">{t("commentaires")}</span>
                        </span>
                      </button>
                    )}
                  </>
                )}
              </section>

              <div className="lgt-hote-ligne">
                <img className="lgt-avatar" src="/accueil/victor-portrait.webp" alt="" width={40} height={40} loading="lazy" />
                <div>
                  <p className="lgt-hote-ligne__nom">{t("Hôte : Victor")}</p>
                  <p className="lgt-hote-ligne__info">
                    Chevalier Conciergerie · {CHIFFRES_LOGEMENTS.logements} {t("logements à Avignon")}
                  </p>
                </div>
              </div>

              {infos && infos.pointsForts.length > 0 && (
                <ul className="lgt-points">
                  {infos.pointsForts.map((p) => {
                    const Icone = ICONES_POINTS[p.icone];
                    return (
                      <li key={p.titre.fr} className="lgt-point">
                        <Icone size={26} strokeWidth={1.4} aria-hidden="true" />
                        <div>
                          <p className="lgt-point__titre">{p.titre[langue]}</p>
                          <p className="lgt-point__texte">{p.texte[langue]}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              <section className="lgt-section lgt-description" aria-label={t("Description")}>
                <div className="lgt-description__extrait">
                  <Description l={l} complete={false} />
                </div>
                <button type="button" className="lgt-lien-fort" onClick={() => setFenetre("description")}>
                  {t("Lire la suite")} <ChevronRight size={16} strokeWidth={2.2} />
                </button>
              </section>

              {l.couchages.length > 0 && (
                <section className="lgt-section" aria-labelledby="lgt-dormir">
                  <h2 id="lgt-dormir" className="lgt-h2">
                    {t("Où vous dormirez")}
                  </h2>
                  <div className="lgt-couchages">
                    {l.couchages.map((c) => {
                      const piece = photos.find((p) => p.fichier === c.photo)?.piece ?? c.piece;
                      return (
                        <button key={c.piece} type="button" className="lgt-couchage" onClick={() => ouvrirVisite(piece)}>
                          <img src={vignette(l.slug, c.photo)} alt={`${t(c.piece)} : ${t(c.lit)}`} width={800} height={600} loading="lazy" decoding="async" />
                          <span className="lgt-couchage__piece">{t(c.piece)}</span>
                          <span className="lgt-couchage__lit">{t(c.lit)}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              <section className="lgt-section" aria-labelledby="lgt-equipements">
                <h2 id="lgt-equipements" className="lgt-h2">
                  {t("Ce que propose ce logement")}
                </h2>
                <ul className="lgt-equip">
                  {apercu.map((nom) => {
                    const Icone = iconeEquipement(nom);
                    return (
                      <li key={nom}>
                        <Icone size={24} strokeWidth={1.4} aria-hidden="true" />
                        <span>{t(nom)}</span>
                      </li>
                    );
                  })}
                </ul>
                <button type="button" className="lgt-bouton-gris" onClick={() => setFenetre("equipements")}>
                  {t("Afficher les")} {tousEquipements.length} {t("équipements")}
                </button>
              </section>
            </div>

            <aside className="lgt-cote" aria-label={t("Réservation")}>
              <div className="lgt-cote__colle">
                <CarteReservation logement={l} />
                <QuestionHote logement={l} />
              </div>
            </aside>
          </div>

          {avecNote && (
            <section className="lgt-section lgt-avis" id="avis" aria-labelledby="lgt-avis-titre">
              <h2 id="lgt-avis-titre" className="lgt-avis__tete">
                <Etoile taille={20} />
                <span>
                  <NoteCourte logement={l} />
                </span>
              </h2>
              <ResumeNotes l={l} infos={infos} />
              <div className="lgt-avis__grille" aria-busy={avis === null}>
                {(avis ?? []).slice(0, 6).map((a, i) => (
                  <UnAvis key={`${a[0]}-${i}`} a={a} />
                ))}
              </div>
              {avis && avis.length > 6 && (
                <button type="button" className="lgt-bouton-gris" onClick={() => setFenetre("avis")}>
                  {t("Afficher les")} {avis.length} {t("commentaires")}
                </button>
              )}
            </section>
          )}

          {infos && (
            <section className="lgt-section" id="emplacement" aria-labelledby="lgt-emplacement">
              <h2 id="lgt-emplacement" className="lgt-h2 lgt-h2--serre">
                {t("Où se situe le logement")}
              </h2>
              <p className="lgt-emplacement__lieu">
                {villeDe(l)}, {departement}, France
              </p>
              <CarteEmplacement position={infos.position} trajets={infos.trajets} actif={lieu} choisir={setLieu} />
              <p className="lgt-emplacement__note">{t("L'adresse exacte vous est communiquée après la réservation.")}</p>

              <div className="lgt-emplacement__bas">
                {quartier.length > 0 && (
                  <div>
                    <h3 className="lgt-h3">{t("Le quartier")}</h3>
                    {quartier.map((q) => (
                      <p key={q} className="lgt-paragraphe">
                        {t(q)}
                      </p>
                    ))}
                  </div>
                )}
                <div>
                  <h3 className="lgt-h3">{t("Autour du logement")}</h3>
                  <ul className="lgt-trajets">
                    {infos.trajets.map((tr) => {
                      const Icone = ICONES_TRAJETS[tr.type];
                      const choisi = lieu?.id === tr.id;
                      return (
                        <li key={tr.id} className="lgt-trajet">
                          <button type="button" aria-pressed={choisi} onClick={() => setLieu(choisi ? null : tr)}>
                            <span className="lgt-trajet__icone">
                              <Icone size={20} strokeWidth={1.6} aria-hidden="true" />
                            </span>
                            <span className="lgt-trajet__texte">
                              <span className="lgt-trajet__lieu">{tr.lieu[langue]}</span>
                              <span className="lgt-trajet__duree">
                                {tr.minutes} min {t(tr.mode === "pied" ? "à pied" : "en voiture")} · {nombre(tr.km)} km
                              </span>
                            </span>
                            <ChevronRight size={18} strokeWidth={1.8} aria-hidden="true" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="lgt-trajets__source">{t("Temps estimés depuis le quartier, hors trafic (itinéraires OpenStreetMap).")}</p>
                </div>
              </div>
            </section>
          )}

          <section className="lgt-section" id="hote" aria-labelledby="lgt-hote">
            <h2 id="lgt-hote" className="lgt-h2">
              {t("Faites connaissance avec votre hôte")}
            </h2>
            <div className="lgt-hote">
              <div className="lgt-hote__carte">
                <div className="lgt-hote__identite">
                  <img src="/accueil/victor-portrait.webp" alt="Victor Chevalier" width={104} height={104} loading="lazy" />
                  <p className="lgt-hote__nom">Victor</p>
                  <p className="lgt-hote__role">{t("Hôte")}</p>
                </div>
                <dl className="lgt-hote__stats">
                  <div>
                    <dt>{nombre(CHIFFRES_LOGEMENTS.avis)}</dt>
                    <dd>{t("commentaires")}</dd>
                  </div>
                  <div>
                    <dt>
                      {CHIFFRES_LOGEMENTS.moyenne.toFixed(1).replace(".", langue === "en" ? "." : ",")} <Etoile taille={12} />
                    </dt>
                    <dd>{t("en note globale")}</dd>
                  </div>
                  <div>
                    <dt>{CHIFFRES_LOGEMENTS.logements}</dt>
                    <dd>{t("logements")}</dd>
                  </div>
                </dl>
              </div>
              <div className="lgt-hote__infos">
                <p className="lgt-paragraphe">
                  {t("Victor Chevalier a fondé Chevalier Conciergerie à Avignon. Chaque logement est loué par son propriétaire et géré par la conciergerie : accueil, ménage, linge et réponses aux voyageurs, avant et pendant le séjour.")}
                </p>
                <div className="lgt-hote__boutons">
                  <a className="lgt-bouton-sombre" href={lienWhatsApp(`${t("Bonjour, j'ai une question sur le logement")} ${l.nom}.`)} target="_blank" rel="noopener">
                    <MessageCircle size={16} strokeWidth={2} /> {t("Écrire sur WhatsApp")}
                  </a>
                </div>
                <p className="lgt-hote__securite">
                  <ShieldCheck size={18} strokeWidth={1.6} aria-hidden="true" />
                  {t("Réservation directe : vous choisissez vos dates et payez en ligne sur une page de paiement sécurisée.")}
                </p>
              </div>
            </div>
          </section>

          <section className="lgt-section" id="a-savoir" aria-labelledby="lgt-savoir">
            <h2 id="lgt-savoir" className="lgt-h2">
              {t("À savoir")}
            </h2>
            <div className="lgt-savoir">
              <div>
                <h3 className="lgt-h3">{t("Règlement intérieur")}</h3>
                <ul>
                  <li>
                    {t("Arrivée")} {t(l.arrivee)}
                  </li>
                  {l.depart && (
                    <li>
                      {t("Départ")} {t(l.depart)}
                    </li>
                  )}
                  {l.reglement.slice(0, 1).map((r) => (
                    <li key={r}>{t(r)}</li>
                  ))}
                </ul>
                {l.reglement.length > 1 && (
                  <button type="button" className="lgt-lien-fort" onClick={() => setFenetre("reglement")}>
                    {t("Afficher plus")} <ChevronRight size={16} strokeWidth={2.2} />
                  </button>
                )}
              </div>
              <div>
                <h3 className="lgt-h3">{t("Sécurité et logement")}</h3>
                <ul>
                  {l.securite.map((s) => (
                    <li key={s}>{t(s)}</li>
                  ))}
                  {l.numeroEnregistrement && (
                    <li>
                      {t("Numéro d'enregistrement :")} {l.numeroEnregistrement}
                    </li>
                  )}
                </ul>
              </div>
              <div>
                <h3 className="lgt-h3">{t("Conditions d'annulation")}</h3>
                <ul>
                  <li>{t(l.annulation)}</li>
                </ul>
                <button type="button" className="lgt-lien-fort" onClick={() => setFenetre("annulation")}>
                  {t("Afficher plus")} <ChevronRight size={16} strokeWidth={2.2} />
                </button>
              </div>
            </div>
          </section>
        </div>

        <BarreReservation logement={l} />

        {visite && <VisitePhotos logement={l} photos={photos} piece={visite.piece} fermer={fermerVisite} />}

        {fenetre === "description" && (
          <Fenetre titre={t("À propos de ce logement")} fermer={fermerFenetre}>
            <h2 className="lgt-fenetre__titre">{t("À propos de ce logement")}</h2>
            <div className="lgt-description__complete">
              <Description l={l} complete />
            </div>
          </Fenetre>
        )}
        {fenetre === "equipements" && (
          <Fenetre titre={t("Ce que propose ce logement")} fermer={fermerFenetre}>
            <h2 className="lgt-fenetre__titre">{t("Ce que propose ce logement")}</h2>
            {l.equipements.map((g) => (
              <div key={g.categorie} className="lgt-groupe">
                <h3>{t(g.categorie)}</h3>
                <ul>
                  {g.elements.map((nom) => {
                    const Icone = iconeEquipement(nom);
                    return (
                      <li key={nom}>
                        <Icone size={24} strokeWidth={1.4} aria-hidden="true" />
                        <span>{t(nom)}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            {l.nonInclus.length > 0 && (
              <div className="lgt-groupe">
                <h3>{t("Non inclus")}</h3>
                <ul>
                  {l.nonInclus.map((nom) => {
                    const Icone = iconeEquipement(nom);
                    return (
                      <li key={nom} className="is-absent">
                        <Icone size={24} strokeWidth={1.4} aria-hidden="true" />
                        <span>
                          <span className="lgt-barre-texte">{t(nom)}</span>
                          <span className="lgt-visuellement-cache"> : {t("non disponible")}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </Fenetre>
        )}
        {fenetre === "avis" && avis && (
          <Fenetre titre={t("Commentaires")} fermer={fermerFenetre} large>
            <h2 className="lgt-avis__tete lgt-avis__tete--fenetre">
              <Etoile taille={20} />
              <span>
                <NoteCourte logement={l} />
              </span>
            </h2>
            <div className="lgt-avis-fenetre">
              <div className="lgt-avis-fenetre__notes">
                {l.note.categories.map((c) => {
                  const Icone = ICONES_NOTES[c.nom];
                  return (
                    <p key={c.nom}>
                      {Icone && <Icone size={22} strokeWidth={1.4} aria-hidden="true" />}
                      <span>{t(c.nom)}</span>
                      <strong>{chiffreNote(c.valeur, langue)}</strong>
                    </p>
                  );
                })}
              </div>
              <div className="lgt-avis-fenetre__liste">
                {avis.map((a, i) => (
                  <UnAvis key={`${a[0]}-${i}`} a={a} entier />
                ))}
              </div>
            </div>
          </Fenetre>
        )}
        {fenetre === "reglement" && (
          <Fenetre titre={t("Règlement intérieur")} fermer={fermerFenetre}>
            <h2 className="lgt-fenetre__titre">{t("Règlement intérieur")}</h2>
            <ul className="lgt-liste-fenetre">
              <li>
                <strong>
                  {t("Arrivée")} {t(l.arrivee)}
                </strong>
              </li>
              {l.depart && (
                <li>
                  <strong>
                    {t("Départ")} {t(l.depart)}
                  </strong>
                </li>
              )}
              {l.reglement.map((r) => (
                <li key={r}>
                  <strong>{t(r)}</strong>
                </li>
              ))}
            </ul>
          </Fenetre>
        )}
        {fenetre === "annulation" && (
          <Fenetre titre={t("Conditions d'annulation")} fermer={fermerFenetre}>
            <h2 className="lgt-fenetre__titre">{t("Conditions d'annulation")}</h2>
            <ul className="lgt-liste-fenetre">
              {t(l.annulation)
                .split(/(?<=\.)\s+/)
                .map((phrase) => (
                  <li key={phrase}>{phrase}</li>
                ))}
            </ul>
            <Link className="lgt-lien-fort" to={`${lien("/cgv")}#location`}>
              {t("Voir les conditions de location")} <ChevronRight size={16} strokeWidth={2.2} />
            </Link>
          </Fenetre>
        )}

        {message && (
          <p className="lgt-toast" role="status">
            {message}
          </p>
        )}
      </main>

      <Footer />
    </>
  );
}

const Logement = () => {
  const { slug } = useParams();
  const logement = logementParSlug(slug);
  if (!logement) return <NotFound />;
  return <Fiche key={logement.slug} l={logement} />;
};

export default Logement;

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { CONDITIONS, CONFIDENTIALITE, MENTIONS_LEGALES, htmlLegal } from "../src/data/pagesLegales.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const SITE = "https://chevalier-conciergerie.com";

/**
 * Contenu servi aux robots qui n'exécutent pas de JavaScript.
 *
 * GPTBot, PerplexityBot et ClaudeBot lisent le HTML brut. Or `scripts/prerender.mjs`
 * n'injectait de contenu dans `<div id="root">` que pour les articles du Journal :
 * mesuré le 8 août 2026, une page commerciale servait 20 mots à ces robots contre
 * 1 170 pour un article. Le `robots.txt` les invitait, ils trouvaient une page vide.
 *
 * ⚠️ Ce contenu doit dire la MÊME chose que la page rendue par React. Servir aux
 * robots autre chose qu'aux visiteurs est du cloaking, et c'est sanctionné. Quand une
 * page change, ce texte change avec elle.
 */

/** Fil d'Ariane : aide Google à comprendre la hiérarchie et alimente les rich snippets. */
const breadcrumb = (...trail) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: SITE },
    ...trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 2,
      name: t.name,
      item: SITE + t.path,
    })),
  ],
});

/** Schéma FAQPage — c'est la portion la plus reprise par les moteurs de réponse. */
const faqPage = (pairs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: pairs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

/** Schéma Service, rattaché à la fiche LocalBusiness déjà posée dans index.html. */
const service = ({ name, description, areas }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  serviceType: name,
  provider: { "@type": "LocalBusiness", "@id": SITE, name: "Chevalier Conciergerie" },
  areaServed: areas.map((a) => ({ "@type": "City", name: a })),
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: `${SITE}/contact`,
    servicePhone: "+33783198341",
  },
});

/** Rend un bloc question/réponse en HTML, pour que le texte des FAQ soit lisible sans JS. */
const faqHtml = (pairs) =>
  pairs.map(([q, a]) => `<h3>${q}</h3>\n      <p>${a}</p>`).join("\n      ");

/*
  Comme avecLienPms côté React : « Chevalier PMS » renvoie vers le logiciel, lien normal
  sans nofollow. Le schéma FAQPage garde le texte brut ; seul le HTML visible porte le lien.
*/
const LIEN_PMS = '<a href="https://chevalier-pms.com">Chevalier PMS</a>';
const faqHtmlLiens = (pairs) => faqHtml(pairs.map(([q, a]) => [q, a.replaceAll("Chevalier PMS", LIEN_PMS)]));

const ZONE = ["Avignon", "Villeneuve-lès-Avignon", "Les Angles"];

/**
 * Lit les questions/réponses directement dans la page React.
 *
 * Recopier la FAQ ici la ferait diverger de la page au premier changement, et un schéma
 * FAQPage qui ne correspond pas au contenu affiché est une infraction aux consignes de
 * Google. On la lit donc à la source. Si le format de la page change, le build échoue
 * bruyamment plutôt que de publier un schéma faux.
 */
function readFaq(file, qKey, aKey, liste) {
  let src = readFileSync(path.join(root, file), "utf8");
  // src/data/faq.ts porte plusieurs listes : on ne lit que celle demandée.
  if (liste) {
    const debut = src.indexOf(`export const ${liste}`);
    const fin = src.indexOf("export const", debut + 1);
    src = debut < 0 ? "" : src.slice(debut, fin < 0 ? undefined : fin);
  }
  const re = new RegExp(`${qKey}:\\s*"([^"]+)"\\s*,\\s*${aKey}:\\s*"([^"]+)"`, "g");
  const pairs = [...src.matchAll(re)].map((m) => [m[1], m[2]]);
  if (!pairs.length) {
    throw new Error(
      `[seo-routes] Aucune FAQ trouvée dans ${file} (clés « ${qKey} » / « ${aKey} »). ` +
        `Le format de la page a changé : mets à jour readFaq() avant de publier.`,
    );
  }
  return pairs;
}

// Les FAQ de /conciergerie et /sous-location vivent dans src/data/faq.ts, partagées avec l'accueil.
const CONCIERGERIE_FAQ = readFaq("src/data/faq.ts", "q", "a", "faqConciergerie");
const FRANCHISE_FAQ = readFaq("src/data/faq.ts", "q", "a", "faqFranchise");
const SOUSLOCATION_FAQ = readFaq("src/data/faq.ts", "q", "a", "faqSousLocation");

/**
 * Lit le contenu d'une page locale (Avignon, Villeneuve, Les Angles) dans le fichier
 * qui alimente <LocalSeoPage>. Même raison que readFaq : ces pages sont les meilleures
 * candidates sur les requêtes longues, et recopier leur texte ici le condamnerait à
 * vieillir en silence.
 */
function readLocalPage(file) {
  const src = readFileSync(path.join(root, file), "utf8");
  const one = (key) => src.match(new RegExp(`${key}:\\s*"([^"]+)"`))?.[1];
  const list = (key) => {
    const block = src.match(new RegExp(`${key}(?:=\\{|:\\s*)\\[([\\s\\S]*?)\\]`))?.[1] ?? "";
    return [...block.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  };

  const page = {
    city: src.match(/city="([^"]+)"/)?.[1],
    slug: src.match(/slug="([^"]+)"/)?.[1],
    headline: one("headline")?.replace(/\\n/g, " "),
    subheadline: one("subheadline"),
    paragraphs: list("paragraphs"),
    attractions: list("attractions"),
    neighborhoods: list("neighborhoods"),
    whyUs: list("whyUs"),
    avgNightPrice: one("avgNightPrice"),
    occupancyRate: one("occupancyRate"),
    avgMonthlyRevenue: one("avgMonthlyRevenue"),
  };

  if (!page.city || !page.slug || page.paragraphs.length === 0) {
    throw new Error(
      `[seo-routes] Contenu illisible dans ${file}. Le format de <LocalSeoPage> a changé : ` +
        `mets à jour readLocalPage() avant de publier.`,
    );
  }
  return page;
}

const LOCAL_PAGES = [
  { file: "src/pages/ConciergerieAvignon.tsx", priority: "0.9" },
  { file: "src/pages/ConciergerieVilleneuve.tsx", priority: "0.8" },
  { file: "src/pages/ConciergerieLesAngles.tsx", priority: "0.8" },
  // Ajoutées le 27 septembre 2026 après audit SEO : l'accueil listait Aix-en-Provence
  // et Montpellier comme zones desservies mais aucune page dédiée n'existait, laissant
  // les requêtes correspondantes aux concurrents nationaux. Priorité 0.7 (elles ne sont
  // pas encore aussi étoffées que les pages du cœur de zone), à monter à 0.8 quand du
  // contenu local supplémentaire y sera ajouté.
  { file: "src/pages/ConciergerieAixEnProvence.tsx", priority: "0.7" },
  { file: "src/pages/ConciergerieMontpellier.tsx", priority: "0.7" },
].map(({ file, priority }) => {
  const p = readLocalPage(file);
  const li = (items) => items.map((x) => `<li>${x}</li>`).join("\n        ");
  // La FAQ locale est lue dans le même fichier que le reste de la page : le schéma ne
  // peut donc pas décrire autre chose que ce qui est affiché.
  const faq = readFaq(file, "question", "answer");

  return {
    path: `/${p.slug}`,
    changefreq: "monthly",
    priority,
    title: readLocalMeta(file, "metaTitle"),
    description: readLocalMeta(file, "metaDescription"),
    keywords: readLocalMeta(file, "metaKeywords"),
    bodyHtml: `<main>
      <nav><a href="/">Accueil</a> › ${p.headline}</nav>
      <h1>${p.headline}</h1>
      <p>${p.subheadline}</p>
      ${p.paragraphs.map((x) => `<p>${x}</p>`).join("\n      ")}

      ${
        p.avgNightPrice
          ? `<h2>Le marché de la location courte durée à ${p.city}</h2>
      <p>Prix moyen constaté : ${p.avgNightPrice} la nuit. Taux d'occupation moyen :
      ${p.occupancyRate}. Revenu mensuel moyen : ${p.avgMonthlyRevenue}.</p>`
          : ""
      }

      <h2>À voir à ${p.city}</h2>
      <ul>
        ${li(p.attractions)}
      </ul>

      <h2>Quartiers couverts</h2>
      <ul>
        ${li(p.neighborhoods)}
      </ul>

      <h2>Pourquoi nous confier votre bien à ${p.city}</h2>
      <ul>
        ${li(p.whyUs)}
      </ul>

      <h2>Trois choses que nous faisons autrement</h2>
      <h3>Chevalier PMS : notre outil, pas un logiciel revendu</h3>
      <p>Chevalier PMS est l'outil propriétaire que nous avons développé pour la
      gestion de nos propres biens. Il centralise les calendriers multi-plateformes,
      la messagerie voyageurs, les ménages, les photos par séjour et le rapport
      mensuel. Nous ne revendons pas une licence, nous ne payons pas une licence :
      l'outil est développé et maintenu en interne. Concrètement : moins d'allers-retours,
      des réponses plus rapides, un historique de votre bien consultable à tout moment.</p>
      <h3>Réservation directe : pas de commission en plus</h3>
      <p>Sur une réservation directe, nous ne prenons aucune commission supplémentaire.
      Notre rémunération reste 25 % HT du net perçu, point. La commission de plateforme,
      elle, disparaît sur ces réservations. À prix de nuitée identique, le net qui vous
      revient est plus élevé en direct qu'en passant par une plateforme.</p>
      <h3>Un revenue management humain, pas un algorithme</h3>
      <p>Nous ne laissons pas un algorithme fixer vos prix. Les tarifs sont ajustés à
      la main, selon la saison, les événements locaux et le taux d'occupation réel de
      votre bien. Un outil propose, un humain décide.</p>

      <h2>Vos questions sur la location courte durée à ${p.city}</h2>
      ${faqHtml(faq)}

      <p><a href="/contact">Demander une estimation gratuite</a> ·
      <a href="/conciergerie">Le détail de la formule conciergerie</a> ·
      <a href="/sous-location">La sous-location avec loyer garanti</a> ·
      <a href="/blog/declarer-location-saisonniere-avignon">Les démarches obligatoires</a></p>
    </main>`,
    jsonLd: [
      breadcrumb({ name: `Conciergerie ${p.city}`, path: `/${p.slug}` }),
      service({
        name: `Conciergerie Airbnb à ${p.city}`,
        description: p.subheadline,
        areas: [p.city],
      }),
      faqPage(faq),
    ],
  };
});

function readLocalMeta(file, key) {
  const src = readFileSync(path.join(root, file), "utf8");
  const value = src.match(new RegExp(`${key}="([^"]+)"`))?.[1];
  if (!value) throw new Error(`[seo-routes] ${key} introuvable dans ${file}.`);
  return value;
}

// Les pages fixes. `title` / `description` doivent rester alignés sur le <Helmet>
// de la page correspondante dans src/pages/.
/*
  Les logements de l'accueil, pour le HTML lu par les robots : Le Vernet (route écrite
  plus bas) puis les fiches de scripts/logements-seo.json. Les chiffres (avis, note
  moyenne pondérée) sont relus dans src/data/logementsVitrine.ts, comme l'accueil les calcule.
*/
const FICHES_SEO = JSON.parse(readFileSync(path.join(root, "scripts/logements-seo.json"), "utf8"));
const NOTES_LOGEMENTS = [...readFileSync(path.join(root, "src/data/logementsVitrine.ts"), "utf8")
  .matchAll(/"?note"?\s*:\s*\{\s*"?valeur"?\s*:\s*"([^"]*)",\s*"?avis"?\s*:\s*(\d+)/g)]
  .map((m) => ({ valeur: parseFloat(m[1].replace(",", ".")) || 0, avis: Number(m[2]) }));
const AVIS_LOGEMENTS = NOTES_LOGEMENTS.reduce((n, x) => n + (x.valeur ? x.avis : 0), 0);
const MOYENNE_LOGEMENTS = (Math.round((NOTES_LOGEMENTS.reduce((n, x) => n + x.valeur * x.avis, 0) / Math.max(1, AVIS_LOGEMENTS)) * 10) / 10)
  .toFixed(1).replace(".", ",");
const LISTE_LOGEMENTS_HTML = [
  `<li><a href="/logements/le-vernet">Le Vernet</a> — Avignon intra-muros · 4 voyageurs · 2 chambres</li>`,
  ...FICHES_SEO.map((f) => `<li><a href="${f.path}">${f.title.split(" — ")[0]}</a> — ${f.description}</li>`),
].join("\n        ");

const STATIC_ROUTES = [
  {
    path: "/",
    changefreq: "weekly",
    priority: "1.0",
    title: "Conciergerie Avignon | Gestion Locative & Sous-location | Chevalier Conciergerie",
    description:
      "Conciergerie Airbnb à Avignon, Villeneuve-lès-Avignon et Les Angles. Gestion locative saisonnière complète, ou sous-location avec loyer garanti chaque mois. Estimation gratuite sous 24 h.",
    keywords:
      "conciergerie Avignon, gestion locative Avignon, Airbnb Avignon, location saisonnière Avignon, sous-location Avignon, conciergerie Villeneuve-lès-Avignon, gestion Airbnb",
    ogTitle: "Conciergerie Avignon | Gestion Locative Saisonnière | Chevalier Conciergerie",
    ogDescription:
      "Conciergerie Airbnb à Avignon. Gestion locative saisonnière complète, ou loyer garanti chaque mois. Estimation gratuite.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Chevalier Conciergerie",
        alternateName: "Chevalier Conciergerie Avignon",
        url: SITE,
        inLanguage: "fr-FR",
        publisher: { "@type": "Organization", "@id": SITE, name: "Chevalier Conciergerie" },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE}/blog?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
    bodyHtml: `<main>
      <h1>Votre conciergerie à Avignon</h1>
      <p>Gestion locative saisonnière et revenus garantis, sans contrainte. Chevalier
      Conciergerie intervient à Avignon, Villeneuve-lès-Avignon, Les Angles,
      Aix-en-Provence et Montpellier. Réponse sous 24 h, sans engagement.</p>

      <h2>Ils nous font confiance</h2>
      <p>Note de 5,0 sur 5 pour 12 avis Google. Extraits publics :</p>
      <blockquote><p>« Je confie mon appartement en centre-ville d'Avignon à Chevalier
      Conciergerie depuis plusieurs mois et je ne regrette pas. Communication fluide,
      réactivité au top et mes voyageurs sont toujours très bien accueillis. Je ne
      m'occupe plus de rien et mes revenus locatifs ont augmenté. » — Baptiste
      Mailharrancin</p></blockquote>
      <blockquote><p>« J'ai fait appel à Chevalier Conciergerie pour mon appartement et je
      suis absolument ravi de la manière dont j'ai été accompagné par Victor. Je
      recommande à 100 %. » — Clément Pailler</p></blockquote>
      <blockquote><p>« Excellente conciergerie, très professionnelle et à l'écoute des
      clients. Je recommande vivement pour tout projet de location courte durée sur le
      secteur Gard et Vaucluse. » — Félicien Arnoux</p></blockquote>

      <h2>Nos logements</h2>
      <p>${FICHES_SEO.length + 1} logements gérés à Avignon et à Villeneuve-lès-Avignon, notés
      ${MOYENNE_LOGEMENTS} sur 5 en moyenne sur ${AVIS_LOGEMENTS} avis Airbnb, à réserver en direct.</p>
      <ul>
        ${LISTE_LOGEMENTS_HTML}
      </ul>

      <h2>Le fondateur</h2>
      <p>À seulement 20 ans, Victor Chevalier fait partie de cette nouvelle génération
      d'entrepreneurs qui osent concrétiser leurs ambitions. Originaire d'Avignon, il a fondé
      Chevalier Conciergerie, dans laquelle il propose ses services de conciergerie et de
      sous-location.</p>
      <blockquote><p>« Mon premier investissement immobilier à 19 ans a été le déclic. En
      explorant le marché avignonnais, j'ai rapidement compris le potentiel extraordinaire de
      la location courte durée dans notre belle région »</p></blockquote>
      <p>Victor Chevalier, fondateur de Chevalier Conciergerie</p>

      <h2>Aller plus loin</h2>
      <ul>
        <li><a href="/conciergerie">Notre service de conciergerie</a></li>
        <li><a href="/sous-location">Notre service de sous-location</a></li>
        <li><a href="/franchise">Devenir franchisé</a></li>
        <li><a href="/villes">Les villes où nous intervenons</a></li>
        <li><a href="/conciergerie-avignon">Conciergerie Airbnb à Avignon</a></li>
        <li><a href="/conciergerie-villeneuve-les-avignon">Conciergerie à Villeneuve-lès-Avignon</a></li>
        <li><a href="/conciergerie-les-angles">Conciergerie aux Angles</a></li>
        <li><a href="/blog/declarer-location-saisonniere-avignon">Déclarer sa location saisonnière à Avignon : les 3 démarches obligatoires</a></li>
        <li><a href="/blog/calculer-rentabilite-reelle-location-courte-duree">Calculer la rentabilité réelle de sa location courte durée</a></li>
        <li><a href="/blog">Blog : tous nos guides</a></li>
        <li><a href="/contact">Nous contacter — estimation gratuite sous 24 h</a></li>
      </ul>
    </main>`,
  },
  /*
    /conciergerie et /sous-location rendent les mêmes sections que l'accueil (composants
    ServiceConciergerie et ServiceSousLocation, dans le nouveau design). Le texte ci-dessous
    reprend celui de ces sections, tiré de src/data/accueil.ts : toute modification de l'un
    doit être répercutée sur l'autre, sinon le contenu servi aux robots diverge de celui
    servi aux visiteurs.
  */
  {
    path: "/conciergerie",
    changefreq: "weekly",
    priority: "0.9",
    title: "Conciergerie Airbnb à Avignon : gestion complète | Chevalier",
    description:
      "Conciergerie Airbnb à Avignon : annonce, accueil des voyageurs, ménage et tarification. 25 % HT du net perçu, sans engagement. Estimation gratuite.",
    keywords:
      "conciergerie Airbnb Avignon, gestion location saisonnière Avignon, accueil voyageurs Avignon, ménage Airbnb Avignon",
    ogTitle: "Conciergerie Airbnb à Avignon : gestion complète",
    ogDescription:
      "Annonce, accueil des voyageurs, ménage et tarification : 25 % HT du net perçu, sans engagement.",
    bodyHtml: `<main>
      <nav><a href="/">Accueil</a> › Conciergerie</nav>
      <h1>Notre service de conciergerie</h1>

      <h2>Votre annonce créée, publiée partout.</h2>
      <p>Tout commence par l'annonce : rédaction, mise en valeur du logement, réglage des règles
      de séjour et des tarifs, puis mise en ligne simultanée sur les plateformes. Diffusé et
      synchronisé sur Airbnb, Booking.com et Abritel.</p>

      <h2>Votre calendrier rempli, vos nuits vacantes comblées.</h2>
      <p>Notre travail, c'est de combler vos nuits vacantes. Airbnb, Booking et la réservation
      directe sont synchronisés dans les deux sens dans <a href="/blog/logiciel-conciergerie-airbnb">Chevalier PMS, notre propre logiciel</a>.</p>
      <ul>
        <li>Airbnb, Booking et réservation directe synchronisés en temps réel</li>
        <li>Les doubles réservations deviennent impossibles</li>
        <li>Chaque canal travaille à remplir votre planning</li>
      </ul>

      <h2>Votre propre site, 0 % de commission.</h2>
      <p>Chaque logement dispose aussi de son propre site de réservation en direct, sans
      intermédiaire, synchronisé avec Airbnb et Booking.</p>
      <ul>
        <li>Aucun intermédiaire, aucune commission prélevée</li>
        <li>Caution et paiement en ligne sécurisés</li>
        <li>Synchronisé avec Airbnb et Booking, zéro double réservation</li>
      </ul>

      <h2>Vos prix ajustés, par de vraies personnes.</h2>
      <p>Nous sommes partenaires de J'Affiche Complet, agence de revenue management. Pas
      d'algorithme qui grignote deux euros par-ci par-là chaque jour sans effet réel : une vraie
      équipe humaine s'en occupe.</p>
      <ul>
        <li>Partenariat avec J'Affiche Complet, agence de revenue management</li>
        <li>Prix, promotions et durées minimales revus chaque semaine</li>
        <li>Aucun algorithme automatique à la place d'une vraie équipe</li>
      </ul>

      <h2>Le ménage géré, sans que vous y pensiez.</h2>
      <p>Chaque réservation déclenche son ménage, sa blanchisserie et le réassort des
      consommables : l'équipe est prévenue sur WhatsApp au bon moment.</p>
      <ul>
        <li>Ménage, blanchisserie et consommables à chaque réservation</li>
        <li>L'équipe prévenue sur WhatsApp au bon moment</li>
        <li>Une vidéo prise à chaque passage, pour un suivi optimal</li>
      </ul>

      <h2>Vos voyageurs, jour et nuit.</h2>
      <p>121 conversations suivies dans une seule boîte, Airbnb, Booking et WhatsApp réunis — une
      réponse à toute heure.</p>
      <ul>
        <li>121 conversations suivies dans une seule boîte</li>
        <li>Airbnb, Booking et WhatsApp réunis</li>
        <li>Réponse aux voyageurs 7 jours sur 7, 24 heures sur 24</li>
      </ul>

      <h2>Vos revenus, chaque mois, en clair.</h2>
      <p>Chaque propriétaire reçoit un rapport mensuel détaillé de son logement, et garde un
      accès direct à ${LIEN_PMS} pour tout suivre lui-même, à tout moment.</p>
      <ul>
        <li>Rapport mensuel détaillé, logement par logement</li>
        <li>Canaux, occupation et chiffre d'affaires au même endroit</li>
        <li>Accès direct à Chevalier PMS, à tout moment</li>
      </ul>

      <h2>Notre tarif : 25 % HT</h2>
      <p>De commission, prélevée uniquement sur ce que vous touchez vraiment. Les commissions des
      plateformes, le ménage et la taxe de séjour sont déduits d'abord. Notre commission ne
      s'applique qu'au net qui reste — jamais au chiffre d'affaires brut. Et le ménage, lui, est
      payé par le voyageur — pas par vous.</p>

      <h2>Les questions qu'on nous pose</h2>
      ${faqHtmlLiens(CONCIERGERIE_FAQ)}

      <p><a href="/contact">Prendre rendez-vous</a> — estimation gratuite sous 24 h ·
      <a href="/sous-location">Voir aussi la sous-location avec loyer garanti</a> ·</p>
    </main>`,
    jsonLd: [
      breadcrumb({ name: "Conciergerie", path: "/conciergerie" }),
      service({
        name: "Conciergerie Airbnb et gestion locative saisonnière",
        description:
          "Gestion complète d'une location courte durée : création et optimisation de l'annonce, gestion des réservations et des voyageurs, accueil, ménage professionnel, linge, maintenance et suivi des revenus.",
        areas: ZONE,
      }),
      faqPage(CONCIERGERIE_FAQ),
    ],
  },
  {
    path: "/sous-location",
    changefreq: "weekly",
    priority: "0.9",
    title: "Sous-location Avignon : loyer garanti | Chevalier",
    description:
      "Sous-location à Avignon : un loyer fixe versé chaque mois, 0 % de commission, sans vacance locative ni gestion. Estimation gratuite de votre bien.",
    keywords:
      "sous-location Avignon, loyer garanti Avignon, gestion locative Avignon, location meublée Avignon",
    ogTitle: "Sous-location Avignon : loyer garanti",
    ogDescription: "Un loyer fixe chaque mois, 0 % de commission, sans vacance locative ni gestion.",
    bodyHtml: `<main>
      <nav><a href="/">Accueil</a> › Sous-location</nav>
      <h1>Notre service de sous-location</h1>

      <h2>Vous ne gérez plus rien, vous encaissez un loyer fixe.</h2>
      <p>Nous devenons votre locataire principal : nous louons votre bien à l'année pour y
      accueillir des voyageurs de passage. Vous touchez votre loyer, nous gérons l'exploitation
      et portons le risque.</p>

      <h3>Loyer garanti</h3>
      <p>Un revenu fixe chaque mois, versé dès le premier jour du contrat, quelle que soit
      l'occupation.</p>
      <h3>Zéro risque</h3>
      <p>Nous assumons les risques locatifs : impayés, vacance, dégradations.</p>
      <h3>Zéro gestion</h3>
      <p>Ménage, maintenance, accueil des voyageurs : tout est pris en charge, de A à Z.</p>
      <h3>Valorisation</h3>
      <p>Votre bien est entretenu aux standards hôteliers, ce qui préserve sa valeur.</p>

      <h2>Comment ça se passe</h2>
      <ol>
        <li><strong>Estimation gratuite</strong> — Nous évaluons votre bien et vous proposons un
        loyer garanti mensuel.</li>
        <li><strong>Signature du bail</strong> — Un contrat de sous-location professionnel,
        conforme à la législation.</li>
        <li><strong>Mise en location</strong> — Nous préparons et photographions le logement,
        puis créons les annonces.</li>
        <li><strong>Revenus garantis</strong> — Votre loyer vous est versé chaque mois par
        virement, sans exception.</li>
      </ol>

      <h2>Notre tarif : 0 % de commission</h2>
      <p>Un loyer fixe, versé chaque mois, saison creuse comprise. Nous louons votre bien à
      l'année à notre nom : nos revenus viennent de l'exploitation du logement, pas de votre
      poche. Le montant dépend du logement, du quartier et de la durée du bail ; il est fixé
      avant signature et ne bouge plus.</p>

      <h2>Les questions qu'on nous pose</h2>
      ${faqHtmlLiens(SOUSLOCATION_FAQ)}

      <p><a href="/estimation-sous-location">Obtenir mon estimation gratuite</a> ·
      <a href="/conciergerie">Voir aussi la formule conciergerie</a> ·</p>
    </main>`,
    jsonLd: [
      breadcrumb({ name: "Sous-location", path: "/sous-location" }),
      service({
        name: "Sous-location professionnelle avec loyer garanti",
        description:
          "Nous prenons votre bien à bail et vous versons un loyer fixe chaque mois, quelle que soit l'occupation. Nous assumons les risques locatifs et l'exploitation.",
        areas: ZONE,
      }),
      faqPage(SOUSLOCATION_FAQ),
    ],
  },
  {
    path: "/contact",
    changefreq: "monthly",
    priority: "0.8",
    title: "Contact Conciergerie Avignon | Consultation Gratuite | Chevalier",
    description:
      "Contactez Chevalier Conciergerie à Avignon. Consultation gratuite pour votre projet de gestion locative ou sous-location. Réponse sous 24h.",
    keywords: "contact conciergerie Avignon, devis gestion locative Avignon, rendez-vous conciergerie",
    bodyHtml: `<main>
      <nav><a href="/">Accueil</a> › Contact</nav>
      <h1>Parlons de votre logement</h1>
      <p>Estimation gratuite et sans engagement : nous évaluons votre bien et vous disons ce
      qu'il peut rapporter, en conciergerie comme en sous-location.</p>
      <ul>
        <li>Téléphone : <a href="tel:+33783198341">07 83 19 83 41</a></li>
        <li>Courriel : <a href="mailto:contact@chevalier-conciergerie.com">contact@chevalier-conciergerie.com</a></li>
      </ul>
    </main>`,
    jsonLd: [breadcrumb({ name: "Contact", path: "/contact" })],
  },
  /*
    Fiche du Vernet (src/pages/Logement.tsx, contenu dans src/data/logementsVitrine.ts,
    repris de l'annonce Airbnb). Le texte ci-dessous reprend celui de la fiche : toute
    modification de l'un doit être reportée sur l'autre.
  */
  {
    path: "/logements/le-vernet",
    changefreq: "monthly",
    priority: "0.8",
    title: "Le Vernet — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie",
    description:
      "Un T3 rénové au deuxième étage, dans une rue calme du centre historique : hauts plafonds, moulures, cheminée en marbre et fenêtres sur une cour intérieure.",
    keywords: "location appartement Avignon intra-muros, appartement Avignon centre historique, location saisonnière Avignon, réservation directe Avignon, T3 Avignon 4 personnes",
    ogImage: "/logements/le-vernet/photos/salon-6.jpg",
    bodyHtml: `<main>
      <nav><a href="/">Accueil</a> › <a href="/#logements">Nos logements</a> › Le Vernet</nav>
      <p>Avignon intra-muros</p>
      <h1>Le Vernet</h1>
      <p>Appartement entier · 4 voyageurs · 2 chambres · 2 lits · 1 salle de bain.
      Note de 4,77 sur 5 pour 13 avis voyageurs sur Airbnb.</p>

      <h2>Le logement</h2>
      <p>Bienvenue dans ce charmant T3 entièrement rénové au cœur d'Avignon intra-muros, alliant
      cachet et modernité. Belle hauteur sous plafond et grande fenêtre lumineuse avec vue sur la
      cour intérieure.</p>
      <p>Situé au deuxième étage d'une rue calme intra-muros, vous profitez d'un emplacement
      privilégié : commerces, restaurants, Les Halles, théâtres et gare SNCF sont accessibles à
      pied en quelques minutes. Tout se fait facilement sans voiture.</p>
      <p>Appartement chaleureux et confortable, parfait pour découvrir Avignon tout en profitant
      du calme. Capacité maximale : 4 personnes.</p>
      <h3>Chambre 1</h3><ul><li>1 lit double 160 × 190 cm</li><li>Espace de rangement</li></ul>
      <h3>Chambre 2</h3><ul><li>1 lit double 160 × 190 cm</li><li>Espace de rangement</li><li>Bureau</li><li>Climatisation</li></ul>
      <h3>Linge de maison fourni</h3><ul><li>Draps, housse de couette, taies d'oreiller</li><li>Serviettes de bain</li><li>Tapis de bain</li><li>Torchon de cuisine</li></ul>
      <h3>Cuisine équipée</h3><ul><li>Plaque de cuisson</li><li>Lave-vaisselle</li><li>Four</li><li>Réfrigérateur</li><li>Cafetière (capsules offertes)</li><li>Vaisselle et nécessaire pour cuisiner</li></ul>
      <h3>Salle de bain</h3><ul><li>Douche</li><li>Sèche-cheveux</li><li>WC</li></ul>
      <h3>Équipements</h3><ul><li>WiFi gratuit et illimité</li><li>Seconde climatisation dans le salon</li><li>Le ménage comprend le lavage et le blanchissage du linge</li></ul>
      <p>Pour les séjours de moyenne durée, un ménage supplémentaire peut être organisé sur demande.</p>

      <h2>Où vous dormirez</h2>
      <ul><li>Chambre 1 : 1 lit queen size</li><li>Chambre 2 : 1 lit queen size</li><li>Salon : 1 canapé convertible</li></ul>

      <h2>Photos</h2>
      <p>41 photos : salon, cuisine, espace repas, chambre 1, chambre 2, salle de bain, cour et jardin, entrée.</p>

      <h2>Équipements</h2>
      <ul>
        <li>Cuisine et salle à manger : cuisine, réfrigérateur, congélateur, four, cuisinière, plaques de cuisson, lave-vaisselle, cafetière, café, bouilloire électrique, vaisselle et couverts, verres à vin, tout le nécessaire pour cuisiner, table à manger</li>
        <li>Chambre et linge : linge de lit, oreillers et couvertures supplémentaires, rideaux occultants, rangements pour les vêtements, cintres, fer à repasser</li>
        <li>Salle de bain : sèche-cheveux, shampoing, gel douche, savon pour le corps, eau chaude</li>
        <li>Chauffage et climatisation : climatisation, chauffage</li>
        <li>Internet et bureau : wifi, espace de travail dédié</li>
        <li>Divertissement : système audio, livres et de quoi lire</li>
        <li>Sécurité : détecteur de fumée, détecteur de monoxyde de carbone</li>
      </ul>
      <p>Non disponible : télévision, lave-linge.</p>

      <h2>Notes des voyageurs</h2>
      <p>4,77 sur 5 pour 13 avis sur Airbnb. Propreté 4,9 · Précision 4,9 · Arrivée 4,8 ·
      Communication 4,7 · Emplacement 5,0 · Qualité-prix 4,8.</p>

      <h2>À savoir</h2>
      <ul>
        <li>Arrivée : entre 17:00 et 00:00</li>
        <li>Départ : avant 10:00</li>
        <li>Jusqu'à 4 voyageurs</li>
        <li>Pas d'animaux (animaux d'assistance uniquement)</li>
        <li>Logement non-fumeur, vapotage compris</li>
        <li>Pas de fête ni de soirée</li>
        <li>Calme à respecter de 22:00 à 08:00</li>
        <li>Chaussures retirées à l'entrée</li>
      </ul>
      <p>Annulation gratuite jusqu'à 5 jours avant l'arrivée. Ensuite, 50 % du prix des nuits est
      remboursé, sauf la première nuit. <a href="/cgv#location">Conditions de location</a>.</p>
      <p>Logement loué par son propriétaire et géré par Chevalier Conciergerie.</p>
      <p>Une caméra de surveillance est installée à l'intérieur de l'immeuble, pour des raisons de
      sécurité. Elle ne filme aucun espace privé. Détecteur de fumée et détecteur de monoxyde de
      carbone installés.</p>

      <h2>Emplacement</h2>
      <p>Au deuxième étage d'une rue calme d'Avignon intra-muros. Commerces, restaurants, Les
      Halles, théâtres et gare SNCF sont à quelques minutes à pied. L'adresse exacte est
      communiquée après la réservation.</p>

      <p><a href="https://chevalier-pms.com/shop/cmsq61itg000104ktepz5feex#reservation">Réserver Le Vernet en ligne</a> · Une question ? <a href="tel:+33783198341">07 83 19 83 41</a></p>
    </main>`,
    jsonLd: [
      breadcrumb({ name: "Nos logements", path: "/#logements" }, { name: "Le Vernet", path: "/logements/le-vernet" }),
      {
        "@context": "https://schema.org",
        "@type": "Apartment",
        name: "Le Vernet",
        description:
          "T3 rénové au deuxième étage, dans une rue calme d'Avignon intra-muros : hauts plafonds, moulures, cheminée en marbre et fenêtres sur une cour intérieure.",
        url: `${SITE}/logements/le-vernet`,
        image: ["salon-6", "salon-4", "chambre1-3", "chambre2-4", "salon-2"].map((f) => `${SITE}/logements/le-vernet/photos/${f}.jpg`),
        numberOfRooms: 3,
        numberOfBedrooms: 2,
        numberOfBathroomsTotal: 1,
        occupancy: { "@type": "QuantitativeValue", maxValue: 4 },
        petsAllowed: false,
        address: { "@type": "PostalAddress", addressLocality: "Avignon", postalCode: "84000", addressCountry: "FR" },
        amenityFeature: ["Climatisation", "Wifi", "Cuisine équipée", "Lave-vaisselle", "Espace de travail dédié", "Chauffage"].map((n) => ({
          "@type": "LocationFeatureSpecification",
          name: n,
          value: true,
        })),
      },
    ],
  },
  {
    path: "/a-propos",
    changefreq: "monthly",
    priority: "0.8",
    title: "Qui sommes-nous | Conciergerie Avignon | Chevalier",
    description:
      "Découvrez Chevalier Conciergerie : une conciergerie indépendante et locale à Avignon, fondée par Victor Chevalier, spécialiste de la location courte durée et de la sous-location avec loyer garanti.",
    keywords: "Victor Chevalier, conciergerie indépendante Avignon, qui sommes-nous conciergerie Avignon",
    // Texte lisible sans JavaScript : il reprend, mot pour mot, la section « Qui sommes-nous »
    // de l'accueil (Fondateur.tsx, TEXTE_TV_SUD et CITATION_FONDATEUR dans src/data/accueil.ts).
    bodyHtml: `<main>
      <p>Qui sommes-nous</p>
      <h1>Le fondateur</h1>
      <p>À seulement 20 ans, Victor Chevalier fait partie de cette nouvelle génération
      d'entrepreneurs qui osent concrétiser leurs ambitions. Originaire d'Avignon, il a fondé
      Chevalier Conciergerie, dans laquelle il propose ses services de conciergerie et de
      sous-location.</p>
      <blockquote><p>« Mon premier investissement immobilier à 19 ans a été le déclic. En
      explorant le marché avignonnais, j'ai rapidement compris le potentiel extraordinaire de
      la location courte durée dans notre belle région »</p></blockquote>
      <p>Victor Chevalier, fondateur de Chevalier Conciergerie</p>
      <ul>
        <li><a href="https://www.instagram.com/chevalier_conciergerie/">@chevalier_conciergerie</a> (Instagram)</li>
        <li><a href="https://www.linkedin.com/in/victor-chevalier-bba282356/">Victor Chevalier</a> (LinkedIn)</li>
        <li><a href="https://www.facebook.com/share/1Eio3qasaM/">Chevalier Conciergerie</a> (Facebook)</li>
      </ul>
    </main>`,
    jsonLd: [
      breadcrumb({ name: "À propos", path: "/a-propos" }),
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        url: SITE + "/a-propos",
        inLanguage: "fr-FR",
        mainEntity: {
          "@type": "Organization",
          "@id": SITE,
          name: "Chevalier Conciergerie",
          url: SITE,
          founder: {
            "@type": "Person",
            name: "Victor Chevalier",
            sameAs: ["https://www.linkedin.com/in/victor-chevalier-bba282356/"],
          },
          areaServed: ZONE.map((a) => ({ "@type": "City", name: a })),
        },
      },
    ],
  },
  {
    path: "/franchise",
    changefreq: "monthly",
    priority: "0.8",
    title: "Devenir franchisé | Ouvrir sa conciergerie | Chevalier Conciergerie",
    description:
      "Ouvrez votre conciergerie avec le réseau Chevalier Conciergerie : marque et territoire réservé, plus de 40 h de formation, logiciel PMS et CRM compris, site web et référencement, kit marketing, accompagnement continu.",
    keywords:
      "franchise conciergerie, devenir franchisé conciergerie, ouvrir une conciergerie, réseau conciergerie Airbnb, franchise gestion locative, monter sa conciergerie",
    bodyHtml: `<main>
      <nav><a href="/">Accueil</a> › Devenir franchisé</nav>
      <h1>Devenir franchisé Chevalier Conciergerie</h1>
      <p>Monter une conciergerie seul demande deux ans d'apprentissage par l'erreur. Le réseau
      Chevalier Conciergerie transmet la marque, la méthode et les outils que nous utilisons
      chaque jour sur nos propres logements.</p>

      <h2>Ce qui est compris</h2>
      <ul>
        <li>La marque Chevalier Conciergerie sur votre ville, avec un territoire réservé</li>
        <li>Plus de quarante heures de formation, de la prospection à la comptabilité</li>
        <li>Le logiciel Chevalier PMS : calendrier multicanal, ménages, messagerie, CRM</li>
        <li>Votre site web et la stratégie de référencement qui va avec</li>
        <li>Un kit marketing complet : logo, cartes de visite, flyers, modèles de publications</li>
        <li>Un accompagnement continu et un séminaire annuel de trois jours</li>
      </ul>

      <h2>À qui ça s'adresse</h2>
      <p>À ceux qui partent de zéro, à ceux qui gèrent déjà quelques biens sans méthode ni outil,
      et aux professionnels de l'immobilier qui veulent prolonger leur activité. Aucun diplôme
      n'est requis : ce qui compte est d'habiter la ville que vous voulez couvrir.</p>

      <h2>Le parcours, du premier appel à l'ouverture</h2>
      <ol>
        <li>Le premier appel, 45 minutes : votre ville, votre situation, le territoire disponible</li>
        <li>Le dossier complet sous 48 heures : modèle économique, contrat, droit d'entrée, redevance</li>
        <li>Vingt jours de réflexion au minimum, comme l'impose la loi Doubin avant toute signature</li>
        <li>La signature : contrat, territoire acté, accès au logiciel ouverts</li>
        <li>La formation, plus de quarante heures, la prospection commençant pendant</li>
        <li>L'ouverture : site en ligne, premiers mandats, points réguliers et séminaire annuel</li>
      </ol>

      ${faqHtmlLiens(FRANCHISE_FAQ)}
    </main>`,
    jsonLd: [
      breadcrumb({ name: "Devenir franchisé", path: "/franchise" }),
      faqPage(FRANCHISE_FAQ),
    ],
  },
  {
    path: "/estimation-sous-location",
    bodyHtml: `<main>
      <nav><a href="/">Accueil</a> › Estimation sous-location</nav>
      <h1>Estimez votre loyer garanti à Avignon</h1>
      <p>Décrivez votre bien, nous vous proposons une offre chiffrée sous 48 h.
      L'estimation est gratuite et sans engagement — vous ne recevrez pas
      d'appels commerciaux si vous ne donnez pas suite.</p>

      <h2>Localisation</h2>
      <p>Adresse ou quartier précis de votre bien (Avignon, Villeneuve-lès-Avignon,
      Les Angles ou communes limitrophes).</p>

      <h2>Caractéristiques</h2>
      <p>Décrivez votre logement pour que nous puissions établir une offre juste :</p>
      <ul>
        <li>Type de bien (studio, T2, T3, maison…) et surface habitable</li>
        <li>Meublé ou non — un bien meublé se met en exploitation immédiatement</li>
        <li>Parking, ascenseur, cave</li>
        <li>Extérieur : balcon, terrasse, jardin, piscine</li>
        <li>État général et travaux récents</li>
      </ul>

      <h2>Vos coordonnées</h2>
      <p>Pour vous recontacter avec notre proposition chiffrée. Précisez quand
      vous êtes disponible pour un appel de dix minutes.</p>
      <p>J'accepte que mes données soient utilisées pour traiter ma demande
      d'estimation, conformément à la
      <a href="/politique-confidentialite">politique de confidentialité</a>.</p>

      <p><a href="/sous-location">Le détail de la sous-location</a> ·
      <a href="/conciergerie">La formule conciergerie</a></p>
    </main>`,
    changefreq: "monthly",
    priority: "0.7",
    title: "Estimation sous-location Avignon | Loyer garanti sous 48h | Chevalier",
    description:
      "Estimation gratuite du loyer garanti pour votre bien à Avignon, Villeneuve-lès-Avignon ou Les Angles. Formulaire simple, réponse chiffrée sous 48 h, sans engagement.",
    keywords: "estimation sous-location Avignon, simulation loyer garanti Avignon, estimation gratuite location Avignon",
    jsonLd: [breadcrumb({ name: "Estimation sous-location", path: "/estimation-sous-location" })],
  },
  /*
    Page mère des villes. Le texte reprend celui de src/pages/Villes.tsx : les deux
    doivent dire la même chose (sinon, cloaking). Les liens relient les cinq pages
    locales, que seul le pied de page reliait jusqu'ici.
  */
  {
    path: "/villes",
    changefreq: "monthly",
    priority: "0.8",
    title: "Conciergerie Airbnb : villes desservies | Chevalier",
    description:
      "Conciergerie Airbnb à Avignon, Villeneuve-lès-Avignon, Les Angles, Aix-en-Provence et Montpellier. 25 % HT du net perçu, sans engagement. Estimation gratuite.",
    keywords:
      "conciergerie Avignon, conciergerie Villeneuve-lès-Avignon, conciergerie Les Angles, conciergerie Aix-en-Provence, conciergerie Montpellier",
    ogTitle: "Conciergerie Airbnb : villes desservies",
    ogDescription: "Cinq villes, un seul taux : 25 % HT du net perçu, sans engagement de durée.",
    bodyHtml: `<main>
      <nav><a href="/">Accueil</a> › Villes</nav>
      <h1>Conciergerie Airbnb : les villes où nous intervenons</h1>
      <p>Cinq villes, la même formule partout : 25 % HT du net perçu par le propriétaire,
      sans abonnement ni engagement de durée, ou sous-location avec un loyer fixe et 0 % de
      commission.</p>

      <h2>Conciergerie Airbnb à Avignon</h2>
      <p>Intra-muros et alentours. Depuis le 1er janvier 2026, la ville exige un numéro
      d'enregistrement et, hors résidence principale, une autorisation de changement d'usage :
      nous montons le dossier avant la mise en ligne.</p>
      <p><a href="/conciergerie-avignon">Voir la conciergerie à Avignon</a></p>

      <h2>Conciergerie Airbnb à Villeneuve-lès-Avignon</h2>
      <p>Notre base, dans le Gard, face à Avignon. La déclaration se fait en mairie et nous
      nous en chargeons.</p>
      <p><a href="/conciergerie-villeneuve-les-avignon">Voir la conciergerie à Villeneuve-lès-Avignon</a></p>

      <h2>Conciergerie Airbnb à Les Angles</h2>
      <p>Commune gardoise face à Avignon, à environ dix minutes du centre historique, avec une
      clientèle plus familiale.</p>
      <p><a href="/conciergerie-les-angles">Voir la conciergerie à Les Angles</a></p>

      <h2>Conciergerie Airbnb à Aix-en-Provence</h2>
      <p>À environ une heure de route de notre base. Nous vérifions auprès de la mairie le
      cadre applicable à chaque bien.</p>
      <p><a href="/conciergerie-aix-en-provence">Voir la conciergerie à Aix-en-Provence</a></p>

      <h2>Conciergerie Airbnb à Montpellier</h2>
      <p>À un peu plus d'une heure de route de notre base. Nous vérifions auprès de la mairie
      le cadre applicable à chaque bien.</p>
      <p><a href="/conciergerie-montpellier">Voir la conciergerie à Montpellier</a></p>

      <p>Les règles applicables aux meublés de tourisme dépendent de chaque commune et
      évoluent : nous les vérifions avant toute mise en ligne. Le tarif de chaque formule figure
      sur les pages <a href="/conciergerie">Conciergerie</a> et <a href="/sous-location">Sous-location</a>.
      Pour un bien dans une autre commune, <a href="/contact">contactez-nous</a>.</p>
    </main>`,
    jsonLd: [breadcrumb({ name: "Villes", path: "/villes" })],
  },
  // Les trois pages locales sont générées plus bas depuis LOCAL_PAGES : leur titre,
  // leur description et leur contenu sont lus directement dans les fichiers
  // src/pages/Conciergerie*.tsx, ce qui les empêche de diverger de la page affichée.
  {
    path: "/cgv",
    changefreq: "yearly",
    priority: "0.3",
    title: "Conditions générales de vente | Chevalier Conciergerie Avignon",
    description:
      "Conditions générales de Chevalier Conciergerie : location de nos logements (réservation, paiement, annulation, séjour) et prestations de conciergerie et de sous-location aux propriétaires.",
    // Texte des robots tiré de src/data/pagesLegales.js, comme la page.
    bodyHtml: htmlLegal(CONDITIONS, "/cgv"),
    jsonLd: [breadcrumb({ name: "Conditions générales de vente", path: "/cgv" })],
    stripBusinessSchema: true,
  },
  {
    path: "/mentions-legales",
    changefreq: "yearly",
    priority: "0.3",
    title: "Mentions légales | Chevalier Conciergerie Avignon",
    description:
      "Mentions légales de Chevalier Conciergerie (SAS CHEVALIER CONCIERGERIE) — éditeur, siège social à Villeneuve-lès-Avignon, hébergeur et directeur de publication.",
    // Texte des robots tiré de src/data/pagesLegales.js, comme la page.
    bodyHtml: htmlLegal(MENTIONS_LEGALES, "/mentions-legales"),
    jsonLd: [breadcrumb({ name: "Mentions légales", path: "/mentions-legales" })],
    stripBusinessSchema: true,
  },
  {
    path: "/politique-confidentialite",
    // Texte des robots tiré de src/data/pagesLegales.js, comme la page.
    bodyHtml: htmlLegal(CONFIDENTIALITE, "/politique-confidentialite"),
    changefreq: "yearly",
    priority: "0.3",
    title: "Politique de confidentialité | RGPD | Chevalier Conciergerie",
    description:
      "Politique de confidentialité de Chevalier Conciergerie : quelles données sont collectées, dans quel but, combien de temps elles sont conservées, et comment exercer vos droits RGPD.",
    jsonLd: [breadcrumb({ name: "Politique de confidentialité", path: "/politique-confidentialite" })],
    stripBusinessSchema: true,
  },
];

// Les fiches logement sont lues directement dans src/data/properties.ts : ajouter un
// logement là-bas suffit, la page pré-rendue et le sitemap suivent au prochain build.
//
// ⚠️ DÉSACTIVÉ. Cette fonction générait 9 URLs /proprietes/<slug> dans le sitemap alors
// qu'aucune route /proprietes/:slug n'existe dans src/App.tsx depuis le retrait de la
// réservation en direct. Google recevait donc 9 pages sur 26 qui répondaient HTTP 200
// puis affichaient le composant NotFound — des soft-404, explicitement pénalisés, sur
// plus d'un tiers du sitemap. Rebrancher `...readProperties()` ci-dessous EN MÊME TEMPS
// que la route, jamais avant.
function readProperties() {
  const src = readFileSync(path.join(root, "src/data/properties.ts"), "utf8");
  const blocks = src.split(/\n\s{2}\{/).slice(1);
  const out = [];

  for (const block of blocks) {
    const slug = block.match(/\n\s+slug:\s*"([^"]+)"/)?.[1];
    const name = block.match(/\n\s+name:\s*"([^"]+)"/)?.[1];
    const short = block.match(/\n\s+shortDescription:\s*"([^"]+)"/)?.[1];
    if (!slug || !name) continue;
    out.push({
      path: `/proprietes/${slug}`,
      changefreq: "weekly",
      priority: "0.6",
      title: `${name} | Chevalier Conciergerie — Location Avignon`,
      description:
        short || `${name} — logement géré par Chevalier Conciergerie à Avignon. Réservation en direct.`,
    });
  }
  return out;
}

/*
  Dictionnaire SEO EN.

  Les traductions de titres, descriptions, mots-clés et OG sont ici — pas dans
  src/i18n/en.ts, qui sert le SPA. Le prérendu est un moment de build, il n'a pas
  besoin d'un mécanisme runtime.

  Convention : la clé est la chaîne française exacte. Une clé manquante fait
  ressortir le français plutôt que de laisser un trou, comme dans en.ts.
*/
const SEO_EN = {
  "Conditions générales de Chevalier Conciergerie : location de nos logements (réservation, paiement, annulation, séjour) et prestations de conciergerie et de sous-location aux propriétaires.":
    "Chevalier Conciergerie terms and conditions: renting our homes (booking, payment, cancellation, stay) and property management and guaranteed-rent services for owners.",
  "Le Vernet — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie":
    "Le Vernet — Flat in Avignon's old town | Direct booking | Chevalier Conciergerie",
  "Un T3 rénové au deuxième étage, dans une rue calme du centre historique : hauts plafonds, moulures, cheminée en marbre et fenêtres sur une cour intérieure.":
    "A renovated two-bedroom flat on the second floor, on a quiet street in the historic centre: high ceilings, mouldings, a marble fireplace and windows over an inner courtyard.",
  "location appartement Avignon intra-muros, appartement Avignon centre historique, location saisonnière Avignon, réservation directe Avignon, T3 Avignon 4 personnes":
    "Avignon old town flat rental, Avignon historic centre apartment, Avignon holiday rental, book direct Avignon, two-bedroom flat Avignon",
  // Fiches ajoutées le 5 déc. 2026
  "Le Saint-Charles — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie":
    "Le Saint-Charles — Flat in Avignon's old town | Direct booking | Chevalier Conciergerie",
  "Un appartement de trois chambres et deux salles d'eau dans les remparts d'Avignon, ouvert sur un jardin arboré, climatisé, pour six voyageurs.":
    "A three-bedroom, two-shower-room flat within Avignon's walls, opening onto a leafy garden, air-conditioned, for six guests.",
  "Le Paul-Saïn — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie":
    "Le Paul-Saïn — Flat in Avignon's old town | Direct booking | Chevalier Conciergerie",
  "Un appartement de deux chambres climatisées entre les Halles et la place des Carmes, à huit minutes à pied du Palais des Papes, pour quatre voyageurs.":
    "A flat with two air-conditioned bedrooms between Les Halles and Place des Carmes, an eight-minute walk from the Palais des Papes, for four guests.",
  // Logements de Villeneuve-lès-Avignon ajoutés le 19 déc. 2026
  "Le 15 — Maison à Villeneuve-lès-Avignon | Réservation directe | Chevalier Conciergerie":
    "Le 15 — House in Villeneuve-lès-Avignon | Direct booking | Chevalier Conciergerie",
  "Le 15 dans les arbres — Appartement à Villeneuve-lès-Avignon | Réservation directe | Chevalier Conciergerie":
    "Le 15 dans les arbres — Flat in Villeneuve-lès-Avignon | Direct booking | Chevalier Conciergerie",
  "Le 11 — Maison à Villeneuve-lès-Avignon | Réservation directe | Chevalier Conciergerie":
    "Le 11 — House in Villeneuve-lès-Avignon | Direct booking | Chevalier Conciergerie",
  "Le studio du 11 — Appartement à Villeneuve-lès-Avignon | Réservation directe | Chevalier Conciergerie":
    "Le studio du 11 — Flat in Villeneuve-lès-Avignon | Direct booking | Chevalier Conciergerie",
  "Une maison climatisée de 160 m² avec trois suites, une cheminée, des terrasses face au fort Saint-André et une piscine ouverte l'été, pour six voyageurs.":
    "An air-conditioned 160 m² house with three en-suite bedrooms, a fireplace, terraces facing Fort Saint-André and a pool open in summer, for six guests.",
  "Un cocon pour deux ouvert sur les arbres : sauna, jacuzzi privatif sur la terrasse, balcon face au fort Saint-André et piscine partagée l'été.":
    "A cosy retreat for two, open to the trees: sauna, private hot tub on the terrace, balcony facing Fort Saint-André and a shared pool in summer.",
  "Une maison de village médiévale, pierres et poutres apparentes, cheminée ancienne et cuisine avec vue sur le fort Saint-André, pour quatre voyageurs.":
    "A medieval village house with exposed stone and beams, an old fireplace and a kitchen looking out on Fort Saint-André, for four guests.",
  "Un studio voûté au cachet médiéval, avec un lit de 180 cm et une petite terrasse avec vue, caché au cœur de Villeneuve-lès-Avignon, pour deux voyageurs.":
    "A vaulted studio with medieval character, a 180 cm bed and a small terrace with a view, tucked away in the heart of Villeneuve-lès-Avignon, for two guests.",
  "Le Belvédère des Papes — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie":
    "Le Belvédère des Papes — Flat in Avignon's old town | Direct booking | Chevalier Conciergerie",
  "Un studio climatisé dans l'intra-muros, avec une terrasse qui donne sur le Palais des Papes, pour deux voyageurs.":
    "An air-conditioned studio in the old town, with a terrace looking towards the Palais des Papes, for two guests.",
  "Les Carmes — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie":
    "Les Carmes — Flat in Avignon's old town | Direct booking | Chevalier Conciergerie",
  "Un appartement de charme en souplex, aux pierres apparentes et au sol en travertin, au cœur de l'intra-muros d'Avignon, pour deux voyageurs.":
    "A charming split-level flat with exposed stone and travertine floors, in the heart of Avignon's walled city, for two guests.",
  "L'Écrin — Appartement à Avignon intra-muros | Réservation directe | Chevalier Conciergerie":
    "L'Écrin — Flat in Avignon's old town | Direct booking | Chevalier Conciergerie",
  "Un studio aux poutres apparentes et aux pierres anciennes, à deux pas de la place des Corps Saints, pour deux voyageurs.":
    "A studio with exposed beams and old stone walls, a stone's throw from Place des Corps Saints, for two guests.",
  "L'Épi — Appartement à Avignon | Réservation directe | Chevalier Conciergerie":
    "L'Épi — Flat in Avignon | Direct booking | Chevalier Conciergerie",
  "Un studio rénové et climatisé dans une résidence sécurisée, à dix minutes des remparts, avec stationnement facile, pour deux voyageurs.":
    "A renovated, air-conditioned studio in a secure residence, ten minutes from the ramparts, with easy parking, for two guests.",
  // Titres
  "Conciergerie Avignon | Gestion Locative & Sous-location | Chevalier Conciergerie":
    "Property Management Avignon | Guaranteed Rent & Holiday Lets | Chevalier Conciergerie",
  "Conciergerie Airbnb Avignon | Gestion Location Saisonnière | Chevalier":
    "Airbnb Property Management Avignon | Holiday Let Services | Chevalier",
  "Sous-location Avignon | Loyer Garanti & Zéro Vacance | Chevalier":
    "Guaranteed Rent Avignon | Fixed Monthly Income, Zero Vacancy | Chevalier",
  "Tarifs conciergerie Avignon | 25 % HT tout compris | Chevalier Conciergerie":
    "Property Management Fees Avignon | 25 % all-in | Chevalier Conciergerie",
  "Contact Conciergerie Avignon | Consultation Gratuite | Chevalier":
    "Contact Chevalier Conciergerie Avignon | Free Consultation",
  "Qui sommes-nous | Conciergerie Avignon | Chevalier":
    "About us | Property Management Avignon | Chevalier",
  "Devenir franchisé | Ouvrir sa conciergerie | Chevalier Conciergerie":
    "Become a franchisee | Open your own property management | Chevalier Conciergerie",
  "Conciergerie Airbnb à Avignon : gestion complète | Chevalier":
    "Airbnb Property Management in Avignon: Full Service | Chevalier",
  "Conciergerie Airbnb à Avignon : annonce, accueil des voyageurs, ménage et tarification. 25 % HT du net perçu, sans engagement. Estimation gratuite.":
    "Airbnb property management in Avignon: listing, guest welcome, cleaning and pricing. 25 % (excl. VAT) of the net received, no lock-in. Free estimate.",
  "Conciergerie Airbnb à Avignon : gestion complète":
    "Airbnb Property Management in Avignon: Full Service",
  "Annonce, accueil des voyageurs, ménage et tarification : 25 % HT du net perçu, sans engagement.":
    "Listing, guest welcome, cleaning and pricing: 25 % (excl. VAT) of the net received, no lock-in.",
  "Sous-location Avignon : loyer garanti | Chevalier":
    "Guaranteed Rent Avignon: Fixed Monthly Income | Chevalier",
  "Sous-location à Avignon : un loyer fixe versé chaque mois, 0 % de commission, sans vacance locative ni gestion. Estimation gratuite de votre bien.":
    "Guaranteed rent in Avignon: a fixed monthly rent, 0 % commission, no vacancy and no management. Free estimate for your property.",
  "Sous-location Avignon : loyer garanti":
    "Guaranteed Rent Avignon",
  "Un loyer fixe chaque mois, 0 % de commission, sans vacance locative ni gestion.":
    "A fixed rent every month, 0 % commission, no vacancy and no management.",
  "Conciergerie Airbnb : villes desservies | Chevalier":
    "Airbnb Property Management: Cities We Serve | Chevalier",
  "Conciergerie Airbnb à Avignon, Villeneuve-lès-Avignon, Les Angles, Aix-en-Provence et Montpellier. 25 % HT du net perçu, sans engagement. Estimation gratuite.":
    "Airbnb property management in Avignon, Villeneuve-lès-Avignon, Les Angles, Aix-en-Provence and Montpellier. 25 % (excl. VAT) of the net received, no lock-in. Free estimate.",
  "Conciergerie Airbnb : villes desservies":
    "Airbnb Property Management: Cities We Serve",
  "Cinq villes, un seul taux : 25 % HT du net perçu, sans engagement de durée.":
    "Five cities, one rate: 25 % (excl. VAT) of the net received, no lock-in.",
  "Conciergerie Avignon intra-muros | Quartiers et règles 2026 | Chevalier":
    "Property Management Avignon Old Town | Neighbourhoods and 2026 Rules | Chevalier",
  "Conciergerie Airbnb Villeneuve-lès-Avignon | Chevalier":
    "Airbnb Property Management Villeneuve-lès-Avignon | Chevalier",
  "Conciergerie Airbnb Les Angles | Chevalier":
    "Airbnb Property Management Les Angles | Chevalier",

  // Descriptions
  "Conciergerie Airbnb à Avignon, Villeneuve-lès-Avignon et Les Angles. Gestion locative saisonnière complète, ou sous-location avec loyer garanti chaque mois. Estimation gratuite sous 24 h.":
    "Airbnb property management in Avignon, Villeneuve-lès-Avignon and Les Angles. Full holiday-let management, or guaranteed monthly rent with a fixed lease. Free estimate within 24 h.",
  "Conciergerie Airbnb à Avignon et Villeneuve-lès-Avignon : accueil voyageurs, ménage, linge, annonces, tarification. Commission sur-mesure, sans engagement. Estimation gratuite sous 24 h.":
    "Airbnb property management in Avignon and Villeneuve-lès-Avignon: guest welcome, cleaning, linen, listings, pricing. Custom commission, no lock-in. Free estimate within 24 h.",
  "Sous-location professionnelle à Avignon avec loyer garanti chaque mois. Zéro vacance locative, zéro gestion. Estimation gratuite de votre bien.":
    "Professional guaranteed-rent letting in Avignon with a fixed monthly rent. Zero vacancy, zero management. Free estimate for your property.",
  "Tarifs de conciergerie à Avignon : 25 % HT du net perçu par le propriétaire, tout compris, sans abonnement ni engagement. Sous-location : 0 % de commission, loyer fixe chaque mois.":
    "Property management fees in Avignon: 25 % (excl. VAT) of the net received by the owner, all in, no subscription or lock-in. Guaranteed rent: 0 % commission, fixed monthly rent.",
  "Contactez Chevalier Conciergerie à Avignon. Consultation gratuite pour votre projet de gestion locative ou sous-location. Réponse sous 24h.":
    "Get in touch with Chevalier Conciergerie in Avignon. Free consultation for your property management or guaranteed-rent project. Reply within 24 h.",
  "Découvrez Chevalier Conciergerie : une conciergerie indépendante et locale à Avignon, fondée par Victor Chevalier, spécialiste de la location courte durée et de la sous-location avec loyer garanti.":
    "Chevalier Conciergerie is an independent, local property manager in Avignon, founded by Victor Chevalier, specialising in short-let hosting and guaranteed-rent letting.",
  "Ouvrez votre conciergerie avec le réseau Chevalier Conciergerie : marque et territoire réservé, plus de 40 h de formation, logiciel PMS et CRM compris, site web et référencement, kit marketing, accompagnement continu.":
    "Open your own property management business with the Chevalier Conciergerie network: brand and protected territory, 40+ hours of training, PMS and CRM software included, website and SEO, marketing kit, ongoing support.",
  "Conciergerie Airbnb à Avignon intra-muros : quartiers couverts, marché local et règles applicables depuis le 1er janvier 2026. Enregistrement et changement d'usage pris en charge.":
    "Airbnb property management in Avignon old town: neighbourhoods covered, local market and rules in force since 1 January 2026. Registration and change-of-use handled for you.",
  "Conciergerie Airbnb à Villeneuve-lès-Avignon : gestion complète de votre location saisonnière face à Avignon, et des démarches plus simples que de l'autre côté du Rhône. Devis gratuit.":
    "Airbnb property management in Villeneuve-lès-Avignon: full holiday-let management across the river from Avignon, with lighter red tape than on the other side. Free quote.",
  "Conciergerie Airbnb aux Angles, près d'Avignon. Gestion locative complète pour propriétaires : accueil voyageurs, ménage professionnel, revenus optimisés. Estimation gratuite.":
    "Airbnb property management in Les Angles, near Avignon. Full holiday-let hosting for owners: guest welcome, professional cleaning, optimised income. Free estimate.",

  // OG variants
  "Conciergerie Avignon | Gestion Locative Saisonnière | Chevalier Conciergerie":
    "Property Management Avignon | Holiday-Let Hosting | Chevalier Conciergerie",
  "Conciergerie Airbnb à Avignon. Gestion locative saisonnière complète, ou loyer garanti chaque mois. Estimation gratuite.":
    "Airbnb property management in Avignon. Full holiday-let hosting, or guaranteed monthly rent. Free estimate.",
  "Conciergerie Airbnb Avignon | Gestion Location Saisonnière":
    "Airbnb Property Management Avignon | Holiday-Let Hosting",
  "Conciergerie Airbnb à Avignon : gestion complète de votre location saisonnière, commission sur-mesure.":
    "Airbnb property management in Avignon: full holiday-let hosting, custom commission.",
  "Sous-location Avignon | Loyer Garanti Chaque Mois":
    "Guaranteed Rent Avignon | Fixed Monthly Income",
  "Sous-location professionnelle à Avignon. Loyer garanti, zéro vacance, zéro risque.":
    "Professional guaranteed-rent letting in Avignon. Fixed rent, zero vacancy, zero risk.",
  "Tarifs conciergerie Avignon | 25 % HT tout compris":
    "Property Management Fees Avignon | 25 % all-in",
  "25 % HT du net perçu par le propriétaire, tout compris. Sous-location : 0 % de commission, loyer fixe chaque mois.":
    "25 % (excl. VAT) of the net received by the owner, all in. Guaranteed rent: 0 % commission, fixed monthly rent.",

  // Mots-clés
  "conciergerie Avignon, gestion locative Avignon, Airbnb Avignon, location saisonnière Avignon, sous-location Avignon, conciergerie Villeneuve-lès-Avignon, gestion Airbnb":
    "property management Avignon, holiday let Avignon, Airbnb Avignon, short-let Avignon, guaranteed rent Avignon, property management Villeneuve-lès-Avignon",
  "conciergerie Airbnb Avignon, gestion location saisonnière Avignon, accueil voyageurs Avignon, ménage Airbnb Avignon":
    "Airbnb property management Avignon, holiday-let hosting Avignon, guest welcome Avignon, Airbnb cleaning Avignon",
  "sous-location Avignon, loyer garanti Avignon, gestion locative Avignon, location meublée Avignon":
    "guaranteed rent Avignon, fixed monthly rent Avignon, property management Avignon, furnished let Avignon",
  "tarif conciergerie Avignon, prix conciergerie Avignon, commission conciergerie Airbnb, coût gestion locative Avignon, tarif sous-location Avignon":
    "property management fees Avignon, Airbnb management commission, cost of holiday-let hosting Avignon, guaranteed rent price Avignon",
  "contact conciergerie Avignon, devis gestion locative Avignon, rendez-vous conciergerie":
    "contact property management Avignon, holiday-let quote Avignon, book a call with a property manager",
  "Victor Chevalier, conciergerie indépendante Avignon, qui sommes-nous conciergerie Avignon":
    "Victor Chevalier, independent property management Avignon, about Chevalier Conciergerie",
  "franchise conciergerie, devenir franchisé conciergerie, ouvrir une conciergerie, réseau conciergerie Airbnb, franchise gestion locative, monter sa conciergerie":
    "property management franchise, become a franchisee, open a property management business, Airbnb management franchise network",
  "conciergerie Airbnb Avignon, gestion location saisonnière Avignon, conciergerie Avignon intra-muros, location courte durée Avignon, Airbnb Avignon":
    "Airbnb property management Avignon, holiday-let hosting Avignon, property management Avignon old town, short-let Avignon",
  "conciergerie Villeneuve-lès-Avignon, conciergerie Villeneuve lez Avignon, Airbnb Villeneuve Avignon, gestion locative Villeneuve, location saisonnière Villeneuve-lès-Avignon":
    "property management Villeneuve-lès-Avignon, Airbnb Villeneuve Avignon, holiday-let Villeneuve, short-let Villeneuve-lès-Avignon",
  "conciergerie Les Angles, Airbnb Les Angles Avignon, gestion locative Les Angles, location saisonnière Les Angles, conciergerie Gard":
    "property management Les Angles, Airbnb Les Angles, holiday-let Les Angles, short-let Les Angles, property management Gard",

  // Pages de villes : les titres et descriptions français ont changé après la rédaction
  // du dictionnaire ci-dessus, donc `traduire` renvoyait le français sous <html lang="en">.
  // À mettre à jour ici chaque fois qu'un title ou une description de ville change.
  "Conciergerie Airbnb Avignon : 25 % HT, sans commission":
    "Airbnb Property Management Avignon: 25 % excl. VAT",
  "Conciergerie Airbnb à Avignon intra-muros : 25 % HT du net perçu, réservation directe sans commission. Enregistrement et changement d'usage 2026 pris en charge. Estimation gratuite.":
    "Airbnb property management inside Avignon's walls: 25 % excl. VAT of the net received, no commission on direct bookings. 2026 registration and change-of-use authorisation handled. Free estimate.",
  "Conciergerie Airbnb Villeneuve-lès-Avignon : 25 % HT":
    "Airbnb Management Villeneuve-lès-Avignon: 25 % excl. VAT",
  "Conciergerie Airbnb à Villeneuve-lès-Avignon : 25 % HT du net perçu, sans commission sur la réservation directe. Déclaration en mairie prise en charge. Estimation gratuite.":
    "Airbnb property management in Villeneuve-lès-Avignon: 25 % excl. VAT of the net received, no commission on direct bookings. Town hall registration handled. Free estimate.",
  "Conciergerie Airbnb Les Angles : 25 % HT, sans commission":
    "Airbnb Property Management Les Angles: 25 % excl. VAT",
  "Conciergerie Airbnb aux Angles, près d'Avignon : 25 % HT du net perçu, réservation directe sans commission. Gestion complète, ménage et accueil voyageurs inclus. Estimation gratuite.":
    "Airbnb property management in Les Angles, near Avignon: 25 % excl. VAT of the net received, no commission on direct bookings. Full management, cleaning and guest welcome included. Free estimate.",
  "Conciergerie Airbnb Aix-en-Provence | Chevalier":
    "Airbnb Property Management Aix-en-Provence | Chevalier",
  "Conciergerie Airbnb à Aix-en-Provence : gestion complète de votre location saisonnière, 25 % HT du net perçu, sans engagement. Accueil voyageurs, ménage, tarification. Estimation gratuite.":
    "Airbnb property management in Aix-en-Provence: full management of your holiday let, 25 % excl. VAT of the net received, no lock-in. Guest welcome, cleaning, pricing. Free estimate.",
  "conciergerie Aix-en-Provence, gestion locative Aix, Airbnb Aix-en-Provence, location saisonnière Aix, conciergerie Provence":
    "property management Aix-en-Provence, holiday-let management Aix, Airbnb Aix-en-Provence, short-let Aix, property management Provence",
  "Conciergerie Airbnb Montpellier | Chevalier":
    "Airbnb Property Management Montpellier | Chevalier",
  "Conciergerie Airbnb à Montpellier : gestion complète de votre location saisonnière, 25 % HT du net perçu, sans engagement. Accueil voyageurs, ménage, tarification. Estimation gratuite.":
    "Airbnb property management in Montpellier: full management of your holiday let, 25 % excl. VAT of the net received, no lock-in. Guest welcome, cleaning, pricing. Free estimate.",
  "conciergerie Montpellier, gestion locative Montpellier, Airbnb Montpellier, location saisonnière Montpellier, conciergerie Hérault":
    "property management Montpellier, holiday-let management Montpellier, Airbnb Montpellier, short-let Montpellier, property management Hérault",
  "conciergerie Avignon, conciergerie Villeneuve-lès-Avignon, conciergerie Les Angles, conciergerie Aix-en-Provence, conciergerie Montpellier":
    "property management Avignon, property management Villeneuve-lès-Avignon, property management Les Angles, property management Aix-en-Provence, property management Montpellier",
};

const traduire = (fr) => (fr && typeof fr === "string" && SEO_EN[fr]) || fr;

/**
 * Produit la variante /en d'une route française.
 *
 * Le chemin est préfixé, les métadonnées textuelles passent par le dictionnaire SEO_EN.
 * Le bodyHtml français ne peut pas être servi sous /en : ce serait du cloaking (langue
 * différente de la <html lang>). À la place, on écrit un bodyHtml court en anglais qui
 * donne aux robots (GPTBot, PerplexityBot, ClaudeBot) un contenu réel dans la bonne
 * langue, avec un lien vers la version française pour l'équivalence.
 */
function traduireRoute(route) {
  const cheminEn = route.path === "/" ? "/en" : `/en${route.path}`;
  const titreEn = traduire(route.title);
  const descEn = traduire(route.description);
  const ogTitleEn = traduire(route.ogTitle) ?? titreEn;
  const ogDescEn = traduire(route.ogDescription) ?? descEn;

  return {
    ...route,
    path: cheminEn,
    title: titreEn,
    description: descEn,
    keywords: traduire(route.keywords),
    ogTitle: ogTitleEn,
    ogDescription: ogDescEn,
    lang: "en",
    fr: route.path,
    bodyHtml: `<main lang="en">
      <h1>${escSeo(titreEn)}</h1>
      <p>${escSeo(descEn || "")}</p>
      <p><strong>Pricing:</strong> 25 % (excl. VAT) of the net received by the owner, all in — no subscription, no lock-in. Guaranteed rent: 0 % commission, fixed monthly income.</p>
      <p><strong>Areas served:</strong> Avignon, Villeneuve-lès-Avignon, Les Angles.</p>
      <p><strong>Contact:</strong> +33 7 83 19 83 41 · contact@chevalier-conciergerie.com</p>
      <ul>
        <li><a href="/en">Home (English)</a></li>
        <li><a href="/en/conciergerie">Property management</a></li>
        <li><a href="/en/sous-location">Guaranteed rent</a></li>
        <li><a href="/en/franchise">Become a franchisee</a></li>
        <li><a href="/en/contact">Contact</a></li>
      </ul>
      <p><em>Version française : <a href="${escSeo(route.path)}">${escSeo(route.path)}</a></em></p>
    </main>`,
    // JSON-LD gardé en français : le SPA affiche les FAQ françaises tant que les pages
    // intérieures ne sont pas traduites. À traduire dans la phase 2, en même temps que
    // les <Helmet> des pages intérieures.
    jsonLd: route.jsonLd,
  };
}

function escSeo(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// Les routes /en/* couvertes en priorité : celles qui vendent. Les mentions légales et
// l'estimation restent hors bilingue pour l'instant — leurs contenus techniques attendent
// la phase 2 (traduction des <Helmet> des pages intérieures).
// Fiches des logements générées depuis leurs annonces (voir src/data/logementsVitrine.ts).
STATIC_ROUTES.push(...JSON.parse(readFileSync(path.join(root, "scripts/logements-seo.json"), "utf8")));

const ROUTES_EN = STATIC_ROUTES
  .filter((r) => !["/cgv", "/mentions-legales", "/politique-confidentialite", "/estimation-sous-location"].includes(r.path))
  .map(traduireRoute)
  .concat(LOCAL_PAGES.map(traduireRoute));

export const ROUTES = [
  ...STATIC_ROUTES.map((r) => ({ ...r, lang: "fr" })),
  ...LOCAL_PAGES.map((r) => ({ ...r, lang: "fr" })),
  ...ROUTES_EN,
];

// Quand la route /proprietes/:slug existera à nouveau dans src/App.tsx :
//   export const ROUTES = [...STATIC_ROUTES, ...readProperties()];
void readProperties;

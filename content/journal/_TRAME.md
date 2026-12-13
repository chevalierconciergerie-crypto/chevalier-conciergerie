# Trame éditoriale du Blog

Suivie par la routine de publication. Ce fichier commence par `_` : jamais publié.
Version du 2026-12-13 : articles de fond et d'actualité. L'ancienne trame à 8 sections fixes
ne sert plus ; les rares comparatifs gardent le plan décrit dans la consigne de la routine.

Principe : un propriétaire pose une question, l'article y répond tout de suite, avec des faits
datés et vérifiables. C'est ce que Google classe et ce que les assistants IA citent.
On écrit pour des lecteurs ; il n'existe pas de version « pour les robots ».

## Frontmatter obligatoire

```yaml
---
title: "La question ou le sujet, avec les mots que les gens tapent"
description: "150-160 caractères : la réponse en bref, avec le mot-clé principal."
date: AAAA-MM-JJ
category: Réglementation | Fiscalité | Rentabilité | Gestion | Avignon | Sous-location | Conciergerie
image: /journal/<slug>.jpg
author: Victor Chevalier
keywords: [mot-clé principal, variante, question longue]
---
```

`updated: AAAA-MM-JJ` s'ajoute quand un article existant est corrigé. `draft: true` empêche la publication.

## Le plan

1. **Titre** : la question telle qu'elle est posée, 70 caractères au plus. « à Avignon » seulement
   si la réponse dépend vraiment de la ville.
2. **Réponse courte**, premier paragraphe : 40 à 60 mots, compréhensibles sans lire la suite,
   avec le chiffre, la date ou la règle qui compte. Pas d'accroche, pas de « dans cet article ».
3. **Ligne de vérification** en italique : « Informations vérifiées le JJ mois AAAA sur [sources]. »
4. **Un tableau** quand il y a quelque chose à comparer, à dater ou à chiffrer (3 à 6 lignes).
5. **5 à 7 sections H2**, formulées comme les questions qui viennent ensuite. La première phrase de
   chaque section répond ; le reste explique. L'ordre suit le raisonnement du lecteur : il change
   d'un article à l'autre. Listes numérotées pour les démarches.
6. **Le cas d'Avignon** : au moins une section ou un passage concret (règle de la ville, quartier,
   Festival, bâti ancien). Pour Aix ou Montpellier, le cas de cette ville.
7. **Ce que cela change avec une conciergerie** : un seul passage, court et factuel.
8. **FAQ « Questions fréquentes »** : 4 questions écrites comme à l'oral, différentes des H2,
   réponses de 2 à 4 phrases. Elle alimente le schéma `FAQPage`.
9. **Clôture** : deux phrases au plus, avec un lien [Nous contacter](/contact) et un lien
   [Retour au Blog](/blog).

## Ce qui rend l'article citable

- **Sources officielles cliquables** : 2 à 5 liens externes (service-public, Légifrance, impots.gouv,
  ville, centre d'aide de la plateforme), placés sur l'affirmation qu'ils prouvent. Une règle ou un
  montant sans source ouverte le jour même ne s'écrit pas.
- **Chiffres datés** : « depuis le 13 octobre 2026 », jamais « récemment ».
- **Le texte officiel avant les blogs** : quand les sites privés se contredisent, on cite la loi, ou
  on écrit que le point n'est pas tranché.
- **Notre expérience**, uniquement à partir de faits déjà publiés sur le site (exemple chiffré de
  `/conciergerie`, fiches `/logements`). Aucune anecdote, aucun client, aucun chiffre inventé.
- **Sujet couvert en entier** : traiter aussi les 4 ou 5 questions voisines, ou renvoyer vers
  l'article du blog qui y répond.

## Règles transverses

**Longueur** : 1 200 à 1 700 mots. On s'arrête quand la question est traitée.

**Liens internes** : 5 à 8, en ancres descriptives. Toujours un lien vers la page de ville concernée
(`/conciergerie-avignon`, `/conciergerie-aix-en-provence`, `/conciergerie-montpellier`…) dans la
première moitié, et 2 à 4 vers des articles de fond proches.

**Pas de doublon** : si un article publié répond déjà à la question, changer d'angle ou passer au
sujet suivant. Deux pages sur la même question se gênent dans Google.

**Ton** : vouvoiement, français neutre et professionnel, phrases complètes. Des faits plutôt que des
adjectifs. Ni slogan, ni phrase d'effet, ni emoji.

**Interdits** :
- promettre un rendement, un revenu ou un taux d'occupation ;
- présenter la taxe de séjour comme un revenu ;
- présenter un projet de loi comme une règle en vigueur ;
- réécrire un avis client ou une capture de plateforme.

**Mention de prudence** : tout article sur la fiscalité, le droit ou l'urbanisme se termine par une
note en italique rappelant que les règles évoluent et que la mairie, l'administration ou un
professionnel fait foi.

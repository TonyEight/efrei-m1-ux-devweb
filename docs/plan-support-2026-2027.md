# Plan du support 2026-2027

Ce que contient `support/index.html`, et les règles à suivre pour le modifier.

## Les chapitres

| Chapitre | Séance | Ce qui a changé cette année |
|---|---|---|
| 1. Le web et internet | 1 | exemples et schémas refaits, les mots techniques expliqués quand ils apparaissent |
| 2. Les 3 domaines du web | 1 | schéma refait |
| 3. Les langages du web | 1 | 3.4 dit quand il faut du JavaScript : pour calculer, retenir ou communiquer |
| 4. Vos outils | avant le jour 1 | la même liste d'extensions que le guide d'installation |
| 5. HTML | 2 | exemple d'adaptation à l'écran corrigé (5.3), composants fournis par le navigateur (5.8) |
| 6. CSS | 2 et 3 | trié : chaque partie dit si elle est à lire pour le projet ou à consulter au besoin. Titres qui ne passent plus sous le menu (6.5), exemple complet "Billet Doux" (6.11) |
| 7. Un web pour tout le monde, et qui dure | 3 | nouveau : accessibilité, éco-conception, méthode d'audit en vingt minutes, ce support passé à la grille |
| 8. Le projet | toutes | nouveau, remplace l'exercice du CV. 8.2 dit ce qu'on rend et comment c'est noté, 8.5 explique le passage à la table |
| 9. Coder et designer avec l'IA | 4, avec un début dès la 1 | réécrit : comment ça marche, les outils, la méthode en six étapes, les limites |
| 10. Faciliter le travail de vos développeurs | 4 | nouvelle partie "Une semaine avec votre développeur", exercices ajoutés |

## Ce que chaque chapitre contient

1. Ce qu'on saura faire, le temps de lecture, le moment du cours.
2. Une situation du quotidien des étudiants.
3. Le contenu.
4. **À vous de jouer** : un exercice à faire seul.
5. **Vérifiez que c'est clair** : des questions avec leur réponse, expliquée. Elles sont différentes de celles des quiz notés.
6. **Le coup de pouce IA** : une demande à copier, et ce qu'il faut vérifier dans la réponse.

Le chapitre 8 présente le projet : il n'a ni questions ni demande à l'IA.

## Le support et les autres documents

- L'entrée **Mes documents**, en haut du sommaire, mène à l'énoncé, au dossier de départ, au kit de recettes, aux questions de révision, au glossaire et au guide d'installation. Ce sont de simples liens : chaque texte existe à un seul endroit.
- Les réponses des [questions de révision](quiz-revision.md) sont publiées, avec une explication à déplier. Celles des quiz notés restent dans le dépôt de l'intervenant.
- Trois captures animées montrent un geste : inspecter une page, lancer Live Server, passer en mode téléphone. Elles n'ont pas de son, le texte à côté dit la même chose, et elles se chargent seulement au clic.
- Les dates sont dans le plan de cours, l'énoncé, la fiche du passage et la section 8.2. Ailleurs, on écrit "jour 1" et "jour 2".

## Les règles de la page

Le support suit les règles qu'il donne aux étudiants. Avant de publier une modification :

- **Structure** : un seul h1, des titres dans l'ordre. Les titres h2 et h3 sont posés directement dans `main`, sans conteneur autour : le sommaire et la recherche s'en servent pour retrouver les sections.
- **Ancres** : l'identifiant d'un titre ne change pas, même si le titre change. Des liens et les pages de l'intervenant en dépendent.
- **Poids** : aucune police, aucun script, aucune image venus d'un autre site. Les dessins et les schémas sont en SVG dans la page. Budget : moins de 450 Ko et 6 fichiers à l'ouverture, sans les captures animées.
- **Identité** : l'univers "Clic droit", décrit dans [Identité et design](design.md). Couleurs et polices sont des variables de `support.css`, reprises par le mode présentateur et l'écran de la salle. Les dessins d'ouverture sont fabriqués par `fabrication/outils/dessins.py`, dans le dépôt de l'intervenant.
- **Accessibilité** : contrastes vérifiés dans les deux thèmes, tableaux avec légende, page utilisable au clavier et à 320 px de large, lisible sans JavaScript.
- **Écriture** : des phrases qu'on dirait à voix haute, une situation avant chaque règle, un mot technique expliqué à sa première apparition, un seul nom par chose. Voir [La voix](design.md#la-voix).
- **Code** : chaque extrait est ouvert dans un navigateur, à 320, 375, 768 et 1440 px. L'exemple "Billet Doux" et la section 6.11 montrent le même code.
- **Dates** : toute information qui se périme (loi, outils) porte la date à laquelle elle a été vérifiée.

## Les sources des chiffres

| Information | Source | Vérifiée en |
|---|---|---|
| 95,9 % des pages d'accueil en défaut, 56 erreurs par page | WebAIM Million, édition 2026 | décembre 2026 |
| Une personne sur six | Organisation mondiale de la santé | décembre 2026 |
| Poids médian d'une page et part des images | HTTP Archive, données 2025, lues dans des sources secondaires | décembre 2026 |
| Part des terminaux dans l'impact du numérique, 50 à 86 % | Arcep, données 2022 | décembre 2026 |
| 78 critères, critères UX cités en 7.2 | RGESN, version de mai 2024 | décembre 2026 |
| Statut du RGAA 5 | dépôt officiel du référentiel | décembre 2026 : version bêta, pas encore applicable |

## Refaire le PDF

1. Ouvrir `support/index.html` dans Chrome et lancer l'impression.
2. Choisir "Enregistrer au format PDF" et cocher "Graphiques d'arrière-plan". Les réponses cachées s'ouvrent toutes seules.
3. Garder le même nom de fichier.
4. Mettre à jour le poids annoncé en haut de la page et en 7.4.

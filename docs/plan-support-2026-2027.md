# Plan du support 2026-2027

Ce que contient `support/index.html`, et les règles qui le tiennent cohérent. À lire avant de le modifier.

## Les chapitres

| Chapitre | Séance | État |
|---|---|---|
| 1. Le web et internet | 1 | conservé, exemples et schémas refaits |
| 2. Les 3 domaines du web | 1 | conservé, schéma refait |
| 3. Les langages du web | 1 | conservé, 3.4 recentré sur "calculer, mémoriser, communiquer" |
| 4. Vos outils | avant le jour 1 | conservé, cas Safari rendu générique |
| 5. HTML | 2 | conservé, ajout des container queries (5.3) et des composants natifs (5.8) |
| 6. CSS | 2 et 3 | conservé, démonstrations en direct, exemple complet "Billet Doux" |
| 7. Un web pour tout le monde, et qui dure | 3 | nouveau : accessibilité, éco-conception, protocole d'audit, ce support passé à la grille |
| 8. Le projet fil rouge | toutes | nouveau, remplace l'exercice du CV |
| 9. Coder et designer avec l'IA | 4, préparé dès la 1 | réécrit : fonctionnement, outils par usage, boucle des six gestes, limites |
| 10. Faciliter le travail de vos développeurs | 4 | conservé, exercices ajoutés |

## Ce que chaque chapitre contient

1. Un repère : ce que l'on saura faire, le temps de lecture, le moment du cours.
2. Une situation concrète, tirée du quotidien des étudiants.
3. Le contenu.
4. **À vous de jouer** : une manipulation faisable seul.
5. **Vérifiez que c'est clair** : des questions avec réponse expliquée. Elles sont différentes de celles des quiz notés.
6. **Le coup de pouce IA** : une demande à copier, et ce qu'il faut vérifier dans la réponse.

Le chapitre 8 est la feuille de route du projet : il n'a ni questions ni demande à l'IA.

## Les règles de la page

Le support applique ce qu'il enseigne. Avant de publier une modification :

- **Structure** : un seul h1, des titres dans l'ordre. Les titres h2 et h3 sont posés directement dans `main`, sans conteneur autour : la version intervenant s'appuie dessus pour retrouver les sections.
- **Ancres** : l'identifiant d'un titre ne change pas, même si le titre change. Des liens et la version intervenant en dépendent.
- **Sobriété** : aucune police, aucun script, aucune image venus d'un autre site. Les dessins et les schémas sont en SVG dans la page. Budget : moins de 450 Ko, 6 fichiers.
- **Identité** : l'univers "Clic droit", décrit dans [Identité et design](design.md). Couleurs et polices en variables dans `support.css`, reprises par le cockpit et la projection. Les dessins d'ouverture sont fabriqués par `outils/dessins.py`, dans le dépôt de l'intervenant.
- **Accessibilité** : contrastes vérifiés dans les deux thèmes, tableaux avec légende, page utilisable au clavier et à 320 px de large, lisible sans JavaScript.
- **Écriture** : phrases courtes, un exemple avant chaque règle, pas de mot anglais sans explication à sa première apparition.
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

Ouvrir `support/index.html` dans Chrome, imprimer, choisir "Enregistrer au format PDF", cocher "Graphiques d'arrière-plan". Les réponses cachées s'ouvrent toutes seules à l'impression. Garder le même nom de fichier, puis mettre à jour le poids annoncé en haut de la page et en 7.4.

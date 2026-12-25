# Plan de cours 2026-2027 - développement web, M1 UX Design

14 heures, en deux journées de 7 heures. Public : designers UX, sans expérience du code.

| Quand | Matin, 9h10 - 12h40 | Après-midi, 13h40 - 17h10 |
|---|---|---|
| **Jour 1** - lundi 10 mai 2027 | Séance 1 - Lire le web | Séance 2 - Écrire et donner du sens |
| **Jour 2** - vendredi 14 mai 2027 | Séance 3 - Mettre en page pour tout le monde | Séance 4 - Confier, vérifier, défendre |

Ce tableau est le seul endroit du dépôt où figurent les dates. Partout ailleurs, on parle de jour 1 et de jour 2.

## Ce que chacun saura faire en sortant

1. Expliquer comment une page arrive sur un écran, et situer une demande côté front, back ou infrastructure.
2. Lire une page réelle dans les DevTools et en modifier l'apparence.
3. Construire une page d'accueil en HTML et CSS, accessible, sobre et adaptée au téléphone.
4. Auditer une page en vingt minutes, avec des preuves.
5. Confier un composant à une IA, relire ce qu'elle rend et décider quoi en faire.
6. Livrer une spécification qu'un développeur, ou une IA, peut suivre sans deviner.

## Le fil rouge : de la galère à la promesse

Chaque binôme part d'une galère vécue du quotidien étudiant, imagine le service qui la règle et construit sa page d'accueil, avec son mini design system. L'énoncé complet est dans [exercices/landing-page/README.md](../exercices/landing-page/README.md).

L'IA y participe dès le premier jour, avec une autonomie qui suit celle des étudiants :

| Rôle de l'IA | Moment | Ce qu'elle fait | Ce que fait l'étudiant |
|---|---|---|---|
| Prof particulier | jour 1, matin | explique, interroge | reformule avec ses mots |
| Relectrice | jour 1 après-midi, jour 2 matin | critique le code écrit à la main | vérifie, accepte ou refuse |
| Stagiaire | jour 2, après-midi | produit un composant d'après une spécification | relit, corrige, signe |
| Prestataire sous contrat | pour aller plus loin | produit une page d'après des règles écrites | audite avec la grille |

La méthode est la même à chaque fois, en six gestes : **décrire, prédire, générer, lire, casser, décider**.

## Avant le jour 1 (environ 1 h)

- Installer Chrome, VS Code et Live Server avec le [guide d'installation](guide-installation.md).
- Noter trois galères du quotidien dans son téléphone pendant une semaine.

## Jour 1

### Séance 1 - Lire le web (3h30)

| Durée | Séquence | Support |
|---|---|---|
| 0h10 | Accueil, sondage d'entrée | |
| 0h25 | Que se passe-t-il quand on ouvre une page ? | 1 |
| 0h15 | Front, back, infrastructure : le jeu du tri | 2 |
| 0h20 | HTML, CSS, JavaScript : qui fait quoi ? | 3 |
| 0h25 | Les DevTools en direct : réécrire une page connue | 4.2 |
| 0h15 | Pause | |
| 0h55 | Atelier 1 : l'autopsie d'un site que l'on utilise vraiment, puis restitution | 4.2, 5.2 |
| 0h10 | Quiz formatif, non noté | |
| 0h20 | Lancement du fil rouge, binômes, phrase de concept | 8.1 |
| 0h15 | Vérification des postes | 4.1 |

**En sortant** : chacun a inspecté un vrai site ; chaque binôme a une galère, une promesse et un poste qui fonctionne.

### Séance 2 - Écrire et donner du sens (3h30)

| Durée | Séquence | Support |
|---|---|---|
| 0h05 | Les points restés flous le matin | |
| 0h30 | Code en direct : une carte de concert, balise par balise | 5.1, 5.2, 5.7 |
| 0h45 | Atelier 2A : le squelette HTML de sa page, sans aucun style | 5, 8.4 |
| 0h20 | Code en direct : les boîtes et les variables | 6.1, 6.7 |
| 0h15 | Pause | |
| 0h35 | Atelier 2B : ses couleurs, ses polices, son mode sombre | 6.7 |
| 0h25 | L'IA relectrice : trois remarques à vérifier | 9.3 |
| 0h15 | Revue croisée : la page se comprend-elle sans style ? | |
| 0h20 | Travail à faire et temps de rattrapage | 8.4 |

**En sortant** : un HTML complet qui se lit de haut en bas, des tokens dans `:root`, un début de styleguide.

## Entre les deux jours (environ 2h30)

- Écrire les vrais textes de la page.
- Préparer deux ou trois images en WebP, moins de 150 Ko chacune.
- Lire les sections 6.1 à 6.4 du support et les [questions de révision](quiz-revision.md).

## Jour 2

### Séance 3 - Mettre en page pour tout le monde (3h30)

| Durée | Séquence | Support |
|---|---|---|
| 0h10 | Quiz noté 1 | |
| 0h45 | Flexbox, grid, responsive : de Figma au navigateur | 6.3, 6.4, 5.3 |
| 0h30 | Atelier 3A : header, hero et cartes | 6.3, 6.4 |
| 0h15 | Pause | |
| 0h45 | Un web pour tout le monde, et qui dure | 5.8, 6.9, 7 |
| 0h35 | Atelier 3B : FAQ, focus, contrastes, petit écran | 5.8, 7.1 |
| 0h25 | Audit croisé entre binômes | 7.3 |
| 0h05 | Les trois correctifs prioritaires | |

**En sortant** : une page mise en forme, qui tient à 375 px, et une liste de trois correctifs.

### Séance 4 - Confier, vérifier, défendre (3h30)

| Durée | Séquence | Support |
|---|---|---|
| 0h10 | Quiz noté 2 | |
| 0h20 | Appliquer les correctifs | |
| 0h25 | L'IA stagiaire : la boucle des six gestes, en direct | 9 |
| 0h45 | Atelier 4 : spécifier, générer, casser, décider | 9.3, 10.2 |
| 0h15 | Pause | |
| 1h15 | Soutenances : 4 minutes de démo, 2 minutes de questions | |
| 0h15 | Bilan : ce qui aide vraiment une équipe de développement | 10 |
| 0h05 | Marge | |

**En sortant** : un composant généré, audité et jugé ; un projet présenté.

Le minutage des soutenances est prévu pour 12 binômes au plus. Au-delà : 3 minutes de démo et 1 minute de question, ou deux jurys en parallèle.

## Après le jour 2 (environ 4h30)

- Finition du projet avec les retours de soutenance (2h30, en binôme).
- Rapport d'audit individuel (2h).
- Remise des deux **une semaine après le jour 2**.

## Évaluation

| Épreuve | Poids | Modalité |
|---|---|---|
| Projet fil rouge, en binôme | 50 % | page d'accueil, styleguide, journal IA, soutenance |
| Rapport d'audit individuel | 30 % | 1 à 2 pages : le composant produit par l'IA en atelier 4, ou un site réel |
| Quiz notés 1 et 2 | 15 % | 2 x 7,5 %, au début des séances 3 et 4 |
| Participation | 5 % | ateliers, revues croisées |

### Grille du projet (sur 100)

| Critère | Points |
|---|---|
| Sémantique HTML | 20 |
| Mise en page et responsive | 25 |
| Accessibilité | 20 |
| Éco-conception et performance | 15 |
| Design tokens et styleguide | 10 |
| Soutenance | 10 |

Le socle, détaillé dans l'énoncé, vaut environ 60 points : un binôme débutant qui suit les séances peut l'atteindre. Une contrainte tentée et imparfaite est notée dans son critère. Seule une contrainte contournée (JavaScript, framework, gabarit tout fait) retire des points.

L'usage de l'IA n'est ni un bonus ni un malus. Ce qui est évalué, c'est la capacité à expliquer chaque ligne rendue. Un passage généré, signalé, compris et corrigé vaut autant qu'un passage écrit à la main. Un passage que personne ne sait expliquer ne rapporte rien.

### Ce que chaque épreuve vérifie

| Compétence | Où elle est évaluée |
|---|---|
| Comprendre le fonctionnement du web | quiz |
| Lire et écrire du HTML et du CSS | projet |
| Concevoir accessible et sobre | projet, rapport |
| Garder la main sur ce que produit une IA | journal IA, rapport, question de code en soutenance |
| Travailler avec des développeurs | styleguide, soutenance |

## Répartition du temps

Sur 14 heures : environ 6h30 d'ateliers et de revues, 4h30 d'apports et de démonstrations (presque toujours en direct), 1h45 d'évaluation, 1h15 de pauses, d'accueil et de marge.

# Plan de cours 2026-2027 - développement web, M1 UX Design

14 heures de cours, en deux journées de 7 heures. Le cours s'adresse à des designers UX qui n'ont jamais codé, ou très peu. Je suis Ludovic Legendart, je donne le cours et je vous note. Dans tous les documents, "je", c'est moi. Fabio Rocco intervient aussi, sa présence est à confirmer.

| Quand | Matin, 9h10 - 12h40 | Après-midi, 13h40 - 17h10 |
|---|---|---|
| **Jour 1** - date donnée sur Moodle, avant le jour 2 | Séance 1 - Lire une page web | Séance 2 - Écrire sa page en HTML |
| **Jour 2** - vendredi 14 mai 2027 | Séance 3 - Mettre en page pour tout le monde | Séance 4 - Travailler avec l'IA et finir sa page |

**Rendu du projet et du rapport : vendredi 21 mai 2027 à 23 h 59, sur Moodle.** Le cours, les quiz, les rendus et les notes passent par l'espace Moodle du module.

## Ce que vous saurez faire à la fin

1. Expliquer comment une page arrive sur un écran, et savoir si une demande concerne le front, le back ou l'infrastructure.
2. Ouvrir une vraie page dans les DevTools, comprendre ce que vous voyez et modifier son apparence.
3. Construire une page d'accueil en HTML et CSS, qui marche sur téléphone, au clavier et sans peser trop lourd.
4. Vérifier une page en vingt minutes et prouver ce que vous avancez.
5. Demander un composant à une IA, relire ce qu'elle rend et décider ce que vous gardez.
6. Décrire un composant assez précisément pour qu'un développeur puisse le construire sans vous rappeler dix fois.

Le tableau "Comment vous êtes évalué", plus bas, dit où chacune est notée.

## En pratique

| | |
|---|---|
| **Niveau demandé** | Aucun en code. Savoir utiliser Figma aide, parce que beaucoup d'exemples en partent. |
| **Matériel** | Un ordinateur portable et son chargeur. Essayez tous d'installer les outils : un ordinateur prêt par binôme suffira. |
| **Logiciels** | Chrome, VS Code et l'extension Live Server, tous gratuits. Il existe une solution [sans rien installer](guide-installation.md). |
| **Travail personnel** | Environ 1 h avant le jour 1, 2 h 30 entre les deux jours, 4 h 30 après le jour 2. |
| **Si vous avez besoin d'un aménagement** | Adressez-vous au contact handicap de l'école, qui nous dira quoi prévoir. Vous n'avez rien à nous expliquer sur votre santé. |

## Le projet

À deux, vous partez d'un problème que vous vivez vraiment, vous imaginez le service qui le règle et vous construisez sa page d'accueil. Tout est dans [l'énoncé du projet](../exercices/landing-page/README.md).

L'IA a une place dès le premier jour. Elle en prend plus à mesure que vous savez vérifier son travail :

| Quand | Ce que vous demandez à l'IA | Ce que vous faites |
|---|---|---|
| jour 1, matin | expliquer une notion, vous poser des questions | vous redites avec vos mots et vous vérifiez dans le support |
| jour 1 après-midi et jour 2 matin | relire le code que vous avez écrit | vous vérifiez chaque remarque, vous acceptez ou vous refusez |
| jour 2, après-midi | construire un composant à partir de votre description | vous relisez, vous testez, vous corrigez |

La méthode est toujours la même, en six étapes : **décrire, prédire, générer, lire, tester, décider**.

## Avant le jour 1 (environ 1 h)

- Installer Chrome, VS Code et Live Server avec le [guide d'installation](guide-installation.md).
- Pendant une semaine, noter dans son téléphone trois petits problèmes du quotidien.

## Jour 1

### Séance 1 - Lire une page web (3h30)

| Durée | Étape | Support |
|---|---|---|
| 0h10 | Accueil et petit sondage | |
| 0h25 | Que se passe-t-il quand on ouvre une page ? | 1 |
| 0h15 | Front, back, infrastructure : qui s'occupe de quoi ? | 2 |
| 0h20 | HTML, CSS, JavaScript : qui fait quoi ? | 3 |
| 0h25 | Les DevTools en direct | 4.2 |
| 0h15 | Pause et choix des binômes | |
| 0h45 | Atelier 1 : regarder un site de près | 4.2, 5.2 |
| 0h10 | Quiz pour faire le point, non noté | |
| 0h30 | Le projet : choisir un problème, écrire sa phrase, dessiner la page | 8.1 |
| 0h15 | Vérifier les ordinateurs | 4.1 |

**À midi** : vous avez inspecté un vrai site. Votre binôme a un sujet, un croquis de sa page et un ordinateur qui marche.

### Séance 2 - Écrire sa page en HTML (3h30)

| Durée | Étape | Support |
|---|---|---|
| 0h05 | Les questions du matin | |
| 0h30 | Code en direct : une carte de concert | 5.1, 5.2, 5.7 |
| 0h45 | Atelier 2A : le HTML de votre page, sans aucun style | 5, 8.4 |
| 0h20 | Code en direct : les boîtes et les variables | 6.1, 6.7 |
| 0h15 | Pause | |
| 0h35 | Atelier 2B : vos couleurs, vos polices, votre mode sombre | 6.7 |
| 0h25 | Demander à l'IA de relire votre page | 9.3 |
| 0h15 | Un autre binôme lit votre page | |
| 0h20 | Travail à faire et temps de rattrapage | 8.4 |

**En fin de journée** : votre page est écrite en entier en HTML, elle se comprend de haut en bas, et vos couleurs sont rangées dans des variables. Chacun repart avec une copie du dossier.

## Entre les deux jours (environ 2h30)

**À deux, environ 1h30**

- Remplacer les phrases provisoires par vos vrais textes (45 min).
- Préparer deux ou trois images en WebP, moins de 150 Ko chacune (20 min).
- Finir la page `styleguide.html` : couleurs, polices, bouton (25 min).

**Chacun de son côté, environ 1h**

- Lire les sections 6.1 à 6.4 du support (30 min).
- Relire la fiche du quiz 1 dans les [questions de révision](quiz-revision.md), et parcourir celle du quiz 2 (15 min).
- Dessiner une carte dans Figma, la comparer à celle de votre page et noter deux différences (15 min).

Si vous avez cinq minutes de plus, lisez [la fiche du passage](../exercices/landing-page/fiche-passage.md) : vous choisirez votre élément plus vite.

## Jour 2

### Séance 3 - Mettre en page pour tout le monde (3h30)

| Durée | Étape | Support |
|---|---|---|
| 0h10 | Quiz noté 1 | |
| 0h32 | Code en direct : flexbox, grid et responsive | 6.3, 6.4, 5.3 |
| 0h43 | Atelier 3A : mettre votre page en forme | 6.3, 6.4 |
| 0h15 | Pause | |
| 0h45 | Un web pour tout le monde, et léger | 5.8, 6.9, 7 |
| 0h35 | Atelier 3B : FAQ, clavier, contrastes, petit écran | 5.8, 7.1 |
| 0h25 | Vérifier la page d'un autre binôme | 7.3 |
| 0h05 | Classer vos trois corrections et choisir ce que vous présenterez | 8.5 |

**À midi** : votre page est mise en forme, rien ne dépasse sur téléphone, et vous savez quelles trois choses corriger.

### Séance 4 - Travailler avec l'IA et finir sa page (3h30)

| Durée | Étape | Support |
|---|---|---|
| 0h10 | Quiz noté 2 | |
| 0h15 | Appliquer les corrections du matin | |
| 0h20 | Demander un composant à l'IA : démonstration en direct | 9 |
| 0h45 | Atelier 4 : un composant demandé à l'IA, en six étapes | 9.3, 10.2 |
| 0h15 | Pause | |
| 1h15 | Finir votre page, pendant que je passe à chaque table | 8.5 |
| 0h10 | Aller voir les pages des autres | |
| 0h15 | Bilan et consignes du rendu | 8.2, 10 |
| 0h05 | Marge | |

**En fin de journée** : chacun m'a présenté un élément de sa page, et chaque binôme sait quoi corriger avant de rendre.

Le passage à la table dure 5 minutes par binôme. Il remplace la soutenance : personne ne présente devant la classe, et aucune heure de cours ne sert à s'y préparer. Ce qu'on vous demande est écrit dans [la fiche du passage](../exercices/landing-page/fiche-passage.md).

## Après le jour 2 (environ 4h30)

- Finir le projet avec les conseils reçus à votre table (2h30, à deux).
- Écrire votre rapport d'audit (2h, chacun le sien).

## Comment vous êtes évalué

| Épreuve | Poids | Seul ou à deux | Quand |
|---|---|---|---|
| Projet, sur 100 : 85 points pour la page rendue, 15 points pour le passage à la table | 50 % | la page à deux, le passage chacun sa note | passage en séance 4, rendu le 21 mai 2027 |
| Rapport d'audit, 1 à 2 pages | 30 % | chacun le sien | rendu le 21 mai 2027 |
| Quiz notés 1 et 2 : dix questions à choix, sans point retiré en cas d'erreur | 15 % (7,5 % chacun) | seul | début des séances 3 et 4 |
| Participation | 5 % | à deux | deux feuilles à me rendre en fin d'atelier, voir plus bas |

**La participation.** Vous me rendez [la feuille d'observation](../exercices/feuilles/feuille-observation.md) de l'atelier 1 et [la feuille des trois corrections](../exercices/feuilles/feuille-trois-corrections.md) de la séance 3. Je vous donne les deux feuilles en cours. Une feuille remplie et rendue compte pour la moitié des points, sans jugement sur le contenu. Si vous êtes absent ce jour-là, la feuille de votre binôme compte pour vous deux si l'école a excusé votre absence.

### Le projet, sur 100 points

| Critère | Pas encore | Le minimum | Très bien |
|---|---|---|---|
| HTML | 4 | 9 | 15 |
| Mise en page | 6 | 12 | 20 |
| Accessibilité | 6 | 12 | 20 |
| Éco-conception | 3 | 6 | 10 |
| Couleurs, polices et styleguide | 3 | 6 | 10 |
| Description du composant et journal IA | 3 | 6 | 10 |
| **Total de la page rendue** | | **51** | **85** |
| Passage à la table, note individuelle | de 0 à 8 | 9 | 15 |
| **Total du projet** | | **60** | **100** |

Si vous réussissez le minimum partout, vous avez 60 sur 100. C'est garanti, et c'est à la portée d'un binôme qui n'a jamais codé et qui suit les séances. Le détail de chaque case est dans [l'énoncé](../exercices/landing-page/README.md#la-grille).

### Où chaque compétence est notée

| Ce que vous savez faire | Où c'est noté |
|---|---|
| 1. Expliquer comment une page arrive sur un écran | quiz |
| 2. Lire et modifier une page dans les DevTools | quiz, rapport |
| 3. Construire une page accessible et légère | projet |
| 4. Vérifier une page et le prouver | rapport |
| 5. Demander un composant à une IA et le juger | projet (journal IA), passage |
| 6. Décrire un composant pour un développeur | projet (description), passage |

## Règles du jeu

Le règlement de l'école passe avant ce document. Pour tout le reste, c'est à moi qu'il faut écrire.

| Situation | Ce qui se passe |
|---|---|
| Vous êtes en retard ou absent à une séance | Prévenez-moi et prévenez votre binôme. Votre binôme avance avec sa copie du dossier et vous envoie ce qu'il a fait. |
| Nous sommes un nombre impair, ou vous vous retrouvez sans binôme | Vous faites la page seul, sans la partie témoignages. En atelier, vous travaillez à côté d'un autre binôme. |
| Vous manquez un quiz noté | Si votre absence est excusée, vous passez un quiz de remplacement avec moi, en visio, avant la date du rendu. Sinon, le quiz compte 0. |
| Vous manquez le passage à la table | Votre binôme passe seul et sa note ne dépend pas de vous. Vous passez en visio avant la date du rendu, avec le même temps et la même grille. |
| Les deux sont absents au passage | Même règle, en visio. |
| Votre binôme abandonne ou est absent longtemps | Vous rendez seul une page sans la partie témoignages : cinq parties au lieu de six. Le reste de la grille ne change pas. Écrivez dans le journal ce qui a changé. |
| Vous rendez en retard | Prévenez-moi avant la date et on cherche une solution. Sans accord de ma part, j'enlève 5 points sur 100 par jour commencé. Moodle ferme le dépôt trois jours après la date. |
| Vous devez passer le rattrapage | Vous avez un sujet à faire seul, avec sa grille. Je vous l'envoie avec la date. |
| Vous n'êtes pas d'accord avec une note | Écrivez-moi dans les sept jours qui suivent la note. Je vous montre la grille remplie et ce que j'ai noté pour chaque point, et je vous réponds sous sept jours. |
| Vous n'êtes pas d'accord entre vous | Dites-le tôt. Le fichier `qui-a-fait-quoi.md`, rendu avec le projet, sert aussi à ça. |

**Me contacter en privé** : par l'adresse donnée dans le mail d'accueil et au tableau le jour 1. Une question personnelle n'a pas sa place dans l'onglet "Issues" de GitHub, qui est public.

**Vos données** : les dossiers rendus, les notes et les feuilles servent seulement à vous évaluer. Je les remets à l'école, qui doit les garder, et je supprime mes copies un mois après l'envoi des notes. Les quiz se font sur Moodle, ou sur papier si le réseau tombe.

## Répartition du temps

Sur 14 heures : environ 7 h 10 d'ateliers et de travail sur votre page, 4 h 20 d'explications et de démonstrations en direct, 35 minutes de quiz et de choix pour le passage, le reste en accueil, bilans, pauses et marge.

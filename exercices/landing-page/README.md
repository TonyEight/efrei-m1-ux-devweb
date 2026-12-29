# Le projet - d'un problème vécu à un service

Vous construisez à deux la page d'accueil d'un service que vous inventez, pendant les deux jours de cours et la semaine qui suit. Le projet compte pour 50 % de la note finale.

## À rendre

| Quoi | Avec qui | Sous quelle forme |
|---|---|---|
| **Le projet** | à deux | un dossier compressé, `nom1-nom2-nomduservice.zip` |
| **Le rapport d'audit** | chacun le sien | un PDF de 1 à 2 pages, `nom-rapport.pdf` |

Tout se dépose sur Moodle, dans deux devoirs séparés. Pour le projet, une seule personne dépose le dossier et il compte pour les deux : l'autre ouvre Moodle et vérifie qu'il le voit. Pour le rapport, chacun dépose le sien. Pour compresser : clic droit sur le dossier, puis "Compresser" (Mac) ou "Compresser vers", "Fichier ZIP" (Windows). Ouvrez le fichier obtenu sur l'autre ordinateur avant de l'envoyer.

**Date : vendredi 21 mai 2027 à 23 h 59**, une semaine après le jour 2, dans l'espace Moodle du module. Un fichier envoyé par mail ou sur Discord n'est pas un rendu.

**La note finale** : projet 50 %, rapport 30 %, deux quiz 15 %, participation 5 %. Le projet est noté sur 100 : 85 points pour la page rendue, communs aux deux, et 15 points pour [votre passage à la table](fiche-passage.md), chacun le sien.

## Trouver votre sujet

Partez d'un problème que vous avez vécu : la caution jamais rendue, le concert complet en deux minutes, le coloc qui ne paie pas sa part, le retour de soirée à 2 h du matin. Imaginez le service qui règle ce problème. Vous allez écrire sa page d'accueil.

Vous êtes prêts quand vous arrivez à finir cette phrase :

> Pour [qui, précisément], qui en a marre de [le problème], [nom du service] permet de [ce que ça change], sans [ce que les autres imposent].

Le sujet est libre et il n'est pas noté. La section 8.1 du support donne des idées. Si vous hésitez entre deux, prenez celle dont vous pourriez écrire les textes tout de suite.

## Ce que vous rendez

Le dossier du projet contient :

1. **`index.html`, `styles.css` et vos images** : la page d'accueil, avec six parties.
   - un en-tête (header) avec le nom du service et le menu
   - une ouverture (hero) : ce que le service change, un sous-titre, un bouton
   - trois points forts au moins, présentés en cartes
   - des témoignages ou des chiffres (voir la remarque plus bas)
   - une FAQ d'au moins trois questions, qui s'ouvrent et se ferment
   - un pied de page (footer) : liens et mentions
2. **`styleguide.html`** : vos choix de design sur une page.
   - vos couleurs : une pastille par variable, avec son nom
   - vos polices et vos niveaux de titres
   - votre bouton, au repos et au survol
3. **`journal-ia.md`** : la description du composant que vous avez demandé à l'IA, puis ce que vous attendiez, ce que vous avez reçu et ce que vous avez décidé. Il faut au moins trois demandes notées : par exemple deux relectures de votre code et le composant. Commencez dès le jour 1 après-midi.
4. **`qui-a-fait-quoi.md`** : cinq lignes, écrites à deux. Ce fichier m'aide si l'un de vous a été absent ou si vous n'êtes pas d'accord.

Un fichier `.md` est un simple fichier texte. Ouvrez-le dans VS Code et écrivez à la suite des deux-points.

Des modèles pour ces fichiers sont dans le [dossier de départ](https://tonyeight.github.io/efrei-m1-ux-devweb/depart.zip).

**Pour les témoignages**, demandez une vraie phrase à quelqu'un qui a vécu le problème, avec son accord et sans son nom. Si vous n'en avez pas, écrivez une phrase et ajoutez la mention "exemple" bien visible à côté. Pareil pour les chiffres : on n'invente pas "12 000 utilisateurs" sans le dire.

## Les règles techniques

| # | Règle | Pourquoi |
|---|---|---|
| 1 | Les bonnes balises HTML : header, nav, main, section, footer, un seul h1, des titres dans l'ordre | Un lecteur d'écran, un moteur de recherche et un développeur s'y retrouvent |
| 2 | La mise en page avec flexbox et grid | C'est l'équivalent de l'auto layout et des grilles de Figma |
| 3 | Le téléphone d'abord : dessinez à 375 px, vérifiez à 320 px, puis à 1440 px | Beaucoup de gens verront votre page sur un petit écran |
| 4 | Les couleurs, les polices et les espacements dans des variables, sous `:root` | Changer une couleur prend une ligne |
| 5 | La FAQ avec `details` et `summary` | Elle s'ouvre au clic et au clavier, sans script |
| 6 | Un mode sombre avec `prefers-color-scheme` | Il montre tout de suite les couleurs que vous avez oublié de ranger |
| 7 | Une page utilisable par tout le monde : contrastes suffisants, focus visible, un `alt` sur chaque image | Une personne sur six vit avec un handicap, et tout le monde a un jour le soleil sur son écran |
| 8 | Une page légère : deux images au moins, en WebP, AVIF ou SVG, et moins de 1 Mo en tout | Elle s'ouvre vite, même avec un mauvais réseau |
| 9 | Pas de JavaScript | HTML et CSS suffisent pour tout ce qui est demandé |
| 10 | Tout ce qu'une IA a produit est signalé par un commentaire et noté dans le journal | Vous devez pouvoir expliquer ce que vous rendez |

**Vous pouvez utiliser** deux polices au plus (recette 11 du kit), des images libres de droits, des icônes SVG et toutes les [recettes CSS du kit](kit-patterns.md). Vous devez savoir expliquer les lignes que vous reprenez.

**Vous ne pouvez pas utiliser** de framework CSS (Bootstrap, Tailwind), de modèle de page tout fait, de `float` pour placer vos blocs (une vieille technique, voir 6.5 dans le support), ni une page entière générée par une IA.

**Un conseil pour nommer vos classes** : la méthode BEM (`carte`, `carte__titre`), celle des fichiers de départ. Elle n'est pas notée, mais elle vous évite de vous perdre.

## Ce que vous pouvez demander à l'IA

| Quand | Vous pouvez lui demander | Vous faites vous-mêmes |
|---|---|---|
| Jour 1, matin | d'expliquer un mot, une erreur, une notion | tout le reste |
| Jour 1 après-midi et jour 2 matin | de relire votre HTML ou votre CSS, de vous mettre sur la piste d'une erreur | l'écriture du code |
| Jour 2 après-midi, puis à la maison | de construire un composant à partir de votre description, un seul à la fois | la relecture, les corrections, la décision. L'ouverture, les cartes de vos points forts et les variables restent écrites par vous |

Pour savoir si vous avez le droit, posez-vous une question : est-ce que je saurais vérifier ce qu'elle va me rendre ? Si oui, allez-y. La méthode est au chapitre 9 du support.

Pour le composant de l'atelier 4, prenez par exemple un témoignage, un bandeau ou une carte de tarif.

Je ne note pas la quantité d'IA que vous utilisez. Je note comment vous décrivez ce que vous voulez et comment vous vérifiez la réponse. Si vous préférez vous en passer, vous ferez ce travail sur une réponse d'exemple que je vous donnerai. En revanche, une page entièrement générée est notée "pas encore" en HTML et en mise en page, soit 10 points sur 35 pour ces deux critères.

## Le minimum à réussir

Voilà ce qu'un binôme qui n'a jamais codé peut faire en suivant les séances. Si tout est là, et si votre passage atteint lui aussi le minimum, vous avez **60 sur 100, c'est garanti**.

- [ ] Les six parties sont là, avec les bonnes balises et un seul h1. La page se comprend sans CSS.
- [ ] Le menu est en flexbox, les cartes sont en grid, une règle `@media` adapte la page aux grands écrans.
- [ ] Rien ne dépasse sur le côté à 375 px, ni à 320 px.
- [ ] La FAQ s'ouvre et se ferme, à la souris et au clavier.
- [ ] Avec la touche Tab, on voit toujours où on est.
- [ ] Chaque image a un `alt`. Le texte courant a un contraste d'au moins 4,5 pour 1.
- [ ] Il y a au moins deux images, en WebP, AVIF ou SVG. La page pèse moins de 1 Mo.
- [ ] Les couleurs et les polices sont dans des variables. Le mode sombre fonctionne.
- [ ] Le styleguide montre les couleurs, les polices et le bouton au repos et au survol.
- [ ] Le journal contient la description du composant demandé et trois demandes notées.

On fait le point avec vous à la fin du jour 1 et le matin du jour 2. Si vous êtes en retard, dites-le : on a prévu du temps pour ça.

## Pour aller plus loin

Chaque idée compte dans un critère de la grille, au niveau "très bien". Prenez-en une ou deux et faites-les bien.

| Idée | Critère |
|---|---|
| Le témoignage en `figure` et `blockquote`, une date écrite avec la balise `time` | HTML |
| Une page agréable à toutes les largeurs, un menu qui reste en haut sans cacher les titres | Mise en page |
| Des liens et des boutons de 44 px de haut, une page utilisable à 200 % de zoom | Accessibilité |
| Une petite animation, coupée pour les personnes qui ont demandé moins de mouvement | Accessibilité |
| `loading="lazy"` sur les images du bas, des images à la bonne taille | Éco-conception |
| Le bouton dans ses quatre états (repos, survol, focus, désactivé), la carte et les espacements dans le styleguide | Styleguide |
| Une description que quelqu'un d'autre a su construire sans rien vous demander | Description et journal IA |
| Votre page montrée à une personne qui n'est pas de la promo : où a-t-elle hésité ? Qu'avez-vous changé ? À faire la dernière semaine | Mise en page, ou accessibilité |

## Comment ça se passe

**Avant le jour 1.** Installez vos outils et notez trois problèmes du quotidien dans votre téléphone.

**Jour 1, matin.** Vous choisissez votre binôme pendant la pause, puis votre problème. Vous écrivez votre phrase et vous dessinez la page sur papier.

**Jour 1, après-midi.** Vous écrivez toute la page en HTML, sans aucun style, puis vous choisissez vos couleurs et vos polices. L'IA relit votre HTML et vous vérifiez ses remarques. Un autre binôme lit votre page et vous dit ce qu'il a compris.

**Entre les deux jours.** À deux, environ 1 h 30 : vos vrais textes, deux ou trois images, la page styleguide. Chacun, environ 1 h : les sections 6.1 à 6.4, la fiche du quiz 1 et la comparaison d'une carte Figma avec votre carte codée.

**Jour 2, matin.** Vous mettez la page en forme, vous réglez le petit écran, la FAQ et le clavier. Un autre binôme vérifie votre page : vous repartez avec trois corrections à faire. Chacun choisit l'élément qu'il présentera.

**Jour 2, après-midi.** Vous corrigez, puis vous demandez un composant à l'IA et vous le testez. Ensuite vous finissez votre page. Pendant ce temps, je passe 5 minutes à votre table.

**La semaine suivante.** Vous finissez le projet à deux (environ 2 h 30) et vous écrivez chacun votre rapport (environ 2 h).

**À la fin de chaque séance, copiez le dossier sur les deux ordinateurs**, avec une clé USB ou un dossier partagé en ligne. Ajoutez la date au nom de la copie : `mon-projet-14-mai`. La plus récente est la bonne. Si l'un de vous est absent la fois d'après, l'autre peut continuer.

## Si l'un de vous est absent

| Situation | Ce qui se passe |
|---|---|
| Absent pendant un atelier | La personne présente avance sur le minimum à réussir, seule ou à côté d'un autre binôme. Chacun garde son projet. |
| Absent le jour du passage | La personne présente passe seule et sa note ne dépend pas de l'autre. L'absent passe en visio avant le 21 mai, avec le même temps et la même grille. |
| Absent longtemps, ou abandon | La personne qui reste rend seule une page sans la partie témoignages : cinq parties au lieu de six. Le reste de la grille ne change pas, et on peut toujours atteindre "très bien" partout. Le journal explique ce qui a changé. |

Les autres cas (retard, quiz manqué, désaccord sur une note) sont dans les [règles du jeu](../../docs/plan-de-cours-2026-2027.md#règles-du-jeu).

## La grille

Trois valeurs par critère, sans note entre les deux. Pour chaque critère, j'écris ce qui m'a fait choisir : une mesure, une ligne de code ou une capture.

| Critère | Pas encore | Le minimum | Très bien |
|---|---|---|---|
| **HTML** | **4** - plusieurs parties sans balise adaptée, pas de h1 ou plusieurs, titres dans le désordre | **9** - les six parties avec les bonnes balises, un h1, des titres dans l'ordre | **15** - des balises justes partout, `figure` et `blockquote` pour le témoignage, une page agréable à lire sans CSS |
| **Mise en page** | **6** - la page déborde sur téléphone, ou n'utilise ni flexbox ni grid | **12** - menu en flexbox, cartes en grid, rien ne dépasse à 320 px, une règle `@media` qui sert | **20** - la page est agréable à toutes les largeurs, les titres ne passent pas sous le menu |
| **Accessibilité** | **6** - focus invisible, `alt` oubliés, texte trop pâle | **12** - focus visible, `alt` présents, contrastes du texte courant corrects, clavier dans l'ordre | **20** - cibles de 44 px, zoom à 200 %, contrastes corrects dans les deux modes, `alt` bien choisis |
| **Éco-conception** | **3** - images de plusieurs Mo, page de plus de 1 Mo | **6** - deux images au moins, en WebP, AVIF ou SVG, page sous 1 Mo, deux polices au plus | **10** - images à la bonne taille, `loading="lazy"` en bas de page, un choix de sobriété expliqué dans le journal |
| **Couleurs, polices et styleguide** | **3** - couleurs écrites en dur, mode sombre cassé, styleguide vide | **6** - variables dans `:root`, mode sombre qui marche, couleurs, polices et bouton (repos et survol) dans le styleguide | **10** - quatre états du bouton, mode sombre réglé sur vos couleurs, carte et espacements dans le styleguide |
| **Description du composant et journal IA** | **3** - une demande vague, ou aucun test noté | **6** - contenu, contexte, règles et cas particuliers décrits, trois demandes notées dans le journal, avec ce qui était attendu et reçu | **10** - une description améliorée après les tests, des décisions expliquées |
| **Total de la page** | | **51** | **85** |
| **Passage à la table** | moins de 9 | **9** | **15** |
| **Total** | | **60** | **100** |

Un critère pour lequel rien n'est rendu vaut 0.

**Ce qui enlève des points** : 5 points pour chaque technique interdite présente dans la page (JavaScript, framework CSS, modèle tout fait, `float` pour la mise en page). Une règle que vous avez essayé de suivre sans y arriver complètement n'enlève rien : elle est notée dans son critère.

**Après la correction**, chaque binôme reçoit une fiche avec deux points réussis et trois points à améliorer.

## Le rapport d'audit

Chacun écrit le sien, 1 à 2 pages. Vous choisissez votre sujet : le composant que l'IA a produit pendant l'atelier 4, ou un vrai site que vous utilisez. Le plan à suivre est à la fin de la [grille d'audit](../audit/grille-audit.md).

| Ce qui est noté | Points | Ce que je regarde |
|---|---|---|
| Ce que vous avez constaté | 8 | Cinq constats au plus. Pour chacun : l'endroit, et une preuve (capture, ligne de code, mesure). Vous avez testé au clavier et au zoom. Un constat sans preuve compte pour moitié. |
| Ce que vous recommandez | 6 | Trois recommandations classées, avec la raison : est-ce que quelqu'un est bloqué ? Vous dites quoi faire. |
| Ce que vous en retenez | 4 | Ce que vous ferez autrement dans une prochaine maquette. Pour le composant de l'IA : ce que votre demande aurait dû préciser. |
| La présentation | 2 | 1 à 2 pages, un français correct, des captures lisibles. |
| **Total** | **20** | |

Vous pouvez partir du même composant que votre binôme. Les constats, les captures et la rédaction sont les vôtres : deux rapports identiques valent chacun la moitié de leurs points. L'IA peut corriger votre français, mais c'est à vous de trouver les constats. Un rapport qui recopie Lighthouse obtient au mieux la moitié des points.

## Quelques conseils

- Écrivez d'abord tout le HTML, même si c'est moche. Vous éviterez de refaire le style trois fois.
- Regardez votre page à 375 px toutes les dix minutes.
- Regardez les pages que vous aimez dans les DevTools et cherchez comment elles sont faites.
- Partagez-vous le travail par partie de page. Chacun écrit le HTML et le CSS des siennes : vous saurez tous les deux répondre pendant le passage.
- Une seule personne tient les fichiers `index.html` et `styles.css`. L'autre lui envoie son bloc de HTML et ses règles CSS, et on les colle au bon endroit. Vous évitez ainsi d'écraser le travail de l'autre.

## Questions fréquentes

- **"Il faut tout apprendre par coeur ?"** Non. Le support et MDN restent ouverts pendant les ateliers et pendant votre passage. Les quiz, eux, se font sans document et portent sur ce qu'on a fait ensemble.
- **"Pourquoi pas Webflow, Framer ou WordPress ?"** Ce sont de bons outils. Après ce cours, vous saurez juger le code qu'ils produisent.
- **"Pourquoi pas de JavaScript ?"** C'est un autre cours. Ici, vous apprenez à reconnaître quand il en faut, pour pouvoir le demander à un développeur.
- **"On peut utiliser le Dev Mode de Figma ?"** Oui, pour lire les espacements, les couleurs et les tailles. Ne copiez pas tout son CSS : il contient souvent des largeurs fixes qui débordent sur téléphone.
- **"Pourquoi écrire du code alors que l'IA le fait en dix secondes ?"** Parce que vous devrez dire si ce qu'elle a fait est bon. Écrire une carte une fois vous aide à en relire beaucoup d'autres.
- **"Et si on ne veut pas utiliser l'IA ?"** Je vous donne une réponse d'exemple pour l'atelier du jour 2. Votre journal parlera de celle-là.
- **"On peut mettre le projet dans notre portfolio ?"** Oui. Une page propre avec son styleguide y a sa place.
- **"Il faut un Mac ?"** Non. Tout marche sur Mac, Windows et Linux.
- **"Je suis perdu, je fais quoi ?"** Dites-le tout de suite à votre binôme, puis à moi. Le minimum à réussir et le kit de recettes sont là pour ça.

## Les documents utiles

- [Dossier de départ à télécharger](https://tonyeight.github.io/efrei-m1-ux-devweb/depart.zip)
- [Kit de recettes CSS](kit-patterns.md)
- [Fiche du passage à la table](fiche-passage.md)
- [Grille d'audit et plan du rapport](../audit/grille-audit.md)
- [Glossaire](../../docs/glossaire.md) et [questions de révision](../../docs/quiz-revision.md)
- [Support de cours](https://tonyeight.github.io/efrei-m1-ux-devweb/), chapitres 5 à 9, et [l'exemple complet](https://tonyeight.github.io/efrei-m1-ux-devweb/support/exemple/)
- [MDN](https://developer.mozilla.org/fr/), la documentation de référence du web

# Questions de révision

Les deux quiz notés ouvrent la matinée et l'après-midi du jour 2. Chacun compte dix questions à choix, à faire seul et sans document. Une erreur ne retire pas de point. Ils portent sur ce qu'on a fait ensemble. Leurs questions sont différentes de celles de cette page, mais elles portent sur les mêmes notions.

**Pour réviser** : lisez la fiche, répondez aux questions sans regarder, puis dépliez la réponse. Quand vous vous trompez, retournez à la section du [support](https://tonyeight.github.io/efrei-m1-ux-devweb/) indiquée dans la fiche et cherchez l'exemple dans votre propre page. Comptez un quart d'heure par quiz. Pour le quiz 2, parcourez la fiche avant le jour 2 : l'essentiel sera vu le matin même.

- [Quiz noté 1](#quiz-noté-1) : la fiche et dix questions
- [Quiz noté 2](#quiz-noté-2) : la fiche et onze questions
- [Avant votre passage à la table](#pour-vous-entraîner-avant-votre-passage-à-la-table)
- [Les questions du premier matin](#les-questions-du-premier-matin)

## Quiz noté 1

Au début de la séance 3, sur ce qu'on a fait le jour 1.

### La fiche à relire

| Ce qu'il faut savoir | En bref | Support |
|---|---|---|
| Ouvrir une page | Le navigateur demande, le serveur répond, puis le navigateur dessine la page avec les fichiers reçus. | 1.2, 1.3 |
| HTTPS | Le S veut dire sécurisé : personne ne peut lire l'échange en route. | 1.2 |
| Les codes de réponse | 200 : tout va bien. 404 : rien à cette adresse. 500 : le serveur a un problème. | 1.2 |
| Front, back, infrastructure | Ce qu'on voit et ce qu'on touche. Ce qui calcule et ce qui retient. Les machines qui font tourner le tout. | 2.1 à 2.4 |
| HTML, CSS, JavaScript | Le contenu et son sens. L'apparence. Ce qui doit calculer ou changer après le chargement. | 3.1 à 3.4 |
| Les DevTools | Elements pour le HTML et les styles, Network pour les fichiers et leur poids. Vos changements restent chez vous et disparaissent au rechargement. | 4.2 |
| Choisir une balise | La balise dit ce qu'est le contenu. Un seul h1, puis des h2 et des h3 dans l'ordre. | 5.1, 5.2 |
| La balise viewport | Dans le `head`, elle demande au téléphone d'utiliser sa vraie largeur. Sans elle, la page s'affiche en tout petit. | 5.1, 5.3 |
| Lien ou bouton | `<a>` emmène ailleurs, `<button>` agit sur place. | 5.2, 5.5 |
| Le texte alternatif | `alt` dit ce que l'image apporte. Il est vide, exprès, si elle décore. | 5.7 |
| Les boîtes | Le padding est l'espace à l'intérieur, la margin l'espace à l'extérieur. Avec `box-sizing: border-box`, la largeur demandée comprend le padding et la bordure. | 6.1 |
| Viser un élément en CSS | `h1` vise la balise, `.carte` avec un point vise la classe. | 6.6 |
| Les variables | On les déclare dans `:root`, on les appelle avec `var()`. Le mode sombre change leur valeur. | 6.7 |

### Les questions

**1. Dans HTTPS, que signifie le S ?**

- a) Simple
- b) Serveur
- c) Sécurisé : la connexion est chiffrée

<details><summary>Réponse</summary>

**c)** Une personne qui intercepte l'échange ne peut pas le lire. Le site peut quand même être une arnaque : seul le trajet est protégé.

</details>

**2. Qui transforme le HTML et le CSS en une page affichée à l'écran ?**

- a) Le serveur
- b) Le navigateur
- c) VS Code

<details><summary>Réponse</summary>

**b)** Le serveur envoie les fichiers, le navigateur les lit et dessine la page.

</details>

**3. Laquelle de ces balises est sémantique ?**

- a) `<div>`
- b) `<span>`
- c) `<header>`

<details><summary>Réponse</summary>

**c)** `<header>` dit "en-tête". `<div>` et `<span>` regroupent du contenu sans dire ce que c'est.

</details>

**4. Combien de `<h1>` votre page doit-elle contenir ?**

- a) Un seul
- b) Un par section
- c) Autant qu'on veut

<details><summary>Réponse</summary>

**a)** Le h1 dit le sujet de la page. Les titres de section sont des h2.

</details>

**5. À quoi sert `<meta name="viewport" content="width=device-width, initial-scale=1.0">` ?**

- a) À charger les polices
- b) À traduire la page
- c) À utiliser la vraie largeur de l'écran, sur téléphone

<details><summary>Réponse</summary>

**c)** Sans cette ligne, un téléphone affiche la page comme sur un ordinateur, en tout petit.

</details>

**6. Votre page s'affiche sans aucun style. Dans quel onglet voyez-vous la liste des fichiers demandés, avec un 404 devant celui qui manque ?**

- a) Elements
- b) Network
- c) Lighthouse

<details><summary>Réponse</summary>

**b)** Rechargez la page avec Network ouvert : si `styles.css` est en rouge, le chemin ou le nom du fichier est faux. L'onglet Console, qui liste les erreurs de la page, en affiche une aussi, mais pas la liste des fichiers.

</details>

**7. Que fait `box-sizing: border-box` ?**

- a) Il compte le padding et la bordure dans la largeur déclarée
- b) Il supprime les marges
- c) Il centre l'élément

<details><summary>Réponse</summary>

**a)** Une boîte de 300 px mesure alors 300 px à l'écran, comme une frame dans Figma.

</details>

**8. Quel sélecteur cible les éléments qui ont la classe `carte` ?**

- a) `carte`
- b) `#carte`
- c) `.carte`

<details><summary>Réponse</summary>

**c)** Le point désigne une classe. `#` désigne un id, et `carte` tout seul chercherait une balise `<carte>`.

</details>

**9. Que signifie un attribut `alt=""` vide sur une image ?**

- a) L'image est cassée
- b) L'image est décorative, le lecteur d'écran peut la passer
- c) On a oublié de le remplir

<details><summary>Réponse</summary>

**b)** C'est un choix. Si on enlève complètement l'attribut, certains lecteurs d'écran lisent le nom du fichier.

</details>

**10. Où déclare-t-on les variables CSS pour s'en servir dans toute la page ?**

- a) Dans `:root`
- b) Dans une carte
- c) Dans le `<head>` du HTML

<details><summary>Réponse</summary>

**a)** `:root` désigne la balise `<html>`, donc toute la page se trouve à l'intérieur.

</details>

## Quiz noté 2

Au début de la séance 4, sur la séance 3, avec quelques rappels du jour 1.

### La fiche à relire

| Ce qu'il faut savoir | En bref | Support |
|---|---|---|
| Flexbox | `display: flex` se pose sur le parent. `justify-content` répartit dans le sens de la rangée, `align-items` aligne dans l'autre sens. | 6.3 |
| Grid | `repeat(auto-fit, minmax(250px, 1fr))` : autant de colonnes d'au moins 250 px que la place le permet. | 6.4 |
| S'adapter à l'écran | On écrit pour le téléphone, puis `@media (min-width: 768px)` ajoute ce qui change. On dessine à 375 px, on vérifie à 320 px. | 5.3 |
| Une page qui glisse sur le côté | Un élément est plus large que l'écran, souvent à cause d'une largeur fixe. | 5.3, 6.4 |
| La FAQ | `details` et `summary` s'ouvrent à la souris et au clavier, sans script. | 5.8, 6.9 |
| Le focus | Avec Tab, on doit toujours voir où on est. On peut redessiner le contour, pas l'enlever. | 7.1 |
| Les contrastes | 4,5 pour 1 pour le texte courant. Une couleur est toujours accompagnée d'un mot ou d'un signe. | 7.1 |
| Le poids | Les images d'abord : la bonne taille, puis WebP, AVIF ou SVG, puis `loading="lazy"` pour celles du bas. | 5.7, 7.2 |
| RGAA et RGESN | Deux référentiels publics français : le premier pour l'accessibilité, le second pour l'éco-conception. | 7.1, 7.2 |
| Décrire un problème | L'endroit, la preuve, la personne gênée, la correction. On classe : bloqué d'abord, gêné ensuite. | 7.3 |
| Demander à l'IA | Six étapes : décrire, prédire, générer, lire, tester, décider. On lui confie seulement ce qu'on saurait vérifier. | 9.3 |

### Les questions

**1. Dans un header en flexbox, pour placer le logo à gauche et la navigation à droite :**

- a) `align-items: center`
- b) `flex-wrap: wrap`
- c) `justify-content: space-between`

<details><summary>Réponse</summary>

**c)** `space-between` met tout l'espace libre entre les deux. `align-items: center` les aligne sur la hauteur.

</details>

**2. `display: flex` s'écrit :**

- a) Sur chaque enfant à aligner
- b) Sur le parent des éléments à aligner
- c) Sur les deux

<details><summary>Réponse</summary>

**b)** Comme dans Figma, où on pose l'auto layout sur la frame qui contient les éléments.

</details>

**3. `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))` produit :**

- a) Autant de colonnes que possible d'au moins 250 px, qui se partagent l'espace
- b) Exactement 250 colonnes
- c) Une seule colonne de 250 px

<details><summary>Réponse</summary>

**a)** Le nombre de colonnes change avec la largeur, sans règle `@media`.

</details>

**4. Mobile-first signifie :**

- a) On cache une partie du contenu sur mobile
- b) On écrit d'abord la version ordinateur
- c) Le CSS de base vise le téléphone, les règles `min-width` ajoutent ce qui change sur grand écran

<details><summary>Réponse</summary>

**c)** C'est comme dessiner d'abord la frame de 375 px, puis l'agrandir.

</details>

**5. Pour une FAQ qui s'ouvre et se ferme, utilisable au clavier et sans JavaScript :**

- a) Une `<div>` avec `onclick`
- b) `<details>` et `<summary>`
- c) Un `<select>`

<details><summary>Réponse</summary>

**b)** Le navigateur gère tout seul le clic, le clavier et l'annonce au lecteur d'écran. `onclick`, c'est déjà du JavaScript.

</details>

**6. Le contraste minimum pour du texte courant (WCAG niveau AA) :**

- a) 4,5 pour 1
- b) 3 pour 1
- c) 10 pour 1

<details><summary>Réponse</summary>

**a)** 3 pour 1 suffit seulement pour les grands titres et les contours des champs.

</details>

**7. Que se passe-t-il si on écrit `outline: none` sur les liens, sans rien mettre à la place ?**

- a) Rien, la ligne n'a aucun effet
- b) La page est plus propre pour tout le monde
- c) On ne voit plus où on est quand on navigue au clavier

<details><summary>Réponse</summary>

**c)** Le contour montre l'élément actif. Changez son style si vous voulez, mais gardez-en un avec `:focus-visible`.

</details>

**8. Sur une page web courante, qu'est-ce qui pèse souvent le plus lourd ?**

- a) Le texte
- b) Les images
- c) Le CSS

<details><summary>Réponse</summary>

**b)** Commencez par là pour alléger une page : la bonne taille, puis le bon format.

</details>

**9. `@media (prefers-color-scheme: dark)` :**

- a) Force le mode sombre pour tout le monde
- b) Applique des styles quand la personne a choisi le mode sombre sur son appareil
- c) Ajoute un bouton pour changer de mode

<details><summary>Réponse</summary>

**b)** La page suit le réglage du téléphone ou de l'ordinateur.

</details>

**10. Le RGESN est :**

- a) Un référentiel d'éco-conception des services numériques
- b) Un référentiel d'accessibilité
- c) Une norme HTML

<details><summary>Réponse</summary>

**a)** Celui de l'accessibilité s'appelle le RGAA.

</details>

**11. Dans la méthode en six étapes, que fait-on entre la description et l'envoi à l'IA ?**

- a) On lit le code ligne par ligne
- b) On note ce qu'on s'attend à trouver dans la réponse
- c) On décide de ce qu'on garde

<details><summary>Réponse</summary>

**b)** C'est l'étape "prédire". Vous comparez ensuite la réponse à ce que vous aviez noté, et vous repérez plus vite ce qui manque.

</details>

## Pour vous entraîner avant votre passage à la table

Ces questions n'ont pas une seule bonne réponse. Répondez à voix haute, à votre binôme, avec votre page sous les yeux et sur l'élément que vous avez choisi. Le déroulé et la grille sont dans [la fiche du passage](../exercices/landing-page/fiche-passage.md).

**1. Choisissez une règle CSS de votre élément. Que se passe-t-il à l'écran si on l'enlève ?**

<details><summary>Des pistes</summary>

Dites d'abord ce que vous attendez, puis décochez la règle dans les DevTools. Si l'écran ne fait pas ce que vous aviez prévu, cherchez pourquoi : c'est ce qui vous aidera le jour du passage.

</details>

**2. Une IA vous rend une carte cliquable faite avec une `<div>`. Comment montrez-vous le problème sans ouvrir le code ?**

<details><summary>Des pistes</summary>

Appuyez sur Tab : le focus saute la carte, donc on ne peut pas l'ouvrir sans souris. Un clic droit dessus ne propose pas non plus "Ouvrir le lien dans un nouvel onglet". Avec un lien `<a>`, les deux marchent.

</details>

**3. Citez une remarque de l'IA que vous avez refusée. Pourquoi ?**

<details><summary>Des pistes</summary>

Une bonne réponse donne la remarque, ce que vous avez vérifié et où (le support, MDN, un test à l'écran). Vous l'avez notée dans votre journal IA le jour 1.

</details>

**4. Quel est le fichier le plus lourd de votre page ? Pourriez-vous vous en passer ?**

<details><summary>Des pistes</summary>

Network, puis un clic sur la colonne Size. Dites à quoi sert ce fichier pour la personne qui visite, et ce que vous avez essayé pour l'alléger.

</details>

**5. Une personne arrive sur votre page au clavier, avec un lecteur d'écran. Racontez ce qu'elle entend, dans l'ordre.**

<details><summary>Des pistes</summary>

Le titre de la page, le lien "Aller au contenu", le menu, puis le h1. Ensuite, elle peut aller de titre en titre : est-ce que vos h2 suffisent pour comprendre la page ?

</details>

**6. Quel choix avez-vous fait pour une personne précise ? Qu'avez-vous écarté ?**

<details><summary>Des pistes</summary>

Partez de la situation : "elle lit dans le bus, d'une main, donc les boutons font 44 px". Puis dites l'autre solution à laquelle vous aviez pensé.

</details>

## Les questions du premier matin

Ce sont celles du quiz pour faire le point, non noté, de la séance 1. Elles aident aussi à préparer le quiz 1.

**1. Internet et le web, c'est la même chose ?**

- a) Oui, ce sont deux noms pour la même chose
- b) Non : le web est un service qui circule sur internet, comme le mail
- c) Non : internet est une partie du web

<details><summary>Réponse</summary>

**b)** Internet est le réseau qui relie les machines. Le web, le mail et les appels vidéo passent dessus.

</details>

**2. À quoi sert le DNS ?**

- a) À chiffrer la connexion
- b) À traduire un nom de domaine en adresse IP
- c) À stocker les pages web

<details><summary>Réponse</summary>

**b)** Vous tapez un nom, le DNS trouve l'adresse de la machine à contacter.

</details>

**3. Un code de réponse HTTP 404 signifie :**

- a) Tout s'est bien passé
- b) La ressource demandée n'existe pas
- c) Le serveur est en panne

<details><summary>Réponse</summary>

**b)** Le serveur a répondu, mais il n'a rien à cette adresse. Une panne du serveur donne plutôt un code qui commence par 5.

</details>

**4. Dans le modèle client / serveur, le navigateur est :**

- a) Le client
- b) Le serveur
- c) L'hébergeur

<details><summary>Réponse</summary>

**a)** Le navigateur demande la page, le serveur l'envoie.

</details>

**5. Quel langage décrit la structure et le sens du contenu d'une page ?**

- a) HTML
- b) CSS
- c) JavaScript

<details><summary>Réponse</summary>

**a)** Le HTML dit ce que sont les choses : un titre, un lien, une liste.

</details>

**6. Quel langage décrit la présentation : couleurs, polices, mise en page ?**

- a) HTML
- b) CSS
- c) JavaScript

<details><summary>Réponse</summary>

**b)** Le CSS dit à quoi ressemble chaque élément du HTML.

</details>

**7. Dans les DevTools, quel onglet montre le poids des fichiers chargés par la page ?**

- a) Elements
- b) Styles
- c) Network

<details><summary>Réponse</summary>

**c)** Network liste chaque fichier demandé, avec son poids et son temps de chargement.

</details>

**8. Le box model d'un élément est composé de :**

- a) Contenu, padding, bordure, margin
- b) Largeur et hauteur seulement
- c) Police et couleur

<details><summary>Réponse</summary>

**a)** Ce sont les quatre couches qu'on voit dans le schéma des DevTools, du centre vers l'extérieur.

</details>

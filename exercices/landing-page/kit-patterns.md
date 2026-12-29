# Le kit de recettes CSS

Onze recettes pour construire votre page d'accueil : l'en-tête, l'ouverture, les cartes, la FAQ, la police, etc. Elles utilisent les classes et les variables du [dossier de départ](https://tonyeight.github.io/efrei-m1-ux-devweb/depart.zip). Vous pouvez donc les coller dans votre `styles.css` sans rien renommer.

| Recette | Pour faire |
|---|---|
| [1](#recette-1---le-header) | le header : logo à gauche, menu à droite |
| [2](#recette-2---le-hero) | le hero : un grand titre centré |
| [3](#recette-3---la-grille-de-cartes) | la grille de cartes |
| [4](#recette-4---la-carte) | une carte, avec son lien en bas |
| [5](#recette-5---les-témoignages-et-les-chiffres) | les témoignages et les chiffres |
| [6](#recette-6---la-faq) | la FAQ qui s'ouvre et se ferme |
| [7](#recette-7---le-bouton-et-ses-états) | le bouton et ses états |
| [8](#recette-8---le-footer) | le footer |
| [9](#recette-9---les-images) | les images |
| [10](#recette-10---le-bas-du-fichier--grands-écrans-et-mouvement-réduit) | le bas du fichier : grands écrans et mouvement réduit |
| [11](#recette-11---la-police) | la police |

Le mode sombre et le contour du focus sont déjà dans le fichier de départ : gardez-les.

## Comment s'en servir

Vous avez le droit de copier ces recettes. Vous devez savoir expliquer les lignes que vous gardez, parce que je peux vous poser une question dessus pendant [le passage à la table](fiche-passage.md). Pour comprendre une ligne, décochez-la dans les DevTools et regardez ce qui bouge.

1. **Collez une recette à la fois.** Enregistrez, regardez à 375 px puis à 1440 px, et passez à la suivante. Si quelque chose casse, vous saurez d'où ça vient. À la fin, vérifiez aussi à 320 px.
2. **Collez au bon endroit.** Une recette va dans la partie "Composants" de `styles.css`, à la place du TODO qui porte son numéro. La recette 10 va tout en bas, la recette 11 tout en haut.
3. **Changez les valeurs, gardez la structure.** Chaque recette vous dit ce qui peut changer sans risque.

Les numéros comme "6.3" renvoient aux sections du [support](https://tonyeight.github.io/efrei-m1-ux-devweb/).

---

## Recette 1 - Le header

Le nom du service à gauche, le menu à droite. Support : 6.3 et 6.5.

**HTML** (déjà dans le fichier de départ)

```html
<header class="header">
  <a class="header__logo" href="#">Nom du service</a>
  <nav class="header__nav" aria-label="Navigation principale">
    <a href="#features">Fonctionnalités</a>
    <a href="#temoignages">Témoignages</a>
    <a href="#faq">FAQ</a>
  </nav>
</header>
```

**CSS**

```css
.header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  column-gap: var(--espace-m);
  padding: var(--espace-s) var(--espace-m);
  border-bottom: 1px solid var(--couleur-bordure);
  background-color: var(--couleur-fond);
}

.header__logo {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-family: var(--police-titres);
  font-size: var(--taille-moyen);
  font-weight: 700;
  color: var(--couleur-texte);
  text-decoration: none;
}

.header__nav {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--espace-m);
}

.header__nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--couleur-texte-doux);
  text-decoration: none;
}

.header__nav a:hover {
  color: var(--couleur-primaire);
}
```

**Ce qui se passe**

- `display: flex` range le logo et le menu côte à côte, et `justify-content: space-between` les écarte au maximum.
- `flex-wrap: wrap` fait passer le menu sous le logo quand il manque de place. Trois liens tiennent sur un téléphone, vous n'avez pas besoin de menu burger.
- `min-height: 44px` donne à chaque lien une hauteur assez grande pour un doigt. `inline-flex` et `align-items: center` gardent le texte au milieu de cette hauteur.

Sur téléphone, le header défile avec la page, pour laisser la place au contenu. Il devient collant à partir de 768 px, avec la recette 10.

**À changer** : l'espace entre les liens, la taille du logo.

**Attention** : si vous ajoutez un lien, regardez le menu à 320 px. Au-delà de quatre liens, il prend trop de place.

---

## Recette 2 - Le hero

La première section de `main` : un grand titre, une phrase et un bouton, le tout centré. Support : 6.3.

**HTML** (déjà dans le fichier de départ)

```html
<section class="hero">
  <h1 class="hero__titre">Ce que votre service change</h1>
  <p class="hero__soustitre">Ce que la personne y gagne, en une ou deux phrases.</p>
  <a class="btn btn--primaire" href="#">Le texte du bouton</a>
</section>
```

**CSS**

```css
.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--espace-m);
  text-align: center;
  min-height: 60vh;
  padding: var(--espace-xl) var(--espace-m);
  background-color: var(--couleur-surface);
}

.hero__titre {
  max-width: 20ch;
}

.hero__soustitre {
  max-width: 55ch;
  color: var(--couleur-texte-doux);
}
```

**Ce qui se passe**

- `flex-direction: column` empile les éléments. Dans ce sens, `align-items` centre de gauche à droite et `justify-content` centre de haut en bas.
- `min-height: 60vh` donne au hero au moins 60 % de la hauteur de l'écran. Il grandit si le texte est plus long.
- `ch` est la largeur du caractère "0". `max-width: 20ch` coupe donc le titre à peu près tous les 20 caractères.

Le titre devient plus grand à partir de 768 px, avec la recette 10.

**À changer** : `min-height` et les deux `max-width`.

**Attention** : si vous mettez une image dans le hero, n'y ajoutez pas `loading="lazy"`. Elle est visible dès l'ouverture, elle doit se charger tout de suite.

---

## Recette 3 - La grille de cartes

Pour les points forts, et pour toute série de cartes. Support : 6.4.

**HTML** (déjà dans le fichier de départ)

```html
<section class="features" id="features">
  <h2>Titre de la section</h2>
  <div class="features__grille">
    <article class="carte">...</article>
    <article class="carte">...</article>
    <article class="carte">...</article>
  </div>
</section>
```

**CSS**

```css
.features {
  max-width: var(--largeur-contenu);
  margin: 0 auto;
  padding: var(--espace-xl) var(--espace-m);
}

.features h2 {
  margin-bottom: var(--espace-l);
  text-align: center;
}

.features__grille {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--espace-l);
}
```

**Ce qui se passe**

- `minmax(250px, 1fr)` veut dire : une colonne fait au moins 250 px, puis prend une part de la place qui reste.
- `repeat(auto-fit, ...)` met autant de colonnes que possible. Vous obtenez une colonne sur téléphone, deux sur tablette et trois sur ordinateur, sans `@media`.
- `max-width` et `margin: 0 auto` limitent la largeur du bloc et le centrent dans la page.

**À changer** : le `gap`. Vous pouvez aussi remplacer 250 px par une valeur plus petite.

**Attention** : si le minimum dépasse la largeur du téléphone, la page glisse sur le côté. À 320 px, une fois les marges retirées, il reste 288 px.

---

## Recette 4 - La carte

Une image, un titre, un texte et un lien qui reste en bas. Support : 6.3.

**HTML**

```html
<article class="carte">
  <img class="carte__image" src="images/point-fort-1.webp" alt="Ce que montre l'image" width="600" height="338" loading="lazy">
  <h3 class="carte__titre">Point fort</h3>
  <p class="carte__texte">Une phrase d'explication.</p>
  <a class="carte__lien" href="#faq">En savoir plus sur ce point fort</a>
</article>
```

**CSS**

```css
.carte {
  display: flex;
  flex-direction: column;
  gap: var(--espace-s);
  padding: var(--espace-l);
  background-color: var(--couleur-surface);
  border: 1px solid var(--couleur-bordure);
  border-radius: var(--rayon);
}

.carte__image {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: var(--rayon);
}

.carte__texte {
  color: var(--couleur-texte-doux);
}

.carte__lien {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: auto;
  color: var(--couleur-primaire);
  font-weight: 600;
}
```

**Ce qui se passe**

- Dans une grille, les cartes d'une même ligne ont la même hauteur. Une carte au texte court a donc de la place vide.
- `margin-top: auto` donne toute cette place à la marge du haut du lien. Le lien descend, et les liens des trois cartes sont alignés.
- `aspect-ratio` donne la même forme à toutes les images. `object-fit: cover` remplit cette forme sans déformer la photo, en coupant ce qui dépasse.

**À changer** : le `padding`, et `aspect-ratio: 1 / 1` si vos images sont carrées. La classe `carte__titre` n'a pas encore de règle : elle est là si vous voulez changer ce titre.

**Attention** : `margin-top: auto` a besoin du `display: flex` posé sur la carte. Sans lui, cette marge vaut zéro et le lien remonte.

---

## Recette 5 - Les témoignages et les chiffres

Choisissez l'un des deux, ou les deux. Support : 6.3.

Demandez une vraie phrase à quelqu'un qui a vécu le problème, avec son accord et sans écrire son nom. Si vous inventez une phrase ou un chiffre, ajoutez la mention "exemple" bien visible.

**HTML d'un témoignage**, à mettre dans la section `preuve`

```html
<section class="preuve" id="temoignages">
  <h2>Ce qu'ils en disent</h2>
  <figure class="temoignage">
    <blockquote class="temoignage__texte">
      <p>J'ai récupéré ma caution en trois semaines, sans relancer personne.</p>
    </blockquote>
    <figcaption class="temoignage__auteur">Une étudiante en colocation, Villejuif (exemple)</figcaption>
  </figure>
</section>
```

**HTML des chiffres**, dans la même section

```html
<div class="preuve__chiffres">
  <div class="chiffre">
    <p class="chiffre__valeur">3 semaines</p>
    <p class="chiffre__legende">pour récupérer sa caution (exemple)</p>
  </div>
  <div class="chiffre">
    <p class="chiffre__valeur">0 euro</p>
    <p class="chiffre__legende">de frais de dossier (exemple)</p>
  </div>
</div>
```

**CSS**

```css
.preuve {
  max-width: var(--largeur-contenu);
  margin: 0 auto;
  padding: var(--espace-xl) var(--espace-m);
  text-align: center;
}

.temoignage {
  max-width: 55ch;
  margin: var(--espace-l) auto 0;
  padding: var(--espace-l);
  background-color: var(--couleur-surface);
  border-radius: var(--rayon);
}

.temoignage__texte {
  font-family: var(--police-titres);
  font-size: var(--taille-moyen);
}

.temoignage__auteur {
  margin-top: var(--espace-m);
  font-size: var(--taille-petit);
  color: var(--couleur-texte-doux);
}

.preuve__chiffres {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--espace-l);
  margin-top: var(--espace-l);
}

.chiffre__valeur {
  font-family: var(--police-titres);
  font-size: var(--taille-tres-grand);
  line-height: 1.2;
  color: var(--couleur-primaire);
}

.chiffre__legende {
  color: var(--couleur-texte-doux);
}
```

**Ce qui se passe**

- `blockquote` dit "ceci est une citation" et `figcaption` dit de qui elle vient. La balise `figure` les relie.
- Les chiffres sont une rangée flex : `flex-wrap: wrap` les fait passer à la ligne sur téléphone, et `justify-content: center` les garde au milieu.

**À changer** : la couleur et la taille des chiffres.

**Attention** : pour une rangée de logos, reprenez `.preuve__chiffres`. Donnez à chaque logo la même hauteur (`height: 40px; width: auto;`) et écrivez le nom de la marque dans son `alt`.

---

## Recette 6 - La FAQ

Des questions qui s'ouvrent et se ferment, à la souris et au clavier, sans JavaScript. Support : 6.9.

**HTML** (déjà dans le fichier de départ, il vous en faut trois au moins)

```html
<section class="faq" id="faq">
  <h2>Questions fréquentes</h2>
  <details class="faq__item">
    <summary class="faq__question">Première question ?</summary>
    <p class="faq__reponse">La réponse.</p>
  </details>
</section>
```

**CSS**

```css
.faq {
  max-width: 700px;
  margin: 0 auto;
  padding: var(--espace-xl) var(--espace-m);
}

.faq h2 {
  margin-bottom: var(--espace-l);
}

.faq__item {
  border-bottom: 1px solid var(--couleur-bordure);
}

.faq__question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--espace-m);
  min-height: 44px;
  padding: var(--espace-s) 0;
  font-weight: 600;
  cursor: pointer;
  list-style: none;
}

.faq__question::-webkit-details-marker {
  display: none;
}

.faq__question::after {
  content: "+";
  content: "+" / "";
  font-size: var(--taille-grand);
  color: var(--couleur-primaire);
  transition: transform 0.2s ease;
}

.faq__item[open] .faq__question::after {
  transform: rotate(45deg);
}

.faq__reponse {
  padding-bottom: var(--espace-m);
  color: var(--couleur-texte-doux);
}
```

**Ce qui se passe**

- `list-style: none` enlève le petit triangle du navigateur. La règle `::-webkit-details-marker` fait la même chose dans les anciennes versions de Safari.
- `::after` ajoute un "+" après la question, sans toucher au HTML. Quand la question est ouverte, il tourne de 45 degrés et ressemble à une croix.
- `content` est écrit deux fois exprès. La seconde ligne demande au lecteur d'écran de ne pas lire "plus". Un navigateur qui ne la comprend pas garde la première.

**À changer** : le signe, sa couleur, la largeur de la section.

**Attention** : si vous enlevez le triangle, gardez un signe à la place, sinon personne ne devine que la question s'ouvre. Testez au clavier : Tab pour arriver sur la question, Entrée ou Espace pour l'ouvrir.

---

## Recette 7 - Le bouton et ses états

Pour le bouton du hero et pour le styleguide. Support : 6.6. Cette recette remplace les règles `.btn` du fichier de départ.

**HTML**, pour la section "Bouton" du styleguide

```html
<div class="sg-rangee">
  <a class="btn btn--primaire" href="#">Au repos</a>
  <a class="btn btn--primaire sg-survol" href="#">Au survol</a>
  <a class="btn btn--primaire sg-focus" href="#">Focus</a>
  <button class="btn btn--primaire" type="button" disabled>Désactivé</button>
</div>
```

**CSS**, dans `styles.css`

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: var(--espace-s) var(--espace-l);
  border: none;
  border-radius: var(--rayon);
  font: inherit;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.btn--primaire {
  background-color: var(--couleur-primaire);
  color: var(--couleur-fond);
}

.btn--primaire:hover {
  background-color: var(--couleur-primaire-hover);
}

.btn--primaire:focus-visible {
  outline: 3px solid var(--couleur-texte);
  outline-offset: 2px;
}

.btn:disabled {
  background-color: var(--couleur-bordure);
  color: var(--couleur-texte-doux);
  cursor: not-allowed;
}
```

**CSS**, dans la balise `style` de `styleguide.html` (la première classe y est déjà)

```css
.sg-survol {
  background-color: var(--couleur-primaire-hover);
}

.sg-focus {
  outline: 3px solid var(--couleur-texte);
  outline-offset: 2px;
}
```

**Ce qui se passe**

- Sur votre page, le bouton est un lien `<a>`, parce qu'il emmène quelque part. Dans le styleguide, l'état désactivé demande un vrai `<button>` : l'attribut `disabled` ne marche pas sur un lien.
- `border: none` et `font: inherit` effacent le style que le navigateur donne aux `<button>`. Le lien et le bouton ont alors la même allure.
- `:hover` est le survol, `:focus-visible` est l'état au clavier. Les classes `sg-survol` et `sg-focus` copient ces deux états, pour qu'on les voie sans souris ni clavier.

**À changer** : le `padding`, le `border-radius`. Le minimum demandé est le repos et le survol. Les quatre états sont pour aller plus loin.

**Attention** : n'écrivez pas `color: #ffffff` pour le texte du bouton. En mode sombre, la couleur primaire s'éclaircit et le blanc ne se lit plus dessus. `var(--couleur-fond)` devient sombre au bon moment.

---

## Recette 8 - Le footer

Le bas de la page : les mentions et quelques liens. Support : 6.3.

**HTML**

```html
<footer class="footer">
  <p class="footer__mentions">Nom du service - projet étudiant EFREI, 2027</p>
  <nav class="footer__liens" aria-label="Liens de pied de page">
    <a href="#">Mentions légales</a>
    <a href="#">Contact</a>
    <a href="#">Instagram</a>
  </nav>
</footer>
```

**CSS**

```css
.footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--espace-m);
  padding: var(--espace-l) var(--espace-m);
  border-top: 1px solid var(--couleur-bordure);
  font-size: var(--taille-petit);
  color: var(--couleur-texte-doux);
}

.footer__liens {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--espace-m);
}

.footer__liens a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: inherit;
}
```

**Ce qui se passe**

- C'est la même idée que le header : une rangée flex, dont les deux parties passent l'une sous l'autre quand la place manque.
- `color: inherit` donne aux liens la couleur du texte du footer. Ils restent soulignés, donc on voit que ce sont des liens.
- `aria-label` donne un nom à cette navigation. Un lecteur d'écran peut ainsi la distinguer du menu du haut.

**À changer** : les textes, les liens et les espacements.

**Attention** : votre service n'existe pas, donc `href="#"` est accepté ici. Le texte du lien doit quand même se comprendre seul : "Mentions légales" et pas "ici".

---

## Recette 9 - Les images

Pour chaque image de la page. Support : 5.7 et 7.2.

**HTML**

```html
<!-- Une photo qui apporte une information -->
<img src="images/tri-des-vetements.webp"
     alt="Trois étudiants trient des vêtements autour d'une table"
     width="800" height="533"
     loading="lazy">

<!-- Une image décorative : alt vide, exprès -->
<img src="images/motif.svg" alt="" width="200" height="200" loading="lazy">

<!-- Un logo : le nom de la marque dans le alt -->
<img src="images/logo-partenaire.svg" alt="Ville de Villejuif" width="120" height="40">
```

**CSS** (déjà dans le fichier de départ)

```css
img {
  max-width: 100%;
  height: auto;
}
```

**Ce qui se passe**

- `max-width: 100%` empêche l'image d'être plus large que son parent. `height: auto` garde ses proportions.
- `width` et `height`, dans le HTML, sont les dimensions du fichier. Le navigateur réserve la place avant de recevoir l'image, et le texte ne saute pas pendant le chargement.
- `loading="lazy"` attend que la personne s'approche de l'image pour la télécharger. Mettez-le sur les images du bas, pas sur celles qu'on voit à l'ouverture.

**Avant d'exporter depuis Figma** : WebP pour les photos, SVG pour les logos et les icônes. Si Figma ne propose pas WebP, exportez en PNG puis convertissez l'image avec [Squoosh](https://squoosh.app), un site gratuit. Une image affichée à 400 px de large s'exporte à 800 px au plus, pour rester nette sur un écran de téléphone. Visez moins de 150 Ko.

**Attention** : nommez vos fichiers en minuscules, avec des tirets, sans accent ni espace. `Photo Équipe.webp` peut marcher chez vous et pas en ligne.

---

## Recette 10 - Le bas du fichier : grands écrans et mouvement réduit

À coller une seule fois, tout en bas de `styles.css`, à la place des deux règles `@media` du départ. Support : 5.3, 6.5 et 6.8.

**CSS**

```css
@media (min-width: 768px) {
  html {
    scroll-padding-top: 5.5rem;
  }

  .header {
    position: sticky;
    top: 0;
    z-index: 100;
    padding: var(--espace-m) var(--espace-l);
  }

  .header__nav {
    column-gap: var(--espace-l);
  }

  .hero__titre {
    font-size: var(--taille-geant);
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

**Ce qui se passe à partir de 768 px**

- `position: sticky` et `top: 0` gardent le header en haut quand on fait défiler la page.
- Un header collant recouvre le début de la page. Quand on clique sur "FAQ" dans le menu, le titre se retrouverait dessous. `scroll-padding-top: 5.5rem` arrête la page un peu plus tôt.
- `z-index: 100` fait passer le header devant le contenu, et le `background-color` de la recette 1 empêche de voir le texte au travers.

**Ce qui se passe en mouvement réduit**

Certaines personnes ont le vertige ou la nausée quand l'écran bouge. Elles le disent une fois, dans les réglages de leur téléphone ou de leur ordinateur. Cette règle coupe alors toutes les animations. `*::before` et `*::after` y sont aussi, sinon le "+" de la FAQ continuerait de tourner : il devient une croix d'un coup. C'est l'un des rares cas où `!important` est utile, car la règle doit gagner partout.

**À changer** : le `padding` du header. S'il devient plus haut, augmentez `scroll-padding-top` d'autant.

**Attention** : ce qui est écrit au-dessus de `@media` vaut pour le téléphone, et pour les grands écrans tant que rien ne le remplace. Si un changement prévu pour ordinateur ne s'applique pas, vérifiez qu'il est bien entre les accolades de `@media`.

---

## Recette 11 - La police

Pour utiliser une police qui n'est pas déjà sur tous les ordinateurs. Vous rangez son fichier dans votre projet, et le CSS dit où le trouver. Support : 6.7.

**1. Choisissez.** Regardez les polices sur [Google Fonts](https://fonts.google.com/) et vérifiez les accents : é, è, à, ç, œ. Deux polices au plus, une pour les titres et une pour le texte. Vous pouvez aussi garder celle de l'appareil (`system-ui`) pour le texte : elle ne pèse rien.

**2. Téléchargez en WOFF2.** WOFF2 est le format de police le plus léger pour le web. Le bouton de téléchargement de Google Fonts donne un autre format, plus lourd. Passez plutôt par [google-webfonts-helper](https://gwfh.mranftl.com/fonts), un site gratuit qui propose les mêmes polices :

- cherchez votre police dans la liste ;
- gardez "latin", qui contient les accents du français ;
- cochez seulement les graisses dont vous avez besoin, par exemple 700 pour les titres ;
- téléchargez le fichier compressé tout en bas, puis ouvrez-le.

**3. Rangez le fichier** dans un dossier `polices`, à côté de `styles.css`, avec un nom simple :

```text
mon-projet/
  index.html
  styles.css
  polices/
    nunito-700.woff2
```

**4. Déclarez la police** tout en haut de `styles.css`, avant `:root` :

```css
@font-face {
  font-family: "Nunito";
  src: url("polices/nunito-700.woff2") format("woff2");
  font-weight: 700;
  font-display: swap;
}
```

**5. Utilisez-la** dans votre variable, avec une police de secours derrière. Changez la ligne qui existe déjà dans `:root` :

```css
:root {
  --police-titres: "Nunito", system-ui, sans-serif;
}
```

**Ce qui se passe**

- `@font-face` donne un nom à la police et l'adresse de son fichier. Il faut un bloc par fichier, donc un par graisse.
- `font-display: swap` affiche tout de suite le texte avec la police de secours, puis la remplace quand le fichier arrive. Avec un mauvais réseau, on peut lire sans attendre.
- `system-ui, sans-serif` est la police de secours. Le navigateur la prend si le fichier manque.
- Le fichier est chez vous, donc votre page ne demande rien à un autre site.

**À changer** : le nom, le fichier et la graisse. Pour une police à empattements, écrivez `Georgia, serif` comme secours.

**Pour vérifier** : dans les DevTools, onglet Elements, cliquez sur un titre, puis sur Computed. Tout en bas, "Rendered Fonts" donne le nom de la police vraiment utilisée. Vous voyez la police de secours ? Cherchez une ligne rouge dans Network : le nom ou le dossier du fichier est faux. Vérifiez aussi que le nom est écrit de la même façon dans `@font-face` et dans la variable.

**Attention** : si vous demandez du 700 sans avoir chargé la graisse 700, le navigateur épaissit les lettres lui-même et le résultat est moins beau. Gardez le nom de la police et sa licence (souvent "OFL") pour vos mentions.

---

## Si ça ne marche pas

**La page s'affiche sans aucun style.** Le navigateur n'a pas trouvé le fichier CSS. Ouvrez les DevTools, onglet Network, et rechargez la page. Une ligne `styles.css` en rouge veut dire que le chemin est faux dans `<link rel="stylesheet" href="styles.css">`, ou que le fichier porte un autre nom : une majuscule, un accent, ou `styles.css.txt`. Vérifiez aussi que vous avez enregistré.

Si vous avez ouvert la page par un double-clic, le style s'applique quand même. En revanche, la page ne se recharge pas toute seule quand vous enregistrez. Prenez Live Server pour travailler.

**Une règle ne s'applique pas.** Dans l'onglet Elements, cliquez sur l'élément et cherchez votre règle dans le panneau Styles.

- Elle n'y est pas : le nom de la classe est différent dans le HTML et dans le CSS. `.carte-titre` et `.carte__titre` sont deux classes différentes. Regardez aussi s'il manque une accolade juste au-dessus dans le fichier.
- Elle est barrée : une autre règle passe avant. Elle est plus haut dans le panneau.
- Elle a un petit triangle jaune : le nom de la propriété ou sa valeur est mal écrit.

**La page glisse sur le côté à 320 ou 375 px.** Un élément est plus large que l'écran. Dans l'onglet Elements, passez la souris sur les balises, de haut en bas : cherchez celle dont le cadre coloré dépasse à droite. Les causes les plus fréquentes :

- une largeur fixe, comme `width: 600px` ;
- un minimum trop grand dans `minmax` ;
- une image sans `max-width: 100%` ;
- un mot très long ou une adresse web : ajoutez `overflow-wrap: anywhere` à son texte.

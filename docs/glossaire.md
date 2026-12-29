# Glossaire - Clic droit, développement web pour designers UX

Les mots que vous entendrez pendant le cours, expliqués en une ligne, avec leur équivalent dans Figma quand il existe. Le [support](https://tonyeight.github.io/efrei-m1-ux-devweb/) les montre en situation. Pour chercher un mot sur cette page : Ctrl + F, ou Cmd + F sur Mac.

- [Construire une page](#construire-une-page)
- [Internet et les serveurs](#internet-et-les-serveurs)
- [Travailler avec une équipe](#travailler-avec-une-équipe)
- [L'accessibilité et l'éco-conception](#laccessibilité-et-léco-conception)
- [L'IA](#lia)

## Construire une page

| Mot | Ce que c'est | Côté Figma |
|---|---|---|
| Balise | Une étiquette qui entoure un morceau de contenu et dit ce que c'est : `<p>`, `<h1>`, `<header>` | Un calque nommé |
| Attribut | Une précision sur une balise : `class`, `href`, `alt`, `src` | Une propriété du calque |
| Sémantique | Choisir une balise pour ce qu'elle veut dire : `<header>` dit "en-tête", `<div>` ne dit rien | Le nommage des calques |
| DOM | L'arbre des éléments de la page tel que le navigateur le voit, visible dans Elements | Le panneau des calques |
| Box model | Les quatre couches de chaque élément : contenu, padding, bordure, margin | Le padding de l'auto layout et l'espacement entre frames |
| Padding | L'espace intérieur entre le contenu et la bordure | Padding de l'auto layout |
| Margin | L'espace extérieur entre l'élément et ses voisins | La distance entre deux frames |
| Hero | L'ouverture de la page : un grand titre, une phrase, un bouton | La première section de la maquette |
| Header, footer | L'en-tête et le pied de la page | Les frames du haut et du bas |
| Display | La façon dont un élément s'affiche : block (il prend sa ligne), inline (il suit le texte), flex, grid | Le type de frame |
| Flexbox | Ranger des éléments en ligne ou en colonne | Auto layout |
| Grid | Ranger des éléments en lignes et en colonnes à la fois | L'auto layout en mode grille |
| Gap | L'espace entre les enfants d'un flex ou d'un grid | Gap de l'auto layout |
| Responsive | Se dit d'une page qui s'adapte à la largeur de l'écran | Une maquette par taille d'écran |
| Media query | Une condition : "si l'écran fait au moins 768 px, applique ces styles" | Une frame d'une autre taille |
| Breakpoint | La largeur à laquelle une media query s'applique | Les largeurs de vos frames (375, 1440) |
| Mobile-first | Écrire d'abord le CSS du téléphone, puis ajouter ce qui change sur grand écran | Dessiner d'abord la frame de 375 px |
| Viewport | La zone visible de la page dans le navigateur | La frame |
| Variable CSS, token | Une valeur nommée et réutilisée : `--couleur-primaire` | Variables et styles Figma |
| `:root` | L'élément racine de la page, où l'on déclare les variables globales | La collection de variables |
| Sélecteur | Ce qui désigne les éléments qu'une règle CSS va styler : `.carte`, `p`, `.nav a` | Sélectionner tous les calques d'un nom |
| Classe | Un nom que vous donnez à un élément pour lui appliquer du CSS | Un nom de composant ou de calque |
| Pseudo-classe | Un état de l'élément : `:hover`, `:focus-visible`, `:disabled` | Les variants d'un composant |
| Spécificité | La règle qui décide quel style gagne quand deux règles se contredisent | Pas d'équivalent |
| BEM | Une façon de nommer les classes : `.carte`, `.carte__titre`, `.btn--primaire`. C'est un conseil, elle n'est pas notée | Nommer composant / élément / variante |
| Focus | L'élément sur lequel on est quand on navigue au clavier, signalé par un contour | L'état focus d'un composant |
| Alt | Le texte qui remplace une image, lu par les lecteurs d'écran | Une annotation sur la maquette |
| Contraste | Le rapport de luminosité entre un texte et son fond : 4,5:1 minimum | Le plugin de contraste |
| Lighthouse | Un outil de Chrome qui note une page : vitesse, accessibilité, bonnes pratiques, référencement | Pas d'équivalent |
| WebP, AVIF, SVG | Des formats d'image légers : WebP ou AVIF pour les photos, SVG pour les logos et les icônes | Les formats d'export |
| WOFF2 | Le format de police le plus léger pour le web | Pas d'équivalent |
| Lazy loading | Charger une image seulement quand on s'approche d'elle : `loading="lazy"` | Pas d'équivalent |
| details / summary | Les deux balises d'un bloc qui s'ouvre et se ferme, sans JavaScript | Un accordéon avec ses variantes ouverte et fermée |
| prefers-color-scheme | La media query qui détecte le mode clair ou sombre du système | Les modes de variables |
| Kebab-case | `mon-fichier.html` : minuscules, tirets, sans espace ni accent | Le nommage des exports |
| DevTools | Les outils du navigateur pour regarder comment une page est faite : F12, ou Cmd + Option + I sur Mac | Le Dev Mode |
| Live Server | L'extension de VS Code qui affiche votre page et la recharge quand vous enregistrez | Le mode Présentation |

## Internet et les serveurs

| Mot | Ce que c'est |
|---|---|
| Client | Le programme qui demande : votre navigateur, une appli |
| Serveur | L'ordinateur qui répond et envoie les pages ou les données |
| Requête | Une demande envoyée au serveur : "donne-moi cette page". Une page en déclenche souvent plusieurs dizaines |
| HTTP, HTTPS | La façon dont le navigateur et le serveur se parlent. Avec le S, l'échange est chiffré |
| TLS | La technique qui chiffre l'échange dans HTTPS. On dit encore souvent "SSL", son ancien nom |
| DNS | L'annuaire d'internet : il transforme un nom de site en adresse de machine |
| VoIP | La voix qui passe par internet : un appel WhatsApp ou Teams, par exemple |
| Front-end, back-end | Ce qui se passe dans le navigateur, et ce qui se passe sur le serveur |
| Base de données | L'endroit où le service range ce qu'il doit retenir : comptes, commandes, messages |
| API | Une porte prévue pour que deux programmes se parlent. Une appli de voyage demande la météo à l'API d'un autre service |
| Hébergeur | L'entreprise qui prête les machines où votre site est rangé |
| Scaler | Ajouter des machines, ou de plus grosses, quand beaucoup de monde arrive. En français : monter en charge |
| Downtime | Le temps pendant lequel un service ne répond pas. En français : une interruption |
| Open source | Un logiciel dont le code est public, qu'on peut lire et réutiliser selon sa licence |

## Travailler avec une équipe

| Mot | Ce que c'est |
|---|---|
| Composant | Un morceau d'interface qu'on réutilise : un bouton, une carte |
| Design system | Les composants, les règles et les variables que toute une équipe partage |
| UI kit | La partie Figma d'un design system : les composants dessinés, prêts à glisser dans une maquette |
| Styleguide | Une page qui montre les couleurs, les polices et les composants d'un projet |
| Storybook | Un site interne où les développeurs rangent les composants codés, avec tous leurs états |
| Spécification, "spec" | La description d'un composant : son contenu, son contexte, ses règles, ses cas particuliers |
| Environnement | Une copie du service : une pour développer, une pour vérifier, une pour les vrais utilisateurs |
| Recette | L'étape où l'on vérifie le travail avant la mise en ligne. Dans ce cours, une "recette CSS" est autre chose : un exemple à adapter |
| Prévisualisation | Un lien privé vers la version en cours, que le développeur vous envoie pour avoir votre avis |
| Production, "prod" | La version que les vrais utilisateurs voient |

## L'accessibilité et l'éco-conception

| Mot | Ce que c'est |
|---|---|
| RGAA | Le référentiel français d'accessibilité : des critères précis et la façon de les tester |
| WCAG | Les règles internationales d'accessibilité, dont le RGAA est tiré |
| EAA | La directive européenne qui étend l'accessibilité à des services privés, dont le e-commerce, depuis juin 2025 |
| Audit | Regarder une page point par point pour trouver ce qui gêne quelqu'un, puis dire quoi corriger |
| Lecteur d'écran | Un logiciel qui lit la page à voix haute : VoiceOver, NVDA, Narrateur |
| RGESN | Le référentiel français d'éco-conception : 78 critères, dont une partie s'adresse aux designers |
| ARIA | Des attributs qui renseignent les lecteurs d'écran, à utiliser quand aucune balise HTML ne convient |
| Budget de page | Le poids et le nombre de fichiers à ne pas dépasser, fixés avant de commencer |
| Dark pattern | Une interface faite pour piéger : bouton "non" caché, faux compte à rebours, abonnement impossible à arrêter |

## L'IA

| Mot | Ce que c'est |
|---|---|
| Modèle de langage | Ce qui fait marcher les assistants IA : il écrit la suite la plus probable d'un texte ou d'un code |
| Prompt | La demande que vous écrivez à l'IA |
| Contexte | Tout ce que l'IA a sous les yeux au moment de répondre. Si une information y manque, elle peut l'inventer |
| Hallucination | Une réponse fausse donnée avec assurance |
| Vibe coding | Décrire ce qu'on veut et accepter le code sans le lire. Pratique pour un essai, risqué avec de vrais utilisateurs |
| Agent | Une IA qui enchaîne plusieurs actions : lire des fichiers, en modifier, lancer un test |
| Méthode en six étapes | Celle du cours : décrire, prédire, générer, lire, tester, décider |
| Journal IA | Le fichier où vous notez ce que vous avez demandé, attendu, reçu, testé et décidé |

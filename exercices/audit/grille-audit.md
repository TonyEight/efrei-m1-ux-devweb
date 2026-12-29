# La grille d'audit

Faire un audit, c'est regarder une page point par point pour trouver ce qui gêne quelqu'un, puis dire quoi corriger en premier. Vous vous servez de cette grille deux fois :

- **en séance 3**, pour vérifier la page d'un autre binôme (25 minutes) ;
- **après le jour 2**, pour écrire votre [rapport d'audit](#le-rapport-daudit), chacun le sien.

Pour chaque ligne, notez **OK**, **à corriger** ou **sans objet**, puis ce que vous avez vu. "Les liens du footer n'ont aucun contour quand j'arrive dessus avec Tab" aide l'autre binôme. "Le focus est à revoir" ne lui dit pas où chercher.

Les parties 1 à 6 suivent l'ordre de la section 7.3 du support et prennent 20 minutes quand on est seul. Les parties 7 et 8 servent si vous avez accès au code ou si une IA a participé.

*Les numéros entre parenthèses renvoient aux textes officiels : le RGAA 4.1.2 pour l'accessibilité et le RGESN de mai 2024 pour l'éco-conception. Vous n'avez pas à les apprendre. Ils ont été vérifiés en décembre 2026 et ils changeront quand le RGAA 5, encore en version bêta, s'appliquera.*

## 1. Sans la souris (3 min)

Rechargez la page, puis appuyez sur Tab jusqu'en bas.

- [ ] On atteint tous les liens, les boutons et les questions de la FAQ, dans un ordre logique (RGAA 12.8)
- [ ] On voit toujours où on est (RGAA 10.7)
- [ ] Entrée active les liens. Entrée ou Espace active les boutons et ouvre la FAQ (RGAA 7.3)

## 2. La structure (4 min, onglet Elements)

- [ ] La page utilise header, nav, main, section ou article, footer (RGAA 9.2)
- [ ] Il y a un seul h1, et les titres se suivent sans sauter de niveau (RGAA 9.1)
- [ ] Chaque lien se comprend seul, sans la phrase autour (RGAA 6.1)
- [ ] Les images utiles ont un alt qui dit ce qu'elles apportent, les images décoratives ont un alt vide (RGAA 1.1 à 1.3)
- [ ] Chaque champ de formulaire a une étiquette reliée (RGAA 11.1)
- [ ] La langue de la page et son titre sont renseignés (RGAA 8.3 et 8.5)

## 3. Petit, grand, sombre (4 min, l'icône téléphone des DevTools)

On dessine à 375 px et on vérifie à 320 px, la largeur que demande le RGAA.

- [ ] À 375 px, tout se lit et la page est agréable
- [ ] À 320 px, rien ne dépasse et la page ne glisse pas sur le côté (RGAA 10.11)
- [ ] À 1440 px, les lignes de texte restent courtes et on voit ce qui compte en premier
- [ ] Avec un zoom à 200 %, tout reste lisible et utilisable (RGAA 10.4)
- [ ] Les liens du menu, les boutons et les questions de la FAQ font au moins 44 px de haut
- [ ] Quand on clique dans le menu, le titre de la section reste visible sous le header
- [ ] En mode sombre, tout reste lisible, boutons compris

## 4. Les contrastes et les couleurs (3 min)

- [ ] Les trois textes les plus pâles atteignent 4,5 pour 1 (RGAA 3.2)
- [ ] Une couleur n'est jamais seule à donner une information : il y a aussi un mot ou un signe (RGAA 3.1)

## 5. Le poids (3 min, onglet Network, "Disable cache" coché)

- [ ] La page pèse moins de 1 Mo et demande moins de 20 fichiers (RGESN 6.1)
- [ ] Les images sont en WebP, AVIF ou SVG (RGESN 5.1), et proches de leur taille à l'écran (RGESN 6.4)
- [ ] Les images du bas ont `loading="lazy"`, et toutes ont `width` et `height`
- [ ] Il y a deux polices au plus (RGESN 4.8), et toutes celles qui sont chargées servent (RGESN 6.5)
- [ ] Aucune vidéo ni aucun son ne démarre seul (RGESN 4.1), et la page ne cherche pas à piéger la personne (RGESN 4.14)

Nombre de fichiers : ...... Poids total : ...... Fichier le plus lourd : ......

## 6. Lighthouse, en dernier (3 min)

- [ ] Score d'accessibilité : ...... On a regardé chaque point signalé et compris de quoi il s'agit

Lighthouse voit qu'un alt manque. Il ne voit pas qu'un alt est mal écrit. Un score de 100 ne remplace donc pas les cinq parties précédentes.

## 7. Le code (pour le rapport, si vous avez le code)

- [ ] Les couleurs, les espacements et les polices passent par les variables de `:root`
- [ ] Les noms de classes sont clairs et réguliers, les noms de fichiers sont en minuscules avec des tirets
- [ ] Il n'y a ni JavaScript, ni `float` pour la mise en page, ni framework CSS

## 8. Si une IA a participé (pour le rapport)

- [ ] Un commentaire signale ce qu'elle a produit
- [ ] Aucun `div` ni `span` ne sert de lien ou de bouton
- [ ] Les attributs `aria-` apportent quelque chose que la balise ne dit pas déjà
- [ ] Il n'y a ni largeur fixe trop grande pour un téléphone, ni `outline: none`, ni `!important` (sauf pour couper les animations)
- [ ] Les couleurs et les tailles viennent des variables du projet
- [ ] Rien n'a été ajouté sans qu'on le demande : script, police, texte
- [ ] Les auteurs savent expliquer ce qu'ils ont gardé

## Vérifier la page d'un autre binôme (séance 3, 25 min)

1. **Échangez vos ordinateurs** ou vos pages, et partagez-vous les parties 1 à 6 : chacun en fait trois (13 min, après 4 min d'exemple avec l'intervenant).
2. **Dites-leur ce que vous avez trouvé** (8 min pour les deux binômes). Commencez par une chose réussie, aussi précise que le reste. Donnez ensuite trois constats : l'endroit, comment vous l'avez vu, qui est gêné.
3. **Écoutez les constats sur votre page** et notez-les sur [la feuille des trois corrections](../feuilles/feuille-trois-corrections.md). Vous les classez ensuite : quelqu'un est bloqué, c'est en premier. Quelqu'un est seulement gêné, c'est après.

Chaque binôme me rend sa feuille à la fin de la séance. Prenez-la en photo avant : elle vous sert l'après-midi.

## Le rapport d'audit

Chacun écrit le sien, 1 à 2 pages, en PDF. Il compte pour 30 % de la note finale. Choisissez votre sujet : le composant que l'IA a produit pendant l'atelier 4, ou un vrai site que vous utilisez.

Commencez par deux ou trois lignes de contexte : ce que vous avez regardé, pour qui, avec quels outils et à quelle date. Suivez ensuite ce plan.

| Partie | Points | Ce que je regarde |
|---|---|---|
| 1. Ce que vous avez constaté | 8 | Cinq constats au plus. Pour chacun : l'endroit, et une preuve (capture, ligne de code, mesure). Vous avez testé au clavier et au zoom. Un constat sans preuve compte pour moitié. |
| 2. Ce que vous recommandez | 6 | Trois recommandations classées, avec la raison : est-ce que quelqu'un est bloqué ? Vous dites quoi faire. |
| 3. Ce que vous en retenez | 4 | Ce que vous ferez autrement dans une prochaine maquette. Pour le composant de l'IA : ce que votre demande aurait dû préciser. |
| La présentation | 2 | 1 à 2 pages, un français correct, des captures lisibles. |
| **Total** | **20** | |

Voici un constat complet, à prendre comme modèle :

> **Les questions de la FAQ ne s'ouvrent pas au clavier.** Preuve : vingt appuis sur Tab sans jamais arriver dessus, et `<div class="question">` ligne 64 de `index.html` (capture jointe). Une personne qui n'utilise pas de souris ne peut pas lire les réponses : elle est bloquée. À faire : remplacer ces `div` par `details` et `summary`.

Vous pouvez partir du même composant que votre binôme. Les constats, les captures et la rédaction sont les vôtres : deux rapports identiques valent chacun la moitié de leurs points. Un rapport qui recopie Lighthouse obtient au mieux la moitié des points. L'IA peut corriger votre français, mais c'est à vous de trouver les constats.

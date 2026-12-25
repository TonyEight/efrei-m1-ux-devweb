# Grille d'audit - accessibilité, éco-conception et code produit par une IA

Elle sert deux fois : pour l'audit croisé du jour 2 (25 minutes à deux) et comme trame du rapport individuel. Elle suit l'ordre du protocole de la section 7.3 du support.

Pour chaque point, notez **OK**, **à corriger** ou **sans objet**, avec ce que vous avez vu. "Le focus est invisible sur les liens du footer" est un constat. "Le focus est à revoir" n'en est pas un.

Les références entre parenthèses renvoient au RGAA 4.1.2 et au RGESN de mai 2024. Les numéros ont été vérifiés dans les textes officiels en décembre 2026. Ils changeront quand le RGAA 5, aujourd'hui en version bêta, s'appliquera. Vous n'avez pas à les apprendre : elles servent à retrouver le texte officiel.

## 1. Sans la souris (3 min)

- [ ] Avec Tab, on atteint tous les liens, boutons et questions de la FAQ, dans un ordre logique (RGAA 12.8)
- [ ] On voit toujours où l'on est (RGAA 10.7)
- [ ] Entrée ou Espace active chaque élément, y compris l'accordéon (RGAA 7.3)

## 2. La structure (4 min, onglet Elements)

- [ ] La page utilise header, nav, main, section ou article, footer (RGAA 9.2)
- [ ] Un seul h1, des titres dans l'ordre, sans saut (RGAA 9.1)
- [ ] Chaque lien se comprend seul, sans la phrase autour (RGAA 6.1)
- [ ] Les images utiles ont un alt qui dit ce qu'elles apportent, les images décoratives un alt vide (RGAA 1.1 à 1.3)
- [ ] Chaque champ de formulaire a une étiquette reliée (RGAA 11.1)
- [ ] La langue de la page et son titre sont renseignés (RGAA 8.3 et 8.5)

## 3. Petit, grand, sombre (4 min, mode responsive)

- [ ] À 375 px, rien ne dépasse et tout se lit (RGAA 10.11)
- [ ] À 1440 px, les lignes de texte restent courtes et la page garde sa hiérarchie
- [ ] Avec un zoom à 200 %, tout reste lisible et utilisable (RGAA 10.4)
- [ ] Les boutons et liens principaux font au moins 44 px de haut
- [ ] En mode sombre, tout reste lisible, boutons compris

## 4. Le contraste et les signaux (3 min)

- [ ] Les trois textes les plus pâles atteignent 4,5 pour 1 (RGAA 3.2)
- [ ] Aucune information ne repose sur la couleur seule (RGAA 3.1)

## 5. Le poids (3 min, onglet Network, cache désactivé)

- [ ] La page pèse moins de 1 Mo et demande moins de 20 fichiers (RGESN 6.1)
- [ ] Les images sont en WebP, AVIF ou SVG (RGESN 5.1), et proches de leur taille d'affichage (RGESN 6.4)
- [ ] `loading="lazy"` sur les images du bas, `width` et `height` sur toutes
- [ ] Deux familles de polices au plus (RGESN 4.8), aucune chargée sans être utilisée (RGESN 6.5)
- [ ] Aucune lecture automatique (RGESN 4.1), aucun procédé manipulatoire (RGESN 4.14)

Relevez : nombre de fichiers ......, poids total ......, fichier le plus lourd ......

## 6. Le robot, en dernier (3 min)

- [ ] Lighthouse, accessibilité : score ......, et les points signalés ont été compris

## 7. Le code (3 min)

- [ ] Couleurs, espacements et polices passent par les variables de `:root`
- [ ] Classes en BEM, fichiers en kebab-case
- [ ] Aucun JavaScript, aucun float, aucun framework CSS

## 8. Si une IA a participé (5 min)

- [ ] Les passages produits sont signalés par un commentaire
- [ ] Aucun `div` ou `span` ne joue le rôle d'un lien ou d'un bouton
- [ ] Les attributs `aria-` présents servent à quelque chose que la balise ne dit pas déjà
- [ ] Aucune largeur fixe en pixels, aucun `!important`, aucun `outline: none`
- [ ] Les couleurs et tailles viennent des tokens du projet, pas de valeurs inventées
- [ ] Rien n'a été ajouté sans être demandé (script, police, bibliothèque, texte)
- [ ] Le binôme sait expliquer une ligne prise au hasard

## Restituer

### Pour l'audit croisé

Trois correctifs, du plus bloquant au moins grave. Pour chacun : l'endroit, la preuve, la personne gênée, la correction. Commencez par une chose réussie, tout aussi précise.

### Pour le rapport individuel (1 à 2 pages)

Sujet au choix : le composant produit par l'IA pendant l'atelier 4, ou un site réel que vous utilisez.

1. **Le contexte** : ce que vous auditez, pour qui, avec quels outils, à quelle date.
2. **Les constats** : cinq au plus, classés, avec leur preuve (mesure, ligne de code ou capture).
3. **Trois recommandations** : ce qu'il faut faire en premier, et pourquoi.
4. **Ce que vous en retenez** en tant que designer. Si votre sujet est le composant de l'IA : ce que votre demande aurait dû préciser.

Un rapport qui recopie Lighthouse obtient au mieux la moitié des points. On attend ce que le robot n'a pas vu.

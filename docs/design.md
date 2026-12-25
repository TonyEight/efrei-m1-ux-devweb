# Identité et design

Le cours s'appelle "Clic droit". C'est le geste qui ouvre l'envers d'une page web, et le premier que l'on y apprend.

- [L'idée](#lidée)
- [Les dessins](#les-dessins)
- [Les couleurs](#les-couleurs)
- [Les polices](#les-polices)
- [Les blocs](#les-blocs)
- [La voix](#la-voix)
- [Lisibilité et poids](#lisibilité-et-poids)
- [Avant d'ajouter quelque chose](#avant-dajouter-quelque-chose)

## L'idée

1. **L'endroit et l'envers.** Chaque ouverture montre un objet coupé en deux : à gauche ce que la personne voit, à droite ce que montre l'inspecteur.
2. **Le bleu marine de l'EFREI est l'envers.** L'or de l'école est le trait de coupe. La charte de l'école porte donc du sens.
3. **Des scènes vraies.** Un frigo de coloc, un jean à vendre, un dernier bus : le quotidien des étudiants, sans mascotte ni cliché de codeur.
4. **Le cours d'abord.** Le spectacle s'arrête à l'ouverture. Dans le texte, la page redevient calme et se lit.

## Les dessins

| Chapitre | L'endroit | L'envers |
|---|---|---|
| Accueil | le frigo de la coloc | ses éléments, avec leurs balises |
| 1. Le web et internet | la page du concert qui tourne dans le vide | les demandes qui s'empilent sur le serveur |
| 2. Les 3 domaines du web | un jean à vendre sur une appli | front-end, back-end, infrastructure |
| 3. Les langages du web | une page | ses trois fichiers |
| 4. Vos outils | la page dans le navigateur | le même fichier dans l'éditeur |
| 5. HTML | le menu d'un restaurant | titre, liste, bouton |
| 6. CSS | une affiche de concert en fanzine | variables, grille, espacements |
| 7. Un web pour tout le monde | plein soleil et 8 % de batterie | contraste, poids, focus visible |
| 8. Le projet fil rouge | un mot énervé collé dans la cuisine | la page qui règle le problème |
| 9. L'IA | une réponse "parfaite" | ce qui passe la vérification, et ce qui échoue |
| 10. Vos développeurs | des messages de groupe trop vagues | lieu, heure, plan de secours |

Un dessin montre la scène racontée au début de son chapitre. Il évite l'analogie : si l'exemple du texte suffit, on le dessine tel quel.

Le vocabulaire est court : aplats de couleur, contour sombre épais, pointillés et étiquette pour un élément inspecté, un curseur sur chaque dessin. Tout est en SVG, dans la page. Les dessins sont décoratifs : les lecteurs d'écran les ignorent, et le texte du chapitre dit la même chose.

## Les couleurs

| Nom | Variable | Valeur | Rôle |
|---|---|---|---|
| Marine | `--marine` | `#002b5c` | l'envers, la barre du haut, les étiquettes, les en-têtes de tableau |
| Or | `--or` | `#c5a45a` | le trait de coupe, la progression de lecture |
| Ciel | `--ciel` | `#a9d1ff` | accueil, chapitres 1 et 5 |
| Citron | `--citron` | `#ffd84a` | chapitres 2 et 7, texte surligné |
| Menthe | `--menthe` | `#7fe0b8` | chapitres 3 et 9 |
| Tomate | `--tomate` | `#ff6b4a` | chapitres 4 et 8 |
| Lilas | `--lilas` | `#cdbcff` | chapitres 6 et 10 |
| Encre | `--encre` | `#001e42` | le texte posé sur ces cinq couleurs |
| Bleu | `--accent` | `#0056b3` | liens, coup de pouce IA |

Marine, or et bleu viennent de la charte utilisée depuis la première version du support. Les cinq couleurs vives servent seulement aux ouvertures. Le thème sombre redéfinit le fond, le texte et les liens, et garde les ouvertures.

## Les polices

| Police | Usage |
|---|---|
| Bricolage Grotesque | titres |
| Inter | tout ce qui se lit |
| Police de code de l'appareil | code, balises, étiquettes des dessins |

Les deux premières sont hébergées avec le cours, sous [licence OFL](../support/fonts/), et réduites aux caractères du français : 44 Ko en tout.

## Les blocs

| Bloc | Apparence | Quand |
|---|---|---|
| À vous de jouer | étiquette marine, contour en pointillés, fond jaune pâle | une manipulation à faire seul |
| Le coup de pouce IA | étiquette bleue, contour en pointillés, fond bleu pâle | une demande à copier, et ce qu'il faut vérifier |
| Encadré | trait à gauche : marine, ambre ou vert | une analogie, une alerte, un point à retenir |
| Code | fond sombre dans les deux thèmes, sans ligature | tout extrait à lire ou à copier |

L'étiquette et les pointillés reprennent l'élément inspecté des dessins : quand vous les voyez, c'est à vous d'agir.

## La voix

- **Vouvoyer**, avec des phrases courtes.
- **Un exemple avant chaque règle**, pris dans une situation vécue.
- **Expliquer un mot anglais** la première fois qu'il apparaît.
- **Dire ce qui rate**, y compris dans ce support : ses propres défauts sont racontés en 7.4.

## Lisibilité et poids

- Contraste d'au moins 4,5 pour 1 sur tous les textes, dans les deux thèmes.
- Une couleur est toujours accompagnée d'un texte ou d'une forme.
- Page lisible à 320 px de large, au clavier, sans JavaScript et sans police chargée.
- Aucune animation décorative.
- Budget : 450 Ko et 6 fichiers pour la page, sans aucun service extérieur. Les mesures sont dans le [rapport de conformité](conformite-2026-2027.md).

## Avant d'ajouter quelque chose

1. Est-ce que ça aide à comprendre ? Sinon, s'en passer.
2. Un élément de cette page fait-il déjà le travail ?
3. Un dessin en SVG suffit-il, à la place d'une photo ?
4. Le budget tient-il toujours ?

Dans leur projet, les étudiants peuvent suivre ce plan : une idée, des couleurs avec un rôle, deux polices, des blocs, une voix.

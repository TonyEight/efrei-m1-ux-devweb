# Conformité du support - 2026-2027

Le cours apprend à faire des pages accessibles et légères. Nous avons donc vérifié les siennes avec les deux référentiels français, critère par critère, le 25 décembre 2026. Les points touchés par la révision du 29 décembre 2026 ont été revérifiés ce jour-là.

Vous êtes étudiant ? Lisez surtout la partie 2. Elle liste les défauts trouvés dans ce support, et les outils automatiques en avaient manqué la plupart.

## 1. Le résultat

| Référentiel | Conforme | Sans objet | Non validé |
|---|---|---|---|
| RGAA 4.1.2, 106 critères | 65 | 41 | 0 |
| RGESN 2024, 78 critères | 39 | 32 | 7 |

Pour le RGAA, tous les critères applicables sont respectés dans cette auto-évaluation. Pour le RGESN, tout ce qui dépend de la page est validé. Les sept critères non validés concernent les centres de données de l'hébergeur, GitHub Pages, qui ne publie pas les preuves demandées.

**Pages évaluées**

1. le support : `support/index.html`
2. l'exemple complet : `support/exemple/index.html`
3. la page de départ du projet : `exercices/landing-page/depart/index.html`
4. le styleguide de départ : `exercices/landing-page/depart/styleguide.html`

**Appareils visés** : téléphone à partir de 320 px de large, tablette, ordinateur portable. Chrome, Edge, Firefox et Safari dans leurs versions récentes pour le confort, n'importe quel navigateur pour lire le texte.

## 2. Ce que l'audit a trouvé, et corrigé

Avant cet audit, l'outil automatique ne signalait qu'un défaut, laissé exprès pour un exercice. Les essais au clavier, au zoom et au lecteur d'écran ont trouvé les autres.

| Le défaut | La personne gênée | Ce qui l'a révélé |
|---|---|---|
| Dans la page de départ, en mode sombre, les liens du menu étaient bleu foncé sur noir : 1,97 pour 1 | toute personne qui lit le soir ou voit mal | un calcul de contraste sur chaque texte |
| Le lien d'évitement ajouté à l'exemple passait sous l'en-tête collant | une personne au clavier, qui ne voit plus où elle est | une capture d'écran après un appui sur Tab |
| À 200 % de zoom, la page glissait de 62 px sur le côté | une personne qui agrandit pour lire | un essai de toutes les largeurs, de 320 à 1500 px |
| Sur téléphone, le lien vers le PDF disparaissait | une personne qui n'a qu'un téléphone | la relecture du CSS |
| Menu mobile ouvert, le focus continuait derrière le panneau | une personne au clavier ou au lecteur d'écran | un parcours au clavier, menu ouvert |
| 270 lignes de tableau n'avaient pas d'en-tête déclaré | une personne au lecteur d'écran, qui entend une valeur sans savoir de quoi on parle | la relecture du code |
| Le "+" décoratif de la FAQ était lu à voix haute | une personne au lecteur d'écran | l'écoute avec Orca |
| Avec le moteur de Safari, Échap ne fermait pas la recherche | une personne au clavier, sur Mac ou iPhone | le même parcours rejoué dans trois navigateurs |
| Après "Copier", le bouton changeait sans prévenir | une personne au lecteur d'écran | la relecture du critère 7.5 |

Trois de ces défauts étaient dans des fichiers que vous alliez copier : chaque binôme les aurait repris dans sa page.

La relecture du 29 décembre 2026 en a trouvé quatre de plus :

| Le défaut | La personne gênée | Ce qui l'a montré |
|---|---|---|
| Dans la page d'exemple et les fichiers de départ, le menu collant cachait le titre après un clic dans le menu | toute personne qui clique dans le menu | un clic sur chaque lien, titre mesuré |
| Des liens de menu et de carte faisaient moins de 44 px de haut | une personne qui touche l'écran avec le pouce, ou qui tremble | la mesure de chaque lien |
| Avec l'option "moins de mouvement", le "+" de la FAQ tournait encore | une personne que les animations rendent malade | la lecture du CSS : la règle oubliait `::before` et `::after` |
| Sur téléphone, 74 extraits de code sur 80 étaient coupés sur le côté | toute personne qui relit le cours sur son téléphone | un affichage à 390 px |

## 3. Comment on a testé

| Contrôle | Outil | Résultat |
|---|---|---|
| Lecteur d'écran | Orca 46 et Chrome, sous Linux | 9 parcours : évitement et titres, tableaux, recherche, réponses repliées, copie, formulaire, schémas, exemple, page de départ |
| Clavier | Tab sur toute la page, en clair, en sombre et sur petit écran | 359 éléments atteints sur 359, tous avec un focus visible |
| Contraste | calcul sur chaque texte, schémas compris | minimum 5,4 pour 1 |
| Petit écran, zoom, espacement du texte | Chrome | aucun débordement, aucun texte coupé |
| Sans CSS, puis sans JavaScript | Chrome | aucun texte perdu |
| Validité du code | validateur Nu du W3C | 0 erreur HTML |
| Outil automatique | axe, en clair et en sombre | 0 erreur |
| Autres navigateurs | Firefox 153 et WebKit 2.52, le moteur de Safari | les 4 pages sans débordement ni erreur axe ; menu, recherche, thème, réponses et contraste à la demande fonctionnent |
| Vieux téléphone | réseau à 400 kbit/s, processeur ralenti 6 fois | affichage en 1,6 s, page complète en moins de 3 s |

## 4. Ce que ce document ne prouve pas

- C'est une auto-évaluation, menée avec l'aide d'une IA. Une déclaration de conformité officielle demande un audit signé par une personne qui en répond.
- Le RGAA recommande de tester avec NVDA, JAWS ou VoiceOver. Orca donne une bonne idée du résultat, avec des différences possibles.
- Safari a été testé par son moteur, WebKit 2.52, sous Linux. Un essai sur un vrai Mac et un vrai iPhone reste à faire.
- Aucune personne utilisant un lecteur d'écran au quotidien n'a encore relu le support. C'est la prochaine étape.
- Le PDF est balisé et sa langue est déclarée. Il n'a pas été contrôlé avec l'outil PAC : la page HTML est la version accessible.

## 5. Et le RGAA 5 ?

Une version bêta a été publiée en décembre 2026. Elle n'est pas encore applicable et contient 126 critères pour le web. Deux nouveautés ont déjà été testées ici : l'élément qui reçoit le focus n'est jamais entièrement caché, et les cibles isolées font au moins 24 px de côté. Les numéros de critères changent : la grille d'audit devra être reprise quand la version 5 s'appliquera.

## 6. L'hébergement : ce que GitHub Pages permet de prouver

Le support est publié avec GitHub Pages, à l'adresse https://tonyeight.github.io/efrei-m1-ux-devweb/. GitHub garde les fichiers, et le réseau de la société Fastly les distribue. Mesures faites sur le site en ligne le 25 décembre 2026.

**Ce qui est validé**

| Critère | Ce qu'on a vérifié | Résultat |
|---|---|---|
| 1.7 Chiffrement | documentation et site en ligne | HTTPS actif, certificat géré par GitHub |
| 3.3 Protocoles | site en ligne et documentation | HTTP/2 mesuré, adresses IPv6 documentées |
| 6.2 Cache | en-têtes du serveur | dix minutes de cache, puis vérification : si rien n'a changé, 0 octet est renvoyé |
| 6.3 Compression | en-têtes du serveur | gzip actif |

**Ce qui n'est pas validé**

| Critère | Ce qu'on sait | Ce qui manque |
|---|---|---|
| 8.1 Démarche environnementale | Fastly publie un bilan annuel et dit préparer un objectif climatique | un objectif chiffré, et tout élément sur les serveurs de GitHub |
| 8.2 Vie des équipements | rien de trouvé | la durée de vie des serveurs et leur réemploi |
| 8.3 PUE, l'efficacité énergétique | 1,51 en moyenne en 2025 pour Fastly, d'après un extrait de son rapport. Plus on est proche de 1, mieux c'est | un chiffre plus bas, et celui de GitHub |
| 8.4 WUE, la consommation d'eau | rien de trouvé | un chiffre |
| 8.5 Origine de l'électricité | Fastly couvre par des certificats toute l'électricité non renouvelable de son réseau depuis 2025 | la même preuve pour les serveurs de GitHub |
| 8.6 Lieu des serveurs | réseau mondial, sans pays garanti | un pays où l'électricité émet moins de 100 g de CO2 par kWh |
| 8.7 Chaleur des serveurs | rien de trouvé | une récupération de chaleur, ou un PUE inférieur à 1,3 |

**Pourquoi garder GitHub Pages malgré tout ?** C'est gratuit, le code y est déjà, et chaque binôme peut y publier sa page. Le poids du support est d'environ 150 Ko compressés à la première visite. Un hébergeur qui publie ces sept réponses serait un meilleur choix écologique : c'est un compromis, et on l'assume par écrit.

**Et vos données ?** Le support ne collecte rien et ne dépose aucun traceur. GitHub enregistre l'adresse IP des visiteurs pour sa sécurité. Pour l'éviter, téléchargez le dépôt et lisez le support sans connexion.

## 7. RGAA 4.1.2, critère par critère


### 1. Images

| Critère | Question | État | Constat |
|---|---|---|---|
| 1.1 | Chaque image porteuse d'information a-t-elle une alternative textuelle ? | Conforme | Les 3 schémas SVG du support ont un titre et une description lus par Orca, le logo a pour alternative EFREI |
| 1.2 | Chaque image de décoration est-elle correctement ignorée par les technologies d'assistance ? | Conforme | Les 11 dessins d'ouverture sont décoratifs et ignorés par les lecteurs d'écran (aria-hidden) |
| 1.3 | Pour chaque image porteuse d'information ayant une alternative textuelle, cette alternative est-elle pertinente (hors cas particuliers) ? | Conforme | Les descriptions disent ce que montre le schéma, relues une par une |
| 1.4 | Pour chaque image utilisée comme CAPTCHA ou comme image-test, ayant une alternative textuelle, cette alternative permet-elle d'identifier la nature et la fonction de l'image ? | Sans objet | Pas de CAPTCHA |
| 1.5 | Pour chaque image utilisée comme CAPTCHA, une solution d'accès alternatif au contenu ou à la fonction du CAPTCHA est-elle présente ? | Sans objet | Pas de CAPTCHA |
| 1.6 | Chaque image porteuse d'information a-t-elle, si nécessaire, une description détaillée ? | Conforme | Description détaillée dans la balise desc de chaque schéma |
| 1.7 | Pour chaque image porteuse d'information ayant une description détaillée, cette description est-elle pertinente ? | Conforme | Le texte autour reprend les étapes en liste |
| 1.8 | Chaque image texte porteuse d'information, en l'absence d'un mécanisme de remplacement, doit si possible être remplacée par du texte stylé. Cette règle est-elle respectée (hors cas particuliers) ? | Sans objet | Le seul texte en image est celui du logo, cas prévu par le RGAA. Les mots des schémas sont du vrai texte |
| 1.9 | Chaque légende d'image est-elle, si nécessaire, correctement reliée à l'image correspondante ? | Conforme | Corrigé : légendes reliées avec role et aria-label sur figure |

### 2. Cadres

| Critère | Question | État | Constat |
|---|---|---|---|
| 2.1 | Chaque cadre a-t-il un titre de cadre ? | Sans objet | Aucun cadre |
| 2.2 | Pour chaque cadre ayant un titre de cadre, ce titre de cadre est-il pertinent ? | Sans objet | Aucun cadre |

### 3. Couleurs

| Critère | Question | État | Constat |
|---|---|---|---|
| 3.1 | Dans chaque page web, l'information ne doit pas être donnée uniquement par la couleur. Cette règle est-elle respectée ? | Conforme | Lien souligné, chapitre en cours en gras avec un trait, états écrits en toutes lettres |
| 3.2 | Dans chaque page web, le contraste entre la couleur du texte et la couleur de son arrière-plan est-il suffisamment élevé (hors cas particuliers) ? | Conforme | Corrigé : minimum mesuré 5,4 pour 1 en clair et en sombre. L'exemple trop pâle de 7.1 ne s'affiche que si on le demande |
| 3.3 | Dans chaque page web, les couleurs utilisées dans les composants d'interface ou les éléments graphiques porteurs d'informations sont-elles suffisamment contrastées (hors cas particuliers) ? | Conforme | Bordures de boutons et de champs à 6 pour 1 au moins, contour de focus à 3 pour 1 au moins |

### 4. Multimédia

| Critère | Question | État | Constat |
|---|---|---|---|
| 4.1 | Chaque média temporel pré-enregistré a-t-il, si nécessaire, une transcription textuelle ou une audiodescription (hors cas particuliers) ? | Conforme | Trois captures animées sans son. Le texte affiché sous chacune raconte tout ce qu'on y voit |
| 4.2 | Pour chaque média temporel pré-enregistré ayant une transcription textuelle ou une audiodescription synchronisée, celles-ci sont-elles pertinentes (hors cas particuliers) ? | Conforme | Le texte suit la capture étape par étape |
| 4.3 | Chaque média temporel synchronisé pré-enregistré a-t-il, si nécessaire, des sous-titres synchronisés (hors cas particuliers) ? | Sans objet | Captures sans son |
| 4.4 | Pour chaque média temporel synchronisé pré-enregistré ayant des sous-titres synchronisés, ces sous-titres sont-ils pertinents ? | Sans objet | Captures sans son |
| 4.5 | Chaque média temporel pré-enregistré a-t-il, si nécessaire, une audiodescription synchronisée (hors cas particuliers) ? | Sans objet | Le texte affiché suffit |
| 4.6 | Pour chaque média temporel pré-enregistré ayant une audiodescription synchronisée, celle-ci est-elle pertinente ? | Sans objet | Le texte affiché suffit |
| 4.7 | Chaque média temporel est-il clairement identifiable (hors cas particuliers) ? | Conforme | Le titre du bloc commence par "Voir l'animation" et dit de quoi elle parle |
| 4.8 | Chaque média non temporel a-t-il, si nécessaire, une alternative (hors cas particuliers) ? | Sans objet | Aucun média de ce type |
| 4.9 | Pour chaque média non temporel ayant une alternative, cette alternative est-elle pertinente ? | Sans objet | Aucun média de ce type |
| 4.10 | Chaque son déclenché automatiquement est-il contrôlable par l'utilisateur ? | Sans objet | Captures sans son |
| 4.11 | La consultation de chaque média temporel est-elle, si nécessaire, contrôlable par le clavier et tout dispositif de pointage ? | Conforme | Commandes de lecture du navigateur, accessibles au clavier |
| 4.12 | La consultation de chaque média non temporel est-elle contrôlable par le clavier et tout dispositif de pointage ? | Sans objet | Aucun média de ce type |
| 4.13 | Chaque média temporel et non temporel est-il compatible avec les technologies d'assistance (hors cas particuliers) ? | Conforme | Balise `video` avec un nom, et le texte juste dessous |

### 5. Tableaux

| Critère | Question | État | Constat |
|---|---|---|---|
| 5.1 | Chaque tableau de données complexe a-t-il un résumé ? | Sans objet | Aucun tableau complexe |
| 5.2 | Pour chaque tableau de données complexe ayant un résumé, celui-ci est-il pertinent ? | Sans objet | Aucun tableau complexe |
| 5.3 | Pour chaque tableau de mise en forme, le contenu linéarisé reste-t-il compréhensible ? | Sans objet | Aucun tableau de mise en forme |
| 5.4 | Pour chaque tableau de données ayant un titre, le titre est-il correctement associé au tableau de données ? | Conforme | 50 tableaux, 50 titres dans caption |
| 5.5 | Pour chaque tableau de données ayant un titre, celui-ci est-il pertinent ? | Conforme | Corrigé : 24 titres trop vagues réécrits |
| 5.6 | Pour chaque tableau de données, chaque en-tête de colonne et chaque en-tête de ligne sont-ils correctement déclarés ? | Conforme | Corrigé : 270 en-têtes de ligne étaient de simples cellules |
| 5.7 | Pour chaque tableau de données, la technique appropriée permettant d'associer chaque cellule avec ses en-têtes est-elle utilisée (hors cas particuliers) ? | Conforme | scope sur chaque en-tête. Orca annonce la ligne et la colonne |
| 5.8 | Chaque tableau de mise en forme ne doit pas utiliser d'éléments propres aux tableaux de données. Cette règle est-elle respectée ? | Sans objet | Aucun tableau de mise en forme |

### 6. Liens

| Critère | Question | État | Constat |
|---|---|---|---|
| 6.1 | Chaque lien est-il explicite (hors cas particuliers) ? | Conforme | Corrigé : les renvois réduits à un numéro disent maintenant 'section 5.2' |
| 6.2 | Dans chaque page web, chaque lien a-t-il un intitulé ? | Conforme | Tous les liens ont un intitulé |

### 7. Scripts

| Critère | Question | État | Constat |
|---|---|---|---|
| 7.1 | Chaque script est-il, si nécessaire, compatible avec les technologies d'assistance ? | Conforme | Menu, recherche et boutons : nom, rôle et état annoncés par Orca |
| 7.2 | Pour chaque script ayant une alternative, cette alternative est-elle pertinente ? | Sans objet | Aucune alternative à un script : sans JavaScript, tout le contenu reste là |
| 7.3 | Chaque script est-il contrôlable par le clavier et par tout dispositif de pointage (hors cas particuliers) ? | Conforme | 359 éléments atteints au clavier sur 359 |
| 7.4 | Pour chaque script qui initie un changement de contexte, l'utilisateur est-il averti ou en a-t-il le contrôle ? | Conforme | Aucun changement de contexte sans action de la personne |
| 7.5 | Dans chaque page web, les messages de statut sont-ils correctement restitués par les technologies d'assistance ? | Conforme | Corrigé : 'Copié' est annoncé, comme le nombre de résultats de recherche |

### 8. Éléments obligatoires

| Critère | Question | État | Constat |
|---|---|---|---|
| 8.1 | Chaque page web est-elle définie par un type de document ? | Conforme | Doctype HTML |
| 8.2 | Pour chaque page web, le code source généré est-il valide selon le type de document spécifié ? | Conforme | Corrigé : validateur Nu du W3C, 0 erreur sur les 4 pages |
| 8.3 | Dans chaque page web, la langue par défaut est-elle présente ? | Conforme | lang="fr" |
| 8.4 | Pour chaque page web ayant une langue par défaut, le code de langue est-il pertinent ? | Conforme | Français |
| 8.5 | Chaque page web a-t-elle un titre de page ? | Conforme | Présent partout |
| 8.6 | Pour chaque page web ayant un titre de page, ce titre est-il pertinent ? | Conforme | Pertinent. Dans les fichiers de départ, le binôme remplace le texte provisoire |
| 8.7 | Dans chaque page web, chaque changement de langue est-il indiqué dans le code source (hors cas particuliers) ? | Conforme | Corrigé : sigles développés et citation en anglais balisés |
| 8.8 | Dans chaque page web, le code de langue de chaque changement de langue est-il valide et pertinent ? | Conforme | lang="en" |
| 8.9 | Dans chaque page web, les balises ne doivent pas être utilisées uniquement à des fins de présentation. Cette règle est-elle respectée ? | Conforme | Corrigé : les demandes à l'IA étaient codées comme des citations |
| 8.10 | Dans chaque page web, les changements du sens de lecture sont-ils signalés ? | Sans objet | Un seul sens de lecture |

### 9. Structuration de l'information

| Critère | Question | État | Constat |
|---|---|---|---|
| 9.1 | Dans chaque page web, l'information est-elle structurée par l'utilisation appropriée de titres ? | Conforme | Un h1 par page, aucun saut de niveau |
| 9.2 | Dans chaque page web, la structure du document est-elle cohérente (hors cas particuliers) ? | Conforme | header, nav, main, footer. Orca annonce 4 zones |
| 9.3 | Dans chaque page web, chaque liste est-elle correctement structurée ? | Conforme | Corrigé : deux listes étaient faites avec des retours à la ligne |
| 9.4 | Dans chaque page web, chaque citation est-elle correctement indiquée ? | Conforme | La citation est dans blockquote |

### 10. Présentation de l'information

| Critère | Question | État | Constat |
|---|---|---|---|
| 10.1 | Dans le site web, des feuilles de styles sont-elles utilisées pour contrôler la présentation de l'information ? | Conforme | Présentation entièrement en CSS |
| 10.2 | Dans chaque page web, le contenu visible porteur d'information reste-t-il présent lorsque les feuilles de styles sont désactivées ? | Conforme | Styles retirés : aucun texte perdu sur les 4 pages |
| 10.3 | Dans chaque page web, l'information reste-t-elle compréhensible lorsque les feuilles de styles sont désactivées ? | Conforme | Styles retirés : l'ordre de lecture reste logique |
| 10.4 | Dans chaque page web, le texte reste-t-il lisible lorsque la taille des caractères est augmentée jusqu'à 200 %, au moins (hors cas particuliers) ? | Conforme | Corrigé : la barre d'outils débordait de 62 px à 200 % |
| 10.5 | Dans chaque page web, les déclarations CSS de couleurs de fond d'élément et de police sont-elles correctement utilisées ? | Conforme | Couleur de texte et de fond déclarées ensemble |
| 10.6 | Dans chaque page web, chaque lien dont la nature n'est pas évidente est-il visible par rapport au texte environnant ? | Conforme | Liens soulignés dans le texte |
| 10.7 | Dans chaque page web, pour chaque élément recevant le focus, la prise de focus est-elle visible ? | Conforme | Contour de 3 px sur chaque élément, en clair et en sombre |
| 10.8 | Pour chaque page web, les contenus cachés ont-ils vocation à être ignorés par les technologies d'assistance ? | Conforme | Sommaire mobile et réponses repliées : ouverts par un bouton au clavier |
| 10.9 | Dans chaque page web, l'information ne doit pas être donnée uniquement par la forme, taille ou position. Cette règle est-elle respectée ? | Conforme | Corrigé : une légende disait seulement 'à gauche, à droite' |
| 10.10 | Dans chaque page web, l'information ne doit pas être donnée par la forme, taille ou position uniquement. Cette règle est-elle implémentée de façon pertinente ? | Conforme | Même contrôle |
| 10.11 | Pour chaque page web, les contenus peuvent-ils être présentés sans perte d'information ou de fonctionnalité et sans avoir recours soit à un défilement vertical pour une fenêtre ayant une hauteur de 256 px, soit à un défilement horizontal pour une fenêtre ayant une largeur de 320 px (hors cas particuliers) ? | Conforme | Corrigé : le lien vers le PDF disparaissait sur téléphone. Aucun débordement de 320 à 1500 px |
| 10.12 | Dans chaque page web, les propriétés d'espacement du texte peuvent-elles être redéfinies par l'utilisateur sans perte de contenu ou de fonctionnalité (hors cas particuliers) ? | Conforme | Espacements augmentés : rien n'est coupé |
| 10.13 | Dans chaque page web, les contenus additionnels apparaissant à la prise de focus ou au survol d'un composant d'interface sont-ils contrôlables par l'utilisateur (hors cas particuliers) ? | Sans objet | Aucune infobulle |
| 10.14 | Dans chaque page web, les contenus additionnels apparaissant via les styles CSS uniquement peuvent-ils être rendus visibles au clavier et par tout dispositif de pointage ? | Sans objet | Aucun contenu révélé par CSS seul |

### 11. Formulaires

| Critère | Question | État | Constat |
|---|---|---|---|
| 11.1 | Chaque champ de formulaire a-t-il une étiquette ? | Conforme | Recherche, case à cocher et champ de démonstration ont une étiquette reliée |
| 11.2 | Chaque étiquette associée à un champ de formulaire est-elle pertinente (hors cas particuliers) ? | Conforme | Pertinentes |
| 11.3 | Dans chaque formulaire, chaque étiquette associée à un champ de formulaire ayant la même fonction et répétée plusieurs fois dans une même page ou dans un ensemble de pages est-elle cohérente ? | Sans objet | Aucun champ répété |
| 11.4 | Dans chaque formulaire, chaque étiquette de champ et son champ associé sont-ils accolés (hors cas particuliers) ? | Conforme | Étiquette collée au champ |
| 11.5 | Dans chaque formulaire, les champs de même nature sont-ils regroupés, si nécessaire ? | Sans objet | Aucun groupe de champs ni liste de choix |
| 11.6 | Dans chaque formulaire, chaque regroupement de champs de même nature a-t-il une légende ? | Sans objet | Aucun groupe de champs ni liste de choix |
| 11.7 | Dans chaque formulaire, chaque légende associée à un regroupement de champs de même nature est-elle pertinente ? | Sans objet | Aucun groupe de champs ni liste de choix |
| 11.8 | Dans chaque formulaire, les items de même nature d'une liste de choix sont-ils regroupés de manière pertinente ? | Sans objet | Aucun groupe de champs ni liste de choix |
| 11.9 | Dans chaque formulaire, l'intitulé de chaque bouton est-il pertinent (hors cas particuliers) ? | Conforme | Chaque bouton dit ce qu'il fait |
| 11.10 | Dans chaque formulaire, le contrôle de saisie est-il utilisé de manière pertinente (hors cas particuliers) ? | Sans objet | Aucun formulaire envoyé |
| 11.11 | Dans chaque formulaire, le contrôle de saisie est-il accompagné, si nécessaire, de suggestions facilitant la correction des erreurs de saisie ? | Sans objet | Aucun formulaire envoyé |
| 11.12 | Pour chaque formulaire qui modifie ou supprime des données, ou qui transmet des réponses à un test ou à un examen, ou dont la validation a des conséquences financières ou juridiques, les données saisies peuvent-elles être modifiées, mises à jour ou récupérées par l'utilisateur ? | Sans objet | Aucun formulaire envoyé |
| 11.13 | La finalité d'un champ de saisie peut-elle être déduite pour faciliter le remplissage automatique des champs avec les données de l'utilisateur ? | Conforme | autocomplete sur le champ email de démonstration |

### 12. Navigation

| Critère | Question | État | Constat |
|---|---|---|---|
| 12.1 | Chaque ensemble de pages dispose-t-il de deux systèmes de navigation différents, au moins (hors cas particuliers) ? | Sans objet | Chaque page est autonome, il n'y a pas d'ensemble de pages |
| 12.2 | Dans chaque ensemble de pages, le menu et les barres de navigation sont-ils toujours à la même place (hors cas particuliers) ? | Sans objet | Chaque page est autonome, il n'y a pas d'ensemble de pages |
| 12.3 | La page "plan du site" est-elle pertinente ? | Sans objet | Chaque page est autonome, il n'y a pas d'ensemble de pages |
| 12.4 | Dans chaque ensemble de pages, la page "plan du site" est-elle accessible à partir d'une fonctionnalité identique ? | Sans objet | Chaque page est autonome, il n'y a pas d'ensemble de pages |
| 12.5 | Dans chaque ensemble de pages, le moteur de recherche est-il atteignable de manière identique ? | Sans objet | Chaque page est autonome, il n'y a pas d'ensemble de pages |
| 12.6 | Les zones de regroupement de contenus présentes dans plusieurs pages web (zones d'en-tête, de navigation principale, de contenu principal, de pied de page et de moteur de recherche) peuvent-elles être atteintes ou évitées ? | Conforme | Zones balisées et lien d'évitement |
| 12.7 | Dans chaque page web, un lien d'évitement ou d'accès rapide à la zone de contenu principal est-il présent (hors cas particuliers) ? | Conforme | Corrigé : ajouté dans l'exemple et dans les fichiers de départ, d'abord caché sous l'en-tête collant |
| 12.8 | Dans chaque page web, l'ordre de tabulation est-il cohérent ? | Conforme | Ordre du code et ordre visuel identiques. Menu mobile corrigé : le focus filait derrière le panneau |
| 12.9 | Dans chaque page web, la navigation ne doit pas contenir de piège au clavier. Cette règle est-elle respectée ? | Conforme | Parcours complet, sortie possible partout, Échap ferme les panneaux |
| 12.10 | Dans chaque page web, les raccourcis clavier n'utilisant qu'une seule touche (lettre minuscule ou majuscule, ponctuation, chiffre ou symbole) sont-ils contrôlables par l'utilisateur ? | Sans objet | Aucun raccourci à une touche |
| 12.11 | Dans chaque page web, les contenus additionnels apparaissant au survol, à la prise de focus ou à l'activation d'un composant d'interface sont-ils si nécessaire atteignables au clavier ? | Conforme | Panneaux et résultats atteignables au clavier |

### 13. Consultation

| Critère | Question | État | Constat |
|---|---|---|---|
| 13.1 | Pour chaque page web, l'utilisateur a-t-il le contrôle de chaque limite de temps modifiant le contenu (hors cas particuliers) ? | Sans objet | Aucune limite de temps |
| 13.2 | Dans chaque page web, l'ouverture d'une nouvelle fenêtre ne doit pas être déclenchée sans action de l'utilisateur. Cette règle est-elle respectée ? | Conforme | Aucune nouvelle fenêtre |
| 13.3 | Dans chaque page web, chaque document bureautique en téléchargement possède-t-il, si nécessaire, une version accessible (hors cas particuliers) ? | Conforme | Le PDF est la copie de la page HTML, qui est la version accessible |
| 13.4 | Pour chaque document bureautique ayant une version accessible, cette version offre-t-elle la même information ? | Conforme | PDF fabriqué à partir de la page |
| 13.5 | Dans chaque page web, chaque contenu cryptique (art ASCII, émoticône, syntaxe cryptique) a-t-il une alternative ? | Sans objet | Aucun dessin en caractères ni émoticône |
| 13.6 | Dans chaque page web, pour chaque contenu cryptique (art ASCII, émoticône, syntaxe cryptique) ayant une alternative, cette alternative est-elle pertinente ? | Sans objet | Même raison |
| 13.7 | Dans chaque page web, les changements brusques de luminosité ou les effets de flash sont-ils correctement utilisés ? | Sans objet | Aucun flash |
| 13.8 | Dans chaque page web, chaque contenu en mouvement ou clignotant est-il contrôlable par l'utilisateur ? | Conforme | Les captures animées se lancent quand on ouvre leur bloc, et s'arrêtent avec le bouton pause ou en refermant le bloc |
| 13.9 | Dans chaque page web, le contenu proposé est-il consultable quelle que soit l'orientation de l'écran (portrait ou paysage) (hors cas particuliers) ? | Conforme | Portrait et paysage testés |
| 13.10 | Dans chaque page web, les fonctionnalités utilisables ou disponibles au moyen d'un geste complexe peuvent-elles être également disponibles au moyen d'un geste simple (hors cas particuliers) ? | Sans objet | Aucun geste complexe |
| 13.11 | Dans chaque page web, les actions déclenchées au moyen d'un dispositif de pointage sur un point unique de l'écran peuvent-elles faire l'objet d'une annulation (hors cas particuliers) ? | Conforme | Les actions partent au relâchement du clic |
| 13.12 | Dans chaque page web, les fonctionnalités qui impliquent un mouvement de l'appareil ou vers l'appareil peuvent-elles être satisfaites de manière alternative (hors cas particuliers) ? | Sans objet | Aucun capteur |

## 8. RGESN 2024, critère par critère

### 1. Stratégie

| Critère | Question | État | Constat |
|---|---|---|---|
| 1.1 | Le service numérique a-t-il été évalué favorablement en termes d'utilité en tenant compte de ses impacts environnementaux ? | Conforme | Un support unique pour deux journées, qui remplace 8,8 Mo de PDF |
| 1.2 | Le service numérique a-t-il défini ses cibles utilisatrices, les besoins métiers et les attentes réelles des utilisateurs-cibles ? | Conforme | Public et besoins décrits dans le plan de cours |
| 1.3 | Le service numérique a-t-il au moins un référent identifié en écoconception numérique ? | Conforme | Ludovic Legendart, intervenant du cours : suit le budget de poids et relance ce contrôle avant chaque session |
| 1.4 | Le service numérique réalise-t-il régulièrement des revues pour s'assurer du respect de sa démarche d'écoconception ? | Conforme | Contrôle prévu avant chaque session |
| 1.5 | Le service numérique s'est-il fixé des objectifs en matière de réduction ou de limitation de ses propres impacts environnementaux ? | Conforme | Budget : 450 Ko et 6 fichiers pour la page du cours |
| 1.6 | Le service numérique collecte-t-il la donnée de façon responsable et raisonnée ? | Conforme | Le support ne collecte rien. GitHub enregistre l'adresse IP des visiteurs pour sa sécurité |
| 1.7 | Le service numérique a-t-il recours à un niveau de chiffrement adapté à ses besoins ? | Conforme | HTTPS actif, certificat géré par GitHub |
| 1.8 | Le service numérique a-t-il mis en place des efforts d'open source ? | Conforme | Code source public |
| 1.9 | Le service numérique a-t-il été conçu avec des technologies standard interopérables plutôt que des technologies spécifiques et fermées ? | Conforme | HTML, CSS et un peu de JavaScript |
| 1.10 | Le service numérique repose-t-il sur des API documentées et ouvertes pour interagir avec le matériel ? | Sans objet | Aucun accès au matériel |

### 2. Spécifications

| Critère | Question | État | Constat |
|---|---|---|---|
| 2.1 | Le service numérique a-t-il défini la liste des profils de matériels que les utilisateurs vont pouvoir employer pour y accéder ? | Conforme | Téléphone à partir de 320 px, ordinateur portable, liste ci-dessous |
| 2.2 | Le service numérique est-il utilisable sur d'anciens modèles de terminaux ? | Conforme | Processeur ralenti 6 fois : affichage en 1,6 s |
| 2.3 | Le service numérique est-il utilisable via une connexion bas débit ou hors connexion ? | Conforme | Réseau à 400 kbit/s : page complète en moins de 3 s. Lecture hors ligne possible |
| 2.4 | Le service numérique est-il utilisable sur d'anciennes versions de système d'exploitation et de navigateurs web ? | Conforme | Sans JavaScript et sans CSS récent, tout le texte reste lisible |
| 2.5 | Le service numérique s'adapte-t-il à différents types de terminaux d'affichage ? | Conforme | Testé de 320 à 1500 px |
| 2.6 | Le service numérique a-t-il été conçu avec une revue de conception et une revue de code comprenant parmi ses objectifs la réduction des impacts environnementaux de chaque fonctionnalité ? | Conforme | Ce document et la section 7.4 du support |
| 2.7 | Le service numérique a-t-il prévu une stratégie de maintenance et de décommissionnement ? | Conforme | Une branche d'archive par année |
| 2.8 | Le service numérique impose-t-il à ses fournisseurs de garantir une démarche de réduction de leurs impacts environnementaux ? | Sans objet | Aucun fournisseur sous contrat |
| 2.9 | Le service numérique a-t-il pris en compte les impacts environnementaux des composants d'interface prêts à l'emploi utilisés ? | Conforme | Aucun composant tiers |
| 2.10 | Le service numérique a-t-il pris en compte les impacts environnementaux des services tiers utilisés lors de leur sélection ? | Conforme | Aucun service tiers |

### 3. Architecture

| Critère | Question | État | Constat |
|---|---|---|---|
| 3.1 | Le service numérique repose-t-il sur une architecture, des ressources ou des composants conçus pour réduire leurs propres impacts environnementaux ? | Conforme | Fichiers statiques, sans base de données |
| 3.2 | Le service numérique fonctionne-t-il sur une architecture pouvant adapter la quantité de ressources utilisées à la consommation du service ? | Sans objet | Aucun serveur applicatif |
| 3.3 | Le service numérique est-il en mesure de supporter l'évolution technique des protocoles ? | Conforme | HTTP/2 mesuré, adresses IPv6 documentées |
| 3.4 | Le service numérique garantit-il la mise à disposition de mises à jour correctives pendant toute la durée de vie prévue des équipements et des logiciels liés au service ? | Sans objet | Aucun logiciel installé |
| 3.5 | Le service numérique propose-t-il d'installer des mises à jour correctives indépendamment des mises à jour évolutives de façon transparente ? | Sans objet | Aucun logiciel installé |
| 3.6 | Le service numérique propose-t-il les mises à jour incrémentielles, afin de ne pas remplacer tout le code à chaque mise à jour ? | Sans objet | Aucun logiciel installé |
| 3.7 | Le service numérique optimise-t-il la sollicitation des environnements de développement, de préproduction ou de test en fonction de ses besoins ? | Sans objet | Aucun environnement de test permanent |

### 4. Expérience et interface

| Critère | Question | État | Constat |
|---|---|---|---|
| 4.1 | Le service numérique comporte-t-il uniquement des animations, vidéos et sons dont la lecture automatique est désactivée ? | Conforme | Rien ne se lance à l'ouverture de la page. Une capture démarre quand la personne ouvre son bloc, sauf si elle a demandé moins de mouvement |
| 4.2 | Le service numérique affiche-t-il uniquement des contenus sans défilement infini ? | Conforme | Sommaire et fin de page |
| 4.3 | Le service numérique optimise-t-il le parcours de navigation pour chaque fonctionnalité principale ? | Conforme | Sommaire, recherche et parcours par situation en tête de page |
| 4.4 | Le service numérique permet-il à l'utilisateur de décider de l'activation d'un service tiers ? | Sans objet | Aucun service tiers |
| 4.5 | Le service numérique utilise-t-il majoritairement des composants fonctionnels natifs du système d'exploitation, du navigateur ou du langage utilisé ? | Conforme | details, dialog, input : composants du navigateur |
| 4.6 | Le service numérique utilise-t-il uniquement du contenu vidéo, audio et animé porteur d'informations ? | Conforme | Trois captures, une par geste difficile à décrire : inspecter, tester en petit écran, enregistrer et voir le résultat |
| 4.7 | Le service numérique opte-t-il pour les choix les plus sobres entre le texte, l'image, l'audio ou la vidéo, selon les besoins utilisateurs ? | Conforme | Du texte d'abord, trois schémas, et trois courtes captures facultatives |
| 4.8 | Le service numérique limite-t-il le nombre des polices de caractères téléchargées ? | Conforme | Deux polices, 44 Ko en tout, réduites aux caractères du français et hébergées avec la page |
| 4.9 | Le service numérique limite-t-il les requêtes serveur lors de la saisie utilisateur ? | Conforme | La recherche se fait dans la page, sans requête |
| 4.10 | Le service numérique informe-t-il l'utilisateur du format de saisie attendu, en évitant les requêtes serveur inutiles pour la soumission d'un formulaire ? | Sans objet | Aucun formulaire envoyé |
| 4.11 | Le service numérique informe-t-il l'utilisateur, avant le transfert, des poids et formats de fichier attendus ? | Sans objet | Aucun dépôt de fichier |
| 4.12 | Le service numérique indique-t-il à l'utilisateur que l'utilisation d'une fonctionnalité a des impacts environnementaux importants ? | Sans objet | Aucune fonctionnalité lourde |
| 4.13 | Le service numérique limite-t-il le recours aux notifications, tout en laissant la possibilité à l'utilisateur de les désactiver ? | Sans objet | Aucune notification |
| 4.14 | Le service numérique évite-t-il le recours à des procédés manipulatoires dans son interface utilisateur ? | Conforme | Aucun procédé manipulatoire |
| 4.15 | Le service numérique fournit-il à l'utilisateur un moyen de contrôle sur ses usages afin de suivre et de réduire les impacts environnementaux associés ? | Sans objet | Aucun usage à suivre |

### 5. Contenus

| Critère | Question | État | Constat |
|---|---|---|---|
| 5.1 | Le service numérique utilise-t-il un format de fichier adapté au contenu et au contexte de visualisation de chaque image ? | Conforme | SVG uniquement : le logo, 11 dessins et 3 schémas |
| 5.2 | Le service numérique propose-t-il des images dont le niveau de compression est adapté au contenu et au contexte de visualisation ? | Sans objet | Aucune photo |
| 5.3 | Le service numérique utilise-t-il, pour chaque vidéo, une définition adaptée au contenu et au contexte de visualisation ? | Conforme | 1024 px de large, pour une colonne de 704 px : le code reste lisible |
| 5.4 | Le service numérique propose-t-il des vidéos dont le mode de compression est efficace et adapté au contenu et au contexte de visualisation ? | Conforme | H.264 à 12 images par seconde, de 33 à 145 Ko par capture |
| 5.5 | Le service numérique propose-t-il un mode "écoute seule" pour ses vidéos ? | Sans objet | Captures sans son |
| 5.6 | Le service numérique propose-t-il des contenus audios dont le mode de compression est adapté au contenu et au contexte d'écoute ? | Sans objet | Ni vidéo, ni audio |
| 5.7 | Le service numérique utilise-t-il un format de fichier adapté au contenu et au contexte d'utilisation pour chaque document ? | Conforme | HTML pour lire, PDF pour imprimer |
| 5.8 | Le service numérique a-t-il une stratégie d'archivage et de suppression, automatique ou manuelle, des contenus obsolètes ou périmés ? | Conforme | Les anciens fichiers sont dans l'archive |

### 6. Frontend

| Critère | Question | État | Constat |
|---|---|---|---|
| 6.1 | Le service numérique s'astreint-il à un poids maximum et une limite de requête par écran ? | Conforme | 6 fichiers, 415 Ko, environ 150 Ko une fois compressés |
| 6.2 | Le service numérique utilise-t-il des mécanismes de mise en cache pour la totalité des contenus transférés dont il a le contrôle ? | Conforme | Dix minutes de cache, puis vérification : 0 octet si rien n'a changé |
| 6.3 | Le service numérique a-t-il mis en place des techniques de compression pour les ressources transférées dont il a le contrôle ? | Conforme | gzip mesuré sur le site en ligne |
| 6.4 | Le service numérique affiche-t-il majoritairement des images dont les dimensions d'origine correspondent aux dimensions du contexte d'affichage ? | Sans objet | Aucune photo |
| 6.5 | Le service numérique évite-t-il de déclencher le chargement de ressources et de contenus inutilisés pour chaque fonctionnalité ? | Conforme | Rien n'est chargé sans servir. Le PDF n'est téléchargé que sur demande |
| 6.6 | Le service numérique restreint-il l'usage des capteurs des terminaux utilisateurs au besoin du service ? | Sans objet | Aucun capteur |
| 6.7 | Le service numérique héberge-t-il toutes les ressources statiques transférées dont il est l'émetteur sur un même domaine ? | Conforme | Tout vient du même domaine |

### 7. Backend

| Critère | Question | État | Constat |
|---|---|---|---|
| 7.1 | Le service numérique a-t-il recours à un système de cache serveur pour les données les plus utilisées ? | Sans objet | Aucun traitement côté serveur |
| 7.2 | Le service numérique met-il en place des durées de conservation sur les données et documents en vue de leur suppression ou archivage passé ce délai ? | Sans objet | Aucun traitement côté serveur |
| 7.3 | Le service numérique informe-t-il l'utilisateur d'un traitement en cours en arrière-plan ? | Sans objet | Aucun traitement côté serveur |
| 7.4 | Le service numérique s'appuie-t-il sur un mécanisme de consensus qui minimise sa consommation de ressources ? | Sans objet | Aucun traitement côté serveur |

### 8. Hébergement

| Critère | Question | État | Constat |
|---|---|---|---|
| 8.1 | Le service numérique utilise-t-il un hébergement ayant une démarche de réduction de son empreinte environnementale ? | Non validé | GitHub Pages ne permet pas de le prouver, voir la partie 6 |
| 8.2 | Le service numérique utilise-t-il un hébergement qui fournit une politique de gestion durable des équipements ? | Non validé | GitHub Pages ne permet pas de le prouver, voir la partie 6 |
| 8.3 | Le service numérique utilise-t-il un hébergement dont le PUE (Power Usage Effectiveness) est minimisé ? | Non validé | GitHub Pages ne permet pas de le prouver, voir la partie 6 |
| 8.4 | Le service numérique utilise-t-il un hébergement dont son WUE (Water Usage Effectiveness) est minimisé ? | Non validé | GitHub Pages ne permet pas de le prouver, voir la partie 6 |
| 8.5 | Le service numérique utilise-t-il un hébergement dont l'origine de consommation d'électricité est documentée et majoritairement d'origine renouvelable ? | Non validé | GitHub Pages ne permet pas de le prouver, voir la partie 6 |
| 8.6 | Le service numérique utilise-t-il un hébergement dont la localisation géographique est cohérente avec ses activités et qui minimise son empreinte environnementale ? | Non validé | GitHub Pages ne permet pas de le prouver, voir la partie 6 |
| 8.7 | Le service numérique utilise-t-il un hébergement qui traite efficacement la chaleur produite par les serveurs ? | Non validé | GitHub Pages ne permet pas de le prouver, voir la partie 6 |
| 8.8 | Le service numérique héberge-t-il de façon distincte les données "chaudes" et "froides" ? | Sans objet | Aucune base de données ni calcul différé |
| 8.9 | Le service numérique duplique-t-il les données uniquement lorsque cela est nécessaire ? | Sans objet | Aucune base de données ni calcul différé |
| 8.10 | Le service numérique tient-il compte des contraintes externes pour minimiser l'impact environnemental des calculs et transferts de données asynchrones ? | Sans objet | Aucune base de données ni calcul différé |

### 9. Algorithmie

| Critère | Question | État | Constat |
|---|---|---|---|
| 9.1 | Le service numérique a-t-il interrogé la nécessité d'une phase d'entraînement pour éviter un usage non justifié et déraisonné ? | Sans objet | Le support n'embarque aucun modèle d'IA |
| 9.2 | Le service numérique utilise-t-il une phase d'apprentissage avec un niveau de complexité minimisé et proportionné à l'usage effectif du service ? | Sans objet | Le support n'embarque aucun modèle d'IA |
| 9.3 | Le service numérique a-t-il mis en place des mécanismes visant à limiter la quantité d'entraînement nécessaire à son fonctionnement ? | Sans objet | Le support n'embarque aucun modèle d'IA |
| 9.4 | Le service numérique limite-il la quantité de données utilisées pour la phase d'apprentissage au strict nécessaire ? | Sans objet | Le support n'embarque aucun modèle d'IA |
| 9.5 | Le service numérique optimise-t-il l'occurrence de mise à jour et de réentraînement des modèles en fonction de ses besoins et des cibles utilisatrices ? | Sans objet | Le support n'embarque aucun modèle d'IA |
| 9.6 | Le service numérique utilise-t-il des techniques de compression pour les modèles utilisés lors de la phase d'entraînement ? | Sans objet | Le support n'embarque aucun modèle d'IA |
| 9.7 | Le service numérique utilise-t-il une stratégie d'inférence optimisée en termes de consommation de ressources et des cibles utilisatrices ? | Sans objet | Le support n'embarque aucun modèle d'IA |

## 9. Sources

- [RGAA 4.1.2](https://accessibilite.numerique.gouv.fr/), la version en vigueur
- [RGAA 5, version bêta](https://rgaa5.accessibilite.numerique.gouv.fr/)
- [RGESN 2024](https://ecoresponsable.numerique.gouv.fr/publications/referentiel-general-ecoconception/)
- [HTTPS sur GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
- [Données enregistrées par GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [Adresses IPv6 de GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Bilan environnemental 2025 de Fastly, présentation](https://www.fastly.com/blog/fastlys-2025-sustainability-report-running-decarbonization-marathon) et [rapport complet](https://investors.fastly.com/static-files/f978f9d2-b38f-49ef-9797-cc8a5174895d), dont nous n'avons lu qu'un extrait

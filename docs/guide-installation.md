# Préparer votre ordinateur avant le jour 1

Comptez 20 à 30 minutes, chez vous, avec une bonne connexion. On commence à écrire du code dès l'après-midi du jour 1 : si votre ordinateur est prêt, vous aurez tout ce temps pour votre page.

**Votre ordinateur refuse les installations ?** C'est fréquent sur un ordinateur d'entreprise ou prêté par une école. Passez directement à la [solution sans rien installer](#travailler-sans-rien-installer) : elle suffit pour les deux journées et pour le projet.

**Ça bloque ailleurs ?** N'y passez pas la soirée. Faites une capture de ce qui s'affiche et regardez la partie [Si ça coince](#si-ça-coince). Si ça ne suffit pas, venez avec la capture : on a prévu un moment à la fin de la première matinée pour vérifier les ordinateurs. Essayez même si vous n'êtes pas sûr de vous : le jour 1, un seul ordinateur prêt par binôme suffira.

## Ce qu'il vous faut

- Un ordinateur portable et son chargeur, les deux jours. Mac, Windows ou Linux, tout convient.
- Le mot de passe de votre session.
- Environ 500 Mo de libre.

On utilise un navigateur (Chrome), un éditeur de code (VS Code) et une extension de VS Code (Live Server). Tout est gratuit.

## Étape 1 - Chrome

Chrome contient des outils pour regarder comment une page est faite : les DevTools. Brave et Edge ont les mêmes et conviennent aussi. Gardez Safari et Firefox pour tester vos pages.

1. Installez Chrome depuis https://www.google.com/chrome/ si vous ne l'avez pas.
2. Ouvrez n'importe quel site, puis ouvrez les DevTools :
   - sur Windows, la touche **F12**. Si elle change le son ou la luminosité, essayez **Fn + F12**, ou **Ctrl + Maj + I** ;
   - sur Mac, **Cmd + Option + I**.
3. Un panneau s'ouvre sur le côté ou en bas. Refermez-le avec les mêmes touches. C'est tout pour l'instant.

## Étape 2 - VS Code

VS Code est l'éditeur de code le plus utilisé. Il est le même sur Mac et sur Windows.

### Sur Mac

1. Allez sur https://code.visualstudio.com/ et cliquez sur **Download for Mac**. Si on vous demande de choisir, prenez **Universal**.
2. Ouvrez le fichier téléchargé (`.dmg` ou `.zip`). Vous voyez l'application **Visual Studio Code**.
3. **Glissez-la dans le dossier Applications.** Si vous la lancez depuis Téléchargements, elle ne se mettra pas bien à jour, et vous risquez de la supprimer en faisant du rangement.
4. Ouvrez-la avec Cmd + Espace, puis tapez "Visual Studio Code". La première fois, le Mac demande si vous voulez ouvrir une application venue d'Internet : cliquez sur **Ouvrir**.

**Votre Mac est géré par une entreprise et demande un mot de passe d'administrateur ?** Demandez au service informatique d'installer VS Code, ou prenez la [solution sans rien installer](#travailler-sans-rien-installer). N'essayez pas de contourner les protections.

### Sur Windows

1. Allez sur https://code.visualstudio.com/ et cliquez sur **Download for Windows**. Vous récupérez un fichier dont le nom commence par `VSCodeUserSetup`. Cette version s'installe seulement pour vous et ne demande pas de mot de passe d'administrateur.
2. Lancez-le. Si une fenêtre bleue "Windows a protégé votre ordinateur" apparaît, vérifiez que le fichier vient bien de code.visualstudio.com, puis cliquez sur **Informations complémentaires** et **Exécuter quand même**.
3. Acceptez la licence et gardez le dossier proposé. À l'écran des tâches supplémentaires, cochez trois cases : les deux lignes "Ajouter l'action Ouvrir avec Code" et la ligne "Ajouter à PATH".
4. Terminez et lancez VS Code.

### Au premier lancement

- **La langue.** VS Code est en anglais. Pour le passer en français : **Ctrl + Maj + P** (Windows) ou **Cmd + Maj + P** (Mac), tapez `display language`, choisissez "Configure Display Language", puis "Français". VS Code redémarre. L'anglais convient aussi très bien.
- **L'assistant IA intégré.** VS Code peut vous proposer de vous connecter à un assistant qui écrit du code à votre place. Passez cette étape : le jour 1, c'est vous qui écrivez.

## Étape 3 - Les extensions

Une extension ajoute une fonction à VS Code. Une seule est indispensable.

| Extension | Auteur | À quoi elle sert | |
|---|---|---|---|
| **Live Server** | Ritwick Dey | affiche votre page dans le navigateur et la recharge quand vous enregistrez | indispensable |
| **Prettier - Code formatter** | Prettier | remet votre code en ordre quand vous enregistrez | conseillée |
| **Auto Rename Tag** | Jun Han | quand vous renommez une balise ouvrante, la balise fermante suit | si vous voulez |

1. Dans VS Code, cliquez sur l'icône **Extensions** à gauche (quatre carrés), ou faites **Ctrl + Maj + X** (Windows) ou **Cmd + Maj + X** (Mac).
2. Tapez le nom de l'extension, vérifiez l'auteur, puis cliquez sur **Install**. Plusieurs extensions s'appellent "Live Server" : prenez celle de Ritwick Dey.

**Pour que Prettier travaille quand vous enregistrez** : ouvrez les réglages avec **Ctrl + virgule** (Windows) ou **Cmd + virgule** (Mac).

1. Cherchez `format on save` et cochez la case.
2. Cherchez `default formatter` et choisissez Prettier dans la liste.

Si vous hésitez, laissez tomber ce réglage : on le fera ensemble.

## Étape 4 - Vérifier que tout marche

Vous allez faire en petit ce que vous ferez en atelier.

1. Sur votre Bureau, créez un dossier `test-devweb`, en minuscules, sans espace ni accent.
2. Dans VS Code, ouvrez ce dossier : menu **File > Open Folder** (Fichier > Ouvrir le dossier). Ouvrez toujours le dossier, pas un fichier seul : Live Server en a besoin. Si VS Code demande si vous faites confiance aux auteurs, répondez oui.
3. Dans le panneau de gauche, passez la souris sur le nom du dossier et cliquez sur l'icône **Nouveau fichier**. Appelez-le `index.html`.
4. Dans ce fichier vide, tapez `!` puis la touche **Tab**. VS Code écrit le début d'une page.
5. Sur la deuxième ligne, remplacez `lang="en"` par `lang="fr"`. Un lecteur d'écran saura ainsi que la page est en français.
6. Entre `<body>` et `</body>`, écrivez : `<h1>Mon ordinateur est prêt</h1>`
7. Enregistrez avec **Ctrl + S** (Windows) ou **Cmd + S** (Mac).
8. Faites un **clic droit** dans le fichier et choisissez **Open with Live Server**. Le navigateur s'ouvre à une adresse comme `http://127.0.0.1:5500` et affiche votre phrase en gros.
9. Revenez dans VS Code, changez la phrase, enregistrez. La page change toute seule.

Si le point 9 marche, tout est en place. Cochez pour ne rien oublier :

- [ ] Les DevTools s'ouvrent dans Chrome
- [ ] VS Code se lance
- [ ] `!` puis Tab écrit le début d'une page
- [ ] La page s'ouvre avec Live Server et change quand j'enregistre

### Les symboles du code sur votre clavier

Avec un clavier AZERTY, certains symboles sont bien cachés. Sur Windows, maintenez la touche **AltGr**, à droite de la barre d'espace.

| Symbole | Windows | Mac |
|---|---|---|
| `{` et `}` | AltGr + 4 et AltGr + = | Option + ( et Option + ) |
| `[` et `]` | AltGr + 5 et AltGr + ) | Option + Maj + ( et Option + Maj + ) |
| `#` | AltGr + 3 | Maj + @ |
| `<` et `>` | la touche à gauche du W, avec Maj pour `>` | la touche à gauche du W, avec Maj pour `>` |
| `/` | Maj + : | Maj + : |

Quand vous tapez `{`, VS Code ajoute `}` tout seul. Pareil pour les parenthèses et les guillemets.

## Étape 5 - Un assistant IA (facultatif, 2 minutes)

Pendant le cours, vous demanderez à une IA d'expliquer une notion, de relire votre code, puis de construire un petit composant. La version gratuite de n'importe quel assistant suffit : Claude, ChatGPT, Gemini ou un autre.

- Si vous en utilisez un, vérifiez que vous arrivez à vous connecter depuis votre ordinateur.
- Si vous ne voulez pas créer de compte, celui de votre binôme suffit. Vous pouvez aussi faire tous les ateliers avec une réponse d'exemple que je vous donnerai.
- N'y collez jamais de nom, d'adresse, de mot de passe ou de document confidentiel, par exemple de votre alternance.

## Pendant la semaine : trois problèmes du quotidien

Votre projet partira d'un problème que vous avez vraiment vécu. Pendant une semaine, notez-en trois dans votre téléphone : le train raté, les comptes de la coloc, le créneau de sport introuvable. Une ligne suffit pour chacun, avec ce que ça vous a fait. Vous choisirez avec votre binôme le jour 1.

Vous pouvez aussi lire [l'énoncé du projet](../exercices/landing-page/README.md) et le chapitre 4 du [support](https://tonyeight.github.io/efrei-m1-ux-devweb/), qui montre VS Code et les DevTools plus en détail.

## Travailler sans rien installer

Il vous faut seulement Chrome ou Edge. Safari et Firefox ne permettent pas d'ouvrir un dossier de cette façon.

1. Ouvrez https://vscode.dev : c'est VS Code dans un onglet.
2. Cliquez sur **Open Folder** et choisissez un dossier de votre ordinateur. Le navigateur demande l'autorisation d'y accéder : acceptez. Vous créez et modifiez vos fichiers comme dans VS Code.
3. Pour voir votre page, double-cliquez sur `index.html` dans l'Explorateur de fichiers ou le Finder. Elle s'ouvre dans le navigateur, avec son style.
4. Après chaque enregistrement, rechargez la page : **F5** (ou **Fn + F5**) sur Windows, **Cmd + R** sur Mac. Live Server le ferait à votre place, c'est la seule différence.

Si votre ordinateur refuse aussi ce site, travaillez sur celui de votre binôme et gardez une copie du dossier.

## Si ça coince

**Mac : "impossible d'ouvrir l'application", ou l'application est "endommagée".** Supprimez-la et téléchargez-la à nouveau depuis code.visualstudio.com. Si le message revient, ouvrez Réglages système > Confidentialité et sécurité, descendez jusqu'à la ligne qui parle de VS Code et cliquez sur **Ouvrir quand même**.

**Mac : je ne retrouve plus VS Code.** Il est sans doute resté dans Téléchargements. Glissez-le dans Applications et relancez-le.

**Windows : on me demande un mot de passe d'administrateur.** Vous avez la version "System". Sur la page de téléchargement de VS Code, choisissez **User Installer**.

**"Open with Live Server" n'apparaît pas dans le clic droit.** L'extension n'est pas installée, ou vous avez ouvert le fichier seul au lieu du dossier (File > Open Folder). Si les deux sont bons, fermez VS Code et relancez-le.

**Windows : le pare-feu demande une autorisation pour "Code".** Acceptez pour les réseaux privés. Live Server fait tourner un petit serveur sur votre machine, c'est normal.

**Le navigateur dit "impossible d'accéder au site".** Regardez en bas à droite de VS Code. S'il est écrit "Go Live", cliquez dessus. S'il est écrit "Port : 5500", tapez `http://localhost:5500` dans la barre d'adresse.

**Mon fichier s'appelle `index.html.txt`.** Windows cache la fin des noms de fichiers. Dans l'Explorateur : Affichage > Afficher > **Extensions de noms de fichiers**. Renommez ensuite le fichier en `index.html`. Faites ce réglage dès maintenant, même si tout va bien.

## Les pièges les plus fréquents en atelier

| Ce que vous voyez | La cause probable | Ce qu'il faut faire |
|---|---|---|
| Rien ne change à l'écran | Le fichier n'est pas enregistré : il y a un rond à côté de son nom dans VS Code | Ctrl ou Cmd + S |
| Une modification du CSS ne s'affiche toujours pas | Le navigateur a gardé l'ancienne version | Ctrl + Maj + R (Cmd + Maj + R sur Mac), ou cocher "Disable cache" dans Network |
| La page n'a aucun style | Le chemin ou le nom du fichier CSS est faux | Chercher une ligne rouge dans Network |
| La page a son style mais ne se recharge pas toute seule | Vous l'avez ouverte par un double-clic : l'adresse commence par `file://` | L'ouvrir avec Live Server, ou recharger à la main |
| Live Server affiche une liste de fichiers, ou une autre page | Ce n'est pas le bon dossier qui est ouvert | File > Open Folder, puis le dossier qui contient `index.html` |
| Une ligne de CSS ne marche pas, et la suivante non plus | Il manque un point-virgule à la fin de la première | L'ajouter |
| Une grande partie du CSS ne marche plus | Il manque une accolade `}`. Tout ce qui suit peut être ignoré | Partir de la dernière règle qui marche et vérifier la suivante |
| Une classe ne prend pas son style, alors que le nom est bon | Les guillemets viennent de Word ou de Notion et sont penchés | Les retaper dans VS Code : `class="carte"` |
| Les accents sont remplacés par des signes bizarres | Il manque `<meta charset="UTF-8">` dans le `<head>` | La remettre |
| Une image s'affiche chez vous et pas en ligne | Une majuscule, un espace ou un accent dans son nom | Renommer en minuscules, avec des tirets, dans le dossier et dans le HTML |
| Les couleurs ne sont pas celles que vous avez mises | Votre ordinateur est en mode sombre | Changer de mode, ou choisir le mode clair dans les DevTools (menu Rendering) |
| La police est celle de l'appareil | Le fichier de police n'est pas trouvé | Revoir la [recette 11 du kit](../exercices/landing-page/kit-patterns.md#recette-11---la-police) |
| Le code a bougé tout seul | Prettier l'a remis en ordre à l'enregistrement | Rien, c'est normal |
| L'adresse finit par 5501 au lieu de 5500 | Live Server tourne déjà dans une autre fenêtre | Garder cette adresse, ou fermer l'autre fenêtre |

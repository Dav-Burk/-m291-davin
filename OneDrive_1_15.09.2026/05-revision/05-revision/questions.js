/* Questions de l'application de révision, ICT 291.
   Fichier produit par outils/scripts/generer-revision.py : ne pas le modifier à la main. */
window.QUESTIONS_REVISION = [
  {
    "id": "s01",
    "numero": 1,
    "titre": "GitHub : dépôt, commit, clone",
    "questions": [
      {
        "id": "s01-1",
        "question": "Qu'est-ce qu'un commit ?",
        "options": [
          "Une copie de sauvegarde que GitHub fait tout seul, toutes les heures, sans rien vous demander.",
          "L'adresse publique où tout le monde peut voir le site, une fois publié.",
          "Une version nommée du projet, avec un message qui dit ce qui a changé.",
          "Un fichier qui liste tous les fichiers du dépôt, mis à jour par GitHub."
        ],
        "bonne": 2,
        "explication": "Un commit enregistre l'état du projet à un moment donné, avec un message écrit par vous ; on peut y revenir plus tard. Il ne se fait jamais tout seul : c'est vous qui le décidez. L'adresse publique est celle de GitHub Pages, et la liste des fichiers est simplement le contenu du dépôt (le dossier du projet sur GitHub)."
      },
      {
        "id": "s01-2",
        "question": "Vous avez fait un commit dans VS Code, mais vous n'avez pas encore cliqué sur « Synchroniser ». Où se trouve cette version ?",
        "options": [
          "Seulement sur votre ordinateur.",
          "Sur GitHub, visible par tout le monde.",
          "Nulle part : le commit est perdu si on ne synchronise pas tout de suite.",
          "Sur GitHub, mais visible seulement par vous."
        ],
        "bonne": 0,
        "explication": "Le projet vit à deux endroits : en local (sur votre ordinateur) et à distance (sur GitHub). Le commit est d'abord rangé en local ; il part sur GitHub quand vous synchronisez, ce qu'on appelle aussi un push (envoi). Il n'est pas perdu pour autant : il attend sur votre ordinateur jusqu'au prochain envoi."
      },
      {
        "id": "s01-3",
        "question": "À quoi sert le clone d'un dépôt ?",
        "options": [
          "À créer sur GitHub un deuxième dépôt, indépendant du premier, pour travailler sans risque.",
          "À publier le site à une adresse publique, que tout le monde peut ouvrir.",
          "À effacer l'historique du dépôt pour repartir de zéro avec un projet propre.",
          "À obtenir sur votre ordinateur une copie du dépôt qui reste reliée à GitHub."
        ],
        "bonne": 3,
        "explication": "Cloner, c'est télécharger le dépôt (le dossier du projet sur GitHub) avec tout son historique, en gardant le lien avec GitHub pour envoyer vos commits ensuite. Un nouveau dépôt indépendant se crée autrement, la publication passe par GitHub Pages, et le clone n'efface rien."
      },
      {
        "id": "s01-4",
        "question": "Le fichier `README.md` de votre dépôt est écrit en Markdown. Qu'est-ce que cela veut dire ?",
        "options": [
          "Un fichier de traitement de texte, comme un document Word, qu'il faut ouvrir avec Word pour le lire.",
          "Du texte simple avec quelques signes, comme `#` pour un titre, que GitHub met en forme.",
          "Un langage de programmation qui fait marcher le site.",
          "Un format d'image qui s'affiche en haut du dépôt."
        ],
        "bonne": 1,
        "explication": "Markdown est une façon d'écrire du texte mis en forme avec des signes simples : `#` pour un titre, `-` pour une liste, `**` pour du gras. Le fichier reste du texte lisible dans n'importe quel éditeur, et GitHub l'affiche joliment sous la liste des fichiers. Ce n'est ni un format Word, ni un programme, ni une image."
      }
    ]
  },
  {
    "id": "s02",
    "numero": 2,
    "titre": "L'écosystème IA : tokens, quotas, prompts",
    "questions": [
      {
        "id": "s02-1",
        "question": "Pour une IA de discussion, qu'est-ce qu'un token ?",
        "options": [
          "Le mot de passe de votre compte, que l'IA vous redemande à chaque nouvelle connexion.",
          "Un petit morceau de texte, souvent un mot ou un bout de mot, que l'IA compte.",
          "Une pièce payante qu'il faut acheter avant chaque question.",
          "Le nombre de questions que vous pouvez poser par jour, fixé par chaque outil d'IA gratuit."
        ],
        "bonne": 1,
        "explication": "L'IA découpe le texte en tokens et compte ceux qu'elle lit et ceux qu'elle écrit ; un long texte consomme donc plus qu'une courte question. Ce n'est pas un mot de passe. Ce n'est pas non plus une pièce à acheter ni un nombre de questions, même si les limites des offres gratuites se calculent souvent avec eux."
      },
      {
        "id": "s02-2",
        "question": "Une conversation avec une IA devient très longue, et l'IA semble oublier ce que vous aviez précisé au début. Quelle est l'explication la plus probable ?",
        "options": [
          "L'IA se fâche quand on lui pose trop de questions.",
          "Votre ordinateur n'a plus de place sur le disque.",
          "L'IA efface volontairement vos premières consignes pour gagner du temps et répondre plus vite.",
          "La fenêtre de contexte est pleine : l'IA ne prend en compte qu'une quantité limitée de texte."
        ],
        "bonne": 3,
        "explication": "La fenêtre de contexte est la quantité de texte, comptée en tokens (petits morceaux de texte), que l'IA peut lire en même temps. Quand elle est dépassée, le début de la conversation n'est plus pris en compte ; on repart alors d'une nouvelle discussion avec un résumé. L'IA n'a pas d'humeur, et votre disque n'y est pour rien."
      },
      {
        "id": "s02-3",
        "question": "Le quota gratuit de votre outil d'IA est épuisé au milieu d'un exercice. Que dit la règle du cours ?",
        "options": [
          "Vous passez à un autre outil gratuit, avec le même prompt.",
          "Vous prenez un abonnement payant pour finir l'exercice à temps, sans changer d'outil.",
          "Vous arrêtez l'exercice jusqu'à la semaine suivante.",
          "Vous créez un deuxième compte sur le même outil pour retrouver un quota neuf."
        ],
        "bonne": 0,
        "explication": "Un quota est la quantité d'utilisation qu'une offre gratuite permet sur une période. Le cours fonctionne sans aucun frais : quand un quota est épuisé, on change d'outil gratuit et on reprend le même prompt (la demande écrite à l'IA). Payer est exclu par la règle du cours, attendre une semaine fait perdre le travail en classe, et multiplier les comptes contourne les conditions de l'outil."
      },
      {
        "id": "s02-4",
        "question": "Lequel de ces prompts a le plus de chances de donner un code que vous pouvez utiliser tel quel ?",
        "options": [
          "« Fais-moi un joli bouton moderne pour mon site, avec de belles couleurs et une animation sympa, merci. »",
          "« Écris tout le site de lieux, avec la page d'accueil, la recherche, le formulaire et le design, en un seul message. »",
          "« Page de lieux pour apprentis : bouton \"Voir le lieu\", HTML et CSS seuls, sans bibliothèque, un seul bloc de code. »",
          "« Écris un bouton HTML pour mon site, n'importe lequel, je l'adapterai ensuite moi-même si besoin, merci beaucoup. »"
        ],
        "bonne": 2,
        "explication": "Un prompt (la demande écrite à l'IA) efficace donne le contexte, le contenu voulu, ce qu'il ne faut pas faire et la forme de la réponse. Les trois autres laissent l'IA deviner : elle risque d'ajouter une bibliothèque, du texte inutile ou un style sans rapport avec votre page."
      }
    ]
  },
  {
    "id": "s03",
    "numero": 3,
    "titre": "Lire du code avant de le croire",
    "questions": [
      {
        "id": "s03-1",
        "question": "En JavaScript, à quoi sert une variable ?",
        "options": [
          "À afficher un message rouge dans la console quand le script s'arrête.",
          "À relier la page HTML au fichier CSS de la mise en page.",
          "À garder une valeur sous un nom.",
          "À figer une valeur une fois pour toutes, pour qu'aucune ligne ne la change plus."
        ],
        "bonne": 2,
        "explication": "Une variable est une boîte qui porte un nom et contient une valeur : un texte, un nombre. On lit la valeur avec ce nom, et on peut ranger une nouvelle valeur dedans : après `let prix = 4;` puis `prix = prix + 2;`, `prix` contient 6. Les messages rouges de la console sont des erreurs, et le lien vers le CSS est une balise `<link>` dans le HTML. Une variable créée avec `let` peut changer autant de fois que le script le demande."
      },
      {
        "id": "s03-2",
        "question": "La console montre qu'une variable change à chaque clic, mais la page affiche toujours la même valeur. Quelle est la cause la plus probable ?",
        "options": [
          "Le navigateur a caché une erreur rouge.",
          "Aucune instruction n'écrit la nouvelle valeur dans une balise de la page.",
          "Le bouton a besoin d'un deuxième écouteur de clic.",
          "La page doit être rechargée après chaque clic."
        ],
        "bonne": 1,
        "explication": "Une variable (une boîte nommée qui contient une valeur) vit en mémoire ; changer sa valeur ne change rien à ce que la page affiche. Pour que l'écran suive, une instruction doit écrire la valeur dans une balise, par exemple avec `textContent`. Une erreur s'afficherait en rouge dans la console, un deuxième écouteur (la ligne qui attend le clic) ferait compter double, et recharger la page remet tout à zéro."
      },
      {
        "id": "s03-3",
        "question": "Votre script ne fait rien. Vous ouvrez la console (F12) et voyez une ligne rouge. Qu'est-ce qu'elle vous apprend en premier ?",
        "options": [
          "La liste de tous les fichiers du projet, dans l'ordre où le navigateur les a ouverts.",
          "Que l'ordinateur a un virus.",
          "La correction exacte à recopier, trouvée par le navigateur en lisant votre code.",
          "Le message d'erreur, avec le fichier et la ligne."
        ],
        "bonne": 3,
        "explication": "La console est l'onglet des outils de développement (ouverts avec F12) où le navigateur écrit ses messages. Une erreur s'y affiche en rouge avec un message et un lien vers le fichier et la ligne : c'est là qu'on commence à chercher. Elle ne liste pas le projet, ne parle pas de virus, et ne donne pas la correction : elle dit où et quoi, à vous de comprendre pourquoi."
      },
      {
        "id": "s03-4",
        "question": "Pourquoi une valeur écrite entre guillemets, comme `\"10\"`, peut-elle fausser un calcul en JavaScript ?",
        "options": [
          "C'est un texte : le `+` colle au lieu d'additionner.",
          "Les guillemets rendent la valeur invisible pour le navigateur.",
          "JavaScript arrondit les valeurs entre guillemets avant de calculer.",
          "Ce n'est jamais un problème : JavaScript devine qu'il s'agit d'un nombre."
        ],
        "bonne": 0,
        "explication": "Entre guillemets, une valeur est un texte (une chaîne), même si elle ne contient que des chiffres. Avec un texte, `+` fait une concaténation (il colle bout à bout) : `\"10\" + 5` donne `\"105\"`. Le navigateur voit très bien la valeur, n'arrondit rien, et ne devine pas : c'est pourquoi ce bug ne produit aucun message d'erreur."
      }
    ]
  },
  {
    "id": "s04",
    "numero": 4,
    "titre": "Juger une page avec des critères",
    "questions": [
      {
        "id": "s04-1",
        "question": "Quelle phrase décrit le mieux la différence entre UX et UI ?",
        "options": [
          "L'UX concerne les applications installées sur un téléphone, l'UI les sites ouverts dans un navigateur.",
          "L'UI est le code de la page, l'UX est le texte qu'elle contient.",
          "Ce sont deux mots pour la même chose, l'un anglais, l'autre français.",
          "L'UI se voit ; l'UX, c'est ce que la personne réussit à faire."
        ],
        "bonne": 3,
        "explication": "UI (interface utilisateur) désigne les boutons, couleurs, textes et mises en page ; UX (expérience utilisateur) désigne le vécu de la personne : comprend-elle, trouve-t-elle, réussit-elle sa tâche. Une page peut être belle et pourtant pénible à utiliser. Les deux notions existent sur tous les écrans, et ni l'une ni l'autre ne se résume au code ou au texte."
      },
      {
        "id": "s04-2",
        "question": "Laquelle de ces phrases est un constat utilisable, au sens du cours ?",
        "options": [
          "« La page est moche, il faut tout refaire. »",
          "« Lisibilité : le texte fait 11 px, gris clair. Proposition : 16 px, gris foncé. »",
          "« J'aime bien le bleu du menu. »",
          "« Accessibilité : à améliorer. »"
        ],
        "bonne": 1,
        "explication": "Un constat a trois parties : le critère jugé, une preuve que tout le monde peut voir ou mesurer, et une proposition qu'on peut vérifier ensuite. « Moche » et « j'aime bien » sont des goûts, sans preuve. « À améliorer » nomme un critère mais ne dit ni ce qui ne va pas ni quoi changer."
      },
      {
        "id": "s04-3",
        "question": "Sur téléphone, quelle taille viser pour un bouton qu'on touche du doigt ?",
        "options": [
          "12 × 12 pixels, pour laisser de la place au texte.",
          "Exactement la taille du texte qu'il contient, sans marge autour.",
          "Au moins 24 × 24 pixels, et 44 × 44 si possible.",
          "Au moins 200 pixels de large, quel que soit l'écran, pour que personne ne le rate jamais."
        ],
        "bonne": 2,
        "explication": "Une cible tactile est la zone qu'on touche pour activer un bouton ou un lien. Les règles d'accessibilité du W3C demandent au moins 24 × 24 pixels (critère 2.5.8, niveau AA) et recommandent 44 × 44 (critère 2.5.5, niveau AAA). Plus petit, on rate ou on touche le voisin ; un bouton de 200 pixels de large déborde des petits écrans."
      },
      {
        "id": "s04-4",
        "question": "Dans le pitch de votre application, comment écrire la tâche principale ?",
        "options": [
          "La liste de toutes les fonctions prévues, du compte utilisateur au paiement en ligne.",
          "Le nom de l'application et sa couleur principale, pour lancer un premier design.",
          "Une seule action, avec un verbe : « trouver un lieu calme ouvert ce soir ».",
          "« Pour tout le monde. »"
        ],
        "bonne": 2,
        "explication": "La tâche principale est la chose que la personne vient faire. Une seule, avec un verbe, sinon l'application devient trop vaste pour un semestre. Une liste de fonctions, une couleur ou « pour tout le monde » ne disent pas ce que la personne cherche ; le compte et le paiement sont d'ailleurs exclus du projet."
      }
    ]
  },
  {
    "id": "s05",
    "numero": 5,
    "titre": "Persona, user flow et brief",
    "questions": [
      {
        "id": "s05-1",
        "question": "Dans une persona, lequel de ces faits est utile au design ?",
        "options": [
          "« Elle adore les chats et regarde des séries le week-end avec ses amies. »",
          "« Elle cherche sur son téléphone, d'une seule main, à la sortie du métro. »",
          "« Elle a entre 16 et 80 ans. »",
          "« Elle aime les belles applications. »"
        ],
        "bonne": 1,
        "explication": "Un fait est utile s'il décide quelque chose à l'écran. « D'une seule main, sur téléphone » donne une décision : le bouton principal en bas, une cible tactile assez grande. Les chats et les séries ne changent aucun écran. « De 16 à 80 ans » ne permet de trancher aucun choix, et « belles applications » ne dit pas quoi faire."
      },
      {
        "id": "s05-2",
        "question": "Dans le cours, que doit dire chaque étape d'un user flow ?",
        "options": [
          "Le nom du fichier HTML de l'écran.",
          "La couleur et la police de l'écran.",
          "L'humeur de la persona à ce moment.",
          "Ce que la persona voit, ce qu'elle touche, et ce que l'écran répond."
        ],
        "bonne": 3,
        "explication": "Un user flow est la suite des étapes, écran après écran, pour une tâche. À chaque étape, trois colonnes : ce qu'on voit, ce qu'on touche, ce que l'écran répond. Si la troisième colonne est vide, la persona ne sait pas si ça a marché. Il n'y a encore ni fichier ni code, et les couleurs arrivent en semaine 7."
      },
      {
        "id": "s05-3",
        "question": "Vous suivez un user flow du doigt. Sur la fiche d'un lieu, aucun bouton ne permet de revenir à la liste ni d'aller plus loin. Comment appelle-t-on ce défaut ?",
        "options": [
          "Une impasse.",
          "Une variante d'échec, puisque la tâche ne peut pas aboutir et qu'un message devrait l'expliquer.",
          "Une fin réussie.",
          "Une étape en trop."
        ],
        "bonne": 0,
        "explication": "Une impasse est un écran d'où l'on ne peut ni avancer ni revenir. La persona reste bloquée, même si l'écran est beau. Une variante d'échec, c'est autre chose : un écran prévu qui dit pourquoi la tâche n'aboutit pas et propose une suite. Le défaut se corrige maintenant, sur papier, avant le premier wireframe."
      },
      {
        "id": "s05-4",
        "question": "Vous donnez votre brief à l'IA pour le tester. Quel prompt suit la méthode du cours ?",
        "options": [
          "« Améliore mon brief et rends-le plus professionnel. »",
          "« Écris le brief complet de mon application à partir de mon pitch, avec tous les écrans et une palette. »",
          "« Ne rédige rien. Rends les questions qui te manquent pour dessiner chaque écran. »",
          "« Dis-moi si mon brief est bon, et donne-lui une note sur dix avec un commentaire. »"
        ],
        "bonne": 2,
        "explication": "Le brief est votre document : l'IA le lit, elle ne l'écrit pas. En lui demandant ses questions, vous voyez les trous (combien de cartes, comment revenir, que dire s'il n'y a aucun résultat) et vous y répondez avec vos mots. « Améliore » ou « écris » lui fait inventer à votre place ; « est-ce bon » donne une opinion sans rien de précis à corriger."
      }
    ]
  },
  {
    "id": "s06",
    "numero": 6,
    "titre": "Le plan de l'écran, avant ses couleurs",
    "questions": [
      {
        "id": "s06-1",
        "question": "Vous dessinez le wireframe d'un écran. D'où vient chaque boîte que vous dessinez ?",
        "options": [
          "Des applications connues que la persona utilise déjà, pour qu'elle retrouve ses habitudes.",
          "De ce qui rend l'écran plus joli.",
          "D'une ligne de la partie « Contenu de chaque écran » du brief.",
          "De la première proposition de l'IA, quand elle a déjà dessiné l'écran en couleurs."
        ],
        "bonne": 2,
        "explication": "Un wireframe est le plan d'un écran, en boîtes et en mots. Chaque élément « On y voit » et « On peut y faire » du brief devient une boîte, dans l'ordre où la persona en a besoin. Une boîte qui ne vient pas du brief n'a rien à faire sur le plan, ou bien il faut l'ajouter au brief. Copier d'autres applications ajoute souvent un compte ou un carrousel que le brief interdit."
      },
      {
        "id": "s06-2",
        "question": "Sur un cadre de téléphone de 10,5 cm (environ 390 px), quelle hauteur visez-vous au moins pour le bouton principal ?",
        "options": [
          "Environ 1,2 cm, soit 44 px.",
          "Environ 3 mm, la hauteur d'une ligne de texte.",
          "La moitié de l'écran, pour être sûr de ne pas le rater.",
          "Peu importe, la taille se décidera quand on codera la page en semaine 9."
        ],
        "bonne": 0,
        "explication": "Sur ce cadre, 1 cm vaut environ 37 px. Le cours vise 44 px pour un bouton principal, soit environ 1,2 cm, et demande au moins 24 px (environ 7 mm) pour toute autre cible. 3 mm ferait moins de 24 px : le pouce le rate. La moitié de l'écran ne laisse plus de place au reste, et une taille oubliée sur le plan l'est souvent aussi dans le code."
      },
      {
        "id": "s06-3",
        "question": "Sur le plan d'un écran de téléphone tenu d'une main, où placez-vous le bouton principal (hors retour et cartes) ?",
        "options": [
          "En haut à droite, comme sur un ordinateur.",
          "Juste à côté du bouton « Supprimer ».",
          "Dans le coin en haut à gauche, sous le logo de l'application.",
          "Dans la moitié basse, à portée du pouce."
        ],
        "bonne": 3,
        "explication": "Quand on tient le téléphone d'une main, le pouce atteint facilement la moitié basse de l'écran : c'est la zone du pouce. Le haut demande de changer de prise. Une action qu'on regrette, comme « Supprimer », ne se place pas à côté du bouton principal, pour éviter de toucher la mauvaise."
      },
      {
        "id": "s06-4",
        "question": "Vous redessinez votre écran principal pour un écran large. Qu'est-ce qui doit rester pareil que sur le téléphone ?",
        "options": [
          "Le nombre de colonnes de cartes.",
          "Les blocs, leur ordre et leurs mots.",
          "La largeur du contenu, qui doit occuper tout l'écran.",
          "Rien : un écran large est une autre application, avec ses propres blocs et un menu en plus."
        ],
        "bonne": 1,
        "explication": "Entre le téléphone et l'écran large, seule la disposition change : les cartes passent sur deux ou trois colonnes, la recherche et le filtre se mettent sur une ligne, le contenu reste centré avec une largeur limitée. Les blocs, leur ordre et les mots ne changent pas. Sinon, vous coderiez deux applications au lieu d'une."
      }
    ]
  },
  {
    "id": "s07",
    "numero": 7,
    "titre": "Trois directions visuelles, un choix argumenté",
    "questions": [
      {
        "id": "s07-1",
        "question": "Deux maquettes de la même liste ont la même police, les mêmes coins et les mêmes espaces ; seules les couleurs changent. Combien de directions visuelles avez-vous ?",
        "options": [
          "Deux, puisque l'impression n'est pas la même.",
          "Une seule, dans deux teintes.",
          "Trois, si l'on compte aussi le wireframe.",
          "Aucune tant que le code n'est pas écrit à la main."
        ],
        "bonne": 1,
        "explication": "Une direction visuelle est un ensemble de choix qui vont ensemble : les couleurs, la police, la forme des blocs et l'espace. Ici, seules les couleurs changent : c'est la même direction dans une autre teinte. Deux directions diffèrent sur au moins trois des quatre leviers ; avec un ou deux leviers, on reste dans la même direction. Le wireframe est le plan commun aux directions, pas une direction en plus."
      },
      {
        "id": "s07-2",
        "question": "L'IA vous rend une maquette de votre écran principal. Qu'est-ce que vous vérifiez en premier dans le fichier ?",
        "options": [
          "Que la maquette contient plus de blocs que votre plan, pour avoir le choix entre plusieurs versions de l'écran le jour où vous coderez la page en semaine 9.",
          "Que le titre de la page reprend le nom de votre direction.",
          "Que les couleurs sont celles de votre application préférée.",
          "Les mêmes blocs dans le même ordre que votre wireframe, aucun lien vers un autre site et aucun texte sous 16 px."
        ],
        "bonne": 3,
        "explication": "La consigne demande de garder le plan : mêmes blocs, même ordre, mêmes mots. Chercher `<link`, `@import` et `src=\"http` trouve un lien vers un autre site, par exemple une police téléchargée, que l'application ne doit pas charger ; le `xmlns` d'une image SVG n'est pas un lien. Comparer chaque `font-size` à 16 px (en `rem`, multiplier par 16) trouve un texte trop petit pour la persona. Un bloc en plus, comme « Se connecter », se retire avec une demande, « ne change rien d'autre »."
      },
      {
        "id": "s07-3",
        "question": "Dans une maquette, les lieux ouverts ont un point vert et les fermés un point rouge, sans autre indication. Quel est le problème ?",
        "options": [
          "L'information passe par la couleur seule : qui distingue mal le vert du rouge ne sait pas si c'est ouvert.",
          "Le vert et le rouge sont trop proches de la couleur d'accent : sur la carte, on ne voit plus le bouton principal à côté des points.",
          "Il n'y en a pas : tout le monde connaît le code du feu rouge, et le vert veut toujours dire « ouvert » dans les applications de ce genre, sur tous les téléphones.",
          "Les points prennent trop de place sur un petit écran."
        ],
        "bonne": 0,
        "explication": "Le critère 1.4.1 des règles d'accessibilité du web (WCAG) demande que la couleur ne soit jamais le seul moyen de donner une information. On écrit « Ouvert » ou « Fermé » à côté du point. Le brief de Phare le dit aussi : « Pas d'information donnée seulement par la couleur »."
      },
      {
        "id": "s07-4",
        "question": "Vous avez écrit trois fiches critiques. Laquelle de ces phrases peut servir de choix final ?",
        "options": [
          "« Je prends la chaleureuse, c'est celle que je préfère. »",
          "« Je prends l'audacieuse : l'IA dit qu'elle est la meilleure des trois, et elle a lu tout mon brief. »",
          "« La sobre : Maya lit le soir d'une main ; sur la capture, texte de 16 px et bouton de 44 px. »",
          "« Je prends la sobre, parce que mes camarades ont presque tous choisi celle-là. »"
        ],
        "bonne": 2,
        "explication": "Un choix se défend avec la persona (pour qui, dans quelle situation), un critère (ici la lisibilité) et une preuve visible sur la capture ou dans le code. Un goût, l'avis de l'IA ou celui de la classe ne disent pas si l'application marche pour votre persona. L'IA peut relire vos fiches, mais c'est vous qui choisissez."
      }
    ]
  },
  {
    "id": "s08",
    "numero": 8,
    "titre": "Accessibilité et tests avec des personnes",
    "questions": [
      {
        "id": "s08-1",
        "question": "Le texte d'un bouton fait 17 px, en gras. Quel contraste minimum doit-il atteindre avec son fond, au niveau AA des WCAG ?",
        "options": [
          "3:1, parce que le gras le range parmi les grands textes.",
          "7:1, comme tout texte placé sur un bouton.",
          "4,5:1.",
          "Aucun : un bouton est une forme, pas un texte."
        ],
        "bonne": 2,
        "explication": "Les WCAG sont les règles d'accessibilité du web publiées par le W3C. Elles demandent 4,5:1 pour le texte courant et 3:1 pour un grand texte, c'est-à-dire au moins 24 px, ou au moins 18,66 px en gras. Un texte de 17 px en gras n'est donc pas un grand texte. Le seuil de 7:1 est celui du niveau AAA, plus exigeant que le niveau AA du cours."
      },
      {
        "id": "s08-2",
        "question": "Vous voulez savoir si les couleurs de votre maquette passent. Comment vous servez-vous de l'IA ?",
        "options": [
          "Elle liste les paires texte-fond ; vous les mesurez dans WebAIM et vous choisissez les corrections.",
          "Vous lui demandez si le design est conforme au niveau AA, et vous la croyez sur parole.",
          "Vous lui demandez de calculer le ratio de chaque paire, puis de corriger toutes celles qui échouent.",
          "Vous ne mesurez pas : à l'œil, on voit bien ce qui est lisible."
        ],
        "bonne": 0,
        "explication": "Une IA répond souvent « conforme AA » sans rien mesurer, parfois avec des ratios faux. Elle est utile pour trouver toutes les paires de couleurs dans le code ; la mesure se fait dans un outil comme le WebAIM Contrast Checker, qui calcule le ratio exact. « À l'œil » ne compte pas : votre écran et vos yeux ne sont pas ceux de la persona."
      },
      {
        "id": "s08-3",
        "question": "Vous parcourez votre page avec la touche Tab, sans souris. Que doit-on voir à chaque appui ?",
        "options": [
          "Rien de spécial : sur un ordinateur, la souris suffit pour savoir où l'on se trouve dans la page.",
          "Une nouvelle page qui s'ouvre.",
          "Le texte de la page qui grossit.",
          "Un cadre visible autour de l'élément qui a le focus."
        ],
        "bonne": 3,
        "explication": "Le focus désigne l'élément qui recevra la touche Entrée. Son cadre visible est indispensable à qui navigue au clavier : sans lui, la personne avance à l'aveugle. La touche Tab ne fait que déplacer le focus ; elle n'ouvre pas de page et ne change pas la taille du texte."
      },
      {
        "id": "s08-4",
        "question": "Après un test utilisateur, vous avez noté trois problèmes sur votre écran. Que faites-vous pour l'itération ?",
        "options": [
          "Vous corrigez les trois en même temps, puis vous demandez à l'IA de vérifier que tout va mieux, pour gagner du temps avant le rendu.",
          "Un seul changement, le plus gênant pour la persona, avec une capture avant et une après.",
          "Vous demandez à l'IA de jouer un deuxième utilisateur, pour avoir un avis de plus sans attendre.",
          "Rien : une seule personne testée ne prouve rien."
        ],
        "bonne": 1,
        "explication": "Une itération est un tour de correction : on change une seule chose, puis on compare. Avec trois changements à la fois, on ne sait plus lequel a aidé. Une IA qui « joue » un utilisateur invente un avis ; une seule vraie personne trouve déjà des problèmes réels. Les deux autres problèmes sont notés pour plus tard."
      }
    ]
  },
  {
    "id": "s09",
    "numero": 9,
    "titre": "La maquette devient du code",
    "questions": [
      {
        "id": "s09-1",
        "question": "Votre accent est recopié en dur 23 fois dans `style.css`. Quelle façon de faire évite d'en oublier quand la couleur change ?",
        "options": [
          "Rechercher et remplacer le code partout, puis relire tout le fichier ligne par ligne pour être sûr de n'avoir rien oublié.",
          "Une variable `--accent` dans le `:root`, utilisée partout avec `var(--accent)`.",
          "Une variable `--bleu` dans le `:root`.",
          "Demander à l'IA de changer la couleur."
        ],
        "bonne": 1,
        "explication": "Une variable CSS garde une valeur sous un nom ; changer la couleur, c'est changer une ligne. Le nom dit le rôle (`--accent`) et non la couleur : `--bleu` mentirait dès que l'accent devient vert. Rechercher et remplacer oublie facilement un code proche, et une IA peut en laisser un, ou en inventer un : la vérification reste Ctrl+F `#`, aucun code hors du `:root`."
      },
      {
        "id": "s09-2",
        "question": "Les boutons « Appeler », « Itinéraire » et « Partager » d'une fiche se suivent sur une ligne et passent à la ligne si la place manque. Quel outil range cette zone ?",
        "options": [
          "Une grille de trois colonnes, parce qu'il y a trois boutons.",
          "Une media query.",
          "Une grille, parce qu'elle est plus récente et donc plus adaptée que flexbox à tout ce qui s'affiche dans une carte.",
          "Flexbox, avec `flex-wrap: wrap`."
        ],
        "bonne": 3,
        "explication": "Des éléments qui se suivent sur un seul axe se rangent avec flexbox ; `flex-wrap: wrap` les fait passer à la ligne au lieu de déborder. Une grille range sur deux axes à la fois, en lignes et en colonnes alignées : trois colonnes fixes écrasent les boutons sur un téléphone. Le choix dépend du nombre d'axes, pas de l'âge de l'outil. Une media query ne range rien : elle applique des règles à partir d'une largeur."
      },
      {
        "id": "s09-3",
        "question": "Comment choisissez-vous la largeur de votre media query `@media (min-width: …)` ?",
        "options": [
          "Vous élargissez depuis 390 px et vous notez où le contenu commence à mal tenir.",
          "768 px, la largeur des tablettes.",
          "Vous prenez la largeur de votre propre écran d'ordinateur, celle que vous voyez en classe.",
          "L'IA la choisit, puisqu'elle connaît les tailles d'écran les plus vendues en Suisse cette année."
        ],
        "bonne": 0,
        "explication": "Le point de rupture est la largeur où la page doit changer de disposition, parce qu'à partir de là le contenu tient mal : une carte presque vide, une ligne trop longue, un bouton étiré. Il n'existe pas de largeur de tablette : il y a des centaines d'appareils, et c'est votre contenu qui décide. On l'écrit ensuite en rem, pour qu'il suive la taille du texte choisie par la personne."
      },
      {
        "id": "s09-4",
        "question": "À 390 px de large, la page glisse vers la droite. Que faites-vous ?",
        "options": [
          "Vous ajoutez `overflow-x: hidden` sur `body`, pour que la barre de défilement disparaisse.",
          "Rien : sur un téléphone, il suffit de dézoomer avec deux doigts pour voir toute la page.",
          "Avec Select an element, vous trouvez l'élément trop large et enlevez sa largeur fixe.",
          "Vous ajoutez une media query à 390 px pour réduire la taille de tout le texte de la page."
        ],
        "bonne": 2,
        "explication": "Le défilement horizontal vient presque toujours d'un élément plus large que la fenêtre, souvent à cause d'une largeur fixe en px. L'outil Select an element de Chrome affiche la largeur de chaque élément survolé : on trouve le coupable, puis on remplace sa largeur par `width: 100%` ou `max-width`. `overflow-x: hidden` cache le défilement mais laisse l'élément coupé, et réduire le texte ne règle pas une largeur fixe."
      }
    ]
  },
  {
    "id": "s10",
    "numero": 10,
    "titre": "JSON : des fiches et une pile",
    "questions": [
      {
        "id": "s10-1",
        "question": "Dans une fiche JSON, qu'appelle-t-on une propriété ?",
        "options": [
          "Le nom du fichier JSON, écrit tout en haut, avant la première fiche.",
          "La pile entière de fiches.",
          "Le dossier où l'on range le fichier JSON, dans le dépôt GitHub.",
          "Une étiquette et sa valeur, par exemple `\"nom\": \"Le Flon\"`."
        ],
        "bonne": 3,
        "explication": "Une fiche, ou objet, s'écrit entre accolades et décrit une chose ; chaque propriété y associe une étiquette (la clé, entre guillemets doubles) à une valeur. La pile, ou tableau, est la liste de toutes les fiches, entre crochets. Le nom du fichier et le dossier ne font pas partie du contenu JSON."
      },
      {
        "id": "s10-2",
        "question": "Une fiche contient `\"ouvert\": \"false\"`, avec des guillemets autour de false. La page teste si le lieu est ouvert. Que se passe-t-il ?",
        "options": [
          "Le lieu compte comme fermé, comme avec `false` écrit sans guillemets.",
          "Le lieu compte comme ouvert : un texte non vide vaut vrai.",
          "Le fichier est refusé : les guillemets sont interdits autour de false.",
          "La page affiche le mot « false » à la place du nom du lieu."
        ],
        "bonne": 1,
        "explication": "En JSON, tout ce qui est entre guillemets doubles est un texte : ici, le mot de cinq lettres false. Quand la page teste une valeur, par exemple dans un `if` (la condition « si… alors »), un texte non vide compte comme vrai : le lieu fermé s'affiche « ouvert ». Le fichier reste valide, et la valeur vrai/faux, appelée booléen, s'écrit sans guillemets : `false`."
      },
      {
        "id": "s10-3",
        "question": "Pourquoi donner à chaque fiche un `id` différent ?",
        "options": [
          "Parce que le JSON refuse un fichier sans `id`.",
          "Pour que les fiches s'affichent toujours par ordre alphabétique, quel que soit leur nombre.",
          "Pour retrouver une fiche précise sans confusion, même si deux fiches ont le même nom.",
          "Pour protéger le fichier par un mot de passe."
        ],
        "bonne": 2,
        "explication": "Un `id`, ou identifiant, est une étiquette dont la valeur n'appartient qu'à une seule fiche. Deux lieux peuvent s'appeler pareil ; leur identifiant, lui, les distingue toujours. Le JSON accepte une fiche sans `id`, l'identifiant ne trie rien, et il ne protège rien non plus."
      },
      {
        "id": "s10-4",
        "question": "Votre fichier `data.json` compte 30 fiches, et une seule virgule manque à la fiche 12. Que se passe-t-il quand le navigateur le lit ?",
        "options": [
          "Il refuse le fichier entier : aucune fiche n'est lue.",
          "Il lit les 29 autres fiches et saute la 12, en signalant la faute dans la console.",
          "Il ajoute la virgule tout seul.",
          "Il lit les 11 premières fiches seulement, puis s'arrête à la faute sans rien signaler."
        ],
        "bonne": 0,
        "explication": "Le JSON suit des règles strictes : une seule faute, et la lecture échoue pour tout le fichier, avec un message d'erreur. Le navigateur ne devine rien, ne répare rien et ne garde rien de partiel. C'est pour cela qu'on contrôle le fichier avec un outil, comme `controle-json.html`, avant de l'utiliser."
      }
    ]
  },
  {
    "id": "s11",
    "numero": 11,
    "titre": "fetch : charger les fiches et afficher les cartes",
    "questions": [
      {
        "id": "s11-1",
        "question": "Votre fichier `data.json` est bien lu, mais il contient une pile vide. Quel état l'application doit-elle afficher ?",
        "options": [
          "L'état d'erreur : quelque chose a échoué, puisque aucune carte ne peut s'afficher.",
          "L'état de chargement, sans fin, jusqu'à ce que des fiches arrivent.",
          "L'état vide : un message dit qu'il n'y a rien à montrer.",
          "Rien du tout : une zone blanche suffit."
        ],
        "bonne": 2,
        "explication": "Le cours prévoit quatre états : chargement, affichée, erreur et vide. Ici, rien n'a échoué : le fichier est arrivé, il ne contient simplement aucune fiche, d'où l'état vide. Laisser « Chargement… » ou une zone blanche fait croire à une panne."
      },
      {
        "id": "s11-2",
        "question": "Pourquoi vérifier `reponse.ok` après un `fetch` ?",
        "options": [
          "Parce que sans cette ligne le fichier ne se télécharge pas : `fetch` attend qu'on la lise.",
          "Parce qu'un fichier introuvable (404) n'est pas un échec pour `fetch` : on le teste.",
          "Parce que `ok` transforme le texte reçu en fiches que la page peut afficher.",
          "Parce que `ok` rend le chargement plus rapide."
        ],
        "bonne": 1,
        "explication": "`fetch` est la fonction qui demande un fichier au serveur. Il ne compte comme échec qu'une vraie panne réseau ; une réponse « introuvable » (code 404) arrive quand même. `reponse.ok` vaut vrai seulement pour un code de succès, entre 200 et 299. Le téléchargement a lieu de toute façon, la transformation en fiches se fait avec `.json()`, et la vitesse ne change pas."
      },
      {
        "id": "s11-3",
        "question": "Vous ouvrez `index.html` par un double-clic, et les cartes ne s'affichent pas. Avec Live Server, tout marche. Pourquoi ?",
        "options": [
          "Le double-clic efface le fichier `data.json`.",
          "Live Server corrige les fautes du JSON.",
          "Le navigateur a besoin d'une connexion Internet pour lire un fichier JSON, même rangé sur votre ordinateur.",
          "Ouverte en `file://`, la page n'a pas le droit d'utiliser `fetch` : il faut un serveur."
        ],
        "bonne": 3,
        "explication": "Un serveur est un programme qui envoie les fichiers au navigateur par une adresse `http://`. Ouverte en double-clic, la page a une adresse `file://`, et les navigateurs bloquent alors `fetch` par sécurité. Un serveur, local comme Live Server ou en ligne comme GitHub Pages, rend le chargement possible, sans avoir besoin d'Internet et sans corriger quoi que ce soit."
      },
      {
        "id": "s11-4",
        "question": "Le cours écrit le chargement avec `.then`. Dans le support approfondi, vous croisez `await`. Qu'est-ce que c'est, par rapport à `.then` ?",
        "options": [
          "La même chose écrite autrement : attendre la réponse.",
          "Une fonction plus rapide qui remplace `fetch` dans les pages récentes.",
          "Une obligation : sans `await`, `fetch` ne marche pas et la page reste vide.",
          "Un moyen d'éviter de gérer les erreurs."
        ],
        "bonne": 0,
        "explication": "`.then` veut dire « quand la réponse est arrivée, alors fais ceci » ; `await`, dans une fonction marquée `async`, exprime la même attente sur une autre forme d'écriture. Le résultat est le même, et ni l'un ni l'autre n'accélère le chargement. Avec les deux, il faut encore prévoir le cas d'erreur."
      }
    ]
  },
  {
    "id": "s12",
    "numero": 12,
    "titre": "Événements et formulaire",
    "questions": [
      {
        "id": "s12-1",
        "question": "Votre recherche doit réagir à chaque lettre tapée dans le champ. Quel événement écoutez-vous ?",
        "options": [
          "`input`, qui se produit à chaque changement du contenu du champ.",
          "`click`, qui se produit à chaque clic sur le champ.",
          "`submit`, qui se produit quand on envoie le formulaire avec le bouton ou la touche Entrée.",
          "`load`, qui se produit quand la page a fini de charger."
        ],
        "bonne": 0,
        "explication": "Un événement est quelque chose qui arrive dans la page : un clic, une saisie, un envoi. Un écouteur, posé avec `addEventListener`, est une fonction qui attend cet événement pour s'exécuter. `click` ne réagit pas à la frappe, `submit` attend l'envoi du formulaire, et `load` ne se produit qu'une fois, au chargement."
      },
      {
        "id": "s12-2",
        "question": "Votre filtre travaille sur la liste de fiches déjà chargée, sans refaire de `fetch` à chaque lettre. Pourquoi est-ce un bon choix ?",
        "options": [
          "Parce que `fetch` ne peut être utilisé qu'une seule fois par page, au tout premier chargement.",
          "Parce que le filtre modifie le fichier `data.json`.",
          "Les fiches sont déjà en mémoire : filtrer est immédiat et ne redemande rien au serveur.",
          "Parce qu'un nouveau `fetch` effacerait la page."
        ],
        "bonne": 2,
        "explication": "Après le premier chargement, la liste complète des fiches est gardée dans une variable : la mémoire de la page. Filtrer cette liste ne prend qu'un instant, alors qu'un nouveau `fetch` à chaque lettre ferait autant de demandes au serveur (le programme qui envoie les fichiers). On peut appeler `fetch` plusieurs fois, rien n'efface la page, et le filtre ne touche jamais au fichier."
      },
      {
        "id": "s12-3",
        "question": "Vous lisez le formulaire avec `FormData`, mais un des champs n'apparaît pas dans le résultat. Quelle est la cause la plus probable ?",
        "options": [
          "Ce champ n'a pas de couleur de fond.",
          "Ce champ n'a pas d'attribut `name`.",
          "Ce champ est le dernier du formulaire.",
          "Le formulaire contient trop de champs."
        ],
        "bonne": 1,
        "explication": "`FormData` rassemble les valeurs d'un formulaire, et il range chaque valeur sous le `name` de son champ (le nom technique que le code utilise). Un champ sans `name` est tout simplement ignoré. La couleur, la position et le nombre de champs n'y changent rien."
      },
      {
        "id": "s12-4",
        "question": "Pourquoi écouter l'événement `submit` sur le formulaire plutôt que `click` sur le bouton « Envoyer » ?",
        "options": [
          "Parce que `click` ne fonctionne pas sur les boutons d'un formulaire, seulement sur les liens.",
          "Parce que `submit` enregistre les données dans `data.json`, à côté de la page, pour les garder.",
          "Parce que `submit` envoie les données sur GitHub.",
          "Parce que `submit` se produit aussi quand on valide avec la touche Entrée dans un champ."
        ],
        "bonne": 3,
        "explication": "`submit` est l'événement d'envoi du formulaire : il se produit au clic sur le bouton « Envoyer » comme avec la touche Entrée dans un champ. En écoutant seulement le clic, vous oubliez les personnes qui travaillent au clavier. `click` marche sur tous les boutons, et `submit` n'écrit rien dans `data.json` ni sur GitHub : il signale seulement que le formulaire est envoyé."
      }
    ]
  },
  {
    "id": "s13",
    "numero": 13,
    "titre": "Le mouvement qui aide",
    "questions": [
      {
        "id": "s13-1",
        "question": "Laquelle de ces micro-interactions aide vraiment la personne ?",
        "options": [
          "Le logo tourne en permanence en haut de la page.",
          "Chaque carte glisse de côté quand la souris passe dessus, sans rien changer d'autre.",
          "Le bouton « Payer » change d'aspect au clic, pour confirmer que le geste est pris.",
          "Le titre clignote sans arrêt, pour que personne ne manque les nouveautés de la semaine."
        ],
        "bonne": 2,
        "explication": "Une micro-interaction est un petit mouvement qui répond à un geste de la personne. Elle aide quand elle confirme, montre ce qui change ou guide le regard. Un logo qui tourne, des cartes qui glissent sans raison et un titre qui clignote ne disent rien : ils prennent l'attention sans rien apporter."
      },
      {
        "id": "s13-2",
        "question": "Une personne a activé « réduire les animations » dans son système. Que lit votre page, et que doit-elle faire ?",
        "options": [
          "Elle lit la vitesse de la connexion et charge moins de fiches, pour aller plus vite.",
          "Elle masque les boutons animés.",
          "Rien : ce réglage ne concerne que le système de l'ordinateur, jamais les pages web ouvertes.",
          "Elle lit `prefers-reduced-motion` et coupe les mouvements ; tout reste utilisable."
        ],
        "bonne": 3,
        "explication": "`prefers-reduced-motion` est une media query, une règle CSS qui ne s'applique que dans une situation donnée : ici, quand la personne a demandé moins de mouvement. Les changements se font alors d'un coup, sans glisser, mais aucun contenu ne disparaît. Le réglage n'a rien à voir avec la connexion, et les pages web peuvent le lire."
      },
      {
        "id": "s13-3",
        "question": "Pendant une animation, les éléments voisins sautent. Quelles propriétés vaut-il mieux animer ?",
        "options": [
          "`transform` et `opacity`, qui ne déplacent pas les éléments voisins.",
          "`margin` et `width`, qui sont plus précises.",
          "`top` et `left`, parce qu'elles sont plus simples à régler au pixel près.",
          "`display`, pour faire apparaître et disparaître."
        ],
        "bonne": 0,
        "explication": "`transform` déplace ou agrandit un élément à l'affichage sans changer la place qu'il occupe, et `opacity` règle sa transparence. Animer `margin` ou `width` change cette place à chaque image : les voisins sont poussés. `top` et `left` ne poussent pas les voisins, mais obligent le navigateur à recalculer la mise en page à chaque image, ce qui coûte plus cher. `display` ne s'anime pas : il fait apparaître ou disparaître d'un coup."
      },
      {
        "id": "s13-4",
        "question": "Pourquoi éviter un élément qui bouge ou clignote sans jamais s'arrêter ?",
        "options": [
          "Parce qu'il use l'écran.",
          "Il gêne la lecture ; les WCAG demandent de pouvoir l'arrêter.",
          "Parce que les navigateurs l'arrêtent tout seuls après une minute, et le travail est perdu.",
          "Ce n'est pas un problème si l'animation est jolie."
        ],
        "bonne": 1,
        "explication": "Les WCAG sont les règles du W3C pour un web utilisable par tout le monde. Leur critère 2.2.2 demande qu'un contenu qui bouge plus de 5 secondes, en même temps que le reste, puisse être mis en pause, arrêté ou caché. L'écran ne s'use pas, le navigateur n'arrête rien tout seul, et la beauté du mouvement ne change rien à la gêne."
      }
    ]
  },
  {
    "id": "s14",
    "numero": 14,
    "titre": "Le cahier des charges et le sprint 1",
    "questions": [
      {
        "id": "s14-1",
        "question": "Votre projet est soigné, mais vous n'avez pas encore contrôlé les conditions de recevabilité. Pourquoi commencer par elles ?",
        "options": [
          "Parce qu'elles comptent pour la moitié de la note du projet, comme l'entretien.",
          "Parce qu'une seule condition manquante plafonne la note du projet.",
          "Parce qu'un projet recevable reçoit automatiquement la note maximale.",
          "Parce que les camarades doivent les relire avant le test croisé."
        ],
        "bonne": 1,
        "explication": "Être recevable, c'est remplir les conditions de base fixées par le cahier des charges du projet. S'il en manque une, la note du projet a un plafond, même si tout le reste est réussi : mieux vaut le savoir avant de peaufiner. Ces conditions ne sont pas une part de la note, ne garantissent pas la note maximale et ne dépendent pas d'une relecture."
      },
      {
        "id": "s14-2",
        "question": "Avec Live Server, les cartes s'affichent ; sur GitHub Pages, la page est vide. Le code contient `fetch(\"/data.json\")`. Quel est le problème ?",
        "options": [
          "Le `/` du début vise la racine de `github.io`, où le fichier n'est pas : il faut `fetch(\"data.json\")`.",
          "GitHub Pages ne sait pas lire le JSON.",
          "Le fichier JSON est trop gros pour être publié.",
          "Il faut attendre une semaine que GitHub publie le fichier JSON, qui est plus lent à traiter que le HTML."
        ],
        "bonne": 0,
        "explication": "Un chemin qui commence par `/` part de la racine du site, c'est-à-dire du début de l'adresse. Sur Pages, votre projet vit dans un sous-dossier de l'adresse, `…github.io/nom-du-depot/` : le chemin sans barre, relatif à la page, trouve le fichier. Pages sert très bien le JSON, la taille n'est pas en cause, et une publication prend quelques minutes, pas une semaine."
      },
      {
        "id": "s14-3",
        "question": "Pourquoi ouvrir votre adresse GitHub Pages dans une fenêtre de navigation privée pour la tester ?",
        "options": [
          "Pour que le site se charge plus vite.",
          "Pour cacher le site aux autres personnes, puisque la navigation privée le rend invisible sur Internet.",
          "Pour corriger les erreurs automatiquement.",
          "Pour voir le site comme une personne qui le découvre, sans les fichiers gardés en mémoire."
        ],
        "bonne": 3,
        "explication": "Votre navigateur garde des copies des fichiers déjà vus ; il peut donc vous montrer une ancienne version, ou un site qui semble marcher alors qu'il est cassé pour les autres. La navigation privée part de zéro, comme pour une nouvelle personne. Elle ne rend pas le site plus rapide, ne le cache pas et ne corrige rien."
      },
      {
        "id": "s14-4",
        "question": "Un bouton ne contient qu'une icône de loupe, sans aucun mot. Que doit dire l'attribut `alt` de cette icône ?",
        "options": [
          "« Image d'une loupe grise » : ce qu'on voit.",
          "Rien : `alt=\"\"`, puisque c'est une icône.",
          "« Chercher » : ce que fait le bouton.",
          "« loupe.svg » : le nom du fichier."
        ],
        "bonne": 2,
        "explication": "L'attribut `alt` est le texte qui remplace une image pour un lecteur d'écran, le logiciel qui lit la page à voix haute. Ici, l'icône est le seul contenu du bouton : son `alt` devient le nom du bouton, et il doit dire l'action, pas décrire le dessin. Avec `alt=\"\"`, le bouton n'aurait plus de nom, et un nom de fichier n'aide personne."
      }
    ]
  },
  {
    "id": "s15",
    "numero": 15,
    "titre": "Sprint 2 : suivre son état des lieux",
    "questions": [
      {
        "id": "s15-1",
        "question": "Dans ce projet, qu'est-ce qu'un sprint ?",
        "options": [
          "Une course pour finir le projet le plus vite possible, avant les autres.",
          "Un test chronométré, sans IA, sur ce que vous avez codé.",
          "Une semaine de travail avec un but écrit d'avance.",
          "Une réunion avec toute la classe pour choisir les thèmes."
        ],
        "bonne": 2,
        "explication": "Le projet compte trois sprints, puis une semaine de finitions : chaque sprint commence par un but précis et se termine par ce que vous montrez. Il ne s'agit pas d'aller vite, mais d'avancer sur ce qui était prévu. Le test sans IA et l'entretien sont d'autres moments du semestre."
      },
      {
        "id": "s15-2",
        "question": "Le temps manque pendant les sprints. Que veut dire « réduire le périmètre » ?",
        "options": [
          "Faire moins de choses, en retirant d'abord le facultatif, pour finir l'obligatoire.",
          "Écrire un code plus court, en supprimant les commentaires, les espaces et les lignes vides.",
          "Réduire la largeur de la page pour qu'elle tienne sur un petit écran.",
          "Montrer moins de fiches pendant la démo, pour gagner du temps."
        ],
        "bonne": 0,
        "explication": "Le périmètre est la liste de ce que votre projet doit faire. Le réduire, c'est en retirer quelque chose, en commençant par les bonus facultatifs, pour que les exigences obligatoires du cahier des charges soient terminées. La longueur du code, la largeur de la page et la démo n'ont rien à voir avec ce mot."
      },
      {
        "id": "s15-3",
        "question": "À quoi sert l'état des lieux de votre README pendant les sprints ?",
        "options": [
          "À décrire le thème de l'application et le persona, pour les personnes qui découvrent le dépôt.",
          "À lister tous les prompts envoyés à l'IA, semaine après semaine.",
          "À présenter vos camarades de classe.",
          "À savoir ce qui est fait, à moitié ou à faire, ligne par ligne."
        ],
        "bonne": 3,
        "explication": "Le README est le fichier que GitHub affiche sous la liste des fichiers du dépôt. L'état des lieux y reprend chaque ligne de la grille avec où vous en êtes : c'est votre plan, mis à jour à chaque sprint. La description du thème et le journal des prompts ont leur propre partie, et le README ne contient aucune donnée sur vos camarades."
      },
      {
        "id": "s15-4",
        "question": "Une icône s'affiche sur votre ordinateur, mais pas sur GitHub Pages. Le dossier s'appelle `Icones`, le code écrit `icones`. Pourquoi ?",
        "options": [
          "GitHub Pages n'affiche pas les icônes.",
          "Le serveur de GitHub Pages distingue majuscules et minuscules ; votre ordinateur, pas toujours.",
          "Les noms de dossiers doivent être en anglais et sans majuscule pour être publiés par GitHub.",
          "L'icône est trop lourde pour être publiée."
        ],
        "bonne": 1,
        "explication": "Pour beaucoup de serveurs web, `Icones` et `icones` sont deux noms différents, alors que Windows et macOS les confondent souvent par défaut. Le plus sûr est d'écrire tous les noms de fichiers et de dossiers en minuscules, sans espaces ni accents. Pages affiche très bien les icônes, la langue des noms est libre, et le poids n'est pas en cause."
      }
    ]
  },
  {
    "id": "s16",
    "numero": 16,
    "titre": "Sprint 3 : tests croisés et corrections",
    "questions": [
      {
        "id": "s16-1",
        "question": "Pourquoi faire tester votre application par un·e camarade plutôt que par vous-même ?",
        "options": [
          "Parce que vous n'avez pas le droit d'utiliser votre propre application pendant les tests croisés.",
          "Parce que vous connaissez le chemin, et ne voyez plus ce qui bloque.",
          "Parce que le camarade corrigera le code à votre place, pendant le test.",
          "Parce que le test compte comme un commit."
        ],
        "bonne": 1,
        "explication": "Quand on a conçu une application, on sait où cliquer, et les obstacles deviennent invisibles. Une personne qui la découvre, en jouant la tâche de votre persona (la personne type pour qui vous concevez), tombe sur ces obstacles. Vous pouvez bien sûr tester vous-même, et c'est à vous de corriger : le test ne remplace ni la correction ni le commit."
      },
      {
        "id": "s16-2",
        "question": "Pendant le test croisé, laquelle de ces notes est la plus utile pour corriger ?",
        "options": [
          "« N'a pas aimé. »",
          "« Le site est un peu bizarre, surtout la page avec le formulaire, je ne sais pas trop pourquoi. »",
          "« Tout va bien, je pense. »",
          "« A cherché le bouton Envoyer pendant 20 secondes, en haut de la page. »"
        ],
        "bonne": 3,
        "explication": "Une bonne note décrit ce qu'on a vu faire : où, combien de temps, quel geste. Elle indique précisément quoi changer. « N'a pas aimé » et « un peu bizarre » sont des impressions sans endroit précis, et « je pense » montre qu'on n'a pas observé."
      },
      {
        "id": "s16-3",
        "question": "Après le test, vous avez deux remarques : « je n'aime pas ce bleu » et « je n'ai pas trouvé comment envoyer le formulaire ». Laquelle traitez-vous d'abord ?",
        "options": [
          "Le formulaire introuvable : il empêche de finir la tâche.",
          "Le bleu : c'est le plus rapide à changer, et il se voit sur toutes les pages.",
          "Aucune : une seule personne a testé, ce n'est pas encore assez.",
          "Celle qui a été dite en premier, pour suivre l'ordre du test."
        ],
        "bonne": 0,
        "explication": "Un problème qui empêche de réussir la tâche est plus grave qu'une question de goût : on traite donc d'abord ce qui bloque. Même une seule personne peut révéler un vrai blocage. L'ordre dans lequel les remarques arrivent ne dit rien de leur gravité, et le bleu peut attendre."
      },
      {
        "id": "s16-4",
        "question": "Pourquoi faire un commit séparé pour chaque correction ?",
        "options": [
          "Parce que GitHub limite la taille d'un commit à un fichier.",
          "Pour avoir plus de commits que les autres.",
          "Pour que l'historique montre chaque changement à part, et qu'on puisse en annuler un sans toucher aux autres.",
          "Parce qu'un commit à plusieurs changements est refusé."
        ],
        "bonne": 2,
        "explication": "Un commit est une version nommée du projet. Avec une correction par commit, le message dit exactement ce qui a changé, et on peut revenir sur une correction précise si elle pose problème. GitHub accepte des commits de plusieurs fichiers ; le nombre de commits n'est pas un but en soi."
      }
    ]
  },
  {
    "id": "s17",
    "numero": 17,
    "titre": "Finitions et rendu",
    "questions": [
      {
        "id": "s17-1",
        "question": "Lighthouse, dans Chrome, donne un bon score d'accessibilité à votre page. Cela suffit-il ?",
        "options": [
          "Oui : un bon score garantit que la page est accessible, puisque Lighthouse suit toutes les règles WCAG.",
          "Oui, si le score dépasse 50.",
          "Non : il faut payer la version complète.",
          "Non : un contrôle automatique ne voit pas tout ; il faut tester au clavier et regarder soi-même."
        ],
        "bonne": 3,
        "explication": "Lighthouse est un audit, un contrôle que le navigateur fait tout seul ; il trouve des oublis précis, comme une image sans texte de remplacement. Il ne peut pas juger si un texte est clair ou si l'ordre du clavier a du sens : le W3C rappelle qu'aucun outil ne remplace l'examen humain. Lighthouse est gratuit, et ce qui compte est la liste des problèmes, pas le score."
      },
      {
        "id": "s17-2",
        "question": "Votre bouton « Fermer » est une petite croix de 20 × 20 pixels. Que faites-vous ?",
        "options": [
          "Vous agrandissez la zone qu'on touche, en visant 44 × 44 pixels.",
          "Rien : la taille de l'icône suffit si elle est nette et bien contrastée.",
          "Vous changez seulement la couleur de la croix.",
          "Vous remplacez le bouton par un texte « Fermer » de 20 pixels de haut."
        ],
        "bonne": 0,
        "explication": "Une cible tactile est la zone qu'on touche du doigt pour activer un bouton. Les WCAG, les règles du W3C pour l'accessibilité, demandent au moins 24 × 24 pixels au niveau AA, celui que le cours exige, et 44 × 44 au niveau AAA. Pour les cibles, le cours demande de viser 44 × 44, et une icône nette ou une autre couleur ne rendent pas la zone plus facile à toucher."
      },
      {
        "id": "s17-3",
        "question": "Avec la touche Tab, le focus passe du logo au pied de page, puis remonte au menu. Quel est le problème ?",
        "options": [
          "Le focus est trop visible : son contour attire trop l'attention.",
          "La page a trop de liens pour que la touche Tab s'y retrouve bien.",
          "L'ordre du focus ne suit pas l'ordre de lecture de la page.",
          "Il n'y a pas de problème : seul compte le fait d'atteindre chaque élément."
        ],
        "bonne": 2,
        "explication": "Le focus est la marque de l'élément qui reçoit le clavier ; il doit avancer dans un ordre qui a du sens, en général celui de la lecture. Un saut au pied de page puis un retour au menu perd la personne. Un focus visible est une qualité, et le nombre de liens n'est pas la cause : atteindre chaque élément ne suffit pas si l'ordre est incohérent."
      },
      {
        "id": "s17-4",
        "question": "L'outil de contraste signale que votre texte gris clair sur fond blanc ne passe pas. Que faites-vous ?",
        "options": [
          "Vous grossissez le texte de 1 pixel.",
          "Vous foncez le texte, ou vous changez le fond, puis vous mesurez de nouveau.",
          "Vous gardez la couleur, puisque l'écran de votre ordinateur l'affiche bien.",
          "Vous mettez le texte en italique."
        ],
        "bonne": 1,
        "explication": "Le contraste est la différence de clarté entre un texte et son fond ; l'outil la calcule à partir des deux couleurs. Changer la couleur du texte ou du fond règle le problème, et on vérifie toujours avec une nouvelle mesure. Grossir d'un pixel ne suffit pas, puisque seul un texte vraiment grand n'a besoin que d'un rapport de 3:1, et l'italique n'aide pas. Votre écran n'est pas celui d'une personne qui voit moins bien ou qui lit en plein soleil."
      }
    ]
  },
  {
    "id": "s18",
    "numero": 18,
    "titre": "Entretien : démo et explication de votre code",
    "questions": [
      {
        "id": "s18-1",
        "question": "Quelle est la meilleure préparation pour expliquer votre code à l'entretien ?",
        "options": [
          "Apprendre votre code par cœur, ligne par ligne.",
          "Demander à une IA un résumé à lire pendant l'entretien.",
          "Expliquer votre fichier JavaScript à un·e camarade, fonction par fonction, sans IA.",
          "Ne rien préparer : l'entretien porte sur la matière du cours, pas sur votre propre code."
        ],
        "bonne": 2,
        "explication": "L'entretien porte sur votre propre application, et un morceau de code est choisi sur place. Expliquer à voix haute montre vite ce que vous comprenez vraiment. Réciter par cœur ne sert à rien face à une question imprévue, et l'IA est interdite pendant l'entretien."
      },
      {
        "id": "s18-2",
        "question": "Que montrez-vous pendant la démo de l'entretien ?",
        "options": [
          "Le code, fichier par fichier, sans ouvrir le site, pour prouver que vous l'avez écrit.",
          "La tâche principale de votre persona, en entier, sur GitHub Pages.",
          "Toutes les pages, très vite, pour montrer tout ce que vous avez fait.",
          "Votre application sur votre ordinateur, avec Live Server, là où vous êtes sûr·e que tout marche."
        ],
        "bonne": 1,
        "explication": "La démo suit la tâche de votre persona (la personne type pour qui vous concevez) : c'est ce pour quoi l'application existe. Elle se fait sur le site en ligne, celui que tout le monde peut ouvrir, et non sur votre ordinateur. Le code s'explique dans un autre moment de l'entretien, et tout montrer très vite ne montre pas que la tâche marche."
      },
      {
        "id": "s18-3",
        "question": "En préparant l'entretien, vous tombez sur une ligne de votre code que vous ne comprenez plus. Que faites-vous ?",
        "options": [
          "Vous la supprimez, même si l'application ne marche plus.",
          "Vous espérez qu'on ne vous pose aucune question sur cette ligne pendant l'entretien.",
          "Vous demandez à l'IA de l'expliquer pendant l'entretien, et vous lisez sa réponse à voix haute.",
          "Vous la testez jusqu'à la comprendre, et vous le notez dans votre journal IA."
        ],
        "bonne": 3,
        "explication": "Le journal IA est la partie du README où vous notez les prompts qui ont compté et ce que vous avez corrigé à la main. Comprendre une ligne avant l'entretien, en la testant ou en la réécrivant, vous évite d'être pris de court. La supprimer peut casser l'application, compter sur la chance est risqué, et le support s14 approfondi annonce un entretien sans IA."
      },
      {
        "id": "s18-4",
        "question": "On vous demande d'expliquer un morceau de votre code. Qu'attend-on de vous ?",
        "options": [
          "Que vous disiez avec vos mots ce que font ces lignes, et pourquoi elles sont là.",
          "Que vous lisiez les lignes à voix haute.",
          "Que vous donniez le nom anglais exact de chaque instruction.",
          "Que vous réécriviez le morceau sans erreur sur papier."
        ],
        "bonne": 0,
        "explication": "Expliquer, c'est relier le code à ce qu'il produit : « ce bloc garde les fiches qui contiennent le mot tapé, pour n'afficher qu'elles ». Lire les lignes ne montre pas que vous les comprenez. Le vocabulaire exact compte moins que le sens, et l'entretien n'est pas une dictée de code."
      }
    ]
  },
  {
    "id": "s19",
    "numero": 19,
    "titre": "Entretien : « et si vous ajoutiez… ? »",
    "questions": [
      {
        "id": "s19-1",
        "question": "À l'entretien, on vous demande : « Et si vous ajoutiez un tri par date ? ». Qu'attend-on de vous ?",
        "options": [
          "Que vous codiez le tri en entier, en direct, pendant l'entretien.",
          "Que vous refusiez, puisque ce n'était pas dans le cahier des charges.",
          "Que vous citiez le nom d'une bibliothèque qui fait le tri à votre place.",
          "Que vous disiez par où vous commenceriez, et dans quel fichier."
        ],
        "bonne": 3,
        "explication": "Cette question vérifie que vous connaissez assez votre application pour savoir où intervenir. Une réponse du type « il faut d'abord une date dans chaque fiche de `data.json`, puis trier la liste avant de créer les cartes » montre ce plan. Personne n'attend un code complet en direct ; refuser ne montre rien, et le cours n'utilise aucune bibliothèque."
      },
      {
        "id": "s19-2",
        "question": "Vous avez utilisé une technique qui n'a pas été vue en cours. Qu'est-ce que cela change à l'entretien ?",
        "options": [
          "Elle donne automatiquement des points en plus.",
          "Vous devez pouvoir l'expliquer comme le reste de votre code.",
          "Elle est interdite et rend le projet non recevable.",
          "Rien : on ne vous interroge que sur le cours."
        ],
        "bonne": 1,
        "explication": "Le cahier n'exige pas ce qui n'a pas été vu en cours, mais tout ce qui est dans votre projet peut être discuté. Une technique de plus ne rapporte rien si vous ne savez pas dire ce qu'elle fait. Elle n'est pas interdite pour autant, sauf si elle fait partie des exclusions du cahier, comme Bootstrap ou React."
      },
      {
        "id": "s19-3",
        "question": "Le support s14 approfondi annonce un entretien « sans IA ». Que cherche à vérifier cet entretien ?",
        "options": [
          "Que votre code a été écrit sans aucune aide, du début à la fin du projet.",
          "Que vous connaissez par cœur les définitions du lexique.",
          "Que vous savez expliquer vous-même le code que vous rendez.",
          "Que votre application marche sans connexion Internet."
        ],
        "bonne": 2,
        "explication": "Le support s14 approfondi l'écrit ainsi : l'entretien dure 15 à 20 minutes, sans IA, et suit la grille d'entretien. Pendant le projet, l'IA peut aider, à condition de relire et de noter ce que vous avez corrigé ; l'entretien mesure ce que vous savez expliquer seul·e. Réciter le lexique ne suffit pas, l'aide pendant le projet était permise, et la connexion n'est pas en jeu."
      },
      {
        "id": "s19-4",
        "question": "Comment se calcule la note 3 ?",
        "options": [
          "C'est la moyenne du projet et de l'entretien, au même poids.",
          "C'est seulement la note de l'entretien, qui vérifie que vous comprenez votre code.",
          "C'est seulement la note du projet.",
          "Le projet compte deux fois plus que l'entretien, puisqu'il a demandé plus de travail."
        ],
        "bonne": 0,
        "explication": "La note 3 réunit deux notes sur 6 : la grille du projet et la grille de l'entretien. Elles comptent autant l'une que l'autre. Un très bon projet ne compense donc pas un entretien où vous ne savez pas expliquer votre code, et l'inverse non plus."
      }
    ]
  }
];

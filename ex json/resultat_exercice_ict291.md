# Exercice ICT 291 --- Une chose, une fiche

## Étape 1 --- Lire une fiche

À partir du fichier `disque.json`, voici le tableau `proprietes.md`
complété.

  Étiquette    Valeur                  Sorte de valeur
  ------------ ----------------------- -----------------
  `id`         `1`                     nombre
  `titre`      `"Lumières du Léman"`   texte
  `artiste`    `"Les Voix du Jorat"`   texte
  `annee`      `2019`                  nombre
  `morceaux`   `11`                    nombre
  `vinyle`     `true`                  vrai/faux

## Étapes 2 à 4 --- Fichiers de recettes et de films

Je ne peux pas compléter fidèlement ces étapes avec les fichiers
actuellement fournis : le document de consignes indique que les
descriptions des deux recettes et des deux films se trouvent dans
`fiches-papier.md`, mais ce fichier n'a pas été joint.

Il manque donc les informations nécessaires pour créer sans inventer : -
`recette.json` avec la recette « Taboulé » ; - `recettes.json` avec le
Taboulé et le « Gratin de pâtes au jambon » ; - `films.json` avec les
deux films, leurs titres, durées, langues et informations de
sous-titrage.

**Fichier à fournir pour terminer :** `fiches-papier.md` (dans le
dossier `depart/` de l'exercice).

## Rappel des règles JSON

-   Un texte s'écrit entre guillemets doubles : `"nom": "Taboulé"`.
-   Un nombre s'écrit sans guillemets : `"minutes": 20`.
-   Un booléen s'écrit sans guillemets : `"vegetarien": true` ou
    `"sousTitres": false`.
-   Une fiche seule est entourée d'accolades `{ }`.
-   Une pile de fiches est entourée de crochets `[ ]`, avec une virgule
    entre les fiches.

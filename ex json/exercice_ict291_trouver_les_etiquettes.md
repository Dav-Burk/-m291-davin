# ICT 291 --- Semaine 10, Exercice 3 : Trouver les étiquettes

Ce document rassemble le tableau des propriétés et le contenu à utiliser
pour créer `instruments.json`, à partir du mini-brief fourni.

## 1. À quoi sert l'application ?

L'application permet aux élèves de consulter les instruments proposés à
la location par l'école de musique, de filtrer les instruments
disponibles ou par famille, et de les trier par prix.

## 2. Tableau des propriétés (`proprietes.md`)

  ------------------------------------------------------------------------------
  Étiquette       Information / Écran       Sert à       Sorte de    Unique ?
                  exemple                                valeur      
  --------------- ------------- ----------- ------------ ----------- -----------
  `nom`           Violon 3/4    Liste       afficher     texte       non

  `famille`       cordes, vents Liste       afficher,    texte       non
                  ou                        filtrer                  
                  percussions                                        

  `prixMensuel`   25            Liste       afficher,    nombre      non
                                            trier                    

  `dejaLoue`      `false` si    --- (non    filtrer      vrai/faux   non
                  disponible,   affiché)                             
                  `true` si                                          
                  déjà loué                                          

  `taille`        enfant ou     Détail      afficher     texte       non
                  adulte                                             

  `description`   Avec étui et  Détail      afficher     texte       non
                  archet.                                            

  `id`            1, 2 ou 3     --- (non    identifier   nombre      oui
                                affiché)    chaque fiche             
  ------------------------------------------------------------------------------

### Pourquoi le nom ne suffit-il pas ?

Le nom ne suffit pas, car deux instruments portent le même nom « Violon
3/4 ». L'un est disponible et l'autre est déjà loué. Il faut donc un
`id` différent pour distinguer leurs fiches.

### Remarques sur les types

-   `prixMensuel` est un nombre, par exemple `25`, et non le texte
    `"25 francs"`, afin de permettre le tri par prix.
-   `dejaLoue` est un booléen : `false` signifie que l'instrument est
    disponible ; `true` signifie qu'il est déjà loué.
-   `famille` est un texte parmi les valeurs prévues : `cordes`, `vents`
    ou `percussions`.
-   `id` est différent pour chaque instrument.

## 3. Fichier `instruments.json`

Copiez le contenu ci-dessous dans un fichier nommé `instruments.json`.

``` json
[
  {
    "id": 1,
    "nom": "Violon 3/4",
    "famille": "cordes",
    "prixMensuel": 25,
    "dejaLoue": false,
    "taille": "enfant",
    "description": "Avec étui et archet."
  },
  {
    "id": 2,
    "nom": "Violon 3/4",
    "famille": "cordes",
    "prixMensuel": 25,
    "dejaLoue": true,
    "taille": "enfant",
    "description": "Étui neuf, archet à remplacer."
  },
  {
    "id": 3,
    "nom": "Flûte traversière",
    "famille": "vents",
    "prixMensuel": 30,
    "dejaLoue": false,
    "taille": "adulte",
    "description": "Révisée en août."
  }
]
```

## 4. Vérifier le fichier

1.  Enregistrez `instruments.json` dans le dossier de l'exercice.
2.  Ouvrez `controle-json.html` dans votre navigateur.
3.  Copiez tout le contenu de `instruments.json` et collez-le dans
    l'outil.
4.  Cliquez sur **Contrôler**.
5.  Vérifiez que l'outil affiche en vert : **« Valide : 3 fiches, toutes
    avec les mêmes étiquettes. »**
6.  Vérifiez que `prixMensuel` est reconnu comme un nombre et `dejaLoue`
    comme un vrai/faux.

## 5. Vérification avec un camarade

Question à poser : « Avec ce fichier, ma page peut-elle afficher
seulement les cordes disponibles, triées par prix ? »

**Réponse : oui.** - `famille` permet de sélectionner les instruments de
la famille `cordes`. - `dejaLoue` permet de sélectionner les instruments
disponibles (`false`). - `prixMensuel` permet de trier les instruments
du moins cher au plus cher.

## À retenir

Le mini-brief fournit trois instruments. Le fichier JSON contient donc
trois fiches, avec les mêmes étiquettes et un identifiant différent pour
chacune.

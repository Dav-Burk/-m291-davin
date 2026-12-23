# Releve des erreurs — brocante.json

| Ligne initiale | Ce qui etait ecrit | Correction | Regle |
| ---: | --- | --- | --- |
| 4 | `'objet'` | `"objet"` | Les noms de proprietes JSON utilisent des guillemets doubles. |
| 12 | `prix` | `"prix"` | Chaque nom de propriete doit etre entre guillemets doubles. |
| 21 | `"Bon",` | `"Bon"` | La derniere propriete d'un objet ne se termine pas par une virgule. |
| 27 | `False` | `false` | Les booleens JSON s'ecrivent en minuscules. |
| 30 | `}` sans virgule | `},` | Les objets d'une liste doivent etre separes par une virgule. |
| 33 | `"pirx"` | `"prix"` | Les fiches doivent utiliser les memes noms de proprietes. |
| 41 | `"false"` | `false` | Un booleen ne doit pas etre entre guillemets, sinon c'est du texte. |

Si `"false"` reste entre guillemets, le programme recoit le texte `"false"` et non la valeur booleenne `false`. Un test tel que `if (objet.vendu)` considere alors cette chaine non vide comme vraie.

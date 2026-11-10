# Les quatre états de Phare

Remplissez une ligne par test, avec ce que vous **voyez**, pas ce que vous attendiez. Recopiez les messages de la console tels quels, même en anglais.

| Test | Ce que montre la page | Ce que dit la console | Onglet Réseau : fichier et code |
| --- | --- | --- | --- |
| 1. `data.json`, réseau lent (3G) | « Chargement des lieux… » pendant l'attente, puis le message disparaît et les 30 cartes s'affichent | Rien (aucune erreur) | `data.json` : 200 |
| 2. `data-absent.json`, sans `.catch` | « Chargement des lieux… » reste affiché, aucune carte | `GET .../data-absent.json 404 (Not Found)` puis `Uncaught (in promise) SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON` | `data-absent.json` : 404 |
| 3. `data-absent.json`, avec `.catch` | « Impossible de charger les lieux. Rechargez la page dans un moment. » | `GET .../data-absent.json 404 (Not Found)` puis `SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON` | `data-absent.json` : 404 |
| 4. `data-absent.json`, avec le contrôle `reponse.ok` | « Impossible de charger les lieux. Rechargez la page dans un moment. » | `GET .../data-absent.json 404 (Not Found)` puis `Error: Fichier introuvable : code 404` | `data-absent.json` : 404 |
| 5. `casse.json` | « Impossible de charger les lieux. Rechargez la page dans un moment. » | `SyntaxError: Expected double-quotes property name in JSON at position … (line 28 column 3)` | `casse.json` : 200 |
| 6. `vide.json`, avant le contrôle de la liste vide | Page vide : ni carte, ni message | Rien (aucune erreur) | `vide.json` : 200 |

## Deux questions

1. Dans quel test l'onglet Réseau dit-il `200` alors que la page échoue ? Pourquoi ?

   Réponse : Au test 5 (`casse.json`). Le fichier existe et le serveur l'envoie bien, donc le code est 200. Mais son contenu n'est pas du JSON valide (virgule en trop à la fin de la ligne 27, avant l'accolade), donc `.json()` échoue et le `.catch` affiche l'erreur. Le code de statut dit seulement que le fichier est arrivé, pas qu'il est lisible.

2. Au test 2, que devient le message « Chargement des lieux… » ? Qu'est-ce que la personne qui attend en conclut ?

   Réponse : Il reste affiché pour toujours, car personne ne l'efface : le premier `.then` plante et le second ne s'exécute jamais. La personne pense que la page est encore en train de charger, attend, puis croit que le site est lent ou en panne, sans savoir qu'il y a une erreur ni qu'elle devrait recharger.

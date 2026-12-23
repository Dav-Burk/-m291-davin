# Les étiquettes de la location d'instruments

Une ligne par étiquette. La colonne « Sert à » répond aux questions 2, 3 et 4 de la méthode : afficher, filtrer, trier. Une étiquette qui ne sert à rien de tout cela n'entre pas dans le fichier, sauf `id`.

| Étiquette | Écran | Sert à (afficher, filtrer, trier) | Sorte de valeur | Unique ? | Exemple |
| --- | --- | --- | --- | --- | --- |
| `id` | aucun | distinguer les fiches | nombre | oui | `1` |
| `nom` | Liste et Détail | afficher | texte | non | `Violon 3/4` |
| `famille` | Liste | afficher, filtrer | texte | non | `cordes`, `vents`, `percussions` |
| `prixMensuel` | Liste | afficher, trier | nombre | non | `25` |
| `disponible` | aucun | filtrer | vrai/faux | non | `true` |
| `taille` | Détail | afficher | texte | non | `enfant`, `adulte` |
| `description` | Détail | afficher | texte | non | `Avec étui et archet.` |

Pourquoi le nom de l'instrument ne suffit pas à distinguer les fiches (une phrase) : les deux instruments « Violon 3/4 » ont le même nom, mais l'un est disponible et l'autre est déjà loué; seul leur `id` permet de distinguer les deux fiches.

Suggestion de l'IA que j'ai refusée, et pourquoi : ajouter une étiquette `marque` serait tentant, mais le mini-brief ne demande ni de l'afficher, ni de filtrer ou de trier dessus; elle ne doit donc pas entrer dans le fichier.

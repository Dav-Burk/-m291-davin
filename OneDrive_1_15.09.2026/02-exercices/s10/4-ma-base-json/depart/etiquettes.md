# Mes étiquettes

Projet : (MaMétéo)

Une ligne par étiquette. Chaque étiquette, sauf `id`, doit servir à afficher, filtrer ou trier sur au moins un écran de votre brief (méthode en 6 questions, exercice 3).

| Étiquette | Écran du brief qui l'affiche | Sert à (afficher, filtrer, trier) | Sorte de valeur (texte, nombre, vrai/faux) | Unique ? | Exemple |
| --- | --- | --- | --- | --- | --- |
| `id` | aucun | distinguer les fiches | texte | oui | `baulmes` |
| `name` | Liste, recherche, organisation | afficher et rechercher un lieu | texte | non | `Yverdon-les-Bains` |
| `time` | Liste et trajet | afficher l'heure de passage | texte (`HH:MM`) | non | `17:30` |
| `favorite` | Liste et organisation | afficher et modifier le favori | vrai/faux | non | `true` |

Le nom ne suffit pas a distinguer les fiches car plusieurs trajets ou lieux peuvent partager un nom; l'identifiant reste unique et stable.

Les 5 premieres fiches sont saisies manuellement. Les suivantes sont des lieux publics de Suisse romande, sans donnees personnelles.

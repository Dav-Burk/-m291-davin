# Parcours utilisateur principal

```text
Accueil
  ├─ Choisir un lieu du trajet d’aujourd’hui
  ├─ Rechercher un lieu suivi
  │    ├─ Résultat trouvé → ouvrir le détail météo
  │    └─ Aucun résultat → effacer/modifier la recherche
  ├─ Ouvrir « Les lieux de votre trajet »
  │    ├─ Voir les trajets et jours associés
  │    ├─ Modifier ou créer un trajet
  │    ├─ Choisir des lieux et heures
  │    ├─ Enregistrer → confirmation et sauvegarde locale
  │    ├─ Afficher la carte → repères et lien OpenStreetMap
  │    └─ Ajouter un lieu → rechercher → choisir une suggestion → valider
  └─ Détail météo
       └─ Prévisions heure par heure
            └─ Retour au détail puis à l’accueil
```

Le scénario nominal est décrit par le code actuel; la réussite du parcours par une personne externe reste à observer. Les retours/erreurs réseau et l’autorisation des rappels font partie des situations à tester.

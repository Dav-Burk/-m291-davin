# Maquette finale — description de l’interface implémentée

Cette fiche documente l’interface actuelle, qui sert de maquette fonctionnelle. Elle ne contient pas de capture d’écran intégrée.

## Accueil

- En-tête : logo et liens « Les lieux de votre trajet » / « Accueil »; navigation mobile en bas sur petit écran.
- Sans trajet actif aujourd’hui : liste des lieux en deux colonnes sur grand écran.
- Avec trajet actif : résumé météo à gauche, prochain lieu à droite; les autres lieux restent regroupés en deux colonnes sous l’en-tête « Vos lieux ».
- Les lieux affichent l’heure de passage, la condition météo, la température, le vent et les nuages.
- La recherche filtre les lieux et affiche un état vide si nécessaire.

## Organisation

- Liste des trajets, jours d’affectation, activation, étapes et heures.
- Rappels par lieu, sous réserve de l’autorisation navigateur.
- Carte OpenStreetMap dépliable avec repères météo et liens d’itinéraire.
- Formulaire de recherche/ajout avec suggestions et erreurs explicites.

## Détails

- Écran de détails regroupant température, vent, nuages, humidité et précipitations.
- Écran séparé de prévisions heure par heure.

## Source et vérification

La structure est dans `../index.html`, la présentation et les règles responsive dans `../app.css`, la logique dans `../app.js`. Les wireframes sont dans [wireframes.md](wireframes.md). Contrôle local observé à 390 px et au grand écran; l’URL publiée reste à confirmer.

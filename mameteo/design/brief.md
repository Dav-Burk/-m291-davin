# Brief produit — synthèse de travail

> Document reconstitué à partir du projet et de ses consignes connues. Il ne remplace pas le brief pédagogique original; Davin doit le comparer aux documents officiels avant la remise.

## Contexte

MaMétéo est une application web de météo orientée vers des lieux et horaires de passage récurrents. Elle cible une personne qui veut savoir quel temps il fera à l’endroit où elle va se trouver.

## Besoin principal

Consulter rapidement la météo d’un lieu de trajet, gérer les lieux et horaires utiles, et retrouver un trajet sur les jours de la semaine.

## Parcours prévu

1. Ouvrir l’accueil et repérer le prochain lieu/heure.
2. Parcourir ou rechercher d’autres lieux.
3. Ouvrir un détail météo et des prévisions horaires.
4. Organiser des trajets, leurs jours et horaires, et éventuellement un rappel.
5. Ajouter un lieu par recherche géographique.

## Contenu et contraintes visibles dans le produit

- Catalogue initial local dans `data.json`, chargé par `fetch`.
- Prévisions et géocodage fournis par les services Open-Meteo.
- Carte intégrée d’OpenStreetMap, avec attribution dans l’interface.
- Préférences et trajets enregistrés dans le navigateur avec `localStorage`.
- Interface responsive et comportement adapté à la préférence de réduction des mouvements.
- Les fonctions météo, recherche géographique, carte et notifications dépendent respectivement du réseau ou des permissions du navigateur.

## Indicateurs de réussite proposés

- La personne repère sans aide son prochain lieu et son horaire.
- Elle retrouve un lieu par recherche et comprend l’état vide.
- Elle peut enregistrer un trajet pour un jour et l’identifier après rechargement.
- Les erreurs de saisie sont visibles et expliquées.
- Le parcours reste utilisable au clavier et à 390 px.

Ces indicateurs sont à mesurer; ils ne sont pas déclarés réussis par ce document.

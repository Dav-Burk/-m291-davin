# MaMétéo

**Auteur :** Davin (Dav-Burk)  
**Public :** personnes qui suivent régulièrement quelques lieux et veulent consulter la météo à l’heure de leur passage.  
**Application :** [ouvrir MaMétéo sur GitHub Pages](https://dav-burk.github.io/-m291-davin/mameteo/)

MaMétéo affiche les prévisions météo des lieux suivis, permet de rechercher et d’ajouter des lieux, puis d’organiser des trajets réutilisables pendant la semaine. Les données météo viennent d’Open-Meteo. Le catalogue initial de 20 lieux est chargé depuis `data.json`; les préférences et trajets de chaque navigateur sont conservés dans `localStorage`.

## Écarts avec la maquette

- L’application ajoute une recherche de lieux, des prévisions détaillées et un organisateur hebdomadaire pour rendre le parcours utilisable.
- Les dessins météo fournis pour les cartes ont été découpés en images PNG transparentes dans `assets/weather/`. Ils sont affichés en entier derrière les informations météo.
- Le bouton du trajet affiche une carte OpenStreetMap avec un repère météo actuel pour chaque lieu. L’attribution OpenStreetMap est visible sous la carte.
- La météo et le géocodage nécessitent une connexion Internet. Open-Meteo est attribué dans l’interface.

## Micro-interactions

- Survol et clic des cartes, liens et boutons : légère élévation puis retour à la position normale. **Il dit :** « J’ai vu que cet élément est interactif. »
- Changement de page : le contenu apparaît avec un court mouvement vertical. **Il dit :** « Le nouvel écran vient de s’ouvrir. »
- Recherche de lieu : les suggestions apparaissent au fil de la saisie et se parcourent au clavier. **Il dit :** « Voici les lieux qui correspondent à ma recherche. »

Les animations sont désactivées ou réduites quand le système demande de limiter les mouvements.

## Sources des icônes

- `assets/logo-mameteo.svg` : logo du projet, conservé en SVG dans le dépôt. Licence : création du projet réservée à Davin; aucune bibliothèque ni source externe n’est embarquée.
- `assets/weather/*.png` : dessins météo fournis par Davin, découpés depuis ses planches de design et gardés en PNG.
- Les petits symboles météo sont des caractères Unicode; aucune bibliothèque d’icônes n’est utilisée.

## Journal IA

1. **Demande :** intégrer les dessins météo fournis dans les cartes des lieux. **Proposition de l’IA :** utiliser les images météo selon le code météo. **Correction manuelle de Davin :** garder l’image entière et conserver les informations dans la zone centrale.
2. **Demande :** ajouter des animations. **Proposition de l’IA :** animer l’entrée des écrans et les états de survol/clic. **Correction manuelle de Davin :** les animations doivent rendre l’utilisation plus agréable; les préférences de réduction des mouvements sont respectées.
3. **Demande :** vérifier les critères de rendu. **Proposition de l’IA :** charger le catalogue JSON et préparer la documentation/tests. **Correction manuelle de Davin :** le travail demandé couvre les corrections faisables avant de refaire le point sur le reste.

## État du projet

- Fonctionnalités présentes : recherche et ajout de lieux, cartes météo, détails, trajets hebdomadaires, rappels navigateur et liens OpenStreetMap.
- À faire avant remise : vérifier le site Pages en fenêtre privée à 390 px et sur ordinateur, compléter le test croisé et le retest avec un camarade, confirmer les commits des semaines demandées, puis renseigner le hash final dans `release/RELEASE.md`.
- Le projet doit être servi par un serveur HTTP (par exemple GitHub Pages) pour que `fetch("data.json")` fonctionne; ouvrir directement `index.html` comme fichier ne permet pas de charger le JSON.

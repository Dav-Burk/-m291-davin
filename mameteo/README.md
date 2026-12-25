Site : https://dburkhardt.eleves.mediamatique.ch/mameteo/
Dépôt : https://github.com/Dav-Burk/-m291-davin


# MaMétéo

- **Auteur :** Davin (Dav-Burk)
- **Public :** personnes qui suivent régulièrement quelques lieux et veulent consulter la météo à l’heure de leur passage.
- **Adresse publique :** à confirmer. L’ancienne adresse GitHub Pages a renvoyé une erreur 404 lors du contrôle du 19.12.2026; elle ne doit pas être présentée comme une publication valide.

MaMétéo affiche les prévisions météo des lieux suivis, permet de rechercher et d’ajouter des lieux, puis d’organiser des trajets réutilisables pendant la semaine. Les données météo viennent d’Open-Meteo. Le catalogue initial de 20 lieux est chargé depuis `data.json`; les préférences et trajets de chaque navigateur sont conservés dans `localStorage`.

## Dossier de conception

- [Index du dossier `design/`](design/README.md)
- [Dossier UX](UX.md)
- [Brief produit reconstitué](design/brief.md) — synthèse de travail, à comparer au brief officiel.
- [Wireframes](design/wireframes.md), [directions visuelles](design/directions-visuelles.md) et [maquette finale](design/maquette-finale.md).
- [Parcours utilisateur](design/user-flow.md), [persona hypothétique](design/persona.md), [pitch](design/pitch.md), [observation](design/test-utilisateur.md) et [itération](design/iteration.md).
- [Plan et résultats de tests](TESTS.md) · [informations de release](release/RELEASE.md).

La documentation de conception est basée sur le code et les demandes connues. Le persona reste une hypothèse; aucun test indépendant avec un camarade ni capture avant/après n’a été réalisé. L’adresse finale sur `mediamatique.ch` reste à obtenir.

## Écarts avec la maquette

- L’application ajoute une recherche de lieux, des prévisions détaillées et un organisateur hebdomadaire pour rendre le parcours utilisable.
- Les dessins météo fournis pour les cartes ont été découpés en images PNG transparentes dans `assets/weather/`. Ils sont affichés en entier derrière les informations météo.
- Le bouton du trajet affiche une carte OpenStreetMap avec un repère météo actuel pour chaque lieu. L’attribution OpenStreetMap est visible sous la carte.
- La météo et le géocodage nécessitent une connexion Internet. Open-Meteo est attribué dans l’interface.
- La version actuelle ajoute une mise en page particulière quand un trajet est actif aujourd’hui; les wireframes et critères utilisés sont documentés dans le dossier `design/`.

## Micro-interactions

- Survol et clic des cartes, liens et boutons : légère élévation puis retour à la position normale. **Il dit :** « J’ai vu que cet élément est interactif. »
- Changement de page : le contenu apparaît avec un court mouvement vertical. **Il dit :** « Le nouvel écran vient de s’ouvrir. »
- Recherche de lieu : les suggestions apparaissent au fil de la saisie et se parcourent au clavier. **Il dit :** « Voici les lieux qui correspondent à ma recherche. »

Les animations sont désactivées ou réduites quand le système demande de limiter les mouvements.

## Sources des icônes

- `assets/logo-mameteo.svg` : logo local du projet. Auteur et conditions d’utilisation à confirmer avant publication.
- `assets/weather/*.png` : dessins météo fournis par Davin, découpés depuis ses planches de design et gardés en PNG.
- Les petits symboles météo sont des caractères Unicode; aucune bibliothèque d’icônes ni Leaflet n’est embarqué.
- La carte est intégrée depuis OpenStreetMap dans une iframe; l’attribution est visible dans l’interface. Les données météo et la recherche de lieux utilisent les API Open-Meteo.
- DM Sans et Fraunces sont importées depuis Google Fonts dans `app.css`; ce chargement nécessite Internet. Vérifier et consigner les licences des ressources utilisées avant la remise finale.

## Journal IA

1. **Demande :** intégrer les dessins météo fournis dans les cartes des lieux. **Proposition de l’IA :** utiliser les images météo selon le code météo. **Correction manuelle de Davin :** garder l’image entière et conserver les informations dans la zone centrale.
2. **Demande :** ajouter des animations. **Proposition de l’IA :** animer l’entrée des écrans et les états de survol/clic. **Correction manuelle de Davin :** les animations doivent rendre l’utilisation plus agréable; les préférences de réduction des mouvements sont respectées.
3. **Demande :** vérifier les critères de rendu. **Proposition de l’IA :** charger le catalogue JSON et préparer la documentation/tests. **Correction manuelle de Davin :** le travail demandé couvre les corrections faisables avant de refaire le point sur le reste.

## État du projet

- Fonctionnalités présentes : recherche et ajout de lieux, cartes météo, détails, trajets hebdomadaires, rappels navigateur réglables de 30 min à 24 h par pas de 30 min, et liens OpenStreetMap.
- Les contrastes des textes atténués, accentués, de statut et sur fond sombre ont été ajustés; les rapports mesurés et les limites des tests sont indiqués dans [UX.md](UX.md).
- À faire avant remise : faire valider le brief/persona, tester sur la véritable adresse publiée et en fenêtre privée, effectuer le test croisé avec un camarade, vérifier les licences et commits, puis renseigner les informations de release.
- Le projet doit être servi par un serveur HTTP (par exemple GitHub Pages) pour que `fetch("data.json")` fonctionne; ouvrir directement `index.html` comme fichier ne permet pas de charger le JSON.

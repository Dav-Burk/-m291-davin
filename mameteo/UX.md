# Dossier UX — MaMétéo

**État de preuve :** analyse du code et essais locaux dans Go Live le 19.12.2026; l’application n’était pas sur son adresse finale. Florian a aussi effectué un test de cinq secondes et une tâche de localisation. Ce retour ponctuel est consigné dans l’[avis de Florian](avis-camarade-florian.md) et dans l’exercice e2-7; il ne couvre pas le scénario principal décrit ici.

## 1. Pour qui, pour quoi

Le persona est une **hypothèse de conception**, non validée par un entretien : une personne qui repasse par plusieurs lieux à des heures prévisibles et veut consulter la météo au moment de son passage, pas seulement la météo actuelle.

- **Tâche principale :** consulter les conditions météo des lieux d’un trajet, puis retrouver ces lieux et horaires les jours suivants.
- **Apport de MaMétéo :** associer des lieux et heures à un trajet hebdomadaire, mettre en évidence le prochain passage et accéder au détail météo et aux prévisions horaires.
- **À vérifier :** la pertinence de ce besoin et le vocabulaire avec une personne extérieure.

Voir le [persona de travail](design/persona.md), le [pitch](design/pitch.md) et le [parcours](design/user-flow.md).

## 2. Du brief au site

Le brief ci-dessous est une synthèse produit à partir du dépôt et des consignes connues; ce n’est pas une reproduction du brief pédagogique officiel. Le détail des écrans est dans les [wireframes](design/wireframes.md).

| Besoin / écran | Réponse dans l’application | Emplacement |
| --- | --- | --- |
| Repérer les lieux suivis | Recherche locale, cartes météo et état vide | `index.html` (`#accueil`), `app.js` (`renderPlaces`) |
| Préparer un trajet | Trajets hebdomadaires, étapes, horaires, rappels, carte | `index.html` (`#organisation`), `app.js` (`renderWeekPlanner`) |
| Comprendre une prévision | Détail température/vent/nuages, puis prévision horaire | `index.html` (`#precision`, `#precision-plus`) |
| Ajouter une destination | Recherche géographique, suggestions clavier, heure et validation | `index.html` (`#add-place-form`), `app.js` (formulaire et géocodage) |

Écarts et limites : les services météo, géocodage et carte ont besoin du réseau; le parcours de rappel dépend de la permission du navigateur; l’adresse publique finale n’est pas connue. La [maquette finale décrite](design/maquette-finale.md) relie les écrans aux fichiers actuels.

## 3. Les cinq critères

| Critère | Éléments observés | État |
| --- | --- | --- |
| Lisibilité | Hiérarchie par titres, cartes et métriques; unités explicites; détails séparés par écran. Certains libellés sont petits à 390 px et doivent encore être revus sur un téléphone. | Bon socle, contrôle physique restant. |
| Navigation | Liens Accueil/Trajet, navigation mobile et retours depuis les détails. Les écrans sont accessibles par hash et le test local a couvert les quatre écrans. | Parcours fonctionnel en local; test réel restant. |
| Retour visuel | États `status`/`alert`, suggestions avec état et résultats, confirmation d’ajout, bouton de carte avec état développé. | Comportements constatés localement; erreurs réseau toujours possibles. |
| Cohérence | Variables CSS partagées, mêmes composants de lieu/planification, copie `release/` synchronisée au dernier contrôle. | Cohérent; resynchroniser les fichiers avant la remise. |
| Accessibilité visuelle | Focus `:focus-visible`, libellés et rôles pour les erreurs/suggestions, réduction des mouvements; contrastes de texte mesurés et améliorés. | Partiel : clavier et préférence de mouvement testés localement; contrôle complet au lecteur d’écran non fait. |

### Mesures de contraste après correction

Rapports calculés selon la formule WCAG pour les couleurs CSS et leurs fonds d’usage. Pour du texte normal, cible retenue : 4,5:1.

| Texte | Fond | Rapport |
| --- | --- | ---: |
| Texte atténué `#596575` | Fond principal `#f8f7f3` | 5,53:1 |
| Texte atténué `#596575` | Panneau `#e9edf0` | 5,03:1 |
| Texte atténué `#596575` | Panneau sombre `#dce3e9` | 4,57:1 |
| Accent `#a24831` | Fond principal `#f8f7f3` | 5,59:1 |
| Accent `#a24831` | Fond doux `#f0ded5` | 4,59:1 |
| Statut `#476f53` | Fond principal `#f8f7f3` | 5,34:1 |
| Texte subtil sombre `#9eadba` | Fond de navigation `#173d58` | 4,95:1 |
| Texte clair `#c3ccd4` | Fond sombre `#192d45` | 8,59:1 |
| Accent clair `#f0b29e` | Fond sombre `#192d45` | 7,70:1 |

Les valeurs sont meilleures que les mesures initiales (4,27:1, 4,43:1 et 4,33:1). Ce calcul ne remplace pas un audit de chaque état/couleur, des frontières de composants, ni un contrôle avec outil d’accessibilité.

## 4. Ce que le test a changé

Une demande explicite de Davin a précisé la disposition souhaitée quand un trajet est actif : le prochain lieu près du résumé météo, puis les autres lieux en deux colonnes. Le code actuel sépare le prochain lieu et les autres cartes dans `renderPlaces`; les règles responsive sont dans `app.css`.

Le contrôle local à 390 px a confirmé qu’une recherche « Lausanne » montre une seule carte et qu’une recherche sans résultat affiche l’état vide. Le contrôle a d’abord révélé un débordement de 81 px sur une carte météo mobile : sa hauteur minimale combinée au ratio d’image imposait une largeur trop grande. Une largeur mobile explicite et un ratio adapté ont corrigé ce débordement. Après correction, les quatre écrans ont été vérifiés à 390 px dans les deux copies, racine et `release/`, sans débordement horizontal. Le contrôle précédent en grand écran a observé le lieu suivant à droite du résumé et les lieux suivants en deux colonnes.

Cette itération découle d’une consigne de Davin, pas d’un test indépendant. Aucun fichier de capture avant/après ni commit final n’est disponible. Le journal et les emplacements de preuve sont dans [itération](design/iteration.md).

## 5. Ce qui reste faible

Un retour indépendant de Florian existe, mais il reste ponctuel et ne valide pas encore le persona ni le bénéfice du trajet hebdomadaire. Le scénario principal doit être testé avec d’autres personnes et sur l’application publiée. Les appels Open-Meteo ont aussi renvoyé 429/503 pendant certains essais; les notifications étaient bloquées par la permission du navigateur.

Avec une semaine de plus : faire observer la tâche principale par deux personnes, capturer avant/après, noter leurs hésitations sans les orienter, traiter le problème le plus fréquent, puis refaire les tests sur la publication et un vrai téléphone.

Le détail des éléments impossibles à confirmer sans Davin, un camarade ou l’école est dans [RESTE-A-FAIRE.md](RESTE-A-FAIRE.md).

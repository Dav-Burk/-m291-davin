# Tests

## 1. Mon plan de test

À exécuter sur GitHub Pages, une fois en fenêtre privée et une fois à 390 px. Les résultats ci-dessous restent à remplir après les essais réels.

| N° | Ce qu'on teste | Étapes | Résultat attendu | Résultat obtenu | OK ? |
| --- | --- | --- | --- | --- | --- |
| 1 | Chargement initial | Ouvrir la page Pages en fenêtre privée | Les lieux du catalogue s’affichent avec leurs prévisions, sans erreur de chargement JSON | À tester | À tester |
| 2 | Recherche | Rechercher « Lausanne », puis une chaîne sans résultat | Le lieu correspondant reste visible; le message « Aucun lieu… » apparaît pour une recherche vide | À tester | À tester |
| 3 | Ajouter un lieu | Ouvrir l’organisation, saisir une ville, choisir une suggestion et une heure valide, puis ajouter | Le lieu est ajouté et une prévision apparaît | À tester | À tester |
| 4 | Validation du formulaire | Essayer une heure invalide, puis saisir un nom sans choisir une suggestion | Le lieu n’est pas ajouté et une explication apparaît dans `#erreurs` | À tester | À tester |
| 5 | Trajet hebdomadaire | Créer un trajet, l’enregistrer pour un jour, changer de jour puis revenir | Le trajet reste associé au jour sélectionné et ses étapes s’affichent | À tester | À tester |
| 6 | Petit écran et animations | Ouvrir la page à 390 px, chercher un lieu et naviguer; activer « réduire les animations » dans le système | Aucun défilement horizontal; les interactions restent compréhensibles et les animations sont réduites | À tester | À tester |

## 2. Test croisé reçu (semaine 16)

- **Camarade :** à compléter
- **Date :** à compléter
- **Tâche :** à compléter
- **Observations :** à compléter après le test croisé
- **Réussite :** à compléter (réussie / réussie avec aide / abandonnée, durée)

## 3. Ce que j'ai corrigé

| Problème | Gravité | Commit |
| --- | --- | --- |
| Le projet ne chargeait pas un catalogue JSON de 20 lieux | À confirmer par test | À lier après commit |
| Leaflet était chargé depuis un CDN externe, contrairement à la contrainte sans bibliothèque | À confirmer par test | À lier après commit |
| Le formulaire n’affichait pas les erreurs dans `#erreurs` | À confirmer par test | À lier après commit |

## 4. Nouveau test (semaine 17)

À refaire après les corrections et à remplir avec les observations réelles.

| N° | Avant | Après | OK ? |
| --- | --- | --- | --- |
| 1 | À compléter | À compléter | À tester |
| 2 | À compléter | À compléter | À tester |
| 3 | À compléter | À compléter | À tester |
| 4 | À compléter | À compléter | À tester |
| 5 | À compléter | À compléter | À tester |
| 6 | À compléter | À compléter | À tester |

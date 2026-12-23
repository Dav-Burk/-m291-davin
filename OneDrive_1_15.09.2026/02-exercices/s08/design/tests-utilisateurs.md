# Protocole de test utilisateur — MaMétéo

## État de passation

**Un retour d'un camarade, Florian, a été recueilli** avec un test de cinq secondes et une tâche de localisation portant sur l'organisation des trajets. Ce retour est consigné ci-dessous et dans l'[avis complet de Florian](../../../../mameteo/avis-camarade-florian.md). Il révèle une hésitation à trouver l'organisation des trajets depuis la liste des lieux.

Cette passation ne couvrait pas le scénario de la fiche ci-dessous (trouver un lieu calme ouvert après 19 h). La date, l'appareil et la durée totale ne sont pas consignés. Les notes de `mameteo/UX.md` décrivent par ailleurs des essais locaux par le propriétaire du projet, qui ne remplacent pas une observation indépendante.

## Retour de Florian

- **Test de cinq secondes :** Florian décrit l'application comme permettant de voir la météo des endroits où il va, peut-être selon l'heure. Il comprend l'idée générale, mais ne repère pas tout de suite la mise en avant du prochain lieu de passage.
- **Tâche de localisation :** pour organiser les lieux et les horaires de ses trajets, il hésite entre le bouton « Organiser vos trajets » dans l'en-tête et la liste des lieux. Il choisit le bouton après l'avoir relu.
- **Commentaire :** les températures, le vent et les nuages se comprennent vite. Florian suggère un accès à l'organisation près de la liste des lieux, car il n'a pas pensé immédiatement à chercher cette action en haut de la page.
- **Piste d'amélioration proposée :** ajouter un bouton secondaire « Modifier mes trajets » sous « Vos lieux suivants », en conservant le bouton existant dans l'en-tête. Cette proposition reste à valider après mise en œuvre et nouveau test.

## Scénario à lire à la personne

> Trouvez un lieu calme ouvert après 19 h et consultez sa fiche détaillée.

L'observateur ne guide pas la personne et ne justifie aucun choix. Il note ce qui se passe, pas une appréciation de la personne. Demander son accord avant de noter des paroles; ne pas relever de donnée personnelle.

## Feuille d'observation — à remplir lors d'une vraie passation

| Mesure | Résultat observé |
| --- | --- |
| Date et durée de la tâche | À relever |
| Appareil, largeur et mode d'entrée | À relever sans donnée personnelle |
| Tâche accomplie sans aide ? | À relever |
| Temps jusqu'à la fiche détaillée | À chronométrer |
| Hésitations / clics infructueux (avec étape) | À noter mot pour mot ou décrire |
| Remarques spontanées (si accord) | À noter sans interprétation |
| Difficulté de navigation clavier (Tab / Entrée) | À tester et décrire |
| Contraste du bouton principal au repos | Texte `#fffefa` sur fond `#192d45` (défini dans `mameteo/app.css`) : **13,85:1**, calcul WCAG des couleurs CSS. Les états de survol/focus restent à vérifier dans le navigateur. |

## Synthèse et actions — à remplir après le test

1. Friction la plus importante observée : **à déterminer après passation**.
2. Correctif prioritaire 1, lié à une observation : **à déterminer**.
3. Correctif prioritaire 2, lié à une observation : **à déterminer**.
4. Résultat après correction et nouveau test : **à déterminer**.

La passation reste nécessaire pour compléter et valider cet exercice. Les hypothèses de conception et les essais de l'auteur ne remplacent pas cette preuve.

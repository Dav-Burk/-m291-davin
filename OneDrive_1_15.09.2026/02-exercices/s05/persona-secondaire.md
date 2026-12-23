# Persona secondaire — profil antagoniste d'inclusion

**Profil fictif de conception, à valider avec une personne réelle :** retraitée de 64 ans qui consulte la météo sur un téléphone, parfois dehors, avec une vision de près moins confortable et peu d'habitude des formulaires à suggestions.

## Besoin et contraintes

Elle veut savoir si un déplacement prévu sera confortable et comprendre rapidement les conditions météo. Elle peut utiliser un écran étroit, augmenter le zoom, avoir une connexion instable et préférer un langage direct aux pictogrammes seuls.

## Quatre zones de conflit avec le persona principal

| Zone | Tension possible | Arbitrage inclusif |
| --- | --- | --- |
| Densité de l'accueil | Le persona principal veut voir plusieurs lieux d'un coup; le profil secondaire a besoin de repères et d'espace. | Garder les cartes scannables, hiérarchiser le prochain lieu et passer à une colonne sur petit écran. |
| Recherche et suggestions | La saisie rapide et le clavier profitent au persona principal; les suggestions en mouvement peuvent surprendre l'autre profil. | Conserver le texte, annoncer le nombre de résultats, accepter clavier et pointeur, ne pas déplacer le focus. |
| Icônes météo | Les pictogrammes accélèrent le balayage; ils peuvent être ambigus ou dépendre de la couleur. | Associer chaque icône à un libellé et une valeur textuelle avec unité. |
| Rappels et permissions | Les notifications automatisent le trajet; une demande de permission immédiate peut être inattendue. | Expliquer le bénéfice avant de demander la permission, laisser le rappel facultatif et donner un état clair si le navigateur le refuse. |

## Décisions communes

- Texte courant d'au moins `16px`, zoom navigateur conservé et mise en page sans débordement à `200%`.
- Contraste du texte normal d'au moins `4.5:1`, indicateurs de focus visibles et navigation complète au clavier.
- Les icônes ne sont jamais l'unique moyen de transmettre une condition météo.
- Les erreurs gardent les valeurs saisies et proposent une correction; aucune fonctionnalité n'exige une notification.

Cette matrice est un outil de conception inspiré de l'accessibilité WCAG AA et des principes eCH-0059; elle ne remplace ni une évaluation normative complète ni un test avec les personnes concernées.

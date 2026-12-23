# Audit des 4 scénarios — caisse du kiosque

Les résultats de la colonne « constat » ont été vérifiés dans le navigateur, en rechargeant la page entre chaque scénario. Comme cette vérification a été faite après l'exécution, les prédictions ci-dessous sont une reconstitution et non des réponses consignées avant les clics.

| Scénario | Prédiction raisonnée | Constat dans le navigateur |
| --- | --- | --- |
| Frites | `0 + "6"` transforme le total en chaîne : l'affichage devient `06 CHF`, pas `6 CHF`. | `06 CHF` |
| Frites puis boisson | Les chaînes sont concaténées : `"06" + "4"` donne `"064"`. | `064 CHF` |
| Frites, code `PALEO`, appliquer | La comparaison stricte attend `"paleo"` en minuscules; `PALEO` ne correspond pas et le total ne change pas. | `06 CHF`; la remise ne s'applique pas. |
| Frites, vider, puis frites | Le bouton vide l'affichage mais laisse `total` en mémoire à `"06"`; le clic suivant concatène encore `"6"`. | `066 CHF` |

## Causes techniques

1. **Type `Number` vs `String` et conversion arithmétique :** ajouter `"6"` ou `"4"` ajoute du texte et non une valeur numérique.
2. **Casse du code promo :** la comparaison stricte distingue `"PALEO"` de `"paleo"`.
3. **Mémoire interne :** « Vider le plateau » remet le texte de l'affichage à zéro sans remettre la variable `total` à `0`.

Le code de départ est conservé pour que les défauts restent observables pendant l'exercice.

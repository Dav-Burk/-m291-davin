# Audit visuel — daltonismes et basse vision

## Périmètre et limites

Projet examiné : MaMétéo, selon l'analyse et les essais locaux consignés le 19.12.2026 dans `mameteo/UX.md`. Les captures ne sont pas conservées ici. L'émulation DevTools des profils deutéranopie, protanopie et tritanopie n'a pas été effectuée; les constats ci-dessous sont une revue du code et des preuves disponibles, pas un résultat de simulation ni un test avec une personne daltonienne.

## Contrôles

| Information | Moyen visuel repéré | Contrôle disponible | Résultat et action |
| --- | --- | --- | --- |
| Température, vent et nuages | Libellés et valeurs textuelles avec unités, en plus de la mise en forme | Le dossier UX confirme la présence des unités explicites | L'information ne repose pas uniquement sur une teinte. Refaire le contrôle dans l'interface publiée. |
| Erreurs et états de chargement | Zones `status`/`alert` et messages textuels | Comportements locaux consignés dans `mameteo/UX.md` | Garder les messages; vérifier aussi le contraste de chaque fond d'état. |
| Favoris | Icône étoile pleine ou vide et bouton avec nom accessible | Présent dans le code; aucune simulation de vision des couleurs consignée | Le contour et le nom doivent rester distinguables sans couleur; à vérifier après émulation. |
| Suggestions clavier | Option active, attributs ARIA et texte annoncé | Parcours clavier local consigné; lecteur d'écran complet non testé | Le focus et `aria-selected` fournissent des signaux non chromatiques; tester leur rendu et annonce. |
| Carte météo | Couleurs de statut et accent | Quelques paires de texte sont mesurées dans `mameteo/UX.md` | Les mesures documentées dépassent 4,5:1 pour les paires testées; elles ne couvrent pas chaque état ni les contours des composants. |

## Actions avant remise

1. Dans les DevTools, activer successivement deutéranopie, protanopie et tritanopie.
2. Vérifier les états favori, erreur, chargement, sélection clavier et météo, sans inférer une information à partir de la couleur seule.
3. Noter les défauts et ajouter un mot, une forme ou une icône lorsque deux états deviennent indiscernables.
4. Répéter à 200 % de zoom et vérifier que les libellés, focus et messages restent visibles.

**Conclusion :** la revue de code trouve plusieurs signaux textuels et icônes qui complètent la couleur. La conformité sous les trois émulations et en basse vision reste **non vérifiée** jusqu'à l'exécution des contrôles ci-dessus.

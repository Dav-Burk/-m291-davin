# Design roast — grille d'audit

Notes de 1 (bloquant) à 5 (satisfaisant). Les constats ci-dessous s'appuient sur les styles et éléments présents dans les quatre pages fournies.

| Écran | Lisibilité | Navigation | Feedback | Cohérence | Accessibilité |
| --- | ---: | ---: | ---: | ---: | ---: |
| 01 — Mur de texte | 1 | 2 | 2 | 2 | 1 |
| 02 — Labyrinthe | 2 | 1 | 1 | 1 | 2 |
| 03 — Silence | 1 | 1 | 1 | 2 | 1 |
| 04 — Carnaval | 1 | 2 | 2 | 1 | 1 |

## 01 — Mur de texte

- **Lisibilité — 1 :** les titres, liens et paragraphes sont tous ramenés à `11px`, en Times, et le texte du H1 forme un long bloc sans hiérarchie. **Correction :** corps à `16px` minimum, interligne `1.5`, H1 à `32px`, H2 à `24px`, avec une largeur de lecture d'environ `65ch`.
- **Navigation — 2 :** huit liens génériques sont alignés sans page active ni regroupement. **Correction :** limiter la navigation aux destinations utiles, expliciter les libellés et marquer la page courante avec `aria-current="page"`.
- **Feedback — 2 :** les liens sont cliquables mais aucun état de focus ou de survol n'est défini. **Correction :** ajouter un contour `:focus-visible` d'au moins `3px` et un état de survol distinct.
- **Cohérence — 2 :** la navigation et le contenu partagent une seule échelle typographique. **Correction :** définir une échelle de titres et des espacements cohérents de `8px` ou `16px`.
- **Accessibilité — 1 :** le texte `#888` sur blanc est proche de `3.5:1`, sous les `4.5:1` requis pour du texte normal. **Correction :** choisir une couleur de texte atteignant au moins `4.5:1`, puis mesurer le ratio.

## 02 — Labyrinthe

- **Lisibilité — 2 :** le texte explicatif est à `13px` et noyé dans une consigne de navigation en plusieurs étapes. **Correction :** porter le corps à `16px` et présenter les étapes comme une liste numérotée.
- **Navigation — 1 :** les liens « menu », « espace » et « plus » ne disent pas où ils mènent et les instructions cachent le chemin derrière plusieurs niveaux. **Correction :** remplacer ces libellés par des destinations explicites et ajouter une navigation visible dans l'en-tête.
- **Feedback — 1 :** les liens ont tous `href="#"`; aucune page active ni destination réelle n'est indiquée. **Correction :** fournir une URL fonctionnelle et un état actif visible pour chaque page.
- **Cohérence — 1 :** l'aide est isolée en haut à droite, le contenu commence à `40%` de marge et les liens ne suivent pas une grille. **Correction :** utiliser un conteneur centré de largeur maximale `64rem` et un espacement commun de `16px`.
- **Accessibilité — 2 :** la structure visuelle ne fournit ni titre de page ni repère de navigation nommé. **Correction :** ajouter un H1 descriptif et un `<nav aria-label="Navigation principale">`.

## 03 — Silence

- **Lisibilité — 1 :** le texte légal est à `11px` et `#ccc` sur blanc, soit environ `1.6:1`. **Correction :** passer à `16px` et une couleur mesurée à au moins `4.5:1`.
- **Navigation — 1 :** après saisie, aucune indication ne montre l'étape suivante ni la page active. **Correction :** donner un nom accessible à chaque champ et expliquer l'action attendue avant le bouton.
- **Feedback — 1 :** le bouton « ok » a `#ddd` pour fond et texte, donc environ `1:1`; son gestionnaire de clic ne fait rien. **Correction :** utiliser un contraste minimum de `4.5:1`, un libellé d'action explicite et un message de confirmation après validation.
- **Cohérence — 2 :** les deux champs n'ont pas d'étiquette `<label>` associée et le bouton est visuellement réduit à `4px 8px` de padding. **Correction :** associer les labels par `for`/`id` et assurer une cible interactive d'au moins `44 × 44px`.
- **Accessibilité — 1 :** les champs ne sont pas nommés par des labels, le bouton est illisible et le consentement est presque invisible. **Correction :** ajouter des labels explicites, rendre le texte lisible et présenter le consentement avant l'action.

## 04 — Carnaval

- **Lisibilité — 1 :** le fond jaune `#ff0`, le texte vert `#0f0`, les tailles `11px` et les familles de polices opposées rendent le texte difficile à suivre. **Correction :** adopter un fond neutre, un corps de `16px` et une échelle typographique limitée à deux familles.
- **Navigation — 2 :** les liens « CLICK » et « info » ne décrivent pas leur destination. **Correction :** nommer l'action ou la page visée et rendre l'état de la page courante perceptible.
- **Feedback — 2 :** aucun état `:hover` ou `:focus-visible` n'est défini pour les liens et le bouton. **Correction :** ajouter des états de focus visibles et un changement d'état qui ne dépend pas seulement de la couleur.
- **Cohérence — 1 :** quatre familles de polices et des couleurs différentes pour les liens, le bouton et les prix sans règle commune. **Correction :** définir une palette de trois couleurs et une seule famille de texte, avec une hiérarchie documentée.
- **Accessibilité — 1 :** les couleurs saturées n'offrent pas un contraste de texte lisible; les états « promo » et « normaux » ne sont distingués que par la couleur. **Correction :** mesurer chaque paire pour atteindre `4.5:1` et ajouter un libellé ou une icône en plus de la couleur.

## Restitution

L'écran 03 est le plus bloquant : le bouton principal se confond avec son fond et son clic n'entraîne aucun changement. Les champs n'ont pas de labels associés et le texte de consentement est à peine lisible. La correction doit commencer par une action réelle après validation, des noms accessibles pour les champs et un contraste vérifié, avant tout travail décoratif.

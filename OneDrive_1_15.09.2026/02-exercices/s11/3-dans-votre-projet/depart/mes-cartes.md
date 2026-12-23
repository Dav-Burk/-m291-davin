# Mes cartes

Une ligne par texte écrit à la main dans **une** carte de votre `index.html` (semaine 9). Prenez les étiquettes dans `etiquettes.md` (semaine 10).

## La carte

Élément et classe de la carte entière : `article.place-row`. La carte contient un lien `a.place-row-content`, puis un groupe `div.place-row-info`.

## Ce qu'elle montre

| Texte écrit à la main | Étiquette de `data.json` qui le remplace | Élément et classe |
| --- | --- | --- |
| Heure de passage (valeur affichée dans le badge) | `time` | `span.place-time` |
| Nom du lieu | `name` | `h3` dans `div.place-name` |
| État météo (chargement, erreur ou condition reçue) | Aucune : calculé depuis les prévisions Open-Meteo | `span.place-condition` |
| Température | Aucune : donnée météo reçue, formatée par le code | `strong` dans `div.place-metric` |
| Vent et couverture nuageuse | Aucune : données météo reçues, formatées par le code | `strong` dans `div.place-metric` |

## Les étiquettes vrai ou faux

Pour chaque étiquette qui vaut `true` ou `false` : le texte et la classe à montrer dans chaque cas.

| Étiquette | Si `true` : texte, classe | Si `false` : texte, classe |
| --- | --- | --- |
| `favorite` (dans l'organisateur de trajet) | étoile active, bouton `aria-pressed="true"` | étoile vide, bouton `aria-pressed="false"` |

Dans la carte d'accueil, l'état favori n'est pas affiché; le texte `Lieu favori` est ajouté ici pour cet exercice afin de rendre visible la valeur booléenne.

## Le conteneur

Les cartes restantes sont dans `section#place-grid`; le prochain lieu du trajet est dans `#next-place-feature`. Le projet charge son catalogue avec `fetch("data.json")`; les prévisions météo viennent séparément d'Open-Meteo.

# Tokens de rythme et de typographie

La racine CSS utilise `16px` comme référence. L'échelle d'espacement progresse par multiples de `8px`; les tailles de texte suivent une échelle en `rem`.

| Token | Valeur | Usage courant |
| --- | ---: | --- |
| `--space-1` | `8px` | écart court |
| `--space-2` | `16px` | espacement standard |
| `--space-3` | `24px` | séparation de groupes |
| `--space-4` | `32px` | padding d'un panneau |
| `--space-5` | `48px` | séparation de sections |
| `--space-6` | `64px` | espace de page |

| Token | Valeur calculée |
| --- | ---: |
| `--text-xs` | `12px` |
| `--text-sm` | `14px` |
| `--text-base` | `16px` |
| `--text-lg` | `20px` |
| `--text-xl` | `24px` |
| `--text-2xl` | `32px` |

## Trois règles d'usage

1. Utiliser `padding` pour l'espace à l'intérieur d'un composant et `margin` ou `gap` pour séparer des composants; ne pas compenser un manque de structure par des marges arbitraires.
2. Choisir le plus petit token qui sépare clairement deux éléments; réserver les grands tokens aux changements de groupe ou de section.
3. Employer les tokens de taille de texte pour la hiérarchie, et ne jamais réduire le corps de texte sous `16px` pour faire tenir davantage de contenu.

# Wireframe desktop — MaMétéo à 1440 px

Zone de contenu centrée : `max-width: 1200px`; marge extérieure indicative : `120px` de chaque côté sur un écran de `1440px`. La grille de contenu compte 12 colonnes avec un gap de `24px`.

```text
┌────────────────────────────────────── 1200 px ──────────────────────────────────────┐
│ MaMétéo            Accueil      Mes trajets      À propos               [Profil]     │
├───────────────────┬─────────────────────────────────────────────────────────────────┤
│ FILTRES · 3 col.  │ LIEUX SUIVIS · 9 col.                                           │
│                   │ [Rechercher un lieu…                         ] [Effacer]       │
│ [Tous]            │                                                                  │
│ [Favoris]         │ ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐     │
│                   │ │ Prochain lieu   │ │ Lieu            │ │ Lieu            │     │
│ Heure de passage  │ │ Yverdon · 17:30 │ │ Lausanne        │ │ Neuchâtel       │     │
│ [Toute heure   v] │ │ météo / détail  │ │ heure / météo   │ │ heure / météo   │     │
│                   │ └─────────────────┘ └─────────────────┘ └─────────────────┘     │
│                   │                                                                  │
│                   │ ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐     │
│                   │ │ Lieu            │ │ Lieu            │ │ Lieu            │     │
│                   │ └─────────────────┘ └─────────────────┘ └─────────────────┘     │
└───────────────────┴─────────────────────────────────────────────────────────────────┘
```

La colonne latérale prend `3/12` de la grille; la zone des cartes prend `9/12`. L'en-tête garde une navigation horizontale et le champ de recherche reste au-dessus des résultats. À une largeur plus étroite, la barre latérale passe au-dessus de la grille et les cartes réduisent leur nombre de colonnes.

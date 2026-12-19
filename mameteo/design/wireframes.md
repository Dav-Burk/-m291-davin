# Wireframes textuels

Ces esquisses décrivent la structure, pas les mesures exactes ni une maquette graphique. Elles doivent être comparées aux écrans réels à 390 px et sur ordinateur.

## Mobile 1 — accueil, sans trajet actif aujourd’hui

```text
┌─────────────────────────────┐
│ Logo MaMétéo                │
│                             │
│ Vos lieux    [Rechercher…]  │
│                             │
│ ┌────────────┐ ┌──────────┐ │
│ │ Lieu       │ │ Lieu     │ │
│ │ météo      │ │ météo    │ │
│ └────────────┘ └──────────┘ │
│ ┌────────────┐ ┌──────────┐ │
│ │ Lieu       │ │ Lieu     │ │
│ └────────────┘ └──────────┘ │
│                             │
│ [Accueil] [Lieux du trajet] │
└─────────────────────────────┘
```

## Mobile 2 — accueil, trajet actif aujourd’hui

```text
┌─────────────────────────────┐
│ Logo MaMétéo                │
│                             │
│ ┌─────────────────────────┐ │
│ │ Aujourd’hui · lieu choisi│ │
│ │ Température / vent / etc.│ │
│ └─────────────────────────┘ │
│ Vos lieux    [Rechercher…]  │
│ ┌─────────────────────────┐ │
│ │ Prochain lieu + météo   │ │
│ └─────────────────────────┘ │
│ Autres lieux                │
│ ┌────────────┐ ┌──────────┐ │
│ │ Lieu       │ │ Lieu     │ │
│ └────────────┘ └──────────┘ │
│ [Accueil] [Lieux du trajet] │
└─────────────────────────────┘
```

## Mobile 3 — organisation du trajet

```text
┌─────────────────────────────┐
│ Lieux de vos trajets        │
│ [Trajet] [Activé]           │
│ Détails du trajet           │
│ ┌─────────────────────────┐ │
│ │ Heure · lieu · rappel   │ │
│ │ Heure · lieu · rappel   │ │
│ └─────────────────────────┘ │
│ [Afficher la carte]         │
│ [Modifier] [Ajouter trajet] │
│ Votre liste de lieux        │
│ [+ Ajouter un lieu]         │
│ [Accueil] [Lieux du trajet] │
└─────────────────────────────┘
```

## Grand écran — accueil avec trajet actif

```text
┌────────────────────────────────────────────────────────────┐
│ Logo MaMétéo        Les lieux de votre trajet    Accueil    │
├────────────────────────────────────────────────────────────┤
│ ┌────────────────────────────┐ ┌─────────────────────────┐ │
│ │ Résumé météo du jour       │ │ Prochain lieu + météo   │ │
│ │ température / vent / nuages│ │                         │ │
│ └────────────────────────────┘ └─────────────────────────┘ │
│ Vos lieux                                      [Rechercher] │
│ ┌─────────────────────────┐ ┌────────────────────────────┐ │
│ │ Lieu · météo            │ │ Lieu · météo               │ │
│ └─────────────────────────┘ └────────────────────────────┘ │
│ ┌─────────────────────────┐ ┌────────────────────────────┐ │
│ │ Lieu · météo            │ │ Lieu · météo               │ │
│ └─────────────────────────┘ └────────────────────────────┘ │
└────────────────────────────────────────────────────────────┘
```

Les règles responsive et la disposition conditionnelle sont implémentées dans `../app.css` et `../app.js`; voir la [maquette finale décrite](maquette-finale.md).

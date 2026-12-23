# Audit Gestalt et heuristiques de Nielsen

Deux anomalies proviennent des captures de l'exercice e2-1. Les observations portent sur le code fourni et non sur des utilisateurs réels.

## Anomalie 1 — Portail, navigation labyrinthe

- **Constat :** les liens « menu », « espace » et « plus » sont séparés du texte décrivant un chemin à plusieurs niveaux; le lien « Aide? » est isolé en haut à droite.
- **Gestalt — proximité :** les liens ne sont pas regroupés avec l'action qu'ils sont censés représenter; le texte demande de chercher parmi plusieurs niveaux sans relation spatiale claire entre consigne, navigation et bouton principal.
- **Nielsen — reconnaissance plutôt que rappel :** la personne doit mémoriser « Menu > Espace > Plus > Options > Avancé > Liste » au lieu de choisir directement une destination visible.
- **Correction vérifiable :** remplacer les trois liens vagues par un menu nommé avec des liens vers les destinations réelles; réduire le parcours à une action directement visible et conserver un repère de page active.

## Anomalie 2 — Compte, retour de formulaire

- **Constat :** le bouton « ok » utilise le même `#ddd` pour son fond et son texte; le gestionnaire de clic est vide et aucun message n'indique ce qui se passe.
- **Gestalt — similarité :** le bouton ne se distingue pas comme action interactive, car sa couleur et son contraste ne créent pas de différence perceptible par rapport à son fond.
- **Nielsen — visibilité de l'état du système et prévention des erreurs :** après le clic, aucune confirmation, erreur ou explication n'est affichée; la personne ne peut pas savoir si son inscription a été envoyée.
- **Correction vérifiable :** utiliser un bouton lisible avec un nom d'action (« Créer mon compte »), assurer un ratio de contraste de `4.5:1` pour le texte, valider les deux champs et annoncer une confirmation ou une erreur près du formulaire.

## Limite

Les clics réels, la navigation clavier et les ratios exacts après correction doivent être retestés dans le navigateur; cet audit décrit seulement les anomalies du code de départ.

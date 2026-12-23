# États et transitions — MaMétéo

Quatre fiches d'état pour les interactions principales. Le focus clavier reste visible même sans souris.

## 1. Carte de lieu

- **Défaut :** fond clair, bordure fine, nom et heure visibles; aucune animation continue.
- **Survol :** bordure/accent légèrement renforcé; pas de rotation ni d'agrandissement.
- **Focus :** contour `:focus-visible` de `3px`, contrasté, autour du lien de la carte.
- **Retour :** le nom, l'heure et la météo restent lisibles dans les trois états.

## 2. Bouton d'action

- **Défaut :** fond primaire, texte contrasté, cible d'au moins `44 × 44px`.
- **Survol :** teinte primaire renforcée et curseur pointeur.
- **Focus :** contour visible de `3px` avec `2px` de décalage.
- **Activé/désactivé :** état `aria-pressed` synchronisé avec le favori; ne pas transmettre l'état par la seule couleur.

## 3. Recherche et suggestions

- **Défaut :** champ avec label explicite et suggestions fermées.
- **Focus :** contour visible; le curseur reste dans le champ lors du choix au clavier.
- **Résultats :** liste sous le champ, options séparées, suggestion active mise en évidence et annoncée via `aria-activedescendant`.
- **Sans résultat :** message textuel; la liste de suggestions se ferme.

## 4. Détail météo en superposition

- **Ouverture :** panneau modal au-dessus d'un voile assombri, titre de lieu en H2, bouton « Fermer » clairement nommé.
- **Clavier :** focus déplacé dans le dialogue, conservé dedans jusqu'à fermeture, puis rendu au contrôle qui l'a ouvert; Échap ferme le panneau.
- **Contenu :** température, vent et nuages avec unités textuelles, pas par couleur seule.
- **Mouvement :** transition courte et non essentielle; désactivée avec `prefers-reduced-motion: reduce`.

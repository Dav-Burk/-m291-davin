# Audit avancé WCAG — formulaire de réservation

## Relevé du composant défectueux

| Défaut | Mesure / observation | Conclusion |
| --- | --- | --- |
| Label `#94a3b8` sur `#f8fafc` | **2,45:1**, mesuré avec la formule de luminance relative WCAG | Sous le minimum de `4,5:1` pour du texte normal. |
| Bordure de champ `#e2e8f0` sur blanc | **1,23:1** | Insuffisant pour identifier le champ; la bordure et le focus doivent être visibles. |
| Contour clavier `outline: none` | Le navigateur ne fournit aucun indicateur de focus de remplacement. | Un utilisateur au clavier ne peut pas localiser le champ focalisé. |
| Bouton `#6366f1` sur `#e0e7ff` | **3,63:1** | Sous les `4,5:1` requis pour ce texte normal de 12 px. |
| Zone du bouton | Padding vertical de `4px`, plus une ligne de texte de 12px à hauteur native non fixée; hauteur approximative `22px`. | Sous le gabarit minimum de `24 × 24px`; en dessous de la cible confortable de `48 × 48px`. |
| Message d'erreur rouge `#ef4444` | Le texte est seulement « Erreur », sans explication ni association au champ. | L'information dépend de la couleur et ne dit pas comment corriger. |

## Refactorisation proposée

```html
<form class="reservation" novalidate>
  <label for="courriel">Votre adresse courriel</label>
  <input
    id="courriel"
    name="courriel"
    type="email"
    autocomplete="email"
    aria-invalid="true"
    aria-describedby="erreur-courriel"
    required
  >
  <p class="erreur" id="erreur-courriel">
    Vérifiez le format de votre adresse courriel, par exemple nom@exemple.ch.
  </p>
  <button type="submit">Valider la réservation</button>
</form>
```

```css
:root {
  --fond: #ffffff;
  --texte: #172433;
  --texte-secondaire: #475569;
  --bordure: #64748b;
  --focus: #174e38;
  --erreur: #b91c1c;
  --espace: 1rem;
}

.reservation {
  display: grid;
  gap: 0.5rem;
  max-width: 32rem;
  padding: var(--espace);
  color: var(--texte);
  background: var(--fond);
}

.reservation label {
  color: var(--texte);
  font-size: 1rem;
}

.reservation input {
  min-height: 3rem;
  padding: 0.75rem;
  border: 2px solid var(--bordure);
  border-radius: 0.35rem;
  background: var(--fond);
  color: var(--texte);
  font: inherit;
}

.reservation input:focus-visible,
.reservation button:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 3px;
}

.erreur {
  margin: 0;
  color: var(--erreur);
  font-size: 1rem;
}

.reservation button {
  min-width: 3rem;
  min-height: 3rem;
  justify-self: start;
  padding: 0.75rem 1rem;
  border: 0;
  border-radius: 0.35rem;
  background: var(--focus);
  color: var(--fond);
  font: inherit;
  font-weight: 700;
}
```

Le texte principal `#172433` sur blanc a un contraste de **15,71:1**; le texte secondaire `#475569` sur blanc atteint **7,58:1**; l'erreur `#b91c1c` sur blanc atteint **6,47:1**; le texte blanc sur bouton vert `#174e38` atteint **9,62:1**. Le focus est un contour de 3px. Les cibles font au moins 48px de haut. L'erreur reste exprimée en texte et est liée au champ par `aria-describedby`.

## Contrôle restant

Ce relevé porte sur l'extrait fourni dans la consigne. Il ne prouve pas qu'un formulaire de réservation réel a été audité. Tester la navigation clavier et les contrastes réels dans le navigateur, puis vérifier l'audit Lighthouse; aucun résultat Lighthouse n'est revendiqué ici.

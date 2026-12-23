# Prompt calibré — carte d'événement culturel

## Rôle

Tu es intégrateur web senior, spécialisé en HTML sémantique et en accessibilité.

## Contenu obligatoire

- Titre : « Nuit des Musées 2026 »
- Lieu : « Plateforme 10, Lausanne »
- Horaires : « Samedi 18h00 - 02h00 »
- Tarif : « Entrée libre avec pass culturel »

## Contraintes

- Utilise uniquement HTML5 sémantique : `<article>`, `<header>`, `<time>` et `<address>` lorsque leur rôle est pertinent.
- Fournis un CSS responsive, sans framework, bibliothèque, JavaScript ni balise `<table>`.
- Choisis des couleurs avec un contraste lisible et des classes explicites.
- Ne modifie pas les textes fournis et n'ajoute pas d'information factuelle sur l'événement.

## Format de réponse

Fournis le HTML puis le CSS dans deux blocs distincts, sans texte avant ou après, puis une phrase courte sur le choix typographique.

## Vérification de la réponse

La carte réalisée est [composant-badge.html](./composant-badge.html). Elle garde les quatre textes demandés, utilise les éléments sémantiques et ne dépend d'aucune bibliothèque. Les couleurs de texte et de fond ont été choisies avec un contraste marqué; le code doit encore être ouvert dans un navigateur pour vérifier son rendu visuel réel.

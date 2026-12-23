# Parcours alternatifs — MaMétéo

Ces scénarios complètent le parcours principal du projet. Les comportements décrits sont des exigences à vérifier; ils ne sont pas présentés comme des tests utilisateurs.

## 1. Recherche sans résultat

**Départ :** Jean saisit un nom qui n'existe pas dans son catalogue.

1. La liste se filtre sans supprimer le texte saisi.
2. Une zone d'état affiche « Aucun lieu ne correspond à votre recherche. »
3. La personne peut corriger ou effacer sa recherche; l'effacement rétablit les résultats.

**Récupération :** garder le champ visible et le curseur dedans, proposer une action claire pour effacer; ne pas afficher une liste vide sans explication.

## 2. Réseau indisponible ou ressource 404

**Départ :** le catalogue local n'est pas accessible ou une requête météo échoue.

1. Conserver les lieux déjà chargés si possible.
2. Afficher un message de statut compréhensible et attribué à la zone météo concernée.
3. Indiquer que les prévisions nécessitent le réseau et proposer de réessayer.
4. Ne pas remplacer une erreur par une prévision inventée.

**Récupération :** réessayer après rétablissement du réseau; distinguer un catalogue manquant d'une météo indisponible. Le projet utilise un état d'erreur visible pour les appels externes; le cas du catalogue doit aussi être contrôlé.

## 3. Formulaire invalide

**Départ :** le nom est trop court, l'heure est invalide ou la personne n'a pas choisi de suggestion géographique.

1. Intercepter `submit` et appeler `preventDefault()` avant le traitement.
2. Garder les valeurs saisies; placer le focus sur le premier champ invalide.
3. Afficher une erreur près du formulaire avec une consigne de correction, liée au champ.
4. N'ajouter aucun lieu tant que la saisie n'est pas valide.

**Récupération :** corriger le champ indiqué puis renvoyer le formulaire sans recharger la page.

## Contrôle restant

Tester chaque scénario dans le navigateur, vérifier les messages de console et la navigation clavier; ce document décrit le comportement visé, pas un résultat observé.

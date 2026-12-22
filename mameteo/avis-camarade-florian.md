# Exemple fictif d’avis d’un camarade — MaMétéo

> **Simulation pour préparer la critique :** cet avis et les réponses ci-dessous sont inventés. Ils ne proviennent pas d’un test réel avec un camarade.

**Version observée :** MaMétéo, capture du dépôt au 8 décembre 2026 (`0a8a758`)
**Référence de l’exercice :** fiche e2-7, « Tests utilisateurs »
**Personne testée :** personnage fictif — Alex, 17 ans, élève qui consulte souvent la météo avant de rentrer chez lui

## Test de 5 secondes

**Consigne :** regarder l’écran d’accueil pendant cinq secondes, puis dire à quoi sert l’application.

**Phrase simulée :** « Ça sert à voir la météo des endroits où je vais, peut-être selon l’heure. »

**Écart avec l’intention :** Alex comprend l’idée générale, mais ne repère pas immédiatement que MaMétéo met en avant le prochain lieu de passage.

## Test de localisation

**Tâche :** « Montre où tu irais pour organiser les lieux et les horaires de tes trajets. »

**Résultat simulé :** Alex hésite entre le bouton « Organiser vos trajets » dans l’en-tête et la liste des lieux. Après avoir relu le bouton, il le choisit.

**Hésitation observée dans cette simulation :** le lien est visible, mais son emplacement en haut de page peut être manqué quand on commence par regarder les cartes météo.

## Un changement à réaliser

**Avant :** l’action pour organiser les trajets est un lien placé dans l’en-tête, tandis que les lieux et leurs prévisions occupent la partie principale de l’écran.

**Après (proposition) :** ajouter, juste sous le titre « Vos lieux suivants », un bouton secondaire « Modifier mes trajets ». Le bouton de l’en-tête reste disponible, et les deux conduisent au même écran d’organisation.

**Pourquoi :** l’action serait plus facile à trouver au moment où l’utilisateur regarde ses lieux. Le libellé précise aussi qu’il s’agit de modifier les trajets, plutôt que de consulter une prévision.

## Commentaire général simulé

« Les températures, le vent et les nuages se comprennent vite. J’ajouterais un accès à l’organisation près de la liste des lieux, parce que je n’ai pas pensé tout de suite à chercher cette action dans le haut de la page. »

*À remplacer ou compléter après un vrai test avec un camarade : ses mots exacts, ses hésitations réellement observées et la tâche qu’il a effectuée.*

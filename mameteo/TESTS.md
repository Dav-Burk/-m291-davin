# Tests MaMétéo

## Contexte du contrôle local

- **Date :** 19.12.2026
- **Environnement :** Go Live dans VS Code, `http://localhost:5500/`; origine de test distincte de `127.0.0.1`. La copie racine et `release/` ont été contrôlées.
- **Stockage avant l’essai :** `localStorage` vide. Les lieux et trajets temporaires créés pour l’essai ont été supprimés après les vérifications.
- **Écran étroit :** largeur de fenêtre réglée à 390 px dans le navigateur, et non appareil physique.
- **Limites :** ce n’est ni un test en navigation privée ni un test croisé avec un camarade. Plusieurs appels météo Open-Meteo ont renvoyé 429/503 pendant le contrôle; une demande de carte OpenStreetMap a été interrompue.
- **Vérification JavaScript :** Node.js n’est pas installé dans l’environnement; aucune commande de syntaxe locale n’a pu être exécutée. Les copies racine et `release/` ont été chargées et utilisées dans le navigateur.

| N° | Vérification | Résultat obtenu | État |
| --- | --- | --- | --- |
| 1 | Chargement du catalogue | `data.json` a fourni 20 lieux (un lieu mis en avant et les autres cartes). Des appels météo ont d’abord échoué en 429/503; des prévisions se sont ensuite affichées après rechargement. | Partiel : catalogue réussi, stabilité du service météo à retester. |
| 2 | Recherche | « Lausanne » a renvoyé une seule carte. Une chaîne sans correspondance a affiché « Aucun lieu ne correspond à votre recherche. » | Réussi |
| 3 | Ajout d’un lieu | La recherche a proposé Monthey; l’ajout avec l’heure 18:30 a affiché le succès et ajouté le lieu à la liste. Une erreur 429 météo est apparue après l’ajout; la prévision n’est donc pas garantie. | Partiel : ajout réussi, météo intermittente. |
| 4 | Validation | `27:00` a produit le message d’heure invalide. Avec `18:30` mais sans choisir une suggestion, `#erreurs` a indiqué de choisir un lieu. Aucun lieu n’a été ajouté. Le message porte le rôle `alert`. | Réussi |
| 5 | Trajet et rappel | Un trajet temporaire associé à dimanche a été enregistré puis retrouvé après rechargement; le trajet du samedi restait celui du jour. Les boutons de rappel étaient désactivés et le navigateur indiquait « Autorisation refusée »; le réglage à 1 h 30 n’a donc pas pu être testé. | Partiel : sauvegarde/association réussies, rappel bloqué par l’autorisation. |
| 6 | Petit écran, navigation, carte et animations | Après correction CSS, à 390 px, aucun débordement horizontal mesuré sur l’accueil, l’organisation, le détail et les prévisions dans les deux copies. La carte et ses repères se sont affichés; la requête de l’iframe OSM a été interrompue. Avec l’émulation `prefers-reduced-motion: reduce`, les transitions sont passées à 0,01 ms et le défilement à `auto`. | Partiel : contrôles locaux réussis; appareils et système réels à vérifier. |

### Contrôle clavier des suggestions

Dans le formulaire, les flèches ont déplacé le focus sur la suggestion, `Entrée` l’a sélectionnée et `Échap` l’a fermée en redonnant le focus au champ. Test local réussi; à répéter sur le site publié.

## Test croisé de la semaine 16

- **Camarade, date, tâche, durée et observations :** à recueillir pendant un vrai test.
- **Résultat :** non réalisé. Ne pas remplacer ces observations par l’avis de l’auteur ou par le contrôle automatisé ci-dessus.

## État avant/après et retest

Les contrôles ci-dessus sont un retest local des comportements présents. Il n’existe pas de commit final auquel associer les corrections. Le retest sur l’adresse publiée, en navigation privée, et le retest indépendant de la semaine 17 restent à faire après publication.

## Corrections observables dans le dépôt

- Le catalogue JSON contient 20 lieux et est chargé avec `fetch`.
- La validation du formulaire affiche ses erreurs dans `#erreurs`; aucune alerte JavaScript `alert()` n’est utilisée pour cette validation.
- L’interface de rappel propose un délai de 30 minutes à 24 heures par pas de 30 minutes, mais son enregistrement n’a pas pu être retesté car l’autorisation navigateur est refusée.
- La carte utilise une iframe OpenStreetMap et non Leaflet. Le chargement de la carte dépend du réseau.
- Les couleurs de texte dont le contraste était sous le seuil usuel de 4,5:1 ont été assombries; voir les mesures dans [UX.md](UX.md).

## À faire pour clore

1. Refaire les six vérifications sur l’URL publique et sans cache; contrôler console et réseau.
2. Refaire le test à 390 px sur un téléphone, puis en vraie fenêtre privée.
3. Retester les notifications après autorisation volontaire dans le navigateur.
4. Réaliser le test croisé avec un camarade et renseigner ses observations réelles.
5. Capturer l’état avant/après d’une itération et associer les commits réels.

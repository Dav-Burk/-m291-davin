# Rapport d'audit — exercice e1-11

## Volet A — Traçabilité des commits

Les propositions ci-dessous se fondent uniquement sur les anciens messages fournis. Le diff de chaque commit reste à vérifier avant de les considérer comme vrais.

| Ancien message | Proposition professionnelle | Vérification du « vrai » |
| --- | --- | --- |
| `modif css` | `Harmonise les styles de la page` | Préciser les éléments visibles concernés après lecture du diff. |
| `ça marche enfin` | `Corrige le comportement signalé` | Remplacer par le comportement réellement réparé après lecture du diff. |
| `ajout bouton` | `Ajoute le bouton de navigation` | Confirmer sa fonction et son emplacement dans le diff. |
| `wiiip` | `Corrige le défaut décrit dans le ticket` | Impossible à établir sans ticket ni diff; ne pas inventer le changement. |
| `version finale vendredi` | `Harmonise la version livrée du programme` | Confirmer les fichiers et le contenu du commit; retirer la date si elle n'explique pas le changement. |

Un message est professionnel seulement si son verbe décrit une action, son objet correspond à un changement visible et le diff confirme qu'il est vrai. Les trois derniers libellés restent à préciser à partir des changements réels.

## Volet B — Structure HTML sémantique

```html
<header>
  <a href="index.html">Festival Yverdon</a>
  <nav aria-label="Navigation principale">
    <a href="index.html">Accueil</a>
    <a href="programme.html">Programme</a>
  </nav>
</header>

<main>
  <h1>Programme 2026</h1>
  <article>
    <h2>Roméo et Juliette</h2>
    <p>Représentation exceptionnelle au Château.</p>
  </article>
</main>
```

Les liens sont des éléments `<a>` natifs plutôt que des `<div>` avec un gestionnaire `onclick`; ils fonctionnent au clavier et exposent leur destination aux technologies d'assistance.

## Volet C — Soumission d'un formulaire

Un bouton `type="submit"` déclenche l'événement `submit` de son formulaire, dont le comportement natif envoie les champs et recharge la page. Pour traiter les données en JavaScript sans cette navigation, le gestionnaire `submit` appelle `event.preventDefault()`. Le code peut alors valider les valeurs, afficher un retour et garder l'état de l'interface sans rechargement.

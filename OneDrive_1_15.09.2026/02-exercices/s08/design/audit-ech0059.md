# Auto-audit eCH-0059 / WCAG 2.1 AA — cinq critères

## Périmètre

Revue documentaire de MaMétéo, fondée sur `mameteo/UX.md` et l'état de code décrit dans le dépôt. Le projet a fait l'objet d'essais locaux, mais n'était pas sur son adresse finale. Cette fiche n'est ni une certification ni un audit indépendant; les contrôles avec lecteur d'écran, sur appareil réel et en publication restent à faire.

| Critère | État | Éléments disponibles | Correctif ou vérification restante |
| --- | --- | --- | --- |
| **1.1.1 — Contenu non textuel** | Partiellement conforme | Le code emploie des noms accessibles pour les commandes, les marqueurs de carte et le graphique météo; le dossier UX ne fournit pas un inventaire de toutes les images. | Parcourir chaque image, SVG et marqueur de carte; confirmer un texte alternatif équivalent lorsqu'il transmet une information, et un `alt=""` lorsqu'il est décoratif. |
| **1.4.3 — Contraste minimum** | Partiellement conforme | Plusieurs paires de texte sont calculées dans `mameteo/UX.md`; les rapports documentés vont de 4,57:1 à 8,59:1. | Les mesures couvrent seulement certaines combinaisons. Mesurer chaque état, lien, focus, texte de carte et fond dynamique dans l'application publiée. |
| **2.1.1 — Clavier** | Partiellement conforme | Navigation et suggestions clavier ont été exercées localement. Les liens, champs et boutons sont des contrôles natifs. | Faire le parcours complet au clavier sur les quatre écrans publiés; vérifier tous les dialogues, menus, commandes de carte et le retour du focus après fermeture. |
| **2.4.7 — Visibilité du focus** | Partiellement conforme | Des styles `:focus-visible` existent pour liens, boutons, champs et suggestions. | Contrôler chaque état, y compris les panneaux sombres, le zoom et les contrôles imbriqués; documenter le résultat de bout en bout. |
| **3.3.1 — Identification des erreurs** | Partiellement conforme | Le projet utilise des rôles `status`/`alert` et des retours visibles; le dossier UX signale les erreurs réseau et de validation. | Confirmer sur le formulaire publié que chaque erreur est textuelle, proche du champ concerné, reliée au champ et annoncée sans perte des valeurs saisies. |

## Correctifs déjà documentés

- Plusieurs contrastes de texte ont été améliorés et leurs rapports calculés; voir le tableau de mesures de `mameteo/UX.md`.
- Les zones de statut, les retours d'ajout, les états des suggestions et la prise en charge de la préférence de réduction des mouvements sont consignés comme présents.
- Le focus visible est stylé, mais sa visibilité pour chaque écran n'a pas été validée de façon exhaustive.

## Contrôle restant

Avant de conclure à une conformité, vérifier la publication effective avec clavier seul et lecteur d'écran, tester chaque erreur de formulaire et recalculer tous les contrastes. Les statuts « partiellement conforme » ne signifient pas que chaque sous-point a échoué; ils indiquent que les preuves disponibles ne permettent pas d'attester le critère complet.

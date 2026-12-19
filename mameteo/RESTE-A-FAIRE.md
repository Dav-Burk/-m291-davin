# Reste à faire pour la remise de MaMétéo

État mis à jour le 19.12.2026 après contrôle local de l’application et rédaction des documents UX. Les résultats d’un contrôle local ne remplacent ni un test utilisateur ni une vérification du site publié.

## Fait dans le dépôt

- [x] Catalogue `data.json` de 20 lieux chargé par `fetch`.
- [x] Recherche, suggestions de lieux, formulaire d’ajout et affichage des erreurs dans `#erreurs`.
- [x] Trajets hebdomadaires et préférences conservés dans `localStorage`.
- [x] Dossier documentaire créé : brief de travail, persona hypothétique, pitch, parcours, wireframes textuels, pistes visuelles, maquette décrite, modèle d’observation et itération.
- [x] `UX.md`, README, plan de tests et fiche de release mis à jour sans présenter les essais locaux comme une publication ou un test utilisateur.
- [x] Contrastes de textes principaux corrigés dans `app.css` et `release/app.css`; les mesures sont dans `UX.md`.
- [x] Copie `release/` synchronisée avec la racine pour le correctif de contraste et le correctif responsive; recontrôler au dernier contrôle avant remise.

## À faire par Davin ou avec l’école

### Publication et release

- [ ] Obtenir l’adresse exacte et les consignes de mise en ligne sur `mediamatique.ch`.
- [ ] Publier la copie `release/`; l’ancienne adresse GitHub Pages a renvoyé 404 lors du contrôle du 19.12.2026.
- [ ] Tester l’adresse finale sans cache et en vraie navigation privée : console, réseau, fichiers 404, `data.json`, styles, scripts, images et icône.
- [ ] Confirmer la date de la séance finale.
- [ ] Vérifier les fichiers et l’état Git puis créer le commit final; inscrire son vrai hash dans `release/RELEASE.md`. Aucun commit ni push n’a été fait pendant ce travail.
- [ ] Demander/consigner les licences des images fournies et du logo; vérifier les licences des polices Google Fonts utilisées.

### Tests techniques et utilisateurs

- [ ] Répéter les six tests sur le site publié. Le tableau des essais locaux et ses limites se trouve dans [TESTS.md](TESTS.md).
- [ ] Refaire le test sur un téléphone réel à 390 px et sur ordinateur; les mesures locales actuelles ont été faites dans un navigateur contrôlé.
- [ ] Refaire le test des notifications après autorisation volontaire par le navigateur; l’essai actuel était bloqué par une permission refusée.
- [ ] Faire le test croisé de la semaine 16 avec un camarade : prénom, date, tâche, observations, durée et issue réelle.
- [ ] Faire le retest indépendant de la semaine 17 après les changements, en notant avant/après et les commits associés.
- [ ] Capturer un état avant et un état après une itération réelle et les joindre au dossier.
- [ ] Faire valider le persona et le brief par rapport aux consignes pédagogiques originales; les éléments du dossier de conception sont des synthèses de travail, pas des observations utilisateurs.

### Évaluation et présentation

- [ ] Préparer puis faire l’exercice théorique de 20 minutes sur papier, sans IA, téléphone ni fichiers; réviser les semaines 3 à 12 pour le test réel.
- [ ] Compléter la fiche d’architecture papier et préparer la démonstration orale : données JSON, `fetch`, mémoire, DOM, `await`, `localStorage`, événements et erreurs réseau.
- [ ] Corriger les éléments signalés à l’oral ou lors des tests et noter les observations réelles.

## Résultats locaux à surveiller

- Open-Meteo a renvoyé des erreurs 429/503 pendant certains chargements; les prévisions sont apparues après rechargement, mais la stabilité doit être vérifiée sur l’adresse finale.
- Le panneau de carte et les repères se sont affichés; une requête d’iframe OpenStreetMap a été interrompue pendant l’essai.
- Le choix de délai des rappels n’a pas été sauvegardé en test, car l’autorisation de notifications était refusée.

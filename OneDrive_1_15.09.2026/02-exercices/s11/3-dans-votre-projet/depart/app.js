const conteneur = document.getElementById("liste-cartes");
const zoneEtat = document.getElementById("etat");

function afficherLieux(lieux) {
  conteneur.textContent = "";

  for (const lieu of lieux) {
    const carte = document.createElement("article");
    carte.className = "carte";

    const titre = document.createElement("h2");
    titre.textContent = lieu.name;

    const heure = document.createElement("p");
    heure.textContent = "Heure de passage : " + lieu.time;

    const favori = document.createElement("p");
    favori.className = lieu.favorite ? "favori" : "";
    favori.textContent = lieu.favorite ? "Lieu favori" : "Lieu suivi";

    carte.append(titre, heure, favori);
    conteneur.append(carte);
  }
}

fetch("data.json")
  .then(function (reponse) {
    if (!reponse.ok) {
      throw new Error("Fichier introuvable : code " + reponse.status);
    }
    return reponse.json();
  })
  .then(function (lieux) {
    if (!Array.isArray(lieux)) {
      throw new Error("Le fichier doit contenir une liste de lieux.");
    }
    if (lieux.length === 0) {
      zoneEtat.textContent = "Aucun lieu enregistré pour le moment.";
      return;
    }
    afficherLieux(lieux);
    zoneEtat.textContent = lieux.length + " lieux chargés.";
  })
  .catch(function (erreur) {
    console.error(erreur);
    zoneEtat.textContent = "Impossible de charger les lieux. Rechargez la page dans un moment.";
  });

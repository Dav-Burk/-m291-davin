let tousLesLieux = [];

const conteneur = document.getElementById("liste-cartes");
const champRecherche = document.getElementById("recherche");
const zoneVide = document.getElementById("recherche-vide");
const formulaire = document.getElementById("form-contact");
const confirmation = document.getElementById("confirmation");

if (!conteneur || !champRecherche || !zoneVide || !formulaire || !confirmation) {
  throw new Error("Un élément requis pour la recherche ou le formulaire est absent.");
}

function afficherLieux(liste) {
  conteneur.textContent = "";

  for (const lieu of liste) {
    const carte = document.createElement("article");
    carte.className = "carte";

    const titre = document.createElement("h2");
    titre.textContent = lieu.titre;

    const commune = document.createElement("p");
    commune.className = "commune";
    commune.textContent = lieu.commune;

    const description = document.createElement("p");
    description.textContent = lieu.description;

    carte.append(titre, commune, description);
    conteneur.append(carte);
  }

  zoneVide.hidden = liste.length > 0;
  conteneur.hidden = liste.length === 0;
}

function filtrerLieux() {
  const motCle = champRecherche.value.trim().toLocaleLowerCase("fr");
  const resultats = tousLesLieux.filter(function (lieu) {
    return (lieu.titre + " " + lieu.commune)
      .toLocaleLowerCase("fr")
      .includes(motCle);
  });

  afficherLieux(resultats);
}

champRecherche.addEventListener("input", filtrerLieux);

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!formulaire.reportValidity()) return;

  const nom = document.getElementById("champ-nom").value.trim();
  const message = document.getElementById("champ-message").value.trim();
  if (!nom || !message) return;

  confirmation.hidden = false;
  formulaire.reset();
});

fetch("./data.json")
  .then(function (reponse) {
    if (!reponse.ok) {
      throw new Error("Impossible de charger les lieux : HTTP " + reponse.status);
    }
    return reponse.json();
  })
  .then(function (lieux) {
    if (!Array.isArray(lieux)) {
      throw new Error("data.json doit contenir une liste de lieux.");
    }
    tousLesLieux = lieux;
    filtrerLieux();
  })
  .catch(function (erreur) {
    console.error(erreur);
    zoneVide.textContent = "Les lieux ne peuvent pas être chargés pour le moment.";
    zoneVide.hidden = false;
    conteneur.hidden = true;
  });

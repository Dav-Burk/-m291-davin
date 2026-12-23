const criteres = {
  texte: "",
  tag: "tous",
  prixMax: 50
};

const donnees = [
  { titre: "Terrasse du lac", commune: "Lausanne", prix: 18, tags: ["Lac", "Terrasse"] },
  { titre: "Cabane des rives", commune: "Nyon", prix: 12, tags: ["Lac"] },
  { titre: "Café du centre", commune: "Yverdon", prix: 22, tags: ["Centre"] },
  { titre: "Jardin public", commune: "Vevey", prix: 0, tags: ["Lac", "Parc"] }
];

const champTexte = document.getElementById("recherche");
const filtreTag = document.getElementById("filtre-tag");
const filtrePrix = document.getElementById("prix-max");
const conteneurResultats = document.getElementById("resultats");

if (!champTexte || !filtreTag || !filtrePrix || !conteneurResultats) {
  throw new Error("Le moteur de filtres requiert #recherche, #filtre-tag, #prix-max et #resultats.");
}

function itemCorrespondAuxCriteres(item) {
  const texteOk = (item.titre + " " + item.commune)
    .toLocaleLowerCase("fr")
    .includes(criteres.texte);
  const tagOk = criteres.tag === "tous" || item.tags.includes(criteres.tag);
  const prixOk = item.prix <= criteres.prixMax;

  return texteOk && tagOk && prixOk;
}

function actualiserResultats() {
  const resultats = donnees.filter(itemCorrespondAuxCriteres);
  conteneurResultats.textContent = "";

  if (resultats.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Aucun lieu ne correspond aux trois critères.";
    conteneurResultats.append(message);
    return;
  }

  for (const item of resultats) {
    const carte = document.createElement("article");
    const titre = document.createElement("h2");
    const details = document.createElement("p");
    titre.textContent = item.titre;
    details.textContent = item.commune + " · " + item.prix + " CHF · " + item.tags.join(", ");
    carte.append(titre, details);
    conteneurResultats.append(carte);
  }
}

champTexte.addEventListener("input", function () {
  criteres.texte = champTexte.value.trim().toLocaleLowerCase("fr");
  actualiserResultats();
});

filtreTag.addEventListener("change", function () {
  criteres.tag = filtreTag.value;
  actualiserResultats();
});

filtrePrix.addEventListener("input", function () {
  const prixMax = Number(filtrePrix.value);
  if (!Number.isFinite(prixMax) || prixMax < 0) {
    throw new Error("Le prix maximum doit être un nombre positif ou nul.");
  }
  criteres.prixMax = prixMax;
  actualiserResultats();
});

actualiserResultats();

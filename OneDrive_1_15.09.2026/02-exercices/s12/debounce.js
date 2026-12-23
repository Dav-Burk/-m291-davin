function debounce(action, attenteMs) {
  let minuteur;

  return function (...argumentsFonction) {
    window.clearTimeout(minuteur);
    const contexte = this;
    minuteur = window.setTimeout(function () {
      action.apply(contexte, argumentsFonction);
    }, attenteMs);
  };
}

const champRecherche = document.getElementById("recherche");
if (!champRecherche) {
  throw new Error("Champ de recherche introuvable : #recherche.");
}

champRecherche.addEventListener("input", debounce(appliquerFiltres, 300));

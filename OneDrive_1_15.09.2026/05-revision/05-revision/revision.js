/* Application de révision ICT 291 : JavaScript sans bibliothèque.
   Les questions viennent de questions.js (window.QUESTIONS_REVISION).
   Rien n'est enregistré dans le navigateur et rien n'est envoyé. */
(function () {
  "use strict";

  var SEMAINES = window.QUESTIONS_REVISION || [];
  var TIRAGE_MELANGE = 10;

  var form = document.getElementById("reglages");
  var choixSemaine = document.getElementById("semaine");
  var zoneSerie = document.getElementById("serie");
  var titreSerie = document.getElementById("titre-serie");
  var avancement = document.getElementById("avancement");
  var boutonRecommencer = document.getElementById("recommencer");
  var zoneQuestions = document.getElementById("questions");
  var zoneNavigation = document.getElementById("navigation");
  var zoneBilan = document.getElementById("bilan");
  var titreBilan = document.getElementById("titre-bilan");
  var texteScore = document.getElementById("score");
  var texteConseil = document.getElementById("conseil");

  var etat = { serie: [], affichage: "une", position: 0, reponses: 0, justes: 0, choix: "" };

  /* Mélange de Fisher-Yates : chaque ordre a la même chance. */
  function melanger(liste) {
    var copie = liste.slice();
    for (var i = copie.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = copie[i]; copie[i] = copie[j]; copie[j] = t;
    }
    return copie;
  }

  /* Le texte peut contenir du `code` : on crée des <code> avec textContent, sans insérer de HTML brut. */
  function remplir(element, texte) {
    texte.split("`").forEach(function (morceau, i) {
      if (!morceau) return;
      if (i % 2 === 1) {
        var code = document.createElement("code");
        code.textContent = morceau;
        element.appendChild(code);
      } else {
        element.appendChild(document.createTextNode(morceau));
      }
    });
    return element;
  }

  function creer(balise, classe, texte) {
    var el = document.createElement(balise);
    if (classe) el.className = classe;
    if (texte) remplir(el, texte);
    return el;
  }

  function remplirChoixSemaines() {
    var tout = document.createElement("option");
    tout.value = "toutes";
    tout.textContent = "Toutes les semaines (10 questions au hasard)";
    choixSemaine.appendChild(tout);
    SEMAINES.forEach(function (s) {
      var opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = "Semaine " + s.numero + " · " + s.titre;
      choixSemaine.appendChild(opt);
    });
    choixSemaine.value = SEMAINES.length ? SEMAINES[0].id : "toutes";
  }

  function construireSerie(choix) {
    var questions = [];
    SEMAINES.forEach(function (s) {
      if (choix === "toutes" || choix === s.id) {
        s.questions.forEach(function (q) {
          questions.push({ q: q, semaine: s });
        });
      }
    });
    if (choix === "toutes") {
      questions = melanger(questions).slice(0, TIRAGE_MELANGE);
    }
    return questions.map(function (item) {
      var ordre = melanger(item.q.options.map(function (_, i) { return i; }));
      return { q: item.q, semaine: item.semaine, ordre: ordre, repondue: false };
    });
  }

  function titreDeSerie() {
    if (etat.choix === "toutes") return "Toutes les semaines";
    var s = SEMAINES.filter(function (x) { return x.id === etat.choix; })[0];
    return "Semaine " + s.numero + " · " + s.titre;
  }

  function majAvancement() {
    avancement.textContent = "Réponses données : " + etat.reponses + " sur " + etat.serie.length + ".";
  }

  function blocQuestion(item, rang) {
    var bloc = creer("fieldset", "question");
    bloc.id = "q-" + rang;
    var legende = document.createElement("legend");
    legende.appendChild(creer("span", "etiquette-semaine",
      "Question " + (rang + 1) + " sur " + etat.serie.length + " · semaine " + item.semaine.numero));
    remplir(legende, item.q.question);
    bloc.appendChild(legende);

    var nom = "reponse-" + rang;
    item.ordre.forEach(function (indexOrigine, position) {
      var label = creer("label", "option");
      var radio = document.createElement("input");
      radio.type = "radio";
      radio.name = nom;
      radio.value = String(indexOrigine);
      radio.id = nom + "-" + position;
      label.appendChild(radio);
      label.appendChild(creer("span", "texte", item.q.options[indexOrigine]));
      bloc.appendChild(label);
    });

    var actions = creer("div", "actions");
    var valider = creer("button", "bouton principal", "Valider ma réponse");
    valider.type = "button";
    actions.appendChild(valider);
    bloc.appendChild(actions);

    var retour = creer("div", "retour");
    retour.setAttribute("aria-live", "polite");
    bloc.appendChild(retour);

    valider.addEventListener("click", function () {
      corriger(item, bloc, retour, valider, rang);
    });
    return bloc;
  }

  function corriger(item, bloc, retour, valider, rang) {
    var coche = bloc.querySelector("input:checked");
    retour.className = "retour";
    retour.textContent = "";
    if (!coche) {
      retour.appendChild(creer("p", "verdict", "Choisissez d'abord une réponse, puis validez."));
      return;
    }
    var juste = Number(coche.value) === item.q.bonne;
    item.repondue = true;
    etat.reponses += 1;
    if (juste) etat.justes += 1;

    bloc.querySelectorAll("label.option").forEach(function (label) {
      var radio = label.querySelector("input");
      var index = Number(radio.value);
      radio.disabled = true;
      label.setAttribute("aria-disabled", "true");
      if (index === item.q.bonne) {
        label.classList.add("bonne");
        label.querySelector(".texte").appendChild(creer("span", "marque", "✓ Bonne réponse"));
      } else if (radio === coche) {
        label.classList.add("fausse");
        label.querySelector(".texte").appendChild(creer("span", "marque", "✗ Votre réponse"));
      }
    });

    retour.classList.add(juste ? "juste" : "faux");
    retour.appendChild(creer("p", "verdict", juste ? "✓ Juste." : "✗ Pas tout à fait."));
    if (!juste) {
      var p = creer("p", "", "La bonne réponse : ");
      remplir(p, item.q.options[item.q.bonne]);
      retour.appendChild(p);
    }
    retour.appendChild(creer("p", "", item.q.explication));

    // Le focus passe sur la correction avant que le bouton Valider disparaisse :
    // sans cela, il retomberait au début de la page.
    retour.tabIndex = -1;
    retour.focus();
    valider.remove();
    majAvancement();

    if (etat.affichage === "une") {
      var fin = rang === etat.serie.length - 1;
      var suivant = creer("button", "bouton principal", fin ? "Voir mon score" : "Question suivante");
      suivant.type = "button";
      suivant.addEventListener("click", function () {
        if (fin) { afficherBilan(); } else { etat.position += 1; afficherQuestionCourante(); }
      });
      bloc.querySelector(".actions").appendChild(suivant);
      suivant.focus();
    } else if (etat.reponses === etat.serie.length) {
      var voir = creer("button", "bouton principal", "Voir mon score");
      voir.type = "button";
      voir.addEventListener("click", afficherBilan);
      zoneNavigation.textContent = "";
      zoneNavigation.appendChild(voir);
      avancement.textContent += " Toutes les questions ont une réponse : le bouton « Voir mon score » se trouve à la fin de la série.";
    }
  }

  function afficherQuestionCourante() {
    zoneQuestions.textContent = "";
    var bloc = blocQuestion(etat.serie[etat.position], etat.position);
    zoneQuestions.appendChild(bloc);
    var legende = bloc.querySelector("legend");
    legende.tabIndex = -1;
    legende.focus();
  }

  function demarrer() {
    etat.choix = choixSemaine.value;
    etat.affichage = form.elements.affichage.value;
    etat.serie = construireSerie(etat.choix);
    etat.position = 0; etat.reponses = 0; etat.justes = 0;

    zoneBilan.hidden = true;
    zoneSerie.hidden = false;
    zoneNavigation.textContent = "";
    titreSerie.textContent = titreDeSerie();
    boutonRecommencer.textContent = etat.choix === "toutes" ? "Nouvelle série" : "Recommencer cette série";
    majAvancement();

    if (etat.affichage === "une") {
      afficherQuestionCourante();
    } else {
      zoneQuestions.textContent = "";
      etat.serie.forEach(function (item, rang) {
        zoneQuestions.appendChild(blocQuestion(item, rang));
      });
      titreSerie.focus();
    }
  }

  function afficherBilan() {
    var total = etat.serie.length;
    texteScore.textContent = etat.justes + " sur " + total + " réponses justes.";
    texteConseil.textContent = etat.justes === total
      ? "Toutes justes. Essayez une autre semaine, ou le mélange de toutes les semaines."
      : "Relisez les explications des questions manquées, puis recommencez : l'ordre des réponses change à chaque fois.";
    if (etat.affichage === "une") zoneSerie.hidden = true;
    zoneBilan.hidden = false;
    titreBilan.focus();
  }

  form.addEventListener("submit", function (evenement) {
    evenement.preventDefault();
    demarrer();
  });
  boutonRecommencer.addEventListener("click", demarrer);
  document.getElementById("changer").addEventListener("click", function () {
    zoneBilan.hidden = true;
    zoneSerie.hidden = true;
    choixSemaine.focus();
  });

  remplirChoixSemaines();
})();

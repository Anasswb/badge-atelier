"use strict";
// Journal des événements : affiche chaque événement suivi et l’élément qui l’a reçu.
// Fichier séparé : app.js reste exactement le code présenté dans les diapositives.
(() => {
  const liste = document.getElementById("journal-liste");
  if (!liste) return;

  const suivis = {
    input: ["prenom"],
    change: ["atelier"],
    click: ["renommer", "couleur", "plus", "aide"],
    mouseover: ["aide"],
    focusin: ["aide"],
    submit: ["fiche"]
  };

  function noter(type, id) {
    const ligne = document.createElement("li");
    const nom = document.createElement("span");
    nom.className = "type";
    nom.textContent = type === "focusin" ? "focus" : type;
    const cible = document.createElement("span");
    cible.className = "cible";
    cible.textContent = "#" + id;
    ligne.append(nom, cible);
    liste.prepend(ligne);
    while (liste.children.length > 7) liste.lastElementChild.remove();
  }

  Object.keys(suivis).forEach((type) => {
    document.addEventListener(type, (e) => {
      const id = e.target && e.target.id;
      if (suivis[type].includes(id)) noter(type, id);
    }, true);
  });
})();

"use strict";
const fiche = document.getElementById("fiche");
const prenom = document.getElementById("prenom");
const atelier = document.getElementById("atelier");
const badge = document.getElementById("badge");
const titre = document.getElementById("titre");
const apercu = document.getElementById("apercu");
const etiquette = document.getElementById("etiquette-atelier");
const renommer = document.getElementById("renommer");
const couleur = document.getElementById("couleur");
const plus = document.getElementById("plus");
const compteur = document.getElementById("compteur");
const aide = document.getElementById("aide");
const indice = document.getElementById("indice");
const erreur = document.getElementById("erreur");
const confirmation = document.getElementById("confirmation");
prenom.addEventListener("input", () => {
  apercu.textContent = prenom.value.trim() || "Votre prénom";
  erreur.textContent = "";
  prenom.removeAttribute("aria-invalid");
  confirmation.textContent = "";
});
atelier.addEventListener("change", () => {
  etiquette.textContent = atelier.value;
  confirmation.textContent = "";
});
renommer.addEventListener("click", () => {
  titre.textContent = titre.textContent === "Badge d’atelier" ? "Carte de participation" : "Badge d’atelier";
});
couleur.addEventListener("click", () => {
  const active = badge.classList.toggle("sauge");
  couleur.setAttribute("aria-pressed", String(active));
});
let total = 0;
plus.addEventListener("click", () => {
  total += 1;
  compteur.textContent = String(total);
});
function montrerAide() {
  indice.textContent = "Le badge reprend votre prénom et l’atelier choisi.";
}
aide.addEventListener("mouseover", montrerAide);
aide.addEventListener("focus", montrerAide);
aide.addEventListener("click", montrerAide);
fiche.addEventListener("submit", (event) => {
  event.preventDefault();
  const nom = prenom.value.trim();
  if (nom.length < 2) {
    erreur.textContent = "Saisissez au moins deux caractères pour le prénom.";
    confirmation.textContent = "";
    prenom.setAttribute("aria-invalid", "true");
    prenom.focus();
    return;
  }
  erreur.textContent = "";
  confirmation.textContent = "Inscription confirmée pour " + nom + " (" + atelier.value + ").";
});

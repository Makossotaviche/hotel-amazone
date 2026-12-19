/* Hôtel Amazone Bénin — galerie : filtres et visionneuse */
(function () {
  "use strict";
  var grille = document.querySelector(".galerie");
  if (!grille) return;
  var items = Array.prototype.slice.call(grille.querySelectorAll(".galerie-item"));
  var boutons = Array.prototype.slice.call(document.querySelectorAll(".filtre"));
  var dlg = document.getElementById("visionneuse");
  var img = dlg && dlg.querySelector("img");
  var leg = dlg && dlg.querySelector(".visionneuse-legende");
  var courant = 0;

  boutons.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-filtre");
      boutons.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      items.forEach(function (it) { it.hidden = !(f === "tous" || it.getAttribute("data-cat") === f); });
    });
  });

  function visibles() { return items.filter(function (it) { return !it.hidden; }); }
  function montrer(i) {
    var liste = visibles();
    if (!liste.length) return;
    courant = (i + liste.length) % liste.length;
    var it = liste[courant];
    img.src = it.getAttribute("data-grand");
    img.alt = it.querySelector("img").alt;
    leg.textContent = it.querySelector(".legende").textContent + "  (" + (courant + 1) + " / " + liste.length + ")";
  }
  if (!dlg || typeof dlg.showModal !== "function") return;
  items.forEach(function (it) {
    it.addEventListener("click", function () {
      var liste = visibles();
      montrer(liste.indexOf(it));
      dlg.showModal();
    });
  });
  dlg.querySelector(".visio-fermer").addEventListener("click", function () { dlg.close(); });
  dlg.querySelector(".visio-prec").addEventListener("click", function () { montrer(courant - 1); });
  dlg.querySelector(".visio-suiv").addEventListener("click", function () { montrer(courant + 1); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.classList.contains("visionneuse-corps")) dlg.close(); });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") montrer(courant - 1);
    if (e.key === "ArrowRight") montrer(courant + 1);
  });
  var x0 = null;
  dlg.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) montrer(courant + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();

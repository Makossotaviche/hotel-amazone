/* Hôtel Amazone Bénin — comportements communs à toutes les pages */
(function () {
  "use strict";
  var H = window.HOTEL || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function estRenseigne(v) {
    return !!v && !/\.example$/i.test(v) && !/00 00 00 00/.test(v);
  }
  window.hotelRenseigne = estRenseigne;

  /* Menu mobile */
  var burger = $(".burger"), menu = $("#menu");
  if (burger && menu) {
    var fermer = function () { menu.classList.remove("ouvert"); burger.setAttribute("aria-expanded", "false"); };
    burger.addEventListener("click", function () {
      var ouvert = menu.classList.toggle("ouvert");
      burger.setAttribute("aria-expanded", ouvert ? "true" : "false");
    });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", fermer); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") fermer(); });
  }

  /* En-tête : fond plein dès que l'on descend */
  var entete = $(".entete");
  if (entete && !entete.hasAttribute("data-plein")) {
    var surScroll = function () { entete.classList.toggle("plein", window.scrollY > 40); };
    window.addEventListener("scroll", surScroll, { passive: true });
    surScroll();
  }

  /* Apparition au défilement */
  var cibles = $$(".apparait");
  if ("IntersectionObserver" in window && cibles.length) {
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    cibles.forEach(function (c) { obs.observe(c); });
  } else {
    cibles.forEach(function (c) { c.classList.add("visible"); });
  }

  /* Informations de l'hôtel (config.js) */
  $$("[data-conf]").forEach(function (el) {
    var v = H[el.getAttribute("data-conf")];
    if (v) el.textContent = v;
  });
  $$("[data-conf-tel]").forEach(function (a) { a.href = "tel:" + String(H.telephone || "").replace(/[^+\d]/g, ""); });
  $$("[data-conf-mail]").forEach(function (a) { a.href = "mailto:" + (H.email || ""); });
  var wa = String(H.whatsapp || "").replace(/\D/g, "");
  $$("[data-si-wa]").forEach(function (el) { el.hidden = !wa; });
  $$("[data-conf-wa]").forEach(function (a) {
    a.href = "https://wa.me/" + wa + "?text=" + encodeURIComponent("Bonjour, je souhaite des informations sur l'Hôtel Amazone Bénin.");
  });
  $$("[data-reseau]").forEach(function (li) {
    var url = (H.reseaux || {})[li.getAttribute("data-reseau")];
    if (url) { $("a", li).href = url; } else { li.hidden = true; }
  });
  var reseaux = $(".reseaux");
  if (reseaux && $$("li:not([hidden])", reseaux).length === 0) reseaux.hidden = true;

  /* Carte Google Maps */
  var carte = $("#carte-maps");
  if (carte) {
    var q = encodeURIComponent(H.recherchePlan || H.adresse || "Bénin");
    carte.src = "https://www.google.com/maps?q=" + q + "&output=embed";
    var lien = $("#lien-maps");
    if (lien) lien.href = "https://www.google.com/maps/search/?api=1&query=" + q;
  }

  var annee = $("#annee");
  if (annee) annee.textContent = new Date().getFullYear();
})();

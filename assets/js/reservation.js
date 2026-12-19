/* Hôtel Amazone Bénin — formulaires de réservation et de contact */
(function () {
  "use strict";
  var H = window.HOTEL || {};
  var renseigne = window.hotelRenseigne || function (v) { return !!v; };

  function aujourdhui() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function ajouterJour(iso) {
    var p = iso.split("-").map(Number), d = new Date(p[0], p[1] - 1, p[2] + 1);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function dateFr(iso) {
    var p = iso.split("-"); return p[2] + "/" + p[1] + "/" + p[0];
  }
  function reference() {
    var d = new Date(), a = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
    return "AMZ-" + a + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  }

  /* Règles de validation (cahier des charges, section 6) */
  var regles = {
    nom: function (v) { return v.trim().length >= 3 ? "" : "Indiquez votre nom et votre prénom."; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Saisissez une adresse e-mail valide, par exemple nom@exemple.com."; },
    telephone: function (v) {
      var n = v.replace(/[\s.\-()]/g, "");
      return /^\+?\d{8,15}$/.test(n) ? "" : "Saisissez un numéro valide (8 à 15 chiffres, avec l'indicatif si possible).";
    },
    chambre: function (v) { return v ? "" : "Choisissez un type de chambre."; },
    arrivee: function (v) { return !v ? "Choisissez la date d'arrivée." : (v < aujourdhui() ? "La date d'arrivée ne peut pas être dans le passé." : ""); },
    depart: function (v, f) {
      var a = f.elements.arrivee.value;
      if (!v) return "Choisissez la date de départ.";
      return a && v <= a ? "La date de départ doit être après la date d'arrivée." : "";
    },
    adultes: function (v) { return parseInt(v, 10) >= 1 ? "" : "Il faut au moins un adulte."; },
    enfants: function (v) { return v === "" || parseInt(v, 10) >= 0 ? "" : "Le nombre d'enfants ne peut pas être négatif."; },
    sujet: function (v) { return v.trim().length >= 3 ? "" : "Indiquez le sujet de votre message."; },
    message: function (v) { return v.trim().length >= 10 ? "" : "Votre message est un peu court (10 caractères minimum)."; }
  };

  function verifier(champ, form) {
    var nom = champ.name, r = regles[nom];
    if (!r) return true;
    var vide = champ.value.trim() === "";
    var msg = (!champ.required && vide) ? "" : r(champ.value, form);
    var bloc = champ.closest(".champ");
    if (bloc) {
      bloc.classList.toggle("invalide", !!msg);
      var e = bloc.querySelector(".erreur");
      if (e) e.textContent = msg;
    }
    champ.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  var NOMS_CHAMBRES = { standard: "Chambre standard", superieure: "Chambre supérieure", deluxe: "Chambre deluxe", suite: "Suite familiale", indifferent: "Pas de préférence" };

  function composer(form, ref) {
    var f = form.elements, type = form.getAttribute("data-formulaire");
    var l = [];
    if (type === "reservation") {
      l.push("Demande de réservation " + ref + " — " + (H.nom || "Hôtel Amazone Bénin"));
      l.push("Nom : " + f.nom.value.trim());
      l.push("E-mail : " + f.email.value.trim());
      l.push("Téléphone : " + f.telephone.value.trim());
      l.push("Chambre : " + (NOMS_CHAMBRES[f.chambre.value] || f.chambre.value));
      l.push("Arrivée : " + dateFr(f.arrivee.value));
      l.push("Départ : " + dateFr(f.depart.value));
      l.push("Adultes : " + f.adultes.value + " · Enfants : " + (f.enfants.value || "0"));
      if (f.demandes.value.trim()) l.push("Demandes particulières : " + f.demandes.value.trim());
    } else {
      l.push("Message " + ref + " — " + (H.nom || "Hôtel Amazone Bénin"));
      l.push("Nom : " + f.nom.value.trim());
      l.push("E-mail : " + f.email.value.trim());
      if (f.telephone.value.trim()) l.push("Téléphone : " + f.telephone.value.trim());
      l.push("Sujet : " + f.sujet.value.trim());
      l.push("");
      l.push(f.message.value.trim());
    }
    return l.join("\n");
  }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
  function echapper(t) { return t.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function initialiser(form) {
    var type = form.getAttribute("data-formulaire");
    var zone = form.parentNode.querySelector(".resultat");
    var bouton = form.querySelector('button[type="submit"]');

    if (type === "reservation") {
      var t = aujourdhui();
      form.elements.arrivee.min = t;
      form.elements.depart.min = ajouterJour(t);
      form.elements.arrivee.addEventListener("change", function () {
        if (form.elements.arrivee.value) {
          form.elements.depart.min = ajouterJour(form.elements.arrivee.value);
          if (form.elements.depart.value) verifier(form.elements.depart, form);
        }
      });
      var voulue = new URLSearchParams(location.search).get("chambre");
      if (voulue && NOMS_CHAMBRES[voulue]) form.elements.chambre.value = voulue;
    }

    Array.prototype.forEach.call(form.elements, function (c) {
      if (!c.name || !regles[c.name]) return;
      c.addEventListener("blur", function () { if (c.value !== "" || c.closest(".invalide")) verifier(c, form); });
      c.addEventListener("input", function () { if (c.closest(".invalide")) verifier(c, form); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      zone.hidden = true;
      /* Protection contre les envois automatiques : champ piège rempli = on ignore */
      if (form.elements.site_web && form.elements.site_web.value) return;
      var ok = true, premier = null;
      Array.prototype.forEach.call(form.elements, function (c) {
        if (c.name && regles[c.name] && !verifier(c, form)) { ok = false; if (!premier) premier = c; }
      });
      if (!ok) { premier.focus(); return; }

      var ref = reference();
      var texte = composer(form, ref);
      var sujet = (type === "reservation" ? "Demande de réservation " : "Message ") + ref;

      if (renseigne(H.serviceFormulaire)) {
        bouton.disabled = true;
        var donnees = {};
        Array.prototype.forEach.call(form.elements, function (c) { if (c.name && c.name !== "site_web" && c.type !== "submit") donnees[c.name] = c.value; });
        donnees._subject = sujet; donnees.reference = ref; donnees.recapitulatif = texte; donnees._replyto = form.elements.email.value;
        fetch(H.serviceFormulaire, { method: "POST", headers: { "Accept": "application/json", "Content-Type": "application/json" }, body: JSON.stringify(donnees) })
          .then(function (r) { if (!r.ok) throw new Error("http " + r.status); afficherSucces(zone, type, ref, texte); form.reset(); })
          .catch(function () { afficherErreur(zone, texte, sujet); })
          .then(function () { bouton.disabled = false; });
      } else {
        afficherPret(zone, type, ref, texte, sujet);
      }
    });
  }

  function avertissement(type) {
    return type === "reservation"
      ? "<strong>Important :</strong> cette demande n'est pas une réservation confirmée. L'hôtel vérifie les disponibilités puis confirme votre séjour."
      : "L'hôtel vous répondra dès que possible.";
  }

  function afficherSucces(zone, type, ref, texte) {
    zone.className = "resultat"; zone.innerHTML = "";
    zone.appendChild(el("h3", "", '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> Demande transmise'));
    zone.appendChild(el("p", "", "Merci, votre " + (type === "reservation" ? "demande de réservation" : "message") + " a bien été transmis à l'hôtel. Numéro d'accusé de réception : <strong>" + ref + "</strong>."));
    zone.appendChild(el("pre", "", echapper(texte)));
    zone.appendChild(el("p", "", avertissement(type)));
    zone.hidden = false; zone.setAttribute("tabindex", "-1"); zone.focus(); zone.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function boutonsEnvoi(texte, sujet, zone) {
    var actions = el("div", "actions");
    var wa = String(H.whatsapp || "").replace(/\D/g, "");
    if (wa) actions.appendChild(el("a", "btn btn-wa btn-petit", '<svg class="icon" aria-hidden="true"><use href="#i-whatsapp"/></svg> Envoyer par WhatsApp')).href = "https://wa.me/" + wa + "?text=" + encodeURIComponent(texte);
    if (renseigne(H.email)) actions.appendChild(el("a", "btn btn-marine btn-petit", '<svg class="icon" aria-hidden="true"><use href="#i-mail"/></svg> Envoyer par e-mail')).href = "mailto:" + H.email + "?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(texte);
    var copier = el("button", "btn btn-ligne btn-petit", "Copier le message");
    copier.type = "button";
    copier.addEventListener("click", function () {
      var fin = function (m) { copier.textContent = m; setTimeout(function () { copier.textContent = "Copier le message"; }, 2500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texte).then(function () { fin("Message copié"); }, function () { fin("Sélectionnez le texte ci-dessus"); });
      else fin("Sélectionnez le texte ci-dessus");
    });
    actions.appendChild(copier);
    zone.appendChild(actions);
  }

  function afficherPret(zone, type, ref, texte, sujet) {
    zone.className = "resultat attention"; zone.innerHTML = "";
    zone.appendChild(el("h3", "", '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg> Votre demande est prête'));
    zone.appendChild(el("p", "", "Elle <strong>n'est pas encore envoyée</strong>. Choisissez comment la transmettre à l'hôtel (numéro de suivi : <strong>" + ref + "</strong>)."));
    zone.appendChild(el("pre", "", echapper(texte)));
    var aucun = !String(H.whatsapp || "").replace(/\D/g, "") && !renseigne(H.email);
    if (aucun) zone.appendChild(el("p", "", "L'envoi direct n'est pas encore activé sur cette version de démonstration : copiez le message ci-dessous et transmettez-le à l'hôtel."));
    boutonsEnvoi(texte, sujet, zone);
    zone.appendChild(el("p", "", avertissement(type)));
    zone.hidden = false; zone.setAttribute("tabindex", "-1"); zone.focus(); zone.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function afficherErreur(zone, texte, sujet) {
    zone.className = "resultat echec"; zone.innerHTML = "";
    zone.appendChild(el("h3", "", "L'envoi n'a pas abouti"));
    zone.appendChild(el("p", "", "Vérifiez votre connexion et réessayez. Vous pouvez aussi transmettre votre message autrement :"));
    zone.appendChild(el("pre", "", echapper(texte)));
    boutonsEnvoi(texte, sujet, zone);
    zone.hidden = false; zone.setAttribute("tabindex", "-1"); zone.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll("form[data-formulaire]"), initialiser);
})();

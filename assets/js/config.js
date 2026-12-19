/*
 * Hôtel Amazone Bénin — réglages du site
 * Modifiez ce fichier avec les informations RÉELLES validées par l'hôtel.
 * Les valeurs ci-dessous sont des exemples : elles servent à la démonstration.
 */
window.HOTEL = {
  nom: "Hôtel Amazone Bénin",
  telephone: "+229 00 00 00 00",          // numéro affiché et appelable
  whatsapp: "",                            // chiffres seulement, avec l'indicatif. Exemple : "22901000000". Vide = bouton masqué
  email: "contact@hotel-amazone.example",  // adresse qui reçoit les demandes
  adresse: "Adresse exacte à renseigner, Bénin",
  recherchePlan: "Hôtel Amazone Bénin",    // texte cherché dans Google Maps (adresse ou nom du lieu)
  reseaux: {                               // laissez vide pour masquer
    facebook: "",
    instagram: ""
  },
  // Envoi direct des formulaires : créez un formulaire sur formspree.io et collez ici son adresse
  // (de la forme https://formspree.io/f/xxxxxxxx). Vide = le visiteur envoie sa demande par WhatsApp ou e-mail.
  serviceFormulaire: ""
};

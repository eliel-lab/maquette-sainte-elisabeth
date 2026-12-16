/* ==========================================================================
   Configuration générale du site.
   Règle : toute valeur à null s'affiche « [INFORMATION À CONFIRMER PAR LA PAROISSE] ».
   Sources : voir docs/RECHERCHE.md
   ========================================================================== */
window.SE = window.SE || {};
window.SE.content = window.SE.content || {};

window.SE.content.site = {
  name: "Sainte-Élisabeth",
  fullName: "Paroisse Sainte-Élisabeth de Yopougon Ananeraie",
  place: "Yopougon Ananeraie, Abidjan",

  /* Vérifié : tableau diocésain 2021-2022, presse 2024 et 2026 */
  diocese: "Diocèse de Yopougon",
  vicariate: "Vicariat forain Saint Matthieu",
  vicariateNote: "Selon le tableau diocésain des affectations 2021-2022 — à reconfirmer pour l'année en cours.",

  /* Slogan confirmé : présentation de la page Facebook officielle (certifiée) de la paroisse */
  slogan: {
    main: "À Sainte Élisabeth, rien n'est impossible à Dieu !",
    second: "Sainte Élisabeth toujours plus forte.",
    confirmed: true
  },

  /* Thème de l'année pastorale du diocèse, affiché sur l'accueil.
     Transmis par l'équipe du projet le 15/12/2026, à faire valider par la paroisse ou le diocèse.
     Mettre text à null pour revenir à « [INFORMATION À CONFIRMER PAR LA PAROISSE] ». */
  yearTheme: {
    text: "Bénis le Seigneur, ô mon âme, n'oublie aucun de ses bienfaits",
    ref: "Psaume 103, 2"
  },

  /* Coordonnées : publiées sur la page Facebook officielle de la paroisse (consultée le 30/11/2026) */
  contact: {
    address: null,
    addressHint: "Quartier Ananeraie, commune de Yopougon, Abidjan — Côte d'Ivoire",
    poBox: "21 BP 4838 Abidjan 21",
    phone: "27 23 40 72 80",
    phoneNote: "Numéro indiqué sur la page Facebook officielle",
    whatsapp: null,
    email: "sainteelisa2000@gmail.com",
    emailNote: "Adresse indiquée sur la page Facebook officielle",
    secretariatHours: null,
    /* Requête cartographique approximative : à remplacer par les coordonnées GPS exactes */
    mapQuery: "Paroisse Sainte Elisabeth Yopougon Ananeraie Abidjan"
  },

  social: [
    {
      network: "facebook",
      label: "Paroisse Sainte Elisabeth de Yopougon - Officiel",
      url: "https://www.facebook.com/sainteelisabethyop",
      official: true,
      note: "Page officielle certifiée · « Notre foi en ligne — Service digital Sainte Elisabeth » · messe du dimanche en direct"
    }
  ],

  nav: [
    { href: "index.html", label: "Accueil" },
    { href: "paroisse.html", label: "La paroisse" },
    { href: "sainte-elisabeth.html", label: "Sainte Élisabeth" },
    { href: "horaires.html", label: "Horaires" },
    { href: "annonces.html", label: "Annonces" },
    { href: "mouvements.html", label: "Vie paroissiale" },
    { href: "boutique.html", label: "Boutique" },
    { href: "contact.html", label: "Contact" },
    /* more: true = seulement dans le menu mobile et le pied de page */
    { href: "aujourdhui.html", label: "Aujourd'hui", more: true },
    { href: "pretres.html", label: "Rencontrer un prêtre", more: true },
    { href: "actualites.html", label: "Actualités", more: true },
    { href: "galerie.html", label: "Galerie", more: true },
    { href: "responsables.html", label: "Administration (démo)", more: true }
  ]
};

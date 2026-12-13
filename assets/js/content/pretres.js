/* ==========================================================================
   Disponibilité des prêtres.
   Seul le curé est confirmé. Les PERMANENCES ci-dessous sont des EXEMPLES
   (demo: true) qui montrent le fonctionnement prévu : la paroisse les
   remplacera par les vraies heures d'accueil et de confession.
   Jours : 1 = lundi … 7 = dimanche. Heures au format « 9 h 00 ».
   ========================================================================== */
window.SE = window.SE || {};
window.SE.content = window.SE.content || {};

window.SE.content.pretres = {
  priests: [
    { id: "cure", name: "Père Jacques Assagou", role: "Curé modérateur", confirmed: true },
    { id: "vicaire", name: null, role: "Vicaire", confirmed: false }
  ],

  /* Permanences d'exemple */
  slots: [
    { priest: "cure", day: 2, start: "9 h 00", end: "12 h 00", type: "Accueil et rendez-vous", demo: true },
    { priest: "vicaire", day: 3, start: "16 h 00", end: "18 h 00", type: "Confessions", demo: true },
    { priest: "cure", day: 4, start: "16 h 00", end: "18 h 00", type: "Accueil et rendez-vous", demo: true },
    { priest: "vicaire", day: 5, start: "9 h 00", end: "12 h 00", type: "Accompagnement spirituel", demo: true },
    { priest: "vicaire", day: 6, start: "9 h 00", end: "11 h 00", type: "Confessions", demo: true }
  ],

  /* Absences d'exemple (retraite, mission…) */
  absences: [
    { priest: "cure", from: "2027-01-11", to: "2027-01-15", reason: "Retraite sacerdotale (exemple)", demo: true }
  ],

  requestTypes: ["Rencontre ou conseil", "Confession", "Préparation au baptême", "Préparation au mariage", "Visite à un malade", "Autre"]
};

/* ==========================================================================
   Horaires et sacrements.
   Messes du week-end : publiées par la page Facebook officielle de la paroisse
   le 3 septembre 2026. Les autres horaires restent à null (« à confirmer »).
   ========================================================================== */
window.SE = window.SE || {};
window.SE.content = window.SE.content || {};

window.SE.content.horaires = {
  groups: [
    {
      id: "dominicales",
      title: "Messes dominicales",
      icon: "sun",
      source: "Horaires publiés par la page Facebook officielle de la paroisse (3 septembre 2026). La messe du dimanche matin y est retransmise en direct.",
      summary: "Sam. 19 h · Dim. 6 h 30, 8 h 30, 10 h 30 et 18 h 15",
      rows: [
        { label: "Samedi (messe anticipée)", time: "19 h 00" },
        { label: "Dimanche — 1re messe", time: "6 h 30" },
        { label: "Dimanche — 2e messe", time: "8 h 30" },
        { label: "Dimanche — 3e messe", time: "10 h 30" },
        { label: "Dimanche — messe du soir", time: "18 h 15" }
      ]
    },
    {
      id: "semaine",
      title: "Messes en semaine",
      icon: "calendar",
      rows: [
        { label: "Lundi", time: null },
        { label: "Mardi à vendredi", time: null },
        { label: "Samedi", time: null }
      ]
    },
    {
      id: "confessions",
      title: "Confessions",
      icon: "dove",
      rows: [
        { label: "Permanence de confession", time: null },
        { label: "Sur rendez-vous", time: null }
      ]
    },
    {
      id: "adoration",
      title: "Adoration eucharistique",
      icon: "sparkle",
      rows: [
        { label: "Adoration hebdomadaire", time: null },
        { label: "Premier vendredi du mois", time: null }
      ]
    }
  ],

  /* Les textes de présentation rappellent l'enseignement de l'Église ;
     les modalités pratiques propres à la paroisse restent à confirmer. */
  sacraments: [
    {
      id: "bapteme",
      title: "Baptême",
      icon: "water",
      text: "Premier des sacrements, le baptême fait entrer dans la vie chrétienne et dans la communauté de l'Église. Pour les petits enfants comme pour les adultes, il se prépare avec l'accompagnement de la paroisse.",
      practical: ["Âge et conditions d'inscription", "Durée de la préparation", "Documents à fournir", "Dates des célébrations"]
    },
    {
      id: "communion",
      title: "Première communion",
      icon: "chalice",
      text: "Recevoir pour la première fois le Corps du Christ est une étape majeure du chemin de foi, préparée au catéchisme et en famille.",
      practical: ["Années de catéchèse requises", "Période d'inscription", "Date de la célébration"]
    },
    {
      id: "confirmation",
      title: "Confirmation",
      icon: "flame",
      text: "Le sacrement de confirmation achève l'initiation chrétienne et donne la force de l'Esprit Saint pour témoigner de sa foi.",
      practical: ["Âge et prérequis", "Durée de la préparation", "Date de la célébration avec l'évêque ou son délégué"]
    },
    {
      id: "mariage",
      title: "Mariage",
      icon: "rings",
      text: "Les fiancés qui désirent se marier à l'église sont accueillis pour un temps de préparation au sacrement du mariage.",
      practical: ["Délai de prise de contact avant la date souhaitée", "Session de préparation", "Documents à fournir"]
    },
    {
      id: "malades",
      title: "Onction des malades",
      icon: "heart",
      text: "Pour les personnes gravement malades ou âgées, un prêtre peut se déplacer pour apporter le réconfort du sacrement.",
      practical: ["Contact à joindre en cas d'urgence"]
    }
  ],

  practical: [
    { label: "Secrétariat paroissial", value: null },
    { label: "Demande d'intention de messe", value: null },
    { label: "Célébrations exceptionnelles (fêtes, Semaine sainte)", value: null }
  ]
};

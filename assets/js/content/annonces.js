/* ==========================================================================
   Annonces paroissiales : générales (group "paroisse") ou propres à un
   mouvement ou à une CEB (group = identifiant du mouvement ou de la CEB).
   kind : "real" (publiée par la paroisse, avec source) | "demo" (exemple fictif).
   theme : l'un des thèmes ci-dessous (classement proposé pour la démonstration).
   La rediffusion renvoie vers la messe retransmise sur la page Facebook
   officielle, où les annonces sont lues en fin de célébration.
   ========================================================================== */
window.SE = window.SE || {};
window.SE.content = window.SE.content || {};

window.SE.content.annonces = {
  themes: ["Liturgie et sacrements", "Prière et spiritualité", "Vie paroissiale", "Jeunesse et formation", "Solidarité", "Fêtes et événements"],

  replay: {
    label: "Revoir la dernière messe du dimanche (annonces en fin de célébration)",
    url: "https://www.facebook.com/sainteelisabethyop"
  },

  items: [
    /* --- Annonces réelles (page Facebook officielle) --- */
    {
      id: "a-concert-salve-regina",
      theme: "Fêtes et événements",
      kind: "real",
      date: "2026-11-10",
      group: "salve-regina",
      title: "Concert anniversaire des 20 ans de la chorale Salvé Regina",
      text: "Samedi 14 novembre 2026, à partir de 13 h, sur la paroisse, avec la participation de toutes les chorales. Venons nombreux chanter les louanges du Seigneur.",
      source: { label: "Page Facebook officielle, 10 novembre 2026", url: "https://www.facebook.com/sainteelisabethyop" }
    },
    {
      id: "a-rentree-jec",
      theme: "Jeunesse et formation",
      kind: "real",
      date: "2026-10-28",
      group: "jec",
      title: "Rentrée pastorale de la section JEC",
      text: "La section JEC a ouvert sa nouvelle année par un moment de rassemblement et de fraternité. Les nouveaux jeunes sont les bienvenus.",
      source: { label: "Page Facebook de la section JEC, 28 octobre 2026", url: "https://www.facebook.com/profile.php?id=61585883896030" }
    },
    {
      id: "a-merci-vicaires",
      theme: "Vie paroissiale",
      kind: "real",
      date: "2026-09-03",
      group: "paroisse",
      title: "Messes des 5 et 6 septembre : merci à nos pères vicaires",
      text: "Mobilisons-nous pour dire un grand merci aux Pères Olivier Gnahoua et Jean-François Djédjé, présents à toutes les messes. Horaires : samedi 19 h ; dimanche 6 h 30, 8 h 30, 10 h 30 et 18 h 15.",
      source: { label: "Page Facebook officielle, 3 septembre 2026", url: "https://www.facebook.com/sainteelisabethyop" }
    },

    /* --- Exemples fictifs : montrent l'usage prévu, à remplacer --- */
    {
      id: "a-demo-retraite-avent",
      theme: "Prière et spiritualité",
      kind: "demo",
      date: "2026-12-13",
      group: "paroisse",
      title: "Retraite paroissiale de l'Avent (exemple)",
      text: "Exemple d'annonce générale : une journée de prière pour préparer Noël. Lieu, horaire et prédicateur seraient précisés ici."
    },
    {
      id: "a-demo-confessions-noel",
      theme: "Liturgie et sacrements",
      kind: "demo",
      date: "2026-12-13",
      group: "paroisse",
      title: "Confessions avant Noël (exemple)",
      text: "Exemple d'annonce générale : jours et heures des confessions de la semaine précédant Noël."
    },
    {
      id: "a-demo-colombes",
      theme: "Prière et spiritualité",
      kind: "demo",
      date: "2026-12-12",
      group: "colombes",
      title: "Soirée de prière des Colombes (exemple)",
      text: "Exemple d'annonce d'un service : soirée de louange et d'intercession, ouverte à tous."
    },
    {
      id: "a-demo-ppj",
      theme: "Jeunesse et formation",
      kind: "demo",
      date: "2026-12-11",
      group: "ppj",
      title: "Préparation de la veillée de Noël des jeunes (exemple)",
      text: "Exemple d'annonce de la Pastorale des jeunes : répartition des tâches pour la veillée."
    },
    {
      id: "a-demo-ceb-1",
      theme: "Prière et spiritualité",
      kind: "demo",
      date: "2026-12-10",
      group: "ceb-exemple-1",
      title: "Réunion de la CEB et partage d'Évangile (exemple)",
      text: "Exemple d'annonce de CEB : réunion de la semaine chez une famille du quartier, partage de l'Évangile du dimanche."
    },
    {
      id: "a-demo-ceb-2",
      theme: "Solidarité",
      kind: "demo",
      date: "2026-12-09",
      group: "ceb-exemple-2",
      title: "Visite des malades du quartier (exemple)",
      text: "Exemple d'annonce de CEB : visite aux personnes âgées et malades avant Noël."
    },
    {
      id: "a-demo-legion",
      theme: "Prière et spiritualité",
      kind: "demo",
      date: "2026-12-08",
      group: "legion",
      title: "Réunion du praesidium (exemple)",
      text: "Exemple d'annonce d'un mouvement de prière : réunion hebdomadaire et chapelet."
    }
  ]
};

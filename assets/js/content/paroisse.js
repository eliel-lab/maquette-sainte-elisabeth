/* ==========================================================================
   Notre paroisse : identité, mission, histoire, organisation.
   placeholder: true → étape dont le contenu doit être fourni par la paroisse.
   ========================================================================== */
window.SE = window.SE || {};
window.SE.content = window.SE.content || {};

window.SE.content.paroisse = {
  identity: [
    { label: "Nom", value: "Paroisse Sainte-Élisabeth de Yopougon Ananeraie", note: "Nom officiel complet à confirmer" },
    { label: "Diocèse", value: "Diocèse de Yopougon", note: "Évêque : Mgr Jean Salomon Lezoutié (source : Catholic-Hierarchy)" },
    { label: "Vicariat forain", value: "Saint Matthieu", note: "Selon le tableau diocésain 2021-2022 — à reconfirmer" },
    { label: "Localisation", value: "Ananeraie, Yopougon — Abidjan, Côte d'Ivoire", note: "Adresse précise à confirmer", href: "contact.html#localisation" },
    { label: "Sainte patronne", value: "Sainte Élisabeth, mère de saint Jean-Baptiste", note: "Fêtée au Martyrologe romain le 5 novembre, avec saint Zacharie" },
    { label: "Date de fondation", value: null },
    { label: "Fête patronale", value: null, note: "Date retenue par la paroisse à confirmer (5 novembre, ou fête de la Visitation le 31 mai ?)" }
  ],

  /* Propositions éditoriales : à valider par le curé et le conseil paroissial */
  mission: {
    title: "Notre mission",
    text: "Annoncer l'Évangile, célébrer les sacrements et servir nos frères, en particulier les plus fragiles, dans l'esprit de charité de notre sainte patronne.",
    editorial: true
  },
  vision: {
    title: "Notre vision",
    text: "Être une famille de familles, ouverte et accueillante, où chacun — enfant, jeune, adulte ou nouvel arrivant — trouve sa place et grandit dans la foi.",
    editorial: true
  },
  pillars: [
    { icon: "cross", title: "Prière", text: "La messe et l'adoration au cœur de la vie communautaire." },
    { icon: "book", title: "Parole", text: "La catéchèse, le partage biblique et la formation." },
    { icon: "users", title: "Fraternité", text: "Les CEB, les mouvements, la vie des quartiers." },
    { icon: "hands", title: "Service", text: "La charité envers les pauvres, les malades et les isolés." }
  ],

  timeline: [
    {
      year: "1982",
      title: "Érection du diocèse de Yopougon",
      text: "Le 8 juin 1982, le diocèse de Yopougon est créé à partir de l'archidiocèse d'Abidjan. La paroisse fait aujourd'hui partie de ce diocèse.",
      source: "Catholic-Hierarchy ; Wikipédia"
    },
    {
      year: "Date à confirmer",
      title: "Fondation de la communauté de Sainte-Élisabeth",
      text: "Origines de la communauté, premiers lieux de prière, circonstances de la fondation.",
      placeholder: true
    },
    {
      year: "Date à confirmer",
      title: "Érection canonique de la paroisse",
      text: "Date officielle d'érection et nom du premier curé.",
      placeholder: true
    },
    {
      year: "Date à confirmer",
      title: "Construction de l'église",
      text: "Pose de la première pierre, dédicace, agrandissements et infrastructures (presbytère, salles, secrétariat).",
      placeholder: true
    },
    {
      year: "2006",
      title: "Naissance du service « Les Colombes »",
      text: "Création du service catholique d'évangélisation de la paroisse.",
      source: "RTI Info, 2026"
    },
    {
      year: "2017",
      title: "Concours biblique paroissial",
      text: "Un document de base pour le concours biblique de la paroisse (tome II) est daté de juillet 2017.",
      source: "Document public en ligne — à confirmer"
    },
    {
      year: "2017",
      title: "Programme de prière « Eau Profonde »",
      text: "Du 14 au 17 septembre 2017, la paroisse accueille le programme « Eau Profonde » : soirées à l'église puis rencontres au presbytère.",
      source: "Page Facebook de la paroisse, septembre 2017"
    },
    {
      year: "2024",
      title: "Célébration de l'Ascension",
      text: "Le 9 mai 2024, la communauté célèbre l'Ascension ; l'homélie invite chacun à être un témoin actif de l'Évangile.",
      source: "JusteInfos, mai 2024"
    },
    {
      year: "2026",
      title: "20 ans des Colombes",
      text: "Le service d'évangélisation célèbre deux décennies de mission par une soirée d'action de grâce.",
      source: "RTI Info, août 2026"
    },
    {
      year: "2026",
      title: "Construction en cours et rentrée pastorale",
      text: "À la veille de la rentrée pastorale, le Père Jacques Assagou, curé modérateur, fait le point sur l'avancée des travaux de construction engagés avec les paroissiens.",
      source: "Page Facebook officielle de la paroisse, 24 octobre 2026"
    },
    {
      year: "2026",
      title: "20 ans de la chorale Salvé Regina",
      text: "Le 14 novembre 2026, la chorale Salvé Regina célèbre vingt ans de louange et de service par un concert anniversaire, avec toutes les chorales de la paroisse.",
      source: "Page Facebook officielle de la paroisse, novembre 2026"
    },
    {
      year: "À compléter",
      title: "Jubilés et anniversaires",
      text: "Jubilés de la paroisse, ordinations, visites pastorales de l'évêque, grandes fêtes.",
      placeholder: true
    }
  ],

  /* Curé confirmé ; les autres fonctions restent à confirmer */
  team: [
    { role: "Curé modérateur", name: "Père Jacques Assagou", note: "Photo à fournir par la paroisse." }, // confirmé par le porteur du projet et la page Facebook officielle (oct. 2026)
    { role: "Vicaire(s)", name: null, note: "Les Pères Olivier Gnahoua et Jean-François Djédjé, vicaires, ont été remerciés par la communauté en septembre 2026 (page officielle)." },
    { role: "Conseil pastoral paroissial", name: null },
    { role: "Conseil économique", name: null },
    { role: "Secrétariat paroissial", name: null },
    { role: "Catéchèse", name: null }
  ],

  /* Seul nom retrouvé : Père Camille N'Drin, cité comme curé en juillet 2017 (ancienne page Facebook). Liste complète à fournir. */
  formerPriests: "Père Camille N'Drin — curé de la paroisse en 2017 (source : ancienne page Facebook de la paroisse). La liste complète des curés successifs, avec leurs années de ministère, reste à établir avec la paroisse.",

  history: {
    sections: [
      { id: "origines", title: "Origines de la communauté", text: null },
      { id: "fondation", title: "Circonstances de la fondation", text: null },
      { id: "evolution", title: "Évolution et infrastructures", text: null },
      { id: "mouvements", title: "Développement des mouvements", text: "Le service d'évangélisation « Les Colombes », fondé en 2006, témoigne du dynamisme missionnaire de la paroisse. L'histoire des autres mouvements reste à documenter avec leurs responsables." },
      { id: "aujourdhui", title: "Vie communautaire actuelle", text: "La paroisse rassemble des fidèles de tous âges autour de la liturgie et de ses services. La présentation détaillée de la vie communautaire sera rédigée avec l'équipe pastorale." }
    ]
  }
};

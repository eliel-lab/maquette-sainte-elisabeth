/* ==========================================================================
   Actualités et agenda.
   kind : "real"  → fait public, résumé avec ses propres mots + source
          "demo"  → contenu FICTIF de démonstration (signalé visuellement partout)
   ========================================================================== */
window.SE = window.SE || {};
window.SE.content = window.SE.content || {};

window.SE.content.actualites = {
  categories: ["Annonces", "Événements", "Retraites", "Pèlerinages", "Jubilés", "Mouvements", "Célébrations", "Pastorale"],

  articles: [
    {
      id: "salve-regina-20-ans",
      kind: "real",
      date: "2026-11-14",
      category: "Jubilés",
      title: "La chorale Salvé Regina fête ses 20 ans",
      excerpt: "Concert anniversaire sur la paroisse, avec la participation de toutes les chorales : vingt ans de louange et de service.",
      body: [
        "À l'occasion de son 20e anniversaire, la chorale Salvé Regina, en union avec les curés et son aumônier, a organisé son concert anniversaire le samedi 14 novembre 2026, à partir de 13 h, sur la paroisse.",
        "Toutes les chorales de la paroisse étaient invitées à y participer, pour rendre grâce au Seigneur pour « 20 ans de louange et de service dans la fraternité et l'unité ».",
        "Annonce publiée par la page Facebook officielle de la paroisse."
      ],
      motif: "chorale",
      tone: "green",
      source: { label: "Page Facebook officielle — 10 novembre 2026", url: "https://www.facebook.com/sainteelisabethyop" }
    },
    {
      id: "jec-rentree-2026",
      kind: "real",
      date: "2026-10-28",
      category: "Mouvements",
      title: "Rentrée pastorale 2026 pour la section JEC",
      excerpt: "La JEC a ouvert sa nouvelle année par un moment de rassemblement et de fraternité, pour accueillir de nouveaux jeunes.",
      body: [
        "La section JEC de la paroisse Sainte-Élisabeth de Yopougon Ananeraie a marqué sa rentrée pastorale par un moment de rassemblement et de fraternité, avec l'ambition d'accueillir de nouveaux jeunes et de poursuivre le rayonnement du mouvement.",
        "Cette rentrée ouvre une nouvelle mandature, placée sous le signe de l'espérance, de l'engagement et de l'action.",
        "Résumé d'une publication de la page Facebook de la section JEC."
      ],
      motif: "jeunesse",
      tone: "gold",
      source: { label: "Page Facebook de la section JEC — 28 octobre 2026", url: "https://www.facebook.com/profile.php?id=61585883896030" }
    },
    {
      id: "interview-cure-2026",
      kind: "real",
      date: "2026-10-24",
      category: "Pastorale",
      title: "Rentrée pastorale : le curé fait le point sur les travaux",
      excerpt: "À la veille de la rentrée pastorale, le Père Jacques Assagou, curé modérateur, présente l'avancée des travaux et la nouvelle année.",
      body: [
        "À la veille de la rentrée pastorale paroissiale, la page officielle de la paroisse a publié un entretien exclusif avec le Père Jacques Assagou, curé modérateur.",
        "Il y présente l'avancée des travaux de construction et les orientations de la nouvelle année pastorale. De nombreux paroissiens ont salué l'effort fourni par le curé en union avec la communauté.",
        "Résumé d'une publication de la page Facebook officielle de la paroisse."
      ],
      motif: "eglise",
      tone: "dusk",
      source: { label: "Page Facebook officielle — 24 octobre 2026", url: "https://www.facebook.com/sainteelisabethyop" }
    },
    {
      id: "merci-vicaires-2026",
      kind: "real",
      date: "2026-09-03",
      category: "Annonces",
      title: "Merci à nos pères vicaires",
      excerpt: "La communauté a été invitée à remercier les Pères Olivier Gnahoua et Jean-François Djédjé lors des messes des 5 et 6 septembre 2026.",
      body: [
        "Frères et sœurs ont été invités à se mobiliser pour dire un grand merci aux Pères Olivier Gnahoua et Jean-François Djédjé, vicaires, présents à toutes les messes des 5 et 6 septembre 2026.",
        "Horaires des messes du week-end rappelés à cette occasion : samedi 19 h ; dimanche 6 h 30, 8 h 30, 10 h 30 et 18 h 15.",
        "Annonce publiée par la page Facebook officielle de la paroisse."
      ],
      motif: "celebration",
      tone: "beige",
      source: { label: "Page Facebook officielle — 3 septembre 2026", url: "https://www.facebook.com/sainteelisabethyop" }
    },
    {
      id: "assomption-2026",
      kind: "real",
      date: "2026-08-15",
      category: "Célébrations",
      title: "Assomption : joie et action de grâce autour de Marie",
      excerpt: "Veillée et messe de l'Assomption : la paroisse remercie les fidèles venus nombreux.",
      body: [
        "La communauté a célébré l'Assomption de la Vierge Marie par une veillée puis une messe d'action de grâce.",
        "La page officielle de la paroisse a remercié les fidèles venus nombreux et partagé un retour en images de la veillée.",
        "Les photographies pourront être intégrées à la galerie avec l'autorisation de la paroisse."
      ],
      motif: "priere",
      tone: "night",
      source: { label: "Page Facebook officielle — 15-16 août 2026", url: "https://www.facebook.com/sainteelisabethyop" }
    },
    {
      id: "colombes-20-ans",
      kind: "real",
      date: "2026-08-17",
      category: "Jubilés",
      title: "Les Colombes célèbrent 20 ans d'évangélisation",
      excerpt: "Fondé en 2006, le service catholique d'évangélisation de la paroisse a marqué ses vingt ans par une soirée d'action de grâce.",
      body: [
        "Le service catholique d'évangélisation « Les Colombes » de la Paroisse Sainte-Élisabeth de Yopougon Ananeraie a fêté ses vingt années d'existence.",
        "Créé en 2006, le service a voulu faire de cet anniversaire un moment de reconnaissance envers Dieu. Un dîner-gala placé sous le signe de l'action de grâce a permis de revenir sur deux décennies de mission, d'évangélisation et de prière.",
        "Cet article résume un reportage publié par RTI Info. Les photographies officielles de l'événement pourront être ajoutées avec l'autorisation de la paroisse."
      ],
      motif: "fete",
      tone: "gold",
      source: { label: "RTI Info — 17 août 2026", url: "https://rti.info/article-avec-video/le-service-catholique-devangelisation-les-colombes-celebre-20-ans-dengagement/" }
    },
    {
      id: "ascension-2024",
      kind: "real",
      date: "2024-05-09",
      category: "Célébrations",
      title: "Ascension 2024 : « Soyons des témoins actifs »",
      excerpt: "Lors de la messe de l'Ascension, les fidèles ont été invités à vivre leur foi au quotidien dans l'amour, l'unité, la paix et le partage.",
      body: [
        "Le jeudi 9 mai 2024, la communauté paroissiale a célébré la solennité de l'Ascension du Seigneur.",
        "Dans son homélie, le Père Olivier Gnahoua, présenté par la presse comme vicaire de la paroisse, a invité les fidèles à ne pas rester à regarder passivement vers le ciel, mais à être actifs dans leurs tâches quotidiennes. Il a rappelé que l'annonce de l'Évangile n'est pas réservée aux seuls consacrés.",
        "Cet article résume un reportage publié par JusteInfos."
      ],
      motif: "celebration",
      tone: "dusk",
      source: { label: "JusteInfos — mai 2024", url: "https://justeinfos.net/ascension-2024-a-yopougon-les-fideles-de-la-paroisse-sainte-elisabeth-invites-a-etre-plus-actifs/" }
    },
    {
      id: "demo-fete-patronale",
      kind: "demo",
      date: "2026-11-17",
      category: "Événements",
      title: "Fête patronale : une communauté en action de grâce",
      excerpt: "Exemple de compte rendu : messe solennelle, procession et repas fraternel autour de notre sainte patronne.",
      body: [
        "Ceci est un CONTENU FICTIF de démonstration, destiné à montrer comment un compte rendu de fête patronale apparaîtrait sur le site.",
        "Sainte Élisabeth, mère de Jean-Baptiste, est fêtée le 5 novembre avec saint Zacharie ; la date exacte de la fête patronale célébrée par la paroisse sera confirmée."
      ],
      motif: "fete",
      tone: "green"
    },
    {
      id: "demo-retraite-avent",
      kind: "demo",
      date: "2026-12-05",
      category: "Retraites",
      title: "Retraite paroissiale de l'Avent",
      excerpt: "Exemple d'annonce : une journée de prière et de silence pour préparer Noël.",
      body: [
        "Ceci est un CONTENU FICTIF de démonstration.",
        "Une véritable annonce préciserait : le lieu, l'horaire, le prédicateur, le public concerné et les modalités d'inscription."
      ],
      motif: "retraite",
      tone: "beige"
    },
    {
      id: "demo-pelerinage",
      kind: "demo",
      date: "2027-01-24",
      category: "Pèlerinages",
      title: "Pèlerinage paroissial : inscriptions ouvertes",
      excerpt: "Exemple d'annonce de pèlerinage avec programme, coût et contact du responsable.",
      body: [
        "Ceci est un CONTENU FICTIF de démonstration.",
        "Les responsables pourront, dans la version administrable, publier eux-mêmes ce type d'annonce avec photos et formulaire d'inscription."
      ],
      motif: "pelerinage",
      tone: "dusk"
    },
    {
      id: "demo-jeunes",
      kind: "demo",
      date: "2026-11-22",
      category: "Mouvements",
      title: "Journée des jeunes de la paroisse",
      excerpt: "Exemple d'activité d'un mouvement : enseignement, louange, jeux et partage.",
      body: [
        "Ceci est un CONTENU FICTIF de démonstration.",
        "Chaque mouvement pourra disposer d'un compte « contributeur » pour proposer ses propres publications, validées ensuite par l'équipe de communication."
      ],
      motif: "jeunesse",
      tone: "gold"
    },
    {
      id: "demo-annonce-catechese",
      kind: "demo",
      date: "2026-10-04",
      category: "Annonces",
      title: "Rentrée de la catéchèse",
      excerpt: "Exemple d'annonce paroissiale : inscriptions, documents à fournir et calendrier.",
      body: [
        "Ceci est un CONTENU FICTIF de démonstration.",
        "Les dates, lieux et modalités réels seront fournis par le secrétariat paroissial."
      ],
      motif: "livre",
      tone: "green"
    }
  ],

  /* Agenda : uniquement des exemples fictifs tant que la paroisse n'a pas transmis son calendrier */
  events: [
    { date: "2026-12-05", title: "Retraite de l'Avent (exemple)", time: null, place: null, kind: "demo" },
    { date: "2026-12-08", title: "Immaculée Conception — messe (exemple)", time: null, place: null, kind: "demo" },
    { date: "2026-12-13", title: "Concert de Noël des chorales (exemple)", time: null, place: null, kind: "demo" },
    { date: "2026-12-24", title: "Veillée de Noël (exemple)", time: null, place: null, kind: "demo" },
    { date: "2026-12-25", title: "Messe du jour de Noël (exemple)", time: null, place: null, kind: "demo" },
    { date: "2027-01-24", title: "Pèlerinage paroissial (exemple)", time: null, place: null, kind: "demo" }
  ]
};

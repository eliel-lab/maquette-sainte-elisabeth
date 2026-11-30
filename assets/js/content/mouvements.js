/* ==========================================================================
   Mouvements, services et associations.
   status : "verified" (source fiable ou page propre au mouvement)
            "social"   (cité par une page Facebook de la paroisse — octobre/novembre 2026)
            "tbc"      (à confirmer)
   Les présentations générales décrivent le mouvement tel qu'il existe dans l'Église ;
   les éléments propres à la paroisse restent à confirmer. Aucun nom de responsable
   n'est publié sans l'accord des intéressés.
   ========================================================================== */
window.SE = window.SE || {};
window.SE.content = window.SE.content || {};

window.SE.content.mouvements = [
  {
    id: "colombes",
    name: "Service d'évangélisation « Les Colombes »",
    short: "Les Colombes",
    category: "Évangélisation",
    motif: "mouvement",
    tone: "green",
    status: "verified",
    statusNote: "Créé en 2006 ; 20 ans célébrés en 2026",
    source: { label: "RTI Info, 17 août 2026", url: "https://rti.info/article-avec-video/le-service-catholique-devangelisation-les-colombes-celebre-20-ans-dengagement/" },
    presentation: "Service catholique d'évangélisation de la paroisse, fondé en 2006, au service de l'annonce de Jésus-Christ.",
    mission: "Mission, évangélisation et prière : annoncer l'Évangile et accompagner des vies transformées par la rencontre du Christ.",
    activities: "Temps de prière et d'évangélisation ; en 2026, dîner-gala d'action de grâce pour les 20 ans du service.",
    contact: null
  },
  {
    id: "ppj",
    name: "Pastorale paroissiale des jeunes (PPJ)",
    short: "PPJ",
    category: "Jeunesse",
    motif: "jeunesse",
    tone: "dusk",
    status: "verified",
    statusNote: "Page Facebook propre : « PPJ - Sainte Elisabeth d'Ananeraie »",
    source: { label: "Page Facebook de la PPJ", url: "https://www.facebook.com/ppjsteelisabeth" },
    presentation: "La PPJ regroupe l'ensemble des jeunes de la paroisse Sainte-Élisabeth d'Ananeraie et coordonne les mouvements de jeunesse.",
    mission: "Accompagner les jeunes dans leur croissance humaine et spirituelle et les rendre acteurs de la vie paroissiale.",
    activities: "Coordination des mouvements de jeunes, rencontres, communication auprès des jeunes sur Facebook.",
    contact: "Via la page Facebook de la PPJ"
  },
  {
    id: "jec",
    name: "Jeunesse Étudiante Chrétienne (JEC)",
    short: "JEC",
    category: "Jeunesse",
    motif: "jeunesse",
    tone: "gold",
    status: "verified",
    statusNote: "Pages Facebook « JEC Section Sainte Élisabeth Ananeraie » et « 20 ans section JEC » ; rentrée pastorale le 28 octobre 2026",
    source: { label: "Page Facebook de la section JEC", url: "https://www.facebook.com/profile.php?id=61585883896030" },
    presentation: "Mouvement d'Action catholique des élèves et étudiants, qui invite les jeunes à vivre leur foi dans le milieu scolaire et universitaire.",
    mission: "Former des jeunes chrétiens responsables, témoins de l'Évangile parmi leurs camarades.",
    activities: "Rentrée pastorale 2026 : rassemblement fraternel pour accueillir de nouveaux jeunes et ouvrir une nouvelle mandature.",
    contact: "Via la page Facebook de la section"
  },
  {
    id: "ppa",
    name: "Pastorale paroissiale des adolescents (PPA)",
    short: "PPA",
    category: "Jeunesse",
    motif: "jeunesse",
    tone: "beige",
    status: "social",
    statusNote: "Cité par la page de la PPJ (octobre 2026)",
    presentation: "Cadre d'accompagnement des adolescents de la paroisse.",
    mission: "Aider les adolescents à grandir dans la foi et à trouver leur place dans la communauté.",
    activities: "Rencontres et activités adaptées aux adolescents. Programme à confirmer.",
    contact: null
  },
  {
    id: "enfance",
    name: "Mouvements d'enfants : CVAV, EMC, MEJ",
    short: "CVAV · EMC · MEJ",
    category: "Enfance",
    motif: "livre",
    tone: "gold",
    status: "social",
    statusNote: "Cités par la page de la PPJ (octobre 2026)",
    presentation: "Cœurs Vaillants – Âmes Vaillantes (CVAV), Éveil missionnaire catholique (EMC) et Mouvement eucharistique des jeunes (MEJ) accompagnent les enfants et les jeunes dans la prière, le jeu et le service.",
    mission: "Faire découvrir aux plus jeunes l'amitié de Jésus, la prière et l'esprit missionnaire.",
    activities: "Rencontres hebdomadaires, prière, jeux, formation. Jours et horaires à confirmer.",
    contact: null
  },
  {
    id: "liturgie-enfants",
    name: "Liturgie des enfants",
    short: "Liturgie des enfants",
    category: "Liturgie",
    motif: "celebration",
    tone: "dusk",
    status: "social",
    statusNote: "Citée par la page de la PPJ (octobre 2026)",
    presentation: "Service qui fait participer les enfants à la liturgie de façon adaptée à leur âge.",
    mission: "Aider les enfants à comprendre et à vivre la messe.",
    activities: "Animation liturgique avec les enfants. Organisation à confirmer.",
    contact: null
  },
  {
    id: "salve-regina",
    name: "Chorale Salvé Regina",
    short: "Chorale Salvé Regina",
    category: "Chorales",
    motif: "chorale",
    tone: "green",
    status: "verified",
    statusNote: "20 ans de service ; concert anniversaire le 14 novembre 2026",
    source: { label: "Page Facebook officielle de la paroisse", url: "https://www.facebook.com/sainteelisabethyop" },
    presentation: "Chorale de la paroisse au service de la liturgie depuis vingt ans.",
    mission: "« 20 ans de louange et de service dans la fraternité et l'unité » (affiche du concert anniversaire).",
    activities: "Animation des messes ; concert anniversaire avec la participation de toutes les chorales.",
    contact: null
  },
  {
    id: "chorales",
    name: "Autres chorales : Sainte Cécile, Chœur du renouveau…",
    short: "Chorales",
    category: "Chorales",
    motif: "chorale",
    tone: "night",
    status: "social",
    statusNote: "Chorale Sainte Cécile et Chœur du renouveau cités par la page de la PPJ (octobre 2026) ; liste complète à confirmer",
    presentation: "Plusieurs chorales animent les célébrations et soutiennent la prière de l'assemblée par le chant.",
    mission: "« Chanter, c'est prier deux fois » : servir la liturgie par la musique.",
    activities: "Répétitions et animation des messes. Horaires de répétition à confirmer.",
    contact: null
  },
  {
    id: "philomene",
    name: "Les amis de sainte Philomène – Rosaire vivant",
    short: "Amis de sainte Philomène",
    category: "Prière",
    motif: "priere",
    tone: "beige",
    status: "social",
    statusNote: "Cités par la page de la PPJ (octobre 2026)",
    presentation: "Groupe de prière placé sous la protection de sainte Philomène, qui anime notamment le Rosaire vivant.",
    mission: "Prier ensemble le chapelet et confier à Dieu les intentions de la communauté.",
    activities: "Prière du Rosaire vivant. Jours de rencontre à confirmer.",
    contact: null
  },
  {
    id: "archanges",
    name: "Groupe Les Archanges",
    short: "Les Archanges",
    category: "Prière",
    motif: "priere",
    tone: "night",
    status: "social",
    statusNote: "Page Facebook « Groupe Les Archanges de Sainte Elisabeth d'Ananeraie » ; nature exacte du groupe à confirmer",
    presentation: "Groupe de la paroisse Sainte-Élisabeth d'Ananeraie.",
    mission: "À préciser avec les responsables du groupe.",
    activities: "À confirmer.",
    contact: null
  },
  {
    id: "rocher",
    name: "Rocher de l'espoir",
    short: "Rocher de l'espoir",
    category: "Communauté",
    motif: "mouvement",
    tone: "gold",
    status: "social",
    statusNote: "Cité par la page de la PPJ (octobre 2026) ; nature exacte à confirmer",
    presentation: "Groupe de la paroisse.",
    mission: "À préciser avec les responsables du groupe.",
    activities: "À confirmer.",
    contact: null
  },
  {
    id: "ceb",
    name: "Communautés ecclésiales de base (CEB)",
    short: "CEB",
    category: "Communauté",
    motif: "priere",
    tone: "beige",
    status: "tbc",
    statusNote: "Nombre et noms des CEB à confirmer",
    presentation: "Petites communautés de fidèles d'un même quartier qui se réunissent pour prier, partager la Parole de Dieu et s'entraider.",
    mission: "Faire de l'Église une famille proche de chacun, au cœur des quartiers.",
    activities: "Partage biblique, prière, solidarité entre voisins.",
    contact: null
  },
  {
    id: "legion",
    name: "Légion de Marie",
    short: "Légion de Marie",
    category: "Prière",
    motif: "priere",
    tone: "night",
    status: "tbc",
    statusNote: "Présence à confirmer",
    presentation: "Association de laïcs catholiques qui, sous la conduite de la Vierge Marie, se consacrent à la prière et à l'apostolat.",
    mission: "Sanctification de ses membres par la prière et le service actif de l'Église.",
    activities: "Réunion hebdomadaire (praesidium), visites, apostolat.",
    contact: null
  },
  {
    id: "servants",
    name: "Servants de messe",
    short: "Servants de messe",
    category: "Liturgie",
    motif: "celebration",
    tone: "green",
    status: "tbc",
    statusNote: "Présence à confirmer",
    presentation: "Jeunes au service de l'autel pendant les célébrations liturgiques.",
    mission: "Servir le Christ et la communauté par la beauté et la dignité de la liturgie.",
    activities: "Service des messes, formations liturgiques, temps fraternels.",
    contact: null
  }
];

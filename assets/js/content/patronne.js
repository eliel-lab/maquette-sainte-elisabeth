/* ==========================================================================
   Sainte patronne.
   L'identité exacte de la patronne n'est confirmée par AUCUNE source publique.
   Deux profils sont donc préparés ; la paroisse choisira celui qui la concerne
   (il suffira de mettre `confirmed` à l'identifiant retenu).
   Sources : Évangile selon saint Luc, ch. 1 ; Benoît XVI, audience générale du
   20 octobre 2010 ; Martyrologe romain ; ouvrages hagiographiques usuels.
   ========================================================================== */
window.SE = window.SE || {};
window.SE.content = window.SE.content || {};

window.SE.content.patronne = {
  confirmed: "visitation", // Confirmé par le porteur du projet le 30/11/2026 : Élisabeth, mère de Jean-Baptiste (le profil "hongrie" est conservé mais n'est plus affiché)
  /* Indice fort (30/11/2026) : la photo de profil de la page Facebook de la paroisse
     représente la Visitation (Marie et Élisabeth), et le slogan cite Luc 1, 37. */
  defaultProfile: "visitation",

  profiles: {
    hongrie: {
      id: "hongrie",
      tab: "Élisabeth de Hongrie",
      name: "Sainte Élisabeth de Hongrie",
      subtitle: "Princesse, épouse, mère et servante des pauvres",
      art: "hongrie",
      meta: [
        { label: "Naissance", value: "1207, royaume de Hongrie" },
        { label: "Décès", value: "17 novembre 1231, Marbourg" },
        { label: "Canonisation", value: "1235, par le pape Grégoire IX" },
        { label: "Fête liturgique", value: "17 novembre" }
      ],
      intro: "Fille de roi, devenue landgravine de Thuringe, Élisabeth a choisi de servir le Christ dans les plus pauvres. Morte à vingt-quatre ans, elle demeure l'une des grandes figures de la charité chrétienne.",
      chapters: [
        {
          label: "Naissance et enfance",
          title: "Une enfant de la cour de Hongrie",
          text: [
            "Élisabeth naît en 1207, fille du roi André II de Hongrie et de la reine Gertrude de Méranie. Selon l'usage des familles princières de son temps, elle est promise dès l'âge de quatre ans au fils du landgrave de Thuringe et confiée à la cour de ce pays, au château de la Wartburg, en Allemagne.",
            "Elle y grandit loin des siens, marquée très tôt par une piété profonde et par une attention spontanée envers les plus démunis."
          ]
        },
        {
          label: "Contexte historique",
          title: "Le temps des cathédrales et de saint François",
          text: [
            "Le début du XIIIe siècle est une époque de grands contrastes : richesse des cours seigneuriales et misère des campagnes, croisades et renouveau spirituel.",
            "C'est le temps où saint François d'Assise et ses frères annoncent l'Évangile dans la pauvreté. Leur exemple, parvenu jusqu'en Thuringie, touchera profondément Élisabeth."
          ]
        },
        {
          label: "Mariage et vie familiale",
          title: "Une épouse aimée, une mère attentive",
          text: [
            "En 1221, à quatorze ans, elle épouse Louis IV, landgrave de Thuringe. Leur union est un mariage d'amour et de foi : Louis soutient les œuvres de charité de son épouse.",
            "Le couple a trois enfants : Hermann, Sophie et Gertrude. Élisabeth vit pleinement sa vocation d'épouse et de mère, tout en gardant le souci constant des pauvres."
          ]
        },
        {
          label: "Engagement envers les pauvres",
          title: "Nourrir les affamés, soigner les malades",
          text: [
            "Lors d'une grande famine, elle fait distribuer les réserves de grain du château et fonde un hospice pour accueillir les malades, qu'elle soigne de ses propres mains.",
            "La tradition rapporte le « miracle des roses » : surprise alors qu'elle portait du pain aux pauvres dans son manteau, elle n'y aurait laissé voir que des roses. Ce récit légendaire exprime une vérité : la charité est une offrande qui embellit le monde."
          ]
        },
        {
          label: "Épreuve et don total",
          title: "Veuve à vingt ans, toute donnée au Christ",
          text: [
            "En 1227, Louis meurt en Italie alors qu'il part pour la croisade. Élisabeth, éprouvée, quitte la Wartburg avec ses enfants et connaît la pauvreté.",
            "Elle s'engage dans l'esprit de saint François et fonde à Marbourg un hôpital où elle sert elle-même les malades et les plus pauvres. Elle meurt à Marbourg le 17 novembre 1231, à vingt-quatre ans."
          ]
        },
        {
          label: "Spiritualité",
          title: "Voir le Christ dans le pauvre",
          text: [
            "La spiritualité d'Élisabeth tient dans l'Évangile : « Chaque fois que vous l'avez fait à l'un de ces plus petits de mes frères, c'est à moi que vous l'avez fait » (Mt 25, 40).",
            "Prière, humilité et service concret sont chez elle inséparables : elle reconnaît le visage du Christ dans chaque personne souffrante."
          ]
        },
        {
          label: "Canonisation et héritage",
          title: "Une sainte pour toute l'Église",
          text: [
            "Sa réputation de sainteté se répand très vite. Le pape Grégoire IX la canonise en 1235, quatre ans seulement après sa mort ; la même année commence à Marbourg la construction de l'église qui porte son nom.",
            "Elle est honorée comme patronne du Tiers-Ordre franciscain et de nombreuses œuvres de charité, d'hôpitaux et d'associations caritatives à travers le monde. Sa fête est célébrée le 17 novembre."
          ]
        }
      ],
      timeline: [
        { year: "1207", title: "Naissance en Hongrie" },
        { year: "1211", title: "Arrivée à la cour de Thuringe" },
        { year: "1221", title: "Mariage avec Louis IV de Thuringe" },
        { year: "1227", title: "Mort de Louis ; départ de la Wartburg" },
        { year: "1228", title: "Fondation de l'hôpital de Marbourg" },
        { year: "1231", title: "Mort le 17 novembre, à 24 ans" },
        { year: "1235", title: "Canonisation par Grégoire IX" }
      ],
      quote: { text: "Chaque fois que vous l'avez fait à l'un de ces plus petits de mes frères, c'est à moi que vous l'avez fait.", cite: "Évangile selon saint Matthieu 25, 40" }
    },

    visitation: {
      id: "visitation",
      tab: "Élisabeth, mère de Jean-Baptiste",
      name: "Sainte Élisabeth, mère de Jean-Baptiste",
      subtitle: "Celle qui accueillit Marie et reconnut le Seigneur",
      art: "visitation",
      image: {
        src: "assets/img/visitation-1000.jpg",
        alt: "La Visitation : sainte Élisabeth, en robe verte et voile blanc, embrasse la Vierge Marie",
        credit: "Mariotto Albertinelli, La Visitation, 1503 — Galerie des Offices, Florence (domaine public)"
      },
      meta: [
        { label: "Époque", value: "Ier siècle avant J.-C., Judée" },
        { label: "Époux", value: "Saint Zacharie, prêtre" },
        { label: "Fils", value: "Saint Jean-Baptiste" },
        { label: "Fête", value: "5 novembre (avec saint Zacharie)" }
      ],
      intro: "Parente de la Vierge Marie, Élisabeth est celle à qui l'ange se réfère pour dire : « Rien n'est impossible à Dieu » (Lc 1, 37). Sa foi et son accueil font d'elle un modèle d'espérance.",
      chapters: [
        {
          label: "Une femme juste",
          title: "Fidèle dans l'attente",
          text: [
            "L'Évangile selon saint Luc présente Élisabeth, descendante d'Aaron, et son époux Zacharie, prêtre, comme « justes devant Dieu » (Lc 1, 6). Ils n'avaient pas d'enfant, car Élisabeth était stérile, et tous deux étaient avancés en âge.",
            "Leur fidélité dans l'épreuve prépare l'accomplissement de la promesse."
          ]
        },
        {
          label: "La promesse",
          title: "Rien n'est impossible à Dieu",
          text: [
            "L'ange Gabriel annonce à Zacharie, au Temple, la naissance d'un fils qui sera nommé Jean. Élisabeth conçoit et rend grâce au Seigneur qui a regardé son humiliation.",
            "Six mois plus tard, l'ange dit à Marie : « Or voici que, dans sa vieillesse, Élisabeth, ta parente, a conçu, elle aussi, un fils […] car rien n'est impossible à Dieu » (Lc 1, 36-37)."
          ]
        },
        {
          label: "La Visitation",
          title: "« Tu es bénie entre toutes les femmes »",
          text: [
            "Marie se rend en hâte auprès d'Élisabeth. À sa salutation, l'enfant tressaille dans le sein d'Élisabeth qui, remplie de l'Esprit Saint, s'écrie : « Tu es bénie entre toutes les femmes, et le fruit de tes entrailles est béni » (Lc 1, 42).",
            "Ces paroles sont reprises chaque jour par l'Église dans la prière du « Je vous salue Marie »."
          ]
        },
        {
          label: "Naissance de Jean",
          title: "« Il s'appellera Jean »",
          text: [
            "À la naissance de l'enfant, Élisabeth affirme : « Non, il s'appellera Jean » (Lc 1, 60). Zacharie le confirme et retrouve la parole pour bénir Dieu.",
            "Jean deviendra le Précurseur, celui qui prépare le chemin du Seigneur."
          ]
        },
        {
          label: "Héritage",
          title: "Une figure d'accueil et d'espérance",
          text: [
            "Élisabeth et Zacharie sont fêtés le 5 novembre au Martyrologe romain ; la Visitation est célébrée le 31 mai.",
            "Élisabeth enseigne à reconnaître la présence de Dieu dans l'autre, à accueillir avec joie et à espérer contre toute espérance."
          ]
        }
      ],
      timeline: [
        { year: "Lc 1, 5-7", title: "Zacharie et Élisabeth, justes devant Dieu" },
        { year: "Lc 1, 13", title: "Annonce de la naissance de Jean" },
        { year: "Lc 1, 37", title: "« Rien n'est impossible à Dieu »" },
        { year: "Lc 1, 39-45", title: "La Visitation" },
        { year: "Lc 1, 57-63", title: "Naissance et nom de Jean" }
      ],
      quote: { text: "Tu es bénie entre toutes les femmes, et le fruit de tes entrailles est béni.", cite: "Évangile selon saint Luc 1, 42" }
    }
  },

  values: [
    { icon: "heart", title: "La charité", text: "Aimer en actes et en vérité, à commencer par les plus pauvres." },
    { icon: "user", title: "L'humilité", text: "Se savoir aimé de Dieu et choisir la dernière place." },
    { icon: "hands", title: "La compassion", text: "Se laisser toucher par la souffrance de l'autre." },
    { icon: "bread", title: "Le service", text: "Donner de son temps, de ses mains, de ses biens." },
    { icon: "cross", title: "La foi", text: "Croire que rien n'est impossible à Dieu." },
    { icon: "users", title: "L'amour du prochain", text: "Accueillir chacun comme le Christ lui-même." }
  ],

  /* La vie d'autres saints : proches de sainte Élisabeth dans l'Évangile, et saints d'Afrique.
     Faits tirés de l'Évangile (Lc 1, Mt 3, Mc 6, Jn 1) et des notices usuelles (dates de fête du calendrier romain).
     Images : Wikimedia Commons, domaine public ou libre d'usage (voir credit). */
  autresSaints: [
    {
      id: "zacharie",
      name: "Saint Zacharie",
      role: "Époux d'Élisabeth, père de Jean-Baptiste",
      feast: "5 novembre",
      image: { src: "assets/img/saints/zacharie.jpg", pos: "22% 15%", credit: "Fresque géorgienne, monastère de la Croix, Jérusalem (domaine public)" },
      summary: "Prêtre au Temple de Jérusalem, il reçoit de l'ange Gabriel l'annonce de la naissance de Jean.",
      life: [
        "Zacharie est prêtre de la classe d'Abia (Lc 1, 5). Alors qu'il offre l'encens dans le sanctuaire, l'ange Gabriel lui annonce qu'Élisabeth, son épouse âgée et stérile, lui donnera un fils nommé Jean.",
        "Parce qu'il n'a pas cru à cette parole, il devient muet jusqu'à la naissance de l'enfant. Lorsqu'il écrit « Son nom est Jean », sa bouche s'ouvre et il bénit Dieu par le cantique du Benedictus (Lc 1, 68-79), que l'Église chante chaque matin."
      ],
      source: { label: "Évangile selon saint Luc, chapitre 1 (AELF)", url: "https://www.aelf.org/bible/Lc/1" }
    },
    {
      id: "jean-baptiste",
      name: "Saint Jean-Baptiste",
      role: "Fils d'Élisabeth, le Précurseur",
      feast: "24 juin (Nativité) et 29 août (Martyre)",
      image: { src: "assets/img/saints/jean-baptiste.jpg", pos: "50% 20%", credit: "Léonard de Vinci, Saint Jean-Baptiste, vers 1513-1516, musée du Louvre (domaine public)" },
      summary: "Il prépare le chemin du Seigneur, baptise Jésus dans le Jourdain et le désigne comme l'Agneau de Dieu.",
      life: [
        "Fils de Zacharie et d'Élisabeth, Jean prêche au désert la conversion et baptise dans le Jourdain. Jésus lui-même vient recevoir de lui le baptême (Mt 3, 13-17).",
        "Voyant Jésus venir, il dit : « Voici l'Agneau de Dieu, qui enlève le péché du monde » (Jn 1, 29). Pour avoir dénoncé l'union illégitime du roi Hérode Antipas, il est emprisonné puis décapité (Mc 6, 17-29)."
      ],
      source: { label: "Évangile selon saint Marc, chapitre 6 (AELF)", url: "https://www.aelf.org/bible/Mc/6" }
    },
    {
      id: "marie",
      name: "La Vierge Marie",
      role: "Parente d'Élisabeth, Mère de Jésus",
      feast: "31 mai (Visitation)",
      image: { src: "assets/img/visitation-640.jpg", pos: "50% 30%", credit: "Mariotto Albertinelli, La Visitation, 1503, Galerie des Offices (domaine public)" },
      summary: "Après l'Annonciation, elle part en hâte rendre visite à Élisabeth et chante le Magnificat.",
      life: [
        "L'ange Gabriel annonce à Marie qu'elle sera la mère du Fils de Dieu, et lui donne pour signe la grossesse d'Élisabeth, « car rien n'est impossible à Dieu » (Lc 1, 37).",
        "Marie se rend alors chez Élisabeth et reste auprès d'elle environ trois mois. Saluée comme « bénie entre toutes les femmes », elle répond par le Magnificat : « Mon âme exalte le Seigneur » (Lc 1, 46-55)."
      ],
      source: { label: "Évangile selon saint Luc, chapitre 1 (AELF)", url: "https://www.aelf.org/bible/Lc/1" }
    },
    {
      id: "augustin",
      name: "Saint Augustin d'Hippone",
      role: "Évêque africain et docteur de l'Église",
      feast: "28 août",
      image: { src: "assets/img/saints/augustin.jpg", pos: "50% 20%", credit: "Sandro Botticelli, Saint Augustin dans son cabinet de travail, 1480 (domaine public)" },
      summary: "Né en Afrique du Nord, longtemps loin de la foi, il devient l'un des plus grands maîtres spirituels de l'Église.",
      life: [
        "Né en 354 à Thagaste, dans l'actuelle Algérie, Augustin cherche longtemps la vérité loin de l'Église, tandis que sa mère, sainte Monique, prie sans relâche pour lui. Converti à Milan, il est baptisé par saint Ambroise en 387.",
        "Devenu évêque d'Hippone, il écrit notamment les Confessions et La Cité de Dieu. Il meurt en 430. On lui doit cette prière : « Tu nous as faits pour toi, Seigneur, et notre cœur est sans repos tant qu'il ne repose en toi. »"
      ],
      source: { label: "Notice « Augustin d'Hippone » (Wikipédia)", url: "https://fr.wikipedia.org/wiki/Augustin_d%27Hippone" }
    },
    {
      id: "charles-lwanga",
      name: "Saint Charles Lwanga et ses compagnons",
      role: "Martyrs de l'Ouganda",
      feast: "3 juin",
      image: { src: "assets/img/saints/charles-lwanga.jpg", pos: "50% 30%", credit: "Albert Wider, Charles Lwanga et ses compagnons, 1962 (libre d'usage, Wikimedia Commons)" },
      summary: "Jeunes serviteurs de la cour du roi du Buganda, ils ont préféré mourir plutôt que de renier le Christ.",
      life: [
        "Charles Lwanga, chef des pages du roi Mwanga II, protège les jeunes chrétiens de la cour et les instruit dans la foi. Sommés de renoncer au Christ, ils refusent.",
        "Charles Lwanga est brûlé vif à Namugongo le 3 juin 1886 avec plusieurs de ses compagnons. Le pape Paul VI canonise ces vingt-deux martyrs catholiques le 18 octobre 1964."
      ],
      source: { label: "Notice « Charles Lwanga » (Wikipédia)", url: "https://fr.wikipedia.org/wiki/Charles_Lwanga" }
    },
    {
      id: "bakhita",
      name: "Sainte Joséphine Bakhita",
      role: "Ancienne esclave devenue religieuse",
      feast: "8 février",
      image: { src: "assets/img/saints/bakhita.jpg", pos: "50% 20%", credit: "Portrait photographique, auteur inconnu (domaine public)" },
      summary: "Enlevée enfant au Soudan et vendue comme esclave, elle découvre en Italie le Dieu qui la libère.",
      life: [
        "Née vers 1869 au Darfour, au Soudan, Bakhita est enlevée enfant et vendue plusieurs fois comme esclave. Emmenée en Italie, elle découvre la foi chez les Sœurs canossiennes de Venise et reçoit le baptême en 1890 sous le nom de Joséphine.",
        "Devenue religieuse canossienne, elle vit à Schio dans la douceur et le service jusqu'à sa mort en 1947. Saint Jean-Paul II la canonise le 1er octobre 2000 ; Benoît XVI la présente comme un témoin de l'espérance dans l'encyclique Spe salvi."
      ],
      source: { label: "Notice « Joséphine Bakhita » (Wikipédia)", url: "https://fr.wikipedia.org/wiki/Jos%C3%A9phine_Bakhita" }
    }
  ],

  today: [
    { icon: "bread", title: "Partager", text: "Soutenir les familles éprouvées, les malades et les personnes âgées du quartier." },
    { icon: "users", title: "Accueillir", text: "Faire de chaque nouvel arrivant un frère ou une sœur de la communauté." },
    { icon: "book", title: "Transmettre", text: "Accompagner les enfants et les jeunes sur le chemin de la foi." },
    { icon: "sparkle", title: "Espérer", text: "Témoigner, dans les épreuves, que rien n'est impossible à Dieu." }
  ]
};

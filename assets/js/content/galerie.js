/* ==========================================================================
   Galerie photographique.
   Aucune photographie de la paroisse n'est reprise sans autorisation :
   chaque entrée est un emplacement illustré à remplacer par une photo
   fournie par la paroisse (champ `src`, ex. "assets/img/galerie/xxx.jpg").
   ========================================================================== */
window.SE = window.SE || {};
window.SE.content = window.SE.content || {};

window.SE.content.galerie = {
  categories: ["Célébrations", "Jeunesse", "Pèlerinages", "Retraites", "Fêtes paroissiales", "Mouvements"],
  items: [
    { id: "g1", category: "Célébrations", title: "Messe dominicale", motif: "celebration", tone: "dusk", src: null },
    { id: "g2", category: "Jeunesse", title: "Rassemblement des jeunes", motif: "jeunesse", tone: "gold", src: null },
    { id: "g3", category: "Fêtes paroissiales", title: "Fête patronale", motif: "fete", tone: "green", src: null },
    { id: "g4", category: "Mouvements", title: "Chorale en répétition", motif: "chorale", tone: "night", src: null },
    { id: "g5", category: "Pèlerinages", title: "Marche de pèlerinage", motif: "pelerinage", tone: "beige", src: null },
    { id: "g6", category: "Retraites", title: "Journée de récollection", motif: "retraite", tone: "green", src: null },
    { id: "g7", category: "Célébrations", title: "Veillée de prière", motif: "priere", tone: "night", src: null },
    { id: "g8", category: "Mouvements", title: "Les Colombes en mission", motif: "mouvement", tone: "dusk", src: null },
    { id: "g9", category: "Jeunesse", title: "Catéchèse des enfants", motif: "livre", tone: "beige", src: null },
    { id: "g10", category: "Célébrations", title: "L'église Sainte-Élisabeth", motif: "eglise", tone: "gold", src: null },
    { id: "g11", category: "Fêtes paroissiales", title: "Kermesse paroissiale", motif: "fete", tone: "dusk", src: null },
    { id: "g12", category: "Retraites", title: "Retraite de Carême", motif: "priere", tone: "green", src: null }
  ]
};

/* ==========================================================================
   Boutique paroissiale — SIMULATION.
   Articles et prix FICTIFS, à remplacer par ceux de la paroisse.
   Aucun paiement n'est effectué : la commande est seulement simulée.
   Prix en francs CFA.
   ========================================================================== */
window.SE = window.SE || {};
window.SE.content = window.SE.content || {};

window.SE.content.boutique = {
  categories: ["Objets de piété", "Livres", "Intentions de messe", "Dons"],

  products: [
    { id: "chapelet-bois", category: "Objets de piété", name: "Chapelet en bois", description: "Chapelet simple, grains en bois.", price: 1500 },
    { id: "chapelet-dizainier", category: "Objets de piété", name: "Dizainier", description: "Petit chapelet d'une dizaine, à porter sur soi.", price: 500 },
    { id: "image-visitation", category: "Objets de piété", name: "Image de la Visitation", description: "Image de sainte Élisabeth accueillant la Vierge Marie, avec prière au dos.", price: 300 },
    { id: "cierge", category: "Objets de piété", name: "Cierge de dévotion", description: "Cierge à déposer devant la statue de la Vierge.", price: 500 },
    { id: "bible", category: "Livres", name: "Bible (édition catholique)", description: "Ancien et Nouveau Testament, format de poche.", price: 6000 },
    { id: "missel", category: "Livres", name: "Missel des dimanches", description: "Lectures et prières de toutes les messes du dimanche de l'année.", price: 4500 },
    { id: "livret-chants", category: "Livres", name: "Livret de chants paroissial", description: "Chants les plus utilisés aux messes de la paroisse.", price: 1000 },
    { id: "intention-messe", category: "Intentions de messe", name: "Intention de messe", description: "Faire célébrer une messe à une intention (défunt, action de grâce, malade…).", price: 3000, intention: true },
    { id: "don-construction", category: "Dons", name: "Don pour la construction de l'église", description: "Soutenir les travaux de construction engagés par la paroisse.", price: null, freeAmount: true, suggestions: [1000, 5000, 10000, 25000] },
    { id: "don-charite", category: "Dons", name: "Don pour les plus démunis", description: "Aider les familles en difficulté, dans l'esprit de sainte Élisabeth.", price: null, freeAmount: true, suggestions: [1000, 2000, 5000, 10000] }
  ],

  /* Modes de paiement envisagés pour la version réelle (aucun n'est actif ici) */
  paymentModes: ["Mobile Money (Orange, MTN, Moov, Wave)", "Paiement au secrétariat"]
};

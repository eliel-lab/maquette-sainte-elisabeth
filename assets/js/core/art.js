/* ==========================================================================
   Éléments graphiques du site.
   - mark  : logo de démonstration (ne remplace pas une identité officielle) ;
   - scene / slot : emplacements neutres « Photo à venir », en attendant les
     photographies autorisées par la paroisse (aucune image tierce utilisée).
   Les paramètres motif et tone sont conservés dans les contenus pour pouvoir,
   plus tard, associer une vraie photo à chaque emplacement.
   ========================================================================== */
window.SE = window.SE || {};

(function (SE) {
  "use strict";

  SE.art = {};

  /* Logo : arche, croix et Visitation stylisée, aux couleurs du site */
  SE.art.mark = function () {
    return '<svg class="brand__mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<path d="M8 46V20a16 16 0 0 1 32 0v26z" fill="#1F4A35"/>' +
      '<path d="M12 46V21a12 12 0 0 1 24 0v25" fill="none" stroke="#E5C98E" stroke-width="1"/>' +
      '<path d="M24 12v20M18 18h12" stroke="#E5C98E" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M17 38c2.5-3 4.5-3.5 7-3.5s4.5.5 7 3.5" fill="none" stroke="#B8862B" stroke-width="1.6" stroke-linecap="round"/>' +
      "</svg>";
  };

  /* Emplacement photo neutre (le motif et le ton ne sont plus dessinés) */
  SE.art.scene = function (motif, tone, label) {
    return '<div class="ph" role="img" aria-label="' + SE.esc(label || "Photographie") + ' (photo à venir)">' + SE.icon("camera") + "</div>";
  };

  SE.art.slot = function (motif, tone, label, extraClass) {
    return '<div class="photo-slot ' + (extraClass || "") + '">' + SE.art.scene(motif, tone, label) +
      '<span class="photo-slot__label">Photo à venir</span></div>';
  };
})(window.SE);

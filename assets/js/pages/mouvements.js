/* Page « Vie paroissiale et mouvements » */
(function (SE) {
  "use strict";

  SE.store.get("mouvements").then(function (list) {
    var grid = SE.render("#movements", list.map(SE.ui.movementCard).join(""));
    var cats = list.map(function (m) { return m.category; }).filter(function (c, i, a) { return a.indexOf(c) === i; });

    SE.ui.filters(SE.$("#mov-filters"), cats, function (filter) {
      SE.$$(".movement-card", grid).forEach(function (card, i) {
        card.hidden = filter !== "*" && list[i].category !== filter;
      });
    });

    SE.observeReveal();

    /* Arrivée depuis un lien direct (ex. mouvements.html#colombes) */
    if (window.location.hash) {
      var target = document.getElementById(window.location.hash.slice(1));
      if (target) setTimeout(function () { if (target.tagName === "DETAILS") target.open = true; target.scrollIntoView(); }, 50);
    }
  });
})(window.SE);

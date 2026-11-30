/* Page « Galerie » */
(function (SE) {
  "use strict";

  SE.store.get("galerie").then(function (g) {
    var grid = SE.render("#gallery", SE.ui.galleryItems(g.items));
    SE.ui.lightbox(grid, g.items);
    SE.ui.filters(SE.$("#gal-filters"), g.categories, function (filter) {
      SE.$$(".gallery-item", grid).forEach(function (item) {
        item.hidden = filter !== "*" && item.getAttribute("data-category") !== filter;
      });
    });
    SE.observeReveal();
  });
})(window.SE);

/* ==========================================================================
   Galerie : vignettes, filtres par catégorie, affichage agrandi (lightbox)
   avec navigation clavier (← → Échap) et balayage tactile.
   ========================================================================== */
(function (SE) {
  "use strict";

  SE.ui = SE.ui || {};

  function media(item) {
    return item.src
      ? '<img src="' + SE.esc(item.src) + '" alt="' + SE.esc(item.title) + '" loading="lazy">'
      : SE.art.scene(item.motif, item.tone, item.title);
  }

  SE.ui.galleryItems = function (items) {
    return items.map(function (it, i) {
      return '<button type="button" class="gallery-item reveal" data-index="' + i + '" data-category="' + SE.esc(it.category) + '" aria-label="Agrandir : ' + SE.esc(it.title) + '">' +
        media(it) +
        '<span class="gallery-item__cap"><small>' + SE.esc(it.category) + "</small>" + SE.esc(it.title) + "</span></button>";
    }).join("");
  };

  SE.ui.lightbox = function (grid, items) {
    var dialog = document.createElement("dialog");
    dialog.className = "dialog lightbox";
    dialog.setAttribute("aria-label", "Photographie agrandie");
    dialog.innerHTML =
      '<figure class="lightbox__figure"><div class="lightbox__media"></div>' +
      '<figcaption class="lightbox__caption"><span><strong></strong><br><span class="lightbox__cat"></span></span><span class="lightbox__count"></span></figcaption></figure>' +
      '<div class="lightbox__controls">' +
      '<button type="button" class="icon-btn lightbox__close" aria-label="Fermer">' + SE.icon("close") + "</button>" +
      '<button type="button" class="icon-btn lightbox__prev" aria-label="Photo précédente">' + SE.icon("chevronLeft") + "</button>" +
      '<button type="button" class="icon-btn lightbox__next" aria-label="Photo suivante">' + SE.icon("chevronRight") + "</button></div>";
    dialog.style.position = "fixed";
    document.body.appendChild(dialog);

    var visible = [];
    var pos = 0;

    function show() {
      var it = items[visible[pos]];
      dialog.querySelector(".lightbox__media").innerHTML = media(it);
      dialog.querySelector("strong").textContent = it.title;
      dialog.querySelector(".lightbox__cat").innerHTML = SE.esc(it.category) + (it.src ? "" : " · photo à fournir par la paroisse");
      dialog.querySelector(".lightbox__count").textContent = (pos + 1) + " / " + visible.length;
    }
    function go(step) { pos = (pos + step + visible.length) % visible.length; show(); }

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest(".gallery-item");
      if (!btn) return;
      visible = SE.$$(".gallery-item:not([hidden])", grid).map(function (b) { return +b.getAttribute("data-index"); });
      pos = visible.indexOf(+btn.getAttribute("data-index"));
      show();
      if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", "");
    });

    dialog.querySelector(".lightbox__close").addEventListener("click", function () { dialog.close(); });
    dialog.querySelector(".lightbox__prev").addEventListener("click", function () { go(-1); });
    dialog.querySelector(".lightbox__next").addEventListener("click", function () { go(1); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    });

    var startX = null;
    dialog.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    dialog.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      startX = null;
    });
  };

  /* Filtres par catégorie (boutons à bascule) */
  SE.ui.filters = function (container, categories, onChange) {
    container.innerHTML = ['Toutes'].concat(categories).map(function (c, i) {
      return '<button type="button" class="chip" aria-pressed="' + (i === 0) + '" data-filter="' + (i === 0 ? "*" : SE.esc(c)) + '">' + SE.esc(c) + "</button>";
    }).join("");
    container.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      SE.$$(".chip", container).forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
      onChange(chip.getAttribute("data-filter"));
    });
  };
})(window.SE);

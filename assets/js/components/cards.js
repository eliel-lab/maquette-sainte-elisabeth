/* ==========================================================================
   Composants d'affichage de contenus : cartes d'actualités, événements,
   mouvements, fenêtre de lecture d'article.
   ========================================================================== */
(function (SE) {
  "use strict";

  SE.ui = SE.ui || {};

  function kindTag(item) {
    if (item.kind === "demo") return '<span class="demo-tag">' + SE.icon("info") + "Contenu fictif</span>";
    if (item.kind === "real") return '<span class="source-tag">' + SE.icon("check") + "Sourcé</span>";
    if (item.kind === "proto") return '<span class="demo-tag">' + SE.icon("edit") + "Publié depuis l'administration (démonstration)</span>";
    return "";
  }
  SE.ui.kindTag = kindTag;

  /* Carte d'actualité */
  SE.ui.newsCard = function (a) {
    return '<article class="news-card">' +
      '<div class="news-card__body">' +
      '<div class="news-card__meta"><time datetime="' + SE.esc(a.date) + '">' + SE.formatDate(a.date) + "</time>" +
      '<span class="badge">' + SE.esc(a.category) + "</span></div>" +
      '<h3 class="news-card__title"><a href="actualites.html?article=' + encodeURIComponent(a.id) + '" data-article="' + SE.esc(a.id) + '">' + SE.esc(a.title) + "</a></h3>" +
      '<p class="news-card__excerpt">' + SE.esc(a.excerpt) + "</p>" +
      '<div class="news-card__foot">' + kindTag(a) + "</div>" +
      "</div></article>";
  };

  /* Élément d'agenda */
  SE.ui.eventItem = function (e) {
    var d = SE.parseDate(e.date);
    return '<div class="event-item">' +
      '<div class="event-date"><span class="event-date__day">' + d.getDate() + '</span><span class="event-date__month">' + SE.monthShort(e.date) + "</span></div>" +
      "<div><h3>" + SE.esc(e.title) + "</h3>" +
      "<p>Horaire : " + (e.time ? SE.esc(e.time) : SE.tbc("à confirmer")) + "</p>" +
      kindTag(e) + "</div></div>";
  };

  var STATUS = {
    verified: ["status--verified", "Présence vérifiée"],
    social: ["status--social", "Cité sur Facebook"],
    tbc: ["status--tbc", "À confirmer"]
  };

  /* Mouvement : ligne dépliable (nom, domaine, fiabilité ; détails au clic) */
  SE.ui.movementCard = function (m) {
    var st = STATUS[m.status] || STATUS.tbc;
    return '<details class="movement-card" id="' + SE.esc(m.id) + '">' +
      "<summary><h3>" + SE.esc(m.name) + "</h3>" +
      '<span class="movement-card__meta"><span>' + SE.esc(m.category) + '</span><span class="status ' + st[0] + '">' + st[1] + "</span></span></summary>" +
      '<div class="movement-card__body">' +
      "<p>" + SE.esc(m.presentation) + "</p>" +
      "<dl>" +
      "<div><dt>Mission</dt><dd>" + SE.esc(m.mission) + "</dd></div>" +
      "<div><dt>Activités</dt><dd>" + SE.esc(m.activities) + "</dd></div>" +
      "<div><dt>Contact</dt><dd>" + SE.val(m.contact) + "</dd></div>" +
      (m.statusNote ? "<div><dt>État des informations</dt><dd>" + SE.esc(m.statusNote) +
        (m.source ? ' — <a href="' + SE.esc(m.source.url) + '" target="_blank" rel="noopener">' + SE.esc(m.source.label) + "</a>" : "") + "</dd></div>" : "") +
      "</dl>" +
      '<p><a class="link-arrow" href="annonces.html?groupe=' + encodeURIComponent(m.id) + '">Annonces de ce groupe</a></p>' +
      "</div></details>";
  };

  /* Fenêtre de lecture d'un article */
  var dialog;
  function ensureDialog() {
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.className = "dialog article-dialog";
    dialog.setAttribute("aria-labelledby", "article-title");
    document.body.appendChild(dialog);
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", function () {
      if (SE.param("article")) history.replaceState(null, "", window.location.pathname);
    });
    return dialog;
  }

  SE.ui.openArticle = function (a) {
    var d = ensureDialog();
    d.innerHTML = '<div class="article-dialog__inner">' +
      '<button class="icon-btn article-dialog__close" type="button" aria-label="Fermer l\'article">' + SE.icon("close") + "</button>" +
      SE.art.slot(a.motif, a.tone, a.title, "article-dialog__media") +
      '<div class="article-dialog__body">' +
      '<div class="news-card__meta"><span class="badge">' + SE.esc(a.category) + '</span><time datetime="' + SE.esc(a.date) + '">' + SE.formatDate(a.date) + "</time>" + kindTag(a) + "</div>" +
      '<h2 id="article-title" class="mt-6">' + SE.esc(a.title) + "</h2>" +
      '<p class="lead">' + SE.esc(a.excerpt) + "</p>" +
      a.body.map(function (p) { return "<p>" + SE.esc(p) + "</p>"; }).join("") +
      (a.source ? '<p class="editorial-note">Source : <a href="' + SE.esc(a.source.url) + '" target="_blank" rel="noopener">' + SE.esc(a.source.label) + "</a></p>" : "") +
      "</div></div>";
    d.querySelector(".article-dialog__close").addEventListener("click", function () { d.close(); });
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  };

  /* Délégation : tout lien [data-article] ouvre la fenêtre de lecture */
  SE.ui.bindArticles = function (articles, root) {
    (root || document).addEventListener("click", function (e) {
      var link = e.target.closest("[data-article]");
      if (!link) return;
      var a = articles.filter(function (x) { return x.id === link.getAttribute("data-article"); })[0];
      if (!a) return;
      e.preventDefault();
      history.replaceState(null, "", "?article=" + encodeURIComponent(a.id));
      SE.ui.openArticle(a);
    });
  };
})(window.SE);

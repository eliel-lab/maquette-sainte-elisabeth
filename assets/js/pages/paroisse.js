/* Page « Notre paroisse » */
(function (SE) {
  "use strict";

  SE.store.get("paroisse").then(function (p) {
    SE.render("#facts", p.identity.map(function (f) {
      return '<div class="fact"><dt>' + SE.esc(f.label) + "</dt><dd>" + SE.val(f.value) +
        (f.note ? "<small>" + SE.esc(f.note) + "</small>" : "") + "</dd></div>";
    }).join(""));

    SE.render("#identity-photo", SE.art.slot("eglise", "dusk", "Façade de l'église", "") +
      '<p class="editorial-note" style="margin-top:.6rem">Emplacement prévu pour une photographie de l\'église.</p>');

    SE.render("#mission-cards", [p.mission, p.vision].map(function (m, i) {
      return '<div class="card reveal"><div class="icon-badge">' + SE.icon(i ? "compass" : "cross") + "</div><h3>" + SE.esc(m.title) + '</h3><p class="lead">' + SE.esc(m.text) + "</p></div>";
    }).join(""));

    SE.render("#pillars", p.pillars.map(function (x) {
      return '<div class="card card--hover reveal"><div class="icon-badge">' + SE.icon(x.icon) + "</div><h3>" + SE.esc(x.title) + "</h3><p>" + SE.esc(x.text) + "</p></div>";
    }).join(""));

    SE.render("#history-sections", p.history.sections.map(function (s) {
      return '<div class="reveal"><h3>' + SE.esc(s.title) + "</h3><p>" + (s.text ? SE.esc(s.text) : SE.tbc()) + "</p></div>";
    }).join(""));

    SE.render("#archive-slots",
      SE.art.slot("eglise", "beige", "Photographie historique") +
      '<div class="notice notice--info">' + SE.icon("folder") + "<div><p><strong>Archives à collecter</strong></p><p>Photographies anciennes, bulletins paroissiaux, actes de fondation, témoignages des premiers fidèles : ces documents donneront vie à cette page.</p></div></div>");

    SE.render("#timeline", p.timeline.map(function (t) {
      return '<li class="timeline__item reveal' + (t.placeholder ? " timeline__item--placeholder" : "") + '"><span class="timeline__dot"></span>' +
        '<div class="timeline__year">' + (t.placeholder ? '<span class="tbc">' + SE.esc(t.year) + "</span>" : SE.esc(t.year)) + "</div>" +
        '<h3 class="timeline__title">' + SE.esc(t.title) + "</h3>" +
        '<p class="timeline__text">' + SE.esc(t.text) + "</p>" +
        (t.source ? '<div class="timeline__source">Source : ' + SE.esc(t.source) + "</div>" : "") + "</li>";
    }).join(""));

    SE.render("#team", p.team.map(function (m) {
      return '<div class="card person-card reveal"><div class="person-card__avatar">' + SE.icon("user") + '</div><div class="person-card__role">' + SE.esc(m.role) + "</div><h3>" + SE.val(m.name) + "</h3>" + (m.note ? "<p>" + SE.esc(m.note) + "</p>" : "") + "</div>";
    }).join(""));

    SE.render("#former-priests", p.formerPriests ? SE.esc(p.formerPriests) : SE.tbc() +
      " La liste des curés successifs, avec leurs années de ministère, sera présentée ici.");

    SE.render("#community-photo", SE.art.slot("jeunesse", "gold", "La communauté paroissiale"));
    SE.observeReveal();
  });
})(window.SE);

/* Page « Notre paroisse » */
(function (SE) {
  "use strict";

  SE.store.get("paroisse").then(function (p) {
    SE.render("#facts", p.identity.map(function (f) {
      return '<div class="fact"><dt>' + SE.esc(f.label) + "</dt><dd>" + (f.href && f.value ? '<a href="' + SE.esc(f.href) + '">' + SE.esc(f.value) + "</a>" : SE.val(f.value)) +
        (f.note ? "<small>" + SE.esc(f.note) + "</small>" : "") + "</dd></div>";
    }).join(""));

    SE.render("#identity-photo", SE.art.slot("eglise", "dusk", "Façade de l'église", "") +
      '<p class="editorial-note mt-2">Emplacement prévu pour une photographie de l\'église.</p>');

    /* Mission et vision : deux textes côte à côte, sans cartes */
    SE.render("#mission-cards", [p.mission, p.vision].map(function (m) {
      return "<div><h3>" + SE.esc(m.title) + '</h3><p class="lead">' + SE.esc(m.text) + "</p></div>";
    }).join(""));

    SE.render("#pillars", '<ul class="plain-list plain-list--cols">' + p.pillars.map(function (x) {
      return '<li class="pillar">' + SE.icon(x.icon) + "<div><strong>" + SE.esc(x.title) + "</strong><span>" + SE.esc(x.text) + "</span></div></li>";
    }).join("") + "</ul>");

    SE.render("#history-sections", p.history.sections.map(function (s) {
      return "<div><h3>" + SE.esc(s.title) + "</h3><p>" + (s.text ? SE.esc(s.text) : SE.tbc()) + "</p></div>";
    }).join(""));

    SE.render("#archive-slots",
      '<div class="notice notice--info">' + SE.icon("folder") + "<div><p><strong>Archives à collecter</strong></p><p>Photographies anciennes, bulletins paroissiaux, actes de fondation, témoignages des premiers fidèles : ces documents donneront vie à cette page.</p></div></div>");

    SE.render("#timeline", p.timeline.map(function (t) {
      return '<li class="timeline__item' + (t.placeholder ? " timeline__item--placeholder" : "") + '"><span class="timeline__dot"></span>' +
        '<div class="timeline__year">' + (t.placeholder ? '<span class="tbc">' + SE.esc(t.year) + "</span>" : SE.esc(t.year)) + "</div>" +
        '<h3 class="timeline__title">' + SE.esc(t.title) + "</h3>" +
        '<p class="timeline__text">' + SE.esc(t.text) + "</p>" +
        (t.source ? '<div class="timeline__source">Source : ' + SE.esc(t.source) + "</div>" : "") + "</li>";
    }).join(""));

    /* Équipe : une liste claire fonction / nom */
    SE.render("#team", '<ul class="team-list">' + p.team.map(function (m) {
      return '<li><span class="role">' + SE.esc(m.role) + '</span><span class="name">' + SE.val(m.name) +
        (m.note ? '<span class="note">' + SE.esc(m.note) + "</span>" : "") + "</span></li>";
    }).join("") + "</ul>");

    SE.render("#former-priests", p.formerPriests ? SE.esc(p.formerPriests) : SE.tbc() +
      " La liste des curés successifs, avec leurs années de ministère, sera présentée ici.");

    SE.render("#community-photo", SE.art.slot("jeunesse", "gold", "La communauté paroissiale"));
  });
})(window.SE);

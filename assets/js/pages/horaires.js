/* Page « Horaires & sacrements » */
(function (SE) {
  "use strict";

  SE.store.get("horaires").then(function (h) {
    SE.render("#schedule", h.groups.map(function (g) {
      return '<div class="card schedule-card reveal" id="' + SE.esc(g.id) + '"><div class="schedule-card__head">' + SE.icon(g.icon) + "<h3>" + SE.esc(g.title) + "</h3></div>" +
        '<table class="schedule-table"><caption class="visually-hidden">' + SE.esc(g.title) + "</caption><tbody>" +
        g.rows.map(function (r) { return '<tr><th scope="row">' + SE.esc(r.label) + "</th><td>" + SE.val(r.time) + "</td></tr>"; }).join("") +
        "</tbody></table>" + (g.source ? '<p class="schedule-card__source">' + SE.icon("check") + SE.esc(g.source) + "</p>" : "") + "</div>";
    }).join(""));

    SE.render("#sacraments", h.sacraments.map(function (s) {
      return '<article class="sacrament reveal" id="' + SE.esc(s.id) + '"><div class="sacrament__icon">' + SE.icon(s.icon) + "</div><div>" +
        "<h3>" + SE.esc(s.title) + "</h3><p>" + SE.esc(s.text) + "</p>" +
        "<ul>" + s.practical.map(function (x) { return "<li>" + SE.esc(x) + " : " + SE.tbc("à confirmer") + "</li>"; }).join("") + "</ul>" +
        "</div></article>";
    }).join(""));

    SE.render("#practical", h.practical.map(function (p) {
      return '<div class="fact"><dt>' + SE.esc(p.label) + "</dt><dd>" + SE.val(p.value) + "</dd></div>";
    }).join(""));

    SE.observeReveal();
  });
})(window.SE);

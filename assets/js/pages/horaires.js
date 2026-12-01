/* Page « Horaires & sacrements » */
(function (SE) {
  "use strict";

  SE.store.get("horaires").then(function (h) {
    SE.render("#schedule", h.groups.map(function (g, i) {
      var known = g.rows.filter(function (r) { return r.time; });
      var body;
      if (known.length) {
        /* Horaires publiés : grand tableau lisible */
        body = '<table class="schedule-table"><caption class="visually-hidden">' + SE.esc(g.title) + "</caption><tbody>" +
          g.rows.map(function (r) { return '<tr><th scope="row">' + SE.esc(r.label) + "</th><td>" + SE.val(r.time) + "</td></tr>"; }).join("") +
          "</tbody></table>";
      } else {
        /* Rien de publié : une seule mention, au lieu d'une ligne « à confirmer » par créneau */
        body = '<p class="schedule-card__pending">' + SE.tbc() +
          "<small>Prévu : " + SE.esc(g.rows.map(function (r) { return r.label.toLowerCase(); }).join(", ")) + ".</small></p>";
      }
      return '<div class="schedule-card' + (i === 0 ? " schedule-card--main" : "") + '" id="' + SE.esc(g.id) + '"><div class="schedule-card__head">' + SE.icon(g.icon) + "<h3>" + SE.esc(g.title) + "</h3></div>" +
        body + (g.source ? '<p class="schedule-card__source">' + SE.icon("check") + SE.esc(g.source) + "</p>" : "") + "</div>";
    }).join(""));

    SE.render("#sacraments", h.sacraments.map(function (s) {
      return '<article class="sacrament" id="' + SE.esc(s.id) + '"><div class="sacrament__icon">' + SE.icon(s.icon) + "</div><div>" +
        "<h3>" + SE.esc(s.title) + "</h3><p>" + SE.esc(s.text) + "</p>" +
        '<p class="sacrament__todo">À préciser par la paroisse : ' + SE.esc(s.practical.join(", ").toLowerCase()) + ".</p>" +
        "</div></article>";
    }).join(""));

    SE.render("#practical", h.practical.map(function (p) {
      return '<div class="fact"><dt>' + SE.esc(p.label) + "</dt><dd>" + SE.val(p.value) + "</dd></div>";
    }).join(""));
  });
})(window.SE);

/* Page d'accueil */
(function (SE) {
  "use strict";

  var site = SE.content.site;

  SE.render("#hero-slogan", "« " + SE.esc(site.slogan.main) + " " + SE.esc(site.slogan.second) + " »" +
    (site.slogan.confirmed ? "" : ' <span class="tbc">Slogan à confirmer</span>'));
  SE.render("#welcome-photos",
    SE.art.slot("eglise", "gold", "L'église Sainte-Élisabeth") +
    SE.art.slot("chorale", "green", "Une célébration"));

  /* Horaires rapides : affichent « à confirmer » tant que la paroisse n'a rien transmis */
  SE.store.get("horaires").then(function (h) {
    function first(groupId) {
      var g = h.groups.filter(function (x) { return x.id === groupId; })[0];
      if (g.summary) return SE.esc(g.summary);
      var known = g.rows.filter(function (r) { return r.time; });
      return known.length ? SE.esc(known.map(function (r) { return r.time; }).join(" · ")) : SE.tbc("Horaires à confirmer");
    }
    SE.render("#quick-times",
      cell("sun", "Messes du dimanche", first("dominicales")) +
      cell("calendar", "Messes en semaine", first("semaine")) +
      cell("dove", "Confessions", first("confessions")) +
      '<div class="quick-times__action" style="flex-direction:column;align-items:stretch;gap:.5rem"><a class="btn btn--primary" href="horaires.html">Tous les horaires</a>' +
      '<a class="btn btn--ghost btn--sm" href="' + SE.esc(site.social[0].url) + '" target="_blank" rel="noopener">' + SE.icon("youtube") + "Messe en direct</a></div>");
  });
  function cell(icon, label, value) {
    return '<div class="quick-times__cell">' + SE.icon(icon) + '<div><div class="quick-times__label">' + label + '</div><div class="quick-times__value">' + value + "</div></div></div>";
  }

  SE.store.get("paroisse").then(function (p) {
    SE.render("#pillars", p.pillars.map(function (x) {
      return '<div class="pillar">' + SE.icon(x.icon) + "<div><strong>" + SE.esc(x.title) + "</strong><span>" + SE.esc(x.text) + "</span></div></div>";
    }).join(""));
  });

  /* Actualités : les plus récentes, sources réelles en priorité */
  SE.store.get("actualites").then(function (a) {
    var list = a.articles.slice().sort(function (x, y) {
      if (x.kind !== y.kind) return x.kind === "real" ? -1 : 1;
      return y.date.localeCompare(x.date);
    }).slice(0, 3);
    SE.render("#home-news", list.map(SE.ui.newsCard).join(""));
    SE.ui.bindArticles(a.articles);

    var todayISO = SE.toISO(new Date());
    var upcoming = a.events.filter(function (e) { return e.date >= todayISO; }).slice(0, 4);
    SE.render("#home-events", (upcoming.length ? upcoming : a.events.slice(-4)).map(SE.ui.eventItem).join(""));
    SE.observeReveal();
  });

  SE.store.get("mouvements").then(function (m) {
    SE.render("#home-movements", m.map(function (x) {
      return '<a class="movement-chip" href="mouvements.html#' + SE.esc(x.id) + '">' + SE.icon("sparkle") + SE.esc(x.short) + "</a>";
    }).join(""));
  });

  SE.store.get("galerie").then(function (g) {
    var items = g.items.slice(0, 5);
    var grid = SE.render("#home-gallery", SE.ui.galleryItems(items));
    SE.ui.lightbox(grid, items);
    SE.observeReveal();
  });

  var c = site.contact;
  SE.render("#home-contact",
    li("pin", "Adresse", SE.esc(c.addressHint) + (c.poBox ? "<br>" + SE.esc(c.poBox) : "") + "<br>Adresse précise : " + SE.val(c.address)) +
    li("phone", "Téléphone", c.phone ? "<a href=\"tel:+225" + SE.esc(c.phone.replace(/\s/g, "")) + "\">" + SE.esc(c.phone) + "</a>" : SE.tbc()) +
    li("mail", "E-mail", c.email ? "<a href=\"mailto:" + SE.esc(c.email) + "\">" + SE.esc(c.email) + "</a><br><small>" + SE.esc(c.emailNote || "") + "</small>" : SE.tbc()) +
    li("clock", "Secrétariat", SE.val(c.secretariatHours)));
  function li(icon, label, value) {
    return '<li><span class="icon-badge">' + SE.icon(icon) + "</span><div><strong>" + label + "</strong>" + value + "</div></li>";
  }
  SE.ui.map(SE.$("#home-map"), c.mapQuery);
})(window.SE);

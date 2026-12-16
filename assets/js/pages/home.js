/* Page d'accueil */
(function (SE) {
  "use strict";

  var site = SE.content.site;

  SE.render("#hero-slogan", "« " + SE.esc(site.slogan.main) + " " + SE.esc(site.slogan.second) + " »" +
    (site.slogan.confirmed ? "" : ' <span class="tbc">Slogan à confirmer</span>'));

  /* Temps liturgique du jour, bien visible dès l'ouverture (calculé par core/liturgie.js) */
  if (SE.season) {
    SE.render("#hero-season",
      '<a href="aujourdhui.html"><span class="hero__season-icon" aria-hidden="true">' + SE.icon("book") + "</span>" +
      '<span>Nous sommes dans le <strong>' + SE.esc(SE.season.label) + "</strong>" +
      '<small>Couleur liturgique : ' + SE.esc(SE.season.color) + ' · Parole du jour</small></span><span class="hero__season-arrow" aria-hidden="true">' + SE.icon("arrowRight") + "</span></a>");
  }

  /* Thème de l'année pastorale du diocèse */
  var theme = site.yearTheme;
  SE.render("#year-theme", '<span class="icon-badge" aria-hidden="true">' + SE.icon("book") + "</span>" +
    '<h2 id="year-theme-title">Thème de l\'année pastorale<small>Diocèse de Yopougon</small></h2>' +
    (theme && theme.text ? "<blockquote>« " + SE.esc(theme.text) + " »<cite>" + SE.esc(theme.ref) + "</cite></blockquote>" : "<p>" + SE.tbc() + "</p>"));

  /* Messes du week-end : une carte par jour, une case par messe */
  SE.store.get("horaires").then(function (h) {
    var g = h.groups.filter(function (x) { return x.id === "dominicales"; })[0];
    var days = [];
    g.rows.forEach(function (r) {
      var day = r.label.split(" ")[0];
      var last = days[days.length - 1];
      if (!last || last.day !== day) days.push(last = { day: day, rows: [] });
      /* « Dimanche — 1re messe » -> « 1re messe » ; « Samedi (messe anticipée) » -> « Messe anticipée » */
      var name = r.label.slice(day.length).replace(/^[\s—(]+|\)$/g, "");
      last.rows.push("<li><span>" + SE.esc(name.charAt(0).toUpperCase() + name.slice(1)) + "</span><strong>" +
        (r.time ? SE.esc(r.time) : SE.tbc("à confirmer")) + "</strong></li>");
    });
    SE.render("#quick-times",
      '<div class="weekend__head"><h2 id="weekend-title">Messes du week-end</h2>' +
      '<div class="btn-row"><a class="btn btn--primary" href="horaires.html">Tous les horaires</a>' +
      '<a class="btn btn--ghost" href="' + SE.esc(site.social[0].url) + '" target="_blank" rel="noopener">Suivre la messe en direct</a></div></div>' +
      '<div class="mass-days">' + days.map(function (d) {
        return '<div class="mass-day"><h3>' + SE.esc(d.day) + "</h3><ul>" + d.rows.join("") + "</ul></div>";
      }).join("") + "</div>" +
      (g.source ? '<div class="notice">' + SE.icon("info") + "<p>" + SE.esc(g.source) + "</p></div>" : ""));
  });

  SE.store.get("paroisse").then(function (p) {
    SE.render("#pillars", p.pillars.map(function (x) {
      return '<li class="pillar">' + '<span class="icon-badge">' + SE.icon(x.icon) + "</span><strong>" + SE.esc(x.title) + '</strong><span class="pillar__text">' + SE.esc(x.text) + "</span></li>";
    }).join(""));
  });

  /* Actualités : la plus récente des nouvelles réelles à la une, puis trois titres */
  SE.store.get("actualites").then(function (a) {
    var list = a.articles.slice().sort(function (x, y) {
      if ((x.kind === "demo") !== (y.kind === "demo")) return x.kind === "demo" ? 1 : -1;
      return y.date.localeCompare(x.date);
    });
    var lead = list[0];
    var rest = list.slice(1, 4);
    SE.render("#home-news",
      '<article class="panel lead-story"><div class="lead-story__meta"><span class="badge">' + SE.esc(lead.category) + '</span><time datetime="' + SE.esc(lead.date) + '">' + SE.formatDate(lead.date) + "</time>" + SE.ui.kindTag(lead) + "</div>" +
      '<h3><a href="actualites.html?article=' + encodeURIComponent(lead.id) + '" data-article="' + SE.esc(lead.id) + '">' + SE.esc(lead.title) + "</a></h3>" +
      "<p>" + SE.esc(lead.excerpt) + "</p></article>" +
      '<div class="news-list">' + rest.map(SE.ui.newsCard).join("") + "</div>");
    SE.ui.bindArticles(a.articles);

    var todayISO = SE.toISO(new Date());
    var upcoming = a.events.filter(function (e) { return e.date >= todayISO; }).slice(0, 4);
    SE.render("#home-events", (upcoming.length ? upcoming : a.events.slice(-4)).map(SE.ui.eventItem).join(""));
  });

  SE.store.get("mouvements").then(function (m) {
    SE.render("#home-movements", m.map(function (x) {
      return '<li><a class="lift" href="mouvements.html#' + SE.esc(x.id) + '">' + SE.ui.emblem(x.emblem, true) +
        "<span><small>" + SE.esc(x.category) + "</small><strong>" + SE.esc(x.short) + "</strong></span></a></li>";
    }).join(""));
  });

  var c = site.contact;
  function li(icon, label, value) {
    return '<li><span class="icon-badge">' + SE.icon(icon) + "</span><div><strong>" + label + "</strong>" + value + "</div></li>";
  }
  SE.render("#home-contact",
    li("pin", "Adresse", SE.esc(c.addressHint) + (c.poBox ? "<br>" + SE.esc(c.poBox) : "") + "<br>Adresse précise : " + SE.val(c.address)) +
    li("phone", "Téléphone", c.phone ? '<a href="tel:+225' + SE.esc(c.phone.replace(/\s/g, "")) + '">' + SE.esc(c.phone) + "</a>" : SE.tbc()) +
    li("mail", "E-mail", c.email ? '<a href="mailto:' + SE.esc(c.email) + '">' + SE.esc(c.email) + "</a>" : SE.tbc()) +
    li("clock", "Secrétariat", SE.val(c.secretariatHours)));
  SE.ui.map(SE.$("#home-map"), c.mapQuery);

  /* Parole du jour et dernières annonces */
  var v = SE.parole.today();
  SE.render("#home-parole", '<blockquote class="parole__text"><p>« ' + SE.esc(v.text) + ' »</p><cite>' + SE.esc(v.ref) + "</cite></blockquote>");
  SE.store.get("annonces").then(function (an) {
    var items = an.items.slice(0, 4);
    SE.render("#home-annonces", items.map(function (a) {
      return '<li><a class="lift" href="annonces.html?groupe=' + encodeURIComponent(a.group) + "#" + SE.esc(a.id) + '"><span class="home-annonces__group">' + SE.esc(SE.groupLabel(a.group)) + "</span>" +
        "<strong>" + SE.esc(a.title) + '</strong><span class="home-annonces__more">Consulter</span></a></li>';
    }).join(""));
  });
})(window.SE);

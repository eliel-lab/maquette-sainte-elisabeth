/* Page « Actualités et annonces » */
(function (SE) {
  "use strict";

  SE.store.get("actualites").then(function (a) {
    var articles = a.articles.slice().sort(function (x, y) { return y.date.localeCompare(x.date); });
    var featured = articles.filter(function (x) { return x.kind === "real"; })[0] || articles[0];
    var rest = articles.filter(function (x) { return x !== featured; });
    /* Les vraies nouvelles d'abord ; les exemples fictifs dans une partie séparée */
    var real = rest.filter(function (x) { return x.kind === "real"; });
    var demo = rest.filter(function (x) { return x.kind !== "real"; });
    var ordered = real.concat(demo);

    SE.render("#featured",
      '<article class="featured-news"><div class="featured-news__body">' +
      '<div class="news-card__meta"><span class="badge">À la une, ' + SE.esc(featured.category.toLowerCase()) + '</span><time datetime="' + featured.date + '">' + SE.formatDate(featured.date) + "</time>" + SE.ui.kindTag(featured) + "</div>" +
      "<h2>" + SE.esc(featured.title) + '</h2><p class="lead">' + SE.esc(featured.excerpt) + "</p>" +
      '<div><a class="btn btn--primary" href="?article=' + encodeURIComponent(featured.id) + '" data-article="' + SE.esc(featured.id) + '">Lire l\'article</a></div></div></article>');

    var list = SE.render("#news",
      real.map(SE.ui.newsCard).join("") +
      (demo.length ? '<h2 class="news-section-title" id="exemples">Exemples de publications (contenus fictifs)</h2>' + demo.map(SE.ui.newsCard).join("") : ""));
    var empty = SE.$("#news-empty");
    var demoTitle = SE.$("#exemples");

    SE.ui.filters(SE.$("#news-filters"), a.categories, function (filter) {
      var shown = 0, demoShown = 0;
      SE.$$(".news-card", list).forEach(function (card, i) {
        var hide = filter !== "*" && ordered[i].category !== filter;
        card.hidden = hide;
        if (!hide) { shown++; if (ordered[i].kind !== "real") demoShown++; }
      });
      if (demoTitle) demoTitle.hidden = demoShown === 0;
      empty.hidden = shown > 0;
    });

    SE.ui.bindArticles(a.articles);

    /* Ouverture directe d'un article : actualites.html?article=identifiant */
    var requested = SE.param("article");
    if (requested) {
      var found = a.articles.filter(function (x) { return x.id === requested; })[0];
      if (found) SE.ui.openArticle(found);
    }

    SE.ui.calendar(SE.$("#calendar"), a.events);
    var todayISO = SE.toISO(new Date());
    var upcoming = a.events.filter(function (e) { return e.date >= todayISO; });
    SE.render("#events", (upcoming.length ? upcoming : a.events).map(SE.ui.eventItem).join(""));
  });
})(window.SE);

/* Page « Actualités et annonces » */
(function (SE) {
  "use strict";

  SE.store.get("actualites").then(function (a) {
    var articles = a.articles.slice().sort(function (x, y) { return y.date.localeCompare(x.date); });
    var featured = articles.filter(function (x) { return x.kind === "real"; })[0] || articles[0];
    var rest = articles.filter(function (x) { return x !== featured; });

    SE.render("#featured",
      '<article class="featured-news reveal">' + SE.art.slot(featured.motif, featured.tone, featured.title) +
      '<div class="featured-news__body"><div class="news-card__meta"><span class="badge">À la une · ' + SE.esc(featured.category) + '</span><time datetime="' + featured.date + '">' + SE.formatDate(featured.date) + "</time></div>" +
      "<h2>" + SE.esc(featured.title) + '</h2><p class="lead">' + SE.esc(featured.excerpt) + "</p>" +
      '<div class="btn-row">' + SE.ui.kindTag(featured) + "</div>" +
      '<div><a class="btn btn--primary" href="?article=' + encodeURIComponent(featured.id) + '" data-article="' + SE.esc(featured.id) + '">Lire l\'article</a></div></div></article>');

    var grid = SE.render("#news", rest.map(SE.ui.newsCard).join(""));
    var empty = SE.$("#news-empty");

    SE.ui.filters(SE.$("#news-filters"), a.categories, function (filter) {
      var shown = 0;
      SE.$$(".news-card", grid).forEach(function (card, i) {
        var hide = filter !== "*" && rest[i].category !== filter;
        card.hidden = hide;
        if (!hide) shown++;
      });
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

    SE.observeReveal();
  });
})(window.SE);

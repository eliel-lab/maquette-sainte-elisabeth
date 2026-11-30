/* Page « Sainte Élisabeth » : présentation éditoriale de la patronne */
(function (SE) {
  "use strict";

  SE.store.get("patronne").then(function (data) {
    var ids = data.confirmed ? [data.confirmed] : [data.defaultProfile].concat(Object.keys(data.profiles).filter(function (k) { return k !== data.defaultProfile; }));
    var tabs = SE.$("#saint-tabs");
    var panel = SE.$("#saint-content");

    if (data.confirmed) {
      tabs.hidden = true;
    } else {
      tabs.innerHTML = ids.map(function (id) {
        return '<button type="button" class="tab" role="tab" id="tab-' + id + '" aria-controls="saint-content" data-profile="' + id + '">' + SE.esc(data.profiles[id].tab) + "</button>";
      }).join("");
      tabs.addEventListener("click", function (e) {
        var t = e.target.closest("[data-profile]");
        if (t) show(t.getAttribute("data-profile"), true);
      });
      tabs.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        var cur = ids.indexOf(SE.$('[aria-selected="true"]', tabs).getAttribute("data-profile"));
        var next = ids[(cur + (e.key === "ArrowRight" ? 1 : -1) + ids.length) % ids.length];
        show(next, true);
        SE.$("#tab-" + next).focus();
      });
    }

    function show(id, fromUser) {
      var p = data.profiles[id];
      SE.$$(".tab", tabs).forEach(function (t) {
        var on = t.getAttribute("data-profile") === id;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      panel.setAttribute("aria-labelledby", "tab-" + id);
      panel.innerHTML = render(p, data);
      if (fromUser) history.replaceState(null, "", "#" + id);
      SE.observeReveal(panel);
    }

    var initial = window.location.hash.slice(1);
    show(ids.indexOf(initial) > -1 ? initial : (data.confirmed || data.defaultProfile), false);
  });

  function render(p, data) {
    return (
      /* Présentation */
      '<section class="section"><div class="container saint-hero">' +
      '<div class="reveal"><span class="eyebrow">' + SE.esc(p.subtitle) + "</span>" +
      '<h2 style="font-size:var(--fs-2xl)">' + SE.esc(p.name) + "</h2>" +
      '<p class="lead">' + SE.esc(p.intro) + "</p>" +
      '<dl class="saint-meta">' + p.meta.map(function (m) {
        return "<div><dt>" + SE.esc(m.label) + "</dt><dd>" + SE.esc(m.value) + "</dd></div>";
      }).join("") + "</dl></div>" +
      (p.image
        ? '<figure class="saint-portrait reveal"><img src="' + SE.esc(p.image.src) + '" alt="' + SE.esc(p.image.alt) + '" loading="lazy"><figcaption>' + SE.esc(p.image.credit) + "</figcaption></figure>"
        : '<div class="saint-portrait reveal">' + SE.art.saint(p.art) + "</div>") +
      "</div></section>" +

      /* Récit en chapitres */
      '<section class="section section--ivory2"><div class="container">' +
      '<div class="section-head"><span class="eyebrow">Sa vie</span><h2>Le récit d\'une vie</h2></div>' +
      p.chapters.map(function (c, i) {
        return '<article class="chapter reveal"><div><div class="chapter__num">' + String(i + 1).padStart(2, "0") + '</div><div class="chapter__label">' + SE.esc(c.label) + "</div></div>" +
          "<div><h2>" + SE.esc(c.title) + "</h2>" + c.text.map(function (t) { return "<p>" + SE.esc(t) + "</p>"; }).join("") + "</div></article>";
      }).join("") +
      "</div></section>" +

      /* Citation */
      '<section class="section section--tight"><div class="container">' +
      '<div class="ornament">' + SE.icon("cross") + "</div>" +
      '<blockquote class="pullquote reveal">« ' + SE.esc(p.quote.text) + " »<cite>" + SE.esc(p.quote.cite) + "</cite></blockquote>" +
      "</div></section>" +

      /* Chronologie */
      '<section class="section section--green"><div class="container">' +
      '<div class="section-head section-head--center"><span class="eyebrow">Chronologie</span><h2>Les grandes étapes de sa vie</h2></div>' +
      '<ol class="timeline timeline--alt">' + p.timeline.map(function (t) {
        return '<li class="timeline__item reveal"><span class="timeline__dot"></span><div class="timeline__year">' + SE.esc(t.year) + '</div><h3 class="timeline__title">' + SE.esc(t.title) + "</h3></li>";
      }).join("") + "</ol></div></section>" +

      /* Valeurs */
      '<section class="section section--green" style="padding-top:0"><div class="container">' +
      '<div class="section-head section-head--center"><span class="eyebrow">Ses valeurs</span><h2>Ce qu\'elle incarne</h2></div>' +
      '<div class="values">' + data.values.map(function (v) {
        return '<div class="value reveal">' + SE.icon(v.icon) + "<h3>" + SE.esc(v.title) + "</h3><p>" + SE.esc(v.text) + "</p></div>";
      }).join("") + "</div></div></section>" +

      /* Aujourd'hui */
      '<section class="section"><div class="container">' +
      '<div class="section-head section-head--center"><span class="eyebrow">Pour nous</span><h2>L\'exemple de sainte Élisabeth aujourd\'hui</h2>' +
      "<p>À Yopougon comme ailleurs, son exemple nous invite à une foi qui se traduit en actes.</p></div>" +
      '<div class="grid grid--4">' + data.today.map(function (t) {
        return '<div class="today-card reveal"><h3>' + SE.icon(t.icon) + SE.esc(t.title) + "</h3><p>" + SE.esc(t.text) + "</p></div>";
      }).join("") + "</div>" +
      '<div class="center mt-6"><a class="btn btn--primary" href="mouvements.html">S\'engager dans un mouvement</a></div>' +
      "</div></section>"
    );
  }
})(window.SE);

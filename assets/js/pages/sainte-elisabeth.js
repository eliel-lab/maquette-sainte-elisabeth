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
    }

    var initial = window.location.hash.slice(1);
    show(ids.indexOf(initial) > -1 ? initial : (data.confirmed || data.defaultProfile), false);
  });

  function render(p, data) {
    return (
      /* Présentation */
      '<section class="section"><div class="container saint-hero">' +
      '<div><span class="rubric">' + SE.esc(p.subtitle) + "</span>" +
      '<h2 class="title-lg">' + SE.esc(p.name) + "</h2>" +
      '<p class="lead">' + SE.esc(p.intro) + "</p>" +
      '<dl class="saint-meta">' + p.meta.map(function (m) {
        return "<div><dt>" + SE.esc(m.label) + "</dt><dd>" + SE.esc(m.value) + "</dd></div>";
      }).join("") + "</dl></div>" +
      /* Le tableau est déjà en arrière-plan de l'en-tête : on ne le répète pas ici, on cite sa source */
      (p.image
        ? '<p class="editorial-note self-end">Illustration de l\'en-tête : ' + SE.esc(p.image.credit) + ".</p>"
        : "") +
      "</div></section>" +

      /* Récit en chapitres */
      '<section class="section section--ivory2"><div class="container">' +
      '<div class="section-head"><h2>Le récit d\'une vie</h2></div>' +
      p.chapters.map(function (c, i) {
        return '<article class="chapter"><div><div class="chapter__num">' + String(i + 1).padStart(2, "0") + '</div><div class="chapter__label">' + SE.esc(c.label) + "</div></div>" +
          "<div><h2>" + SE.esc(c.title) + "</h2>" + c.text.map(function (t) { return "<p>" + SE.esc(t) + "</p>"; }).join("") + "</div></article>";
      }).join("") +
      "</div></section>" +

      /* Citation */
      '<section class="section section--tight"><div class="container">' +
      '<div class="ornament">' + SE.icon("cross") + "</div>" +
      '<blockquote class="pullquote">« ' + SE.esc(p.quote.text) + " »<cite>" + SE.esc(p.quote.cite) + "</cite></blockquote>" +
      "</div></section>" +

      /* Chronologie */
      '<section class="section section--green"><div class="container">' +
      '<div class="section-head section-head--center"><h2>Les grandes étapes de sa vie</h2></div>' +
      '<ol class="timeline timeline--alt">' + p.timeline.map(function (t) {
        return '<li class="timeline__item"><span class="timeline__dot"></span><div class="timeline__year">' + SE.esc(t.year) + '</div><h3 class="timeline__title">' + SE.esc(t.title) + "</h3></li>";
      }).join("") + "</ol></div></section>" +

      /* Valeurs */
      '<section class="section section--green pt-0"><div class="container">' +
      '<div class="section-head section-head--center"><h2>Ce qu\'elle incarne</h2></div>' +
      '<div class="values">' + data.values.map(function (v) {
        return '<div class="value">' + SE.icon(v.icon) + "<h3>" + SE.esc(v.title) + "</h3><p>" + SE.esc(v.text) + "</p></div>";
      }).join("") + "</div></div></section>" +

      /* Aujourd'hui */
      '<section class="section"><div class="container">' +
      '<div class="section-head section-head--center"><h2>L\'exemple de sainte Élisabeth aujourd\'hui</h2>' +
      "<p>À Yopougon comme ailleurs, son exemple nous invite à une foi qui se traduit en actes.</p></div>" +
      '<div class="grid grid--4">' + data.today.map(function (t) {
        return '<div class="today-card"><h3>' + SE.icon(t.icon) + SE.esc(t.title) + "</h3><p>" + SE.esc(t.text) + "</p></div>";
      }).join("") + "</div>" +
      "</div></section>" +

      /* La vie d'autres saints */
      (data.autresSaints && data.autresSaints.length
        ? '<section class="section section--ivory2" id="autres-saints" aria-labelledby="autres-saints-title"><div class="container">' +
          '<div class="section-head section-head--center"><h2 id="autres-saints-title">La vie d\'autres saints</h2>' +
          "<p>Les proches de sainte Élisabeth dans l'Évangile, et des saints d'Afrique qui nous montrent le chemin. Touchez une carte pour lire sa vie.</p></div>" +
          '<ul class="saints">' + data.autresSaints.map(function (s) {
            return '<li><button type="button" class="saint-card" data-saint="' + SE.esc(s.id) + '" aria-haspopup="dialog">' +
              '<img src="' + SE.esc(s.image.src) + '" alt="" loading="lazy" style="object-position:' + SE.esc(s.image.pos || "50% 20%") + '">' +
              '<span class="saint-card__body"><span class="saint-card__role">' + SE.esc(s.role) + "</span>" +
              '<span class="saint-card__name">' + SE.esc(s.name) + "</span>" +
              '<span class="saint-card__summary">' + SE.esc(s.summary) + "</span>" +
              '<span class="saint-card__more">Lire sa vie</span></span></button></li>';
          }).join("") + "</ul></div></section>" +
          '<dialog class="saint-dialog" id="saint-dialog" aria-labelledby="saint-dialog-title"></dialog>'
        : "")
    );
  }

  /* Fenêtre de lecture d'une vie de saint */
  document.addEventListener("click", function (e) {
    var dlg = SE.$("#saint-dialog");
    if (!dlg) return;
    var card = e.target.closest("[data-saint]");
    if (card) {
      var s = SE.content.patronne.autresSaints.filter(function (x) { return x.id === card.getAttribute("data-saint"); })[0];
      if (!s) return;
      dlg.innerHTML = '<div class="saint-dialog__inner">' +
        '<button type="button" class="saint-dialog__close" data-close aria-label="Fermer">' + SE.icon("close") + "</button>" +
        '<img src="' + SE.esc(s.image.src) + '" alt="' + SE.esc(s.name) + '" style="object-position:' + SE.esc(s.image.pos || "50% 20%") + '">' +
        '<div class="saint-dialog__text"><span class="rubric">' + SE.esc(s.role) + "</span>" +
        '<h2 id="saint-dialog-title">' + SE.esc(s.name) + "</h2>" +
        '<p class="saint-dialog__feast">Fête : ' + SE.esc(s.feast) + "</p>" +
        s.life.map(function (t) { return "<p>" + SE.esc(t) + "</p>"; }).join("") +
        '<p class="saint-dialog__src">Source : <a href="' + SE.esc(s.source.url) + '" target="_blank" rel="noopener">' + SE.esc(s.source.label) + "</a><br>" +
        "Image : " + SE.esc(s.image.credit) + "</p></div></div>";
      dlg.showModal();
      return;
    }
    if (e.target.closest("[data-close]") || e.target === dlg) dlg.close();
  });
})(window.SE);

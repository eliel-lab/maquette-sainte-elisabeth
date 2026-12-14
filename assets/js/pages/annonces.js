/* Page « Annonces » : la paroisse, puis les mouvements et groupes de prière, puis les CEB (grilles de cartes) */
(function (SE) {
  "use strict";

  var data = SE.proto.view("annonces", SE.content.annonces);
  /* La fiche « CEB » de la vie paroissiale est remplacée ici par la rubrique CEB dédiée */
  var mouvements = (SE.proto.view("mouvements", SE.content.mouvements) || []).filter(function (m) { return m.id !== "ceb"; });
  var cebs = SE.content.ceb || [];
  var speech = "speechSynthesis" in window;

  SE.render("#replay", '<a href="' + SE.esc(data.replay.url) + '" target="_blank" rel="noopener">' +
    SE.esc(data.replay.label) + "</a>");

  function itemsOf(group) {
    return data.items.filter(function (a) { return a.group === group; });
  }

  function list(items, empty) {
    if (!items.length) return '<p class="annonce annonce--empty">' + empty + "</p>";
    return '<ol class="annonces">' + items.map(function (a) {
      return '<li class="annonce" id="' + SE.esc(a.id) + '">' +
        '<p class="annonce__meta"><span>' + SE.formatDate(a.date) + "</span></p>" +
        '<h3 class="annonce__title">' + SE.esc(a.title) + "</h3>" +
        '<p class="annonce__text">' + SE.esc(a.text) + "</p>" +
        '<p class="annonce__foot">' + SE.ui.kindTag(a) +
        (a.source ? '<a href="' + SE.esc(a.source.url) + '" target="_blank" rel="noopener">' + SE.esc(a.source.label) + "</a>" : "") +
        (speech ? '<button type="button" class="btn btn--ghost btn--sm" data-listen="' + SE.esc(a.id) + '">Écouter</button>' : "") +
        "</p></li>";
    }).join("") + "</ol>";
  }

  function count(n) { return n + (n > 1 ? " annonces" : " annonce"); }

  /* 1. Annonces de la paroisse */
  SE.render("#annonces-paroisse", list(itemsOf("paroisse"), "Aucune annonce paroissiale pour le moment."));

  /* Fiche d'un groupe choisi : informations, contact des responsables, annonces */
  function card(title, rows, items, link) {
    return '<div class="group-card">' +
      '<div class="group-card__head"><h3>' + SE.esc(title) + "</h3>" +
      '<span class="group-card__count">' + count(items.length) + "</span></div>" +
      '<dl class="group-card__facts">' + rows.map(function (r) {
        return "<div><dt>" + SE.esc(r[0]) + "</dt><dd>" + r[1] + "</dd></div>";
      }).join("") + "</dl>" +
      (link || "") + "</div>" +
      list(items, "Aucune annonce pour ce groupe pour le moment.");
  }

  function paintMvt(id) {
    var m = mouvements.filter(function (x) { return x.id === id; })[0];
    if (!m) return;
    SE.render("#mvt-info", card(m.name, [
      ["Responsable", SE.val(m.responsable || null)],
      ["Contact", m.contact ? SE.esc(m.contact) : SE.tbc()]
    ], itemsOf(m.id), '<p class="group-card__link"><a class="link-arrow" href="mouvements.html#' + SE.esc(m.id) + '">Présentation du mouvement</a></p>'));
  }

  function paintCeb(id) {
    var c = cebs.filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    SE.render("#ceb-info", card(c.name, [
      ["Responsable", SE.val(c.responsable || null)],
      ["Quartier", SE.val(c.quartier)],
      ["Réunion", SE.val(c.meeting)],
      ["Contact", SE.val(c.contact)]
    ], itemsOf(c.id)));
  }

  /* Grilles de cartes : une carte par groupe, rangées par domaine.
     Le premier groupe qui a des annonces est présenté par défaut. */
  function tile(g, sub) {
    var n = itemsOf(g.id).length;
    return '<li><button type="button" class="group-tile" data-group="' + SE.esc(g.id) + '" aria-pressed="false">' +
      '<span class="group-tile__name">' + SE.esc(g.short || g.name) + "</span>" +
      (sub ? '<span class="group-tile__sub">' + SE.esc(sub) + "</span>" : "") +
      '<span class="group-tile__count' + (n ? " has-news" : "") + '">' + count(n) + "</span>" +
      "</button></li>";
  }
  function grid(sel, groups, byCategory) {
    var blocks;
    if (byCategory) {
      var cats = [];
      groups.forEach(function (g) { var c = g.category || "Autres"; if (cats.indexOf(c) < 0) cats.push(c); });
      blocks = cats.map(function (c) {
        return { title: c, items: groups.filter(function (g) { return (g.category || "Autres") === c; }) };
      });
    } else {
      blocks = [{ title: null, items: groups }];
    }
    SE.render(sel, blocks.map(function (bl) {
      return '<div class="tiles-group">' + (bl.title ? '<h3 class="tiles-group__title">' + SE.esc(bl.title) + "</h3>" : "") +
        '<ul class="group-tiles">' + bl.items.map(function (g) { return tile(g, byCategory ? null : g.quartier); }).join("") + "</ul></div>";
    }).join(""));
  }
  function firstWithNews(groups) {
    var g = groups.filter(function (x) { return itemsOf(x.id).length; })[0] || groups[0];
    return g ? g.id : null;
  }
  function has(groups, id) { return groups.some(function (g) { return g.id === id; }); }

  grid("#mvt-tiles", mouvements, true);
  grid("#ceb-tiles", cebs, false);

  function select(box, id, paint) {
    SE.$$(".group-tile", SE.$(box)).forEach(function (bt) {
      bt.setAttribute("aria-pressed", bt.getAttribute("data-group") === id ? "true" : "false");
    });
    paint(id);
  }

  /* Lien d'un groupe précis (?groupe=…) : on le présente et on descend jusqu'à sa rubrique */
  var asked = SE.param("groupe");
  var target = null;
  var mvtId = firstWithNews(mouvements);
  var cebId = firstWithNews(cebs);
  if (asked === "paroisse") target = "paroisse";
  else if (has(mouvements, asked)) { mvtId = asked; target = "mouvements"; }
  else if (has(cebs, asked)) { cebId = asked; target = "ceb"; }

  if (mvtId) select("#mvt-tiles", mvtId, paintMvt);
  if (cebId) select("#ceb-tiles", cebId, paintCeb);

  /* Un toucher sur une carte affiche sa fiche juste en dessous de la grille */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  [["#mvt-tiles", "#mvt-info", paintMvt], ["#ceb-tiles", "#ceb-info", paintCeb]].forEach(function (cfg) {
    SE.$(cfg[0]).addEventListener("click", function (e) {
      var bt = e.target.closest(".group-tile");
      if (!bt) return;
      select(cfg[0], bt.getAttribute("data-group"), cfg[2]);
      var info = SE.$(cfg[1]);
      info.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      info.focus({ preventScroll: true });
    });
  });

  if (target && !window.location.hash) {
    var el = document.getElementById(target);
    if (el) window.addEventListener("load", function () { el.scrollIntoView(); });
  } else if (window.location.hash) {
    var anchor = document.getElementById(window.location.hash.slice(1));
    if (anchor) window.addEventListener("load", function () { anchor.scrollIntoView(); });
  }

  /* Rediffusion : lecture à voix haute par le navigateur (synthèse vocale) */
  SE.$("#contenu").addEventListener("click", function (e) {
    var b = e.target.closest("[data-listen]");
    if (!b) return;
    var a = data.items.filter(function (x) { return x.id === b.getAttribute("data-listen"); })[0];
    if (!a) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(a.title + ". " + a.text);
    u.lang = "fr-FR";
    window.speechSynthesis.speak(u);
  });
})(window.SE);

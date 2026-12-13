/* Page « Annonces » : d'abord la paroisse, puis un mouvement choisi, puis une CEB choisie */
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

  /* Listes de choix : le premier groupe qui a des annonces est présenté par défaut */
  function fill(select, groups, label) {
    select.innerHTML = groups.map(function (g) {
      return '<option value="' + SE.esc(g.id) + '">' + SE.esc(label(g)) + "</option>";
    }).join("");
    var withNews = groups.filter(function (g) { return itemsOf(g.id).length; })[0];
    if (withNews) select.value = withNews.id;
  }
  var mvtSelect = SE.$("#mvt-select");
  var cebSelect = SE.$("#ceb-select");
  fill(mvtSelect, mouvements, function (m) { return m.short || m.name; });
  fill(cebSelect, cebs, function (c) { return c.name; });

  /* Lien d'un groupe précis (?groupe=…) : on le sélectionne et on descend jusqu'à sa rubrique */
  var asked = SE.param("groupe");
  var target = null;
  if (asked === "paroisse") target = "paroisse";
  else if (SE.$('option[value="' + asked + '"]', mvtSelect)) { mvtSelect.value = asked; target = "mouvements"; }
  else if (SE.$('option[value="' + asked + '"]', cebSelect)) { cebSelect.value = asked; target = "ceb"; }

  paintMvt(mvtSelect.value);
  paintCeb(cebSelect.value);

  mvtSelect.addEventListener("change", function () { paintMvt(mvtSelect.value); });
  cebSelect.addEventListener("change", function () { paintCeb(cebSelect.value); });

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

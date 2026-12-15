/* Page « Annonces » : les annonces de la paroisse, classées par thème, puis
   les groupes (mouvements, groupes de prière, CEB) qui ont publié des annonces.
   Le thème choisi s'applique aux deux. ?groupe=… ouvre la fiche d'un groupe. */
(function (SE) {
  "use strict";

  var data = SE.proto.view("annonces", SE.content.annonces);
  var mouvements = (SE.proto.view("mouvements", SE.content.mouvements) || []).filter(function (m) { return m.id !== "ceb"; });
  var cebs = SE.proto.view("ceb", SE.content.ceb) || [];
  var theme = "*";

  SE.render("#replay", '<a href="' + SE.esc(data.replay.url) + '" target="_blank" rel="noopener">' +
    SE.esc(data.replay.label) + "</a>");

  function inTheme(a) { return theme === "*" || SE.ui.themeOf(a) === theme; }
  function itemsOf(id) { return SE.ui.annoncesOf(data, id).filter(inTheme); }

  /* Thèmes : seulement ceux qui ont au moins une annonce */
  var themes = (data.themes || []).filter(function (t) {
    return data.items.some(function (a) { return SE.ui.themeOf(a) === t; });
  });
  SE.render("#theme-filters", ['<button type="button" class="chip" data-theme="*" aria-pressed="true">Tous les thèmes <span class="chip__count">' + data.items.length + "</span></button>"]
    .concat(themes.map(function (t) {
      var n = data.items.filter(function (a) { return SE.ui.themeOf(a) === t; }).length;
      return '<button type="button" class="chip" data-theme="' + SE.esc(t) + '" aria-pressed="false">' + SE.esc(t) + ' <span class="chip__count">' + n + "</span></button>";
    })).join(""));

  /* Carte d'un groupe qui a publié : emblème, nom, nombre d'annonces */
  function groupCard(id, name, emblem, kind) {
    var n = itemsOf(id).length;
    if (!n) return "";
    return '<li><button type="button" class="ann-group" data-open="' + SE.esc(id) + '">' +
      SE.ui.emblem(emblem, true) +
      '<span class="ann-group__text"><span class="ann-group__name">' + SE.esc(name) + "</span>" +
      '<span class="ann-group__kind">' + SE.esc(kind) + "</span></span>" +
      '<span class="ann-group__count">' + SE.ui.countLabel(n) + "</span></button></li>";
  }
  function fillPart(sel, html, empty) {
    SE.render(sel, html || '<li class="ann-groups__empty">' + empty + "</li>");
  }

  function paint() {
    SE.$("#ann-title").textContent = theme === "*" ? "Annonces de la paroisse" : "Annonces de la paroisse : " + theme;
    SE.render("#ann-list", SE.ui.annonceList(itemsOf("paroisse"),
      theme === "*" ? "Aucune annonce paroissiale pour le moment." : "Aucune annonce paroissiale sur ce thème pour le moment."));
    SE.$("#groupes-theme").textContent = theme === "*" ? "" : " sur le thème « " + theme + " »";

    fillPart("#ann-mvt", mouvements.filter(function (m) { return SE.ui.groupKind(m) === "mouvement"; }).map(function (m) {
      return groupCard(m.id, m.short || m.name, m.emblem, m.category);
    }).join(""), "Aucun mouvement n'a publié d'annonce" + (theme === "*" ? "." : " sur ce thème."));
    fillPart("#ann-priere", mouvements.filter(function (m) { return SE.ui.groupKind(m) === "priere"; }).map(function (m) {
      return groupCard(m.id, m.short || m.name, m.emblem, "Groupe de prière");
    }).join(""), "Aucun groupe de prière n'a publié d'annonce" + (theme === "*" ? "." : " sur ce thème."));
    fillPart("#ann-ceb", cebs.map(function (c) {
      return groupCard(c.id, c.name, "church", c.quartier || "CEB");
    }).join(""), "Aucune CEB n'a publié d'annonce" + (theme === "*" ? "." : " sur ce thème."));
  }

  SE.$("#theme-filters").addEventListener("click", function (e) {
    var c = e.target.closest(".chip");
    if (!c) return;
    theme = c.getAttribute("data-theme");
    SE.$$("#theme-filters .chip").forEach(function (x) { x.setAttribute("aria-pressed", String(x === c)); });
    paint();
  });

  /* Fiche d'un groupe : ses informations et toutes ses annonces */
  function open(id, opener) {
    var m = mouvements.filter(function (x) { return x.id === id; })[0];
    var c = cebs.filter(function (x) { return x.id === id; })[0];
    if (m) SE.ui.openGroup(SE.ui.mouvementFiche(m), data, opener);
    else if (c) SE.ui.openGroup(SE.ui.cebFiche(c), data, opener);
  }
  SE.$("#groupes").addEventListener("click", function (e) {
    var b = e.target.closest("[data-open]");
    if (b) open(b.getAttribute("data-open"), b);
  });

  paint();

  /* Liens directs : ?groupe=… ouvre la fiche du groupe ; #… descend jusqu'à l'élément */
  var group = SE.param("groupe");
  var hash = window.location.hash.slice(1);
  window.addEventListener("load", function () {
    if (hash && document.getElementById(hash)) document.getElementById(hash).scrollIntoView();
    else if (group && group !== "paroisse") {
      var el = document.getElementById("groupes");
      if (el) el.scrollIntoView();
    }
    if (group && group !== "paroisse") open(group, SE.$('[data-open="' + group + '"]'));
  });

  SE.ui.bindListen(SE.$("#contenu"), data);
})(window.SE);

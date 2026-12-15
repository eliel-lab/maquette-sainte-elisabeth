/* Page « Vie paroissiale » : mouvements (un tableau par famille), groupes de
   prière, et communautés ecclésiales de base (CEB). Recherche commune et
   fiche « Détails » (présentation, contact, annonces du groupe). */
(function (SE) {
  "use strict";

  /* Regroupement des domaines en familles (présentation seulement) */
  var FAMILIES = [
    { id: "jeunesse", title: "Jeunesse et enfance", sub: "Accompagner les enfants, les élèves et les jeunes dans leur foi", cats: ["Jeunesse", "Enfance"] },
    { id: "evangelisation", title: "Évangélisation", sub: "Annoncer l'Évangile et accompagner les personnes", cats: ["Évangélisation"] },
    { id: "liturgie", title: "Liturgie, chant et service de l'autel", sub: "Embellir les célébrations et servir pendant la messe", cats: ["Liturgie", "Chorales"] },
    { id: "communaute", title: "Vie communautaire", sub: "Fraternité, entraide et soutien", cats: ["Communauté"] }
  ];
  var ROMAN = ["I", "II", "III", "IV", "V", "VI"];

  var annonces = SE.proto.view("annonces", SE.content.annonces);
  var cebs = SE.content.ceb || [];

  function countCell(id) {
    var n = SE.ui.annoncesOf(annonces, id).length;
    return '<td data-label="Annonces" class="gtable__count' + (n ? " has-news" : "") + '">' + SE.ui.countLabel(n) + "</td>";
  }
  function action(id, label) {
    return '<td class="gtable__action"><button type="button" class="btn btn--ghost btn--sm" data-open="' + SE.esc(id) + '">Détails<span class="visually-hidden"> : ' + SE.esc(label) + "</span></button></td>";
  }

  function mvtRow(m) {
    return '<tr id="' + SE.esc(m.id) + '" data-search="' + SE.esc([m.name, m.short, m.category, m.mission, m.presentation].join(" ")) + '">' +
      '<td class="gtable__emblem">' + SE.ui.emblem(m.emblem) + "</td>" +
      '<td data-label="Groupe" class="gtable__main"><span class="sigle">' + SE.esc(m.short || m.name) + "</span>" +
      '<strong class="gtable__name">' + SE.esc(m.name) + "</strong>" + SE.ui.statusTag(m) + "</td>" +
      '<td data-label="Mission">' + SE.esc(m.mission) + "</td>" +
      '<td data-label="Rencontres">' + SE.tbc("à confirmer") + "</td>" +
      countCell(m.id) + action(m.id, m.short || m.name) + "</tr>";
  }

  function cebRow(c) {
    return '<tr id="' + SE.esc(c.id) + '" data-search="' + SE.esc([c.name, c.quartier, c.secteur, "CEB"].join(" ")) + '">' +
      '<td class="gtable__emblem">' + SE.ui.emblem("church") + "</td>" +
      '<td data-label="CEB" class="gtable__main"><strong class="gtable__name">' + SE.esc(c.name) + "</strong>" +
      (c.demo ? '<span class="status status--tbc">Exemple</span>' : "") + "</td>" +
      '<td data-label="Quartier">' + (c.quartier ? SE.esc(c.quartier) : SE.tbc("à confirmer")) + "</td>" +
      '<td data-label="Réunion">' + (c.meeting ? SE.esc(c.meeting) : SE.tbc("à confirmer")) + "</td>" +
      countCell(c.id) + action(c.id, c.name) + "</tr>";
  }

  function table(id, head, sub, countText, cols, rows) {
    return '<section class="gtable-block" data-block aria-labelledby="t-' + id + '">' +
      '<div class="gtable-block__head"><div><h3 id="t-' + id + '">' + head + "</h3>" +
      "<p>" + SE.esc(sub) + "</p></div>" +
      '<span class="gtable-block__count">' + countText + "</span></div>" +
      '<div class="gtable-wrap"><table class="gtable"><thead><tr>' +
      '<th scope="col"><span class="visually-hidden">Emblème</span></th>' +
      cols.map(function (c) { return '<th scope="col">' + c + "</th>"; }).join("") +
      '<th scope="col"><span class="visually-hidden">Fiche</span></th></tr></thead>' +
      "<tbody>" + rows + "</tbody></table></div></section>";
  }
  function plural(n, one, many) { return n + " " + (n > 1 ? many : one); }

  SE.store.get("mouvements").then(function (all) {
    var list = all.filter(function (m) { return m.id !== "ceb"; });
    var prayer = list.filter(function (m) { return SE.ui.groupKind(m) === "priere"; });
    var movements = list.filter(function (m) { return SE.ui.groupKind(m) === "mouvement"; });
    var MVT_COLS = ["Mouvement", "Mission", "Rencontres", "Annonces"];

    /* 1. Mouvements, par famille */
    var used = [];
    var blocks = FAMILIES.map(function (fam) {
      var items = movements.filter(function (m) { return fam.cats.indexOf(m.category) >= 0; });
      items.forEach(function (m) { used.push(m.id); });
      return { fam: fam, items: items };
    });
    var rest = movements.filter(function (m) { return used.indexOf(m.id) < 0; });
    if (rest.length) blocks.push({ fam: { id: "autres", title: "Autres groupes", sub: "Services et associations de la paroisse" }, items: rest });
    blocks = blocks.filter(function (b) { return b.items.length; });
    SE.render("#mvt-tables", blocks.map(function (b, i) {
      return table(b.fam.id, '<span class="gtable-block__num">' + ROMAN[i] + ".</span> " + SE.esc(b.fam.title), b.fam.sub,
        plural(b.items.length, "groupe", "groupes"), MVT_COLS, b.items.map(mvtRow).join(""));
    }).join(""));

    /* 2. Groupes de prière */
    SE.render("#priere-tables", table("priere", "Prière et dévotion", "Intercession, dévotion mariale et prière en communauté",
      plural(prayer.length, "groupe", "groupes"), ["Groupe de prière", "Mission", "Rencontres", "Annonces"], prayer.map(mvtRow).join("")));

    /* 3. CEB : un tableau par secteur connu, sinon « Secteur à confirmer » */
    var sectors = [];
    cebs.forEach(function (c) { var s = c.secteur || ""; if (sectors.indexOf(s) < 0) sectors.push(s); });
    SE.render("#ceb-tables", sectors.map(function (s, i) {
      var items = cebs.filter(function (c) { return (c.secteur || "") === s; });
      return table("secteur-" + i, s ? SE.esc(s) : "Secteur à confirmer",
        s ? "Communautés de ce secteur" : "Le découpage du quartier en secteurs sera indiqué par la paroisse",
        items.length + " CEB", ["CEB", "Quartier", "Réunion", "Annonces"], items.map(cebRow).join(""));
    }).join(""));

    var main = SE.$("#vie-groupes");
    SE.ui.bindSearch(SE.$("#vie-search"), main, SE.$("#vie-empty"));

    function open(id, opener) {
      var m = list.filter(function (x) { return x.id === id; })[0];
      var c = cebs.filter(function (x) { return x.id === id; })[0];
      if (m) SE.ui.openGroup(SE.ui.mouvementFiche(m), annonces, opener);
      else if (c) SE.ui.openGroup(SE.ui.cebFiche(c), annonces, opener);
    }
    main.addEventListener("click", function (e) {
      var b = e.target.closest("[data-open]");
      if (b) open(b.getAttribute("data-open"), b);
    });

    /* Lien direct vers un groupe (ex. mouvements.html#colombes) : on ouvre sa fiche ;
       vers une rubrique (#mouvements, #groupes-priere, #ceb) : on y descend */
    var id = window.location.hash.slice(1);
    if (id && document.getElementById(id)) {
      window.addEventListener("load", function () {
        document.getElementById(id).scrollIntoView();
        if (SE.$('[data-open="' + id + '"]')) open(id, SE.$('[data-open="' + id + '"]'));
      });
    }
  });
})(window.SE);

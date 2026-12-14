/* Page « Mouvements et groupes de prière » : un tableau par grande famille,
   recherche, et fiche « Détails » (présentation, contact, annonces du groupe) */
(function (SE) {
  "use strict";

  /* Regroupement des domaines en grandes familles (présentation seulement) */
  var FAMILIES = [
    { id: "jeunesse", title: "Jeunesse et enfance", sub: "Accompagner les enfants, les élèves et les jeunes dans leur foi", cats: ["Jeunesse", "Enfance"] },
    { id: "priere", title: "Prière, évangélisation et dévotion", sub: "Intercession, annonce de l'Évangile et prière en communauté", cats: ["Évangélisation", "Prière"] },
    { id: "liturgie", title: "Liturgie, chant et service de l'autel", sub: "Embellir les célébrations et servir pendant la messe", cats: ["Liturgie", "Chorales"] },
    { id: "communaute", title: "Vie communautaire", sub: "Fraternité, entraide et soutien", cats: ["Communauté"] }
  ];
  var ROMAN = ["I", "II", "III", "IV", "V", "VI"];
  var STATUS = {
    verified: ["status--verified", "Présence vérifiée"],
    social: ["status--social", "Cité sur Facebook"],
    tbc: ["status--tbc", "À confirmer"]
  };

  var annonces = SE.proto.view("annonces", SE.content.annonces);

  function status(m) {
    var st = STATUS[m.status] || STATUS.tbc;
    return '<span class="status ' + st[0] + '">' + st[1] + "</span>";
  }

  function row(m) {
    var n = SE.ui.annoncesOf(annonces, m.id).length;
    var search = [m.name, m.short, m.category, m.mission, m.presentation].join(" ");
    return '<tr id="' + SE.esc(m.id) + '" data-search="' + SE.esc(search) + '">' +
      '<td data-label="Mouvement / groupe"><span class="sigle">' + SE.esc(m.short || m.name) + "</span>" +
      '<strong class="gtable__name">' + SE.esc(m.name) + "</strong>" + status(m) + "</td>" +
      '<td data-label="Mission">' + SE.esc(m.mission) + "</td>" +
      '<td data-label="Rencontres">' + SE.tbc("à confirmer") + "</td>" +
      '<td data-label="Annonces" class="gtable__count' + (n ? " has-news" : "") + '">' + SE.ui.countLabel(n) + "</td>" +
      '<td class="gtable__action"><button type="button" class="btn btn--ghost btn--sm" data-open="' + SE.esc(m.id) + '">Détails<span class="visually-hidden"> : ' + SE.esc(m.short || m.name) + "</span></button></td>" +
      "</tr>";
  }

  function table(fam, i, items) {
    return '<section class="gtable-block" data-block aria-labelledby="fam-' + fam.id + '">' +
      '<div class="gtable-block__head"><div><h2 id="fam-' + fam.id + '"><span class="gtable-block__num">' + ROMAN[i] + ".</span> " + SE.esc(fam.title) + "</h2>" +
      "<p>" + SE.esc(fam.sub) + "</p></div>" +
      '<span class="gtable-block__count">' + items.length + (items.length > 1 ? " groupes" : " groupe") + "</span></div>" +
      '<div class="gtable-wrap"><table class="gtable">' +
      "<thead><tr><th scope=\"col\">Mouvement / groupe</th><th scope=\"col\">Mission</th><th scope=\"col\">Rencontres</th><th scope=\"col\">Annonces</th><th scope=\"col\"><span class=\"visually-hidden\">Fiche</span></th></tr></thead>" +
      "<tbody>" + items.map(row).join("") + "</tbody></table></div></section>";
  }

  SE.store.get("mouvements").then(function (all) {
    /* Les CEB ont leur propre page */
    var list = all.filter(function (m) { return m.id !== "ceb"; });
    var used = [];
    var html = FAMILIES.map(function (fam) {
      var items = list.filter(function (m) { return fam.cats.indexOf(m.category) >= 0; });
      items.forEach(function (m) { used.push(m.id); });
      return { fam: fam, items: items };
    });
    var rest = list.filter(function (m) { return used.indexOf(m.id) < 0; });
    if (rest.length) html.push({ fam: { id: "autres", title: "Autres groupes", sub: "Services et associations de la paroisse" }, items: rest });
    html = html.filter(function (b) { return b.items.length; });
    var root = SE.render("#mvt-tables", html.map(function (b, i) { return table(b.fam, i, b.items); }).join(""));

    SE.ui.bindSearch(SE.$("#mvt-search"), root, SE.$("#mvt-empty"));

    function open(id, opener) {
      var m = list.filter(function (x) { return x.id === id; })[0];
      if (!m) return;
      SE.ui.openGroup({
        id: m.id,
        kicker: SE.esc(m.category),
        title: m.name,
        badge: status(m),
        intro: m.presentation,
        facts: [
          ["Mission", SE.esc(m.mission)],
          ["Activités", SE.esc(m.activities)],
          ["Rencontres", SE.tbc()],
          ["Responsable", SE.val(m.responsable || null)],
          ["Contact", SE.val(m.contact)]
        ],
        note: m.statusNote ? "État des informations : " + SE.esc(m.statusNote) +
          (m.source ? ' — <a href="' + SE.esc(m.source.url) + '" target="_blank" rel="noopener">' + SE.esc(m.source.label) + "</a>" : "") : "",
        links: '<a class="btn btn--primary" href="contact.html#contact-form">Rejoindre ce groupe</a>'
      }, annonces, opener);
    }

    root.addEventListener("click", function (e) {
      var b = e.target.closest("[data-open]");
      if (b) open(b.getAttribute("data-open"), b);
    });

    /* Lien direct (ex. mouvements.html#colombes) : on ouvre la fiche */
    var id = window.location.hash.slice(1);
    if (id && document.getElementById(id)) {
      window.addEventListener("load", function () {
        document.getElementById(id).scrollIntoView();
        open(id, SE.$('[data-open="' + id + '"]'));
      });
    }
  });
})(window.SE);

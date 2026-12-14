/* Page « Annonces » : par défaut, seulement les annonces de la paroisse.
   Un filtre permet de voir aussi celles des mouvements et des CEB ;
   ?groupe=… n'affiche que les annonces d'un groupe. */
(function (SE) {
  "use strict";

  var data = SE.proto.view("annonces", SE.content.annonces);
  var types = {};
  SE.groups().forEach(function (g) { types[g.id] = g.type; });
  function typeOf(a) { return a.group === "paroisse" ? "paroisse" : (types[a.group] || "mouvement"); }

  SE.render("#replay", '<a href="' + SE.esc(data.replay.url) + '" target="_blank" rel="noopener">' +
    SE.esc(data.replay.label) + "</a>");

  var FILTERS = [
    { id: "paroisse", label: "Annonces de la paroisse", empty: "Aucune annonce paroissiale pour le moment." },
    { id: "mouvement", label: "Mouvements et groupes", empty: "Aucune annonce des mouvements pour le moment." },
    { id: "ceb", label: "CEB", empty: "Aucune annonce des CEB pour le moment." },
    { id: "*", label: "Toutes", empty: "Aucune annonce pour le moment." }
  ];
  var chips = SE.$("#ann-filters");
  var title = SE.$("#ann-title");
  var group = SE.param("groupe");
  var known = group && group !== "paroisse" && types[group];

  function count(type) {
    return data.items.filter(function (a) { return type === "*" || typeOf(a) === type; }).length;
  }

  function show(filter) {
    var items, empty, heading;
    if (filter === "groupe") {
      items = SE.ui.annoncesOf(data, group);
      empty = "Aucune annonce pour ce groupe pour le moment.";
      heading = "Annonces : " + SE.groupLabel(group);
    } else {
      var f = FILTERS.filter(function (x) { return x.id === filter; })[0] || FILTERS[0];
      items = data.items.filter(function (a) { return f.id === "*" || typeOf(a) === f.id; });
      empty = f.empty;
      heading = f.label;
    }
    title.textContent = heading;
    SE.render("#ann-list", SE.ui.annonceList(items, empty, filter !== "paroisse" && filter !== "groupe"));
    SE.$$(".chip", chips).forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-filter") === filter)); });
  }

  chips.innerHTML = FILTERS.map(function (f) {
    return '<button type="button" class="chip" data-filter="' + f.id + '" aria-pressed="false">' + SE.esc(f.label) +
      ' <span class="chip__count">' + count(f.id) + "</span></button>";
  }).join("") + (known ? '<button type="button" class="chip" data-filter="groupe" aria-pressed="false">' + SE.esc(SE.groupLabel(group)) + "</button>" : "");

  chips.addEventListener("click", function (e) {
    var c = e.target.closest(".chip");
    if (c) show(c.getAttribute("data-filter"));
  });

  /* Anciennes adresses (annonces.html#mouvements, #ceb) : le filtre correspondant */
  var hash = window.location.hash.slice(1);
  var start = known ? "groupe" : hash === "mouvements" ? "mouvement" : hash === "ceb" ? "ceb" : "paroisse";
  show(start);
  if (hash && document.getElementById(hash)) {
    window.addEventListener("load", function () { document.getElementById(hash).scrollIntoView(); });
  }

  SE.ui.bindListen(SE.$("#contenu"), data);
})(window.SE);

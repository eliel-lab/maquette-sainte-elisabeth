/* Page « CEB » : tableau des communautés ecclésiales de base, recherche,
   et fiche « Détails » (informations, contact, annonces de la CEB).
   Les CEB seront regroupées par secteur quand la paroisse aura donné la liste
   (champ « secteur » ; sans secteur, un seul tableau). */
(function (SE) {
  "use strict";

  var annonces = SE.proto.view("annonces", SE.content.annonces);
  var cebs = SE.content.ceb || [];

  function row(c) {
    var n = SE.ui.annoncesOf(annonces, c.id).length;
    return '<tr id="' + SE.esc(c.id) + '" data-search="' + SE.esc([c.name, c.quartier, c.secteur].join(" ")) + '">' +
      '<td data-label="CEB"><strong class="gtable__name">' + SE.esc(c.name) + "</strong>" +
      (c.demo ? '<span class="status status--tbc">Exemple</span>' : "") + "</td>" +
      '<td data-label="Quartier">' + (c.quartier ? SE.esc(c.quartier) : SE.tbc("à confirmer")) + "</td>" +
      '<td data-label="Réunion">' + (c.meeting ? SE.esc(c.meeting) : SE.tbc("à confirmer")) + "</td>" +
      '<td data-label="Annonces" class="gtable__count' + (n ? " has-news" : "") + '">' + SE.ui.countLabel(n) + "</td>" +
      '<td class="gtable__action"><button type="button" class="btn btn--ghost btn--sm" data-open="' + SE.esc(c.id) + '">Détails<span class="visually-hidden"> : ' + SE.esc(c.name) + "</span></button></td>" +
      "</tr>";
  }

  /* Un tableau par secteur connu ; les CEB sans secteur vont dans « Secteur à confirmer » */
  var sectors = [];
  cebs.forEach(function (c) { var s = c.secteur || ""; if (sectors.indexOf(s) < 0) sectors.push(s); });
  var root = SE.render("#ceb-tables", sectors.map(function (s, i) {
    var items = cebs.filter(function (c) { return (c.secteur || "") === s; });
    return '<section class="gtable-block" data-block aria-labelledby="sect-' + i + '">' +
      '<div class="gtable-block__head"><div><h2 id="sect-' + i + '">' + (s ? SE.esc(s) : "Secteur à confirmer") + "</h2>" +
      "<p>" + (s ? "Communautés de ce secteur" : "Le découpage du quartier en secteurs sera indiqué par la paroisse") + "</p></div>" +
      '<span class="gtable-block__count">' + items.length + " CEB</span></div>" +
      '<div class="gtable-wrap"><table class="gtable">' +
      '<thead><tr><th scope="col">CEB</th><th scope="col">Quartier</th><th scope="col">Réunion</th><th scope="col">Annonces</th><th scope="col"><span class="visually-hidden">Fiche</span></th></tr></thead>' +
      "<tbody>" + items.map(row).join("") + "</tbody></table></div></section>";
  }).join(""));

  SE.ui.bindSearch(SE.$("#ceb-search"), root, SE.$("#ceb-empty"));

  function open(id, opener) {
    var c = cebs.filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    SE.ui.openGroup({
      id: c.id,
      kicker: "Communauté ecclésiale de base",
      title: c.name,
      badge: c.demo ? '<span class="status status--tbc">Exemple de présentation</span>' : "",
      facts: [
        ["Secteur", SE.val(c.secteur || null)],
        ["Quartier", SE.val(c.quartier)],
        ["Réunion", SE.val(c.meeting)],
        ["Responsable", SE.val(c.responsable || null)],
        ["Contact", SE.val(c.contact)]
      ],
      links: '<a class="btn btn--primary" href="contact.html#contact-form">Contacter la paroisse</a>'
    }, annonces, opener);
  }

  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-open]");
    if (b) open(b.getAttribute("data-open"), b);
  });

  /* Lien direct (ex. ceb.html#ceb-exemple-1) : on ouvre la fiche */
  var id = window.location.hash.slice(1);
  if (id && document.getElementById(id)) {
    window.addEventListener("load", function () {
      document.getElementById(id).scrollIntoView();
      open(id, SE.$('[data-open="' + id + '"]'));
    });
  }
})(window.SE);

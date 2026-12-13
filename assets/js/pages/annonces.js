/* Page « Annonces » : annonces générales et propres à chaque mouvement ou CEB */
(function (SE) {
  "use strict";

  var data = SE.proto.view("annonces", SE.content.annonces);
  var current = SE.param("groupe") || "tout";

  SE.render("#replay", '<a href="' + SE.esc(data.replay.url) + '" target="_blank" rel="noopener">' +
    SE.esc(data.replay.label) + "</a>");

  /* Filtres : tout, paroisse, mouvements, CEB, puis un groupe précis */
  var groups = SE.groups();
  var select = SE.$("#group-select");
  select.innerHTML = '<option value="tout">Toutes les annonces</option>' +
    '<optgroup label="Paroisse"><option value="paroisse">Annonces générales</option></optgroup>' +
    '<optgroup label="Mouvements et services">' + groups.filter(function (g) { return g.type === "mouvement"; }).map(opt).join("") + "</optgroup>" +
    '<optgroup label="Communautés ecclésiales de base">' + groups.filter(function (g) { return g.type === "ceb"; }).map(opt).join("") + "</optgroup>";
  function opt(g) { return '<option value="' + SE.esc(g.id) + '">' + SE.esc(g.label) + "</option>"; }
  if (!SE.$('option[value="' + current + '"]', select)) current = "tout";
  select.value = current;

  function all() {
    return data.items;
  }

  function tag(a) {
    return SE.ui.kindTag(a);
  }

  function paint() {
    var list = all().filter(function (a) { return current === "tout" || a.group === current; });
    SE.render("#count", list.length + (list.length > 1 ? " annonces" : " annonce"));
    SE.render("#annonces", list.length ? list.map(function (a) {
      return '<li class="annonce" id="' + SE.esc(a.id) + '">' +
        '<p class="annonce__meta"><a href="annonces.html?groupe=' + encodeURIComponent(a.group) + '" class="annonce__group">' + SE.esc(SE.groupLabel(a.group)) + "</a>" +
        "<span>" + SE.formatDate(a.date) + "</span></p>" +
        '<h3 class="annonce__title">' + SE.esc(a.title) + "</h3>" +
        '<p class="annonce__text">' + SE.esc(a.text) + "</p>" +
        '<p class="annonce__foot">' + tag(a) +
        (a.source ? '<a href="' + SE.esc(a.source.url) + '" target="_blank" rel="noopener">' + SE.esc(a.source.label) + "</a>" : "") +
        (speech ? '<button type="button" class="btn btn--ghost btn--sm" data-listen="' + SE.esc(a.id) + '">Écouter</button>' : "") +
        "</p></li>";
    }).join("") : '<li class="annonce annonce--empty">Aucune annonce pour ce groupe pour le moment.</li>');
  }

  select.addEventListener("change", function () {
    current = select.value;
    history.replaceState(null, "", current === "tout" ? "annonces.html" : "annonces.html?groupe=" + encodeURIComponent(current));
    paint();
  });

  /* Rediffusion : lecture à voix haute par le navigateur (synthèse vocale) */
  var speech = "speechSynthesis" in window;
  SE.$("#annonces").addEventListener("click", function (e) {
    var b = e.target.closest("[data-listen]");
    if (!b) return;
    var a = all().filter(function (x) { return x.id === b.getAttribute("data-listen"); })[0];
    if (!a) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(a.title + ". " + a.text);
    u.lang = "fr-FR";
    window.speechSynthesis.speak(u);
  });

  /* Liste des CEB */
  SE.render("#ceb-list", SE.content.ceb.map(function (c) {
    return '<li><strong>' + SE.esc(c.name) + "</strong>" +
      "<span>Quartier : " + SE.val(c.quartier) + "</span>" +
      "<span>Réunion : " + SE.val(c.meeting) + "</span>" +
      '<a href="annonces.html?groupe=' + encodeURIComponent(c.id) + '">Voir ses annonces</a></li>';
  }).join(""));

  paint();
})(window.SE);

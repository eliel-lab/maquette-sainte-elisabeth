/* Page « Disponibilité des prêtres » */
(function (SE) {
  "use strict";

  var data = SE.proto.view("pretres", SE.content.pretres);
  var DAYS = ["", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
  function priest(id) { return data.priests.filter(function (p) { return p.id === id; })[0]; }
  function priestName(p) { return p.name ? SE.esc(p.name) : SE.esc(p.role) + " " + SE.tbc("(nom à confirmer)"); }

  /* Prêtres */
  SE.render("#priests", data.priests.map(function (p) {
    return '<li><span class="icon-badge">' + SE.icon("user") + "</span><div><strong>" + priestName(p) + "</strong><span>" + SE.esc(p.role) + "</span></div></li>";
  }).join(""));

  /* Semaine : aujourd'hui mis en avant */
  var today = new Date().getDay() || 7;
  SE.render("#week", [1, 2, 3, 4, 5, 6, 7].map(function (d) {
    var slots = data.slots.filter(function (s) { return s.day === d; });
    return '<li class="week__day' + (d === today ? " week__day--today" : "") + '"><h3>' + DAYS[d] + (d === today ? " <small>aujourd'hui</small>" : "") + "</h3>" +
      (slots.length ? "<ul>" + slots.map(function (s) {
        var p = priest(s.priest);
        return "<li><strong>" + SE.esc(s.start) + " – " + SE.esc(s.end) + "</strong><span>" + SE.esc(s.type) + "</span><span>" + (p.name ? SE.esc(p.name) : SE.esc(p.role)) + "</span></li>";
      }).join("") + "</ul>" : '<p class="week__none">Pas de permanence</p>') + "</li>";
  }).join(""));

  /* Absences */
  SE.render("#absences", data.absences.map(function (a) {
    var p = priest(a.priest);
    return "<li><strong>" + (p.name ? SE.esc(p.name) : SE.esc(p.role)) + "</strong> : absent du " + SE.formatDate(a.from) + " au " + SE.formatDate(a.to) + " — " + SE.esc(a.reason) + "</li>";
  }).join(""));

  /* Demande de rendez-vous (simulée) */
  var form = SE.$("#rdv-form");
  SE.$("#rdv-type").innerHTML = '<option value="">Choisir…</option>' + data.requestTypes.map(function (t) { return "<option>" + SE.esc(t) + "</option>"; }).join("");
  SE.$("#rdv-priest").innerHTML = '<option value="">Indifférent</option>' + data.priests.map(function (p) { return '<option value="' + SE.esc(p.id) + '">' + SE.esc(p.name || p.role) + "</option>"; }).join("");
  var status = SE.$("#rdv-status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.elements["name"], type = form.elements["type"];
    var ok = true;
    [[name, name.value.trim().length >= 2, "Veuillez indiquer votre nom."], [type, type.value !== "", "Veuillez choisir le motif."]].forEach(function (r) {
      var err = SE.$("#e-rdv-" + r[0].name);
      if (r[1]) { r[0].removeAttribute("aria-invalid"); err.textContent = ""; }
      else { r[0].setAttribute("aria-invalid", "true"); err.textContent = r[2]; if (ok) r[0].focus(); ok = false; }
    });
    if (!ok) { status.hidden = true; return; }
    status.hidden = false;
    status.innerHTML = "<strong>Demande prête.</strong> Dans la version officielle, elle serait transmise au secrétariat, qui vous rappellerait pour fixer l'heure. Ici, c'est une démonstration : rien n'a été envoyé ni conservé.";
    form.reset();
    status.setAttribute("tabindex", "-1");
    status.focus();
  });
})(window.SE);

/* Page « Aujourd'hui dans l'Église » : temps liturgique, Parole du jour, fêtes à venir, notifications */
(function (SE) {
  "use strict";

  var DAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  var MEANING = {
    violet: "Le violet invite à la conversion et à l'attente : c'est la couleur de l'Avent et du Carême.",
    blanc: "Le blanc (ou l'or) exprime la joie et la lumière : temps de Noël et temps pascal.",
    rouge: "Le rouge rappelle la Passion du Christ et le feu de l'Esprit Saint.",
    vert: "Le vert est la couleur de l'espérance et de la croissance, pendant le temps ordinaire."
  };
  function colorKey(c) {
    c = String(c).toLowerCase();
    if (c.indexOf("violet") > -1) return "violet";
    if (c.indexOf("rouge") > -1) return "rouge";
    if (c.indexOf("vert") > -1) return "vert";
    return "blanc";
  }

  var now = new Date();
  var s = SE.season;
  SE.render("#today-date", DAYS[now.getDay()] + " " + SE.formatDate(SE.toISO(now)));
  SE.render("#today-season",
    '<p class="today-season__label">' + SE.esc(s.label) + "</p>" +
    '<p class="today-season__color"><span class="swatch" aria-hidden="true"></span>Couleur liturgique : ' + SE.esc(s.color) + "</p>" +
    "<p>" + SE.esc(MEANING[colorKey(s.color)]) + "</p>");

  /* Parole du jour */
  var p = SE.content.parole;
  var v = SE.parole.today();
  SE.render("#parole",
    '<blockquote class="parole__text"><p>« ' + SE.esc(v.text) + ' »</p><cite>' + SE.esc(v.ref) + "</cite></blockquote>" +
    '<p class="parole__meta">' + SE.esc(p.translation) + ". " +
    '<a href="' + SE.esc(p.readingsLink.url) + '" target="_blank" rel="noopener">' + SE.esc(p.readingsLink.label) + "</a></p>");

  /* Fêtes à venir */
  SE.render("#feasts", SE.upcomingFeasts(now, 6).map(function (f) {
    var when = f.days === 0 ? "Aujourd'hui" : f.days === 1 ? "Demain" : "Dans " + f.days + " jours";
    return '<li class="feast"><span class="feast__date">' + (f.date.getDate() === 1 ? "1er" : f.date.getDate()) + " " + SE.monthName(f.date.getMonth()) + "</span>" +
      '<span class="feast__name">' + SE.esc(f.name) +
      (f.patronal ? ' <small class="feast__note">Fête de sainte Élisabeth au Martyrologe romain ; date de la fête patronale ' + SE.tbc("à confirmer") + "</small>" : "") +
      '</span><span class="feast__when">' + when + "</span></li>";
  }).join(""));

  /* Notifications */
  var box = SE.$("#notif");
  function paint() {
    var st = SE.notify.state();
    var html;
    if (st === "unsupported") {
      html = "<p>Votre navigateur ne permet pas les notifications sur cette page. Sur téléphone, ouvrez le site avec Chrome (Android) ou ajoutez-le depuis Safari (iPhone, iOS 16.4 et plus).</p>";
    } else if (st === "denied") {
      html = "<p>Les notifications sont bloquées pour ce site dans votre navigateur. Pour les recevoir, autorisez-les dans les réglages du site (icône à gauche de l'adresse).</p>";
    } else if (st === "on") {
      html = '<p class="notif__on">' + SE.icon("check") + "Notifications activées sur cet appareil.</p>" +
        '<div class="btn-row"><button type="button" class="btn btn--ghost btn--sm" data-act="test">Recevoir la Parole maintenant</button>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-act="off">Désactiver</button></div>';
    } else {
      html = '<button type="button" class="btn btn--primary" data-act="on">' + SE.icon("sun") + "Recevoir la Parole du jour</button>";
    }
    box.innerHTML = html;
  }
  box.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-act]");
    if (!b) return;
    var act = b.getAttribute("data-act");
    if (act === "on") SE.notify.enable().then(paint);
    else if (act === "off") { SE.notify.disable(); paint(); }
    else if (act === "test") SE.notify.showToday(true);
  });
  paint();
})(window.SE);

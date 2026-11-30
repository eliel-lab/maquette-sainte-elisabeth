/* ==========================================================================
   Calendrier mensuel de l'agenda paroissial.
   Navigation mois par mois ; un clic sur un jour affiche ses événements.
   ========================================================================== */
(function (SE) {
  "use strict";

  SE.ui = SE.ui || {};
  var DOW = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  SE.ui.calendar = function (root, events) {
    var today = new Date();
    var view = new Date(today.getFullYear(), today.getMonth(), 1);
    var byDate = {};
    events.forEach(function (e) { (byDate[e.date] = byDate[e.date] || []).push(e); });

    root.classList.add("calendar");
    root.innerHTML =
      '<div class="calendar__head"><h3 class="calendar__title" aria-live="polite"></h3><div class="calendar__nav">' +
      '<button type="button" data-step="-1" aria-label="Mois précédent">' + SE.icon("chevronLeft") + "</button>" +
      '<button type="button" data-step="1" aria-label="Mois suivant">' + SE.icon("chevronRight") + "</button></div></div>" +
      '<div class="calendar__grid" role="grid"></div>' +
      '<div class="calendar__panel" aria-live="polite"><p>Sélectionnez un jour marqué d\'un point pour voir les activités prévues.</p></div>';

    var grid = root.querySelector(".calendar__grid");
    var title = root.querySelector(".calendar__title");
    var panel = root.querySelector(".calendar__panel");

    function draw() {
      title.textContent = SE.monthName(view.getMonth()) + " " + view.getFullYear();
      var html = DOW.map(function (d) { return '<div class="calendar__dow" role="columnheader">' + d + "</div>"; }).join("");
      var offset = (view.getDay() + 6) % 7; // semaine commençant le lundi
      var start = new Date(view.getFullYear(), view.getMonth(), 1 - offset);
      for (var i = 0; i < 42; i++) {
        var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        var iso = SE.toISO(d);
        var evs = byDate[iso] || [];
        var cls = "calendar__day";
        if (d.getMonth() !== view.getMonth()) cls += " calendar__day--out";
        if (iso === SE.toISO(today)) cls += " calendar__day--today";
        if (evs.length) cls += " calendar__day--has";
        html += '<button type="button" role="gridcell" class="' + cls + '" data-date="' + iso + '"' + (evs.length ? ' aria-pressed="false"' : " tabindex=\"-1\"") +
          ' aria-label="' + d.getDate() + " " + SE.monthName(d.getMonth()) + (evs.length ? ", " + evs.length + " activité(s)" : "") + '">' +
          d.getDate() + (evs.length ? '<span class="calendar__dots">' + evs.map(function () { return "<i></i>"; }).join("") + "</span>" : "") + "</button>";
      }
      grid.innerHTML = html;
    }

    root.addEventListener("click", function (e) {
      var nav = e.target.closest("[data-step]");
      if (nav) {
        view = new Date(view.getFullYear(), view.getMonth() + (+nav.getAttribute("data-step")), 1);
        draw();
        return;
      }
      var day = e.target.closest(".calendar__day--has");
      if (!day) return;
      SE.$$(".calendar__day--has", grid).forEach(function (b) { b.setAttribute("aria-pressed", String(b === day)); });
      var iso = day.getAttribute("data-date");
      panel.innerHTML = "<h4>" + SE.formatDate(iso) + "</h4>" +
        byDate[iso].map(function (ev) {
          return '<div style="margin-bottom:.5rem"><strong>' + SE.esc(ev.title) + "</strong><br><small>Horaire : " + SE.val(ev.time) + " · Lieu : " + SE.val(ev.place) + "</small> " + SE.ui.kindTag(ev) + "</div>";
        }).join("");
    });

    draw();
  };
})(window.SE);

/* ==========================================================================
   Temps liturgique du jour (calendrier romain, règles générales).
   Calcul automatique à partir de la date de Pâques (algorithme de Meeus).
   Le site prend la couleur liturgique du moment : <html data-season="…">.
   Simplifications : Noël se termine au dimanche qui suit le 6 janvier
   (Baptême du Seigneur) ; les dimanches roses (Gaudete, Laetare) ne sont
   pas distingués.
   ========================================================================== */
window.SE = window.SE || {};

(function (SE) {
  "use strict";

  function easter(year) {
    var a = year % 19, b = Math.floor(year / 100), c = year % 100;
    var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var month = Math.floor((h + l - 7 * m + 114) / 31);
    var day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month - 1, day);
  }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function firstAdventSunday(year) {
    var christmas = new Date(year, 11, 25);
    var back = christmas.getDay() === 0 ? 7 : christmas.getDay(); // dimanche précédant Noël
    return addDays(christmas, -back - 21);
  }
  function baptismOfTheLord(year) {
    var jan6 = new Date(year, 0, 6);
    return addDays(jan6, 7 - jan6.getDay() || 7);
  }

  var SEASONS = {
    avent: { label: "Temps de l'Avent", color: "violet" },
    noel: { label: "Temps de Noël", color: "blanc" },
    ordinaire: { label: "Temps ordinaire", color: "vert" },
    careme: { label: "Temps du Carême", color: "violet" },
    "semaine-sainte": { label: "Semaine sainte", color: "rouge" },
    pascal: { label: "Temps pascal", color: "blanc" },
    pentecote: { label: "Pentecôte", color: "rouge" }
  };

  SE.liturgicalSeason = function (date) {
    var d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    var y = d.getFullYear();
    var e = easter(y);
    var advent = firstAdventSunday(y);
    var id;
    if (d >= advent && d < new Date(y, 11, 25)) id = "avent";
    else if (d >= new Date(y, 11, 25) || d <= baptismOfTheLord(y)) id = "noel";
    else if (d >= addDays(e, -46) && d < addDays(e, -7)) id = "careme";
    else if (d >= addDays(e, -7) && d < e) id = "semaine-sainte";
    else if (d >= e && d < addDays(e, 49)) id = "pascal";
    else if (+d === +addDays(e, 49)) id = "pentecote";
    else id = "ordinaire";
    return { id: id, label: SEASONS[id].label, color: SEASONS[id].color };
  };

  /* Grandes fêtes de l'année liturgique (calendrier romain général).
     La date de la fête patronale reste à confirmer par la paroisse. */
  SE.feasts = function (year) {
    var e = easter(year);
    var advent = firstAdventSunday(year);
    return [
      { date: new Date(year, 0, 1), name: "Sainte Marie, Mère de Dieu" },
      { date: addDays(e, -46), name: "Mercredi des Cendres" },
      { date: addDays(e, -7), name: "Dimanche des Rameaux et de la Passion" },
      { date: addDays(e, -3), name: "Jeudi saint" },
      { date: addDays(e, -2), name: "Vendredi saint" },
      { date: e, name: "Pâques, Résurrection du Seigneur" },
      { date: addDays(e, 39), name: "Ascension du Seigneur" },
      { date: addDays(e, 49), name: "Pentecôte" },
      { date: addDays(e, 56), name: "Sainte Trinité" },
      { date: new Date(year, 4, 31), name: "Visitation de la Vierge Marie" },
      { date: new Date(year, 7, 15), name: "Assomption de la Vierge Marie" },
      { date: new Date(year, 10, 1), name: "Toussaint" },
      { date: new Date(year, 10, 5), name: "Saints Zacharie et Élisabeth", patronal: true },
      { date: addDays(advent, -7), name: "Le Christ, Roi de l'univers" },
      { date: advent, name: "1er dimanche de l'Avent" },
      { date: new Date(year, 11, 8), name: "Immaculée Conception" },
      { date: new Date(year, 11, 25), name: "Noël, Nativité du Seigneur" }
    ].sort(function (a, b) { return a.date - b.date; });
  };

  /* Les n prochaines fêtes à partir d'une date (aujourd'hui compris) */
  SE.upcomingFeasts = function (date, n) {
    var d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    var all = SE.feasts(d.getFullYear()).concat(SE.feasts(d.getFullYear() + 1));
    return all.filter(function (f) { return f.date >= d; }).slice(0, n || 5).map(function (f) {
      return { date: f.date, name: f.name, patronal: !!f.patronal, days: Math.round((f.date - d) / 86400000) };
    });
  };

  SE.season = SE.liturgicalSeason(new Date());
  document.documentElement.setAttribute("data-season", SE.season.id);
})(window.SE);

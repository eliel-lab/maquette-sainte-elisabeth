/* Utilitaires partagés + couche d'accès aux contenus */
window.SE = window.SE || {};
window.SE.content = window.SE.content || {};

(function (SE) {
  "use strict";

  var TBC_TEXT = "[INFORMATION À CONFIRMER PAR LA PAROISSE]";

  /* Échappement HTML : tout contenu texte passe par ici avant insertion. */
  SE.esc = function (value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  /* Badge « à confirmer » */
  SE.tbc = function (text) {
    return '<span class="tbc">' + SE.esc(text || TBC_TEXT) + "</span>";
  };
  SE.TBC_TEXT = TBC_TEXT;

  /* Affiche une valeur, ou le badge « à confirmer » si elle est absente (null/""). */
  SE.val = function (value) {
    return value == null || value === "" ? SE.tbc() : SE.esc(value);
  };

  var MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  var MONTHS_SHORT = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

  SE.parseDate = function (iso) {
    var p = String(iso).split("-");
    return new Date(+p[0], +p[1] - 1, +(p[2] || 1));
  };
  SE.formatDate = function (iso) {
    var d = SE.parseDate(iso);
    return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
  };
  SE.monthShort = function (iso) { return MONTHS_SHORT[SE.parseDate(iso).getMonth()]; };
  SE.monthName = function (i) { return MONTHS[i]; };
  SE.toISO = function (d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };

  SE.$ = function (sel, root) { return (root || document).querySelector(sel); };
  SE.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* Remplit un conteneur s'il existe sur la page */
  SE.render = function (selector, html) {
    var el = SE.$(selector);
    if (el) el.innerHTML = html;
    return el;
  };

  /* ------------------------------------------------------------------------
     Couche d'accès aux données.
     Aujourd'hui : contenus statiques (assets/js/content/*.js).
     Demain (phase 2) : il suffira de remplacer le corps de get() par
       return fetch("/api/" + key).then(r => r.json());
     sans toucher aux pages ni aux composants.
     ------------------------------------------------------------------------ */
  SE.store = {
    get: function (key) {
      return Promise.resolve(SE.content[key]);
    }
  };

  /* Paramètre d'URL (ex. actualites.html?article=xxx) */
  SE.param = function (name) {
    var m = new RegExp("[?&]" + name + "=([^&#]*)").exec(window.location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : null;
  };
})(window.SE);

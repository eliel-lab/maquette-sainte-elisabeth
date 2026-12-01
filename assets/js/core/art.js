/* ==========================================================================
   Illustrations vectorielles originales.
   Elles occupent les emplacements photos tant que la paroisse n'a pas fourni
   de photographies authentiques autorisées. Aucune image tierce n'est utilisée.
   ========================================================================== */
window.SE = window.SE || {};

(function (SE) {
  "use strict";

  var uid = 0;
  function id(p) { uid += 1; return p + uid; }

  var PALETTES = {
    green: ["#1a2a17", "#36502b", "#e7c27c", "#fbf8f1"],
    gold: ["#5c4724", "#c8922e", "#f6ead2", "#fbf8f1"],
    dusk: ["#26391f", "#6b5a3a", "#f0c873", "#fbf8f1"],
    beige: ["#8a7552", "#d9c7a5", "#f6f1e6", "#36502b"],
    night: ["#111a10", "#26391f", "#c8922e", "#e9eddf"]
  };

  /* Logo de démonstration (ne remplace pas une identité officielle) */
  SE.art = {};
  SE.art.mark = function () {
    var g = id("mk");
    return '<svg class="brand__mark" viewBox="0 0 48 48" aria-hidden="true">' +
      '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#36502b"/><stop offset="1" stop-color="#1a2a17"/></linearGradient></defs>' +
      '<path d="M8 46V20a16 16 0 0 1 32 0v26z" fill="url(#' + g + ')"/>' +
      '<path d="M12 46V21a12 12 0 0 1 24 0v25" fill="none" stroke="#e7c27c" stroke-width="1"/>' +
      '<path d="M24 12v20M18 18h12" stroke="#e7c27c" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M17 38c2.5-3 4.5-3.5 7-3.5s4.5.5 7 3.5" fill="none" stroke="#c8922e" stroke-width="1.6" stroke-linecap="round"/>' +
      "</svg>";
  };

  /* Grande scène d'accueil : église stylisée à l'aube, palmiers */
  SE.art.hero = function () {
    var sky = id("sky"), glow = id("glow"), hill = id("hill");
    var rays = "";
    for (var i = 0; i < 14; i++) {
      var a = -80 + i * 11.5;
      rays += '<rect x="-4" y="-900" width="8" height="900" fill="#f6ead2" opacity="0.05" transform="translate(1040 640) rotate(' + a + ')"/>';
    }
    function palm(x, y, s, flip) {
      return '<g transform="translate(' + x + " " + y + ") scale(" + (flip ? -s : s) + " " + s + ')" fill="#0d150b">' +
        '<path d="M0 0c4-60 2-130-6-200l10-2c8 70 10 140 4 202z"/>' +
        '<path d="M2-198c-40-10-80 0-110 30 35-12 70-14 106-20z"/>' +
        '<path d="M2-198c-30-25-60-35-100-30 35 8 65 20 96 36z"/>' +
        '<path d="M4-200c30-30 70-36 110-22-40 0-75 10-106 26z"/>' +
        '<path d="M4-198c45-5 85 12 108 45-35-24-70-34-106-40z"/>' +
        '<path d="M2-202c0-30 15-55 40-70-14 22-24 46-34 72z"/>' +
        '<path d="M2-200c-15-25-40-40-68-42 25 10 46 24 62 44z"/></g>';
    }
    return '<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration : église stylisée au lever du soleil, entourée de palmiers">' +
      "<defs>" +
      '<linearGradient id="' + sky + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#111a10"/><stop offset="0.45" stop-color="#2d4423"/><stop offset="0.78" stop-color="#a9772f"/><stop offset="1" stop-color="#f0c06a"/></linearGradient>' +
      '<radialGradient id="' + glow + '" cx="0.65" cy="0.64" r="0.45"><stop offset="0" stop-color="#ffe9b8" stop-opacity="0.9"/><stop offset="0.35" stop-color="#f0c873" stop-opacity="0.35"/><stop offset="1" stop-color="#f0c873" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + hill + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f3219"/><stop offset="1" stop-color="#0d150b"/></linearGradient>' +
      "</defs>" +
      '<rect width="1600" height="1000" fill="url(#' + sky + ')"/>' +
      '<rect width="1600" height="1000" fill="url(#' + glow + ')"/>' + rays +
      '<circle cx="1040" cy="640" r="70" fill="#fff3d6" opacity="0.85"/>' +
      '<path d="M0 760c200-40 420-60 640-40s420 50 600 20 260-40 360-30v290H0z" fill="#2a4122" opacity="0.75"/>' +
      /* Église */
      '<g fill="#111a10">' +
      '<path d="M760 840V560l150-120 150 120v280z"/>' +
      '<rect x="1060" y="470" width="86" height="370"/>' +
      '<path d="M1060 470l43-70 43 70z"/>' +
      '<rect x="1099" y="345" width="8" height="60"/><rect x="1086" y="360" width="34" height="7"/>' +
      '<rect x="906" y="350" width="8" height="90"/><rect x="886" y="375" width="48" height="8"/>' +
      '<rect x="620" y="640" width="150" height="200"/><path d="M610 640l85-60 85 60z"/>' +
      "</g>" +
      '<g fill="#f0c873" opacity="0.85">' +
      '<path d="M880 840v-92a30 30 0 0 1 60 0v92z"/>' +
      '<path d="M895 560a15 15 0 0 1 30 0v50h-30z" opacity="0.7"/>' +
      '<rect x="1090" y="520" width="26" height="44" rx="13" opacity="0.6"/>' +
      '<rect x="660" y="700" width="18" height="34" rx="9" opacity="0.55"/><rect x="712" y="700" width="18" height="34" rx="9" opacity="0.55"/>' +
      "</g>" +
      '<path d="M0 840c260-30 560-30 820-10s520 30 780 0v170H0z" fill="url(#' + hill + ')"/>' +
      palm(240, 880, 1.35, false) + palm(380, 900, 1.05, true) + palm(1380, 890, 1.25, true) + palm(1500, 910, 0.95, false) +
      "</svg>";
  };

  /* Portrait stylisé de la sainte (variante « hongrie » ou « visitation ») */
  SE.art.saint = function (variant) {
    var bg = id("sbg"), halo = id("sh");
    var hungary = variant !== "visitation";
    var attribute = hungary
      ? /* panier de pain et roses */
        '<g transform="translate(200 395)"><path d="M-70 0h140l-16 60h-108z" fill="#8a6a36"/><path d="M-70 0h140" stroke="#5c4724" stroke-width="4"/>' +
        '<g fill="#b33b3b"><circle cx="-40" cy="-8" r="15"/><circle cx="-8" cy="-14" r="17"/><circle cx="26" cy="-8" r="15"/><circle cx="50" cy="-2" r="10"/></g>' +
        '<g fill="none" stroke="#7d2323" stroke-width="2"><path d="M-46-8a6 6 0 0 1 12 0M-14-14a7 7 0 0 1 13 0M20-8a6 6 0 0 1 12 0"/></g>' +
        '<g fill="#4b6a37"><path d="M-62-4c6-10 14-12 20-10-6 8-12 10-20 10z"/><path d="M58-6c6 0 10 4 12 10-8 0-12-4-12-10z"/></g></g>'
      : /* mains jointes et étoile (Visitation) */
        '<g transform="translate(200 380)" fill="#e9d6b4"><path d="M-14 40c-6-26-4-52 10-70 6 8 8 30 4 70z"/><path d="M14 40c6-26 4-52-10-70-6 8-8 30-4 70z"/></g>' +
        '<path d="M200 150l6 14 15 2-11 10 3 15-13-7-13 7 3-15-11-10 15-2z" fill="#fff3d6"/>';
    var crown = hungary
      ? '<path d="M164 128l10-26 13 18 13-26 13 26 13-18 10 26z" fill="#d9b56a" stroke="#a3701f" stroke-width="2"/>'
      : "";
    return '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration stylisée de sainte Élisabeth' + (hungary ? " de Hongrie, avec couronne et roses" : ", mère de Jean-Baptiste") + '">' +
      "<defs>" +
      '<linearGradient id="' + bg + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26391f"/><stop offset="1" stop-color="#111a10"/></linearGradient>' +
      '<radialGradient id="' + halo + '" cx="0.5" cy="0.5" r="0.5"><stop offset="0.6" stop-color="#f0c873"/><stop offset="1" stop-color="#c8922e"/></radialGradient>' +
      "</defs>" +
      '<rect width="400" height="500" fill="url(#' + bg + ')"/>' +
      '<g stroke="#e7c27c" stroke-opacity="0.12" fill="none">' +
      '<circle cx="200" cy="170" r="150"/><circle cx="200" cy="170" r="185"/><circle cx="200" cy="170" r="220"/></g>' +
      '<circle cx="200" cy="160" r="86" fill="url(#' + halo + ')" opacity="0.95"/>' +
      '<circle cx="200" cy="160" r="86" fill="none" stroke="#fff3d6" stroke-opacity="0.5" stroke-width="2"/>' +
      /* voile et manteau */
      '<path d="M200 92c-44 0-66 36-66 80 0 34-20 70-50 104 30 30 72 46 116 46s86-16 116-46c-30-34-50-70-50-104 0-44-22-80-66-80z" fill="#efe6d4"/>' +
      '<ellipse cx="200" cy="168" rx="36" ry="44" fill="#7a5132"/>' +
      '<path d="M200 118c-30 0-46 22-48 52 8-18 26-28 48-28s40 10 48 28c-2-30-18-52-48-52z" fill="#efe6d4"/>' +
      '<path d="M70 500c6-120 50-210 130-210s124 90 130 210z" fill="' + (hungary ? "#4b6a37" : "#6a4f86") + '"/>' +
      '<path d="M120 500c10-90 40-170 80-170s70 80 80 170z" fill="' + (hungary ? "#8a6a36" : "#c8922e") + '" opacity="0.55"/>' +
      crown + attribute +
      "</svg>";
  };

  /* Motifs simples pour les scènes d'illustration */
  var MOTIFS = {
    eglise: function (c) {
      return '<g fill="' + c[0] + '" opacity="0.9"><path d="M300 470V300l100-80 100 80v170z"/><rect x="396" y="150" width="8" height="70"/><rect x="380" y="168" width="40" height="8"/></g>' +
        '<path d="M380 470v-60a20 20 0 0 1 40 0v60z" fill="' + c[2] + '"/>';
    },
    celebration: function (c) {
      var candles = "";
      [250, 320, 480, 550].forEach(function (x, i) {
        var h = i === 1 || i === 2 ? 120 : 90;
        candles += '<rect x="' + (x - 9) + '" y="' + (420 - h) + '" width="18" height="' + h + '" rx="3" fill="' + c[3] + '"/>' +
          '<path d="M' + x + " " + (390 - h) + "c8 12 8 22 0 28-8-6-8-16 0-28z\" fill=\"" + c[2] + '"/>';
      });
      return '<rect x="200" y="420" width="400" height="80" rx="6" fill="' + c[0] + '" opacity="0.85"/>' + candles +
        '<path d="M400 230v130M370 270h60" stroke="' + c[2] + '" stroke-width="10" stroke-linecap="round"/>';
    },
    jeunesse: function (c) {
      var people = "";
      [[260, 1], [340, 1.15], [420, 1.25], [500, 1.1], [580, 0.95]].forEach(function (p) {
        var s = p[1];
        people += '<g transform="translate(' + p[0] + " 500) scale(" + s + ')" fill="' + c[0] + '"><circle cx="0" cy="-130" r="24"/><path d="M-42 0c0-60 18-96 42-96s42 36 42 96z"/></g>';
      });
      return '<circle cx="400" cy="230" r="70" fill="' + c[2] + '" opacity="0.8"/>' + people;
    },
    pelerinage: function (c) {
      return '<path d="M0 420c140-60 260-60 400-30s280 20 400-20v230H0z" fill="' + c[0] + '" opacity="0.6"/>' +
        '<path d="M380 600c10-60 30-120 70-170" stroke="' + c[3] + '" stroke-width="22" fill="none" stroke-linecap="round" opacity="0.5"/>' +
        '<path d="M560 340v-140M530 240h60" stroke="' + c[0] + '" stroke-width="12" stroke-linecap="round"/>' +
        '<g fill="' + c[0] + '"><circle cx="300" cy="420" r="14"/><path d="M286 500c0-40 6-62 14-62s14 22 14 62z"/><circle cx="345" cy="410" r="12"/><path d="M333 480c0-36 5-56 12-56s12 20 12 56z"/></g>';
    },
    retraite: function (c) {
      return '<circle cx="520" cy="220" r="60" fill="' + c[2] + '" opacity="0.85"/>' +
        '<path d="M0 470c200-40 400-40 800 0v130H0z" fill="' + c[0] + '" opacity="0.7"/>' +
        '<g fill="' + c[0] + '"><rect x="270" y="300" width="14" height="180"/><circle cx="277" cy="280" r="70"/><circle cx="230" cy="320" r="50"/><circle cx="325" cy="320" r="50"/></g>';
    },
    fete: function (c) {
      var flags = "";
      for (var i = 0; i < 11; i++) {
        var x = 40 + i * 72, y = 120 + Math.sin(i / 10 * Math.PI) * 60;
        flags += '<path d="M' + x + " " + y + "l36 6-16 48z\" fill=\"" + (i % 2 ? c[2] : c[3]) + '" opacity="0.9"/>';
      }
      return '<path d="M20 116Q400 240 780 116" stroke="' + c[3] + '" stroke-width="3" fill="none"/>' + flags +
        '<g fill="' + c[0] + '"><circle cx="400" cy="380" r="30"/><path d="M340 600c0-120 26-180 60-180s60 60 60 180z"/>' +
        '<path d="M372 450l-70-60M428 450l70-60" stroke="' + c[0] + '" stroke-width="18" stroke-linecap="round"/></g>';
    },
    mouvement: function (c) {
      return '<g fill="' + c[3] + '" opacity="0.95"><path d="M270 330c60 0 100-20 140-60l30-70c22 0 44 14 52 36l70 0-44 30c0 74-58 130-150 130l30-44c-44 0-74-14-88-44z"/></g>' +
        '<circle cx="470" cy="215" r="5" fill="' + c[0] + '"/>';
    },
    chorale: function (c) {
      return '<g fill="' + c[3] + '" opacity="0.92"><path d="M330 400V210l180-34v190" stroke="' + c[3] + '" stroke-width="12" fill="none"/>' +
        '<ellipse cx="300" cy="402" rx="38" ry="28"/><ellipse cx="480" cy="368" rx="38" ry="28"/></g>' +
        '<path d="M200 470c80-30 160-30 240 0s160 30 240 0" stroke="' + c[2] + '" stroke-width="3" fill="none"/>';
    },
    priere: function (c) {
      return '<g fill="' + c[3] + '"><path d="M380 470c-14-80-10-160 26-220 16 22 22 92 10 220z"/><path d="M430 470c14-80 10-160-26-220-16 22-22 92-10 220z" opacity="0.85"/></g>' +
        '<circle cx="405" cy="200" r="36" fill="' + c[2] + '" opacity="0.5"/>';
    },
    livre: function (c) {
      return '<path d="M200 220c80-20 150-10 200 30 50-40 120-50 200-30v240c-80-20-150-10-200 30-50-40-120-50-200-30z" fill="' + c[3] + '"/>' +
        '<path d="M400 250v240" stroke="' + c[0] + '" stroke-width="3"/>' +
        '<path d="M250 280h110M250 310h110M250 340h90M440 280h110M440 310h110M440 340h90" stroke="' + c[1] + '" stroke-width="5" stroke-linecap="round"/>';
    }
  };

  /* Scène générique d'emplacement photo */
  SE.art.scene = function (motif, tone, label) {
    var c = PALETTES[tone] || PALETTES.green;
    var g = id("sc"), r = id("sr");
    var draw = MOTIFS[motif] || MOTIFS.eglise;
    return '<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + (label || "Illustration") + ' (emplacement réservé à une photographie de la paroisse)">' +
      "<defs>" +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[0] + '"/></linearGradient>' +
      '<radialGradient id="' + r + '" cx="0.7" cy="0.25" r="0.7"><stop offset="0" stop-color="' + c[2] + '" stop-opacity="0.45"/><stop offset="1" stop-color="' + c[2] + '" stop-opacity="0"/></radialGradient>' +
      "</defs>" +
      '<rect width="800" height="600" fill="url(#' + g + ')"/><rect width="800" height="600" fill="url(#' + r + ')"/>' +
      '<g stroke="' + c[2] + '" stroke-opacity="0.12" fill="none"><circle cx="620" cy="120" r="160"/><circle cx="620" cy="120" r="240"/></g>' +
      draw(c) + "</svg>";
  };

  /* Emplacement photo complet avec légende « photo à fournir » */
  SE.art.slot = function (motif, tone, label, extraClass) {
    return '<div class="photo-slot ' + (extraClass || "") + '">' + SE.art.scene(motif, tone, label) +
      '<span class="photo-slot__label">' + SE.icon("camera") + "Photo à fournir par la paroisse</span></div>";
  };
})(window.SE);

/* --------------------------------------------------------------------------
   Direction « le Missel » : les scènes dessinées sont remplacées par des
   emplacements neutres et honnêtes, en attendant les photos autorisées de la
   paroisse. (Les fonctions d'origine restent ci-dessus pour mémoire.)
   -------------------------------------------------------------------------- */
(function (SE) {
  "use strict";
  SE.art.scene = function (motif, tone, label) {
    return '<div class="ph" role="img" aria-label="' + SE.esc(label || "Photographie") + ' (photo à venir)">' + SE.icon("camera") + "</div>";
  };
  SE.art.slot = function (motif, tone, label, extraClass) {
    return '<div class="photo-slot ' + (extraClass || "") + '">' + SE.art.scene(motif, tone, label) +
      '<span class="photo-slot__label">Photo à venir</span></div>';
  };
})(window.SE);

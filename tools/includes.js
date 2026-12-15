/* ==========================================================================
   Inclusions communes aux pages (écrites une seule fois).

   Dans un modèle de templates/, une ligne comme
     <!--#include head title="Horaires" description="Messes et sacrements…" -->
   est remplacée par le bloc correspondant ci-dessous.
   Utilisé par tools/serve.js (prévisualisation /__src/) et donc par
   tools/build.js (génération des pages publiées).
   ========================================================================== */
"use strict";

const SITE_URL = "https://eliel-lab.github.io/maquette-sainte-elisabeth/";
const SHARE_IMAGE = SITE_URL + "assets/img/visitation-640.jpg";

function esc(v) {
  return String(v == null ? "" : v)
    .replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function parseAttrs(str) {
  const out = {};
  for (const m of str.matchAll(/([\w-]+)="([^"]*)"/g)) out[m[1]] = m[2];
  return out;
}

const partials = {
  /* Tout le <head> commun : métadonnées, aperçus de partage, polices, styles */
  head(a, page) {
    const title = a.title || "Paroisse Sainte-Élisabeth de Yopougon Ananeraie (maquette)";
    const description = a.description || "Maquette non officielle du site de la Paroisse Sainte-Élisabeth de Yopougon Ananeraie.";
    const url = SITE_URL + (page === "index.html" ? "" : page);
    return [
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      "<title>" + esc(title) + "</title>",
      '<meta name="description" content="' + esc(description) + '">',
      /* Maquette non validée par la paroisse : pas de référencement pour l'instant */
      '<meta name="robots" content="noindex, nofollow">',
      '<meta property="og:type" content="website">',
      '<meta property="og:locale" content="fr_FR">',
      '<meta property="og:site_name" content="Paroisse Sainte-Élisabeth (maquette)">',
      '<meta property="og:title" content="' + esc(title) + '">',
      '<meta property="og:description" content="' + esc(description) + '">',
      '<meta property="og:url" content="' + esc(url) + '">',
      '<meta property="og:image" content="' + SHARE_IMAGE + '">',
      '<meta property="og:image:alt" content="La Visitation : sainte Élisabeth embrasse la Vierge Marie (M. Albertinelli, 1503)">',
      '<meta name="twitter:card" content="summary_large_image">',
      '<meta name="theme-color" content="#1E3276">',
      '<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">',
      /* Polices hébergées sur le site (voir assets/fonts/) */
      '<link rel="preload" href="assets/fonts/literata-latin.woff2" as="font" type="font/woff2" crossorigin>',
      '<link rel="preload" href="assets/fonts/figtree-latin.woff2" as="font" type="font/woff2" crossorigin>',
      '<link rel="stylesheet" href="assets/fonts/fonts.css">',
      '<link rel="stylesheet" href="assets/css/tokens.css">',
      '<link rel="stylesheet" href="assets/css/base.css">',
      '<link rel="stylesheet" href="assets/css/components.css">',
      '<link rel="stylesheet" href="assets/css/pages.css">'
    ].join("\n  ");
  },

  /* Début du <body> : lien d'évitement et emplacement de l'en-tête */
  "body-start"() {
    return '<a class="skip-link" href="#contenu">Aller au contenu</a>\n  <div id="site-header"></div>';
  },

  /* Emplacement du pied de page */
  "body-end"() {
    return '<div id="site-footer"></div>';
  },

  /* Scripts communs, dans l'ordre : temps liturgique, outils, configuration, mise en page */
  "scripts-core"() {
    return [
      "assets/js/core/liturgie.js",
      "assets/js/core/icons.js",
      "assets/js/core/utils.js",
      "assets/js/components/proto.js",
      "assets/js/core/art.js",
      "assets/js/content/site.js",
      "assets/js/content/parole.js",
      "assets/js/components/layout.js",
      "assets/js/components/notify.js",
      "assets/js/components/motion.js"
    ].map((src) => '<script src="' + src + '"></script>').join("\n  ");
  }
};

function expand(html, page) {
  return html.replace(/<!--#include\s+([\w-]+)([^]*?)-->/g, (match, name, rest) => {
    const fn = partials[name];
    if (!fn) throw new Error("Inclusion inconnue « " + name + " » dans " + page);
    return fn(parseAttrs(rest), page);
  });
}

module.exports = { expand, partials, SITE_URL };

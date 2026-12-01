/* Pages publiées (générées par tools/build.js) : structure, accessibilité de base, liens */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { ROOT, generatedPages, readRoot } = require("./helpers");
const { expand } = require("../tools/includes");

const pages = generatedPages();

test("Chaque modèle a sa page générée", () => {
  for (const p of pages) assert.ok(fs.existsSync(path.join(ROOT, p)), p + " n'a pas été générée : lancez node tools/build.js");
});

for (const page of pages) {
  test("Page " + page, () => {
    const html = readRoot(page);
    assert.match(html, /^<!DOCTYPE html>/, "doctype");
    assert.match(html, /Fichier généré par tools\/build\.js/, "page non générée");
    assert.match(html, /<html lang="fr"/, "langue");
    assert.match(html, /<title>[^<]{10,}<\/title>/, "titre");
    assert.match(html, /<meta name="description" content="[^"]{20,}"/, "description");
    assert.match(html, /<meta property="og:image"/, "aperçu de partage");
    assert.match(html, /<meta name="robots" content="noindex, nofollow">/, "la maquette ne doit pas être référencée");
    assert.ok(!html.includes("#include"), "inclusion non remplacée");
    assert.ok(!/<dialog\b/.test(html), "fenêtre d'exécution enregistrée par erreur");
    assert.ok(html.includes('class="site-header"') && html.includes('class="site-footer"'), "en-tête ou pied de page absent");
    assert.match(html, /Maquette de démonstration non officielle/, "bandeau « maquette » absent");
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, "une page doit avoir un seul titre principal (h1)");

    // Toute image a un texte alternatif
    for (const img of html.match(/<img\b[^>]*>/g) || []) assert.match(img, /\balt="/, "image sans alt : " + img.slice(0, 80));

    // Liens et fichiers locaux existants
    for (const m of html.matchAll(/(?:href|src)="([^"#?:]+?\.(?:html|css|js|svg|jpg|png|woff2))(?:#([\w-]+))?"/g)) {
      const target = path.join(ROOT, m[1]);
      assert.ok(fs.existsSync(target), "lien cassé vers " + m[1]);
      if (m[2] && m[1].endsWith(".html")) {
        assert.ok(readRoot(m[1]).includes('id="' + m[2] + '"'), "ancre introuvable : " + m[1] + "#" + m[2]);
      }
    }
    // Aucune police ni feuille de style chargée depuis un autre site
    assert.ok(!html.includes("fonts.googleapis.com"), "police encore chargée depuis Google");
  });
}

test("Les inclusions inconnues sont signalées", () => {
  assert.throws(() => expand("<!--#include inexistant -->", "x.html"), /Inclusion inconnue/);
});

test("Les titres des pages sont échappés dans l'en-tête commun", () => {
  const out = expand('<!--#include head title="A &quot; B" -->', "index.html");
  assert.ok(!out.includes('content="A " B"'));
});

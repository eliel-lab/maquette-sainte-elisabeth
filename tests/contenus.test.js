/* Cohérence des contenus (assets/js/content/) : ce que la paroisse modifiera demain */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadSite } = require("./helpers");

const { SE } = loadSite([
  "assets/js/core/utils.js",
  "assets/js/content/site.js", "assets/js/content/horaires.js", "assets/js/content/paroisse.js",
  "assets/js/content/patronne.js", "assets/js/content/mouvements.js",
  "assets/js/content/actualites.js", "assets/js/content/galerie.js"
]);
const C = SE.content;
const isISO = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s));

test("Le site a un nom, un slogan et un menu vers des pages existantes", () => {
  assert.ok(C.site.fullName && C.site.slogan.main);
  const fs = require("fs");
  for (const item of C.site.nav) assert.ok(fs.existsSync(require("path").join(__dirname, "..", "templates", item.href)), item.href);
});

test("Chaque mouvement est complet et a un identifiant unique", () => {
  const ids = new Set();
  for (const m of C.mouvements) {
    assert.match(m.id, /^[a-z0-9-]+$/, "identifiant : " + m.id);
    assert.ok(!ids.has(m.id), "identifiant en double : " + m.id);
    ids.add(m.id);
    for (const k of ["name", "short", "category", "presentation", "mission", "activities"]) assert.ok(m[k], m.id + " : champ " + k + " manquant");
    assert.ok(["verified", "social", "tbc"].includes(m.status), m.id + " : statut inconnu " + m.status);
    if (m.status === "verified") assert.ok(m.source && m.source.url, m.id + " : une information vérifiée doit citer sa source");
  }
});

test("Les actualités réelles citent leur source ; les exemples sont marqués fictifs", () => {
  const ids = new Set();
  for (const a of C.actualites.articles) {
    assert.ok(!ids.has(a.id), "article en double : " + a.id);
    ids.add(a.id);
    assert.ok(isISO(a.date), a.id + " : date invalide " + a.date);
    assert.ok(C.actualites.categories.includes(a.category), a.id + " : catégorie inconnue " + a.category);
    assert.ok(["real", "demo"].includes(a.kind), a.id);
    assert.ok(a.title && a.excerpt && a.body.length, a.id + " : contenu incomplet");
    if (a.kind === "real") assert.ok(a.source && /^https:\/\//.test(a.source.url), a.id + " : source manquante");
    if (a.kind === "demo") assert.match(a.body[0], /FICTIF/, a.id + " : un exemple doit le dire clairement");
  }
});

test("Les événements de l'agenda ont une date valide", () => {
  for (const e of C.actualites.events) {
    assert.ok(isISO(e.date), e.title);
    assert.ok(["real", "demo"].includes(e.kind), e.title);
  }
});

test("Les horaires connus sont écrits au format « 19 h 00 »", () => {
  for (const g of C.horaires.groups) {
    for (const r of g.rows) if (r.time) assert.match(r.time, /^\d{1,2} h \d{2}$/, g.id + " : " + r.time);
    if (g.rows.some((r) => r.time)) assert.ok(g.source, g.id + " : des horaires publiés doivent citer leur source");
  }
});

test("La patronne confirmée existe et a une image créditée", () => {
  const p = C.patronne;
  assert.ok(p.profiles[p.confirmed], "profil confirmé introuvable : " + p.confirmed);
  const img = p.profiles[p.confirmed].image;
  assert.ok(img && img.alt && img.credit);
  assert.ok(require("fs").existsSync(require("path").join(__dirname, "..", img.src)), img.src);
});

test("Chaque photo de la galerie appartient à une catégorie connue", () => {
  for (const it of C.galerie.items) assert.ok(C.galerie.categories.includes(it.category), it.id);
});

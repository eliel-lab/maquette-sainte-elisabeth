/* Annonces, CEB, prêtres, boutique, Parole du jour et fêtes */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const { loadSite } = require("./helpers");

const { SE } = loadSite([
  "assets/js/core/liturgie.js", "assets/js/core/utils.js",
  "assets/js/content/site.js", "assets/js/content/mouvements.js", "assets/js/content/ceb.js",
  "assets/js/content/annonces.js", "assets/js/content/pretres.js", "assets/js/content/boutique.js",
  "assets/js/content/parole.js", "assets/js/components/proto.js", "assets/js/components/notify.js"
]);
const C = SE.content;
const isISO = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s));
const iso = (d) => SE.toISO(d);

test("Chaque annonce vise un groupe existant ; les réelles citent leur source, les exemples le disent", () => {
  const ids = new Set(SE.groups().map((g) => g.id));
  for (const a of C.annonces.items) {
    assert.ok(ids.has(a.group), a.id + " : groupe inconnu " + a.group);
    assert.ok(isISO(a.date), a.id);
    assert.ok(["real", "demo"].includes(a.kind), a.id);
    if (a.kind === "real") assert.match(a.source.url, /^https:\/\//, a.id);
    if (a.kind === "demo") assert.match(a.title + a.text, /exemple/i, a.id);
  }
  assert.equal(new Set(C.annonces.items.map((a) => a.id)).size, C.annonces.items.length, "identifiants uniques");
});

test("Les CEB d'exemple sont signalées et leurs informations restent à confirmer", () => {
  for (const c of C.ceb) {
    assert.ok(c.demo && /exemple/i.test(c.name), c.id);
    assert.equal(c.meeting, null);
  }
});

test("Les permanences renvoient à un prêtre connu et sont marquées comme exemples", () => {
  const ids = new Set(C.pretres.priests.map((p) => p.id));
  for (const s of C.pretres.slots) {
    assert.ok(ids.has(s.priest));
    assert.ok(s.day >= 1 && s.day <= 7);
    assert.match(s.start, /^\d{1,2} h \d{2}$/);
    assert.equal(s.demo, true);
  }
  assert.equal(C.pretres.priests.find((p) => p.id === "cure").name, "Père Jacques Assagou");
});

test("Boutique : chaque article a un prix, sauf les dons à montant libre", () => {
  for (const p of C.boutique.products) {
    assert.ok(C.boutique.categories.includes(p.category), p.id);
    if (p.freeAmount) assert.ok(p.suggestions.length && p.price === null, p.id);
    else assert.ok(Number.isInteger(p.price) && p.price > 0, p.id);
  }
});

test("La Parole du jour change chaque jour et revient dans le même ordre", () => {
  const d1 = new Date(2026, 11, 13), d2 = new Date(2026, 11, 14);
  assert.notEqual(SE.parole.forDate(d1).ref, SE.parole.forDate(d2).ref);
  assert.equal(SE.parole.forDate(d1).ref, SE.parole.forDate(new Date(2026, 11, 13, 22, 0)).ref);
  const later = new Date(2026, 11, 13 + C.parole.verses.length);
  assert.equal(SE.parole.forDate(later).ref, SE.parole.forDate(d1).ref);
});

test("Les notifications se déclarent indisponibles hors navigateur", () => {
  assert.equal(SE.notify.state(), "unsupported");
});

test("Fêtes mobiles 2027 calculées depuis Pâques (28 mars 2027)", () => {
  const f = Object.fromEntries(SE.feasts(2027).map((x) => [x.name, iso(x.date)]));
  assert.equal(f["Mercredi des Cendres"], "2027-02-10");
  assert.equal(f["Pâques, Résurrection du Seigneur"], "2027-03-28");
  assert.equal(f["Ascension du Seigneur"], "2027-05-06");
  assert.equal(f["Pentecôte"], "2027-05-16");
  assert.equal(f["1er dimanche de l'Avent"], "2027-11-28");
  assert.equal(f["Le Christ, Roi de l'univers"], "2027-11-21");
});

test("Les prochaines fêtes partent d'aujourd'hui et passent l'année", () => {
  const next = SE.upcomingFeasts(new Date(2026, 11, 13), 3);
  assert.equal(iso(next[0].date), "2026-12-25");
  assert.equal(next[0].days, 12);
  assert.equal(iso(next[1].date), "2027-01-01");
  assert.equal(SE.upcomingFeasts(new Date(2026, 11, 25), 1)[0].days, 0);
});

test("Administration de démonstration : les modifications s'appliquent aux contenus sans toucher l'original", () => {
  const data = {
    annonces: [
      { id: "p1", kind: "proto", status: "published", date: "2030-01-01", group: "paroisse", title: "Publiée", text: "Texte publié." },
      { id: "p2", kind: "proto", status: "pending", date: "2030-01-02", group: "colombes", title: "En attente", text: "Texte en attente." }
    ],
    presentations: { colombes: "Nouvelle présentation" },
    horaires: { "dominicales|0": "19 h 30" },
    slots: [{ priest: "cure", day: 1, start: "15 h 00", end: "17 h 00", type: "Confessions" }],
    absences: null,
    news: [{ id: "n1", kind: "proto", date: "2030-01-01", category: "Annonces", title: "Nouvelle", excerpt: "Résumé", body: ["Texte"] }],
    products: { bible: { price: 7000, hidden: false }, cierge: { hidden: true } },
    log: []
  };
  const an = SE.proto.view("annonces", C.annonces, data);
  assert.equal(an.items[0].id, "p1", "l'annonce publiée arrive en tête");
  assert.ok(!an.items.some((a) => a.id === "p2"), "une annonce en attente n'est pas publique");
  assert.equal(SE.proto.view("mouvements", C.mouvements, data).find((m) => m.id === "colombes").presentation, "Nouvelle présentation");
  const pr = SE.proto.view("pretres", C.pretres, data);
  assert.equal(pr.slots.length, 1);
  assert.equal(pr.absences.length, C.pretres.absences.length);
  const bq = SE.proto.view("boutique", C.boutique, data);
  assert.equal(bq.products.find((p) => p.id === "bible").price, 7000);
  assert.ok(!bq.products.some((p) => p.id === "cierge"));
  assert.equal(C.boutique.products.find((p) => p.id === "bible").price, 6000, "le contenu d'origine est intact");
  assert.equal(C.annonces.items.some((a) => a.id === "p1"), false);
});

test("Les autres saints ont une image présente, une fête, un récit et une source", () => {
  const fs = require("fs"), path = require("path");
  const { SE: S } = loadSite(["assets/js/core/utils.js", "assets/js/content/patronne.js"]);
  const list = S.content.patronne.autresSaints;
  assert.ok(list.length >= 3);
  for (const s of list) {
    assert.ok(fs.existsSync(path.join(__dirname, "..", s.image.src)), s.id + " : image absente");
    assert.ok(s.image.credit && s.feast && s.summary, s.id);
    assert.ok(s.life.length >= 1, s.id);
    assert.match(s.source.url, /^https:\/\//, s.id);
  }
});

test("Le menu mène aux Annonces et à la Vie paroissiale (mouvements, groupes de prière, CEB)", () => {
  const top = C.site.nav.filter((n) => !n.more).map((n) => n.href).join(" ");
  assert.ok(top.includes("annonces.html mouvements.html"), top);
  assert.ok(!top.includes("ceb.html"), "les CEB sont intégrées à la Vie paroissiale");
});

test("Chaque annonce a un thème connu et chaque mouvement un emblème", () => {
  for (const a of C.annonces.items) assert.ok(C.annonces.themes.includes(a.theme), a.id + " : thème inconnu");
  for (const m of C.mouvements) assert.ok(m.emblem, m.id + " : emblème manquant");
});

test("Le thème de l'année pastorale du diocèse est affiché sur l'accueil avec sa référence", () => {
  const theme = C.site.yearTheme;
  const home = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.ok(theme.text && theme.ref);
  assert.ok(home.includes(theme.text), "texte du thème absent de l'accueil");
  assert.ok(home.includes(theme.ref), "référence du thème absente de l'accueil");
});

test("Chaque famille de groupes a un bandeau cliquable relié à son tableau", () => {
  const html = fs.readFileSync(path.join(root, "mouvements.html"), "utf8");
  const ids = [...html.matchAll(/aria-expanded="false" aria-controls="(f-[\w-]+)"/g)].map((m) => m[1]);
  assert.ok(ids.length >= 5, "familles trouvées : " + ids.length);
  ids.forEach((id) => assert.ok(html.includes('id="' + id + '"'), id));
});

test("Administration : la fiche d'une CEB modifiée s'affiche, un champ vide reste à confirmer", () => {
  const data = { annonces: [], cebs: { "ceb-exemple-1": { quartier: "Quartier test", meeting: "" } } };
  const c = SE.proto.view("ceb", C.ceb, data).find((x) => x.id === "ceb-exemple-1");
  assert.equal(c.quartier, "Quartier test");
  assert.equal(c.meeting, null);
  assert.equal(C.ceb[0].quartier, null, "le contenu d'origine est intact");
});

test("Administration : six espaces séparés, la boutique n'est ouverte qu'au curé et à la boutique", () => {
  const html = fs.readFileSync(path.join(root, "responsables.html"), "utf8");
  const spaces = [...html.matchAll(/data-space="(\w+)"/g)].map((m) => m[1]);
  assert.deepEqual(spaces, ["cure", "secretariat", "boutique", "mouvement", "priere", "ceb"]);
  const js = fs.readFileSync(path.join(root, "assets/js/pages/responsables.js"), "utf8");
  assert.equal((js.match(/\["bou",/g) || []).length, 2);
});

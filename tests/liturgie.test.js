/* Calcul du temps liturgique (assets/js/core/liturgie.js) */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadSite } = require("./helpers");

const { SE } = loadSite(["assets/js/core/liturgie.js"]);
const season = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return SE.liturgicalSeason(new Date(y, m - 1, d)).id;
};

/* Dates de Pâques connues (calendrier grégorien) */
const EASTER = {
  2025: "2025-04-20", 2026: "2026-04-05", 2027: "2027-03-28",
  2028: "2028-04-16", 2029: "2029-04-01", 2030: "2030-04-21"
};
const shift = (iso, days) => {
  const [y, m, d] = iso.split("-").map(Number);
  const t = new Date(y, m - 1, d + days);
  return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
};

test("Pâques et le temps pascal tombent aux bonnes dates", () => {
  for (const iso of Object.values(EASTER)) {
    assert.equal(season(iso), "pascal", "Pâques " + iso);
    assert.equal(season(shift(iso, -1)), "semaine-sainte", "Samedi saint " + iso);
    assert.equal(season(shift(iso, 48)), "pascal", "veille de Pentecôte " + iso);
  }
});

test("Le Carême commence le mercredi des Cendres (Pâques − 46 jours)", () => {
  for (const iso of Object.values(EASTER)) {
    assert.equal(season(shift(iso, -46)), "careme", "Cendres " + iso);
    assert.equal(season(shift(iso, -47)), "ordinaire", "veille des Cendres " + iso);
  }
});

test("La Semaine sainte commence le dimanche des Rameaux (Pâques − 7 jours)", () => {
  for (const iso of Object.values(EASTER)) {
    assert.equal(season(shift(iso, -7)), "semaine-sainte");
    assert.equal(season(shift(iso, -8)), "careme");
  }
});

test("La Pentecôte (Pâques + 49 jours) est rouge, le lendemain revient au temps ordinaire", () => {
  for (const iso of Object.values(EASTER)) {
    assert.equal(season(shift(iso, 49)), "pentecote");
    assert.equal(season(shift(iso, 50)), "ordinaire");
  }
});

test("L'Avent commence le 4e dimanche avant Noël", () => {
  assert.equal(season("2025-11-29"), "ordinaire");
  assert.equal(season("2025-11-30"), "avent");
  assert.equal(season("2026-11-28"), "ordinaire");
  assert.equal(season("2026-11-29"), "avent");
  assert.equal(season("2027-11-28"), "avent");
  assert.equal(season("2026-12-24"), "avent");
});

test("Le temps de Noël va de Noël au Baptême du Seigneur", () => {
  assert.equal(season("2026-12-25"), "noel");
  assert.equal(season("2027-01-01"), "noel");
  assert.equal(season("2027-01-10"), "noel");      // Baptême du Seigneur 2027
  assert.equal(season("2027-01-11"), "ordinaire");
});

test("Chaque temps a un libellé et une couleur liturgique", () => {
  const colors = new Set(["violet", "blanc", "vert", "rouge"]);
  for (const iso of ["2026-12-01", "2026-12-25", "2027-02-01", "2027-03-01", "2027-03-25", "2027-04-10", "2027-05-16"]) {
    const [y, m, d] = iso.split("-").map(Number);
    const s = SE.liturgicalSeason(new Date(y, m - 1, d));
    assert.ok(s.label.length > 3, iso);
    assert.ok(colors.has(s.color), iso + " : " + s.color);
  }
});

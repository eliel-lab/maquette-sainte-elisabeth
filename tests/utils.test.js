/* Outils partagés (assets/js/core/utils.js) */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadSite } = require("./helpers");

const { SE } = loadSite(["assets/js/core/utils.js"]);

test("esc protège contre l'injection de HTML", () => {
  assert.equal(SE.esc('<script>alert("x")</script>'), "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
  assert.equal(SE.esc("l'église & le presbytère"), "l&#39;église &amp; le presbytère");
  assert.equal(SE.esc(null), "");
  assert.equal(SE.esc(undefined), "");
});

test("val affiche la mention « à confirmer » pour une information absente", () => {
  assert.match(SE.val(null), /INFORMATION À CONFIRMER PAR LA PAROISSE/);
  assert.match(SE.val(""), /INFORMATION À CONFIRMER PAR LA PAROISSE/);
  assert.equal(SE.val("19 h 00"), "19 h 00");
  assert.equal(SE.val("<b>"), "&lt;b&gt;");
});

test("Les dates sont affichées en français", () => {
  assert.equal(SE.formatDate("2026-11-14"), "14 novembre 2026");
  assert.equal(SE.formatDate("2027-01-01"), "1 janvier 2027");
  assert.equal(SE.monthShort("2026-12-05"), "déc.");
  assert.equal(SE.toISO(new Date(2026, 0, 5)), "2026-01-05");
});

test("La couche d'accès aux données renvoie les contenus", async () => {
  SE.content.essai = { ok: true };
  assert.deepEqual(await SE.store.get("essai"), { ok: true });
});

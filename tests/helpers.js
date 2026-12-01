/* Charge les scripts du site (écrits pour le navigateur) dans Node, pour les tester. */
"use strict";
const path = require("path");
const fs = require("fs");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");

/* Crée un environnement minimal (window, document) et y exécute les scripts demandés */
function loadSite(scripts) {
  const attrs = {};
  const sandbox = {
    window: {},
    document: {
      documentElement: { setAttribute: (k, v) => { attrs[k] = v; } },
      querySelector: () => null,
      querySelectorAll: () => []
    },
    console
  };
  sandbox.window.document = sandbox.document;
  vm.createContext(sandbox);
  for (const s of scripts) {
    const code = fs.readFileSync(path.join(ROOT, s), "utf8");
    vm.runInContext(code, sandbox, { filename: s });
  }
  return { SE: sandbox.window.SE, attrs };
}

/* Pages publiées (générées) et modèles */
function generatedPages() {
  return fs.readdirSync(path.join(ROOT, "templates")).filter((f) => f.endsWith(".html"));
}

function readRoot(file) {
  return fs.readFileSync(path.join(ROOT, file), "utf8");
}

module.exports = { ROOT, loadSite, generatedPages, readRoot };

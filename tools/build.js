/* ==========================================================================
   Génération des pages (pré-rendu), sans dépendance.

   Pourquoi : les contenus (horaires, actualités, mouvements…) sont insérés par
   JavaScript. Les moteurs de recherche et les aperçus de liens (WhatsApp,
   Facebook) lisent mal ce type de page. Ce script ouvre chaque modèle de
   templates/ dans un navigateur sans fenêtre (Edge ou Chrome), attend que le
   JavaScript ait tout affiché, puis enregistre le HTML complet à la racine.
   Le JavaScript reste chargé : il réaffiche les mêmes contenus et rend la page
   interactive (menu, filtres, galerie, calendrier…).

   Usage : node tools/build.js
   Navigateur : détecté automatiquement, ou indiqué par la variable CHROME_PATH.
   À relancer après toute modification de templates/ ou de assets/js/content/.
   ========================================================================== */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");
const { createServer } = require("./serve");

const root = path.resolve(__dirname, "..");
const templatesDir = path.join(root, "templates");

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, "Google\\Chrome\\Application\\chrome.exe"),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/microsoft-edge"
  ].filter(Boolean);
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) throw new Error("Aucun navigateur Edge ou Chrome trouvé. Indiquez son chemin dans la variable CHROME_PATH.");
  return found;
}

function dumpDom(browser, url, profileDir) {
  return new Promise((resolve, reject) => {
    const args = [
      "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
      "--disable-extensions", "--user-data-dir=" + profileDir,
      "--virtual-time-budget=8000", "--dump-dom", url
    ];
    const child = spawn(browser, args, { windowsHide: true });
    let out = "";
    child.stdout.setEncoding("utf8");
    child.stdout.on("data", (d) => { out += d; });
    child.on("error", reject);
    child.on("close", (code) => (out.trim() ? resolve(out) : reject(new Error("Rendu vide pour " + url + " (code " + code + ")"))));
  });
}

function clean(html, page) {
  let s = html.trim();
  // Éléments créés à l'exécution (fenêtres de galerie et d'article) : recréés par le JavaScript
  s = s.replace(/<dialog\b[\s\S]*?<\/dialog>/g, "");
  // Valeurs calculées pour l'écran du navigateur de génération
  s = s.replace(/<html([^>]*?)\sstyle="[^"]*"/, "<html$1");
  s = s.replace(/<body([^>]*?)\sclass="nav-open"/, "<body$1");
  if (!/^<!doctype html>/i.test(s)) s = "<!DOCTYPE html>\n" + s;
  s = s.replace(/^<!DOCTYPE html>/i, "<!DOCTYPE html>\n<!-- Fichier généré par tools/build.js à partir de templates/" + page +
    ". Ne pas modifier ici : modifiez le modèle ou les contenus, puis relancez la génération. -->");
  return s + "\n";
}

async function main() {
  const browser = findBrowser();
  const pages = fs.readdirSync(templatesDir).filter((f) => f.endsWith(".html"));
  const server = createServer();
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "build-paroisse-"));
  console.log("Navigateur : " + browser);
  let failures = 0;
  try {
    for (const page of pages) {
      const url = "http://127.0.0.1:" + port + "/__src/" + page;
      try {
        const html = clean(await dumpDom(browser, url, profileDir), page);
        // Contrôle : l'en-tête et le pied de page doivent avoir été affichés
        if (!html.includes('class="site-header"') || !html.includes('class="site-footer"')) {
          throw new Error("en-tête ou pied de page absent : le JavaScript ne s'est pas exécuté");
        }
        fs.writeFileSync(path.join(root, page), html);
        console.log("  ✓ " + page + " (" + Math.round(html.length / 1024) + " Ko)");
      } catch (e) {
        failures++;
        console.error("  ✗ " + page + " : " + e.message);
      }
    }
  } finally {
    server.close();
    fs.rmSync(profileDir, { recursive: true, force: true });
  }
  if (failures) { console.error(failures + " page(s) en échec."); process.exit(1); }
  console.log(pages.length + " pages générées.");
}

main().catch((e) => { console.error(e.message); process.exit(1); });

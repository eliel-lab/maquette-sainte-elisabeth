/* Petit serveur statique local, sans dépendance (Node.js ≥ 18).
   Usage : node tools/serve.js [port]   → http://localhost:5500

   - Les adresses normales servent le site généré (pages à la racine).
   - Les adresses /__src/… servent les modèles de templates/ avant génération,
     pour prévisualiser une modification sans relancer tools/build.js.
     Ex. : http://localhost:5500/__src/index.html */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const { expand } = require("./includes");

const root = path.resolve(__dirname, "..");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8"
};

function resolve(urlPath) {
  if (urlPath.startsWith("/__src/")) {
    const rest = urlPath.slice("/__src/".length);
    // Les pages viennent de templates/, tout le reste (assets…) de la racine
    return rest.endsWith(".html") ? path.join(root, "templates", rest) : path.join(root, rest);
  }
  return path.join(root, urlPath);
}

function createServer() {
  return http.createServer((req, res) => {
    let urlPath = decodeURIComponent(req.url.split("?")[0]);
    if (urlPath.endsWith("/")) urlPath += "index.html";
    const file = resolve(urlPath);
    if (!file.startsWith(root)) { res.writeHead(403); return res.end("Interdit"); }
    fs.readFile(file, (err, data) => {
      if (err) {
        fs.readFile(path.join(root, "404.html"), (e2, page) => {
          res.writeHead(404, { "Content-Type": types[".html"] });
          res.end(e2 ? "Page introuvable" : page);
        });
        return;
      }
      /* Modèles : on remplace les lignes <!--#include … --> par les blocs communs */
      if (urlPath.startsWith("/__src/") && file.endsWith(".html")) {
        try {
          data = expand(data.toString("utf8"), path.basename(file));
        } catch (e) {
          res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
          return res.end(e.message);
        }
      }
      res.writeHead(200, { "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache" });
      res.end(data);
    });
  });
}

module.exports = { createServer };

if (require.main === module) {
  const port = Number(process.argv[2]) || 5500;
  createServer().listen(port, () => console.log(`Maquette disponible sur http://localhost:${port}`));
}

# Maquette — Site web de la Paroisse Sainte-Élisabeth de Yopougon Ananeraie

> ⚠️ **Maquette de démonstration NON OFFICIELLE.** Ce site n'est ni administré, ni approuvé, ni validé par la paroisse.
> Il sert de support de présentation au curé et au conseil paroissial.

*« Une maquette pour convaincre aujourd'hui, un site officiel administrable pour accompagner la paroisse demain. »*

## Lancer la maquette en local

**Option 1 — sans rien installer :** double-cliquez sur `index.html`. Tout fonctionne hors serveur (seules les polices Google et la carte demandent Internet).

**Option 2 — serveur local (recommandé pour une démonstration) :** avec Node.js installé :

```powershell
node tools/serve.js
```

Puis ouvrez <http://localhost:5500>.

## Pages

| Page | Fichier | Contenu |
|---|---|---|
| Accueil | `index.html` | Héros, slogan, horaires rapides, bienvenue, actualités, agenda, mouvements, sainte patronne, galerie, contact |
| Notre paroisse | `paroisse.html` | Identité, mission/vision, histoire, chronologie, organisation, communauté |
| Sainte Élisabeth | `sainte-elisabeth.html` | Sainte Élisabeth, mère de Jean-Baptiste (patronne confirmée) : récit d'après Luc 1, chronologie, valeurs, « l'exemple aujourd'hui » |
| Horaires & sacrements | `horaires.html` | Messes, confessions, adoration, 5 sacrements, infos pratiques |
| Vie paroissiale | `mouvements.html` | 7 fiches de mouvements avec filtres et indicateur de fiabilité |
| Actualités | `actualites.html` | Article à la une, filtres par catégorie, lecture en fenêtre, calendrier mensuel |
| Galerie | `galerie.html` | 6 catégories, filtres, affichage agrandi (clavier + balayage tactile) |
| Contact | `contact.html` | Coordonnées, formulaire de démonstration validé, carte chargée à la demande |
| La proposition | `proposition.html` | Explication de la démarche et de la future administration (sans tarifs) |
| 404 | `404.html` | Page d'erreur (utilisée automatiquement par GitHub Pages) |

## Structure du code

```
templates/                     ★ PAGES SOURCES (à modifier) : index.html … 404.html
index.html … 404.html          Pages GÉNÉRÉES par tools/build.js (ne pas modifier à la main)
assets/
  css/
    tokens.css                 Couleurs, typographie, espacements (identité visuelle)
    base.css                   Reset, typographie, grilles, animations
    components.css             En-tête, boutons, cartes, formulaires, lightbox, pied de page
    pages.css                  Sections propres à chaque page
  js/
    core/                      icons.js (icônes), utils.js (outils + couche d'accès aux données), art.js (illustrations)
    content/                   ★ TOUS LES CONTENUS : site, horaires, paroisse, patronne, mouvements, actualités, galerie
    components/                layout.js, cards.js, gallery.js, calendar.js, groups.js, motion.js
    pages/                     Un script par page
  img/                         favicon (et futures photos)
docs/
  RECHERCHE.md                 Dossier de recherche avec sources et niveaux de fiabilité
  ARCHITECTURE-ADMIN.md        Plan d'évolution vers le site administrable (phase 2)
tools/serve.js                 Serveur local sans dépendance
tools/build.js                 Génération des pages (pré-rendu)
tools/includes.js              En-tête HTML et scripts communs, écrits une seule fois
tests/                         Tests automatiques (node --test)
assets/fonts/                  Polices hébergées sur le site (licence OFL jointe)
.github/workflows/             Vérification automatique sur GitHub
```

### Pages générées à l'avance (référencement et aperçus de liens)

Les contenus sont affichés par JavaScript. Pour que Google et les aperçus de liens (WhatsApp, Facebook) voient tout le texte, chaque page est **générée à l'avance** : `tools/build.js` ouvre les modèles de `templates/` dans Edge ou Chrome sans fenêtre, attend l'affichage complet et enregistre le HTML final à la racine. Le JavaScript reste chargé et rend la page interactive.

**Après toute modification** de `templates/` ou de `assets/js/content/`, relancez :

```powershell
node tools/build.js
```

Aucune dépendance n'est installée. Le navigateur est détecté automatiquement ; sinon, indiquez son chemin dans la variable `CHROME_PATH`. Pour prévisualiser un modèle sans régénérer : `http://localhost:5500/__src/index.html`.

### Parties communes des pages

Dans `templates/`, les lignes `<!--#include head title="…" description="…" -->`, `body-start`, `body-end` et `scripts-core` sont remplacées par les blocs définis **une seule fois** dans `tools/includes.js` (métadonnées, aperçus de partage, polices, feuilles de style, scripts communs). Pour changer une feuille de style ou ajouter une balise sur toutes les pages, on modifie ce seul fichier.

### Tests

```powershell
node --test
```

Les tests vérifient le calcul du temps liturgique (sur plusieurs années), les outils (échappement du HTML, dates), la cohérence des contenus (sources des informations vérifiées, actualités fictives signalées, formats d'horaires) et chaque page publiée (titre unique, textes alternatifs des images, liens et ancres, aperçus de partage, aucune ressource chargée depuis Google). Ils tournent aussi automatiquement sur GitHub à chaque envoi (`.github/workflows/verification.yml`).

**Avant de publier** : `node tools/build.js`, puis `node --test`.

### Modifier un contenu

Tous les textes, horaires, coordonnées et listes sont dans `assets/js/content/`. Exemple pour publier un horaire :

```js
// assets/js/content/horaires.js
{ label: "Dimanche — 1re messe", time: "7h00" }   // au lieu de time: null
```

Toute valeur à `null` s'affiche automatiquement **[INFORMATION À CONFIRMER PAR LA PAROISSE]**.

Pour ajouter une vraie photo : placez-la dans `assets/img/galerie/` et renseignez `src` dans `content/galerie.js`.

La patronne est fixée par `confirmed: "visitation"` dans `content/patronne.js` (sainte Élisabeth, mère de Jean-Baptiste).

### Préparé pour une base de données

Les pages ne lisent jamais les fichiers de contenu directement : elles passent par `SE.store.get("clé")` (`assets/js/core/utils.js`), qui renvoie une promesse. En phase 2, il suffira de remplacer cette fonction par un appel à l'API (`fetch("/api/clé")`) sans modifier les pages.

## Publier la démonstration sur GitHub Pages

1. Créez un compte sur <https://github.com> puis un dépôt (ex. `maquette-sainte-elisabeth`). Un dépôt **privé** nécessite un abonnement payant pour Pages ; un dépôt public est gratuit — la maquette ne contient aucune donnée sensible.
2. Dans ce dossier :
   ```powershell
   git init
   ```
   ```powershell
   git add .
   ```
   ```powershell
   git commit -m "Maquette du site de la paroisse Sainte-Élisabeth"
   ```
   ```powershell
   git branch -M main
   ```
   ```powershell
   git remote add origin https://github.com/VOTRE-COMPTE/maquette-sainte-elisabeth.git
   ```
   ```powershell
   git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Source : Deploy from a branch → Branch : `main` / `(root)` → Save**.
4. Après une à deux minutes, le site est en ligne à `https://VOTRE-COMPTE.github.io/maquette-sainte-elisabeth/`.

Le fichier `.nojekyll` est déjà présent (publication telle quelle). Les pages portent `noindex` : la maquette ne sera pas référencée par les moteurs de recherche tant que la paroisse ne l'a pas validée.

## Technologies

HTML5, CSS3 (variables, grilles, `clamp()`), JavaScript natif (ES5+, sans framework ni dépendance), SVG. Polices : Literata (titres et texte, conçue pour la lecture) et Figtree (interface), hébergées sur le site (`assets/fonts/`, sous-ensembles latin, licence SIL OFL jointe) : aucune requête vers un service tiers.

## Accessibilité et qualité

- Mobile-first, testé à 375 px, 768 px, 1200 px et 1440 px, sans défilement horizontal.
- Lien d'évitement, navigation clavier (menu, onglets, galerie, calendrier), `aria-*`, contrastes élevés.
- Animations désactivées si l'utilisateur a demandé à réduire les mouvements.
- Tout contenu inséré passe par une fonction d'échappement HTML.
- Carte Google chargée seulement sur demande (vie privée, performance).

## Image de la sainte patronne et palette

- **Image :** Mariotto Albertinelli, *La Visitation* (1503), Galerie des Offices, Florence — **domaine public**, fichier `assets/img/visitation-albertinelli.jpg` issu de [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Albertinelli_-_Visitazione_(nella_predella_Episodi_dell%E2%80%99Infanzia_di_Cristo),_1503,_1890_n.1587_(cropped).jpg). Choisie parce qu'elle montre sainte Élisabeth en robe verte et voile blanc, comme la Visitation utilisée en photo de profil par la page Facebook de la paroisse (œuvre vénitienne non identifiée en haute définition).
- **Direction « Lumière de la Visitation »** (`assets/css/tokens.css`) : fond crème, bleu marial, or, grands cadres arrondis (12, 16 et 24 px) et animations légères (`assets/js/components/motion.js`). La couleur principale suit automatiquement le temps liturgique (`assets/js/core/liturgie.js`, calcul à partir de la date de Pâques) : violet pendant l'Avent et le Carême, or à Noël et au temps pascal, rouge à la Semaine sainte et à la Pentecôte, vert au temps ordinaire.

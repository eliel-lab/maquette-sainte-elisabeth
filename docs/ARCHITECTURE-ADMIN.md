# Phase 2 — Vers un site officiel administrable

> Ce document décrit l'évolution prévue **si la paroisse accepte la proposition**.
> Rien de ce qui suit n'est développé dans la maquette actuelle : pas de backend, pas d'authentification, pas de base de données, pas de fausse administration.

## 1. Principe

La maquette sépare déjà **contenus** (`assets/js/content/*.js`), **composants** et **pages**, et toutes les lectures passent par `SE.store.get(clé)`.
En phase 2, ces fichiers de contenu deviennent des tables d'une base de données, servies par une API, et éditées depuis un espace privé `/admin`.

```
Fidèles  ──►  Site public (pages actuelles)  ──►  API de lecture  ──►  Base de données
Responsables ──► /admin (connexion sécurisée) ──►  API d'écriture ──┘     + stockage des photos
```

## 2. Correspondance contenus → modèle de données

| Fichier actuel | Table / collection future | Champs principaux |
|---|---|---|
| `site.js` | `parametres` | nom, slogan, coordonnées, réseaux sociaux |
| `horaires.js` | `horaires`, `celebrations_exceptionnelles`, `sacrements` | libellé, jour, heure, période de validité |
| `paroisse.js` | `pages`, `chronologie`, `equipe` | titre, texte, ordre, photo, publié |
| `patronne.js` | `pages` | profil retenu, chapitres |
| `mouvements.js` | `mouvements`, `responsables_mouvement` | nom, présentation, mission, activités, contact autorisé, photo |
| `actualites.js` | `articles`, `evenements`, `categories` | titre, résumé, contenu, image, date, catégorie, statut (brouillon / en attente / publié / archivé) |
| `galerie.js` | `albums`, `photos` | titre, catégorie, fichier, autorisation de diffusion |
| — | `utilisateurs`, `roles`, `journal` | identité, rôle, actions horodatées |

## 3. Rôles et permissions

Chaque service a son espace séparé et n'accède qu'à ses rubriques.

| Action | Curé (administrateur) | Secrétariat | Boutique | Mouvement / groupe de prière / CEB |
|---|:-:|:-:|:-:|:-:|
| Publier / modifier / dépublier les actualités | ✔ | ✔ | — | — |
| Valider et publier les annonces | ✔ | ✔ | — | — |
| Proposer une annonce (validation requise) | ✔ | ✔ | — | ✔ (son groupe) |
| Horaires, célébrations exceptionnelles, permanences | ✔ | ✔ | — | — |
| Articles et prix de la boutique | ✔ | — | ✔ | — |
| Fiche du groupe | ✔ | — | — | ✔ (son groupe) |
| Galerie | ✔ | ✔ | — | — |
| Pages et coordonnées | ✔ | — | — | — |
| Comptes utilisateurs et journal complet | ✔ | — | — | — |

## 4. Sécurité (exigences de la version finale)

- Authentification sécurisée (mots de passe hachés avec un algorithme moderne type Argon2/bcrypt, double authentification recommandée pour l'administrateur).
- Contrôle d'accès vérifié **côté serveur** à chaque requête, selon le rôle.
- Requêtes paramétrées (protection contre les injections SQL), échappement systématique (XSS), jetons anti-CSRF, en-têtes de sécurité (CSP, HSTS).
- Limitation du nombre de tentatives de connexion et des envois de formulaire ; champ piège anti-robots déjà prévu dans le formulaire.
- Validation des fichiers téléversés (type, taille, suppression des métadonnées de localisation des photos).
- Sauvegardes automatiques régulières, testées, conservées hors du serveur.
- Journal des actions importantes (qui a publié, modifié, supprimé, quand).
- HTTPS obligatoire.

## 5. Propriété et autonomie de la paroisse

La paroisse est propriétaire de : son **nom de domaine**, son **hébergement**, ses **contenus**, ses **photographies autorisées**, ses **comptes administrateurs** et ses **données**.
Le prestataire ne dispose d'un accès de maintenance qu'avec l'autorisation de la paroisse, révocable à tout moment.

## 6. Options techniques envisageables

Le choix final se fera avec la paroisse selon le budget et les compétences disponibles sur place :

1. **CMS sans serveur (headless)** relié au site statique actuel — hébergement très économique, interface d'édition prête à l'emploi.
2. **Application sur mesure** (API + base de données + `/admin`) — contrôle total des rôles et des circuits de validation.
3. **CMS classique** (type WordPress) en réutilisant l'identité visuelle et la structure des pages.

Dans tous les cas, la livraison comprendra : formation des responsables, remise des accès, documentation d'utilisation.

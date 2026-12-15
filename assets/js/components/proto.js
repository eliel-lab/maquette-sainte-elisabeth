/* ==========================================================================
   PROTOTYPE d'administration — couche de données.

   Les modifications faites dans l'administration de démonstration sont
   enregistrées UNIQUEMENT dans ce navigateur (localStorage) : pas de compte,
   pas de serveur, pas de sécurité. Elles s'appliquent aux contenus au moment
   où les pages les demandent via SE.store.get(), exactement là où la version
   réelle interrogera l'API du serveur.
   ========================================================================== */
(function (SE) {
  "use strict";

  var KEY = "se-prototype-admin";
  var SESSION = "se-prototype-session";

  function empty() {
    return { annonces: [], presentations: {}, cebs: {}, horaires: {}, slots: null, absences: null, news: [], products: {}, log: [] };
  }
  function read() {
    try {
      var d = JSON.parse(window.localStorage.getItem(KEY));
      if (!d) return empty();
      var e = empty();
      Object.keys(e).forEach(function (k) { if (d[k] === undefined) d[k] = e[k]; });
      return d;
    } catch (err) { return empty(); }
  }
  function write(d) { try { window.localStorage.setItem(KEY, JSON.stringify(d)); } catch (err) { /* stockage indisponible */ } }
  function clone(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }
  function uid(prefix) { return prefix + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function byDateDesc(a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; }

  /* Groupes qui publient des annonces : la paroisse, les mouvements, les CEB */
  SE.groups = function () {
    var list = [{ id: "paroisse", label: "Toute la paroisse", type: "paroisse" }];
    (SE.content.mouvements || []).forEach(function (m) { list.push({ id: m.id, label: m.short || m.name, type: "mouvement" }); });
    (SE.content.ceb || []).forEach(function (c) { list.push({ id: c.id, label: c.name, type: "ceb" }); });
    return list;
  };
  SE.groupLabel = function (id) {
    var g = SE.groups().filter(function (x) { return x.id === id; })[0];
    return g ? g.label : id;
  };

  /* Applique les modifications du prototype à un contenu (sans modifier l'original).
     `data` est facultatif (utilisé par les tests). */
  function view(key, base, data) {
    var d = data || read();
    if (base == null) return base;
    var out = clone(base);
    if (key === "annonces") {
      out.items = d.annonces.filter(function (a) { return a.status === "published"; }).concat(out.items).sort(byDateDesc);
    } else if (key === "actualites") {
      out.articles = d.news.concat(out.articles);
    } else if (key === "horaires") {
      out.groups.forEach(function (g) {
        var changed = false;
        g.rows.forEach(function (r, i) {
          var k = g.id + "|" + i;
          if (Object.prototype.hasOwnProperty.call(d.horaires, k)) { r.time = d.horaires[k]; changed = true; }
        });
        if (changed) { g.source = "Horaires modifiés depuis l'administration (démonstration)."; g.summary = null; }
      });
    } else if (key === "pretres") {
      if (d.slots) out.slots = d.slots;
      if (d.absences) out.absences = d.absences;
    } else if (key === "boutique") {
      out.products = out.products.filter(function (p) { return !(d.products[p.id] && d.products[p.id].hidden); }).map(function (p) {
        var o = d.products[p.id];
        if (o && o.price != null && !p.freeAmount) p.price = o.price;
        return p;
      });
    } else if (key === "ceb") {
      out.forEach(function (c) {
        var o = (d.cebs || {})[c.id];
        if (o) { c.quartier = o.quartier || null; c.meeting = o.meeting || null; }
      });
    } else if (key === "mouvements") {
      out.forEach(function (m) { if (d.presentations[m.id]) m.presentation = d.presentations[m.id]; });
    }
    return out;
  }

  /* La couche d'accès aux données passe désormais par le prototype */
  SE.store.get = function (key) { return Promise.resolve(view(key, SE.content[key])); };

  function save(d, who, what) {
    d.log.unshift({ at: new Date().toISOString(), who: who, what: what });
    d.log = d.log.slice(0, 30);
    write(d);
  }

  SE.proto = {
    view: view,
    data: read,

    /* Session de démonstration (aucune authentification réelle) */
    session: function () { try { return JSON.parse(window.sessionStorage.getItem(SESSION)); } catch (e) { return null; } },
    login: function (s) { try { window.sessionStorage.setItem(SESSION, JSON.stringify(s)); } catch (e) { /* rien */ } },
    logout: function () { try { window.sessionStorage.removeItem(SESSION); } catch (e) { /* rien */ } },

    /* Annonces : publiées directement par le secrétariat, en attente pour un groupe */
    addAnnonce: function (a, who, direct) {
      var d = read();
      var item = {
        id: uid("proto"), kind: "proto", status: direct ? "published" : "pending",
        date: a.date, group: a.group, theme: a.theme || null, title: String(a.title).slice(0, 140), text: String(a.text).slice(0, 1500)
      };
      d.annonces.unshift(item);
      save(d, who, (direct ? "Annonce publiée : " : "Annonce proposée : ") + item.title);
      return item;
    },
    setAnnonceStatus: function (id, status, who) {
      var d = read();
      d.annonces.forEach(function (a) { if (a.id === id) { a.status = status; save(d, who, (status === "published" ? "Annonce validée : " : "Annonce refusée : ") + a.title); } });
    },
    removeAnnonce: function (id, who) {
      var d = read();
      var a = d.annonces.filter(function (x) { return x.id === id; })[0];
      d.annonces = d.annonces.filter(function (x) { return x.id !== id; });
      if (a) save(d, who, "Annonce retirée : " + a.title);
    },

    setPresentation: function (groupId, text, who) {
      var d = read();
      if (text) d.presentations[groupId] = String(text).slice(0, 1500);
      else delete d.presentations[groupId];
      save(d, who, "Présentation modifiée : " + SE.groupLabel(groupId));
    },

    setCeb: function (id, fiche, who) {
      var d = read();
      d.cebs[id] = { quartier: String(fiche.quartier || "").slice(0, 80), meeting: String(fiche.meeting || "").slice(0, 80) };
      save(d, who, "Fiche modifiée : " + SE.groupLabel(id));
    },

    setHoraires: function (groupId, times, who) {
      var d = read();
      Object.keys(times).forEach(function (i) { d.horaires[groupId + "|" + i] = times[i]; });
      save(d, who, "Horaires modifiés : " + groupId);
    },
    resetHoraires: function (who) { var d = read(); d.horaires = {}; save(d, who, "Horaires d'origine rétablis"); },

    setSlots: function (slots, who, what) { var d = read(); d.slots = slots; save(d, who, what); },
    setAbsences: function (abs, who, what) { var d = read(); d.absences = abs; save(d, who, what); },

    addNews: function (n, who) {
      var d = read();
      var item = { id: uid("admin"), kind: "proto", date: n.date, category: n.category, title: String(n.title).slice(0, 140), excerpt: String(n.excerpt).slice(0, 300), body: [String(n.text).slice(0, 3000)] };
      d.news.unshift(item);
      save(d, who, "Actualité publiée : " + item.title);
    },
    removeNews: function (id, who) {
      var d = read();
      d.news = d.news.filter(function (x) { return x.id !== id; });
      save(d, who, "Actualité retirée");
    },

    setProducts: function (products, who) { var d = read(); d.products = products; save(d, who, "Boutique mise à jour"); },

    reset: function () { try { window.localStorage.removeItem(KEY); window.localStorage.removeItem("se-prototype-responsables"); } catch (e) { /* rien */ } }
  };
})(window.SE);

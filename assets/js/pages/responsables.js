/* ==========================================================================
   Page « Administration » — PROTOTYPE DE DÉMONSTRATION.
   Connexion simulée (aucun mot de passe). Chaque service a son propre espace
   et n'y voit que ses rubriques (voir SPACES) : curé, secrétariat, boutique,
   mouvements, groupes de prière, CEB.
   Lien direct vers un espace : responsables.html?espace=boutique
   Toutes les données restent dans ce navigateur (voir components/proto.js).
   ========================================================================== */
(function (SE) {
  "use strict";

  var P = SE.proto;
  var root = SE.$("#admin");
  var DAYS = ["", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
  var SLOT_TYPES = ["Accueil et rendez-vous", "Confessions", "Accompagnement spirituel"];

  /* Les espaces, séparés. kind : type de groupe à choisir avant d'entrer. */
  var SPACES = {
    cure: { name: "Curé", full: "Curé — administrateur principal", icon: "cross", text: "Voit tous les espaces et le journal complet.",
      tabs: [["dash", "Tableau de bord"], ["ann", "Annonces"], ["hor", "Horaires"], ["pre", "Prêtres"], ["act", "Actualités"], ["bou", "Boutique"], ["mvt", "Mouvements"]] },
    secretariat: { name: "Secrétariat", full: "Secrétariat paroissial", icon: "edit", text: "Annonces à valider, horaires, prêtres et actualités.",
      tabs: [["dash", "Tableau de bord"], ["ann", "Annonces"], ["hor", "Horaires"], ["pre", "Prêtres"], ["act", "Actualités"]] },
    boutique: { name: "Boutique", full: "Boutique paroissiale", icon: "book", text: "Articles, prix et mise en vente.",
      tabs: [["bou", "Articles et prix"], ["hist", "Historique"]] },
    mouvement: { name: "Mouvement", full: "Mouvement", icon: "users", text: "La fiche et les annonces de son mouvement.", kind: "mouvement", pick: "Mon mouvement",
      tabs: [["grp", "Mon mouvement"], ["hist", "Historique"]] },
    priere: { name: "Groupe de prière", full: "Groupe de prière", icon: "flame", text: "La fiche et les annonces de son groupe de prière.", kind: "priere", pick: "Mon groupe de prière",
      tabs: [["grp", "Mon groupe de prière"], ["hist", "Historique"]] },
    ceb: { name: "CEB", full: "CEB", icon: "church", text: "La fiche et les annonces de sa communauté.", kind: "ceb", pick: "Ma CEB",
      tabs: [["grp", "Ma CEB"], ["hist", "Historique"]] }
  };

  function groupsOf(kind) {
    if (kind === "ceb") return (SE.content.ceb || []).map(function (c) { return { id: c.id, label: c.name }; });
    return SE.content.mouvements.filter(function (m) {
      return m.id !== "ceb" && (m.category === "Prière" ? "priere" : "mouvement") === kind;
    }).map(function (m) { return { id: m.id, label: m.short || m.name }; });
  }
  function validSession(s) {
    if (!s || !SPACES[s.role]) return null;
    var kind = SPACES[s.role].kind;
    if (kind && !groupsOf(kind).some(function (g) { return g.id === s.group; })) return null;
    return s;
  }

  var session = validSession(P.session());
  var tab = null;

  function live(msg) { SE.$("#admin-live").textContent = msg; }
  function who() { return SPACES[session.role].kind ? SE.groupLabel(session.group) : SPACES[session.role].name; }
  function opt(value, label, sel) { return '<option value="' + SE.esc(value) + '"' + (sel ? " selected" : "") + ">" + SE.esc(label) + "</option>"; }
  function field(id, label, control, hint) {
    return '<div class="field"><label for="' + id + '">' + label + (hint ? " <small>" + hint + "</small>" : "") + "</label>" + control +
      '<span class="field__error" id="e-' + id + '"></span></div>';
  }
  function input(id, type, value, attrs) { return '<input id="' + id + '" name="' + id + '" type="' + type + '" value="' + SE.esc(value || "") + '" ' + (attrs || "") + ' aria-describedby="e-' + id + '">'; }
  function textarea(id, value, attrs) { return '<textarea id="' + id + '" name="' + id + '" ' + (attrs || "") + ' aria-describedby="e-' + id + '">' + SE.esc(value || "") + "</textarea>"; }
  function err(form, id, msg) {
    var el = SE.$("#" + id, form), e = SE.$("#e-" + id, form);
    if (msg) { el.setAttribute("aria-invalid", "true"); e.textContent = msg; return false; }
    el.removeAttribute("aria-invalid"); e.textContent = ""; return true;
  }
  /* Vérifie une liste de règles [id, condition, message] ; met le focus sur la première erreur */
  function check(form, rules) {
    var first = null;
    rules.forEach(function (r) { if (!err(form, r[0], r[1] ? "" : r[2]) && !first) first = SE.$("#" + r[0], form); });
    if (first) first.focus();
    return !first;
  }
  function groupOptions(selected, withParish) {
    var g = SE.groups();
    return (withParish ? '<optgroup label="Paroisse">' + opt("paroisse", "Annonce générale", selected === "paroisse") + "</optgroup>" : "") +
      '<optgroup label="Mouvements et services">' + g.filter(function (x) { return x.type === "mouvement"; }).map(function (x) { return opt(x.id, x.label, x.id === selected); }).join("") + "</optgroup>" +
      '<optgroup label="CEB">' + g.filter(function (x) { return x.type === "ceb"; }).map(function (x) { return opt(x.id, x.label, x.id === selected); }).join("") + "</optgroup>";
  }
  /* « 9:00 », « 9h », « 09 h 00 » → « 9 h 00 » ; null si invalide */
  function normTime(v) {
    var m = /^\s*(\d{1,2})\s*(?:h|:)\s*(\d{2})?\s*$/i.exec(v);
    if (!m || +m[1] > 23 || +(m[2] || 0) > 59) return null;
    return +m[1] + " h " + (m[2] || "00");
  }
  function minutes(t) { var m = /(\d+) h (\d+)/.exec(t); return m ? +m[1] * 60 + +m[2] : 0; }
  function stamp(iso) {
    var d = new Date(iso);
    return SE.formatDate(SE.toISO(d)) + ", " + d.getHours() + " h " + String(d.getMinutes()).padStart(2, "0");
  }
  var STATUS = { pending: "En attente de validation", published: "Publiée", refused: "Refusée" };

  /* ------------------------------------------------- Choix de l'espace */
  function enter(role, group) {
    session = { role: role, group: group || null };
    P.login(session);
    tab = null;
    render();
    var h = SE.$(".admin-bar strong");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus(); }
  }

  function renderLogin() {
    root.innerHTML = '<h2 class="title-md">Choisissez votre espace <span class="demo-tag">démonstration</span></h2>' +
      '<p class="admin-note">Chaque service a son administration séparée. Dans la version officielle, chaque personne a son identifiant et son mot de passe, et n\'entre que dans son espace.</p>' +
      '<ul class="admin-spaces">' + Object.keys(SPACES).map(function (k) {
        var s = SPACES[k];
        return '<li><button type="button" class="ann-group" data-space="' + k + '">' + SE.ui.emblem(s.icon) +
          '<span class="ann-group__text"><span class="ann-group__name">' + s.name + '</span><span class="ann-group__kind">' + s.text + "</span></span></button></li>";
      }).join("") + "</ul>";
  }

  /* Espaces de groupe : on choisit d'abord son mouvement, son groupe de prière ou sa CEB */
  function renderPick(role) {
    var s = SPACES[role];
    root.innerHTML = '<form class="form card admin-login" id="a-login" novalidate><h2 class="title-sm">Espace ' + s.name + ' <span class="demo-tag">démonstration</span></h2>' +
      field("a-group", s.pick, '<select id="a-group" name="a-group" aria-describedby="e-a-group"><option value="">Choisir…</option>' +
        groupsOf(s.kind).map(function (g) { return opt(g.id, g.label); }).join("") + "</select>") +
      '<p class="admin-note">Version officielle : ce choix n\'existe pas, chaque responsable arrive directement dans son propre groupe.</p>' +
      '<div class="btn-row"><button type="submit" class="btn btn--primary">Entrer</button><button type="button" class="btn btn--ghost" data-act="spaces">Tous les espaces</button></div></form>';
    var form = SE.$("#a-login");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var g = SE.$("#a-group").value;
      if (check(form, [["a-group", g, "Choisissez dans la liste."]])) enter(role, g);
    });
    SE.$("#a-group").focus();
  }

  /* -------------------------------------------------------------- Application */
  function tabs() { return SPACES[session.role].tabs; }

  function render() {
    if (!session) { renderLogin(); return; }
    var list = tabs();
    if (!tab || !list.some(function (t) { return t[0] === tab; })) tab = list[0][0];
    root.innerHTML =
      '<div class="admin-bar"><p>Connecté : <strong>' + SE.esc(SPACES[session.role].full + (SPACES[session.role].kind ? " — " + SE.groupLabel(session.group) : "")) + "</strong></p>" +
      '<div class="btn-row">' + (session.role === "cure" ? '<button type="button" class="btn btn--ghost btn--sm" data-act="reset">Effacer les données de démonstration</button>' : "") +
      '<button type="button" class="btn btn--ghost btn--sm" data-act="logout">Changer d\'espace</button></div></div>' +
      '<div class="tabs admin-tabs" role="tablist" aria-label="Rubriques de l\'administration">' + list.map(function (t) {
        return '<button type="button" class="tab" role="tab" id="tab-' + t[0] + '" aria-controls="a-panel" aria-selected="' + (t[0] === tab) + '" tabindex="' + (t[0] === tab ? 0 : -1) + '" data-tab="' + t[0] + '">' + t[1] + "</button>";
      }).join("") + "</div>" +
      '<div class="admin-panel" id="a-panel" role="tabpanel" aria-labelledby="tab-' + tab + '"></div>';
    PANELS[tab](SE.$("#a-panel"));
  }

  function rerender(msg) {
    var focusTab = document.activeElement && document.activeElement.closest && document.activeElement.closest(".admin-tabs");
    render();
    if (msg) live(msg);
    if (focusTab) SE.$('[data-tab="' + tab + '"]').focus();
  }

  root.addEventListener("click", function (e) {
    var t = e.target.closest("[data-tab]");
    if (t) { tab = t.getAttribute("data-tab"); rerender(); SE.$('[data-tab="' + tab + '"]').focus(); return; }
    var sp = e.target.closest("[data-space]");
    if (sp) {
      var role = sp.getAttribute("data-space");
      if (SPACES[role].kind) renderPick(role); else enter(role);
      return;
    }
    var b = e.target.closest("[data-act]");
    if (!b) return;
    var act = b.getAttribute("data-act"), id = b.getAttribute("data-id");
    if (act === "logout") { P.logout(); session = null; render(); live("Vous avez quitté cet espace."); SE.$("[data-space]").focus(); }
    else if (act === "spaces") { renderLogin(); SE.$("[data-space]").focus(); }
    else if (act === "reset") { P.reset(); rerender("Données de démonstration effacées : le site est revenu à son contenu d'origine."); }
    else if (act === "go") { tab = id; rerender(); }
    else if (act === "validate") { P.setAnnonceStatus(id, "published", who()); rerender("Annonce validée et publiée."); }
    else if (act === "refuse") { P.setAnnonceStatus(id, "refused", who()); rerender("Annonce refusée."); }
    else if (act === "ann-del") { P.removeAnnonce(id, who()); rerender("Annonce retirée."); }
    else if (act === "news-del") { P.removeNews(id, who()); rerender("Actualité retirée."); }
    else if (act === "hor-reset") { P.resetHoraires(who()); rerender("Horaires d'origine rétablis."); }
    else if (act === "slot-del") {
      var s = pretres().slots; s.splice(+id, 1);
      P.setSlots(s, who(), "Permanence supprimée"); rerender("Permanence supprimée.");
    } else if (act === "abs-del") {
      var a = pretres().absences; a.splice(+id, 1);
      P.setAbsences(a, who(), "Absence supprimée"); rerender("Absence supprimée.");
    }
  });

  /* Flèches gauche/droite dans la barre d'onglets */
  root.addEventListener("keydown", function (e) {
    if (!e.target.matches || !e.target.matches("[data-tab]") || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    var list = tabs().map(function (t) { return t[0]; });
    var i = list.indexOf(tab) + (e.key === "ArrowRight" ? 1 : -1);
    tab = list[(i + list.length) % list.length];
    rerender();
    SE.$('[data-tab="' + tab + '"]').focus();
  });

  function pretres() { return SE.proto.view("pretres", SE.content.pretres); }

  /* Formulaire de publication d'annonce (secrétariat : direct ; responsable : en attente) */
  function annonceForm(direct) {
    return '<form class="form card" id="f-ann" novalidate><h3 class="title-sm">' + (direct ? "Publier une annonce" : "Proposer une annonce") + "</h3>" +
      (direct ? field("ann-group", "Pour", '<select id="ann-group" name="ann-group">' + groupOptions("paroisse", true) + "</select>") : "") +
      field("ann-title", "Titre", input("ann-title", "text", "", 'maxlength="140"')) +
      field("ann-text", "Texte", textarea("ann-text", "", 'maxlength="1500" rows="4"')) +
      '<div class="form-row form-row--2">' + field("ann-theme", "Thème", '<select id="ann-theme" name="ann-theme">' + SE.content.annonces.themes.map(function (t) { return opt(t, t, t === SE.ui.THEME_DEFAULT); }).join("") + "</select>") +
      field("ann-date", "Date", input("ann-date", "date", SE.toISO(new Date()))) + "</div>" +
      (direct ? "" : '<p class="admin-note">Votre annonce sera visible sur le site après validation par le secrétariat.</p>') +
      '<button type="submit" class="btn btn--primary">' + (direct ? "Publier" : "Envoyer au secrétariat") + "</button></form>";
  }
  function bindAnnonceForm(direct) {
    var f = SE.$("#f-ann");
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var t = SE.$("#ann-title").value.trim(), x = SE.$("#ann-text").value.trim();
      if (!check(f, [["ann-title", t.length >= 4, "Le titre doit contenir au moins 4 caractères."], ["ann-text", x.length >= 10, "Le texte doit contenir au moins 10 caractères."]])) return;
      P.addAnnonce({ group: direct ? SE.$("#ann-group").value : session.group, theme: SE.$("#ann-theme").value, date: SE.$("#ann-date").value || SE.toISO(new Date()), title: t, text: x }, who(), direct);
      rerender(direct ? "Annonce publiée sur le site." : "Annonce envoyée au secrétariat pour validation.");
    });
  }
  function annonceRow(a, actions) {
    return '<li class="admin-row"><div><p class="admin-row__meta">' + SE.esc(SE.groupLabel(a.group)) + " · " + SE.formatDate(a.date) + (a.theme ? " · " + SE.esc(a.theme) : "") + " · " + STATUS[a.status] + "</p>" +
      "<strong>" + SE.esc(a.title) + "</strong><p>" + SE.esc(a.text) + "</p></div>" +
      '<div class="btn-row">' + actions.map(function (x) {
        return '<button type="button" class="btn btn--' + (x[2] || "ghost") + ' btn--sm" data-act="' + x[0] + '" data-id="' + SE.esc(a.id) + '">' + x[1] + "</button>";
      }).join("") + "</div></li>";
  }
  function emptyRow(text) { return '<li class="admin-empty">' + text + "</li>"; }

  /* Fiche d'une CEB : les champs vides restent « à confirmer » sur le site */
  function cebEditor(id) {
    var c = SE.proto.view("ceb", SE.content.ceb).filter(function (x) { return x.id === id; })[0];
    return '<form class="form card" id="f-ceb" novalidate><h3 class="title-sm">Fiche : ' + SE.esc(c.name) + "</h3>" +
      '<div class="form-row form-row--2">' + field("c-quartier", "Quartier", input("c-quartier", "text", c.quartier, 'maxlength="80"')) +
      field("c-meeting", "Jour et heure de réunion", input("c-meeting", "text", c.meeting, 'maxlength="80"')) + "</div>" +
      '<p class="admin-note">Un champ vide s\'affiche « à confirmer » sur la page Vie paroissiale.</p>' +
      '<button type="submit" class="btn btn--primary">Enregistrer</button></form>';
  }
  function bindCeb() {
    var f = SE.$("#f-ceb");
    if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      P.setCeb(session.group, { quartier: SE.$("#c-quartier").value.trim(), meeting: SE.$("#c-meeting").value.trim() }, who());
      rerender("Fiche enregistrée.");
    });
  }

  /* Présentation d'un mouvement ou d'un groupe de prière */
  function presentationEditor(groupId) {
    var m = SE.proto.view("mouvements", SE.content.mouvements).filter(function (x) { return x.id === groupId; })[0];
    if (!m) return cebEditor(groupId);
    return '<form class="form card" id="f-pres" data-group="' + SE.esc(groupId) + '" novalidate><h3 class="title-sm">Présentation : ' + SE.esc(m.short || m.name) + "</h3>" +
      field("pres-text", "Texte affiché sur la page Vie paroissiale", textarea("pres-text", m.presentation, 'maxlength="1500" rows="5"')) +
      '<button type="submit" class="btn btn--primary">Enregistrer</button></form>';
  }
  function bindPresentation() {
    var f = SE.$("#f-pres");
    if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = SE.$("#pres-text").value.trim();
      if (!check(f, [["pres-text", v.length >= 20, "La présentation doit contenir au moins 20 caractères."]])) return;
      P.setPresentation(f.getAttribute("data-group"), v, who());
      rerender("Présentation enregistrée.");
    });
  }

  var PANELS = {
    /* ------------------------------------------------------ Tableau de bord */
    dash: function (el) {
      var d = P.data();
      var pending = d.annonces.filter(function (a) { return a.status === "pending"; }).length;
      var all = session.role === "cure";
      var log = d.log.filter(function (l) { return all || l.who === who(); });
      el.innerHTML =
        '<ul class="admin-stats">' +
        '<li><strong>' + pending + "</strong><span>annonce" + (pending > 1 ? "s" : "") + ' à valider</span><button type="button" class="link-arrow" data-act="go" data-id="ann">Voir</button></li>' +
        "<li><strong>" + d.annonces.filter(function (a) { return a.status === "published"; }).length + "</strong><span>annonces publiées depuis l'administration</span></li>" +
        "<li><strong>" + d.news.length + "</strong><span>actualités publiées</span></li>" +
        "<li><strong>" + Object.keys(d.horaires).length + "</strong><span>horaires modifiés</span></li></ul>" +
        '<div class="card"><h3 class="title-sm">' + (all ? "Journal de tous les espaces" : "Journal du secrétariat") + "</h3>" +
        '<p class="admin-note">La version officielle conserve ce journal sur le serveur : qui a modifié quoi, et quand.</p>' +
        '<ol class="admin-log">' + (log.length ? log.map(function (l) {
          return "<li><time>" + stamp(l.at) + "</time><span><strong>" + SE.esc(l.who) + "</strong> — " + SE.esc(l.what) + "</span></li>";
        }).join("") : emptyRow("Aucune modification pour le moment. Essayez de publier une annonce ou de changer un horaire.")) + "</ol></div>";
    },

    /* -------------------------------------------------------------- Annonces */
    ann: function (el) {
      var d = P.data();
      var pending = d.annonces.filter(function (a) { return a.status === "pending"; });
      var others = d.annonces.filter(function (a) { return a.status !== "pending"; });
      el.innerHTML = '<div class="admin-cols">' + annonceForm(true) +
        '<div class="card"><h3 class="title-sm">À valider (' + pending.length + ")</h3>" +
        '<p class="admin-note">Annonces proposées par les mouvements, les groupes de prière et les CEB.</p>' +
        '<ul class="admin-list">' + (pending.length ? pending.map(function (a) {
          return annonceRow(a, [["validate", "Valider et publier", "primary"], ["refuse", "Refuser"]]);
        }).join("") : emptyRow("Aucune annonce en attente.")) + "</ul></div></div>" +
        '<div class="card mt-2"><h3 class="title-sm">Publiées ou refusées depuis l\'administration</h3><ul class="admin-list">' +
        (others.length ? others.map(function (a) { return annonceRow(a, [["ann-del", "Retirer"]]); }).join("") : emptyRow("Rien pour le moment.")) +
        '</ul><p><a href="annonces.html">Voir la page publique des annonces</a></p></div>';
      bindAnnonceForm(true);
    },

    /* -------------------------------------------------------------- Horaires */
    hor: function (el) {
      var h = SE.proto.view("horaires", SE.content.horaires);
      el.innerHTML = '<p class="admin-note">Format : « 19 h 00 » (« 19:00 » ou « 19h » sont acceptés). Laissez vide pour afficher « à confirmer ».</p>' +
        '<div class="admin-cols">' + h.groups.map(function (g) {
          return '<form class="form card" data-hor="' + SE.esc(g.id) + '" novalidate><h3 class="title-sm">' + SE.esc(g.title) + "</h3>" +
            g.rows.map(function (r, i) { var id = "h-" + g.id + "-" + i; return field(id, SE.esc(r.label), input(id, "text", r.time, 'inputmode="numeric" placeholder="à confirmer" maxlength="10"')); }).join("") +
            '<button type="submit" class="btn btn--primary btn--sm">Enregistrer</button></form>';
        }).join("") + "</div>" +
        '<p class="mt-2"><button type="button" class="btn btn--ghost btn--sm" data-act="hor-reset">Rétablir les horaires d\'origine</button> <a href="horaires.html">Voir la page Horaires</a></p>';
      SE.$$("form[data-hor]", el).forEach(function (f) {
        f.addEventListener("submit", function (e) {
          e.preventDefault();
          var gid = f.getAttribute("data-hor"), times = {}, rules = [];
          SE.$$("input", f).forEach(function (inp, i) {
            var v = inp.value.trim(), n = v ? normTime(v) : null;
            rules.push([inp.id, !v || n, "Heure non reconnue (ex. : 18 h 15)."]);
            times[i] = n;
          });
          if (!check(f, rules)) return;
          P.setHoraires(gid, times, who());
          rerender("Horaires enregistrés.");
        });
      });
    },

    /* --------------------------------------------------------------- Prêtres */
    pre: function (el) {
      var p = pretres();
      var name = function (id) { var x = p.priests.filter(function (q) { return q.id === id; })[0]; return x ? (x.name || x.role) : id; };
      var priestOpts = p.priests.map(function (q) { return opt(q.id, q.name || q.role); }).join("");
      el.innerHTML = '<div class="admin-cols">' +
        '<div class="card"><h3 class="title-sm">Permanences</h3><ul class="admin-list">' + (p.slots.length ? p.slots.map(function (s, i) {
          return '<li class="admin-row"><div><strong>' + DAYS[s.day] + ", " + SE.esc(s.start) + " – " + SE.esc(s.end) + "</strong><p>" + SE.esc(s.type) + " · " + SE.esc(name(s.priest)) + "</p></div>" +
            '<button type="button" class="btn btn--ghost btn--sm" data-act="slot-del" data-id="' + i + '">Supprimer</button></li>';
        }).join("") : emptyRow("Aucune permanence.")) + "</ul>" +
        '<form class="form admin-subform" id="f-slot" novalidate><h4>Ajouter une permanence</h4>' +
        '<div class="form-row form-row--2">' + field("s-priest", "Prêtre", '<select id="s-priest" name="s-priest">' + priestOpts + "</select>") +
        field("s-day", "Jour", '<select id="s-day" name="s-day">' + [1, 2, 3, 4, 5, 6, 7].map(function (d) { return opt(d, DAYS[d]); }).join("") + "</select>") + "</div>" +
        '<div class="form-row form-row--2">' + field("s-start", "Début", input("s-start", "time", "09:00")) + field("s-end", "Fin", input("s-end", "time", "11:00")) + "</div>" +
        field("s-type", "Type", '<select id="s-type" name="s-type">' + SLOT_TYPES.map(function (t) { return opt(t, t); }).join("") + "</select>") +
        '<button type="submit" class="btn btn--primary btn--sm">Ajouter</button></form></div>' +
        '<div class="card"><h3 class="title-sm">Absences</h3><ul class="admin-list">' + (p.absences.length ? p.absences.map(function (a, i) {
          return '<li class="admin-row"><div><strong>' + SE.esc(name(a.priest)) + "</strong><p>Du " + SE.formatDate(a.from) + " au " + SE.formatDate(a.to) + " — " + SE.esc(a.reason) + "</p></div>" +
            '<button type="button" class="btn btn--ghost btn--sm" data-act="abs-del" data-id="' + i + '">Supprimer</button></li>';
        }).join("") : emptyRow("Aucune absence prévue.")) + "</ul>" +
        '<form class="form admin-subform" id="f-abs" novalidate><h4>Signaler une absence</h4>' +
        field("ab-priest", "Prêtre", '<select id="ab-priest" name="ab-priest">' + priestOpts + "</select>") +
        '<div class="form-row form-row--2">' + field("ab-from", "Du", input("ab-from", "date", "")) + field("ab-to", "Au", input("ab-to", "date", "")) + "</div>" +
        field("ab-reason", "Motif", input("ab-reason", "text", "", 'maxlength="80" placeholder="Ex. : retraite, mission"')) +
        '<button type="submit" class="btn btn--primary btn--sm">Ajouter</button></form></div></div>' +
        '<p class="mt-2"><a href="pretres.html">Voir la page Rencontrer un prêtre</a></p>';

      var fs = SE.$("#f-slot");
      fs.addEventListener("submit", function (e) {
        e.preventDefault();
        var st = normTime(SE.$("#s-start").value), en = normTime(SE.$("#s-end").value);
        if (!check(fs, [["s-start", st, "Heure de début invalide."], ["s-end", en && st && minutes(en) > minutes(st), "La fin doit être après le début."]])) return;
        var slots = p.slots.concat([{ priest: SE.$("#s-priest").value, day: +SE.$("#s-day").value, start: st, end: en, type: SE.$("#s-type").value }])
          .sort(function (a, b) { return a.day - b.day || minutes(a.start) - minutes(b.start); });
        P.setSlots(slots, who(), "Permanence ajoutée : " + DAYS[+SE.$("#s-day").value] + " " + st);
        rerender("Permanence ajoutée.");
      });
      var fa = SE.$("#f-abs");
      fa.addEventListener("submit", function (e) {
        e.preventDefault();
        var from = SE.$("#ab-from").value, to = SE.$("#ab-to").value, reason = SE.$("#ab-reason").value.trim();
        if (!check(fa, [["ab-from", from, "Indiquez la date de début."], ["ab-to", to && to >= from, "La date de fin doit suivre la date de début."], ["ab-reason", reason.length >= 3, "Indiquez le motif."]])) return;
        P.setAbsences(p.absences.concat([{ priest: SE.$("#ab-priest").value, from: from, to: to, reason: reason }]), who(), "Absence ajoutée : " + reason);
        rerender("Absence ajoutée.");
      });
    },

    /* ------------------------------------------------------------ Actualités */
    act: function (el) {
      var d = P.data();
      el.innerHTML = '<div class="admin-cols">' +
        '<form class="form card" id="f-news" novalidate><h3 class="title-sm">Publier une actualité</h3>' +
        field("n-title", "Titre", input("n-title", "text", "", 'maxlength="140"')) +
        '<div class="form-row form-row--2">' + field("n-date", "Date", input("n-date", "date", SE.toISO(new Date()))) +
        field("n-cat", "Rubrique", '<select id="n-cat" name="n-cat">' + SE.content.actualites.categories.map(function (c) { return opt(c, c); }).join("") + "</select>") + "</div>" +
        field("n-excerpt", "Résumé", textarea("n-excerpt", "", 'maxlength="300" rows="2"')) +
        field("n-text", "Article", textarea("n-text", "", 'maxlength="3000" rows="6"')) +
        '<button type="submit" class="btn btn--primary">Publier</button></form>' +
        '<div class="card"><h3 class="title-sm">Publiées depuis l\'administration</h3><ul class="admin-list">' + (d.news.length ? d.news.map(function (n) {
          return '<li class="admin-row"><div><p class="admin-row__meta">' + SE.esc(n.category) + " · " + SE.formatDate(n.date) + "</p><strong>" + SE.esc(n.title) + "</strong></div>" +
            '<button type="button" class="btn btn--ghost btn--sm" data-act="news-del" data-id="' + SE.esc(n.id) + '">Retirer</button></li>';
        }).join("") : emptyRow("Aucune actualité publiée depuis l'administration.")) + '</ul><p><a href="actualites.html">Voir la page Actualités</a></p></div></div>';
      var f = SE.$("#f-news");
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var t = SE.$("#n-title").value.trim(), ex = SE.$("#n-excerpt").value.trim(), tx = SE.$("#n-text").value.trim();
        if (!check(f, [["n-title", t.length >= 4, "Le titre doit contenir au moins 4 caractères."], ["n-excerpt", ex.length >= 10, "Le résumé doit contenir au moins 10 caractères."], ["n-text", tx.length >= 20, "L'article doit contenir au moins 20 caractères."]])) return;
        P.addNews({ title: t, date: SE.$("#n-date").value || SE.toISO(new Date()), category: SE.$("#n-cat").value, excerpt: ex, text: tx }, who());
        rerender("Actualité publiée.");
      });
    },

    /* --------------------------------------------------------------- Boutique */
    bou: function (el) {
      var over = P.data().products;
      el.innerHTML = '<form class="card" id="f-shop" novalidate><h3 class="title-sm">Articles et prix</h3>' +
        '<p class="admin-note">Les prix restent fictifs dans la maquette. Décochez « En vente » pour retirer un article de la boutique.</p>' +
        '<div class="table-scroll"><table class="admin-table"><thead><tr><th scope="col">Article</th><th scope="col">Rubrique</th><th scope="col">Prix (FCFA)</th><th scope="col">En vente</th></tr></thead><tbody>' +
        SE.content.boutique.products.map(function (p) {
          var o = over[p.id] || {};
          var price = o.price != null ? o.price : p.price;
          return '<tr><th scope="row">' + SE.esc(p.name) + "</th><td>" + SE.esc(p.category) + "</td><td>" +
            (p.freeAmount ? "Montant libre" : '<label class="visually-hidden" for="pr-' + p.id + '">Prix de ' + SE.esc(p.name) + "</label>" +
              '<input id="pr-' + p.id + '" type="number" min="0" step="50" inputmode="numeric" value="' + price + '" aria-describedby="e-pr-' + p.id + '"><span class="field__error" id="e-pr-' + p.id + '"></span>') +
            '</td><td><input type="checkbox" id="vis-' + p.id + '" aria-label="' + SE.esc(p.name) + ' en vente"' + (o.hidden ? "" : " checked") + "></td></tr>";
        }).join("") + "</tbody></table></div>" +
        '<div class="btn-row mt-2"><button type="submit" class="btn btn--primary">Enregistrer</button><a class="btn btn--ghost" href="boutique.html">Voir la boutique</a></div></form>';
      var f = SE.$("#f-shop");
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var out = {}, rules = [];
        SE.content.boutique.products.forEach(function (p) {
          var o = { hidden: !SE.$("#vis-" + p.id).checked };
          if (!p.freeAmount) {
            var v = SE.$("#pr-" + p.id).value;
            rules.push(["pr-" + p.id, v !== "" && +v >= 0 && Math.round(+v) === +v, "Prix invalide."]);
            o.price = Math.round(+v);
          }
          out[p.id] = o;
        });
        if (!check(f, rules)) return;
        P.setProducts(out, who());
        rerender("Boutique mise à jour.");
      });
    },

    /* ------------------------------------------- Mouvements (secrétariat) */
    mvt: function (el) {
      var current = el.getAttribute("data-group") || (SE.content.mouvements[0] || {}).id;
      el.innerHTML = '<div class="field admin-picker"><label for="m-pick">Mouvement</label><select id="m-pick">' +
        SE.content.mouvements.map(function (m) { return opt(m.id, m.short || m.name, m.id === current); }).join("") + "</select></div>" +
        '<div id="m-editor">' + presentationEditor(current) + "</div>";
      bindPresentation();
      SE.$("#m-pick").addEventListener("change", function (e) {
        SE.render("#m-editor", presentationEditor(e.target.value));
        bindPresentation();
      });
    },

    /* --------------------------------------------- Mon groupe (responsable) */
    grp: function (el) {
      var mine = P.data().annonces.filter(function (a) { return a.group === session.group; });
      el.innerHTML = '<div class="admin-cols">' + annonceForm(false) +
        '<div class="card"><h3 class="title-sm">Mes annonces</h3><ul class="admin-list">' +
        (mine.length ? mine.map(function (a) { return annonceRow(a, [["ann-del", "Retirer"]]); }).join("") : emptyRow("Aucune annonce envoyée.")) +
        '</ul><p><a href="annonces.html?groupe=' + encodeURIComponent(session.group) + '">Voir les annonces publiques du groupe</a></p></div></div>' +
        '<div class="mt-2">' + presentationEditor(session.group) + "</div>";
      bindAnnonceForm(false);
      bindPresentation();
      bindCeb();
    },

    /* ------------------------------------------- Historique (responsable) */
    hist: function (el) {
      var me = who();
      var log = P.data().log.filter(function (l) { return l.who === me; });
      el.innerHTML = '<div class="card"><h3 class="title-sm">Mes dernières actions</h3><ol class="admin-log">' +
        (log.length ? log.map(function (l) { return "<li><time>" + stamp(l.at) + "</time><span>" + SE.esc(l.what) + "</span></li>"; }).join("") : emptyRow("Aucune action pour le moment.")) + "</ol></div>";
    }
  };

  /* Lien direct vers un espace : l'adresse l'emporte sur l'espace déjà ouvert */
  var asked = SE.param("espace");
  if (SPACES[asked] && !(session && session.role === asked)) {
    if (SPACES[asked].kind) renderPick(asked); else enter(asked);
  } else render();
})(window.SE);

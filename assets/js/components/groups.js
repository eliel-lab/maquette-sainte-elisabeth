/* ==========================================================================
   Outils communs aux pages Annonces, Mouvements et CEB :
   liste d'annonces (avec lecture à voix haute), fiche « Détails » dans une
   fenêtre, recherche dans un tableau.
   ========================================================================== */
window.SE = window.SE || {};

(function (SE) {
  "use strict";

  SE.ui = SE.ui || {};
  var speech = "speechSynthesis" in window;

  /* Annonces d'un groupe : identifiant du mouvement ou de la CEB, ou « paroisse » */
  SE.ui.annoncesOf = function (data, group) {
    return data.items.filter(function (a) { return a.group === group; });
  };

  SE.ui.countLabel = function (n) { return n + (n > 1 ? " annonces" : " annonce"); };

  /* Liste d'annonces ; withGroup affiche le groupe qui publie l'annonce */
  SE.ui.annonceList = function (items, empty, withGroup) {
    if (!items.length) return '<p class="annonce annonce--empty">' + empty + "</p>";
    return '<ol class="annonces">' + items.map(function (a) {
      var group = withGroup && a.group !== "paroisse"
        ? '<span class="annonce__group">' + SE.esc(SE.groupLabel(a.group)) + "</span>" : "";
      return '<li class="annonce" id="' + SE.esc(a.id) + '">' +
        '<p class="annonce__meta"><span>' + SE.formatDate(a.date) + "</span>" +
        (a.theme ? '<span class="annonce__theme">' + SE.esc(a.theme) + "</span>" : "") + group + "</p>" +
        '<h3 class="annonce__title">' + SE.esc(a.title) + "</h3>" +
        '<p class="annonce__text">' + SE.esc(a.text) + "</p>" +
        '<p class="annonce__foot">' + SE.ui.kindTag(a) +
        (a.source ? '<a href="' + SE.esc(a.source.url) + '" target="_blank" rel="noopener">' + SE.esc(a.source.label) + "</a>" : "") +
        (speech ? '<button type="button" class="btn btn--ghost btn--sm" data-listen="' + SE.esc(a.id) + '">Écouter</button>' : "") +
        "</p></li>";
    }).join("") + "</ol>";
  };

  SE.ui.THEME_DEFAULT = "Vie paroissiale";
  SE.ui.themeOf = function (a) { return a.theme || SE.ui.THEME_DEFAULT; };

  /* Emblème : icône symbolique dans un médaillon (ce n'est pas un logo officiel) */
  SE.ui.emblem = function (name, small) {
    return '<span class="emblem' + (small ? " emblem--sm" : "") + '" aria-hidden="true">' + SE.icon(name || "cross") + "</span>";
  };

  /* Les groupes de prière sont les mouvements du domaine « Prière » */
  SE.ui.groupKind = function (m) { return m.category === "Prière" ? "priere" : "mouvement"; };

  var STATUS = {
    verified: ["status--verified", "Présence vérifiée"],
    social: ["status--social", "Cité sur Facebook"],
    tbc: ["status--tbc", "À confirmer"]
  };
  SE.ui.statusTag = function (m) {
    var st = STATUS[m.status] || STATUS.tbc;
    return '<span class="status ' + st[0] + '">' + st[1] + "</span>";
  };

  /* Contenu de la fiche « Détails » d'un mouvement ou groupe de prière */
  SE.ui.mouvementFiche = function (m) {
    return {
      id: m.id,
      emblem: m.emblem,
      kicker: SE.esc(SE.ui.groupKind(m) === "priere" ? "Groupe de prière" : m.category),
      title: m.name,
      badge: SE.ui.statusTag(m),
      intro: m.presentation,
      facts: [
        ["Mission", SE.esc(m.mission)],
        ["Activités", SE.esc(m.activities)],
        ["Rencontres", SE.tbc()],
        ["Responsable", SE.val(m.responsable || null)],
        ["Contact", SE.val(m.contact)]
      ],
      note: m.statusNote ? "État des informations : " + SE.esc(m.statusNote) +
        (m.source ? ' — <a href="' + SE.esc(m.source.url) + '" target="_blank" rel="noopener">' + SE.esc(m.source.label) + "</a>" : "") : "",
      links: '<a class="btn btn--primary" href="contact.html#contact-form">Rejoindre ce groupe</a>'
    };
  };

  /* Contenu de la fiche « Détails » d'une CEB */
  SE.ui.cebFiche = function (c) {
    return {
      id: c.id,
      emblem: "church",
      kicker: "Communauté ecclésiale de base",
      title: c.name,
      badge: c.demo ? '<span class="status status--tbc">Exemple de présentation</span>' : "",
      facts: [
        ["Secteur", SE.val(c.secteur || null)],
        ["Quartier", SE.val(c.quartier)],
        ["Réunion", SE.val(c.meeting)],
        ["Responsable", SE.val(c.responsable || null)],
        ["Contact", SE.val(c.contact)]
      ],
      links: '<a class="btn btn--primary" href="contact.html#contact-form">Contacter la paroisse</a>'
    };
  };

  /* « Écouter » : lecture à voix haute par le navigateur (synthèse vocale) */
  SE.ui.bindListen = function (root, data) {
    if (!speech || !root) return;
    root.addEventListener("click", function (e) {
      var b = e.target.closest("[data-listen]");
      if (!b) return;
      var a = data.items.filter(function (x) { return x.id === b.getAttribute("data-listen"); })[0];
      if (!a) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(a.title + ". " + a.text);
      u.lang = "fr-FR";
      window.speechSynthesis.speak(u);
    });
  };

  /* Fenêtre « Détails » d'un mouvement ou d'une CEB.
     Créée à l'exécution (les fenêtres ne sont pas enregistrées dans les pages générées). */
  var dialog;
  function ensureDialog(data) {
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.className = "dialog group-dialog";
    dialog.setAttribute("aria-labelledby", "group-dialog-title");
    document.body.appendChild(dialog);
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
    });
    dialog.addEventListener("close", function () {
      if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
      if (dialog._opener) dialog._opener.focus();
    });
    SE.ui.bindListen(dialog, data);
    return dialog;
  }

  /* g : { id, kicker, title, badge, intro, facts: [[label, html]], note, links } */
  SE.ui.openGroup = function (g, data, opener) {
    var d = ensureDialog(data);
    var items = SE.ui.annoncesOf(data, g.id);
    d.innerHTML =
      '<div class="group-dialog__inner">' +
      '<button type="button" class="group-dialog__close" data-close aria-label="Fermer">' + SE.icon("close") + "</button>" +
      '<div class="group-dialog__head">' + (g.emblem ? SE.ui.emblem(g.emblem) : "") +
      (g.kicker ? '<p class="group-dialog__kicker">' + g.kicker + "</p>" : "") +
      '<h2 id="group-dialog-title">' + SE.esc(g.title) + "</h2>" +
      (g.badge || "") +
      "</div>" +
      '<div class="group-dialog__body">' +
      (g.intro ? '<p class="lead">' + SE.esc(g.intro) + "</p>" : "") +
      '<dl class="group-card__facts">' + g.facts.map(function (f) {
        return "<div><dt>" + SE.esc(f[0]) + "</dt><dd>" + f[1] + "</dd></div>";
      }).join("") + "</dl>" +
      (g.note ? '<p class="group-dialog__note">' + g.note + "</p>" : "") +
      '<h3 class="group-dialog__sub">Annonces <span>' + SE.ui.countLabel(items.length) + "</span></h3>" +
      SE.ui.annonceList(items, "Aucune annonce pour ce groupe pour le moment.") +
      '<div class="btn-row mt-6">' + (g.links || "") +
      '<button type="button" class="btn btn--ghost" data-close>Fermer</button></div>' +
      "</div></div>";
    d._opener = opener || null;
    if (!d.open) d.showModal();
    d.scrollTop = 0;
  };

  /* Recherche : masque les lignes qui ne contiennent pas le texte saisi,
     puis les blocs (tableaux) devenus vides */
  function norm(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  SE.ui.bindSearch = function (input, root, emptyEl) {
    if (!input || !root) return;
    input.addEventListener("input", function () {
      var q = norm(input.value.trim());
      var shown = 0;
      SE.$$("[data-search]", root).forEach(function (row) {
        var ok = !q || norm(row.getAttribute("data-search")).indexOf(q) >= 0;
        row.hidden = !ok;
        if (ok) shown++;
      });
      SE.$$("[data-block]", root).forEach(function (block) {
        block.hidden = !SE.$$("[data-search]", block).some(function (r) { return !r.hidden; });
      });
      SE.$$("[data-part]", root).forEach(function (part) {
        part.hidden = !SE.$$("[data-block]", part).some(function (b) { return !b.hidden; });
      });
      if (emptyEl) {
        emptyEl.hidden = shown > 0;
        emptyEl.textContent = shown ? "" : "Aucun résultat pour « " + input.value.trim() + " ».";
      }
    });
  };
})(window.SE);

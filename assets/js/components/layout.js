/* ==========================================================================
   Composants de structure communs à toutes les pages :
   bandeau de maquette, en-tête, menu mobile, pied de page, bouton WhatsApp,
   animations d'apparition.
   ========================================================================== */
(function (SE) {
  "use strict";

  var site = SE.content.site;

  function currentPage() {
    var file = window.location.pathname.split("/").pop();
    return file === "" ? "index.html" : file;
  }

  function brand(light) {
    return '<a class="brand" href="index.html" aria-label="' + SE.esc(site.fullName) + ' — accueil">' + SE.art.mark() +
      '<span class="brand__text"><span class="brand__name">' + SE.esc(site.name) + '</span>' +
      '<span class="brand__place">' + SE.esc(site.place) + "</span></span></a>";
  }

  function navLinks(cls) {
    var cur = currentPage();
    return site.nav.map(function (item) {
      var active = item.href === cur ? ' aria-current="page"' : "";
      return '<li><a href="' + item.href + '"' + active + ">" + SE.esc(item.label) + "</a></li>";
    }).join("");
  }

  /* Temps liturgique du jour, calculé par core/liturgie.js */
  function seasonLabel(cls) {
    return SE.season ? '<span class="' + cls + '" title="Couleur liturgique du jour">' + SE.esc(SE.season.label) + "</span>" : "";
  }

  function header() {
    return '<div class="demo-bar" role="note"><strong>Maquette de démonstration non officielle</strong><span class="demo-bar__more"> — ce site n\'est ni administré ni validé par la paroisse.</span> ' +
      '<a href="proposition.html">En savoir plus</a></div>' +
      '<header class="site-header" id="top"><div class="header-inner">' + brand() +
      '<nav class="main-nav" aria-label="Navigation principale"><ul>' + navLinks() + "</ul></nav>" +
      seasonLabel("header-season") +
      '<button class="nav-toggle" type="button" aria-controls="mobile-nav" aria-expanded="false">' + SE.icon("menu") + "Menu</button>" +
      "</div></header>" +
      '<div class="mobile-nav" id="mobile-nav" role="dialog" aria-modal="true" aria-label="Menu" hidden>' +
      '<div class="mobile-nav__top">' + brand() +
      '<button class="mobile-nav__close" type="button" aria-label="Fermer le menu">' + SE.icon("close") + "</button></div>" +
      '<nav aria-label="Navigation mobile"><ul>' + navLinks("mobile") + "</ul></nav>" +
      '<div class="mobile-nav__foot">' + seasonLabel("mobile-nav__season") +
      '<p><em>« ' + SE.esc(site.slogan.main) + ' »</em></p></div></div>';
  }

  function footer() {
    var c = site.contact;
    var fb = site.social[0];
    return '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
      '<div class="footer-brand">' + brand() +
      '<p class="footer-slogan">« ' + SE.esc(site.slogan.main) + " »</p>" +
      "<p>" + SE.esc(site.diocese) + "<br>" + SE.esc(site.vicariate) + "</p></div>" +
      "<div><h4>La paroisse</h4><ul>" +
      '<li><a href="paroisse.html">Notre paroisse</a></li>' +
      '<li><a href="paroisse.html#histoire">Notre histoire</a></li>' +
      '<li><a href="sainte-elisabeth.html">Sainte Élisabeth</a></li>' +
      '<li><a href="mouvements.html">Mouvements</a></li></ul></div>' +
      "<div><h4>Pratique</h4><ul>" +
      '<li><a href="horaires.html">Horaires des messes</a></li>' +
      '<li><a href="horaires.html#sacrements">Sacrements</a></li>' +
      '<li><a href="actualites.html">Actualités & agenda</a></li>' +
      '<li><a href="galerie.html">Galerie</a></li></ul></div>' +
      "<div><h4>Nous joindre</h4><ul>" +
      "<li>" + SE.esc(c.addressHint) + "</li>" +
      "<li>Tél. : " + (c.phone ? '<a href="tel:+225' + SE.esc(c.phone.replace(/\s/g, "")) + '">' + SE.esc(c.phone) + "</a>" : SE.tbc()) + "</li>" +
      "<li>E-mail : " + (c.email ? "<a href=\"mailto:" + SE.esc(c.email) + "\" style=\"word-break:break-all\">" + SE.esc(c.email) + "</a>" : SE.tbc()) + "</li>" +
      '<li><a href="' + SE.esc(fb.url) + '" target="_blank" rel="noopener">Page Facebook officielle</a></li>' +
      '<li><a href="contact.html">Toutes les coordonnées</a></li></ul></div>' +
      "</div>" +
      '<div class="footer-bottom"><span>Maquette non officielle proposée à la ' + SE.esc(site.fullName) + '. Contenus et photographies à valider par la paroisse.</span>' +
      '<span>Image : M. Albertinelli, <em>La Visitation</em> (1503), domaine public</span>' +
      '<span><a href="proposition.html">À propos de cette proposition</a></span><span><a href="#top">Haut de page</a></span></div>' +
      "</div></footer>" +
      /* Bouton WhatsApp de démonstration (numéro non encore communiqué) */
      '<button class="wa-fab" type="button" aria-controls="wa-pop" aria-expanded="false" aria-label="Contacter la paroisse sur WhatsApp">' + SE.icon("whatsapp") + "</button>" +
      '<div class="wa-pop" id="wa-pop" role="dialog" aria-label="WhatsApp" hidden>' +
      "<h3>Écrire à la paroisse</h3>" +
      (c.whatsapp
        ? '<p>Le secrétariat vous répond sur WhatsApp.</p><a class="btn btn--primary" href="https://wa.me/' + SE.esc(c.whatsapp.replace(/\D/g, "")) + '" target="_blank" rel="noopener">' + SE.icon("whatsapp") + "Ouvrir WhatsApp</a>"
        : "<p>Bouton de démonstration : le numéro WhatsApp officiel n'a pas encore été communiqué.</p><p>" + SE.tbc() + "</p>" +
          '<a class="btn btn--ghost btn--sm" href="contact.html">Voir la page contact</a>') +
      "</div>";
  }

  function initHeader() {
    var headerEl = SE.$(".site-header");
    var toggle = SE.$(".nav-toggle");
    var panel = SE.$("#mobile-nav");
    var closeBtn = SE.$(".mobile-nav__close");

    function open() {
      panel.hidden = false;
      requestAnimationFrame(function () {
        panel.classList.add("is-open");
        /* Le focus ne peut aller sur le bouton qu'une fois le menu visible */
        requestAnimationFrame(function () { closeBtn.focus(); });
      });
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("nav-open");
    }
    function close() {
      panel.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
      setTimeout(function () { if (!panel.classList.contains("is-open")) panel.hidden = true; }, 450);
      toggle.focus();
    }
    toggle.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    panel.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    /* Échap ferme le menu ; Tab reste à l'intérieur du menu tant qu'il est ouvert */
    document.addEventListener("keydown", function (e) {
      if (!panel.classList.contains("is-open")) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key === "Tab") {
        var f = SE.$$("a[href], button:not([disabled])", panel);
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1180 && panel.classList.contains("is-open")) close();
    });

    /* Hauteur réelle du bloc du haut (bandeau + en-tête), pour caler la barre de sections */
    var topBlock = SE.$("#site-header");
    var setTopH = function () { document.documentElement.style.setProperty("--top-h", topBlock.offsetHeight + "px"); };
    setTopH();
    window.addEventListener("resize", setTopH);
    if ("ResizeObserver" in window) new ResizeObserver(setTopH).observe(topBlock);

    var onScroll = function () { headerEl.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initWhatsApp() {
    var btn = SE.$(".wa-fab");
    var pop = SE.$("#wa-pop");
    btn.addEventListener("click", function () {
      var willOpen = pop.hidden;
      pop.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
    });
    document.addEventListener("click", function (e) {
      if (!pop.hidden && !e.target.closest("#wa-pop") && !e.target.closest(".wa-fab")) {
        pop.hidden = true;
        btn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !pop.hidden) { pop.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.focus(); }
    });
  }

  /* Apparition douce des blocs marqués .reveal */
  SE.observeReveal = function (root) {
    var items = SE.$$(".reveal:not(.is-visible)", root);
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  };

  /* Sous-navigation : surligne la section visible */
  SE.initSubnav = function () {
    var links = SE.$$(".subnav a");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("is-active"); });
          var a = map[entry.target.id];
          if (a) a.classList.add("is-active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(map).forEach(function (key) {
      var section = document.getElementById(key);
      if (section) io.observe(section);
    });
  };

  /* Remplace <span data-icon="nom"></span> par l'icône correspondante */
  SE.hydrateIcons = function (root) {
    SE.$$("[data-icon]", root).forEach(function (el) {
      el.outerHTML = SE.icon(el.getAttribute("data-icon"));
    });
  };

  /* Carte : chargée seulement à la demande (respect de la vie privée, performance) */
  SE.ui = SE.ui || {};
  SE.ui.map = function (el, query) {
    if (!el) return;
    var q = encodeURIComponent(query);
    el.innerHTML = '<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:1.5rem;background:linear-gradient(135deg,#ece2cf,#f6f1e6)">' +
      '<div><div class="icon-badge">' + SE.icon("pin") + "</div>" +
      '<p style="margin-bottom:1rem;color:#47524c">La carte Google Maps sera chargée à votre demande.</p>' +
      '<div class="btn-row" style="justify-content:center"><button type="button" class="btn btn--primary btn--sm" data-load-map>Afficher la carte</button>' +
      '<a class="btn btn--ghost btn--sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + q + '">Ouvrir dans Google Maps ' + SE.icon("external") + "</a></div></div></div>";
    el.querySelector("[data-load-map]").addEventListener("click", function () {
      el.innerHTML = '<iframe title="Carte : ' + SE.esc(query) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + q + '&output=embed"></iframe>';
    });
  };

  document.documentElement.classList.remove("no-js");
  SE.render("#site-header", header());
  SE.render("#site-footer", footer());
  initHeader();
  initWhatsApp();

  document.addEventListener("DOMContentLoaded", function () {
    SE.hydrateIcons();
    SE.observeReveal();
    SE.initSubnav();
  });
})(window.SE);

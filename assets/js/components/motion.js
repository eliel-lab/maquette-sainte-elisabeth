/* ==========================================================================
   Animations : barre de progression de lecture et apparition au défilement.

   Le contenu est toujours visible sans ce script : il ne masque que les
   éléments situés sous l'écran, au moment où la page est prête. Rien n'est
   animé si l'appareil demande moins d'animations, ni pendant la génération
   des pages (/__src/).
   ========================================================================== */
(function (SE) {
  "use strict";

  if (window.location.pathname.indexOf("/__src/") >= 0) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  /* Grands cadres et cartes ; on évite les blocs qui restent fixés au défilement */
  var TARGETS = "main .panel, main .section-head, main .card, main .pillar, main .lift, main .news-card, main .event-item, " +
    "main .gtable-block, main .annonce, main .ann-groups__part, main .saint-card, main .product, main .gallery-item, " +
    "main .schedule-card, main .sacrament, main .plain-list > li, main .chapter";

  function progressBar() {
    var bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    var waiting = false;
    function paint() {
      waiting = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
    }
    function ask() { if (!waiting) { waiting = true; requestAnimationFrame(paint); } }
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    paint();
  }

  function reveal() {
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        el.classList.add("is-visible");
        /* Une fois apparu, l'élément reprend ses styles normaux (effet de survol compris) */
        setTimeout(function () {
          el.classList.remove("reveal", "is-visible");
          el.style.removeProperty("--reveal-delay");
        }, 1200);
      });
      /* Marge haute immense : un élément dépassé par un défilement rapide apparaît aussi */
    }, { threshold: 0.05, rootMargin: "100000px 0px 0px 0px" });

    SE.$$(TARGETS).forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      if (el.parentElement.closest(".reveal")) return;
      var rank = Array.prototype.indexOf.call(el.parentElement.children, el) % 4;
      el.style.setProperty("--reveal-delay", rank * 80 + "ms");
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  window.addEventListener("load", function () { progressBar(); reveal(); });
})(window.SE);

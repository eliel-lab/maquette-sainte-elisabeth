/* Page « Contact et localisation » */
(function (SE) {
  "use strict";

  var site = SE.content.site;
  var c = site.contact;

  function li(icon, label, value) {
    return '<li><span class="icon-badge">' + SE.icon(icon) + "</span><div><strong>" + label + "</strong>" + value + "</div></li>";
  }
  var fb = site.social[0];
  SE.render("#contact-list",
    li("pin", "Adresse", SE.esc(c.addressHint) + (c.poBox ? "<br>" + SE.esc(c.poBox) : "") + "<br>Adresse précise : " + SE.val(c.address)) +
    li("phone", "Téléphone", c.phone ? '<a href="tel:+225' + SE.esc(c.phone.replace(/\s/g, "")) + '">' + SE.esc(c.phone) + "</a>" + (c.phoneNote ? "<br><small>" + SE.esc(c.phoneNote) + "</small>" : "") : SE.tbc()) +
    li("whatsapp", "WhatsApp", c.whatsapp ? '<a href="https://wa.me/' + SE.esc(c.whatsapp.replace(/\D/g, "")) + '" target="_blank" rel="noopener">' + SE.esc(c.whatsapp) + "</a>" : SE.tbc()) +
    li("mail", "E-mail", c.email ? '<a href="mailto:' + SE.esc(c.email) + '">' + SE.esc(c.email) + "</a>" + (c.emailNote ? "<br><small>" + SE.esc(c.emailNote) + "</small>" : "") : SE.tbc()) +
    li("clock", "Horaires du secrétariat", SE.val(c.secretariatHours)) +
    li("facebook", "Facebook", '<a href="' + SE.esc(fb.url) + '" target="_blank" rel="noopener">' + SE.esc(fb.label) + "</a><br><small>" + SE.esc(fb.note || "") + "</small>"));

  SE.ui.map(SE.$("#map"), c.mapQuery);

  /* Validation côté client (la version finale validera aussi côté serveur) */
  var form = SE.$("#contact-form");
  var status = SE.$("#form-status");
  var rules = {
    name: function (v) { return v.trim().length >= 2 || "Veuillez indiquer votre nom."; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Veuillez saisir une adresse e-mail valide."; },
    subject: function (v) { return v !== "" || "Veuillez choisir l'objet de votre demande."; },
    message: function (v) { return v.trim().length >= 10 || "Votre message doit contenir au moins 10 caractères."; },
    consent: function (v, el) { return el.checked || "Merci de cocher cette case pour continuer."; }
  };

  function check(el) {
    var rule = rules[el.name];
    if (!rule) return true;
    var res = rule(el.value, el);
    var err = SE.$("#e-" + el.name);
    if (res === true) { el.removeAttribute("aria-invalid"); err.textContent = ""; return true; }
    el.setAttribute("aria-invalid", "true");
    err.textContent = res;
    return false;
  }

  form.addEventListener("blur", function (e) { if (e.target.name && e.target.getAttribute("aria-invalid")) check(e.target); }, true);
  form.addEventListener("change", function (e) { if (e.target.name && e.target.getAttribute("aria-invalid")) check(e.target); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var fields = SE.$$("input[name], select[name], textarea[name]", form).filter(function (el) { return rules[el.name]; });
    var firstInvalid = null;
    fields.forEach(function (el) { if (!check(el) && !firstInvalid) firstInvalid = el; });
    if (firstInvalid) { firstInvalid.focus(); status.hidden = true; return; }
    if (form.elements.website.value) return; // robot détecté

    status.hidden = false;
    status.innerHTML = "<strong>Merci, " + SE.esc(form.elements["name"].value.trim()) + " !</strong> Dans la version officielle, votre message serait transmis au secrétariat paroissial. " +
      "Ici, il s'agit d'une démonstration : rien n'a été envoyé ni conservé.";
    form.reset();
    status.setAttribute("tabindex", "-1");
    status.focus();
  });
})(window.SE);

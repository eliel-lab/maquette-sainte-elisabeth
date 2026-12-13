/* Page « Boutique paroissiale » — SIMULATION : aucun paiement, rien n'est envoyé ni conservé */
(function (SE) {
  "use strict";

  var data = SE.proto.view("boutique", SE.content.boutique);
  var cart = []; // { key, id, name, price, qty, detail }
  var current = "Tout";

  function fcfa(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " FCFA"; }
  function product(id) { return data.products.filter(function (p) { return p.id === id; })[0]; }

  /* Filtres par catégorie */
  SE.ui.filters(SE.$("#shop-filters"), data.categories, function (cat) { current = cat === "*" ? "Tout" : cat; paintProducts(); });

  function paintProducts() {
    var list = data.products.filter(function (p) { return current === "Tout" || p.category === current; });
    SE.render("#products", list.map(function (p) {
      var action;
      if (p.freeAmount) {
        action = '<div class="product__amounts" role="group" aria-label="Montant du don">' + p.suggestions.map(function (s) {
          return '<button type="button" class="chip" data-don="' + p.id + '" data-amount="' + s + '">' + fcfa(s) + "</button>";
        }).join("") + "</div>" +
          '<div class="product__custom"><label for="amt-' + p.id + '">Autre montant</label><input id="amt-' + p.id + '" type="number" min="100" step="100" inputmode="numeric">' +
          '<button type="button" class="btn btn--ghost btn--sm" data-don-custom="' + p.id + '">Ajouter</button></div>';
      } else if (p.intention) {
        action = '<p class="product__price">' + fcfa(p.price) + " <small>(offrande d'exemple)</small></p>" +
          '<div class="field"><label for="int-text">Intention</label><textarea id="int-text" rows="2" maxlength="200" placeholder="Ex. : pour le repos de l\'âme de…"></textarea></div>' +
          '<div class="field"><label for="int-date">Date souhaitée</label><input id="int-date" type="date"></div>' +
          '<p class="field__error" id="e-int" aria-live="polite"></p>' +
          '<button type="button" class="btn btn--primary btn--sm" data-intention="' + p.id + '">Ajouter l\'intention</button>';
      } else {
        action = '<p class="product__price">' + fcfa(p.price) + " <small>(prix fictif)</small></p>" +
          '<button type="button" class="btn btn--primary btn--sm" data-add="' + p.id + '">Ajouter au panier</button>';
      }
      return '<li class="product"><p class="product__cat">' + SE.esc(p.category) + "</p><h3>" + SE.esc(p.name) + "</h3><p>" + SE.esc(p.description) + "</p>" + action + "</li>";
    }).join(""));
  }

  function add(item) {
    var found = cart.filter(function (c) { return c.key === item.key; })[0];
    if (found && !item.detail) found.qty += 1;
    else cart.push(item);
    paintCart();
    SE.$("#cart-live").textContent = item.name + " ajouté au panier.";
  }

  SE.$("#products").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var p;
    if (b.dataset.add) {
      p = product(b.dataset.add);
      add({ key: p.id, name: p.name, price: p.price, qty: 1 });
    } else if (b.dataset.don) {
      p = product(b.dataset.don);
      add({ key: p.id + "-" + Date.now(), name: p.name, price: +b.dataset.amount, qty: 1, detail: "Don" });
    } else if (b.dataset.donCustom) {
      p = product(b.dataset.donCustom);
      var input = SE.$("#amt-" + p.id);
      var n = Math.round(+input.value);
      if (!(n >= 100)) { input.setAttribute("aria-invalid", "true"); input.focus(); return; }
      input.removeAttribute("aria-invalid");
      add({ key: p.id + "-" + Date.now(), name: p.name, price: n, qty: 1, detail: "Don" });
      input.value = "";
    } else if (b.dataset.intention) {
      p = product(b.dataset.intention);
      var text = SE.$("#int-text"), err = SE.$("#e-int");
      if (text.value.trim().length < 3) { err.textContent = "Veuillez écrire l'intention."; text.setAttribute("aria-invalid", "true"); text.focus(); return; }
      err.textContent = ""; text.removeAttribute("aria-invalid");
      var date = SE.$("#int-date").value;
      add({ key: p.id + "-" + Date.now(), name: p.name, price: p.price, qty: 1, detail: text.value.trim() + (date ? " — " + SE.formatDate(date) : "") });
      text.value = ""; SE.$("#int-date").value = "";
    }
  });

  /* Panier */
  function total() { return cart.reduce(function (t, c) { return t + c.price * c.qty; }, 0); }
  function paintCart() {
    SE.render("#cart-count", String(cart.reduce(function (t, c) { return t + c.qty; }, 0)));
    SE.render("#cart-items", cart.length ? cart.map(function (c, i) {
      return '<li class="cart__item"><div><strong>' + SE.esc(c.name) + "</strong>" + (c.detail ? "<small>" + SE.esc(c.detail) + "</small>" : "") + "</div>" +
        (c.detail ? "" : '<div class="cart__qty"><button type="button" class="icon-btn icon-btn--sm" data-dec="' + i + '" aria-label="Retirer un ' + SE.esc(c.name) + '">−</button><span>' + c.qty + '</span><button type="button" class="icon-btn icon-btn--sm" data-inc="' + i + '" aria-label="Ajouter un ' + SE.esc(c.name) + '">+</button></div>') +
        "<span>" + fcfa(c.price * c.qty) + "</span>" +
        '<button type="button" class="cart__remove" data-rm="' + i + '" aria-label="Supprimer ' + SE.esc(c.name) + '">' + SE.icon("x") + "</button></li>";
    }).join("") : '<li class="cart__empty">Votre panier est vide.</li>');
    SE.render("#cart-total", fcfa(total()));
    SE.$("#checkout").disabled = !cart.length;
  }
  SE.$("#cart-items").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.inc) cart[+b.dataset.inc].qty += 1;
    if (b.dataset.dec) { var c = cart[+b.dataset.dec]; c.qty -= 1; if (!c.qty) cart.splice(+b.dataset.dec, 1); }
    if (b.dataset.rm) cart.splice(+b.dataset.rm, 1);
    paintCart();
  });

  /* Commande simulée */
  SE.render("#pay-modes", data.paymentModes.map(function (m, i) {
    return '<label class="radio"><input type="radio" name="pay" value="' + SE.esc(m) + '"' + (i === 0 ? " checked" : "") + "> " + SE.esc(m) + "</label>";
  }).join(""));
  var form = SE.$("#order-form");
  var status = SE.$("#order-status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!cart.length) return;
    var name = form.elements["name"], err = SE.$("#e-order-name");
    if (name.value.trim().length < 2) { name.setAttribute("aria-invalid", "true"); err.textContent = "Veuillez indiquer votre nom."; name.focus(); return; }
    name.removeAttribute("aria-invalid"); err.textContent = "";
    var ref = "DEMO-" + Date.now().toString(36).toUpperCase().slice(-6);
    status.hidden = false;
    status.innerHTML = "<strong>Commande simulée " + ref + " : " + fcfa(total()) + ".</strong> Mode choisi : " + SE.esc(form.elements["pay"].value) + ". " +
      "Aucun paiement n'a été demandé ni effectué, et rien n'a été envoyé ni conservé. Dans la version officielle, le paiement Mobile Money serait confirmé, et le secrétariat préparerait la commande ou inscrirait l'intention de messe.";
    cart = [];
    paintCart();
    form.reset();
    status.setAttribute("tabindex", "-1");
    status.focus();
  });

  paintProducts();
  paintCart();
})(window.SE);

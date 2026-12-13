/* ==========================================================================
   Parole du jour et notifications.

   Maquette : la notification s'affiche quand le visiteur l'a acceptée, une fois
   par jour, à sa première visite du site. Rien n'est envoyé à un serveur :
   le choix est enregistré dans ce navigateur.
   Version officielle : le serveur enverra la notification chaque matin à
   l'heure choisie par la paroisse (Web Push), même site fermé.
   ========================================================================== */
(function (SE) {
  "use strict";

  var KEY = "se-notif";
  var LAST = "se-notif-last";

  /* Le verset change chaque jour, dans l'ordre de la liste */
  SE.parole = {
    forDate: function (date) {
      var verses = SE.content.parole.verses;
      var day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
      return verses[day % verses.length];
    },
    today: function () { return SE.parole.forDate(new Date()); }
  };

  function storage(method, key, value) {
    try { return window.localStorage[method](key, value); } catch (e) { return null; }
  }

  var supported = "Notification" in window && "serviceWorker" in navigator && window.isSecureContext;

  function registration() {
    return navigator.serviceWorker.register("sw.js").then(function () { return navigator.serviceWorker.ready; });
  }

  SE.notify = {
    supported: supported,

    /* « on », « off », « denied » (refusé dans le navigateur) ou « unsupported » */
    state: function () {
      if (!supported) return "unsupported";
      if (Notification.permission === "denied") return "denied";
      return storage("getItem", KEY) === "on" && Notification.permission === "granted" ? "on" : "off";
    },

    enable: function () {
      if (!supported) return Promise.resolve("unsupported");
      return Notification.requestPermission().then(function (p) {
        if (p !== "granted") return SE.notify.state();
        storage("setItem", KEY, "on");
        return SE.notify.showToday(true).then(function () { return "on"; });
      });
    },

    disable: function () { storage("removeItem", KEY); },

    /* Affiche la Parole du jour si elle n'a pas déjà été montrée aujourd'hui */
    showToday: function (force) {
      if (SE.notify.state() !== "on") return Promise.resolve();
      var today = SE.toISO(new Date());
      if (!force && storage("getItem", LAST) === today) return Promise.resolve();
      var v = SE.parole.today();
      storage("setItem", LAST, today);
      return registration().then(function (reg) {
        return reg.showNotification("Parole du jour, " + v.ref, {
          body: v.text,
          tag: "parole-du-jour",
          data: { url: "aujourdhui.html" }
        });
      });
    }
  };

  if (supported) SE.notify.showToday(false).catch(function () { /* notifications indisponibles : sans conséquence */ });
})(window.SE);

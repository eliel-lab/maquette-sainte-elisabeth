/* ==========================================================================
   Service worker minimal : sert UNIQUEMENT à afficher les notifications
   « Parole du jour » (obligatoire sur les téléphones Android).
   Il ne met rien en cache et ne rend pas le site installable.
   Dans la version officielle, il recevra aussi les notifications envoyées
   par le serveur (Web Push) à l'heure choisie par la paroisse.
   ========================================================================== */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (event) { event.waitUntil(self.clients.claim()); });

/* Un clic sur la notification ouvre la page « Aujourd'hui » */
self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || "./";
  event.waitUntil(self.clients.openWindow(url));
});

// Lets Android install the tracker as an app. It caches nothing:
// every page load comes straight from the network, so updates show up right away
// and no member data is ever stored on the phone by this file.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function () { /* network only */ });

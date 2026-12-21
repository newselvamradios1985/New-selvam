/* NEW SELVAM RADIOS - Firebase Background Push Service Worker */
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAPAZAa9PRqXcWpwuB8DBTIlHyUHCDyHJY",
  authDomain: "nsr-app-ec232.firebaseapp.com",
  projectId: "nsr-app-ec232",
  storageBucket: "nsr-app-ec232.firebasestorage.app",
  messagingSenderId: "500659929908",
  appId: "1:500659929908:web:e80c3a35ecc02eb6695b61"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  const n = (payload && payload.notification) || {};
  const d = (payload && payload.data) || {};
  const title = n.title || d.title || "NEW SELVAM RADIOS";
  const body = n.body || d.body || "புது அப்டேட் வந்திருக்கு!";
  const options = {
    body: body,
    vibrate: [200, 100, 200],
    tag: d.tag || "nsr-push-update",
    renotify: true,
    data: { url: d.url || "./" }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "./";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (clientList) {
      for (let i = 0; i < clientList.length; i++) {
        const c = clientList[i];
        if ("focus" in c) return c.focus();
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});

// Notification delivery only. Each sender has a subscription under its own
// scope, but launch URLs, icons and preferences belong to the app itself.
const appRoot = new URL("./",self.location.href);
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

// A push is only a hint. Do not render arbitrary payloads, actions or URLs.
self.addEventListener("push", event => {
  event.waitUntil(notifyChat());
});

async function notifyChat() {
  let silent = false;
  try {
    const marker = new URL("silent", appRoot).href;
    silent = !!await self.caches.match(marker, {cacheName:"ams-alerts-v1"});
  } catch { /* Storage may be unavailable. */ }
  return self.registration.showNotification("AllMyStuff", {
    ...(silent ? {silent:true} : {}),
    body:"New Chat activity. Open AllMyStuff to sync messages.",
    // Every push must produce a visible notice. Replace the same Chat
    // alert without requesting another sound when multiple PCs report it.
    tag:"ams-chat", renotify:false, data:{chat:true},
    icon:new URL("icon-192.png",appRoot).href,
  });
}

self.addEventListener("notificationclick", event => {
  const { data } = event.notification;
  event.notification.close();
  event.waitUntil(openApp(data?.id, data?.chat === true));
});

async function openApp(id, chat) {
  const url = new URL(appRoot);
  // Look up the destination locally, never follow a URL supplied in a message.
  const localId = Number.isSafeInteger(id) && id > 0 ? id : 0;
  url.hash = chat ? "push-chat" : "notice=" + localId;
  const windows = await self.clients.matchAll({type:"window",includeUncontrolled:true});
  for (const client of windows) {
    const target = new URL(client.url);
    if (target.origin !== url.origin ||
        (target.pathname !== url.pathname && target.pathname !== url.pathname + "index.html")) continue;
    try {
      await client.focus();
      client.postMessage(chat ? {type:"ams-chat"} : {type:"ams-notification", id:localId});
      return;
    } catch { /* It may have closed while focusing. */ }
  }
  await self.clients.openWindow(url.href);
}

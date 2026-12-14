// Notification delivery only. Never intercept app or device traffic.
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

// A push is only a hint. Do not render arbitrary payloads, actions or URLs.
self.addEventListener("push", event => {
  event.waitUntil(notifyChat());
});

async function notifyChat() {
  let silent = false;
  try {
    const marker = new URL("silent", self.registration.scope).href;
    silent = !!await self.caches.match(marker, {cacheName:"ams-alerts-v1"});
  } catch { /* Storage may be unavailable. */ }
  return self.registration.showNotification("AllMyStuff", {
    ...(silent ? {silent:true} : {}),
    body:"New Chat activity. Open AllMyStuff to sync messages.",
    tag:"ams-chat", data:{chat:true},
    icon:new URL("icon-192.png",self.registration.scope).href,
  });
}

self.addEventListener("notificationclick", event => {
  const { data } = event.notification;
  event.notification.close();
  event.waitUntil(openApp(data?.id, data?.chat === true));
});

async function openApp(id, chat) {
  const url = new URL(self.registration.scope);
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

// Each sender has a subscription under its own
// scope, but launch URLs, icons and preferences belong to the app itself.
const appRoot = new URL("./",self.location.href);
// The build fills this exact list. Never intercept a file, a hosted app,
// a user response, a build check, or anything outside this static bundle.
if (self.registration.scope === appRoot.href) {
  const build = "0.6.35+dc2ac34d1e113a09";
  const files = ["/app/","/app/icon-192.png","/app/icon-512.png","/app/jsQR-LICENSE.txt","/app/manifest.webmanifest","/app/runtime/ReleaseTimeline-BNaHTro3.js","/app/runtime/ams-app.css","/app/runtime/ams-app.js","/app/runtime/ams-browser-core.js","/app/runtime/ams-browser-core_bg.wasm","/app/runtime/ams-browser.js","/app/runtime/ams-chat-v2.js","/app/runtime/ams-chat-v2_bg.wasm","/app/runtime/app-b81A3SEq.js","/app/runtime/app-commands-BeKdE6V6.js","/app/runtime/assets/bundle-worker-C8XR0UeC.js","/app/runtime/browser-app.svelte-CeA56s_3.js","/app/runtime/chat-video-preview-C7841ceT.js","/app/runtime/connection-layers.svg","/app/runtime/core-BGGCaPHL.js","/app/runtime/domain-commands-D_7Et1xC.js","/app/runtime/dpi-BJst8UGT.js","/app/runtime/event-BZd9QWXi.js","/app/runtime/image-DqqtM_a-.js","/app/runtime/index--Y1QiNcF.js","/app/runtime/index-CkROt015.js","/app/runtime/index-D2kVRHeY.js","/app/runtime/index-D5y60kgM.js","/app/runtime/index-DGaht1uw.js","/app/runtime/jsQR-9A0TEVrY.js","/app/runtime/menu-CxChmmcm.js","/app/runtime/native-CDi4YD_s.js","/app/runtime/qrcode-generator-LICENSE.txt","/app/runtime/wallpapers/badlands.webp","/app/runtime/wallpapers/beacon.mp4","/app/runtime/wallpapers/beacon.webp","/app/runtime/wallpapers/blue-hour.webp","/app/runtime/wallpapers/caustic.mp4","/app/runtime/wallpapers/caustic.webp","/app/runtime/wallpapers/first-snow.mp4","/app/runtime/wallpapers/first-snow.webp","/app/runtime/wallpapers/lantern-tide.mp4","/app/runtime/wallpapers/lantern-tide.webp","/app/runtime/wallpapers/mosslight.webp","/app/runtime/wallpapers/night-ferry.mp4","/app/runtime/wallpapers/night-ferry.webp","/app/runtime/wallpapers/orbit.webp","/app/runtime/wallpapers/prism.webp","/app/runtime/wallpapers/silk.webp","/app/runtime/wallpapers/sky-port.webp","/app/runtime/wallpapers/solar-wind.mp4","/app/runtime/wallpapers/solar-wind.webp","/app/runtime/wallpapers/stillwater.webp","/app/runtime/wallpapers/thumbs/badlands.webp","/app/runtime/wallpapers/thumbs/beacon.webp","/app/runtime/wallpapers/thumbs/blue-hour.webp","/app/runtime/wallpapers/thumbs/caustic.webp","/app/runtime/wallpapers/thumbs/first-snow.webp","/app/runtime/wallpapers/thumbs/lantern-tide.webp","/app/runtime/wallpapers/thumbs/mosslight.webp","/app/runtime/wallpapers/thumbs/night-ferry.webp","/app/runtime/wallpapers/thumbs/orbit.webp","/app/runtime/wallpapers/thumbs/prism.webp","/app/runtime/wallpapers/thumbs/silk.webp","/app/runtime/wallpapers/thumbs/sky-port.webp","/app/runtime/wallpapers/thumbs/solar-wind.webp","/app/runtime/wallpapers/thumbs/stillwater.webp","/app/runtime/wallpapers/thumbs/tideline.webp","/app/runtime/wallpapers/tideline.webp","/app/runtime/webview-CTAqCo8d.js","/app/runtime/webviewWindow-B1oNk8P4.js","/app/runtime/window-BiBi3NFn.js","/app/runtime/window-icon-CJ0BqfSJ.js","/apple-touch-icon.png","/assets/app-start.css","/assets/browser-app.js","/assets/features/workspaces/performance.webp","/assets/features/workspaces/remote-control.webp","/assets/features/workspaces/rooms.webp","/assets/features/workspaces/sharing.webp","/assets/features/workspaces/sites.webp","/assets/features/workspaces/support.webp","/assets/features/workspaces/terminal.webp","/assets/home-screen.css","/assets/home-screen.js","/assets/pull-refresh.css","/assets/pull-refresh.js","/assets/releases.json","/favicon.svg"];
  const urls = new Set(files.map(file => new URL(file,appRoot).href));
  const prefix = "ams-shell-v1-";
  const cacheName = prefix + build;
  let filling;
  async function fill() {
    const cache = await self.caches.open(cacheName);
    const saved = new Set((await cache.keys()).map(req => req.url));
    const missing = [...urls].filter(url => !saved.has(url));
    if (missing.length) {
      await cache.addAll(missing.map(url => new Request(url, {cache:"reload", credentials:"omit", redirect:"error"})));
      const page = await cache.match(appRoot.href);
      if (!page || !(await page.text()).includes('name="ams-build" content="' + build + '"')) {
        await self.caches.delete(cacheName);
        throw Error("Incomplete AMS deployment");
      }
    }
  }
  function prepare() {
    filling ??= fill().finally(()=>{filling=undefined;});
    return filling;
  }
  self.addEventListener("install", event => event.waitUntil(prepare().then(()=>self.skipWaiting())));
  self.addEventListener("message", event => {
    if (event.data !== "ams-check-offline" || !event.ports[0]) return;
    event.waitUntil(prepare().then(()=>event.ports[0].postMessage({build, ready:true}),
      ()=>event.ports[0].postMessage({build, ready:false})));
  });
  self.addEventListener("activate", event => event.waitUntil((async () => {
    for (const name of await self.caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await self.caches.delete(name);
    }
    await self.clients.claim();
  })()));
  self.addEventListener("fetch", event => {
    const req = event.request;
    if (req.method !== "GET" || req.cache === "no-store" || req.headers.has("Range")) return;
    const url = new URL(req.url);
    // Fragments such as #library?url=… route inside AMS. Match only the shell URL.
    if (req.mode === "navigate") url.hash = "";
    const page = req.mode === "navigate" && (url.href.split("?")[0] === appRoot.href ||
      url.href.split("?")[0] === new URL("index.html",appRoot).href);
    if (!page && url.search && url.search !== "?build=" + build) return;
    const refresh = url.searchParams.has("ams-refresh");
    url.search = "";
    const key = page ? appRoot.href : url.href;
    if (!urls.has(key)) return;
    event.respondWith((async () => {
      // Offline launches should not wait for a dead network. Only the public,
      // versioned files in this build can be returned from Cache Storage.
      const saved = await (await self.caches.open(cacheName)).match(key);
      if (saved && (!page || self.navigator?.onLine === false) && !refresh) return saved;
      try {
        const reply = await fetch(req);
        return !reply.ok && saved ? saved : reply;
      } catch (error) {
        if (!saved) throw error;
        return saved;
      }
    })());
  });
}

// A push is only a hint. Do not render arbitrary payloads, actions or URLs.
self.addEventListener("push", event => {
  if (self.registration.scope.startsWith(new URL("push/security/",appRoot).href)) {
    event.waitUntil(self.registration.showNotification("AllMyStuff", {
      body:"Review security activity in AMS.", tag:"ams-security", renotify:false,
      icon:new URL("icon-192.png",appRoot).href, data:{security:true}
    }));
    return;
  }
  event.waitUntil(Promise.all([wakeOpenChats(), notifyChat()]));
});

function appWindow(client) {
  const url = new URL(client.url);
  return url.origin === appRoot.origin &&
    (url.pathname === appRoot.pathname || url.pathname === appRoot.pathname + "index.html");
}

// The hint carries no peer data and grants no access. An open app can
// resume its authenticated outbox exchange without a click or a focus change.
async function wakeOpenChats() {
  const windows = await self.clients.matchAll({type:"window",includeUncontrolled:true});
  for (const client of windows) {
    if (!appWindow(client)) continue;
    try { client.postMessage({type:"ams-chat-wake"}); }
    catch { /* A tab may have closed. */ }
  }
}

async function notifyChat() {
  // Different paired PCs have separate worker registrations. Share the sound
  // cooldown across them. Always display a visible, replaceable notification.
  if (self.navigator?.locks) {
    return self.navigator.locks.request("ams-chat-alert", showChat);
  }
  return showChat();
}

async function showChat() {
  let silent = false;
  try {
    const marker = new URL("silent", appRoot).href;
    silent = !!await self.caches.match(marker, {cacheName:"ams-alerts-v1"});
    if (!silent && self.caches.open) {
      const cache = await self.caches.open("ams-alerts-v1");
      const key = new URL("chat-alert-at", appRoot).href;
      const previous = Number(await (await cache.match(key))?.text());
      const now = Date.now();
      silent = previous <= now && now - previous < 15000;
      if (!silent) await cache.put(key, new Response(String(now)));
    }
  } catch { /* Storage may be unavailable. */ }
  return self.registration.showNotification("AllMyStuff", {
    ...(silent ? {silent:true} : {}),
    body:"New Chat activity. Open AllMyStuff to sync messages.",
    // Every push must produce a visible notice. Replace the same Chat
    // alert without requesting another sound when multiple PCs report it.
    tag:"ams-chat", renotify:false, data:{chat:true, at:Date.now()},
    icon:new URL("icon-192.png",appRoot).href,
  });
}

self.addEventListener("notificationclick", event => {
  const { data } = event.notification;
  event.notification.close();
  event.waitUntil(openApp(data?.id, data?.chat === true, data?.security === true));
});

async function openApp(id, chat, security) {
  const url = new URL(appRoot);
  // Look up the destination locally, never follow a URL supplied in a message.
  const localId = Number.isSafeInteger(id) && id > 0 ? id : 0;
  url.hash = security ? "push-security" : chat ? "push-chat" : "notice=" + localId;
  const windows = await self.clients.matchAll({type:"window",includeUncontrolled:true});
  for (const client of windows) {
    if (!appWindow(client)) continue;
    try {
      await client.focus();
      client.postMessage(security ? {type:"ams-security"} : chat ? {type:"ams-chat"} : {type:"ams-notification", id:localId});
      return;
    } catch { /* It may have closed while focusing. */ }
  }
  await self.clients.openWindow(url.href);
}

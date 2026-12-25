const kt = "allmystuff", Ln = "terminal", Rn = "files", Mn = "camera", xn = "sites", Dn = "kvm", On = "kvm_host_power", Nn = "device-support-v1";
function Fn(e) {
  return e.scheme === "http" || e.scheme === "https";
}
function Un(e) {
  return Number.parseInt(e.slice(e.lastIndexOf(":") + 1), 10) || 0;
}
function Wn(e) {
  return e.kind === "this" || e.app === !0;
}
function Bn(e, t) {
  let n = 0;
  for (const r of e)
    (r.kind === "this" ? t : r.online) && n++;
  return { online: n, total: e.length };
}
const Re = "allmystuff-local-claim-v1";
function zn(e) {
  return e.label?.trim() || e.network_id?.trim() || e.config_id || "";
}
const In = "rooms", Vn = "chat-v2";
function jn(e) {
  const t = e.hostname?.trim();
  return t && t !== e.label ? `${e.label} (${t})` : e.label;
}
const St = {
  audio: { label: "Audio", color: "var(--m-audio)", icon: "🎙" },
  video: { label: "Video", color: "var(--m-video)", icon: "🎬" },
  display: { label: "Screen", color: "var(--m-display)", icon: "🖥" },
  input: { label: "Controls", color: "var(--m-input)", icon: "⌨️" },
  storage: { label: "Files", color: "var(--m-storage)", icon: "🗂" },
  clipboard: { label: "Clipboard", color: "var(--m-clipboard)", icon: "📋" },
  generic: { label: "Data", color: "var(--m-data)", icon: "📦" }
};
function Jn(e) {
  return St[e].color;
}
function Kn(e, t) {
  return {
    microphone: "🎙",
    speaker: "🔊",
    camera: "📷",
    display: "🖥",
    screen: "🪟",
    control: "🕹",
    controller: "⌨️",
    terminal: "📟",
    "terminal-view": "📟",
    files: "🗂",
    "files-view": "🗂",
    keyboard: "⌨️",
    mouse: "🖱",
    touchpad: "🖱",
    gamepad: "🎮",
    clipboard: "📋",
    storage: "🗂",
    system: "🔉",
    viewer: "📺",
    site: "🌐"
  }[e] ?? St[t].icon;
}
function qn(e) {
  switch (e) {
    case "http":
    case "https":
      return "🌐";
    case "ssh":
      return "🔑";
    case "postgres":
    case "mysql":
    case "mongodb":
    case "redis":
      return "🗄";
    default:
      return "🔌";
  }
}
function jt(e, t) {
  const n = (o) => {
    const l = o.indexOf("-"), f = (l >= 0 ? o.slice(0, l) : o).split(".").slice(0, 3).map((w) => Number.parseInt(w, 10) || 0);
    for (; f.length < 3; ) f.push(0);
    return { core: f, pre: l >= 0 ? o.slice(l + 1) : "" };
  }, r = n(e), a = n(t);
  for (let o = 0; o < 3; o += 1)
    if (r.core[o] !== a.core[o]) return r.core[o] < a.core[o] ? -1 : 1;
  return r.pre === a.pre ? 0 : r.pre === "" ? 1 : a.pre === "" || r.pre < a.pre ? -1 : 1;
}
function $n(e, t) {
  return !e || !t ? !1 : jt(e, t) < 0;
}
function Hn(e, t) {
  if (e === null) return "—";
  if (!t || t < 0) return Ie(e);
  const n = Ie(e), r = Ie(t), a = r.slice(r.indexOf(" ")), o = e / t * 100, l = o > 0 && o < 1 ? "<1" : String(Math.round(o));
  return (n.endsWith(a) ? n.slice(0, -a.length) : n) + "/" + r + " · " + l + "%";
}
function Ie(e) {
  if (!e) return "0 B";
  const t = ["B", "KB", "MB", "GB", "TB", "PB"];
  let n = e, r = 0;
  for (; n >= 1024 && r < t.length - 1; )
    n /= 1024, r += 1;
  return `${n >= 100 || r === 0 ? Math.round(n) : n.toFixed(1)} ${t[r]}`;
}
const Jt = {
  PCs: { desktop: "Desktop", wide: "Ultrawide", dual: "Dual displays", tower: "PC tower", imac: "All-in-one" },
  Laptops: { laptop: "Laptop", pro: "Notebook Pro", gaming: "Gaming laptop", tent: "Convertible", book: "Netbook" },
  Servers: { server: "Server", rack: "Rack mount", nas: "Storage array", cluster: "Cluster", cloud: "Cloud server" },
  Phones: { phone: "Phone", android: "Android", fold: "Foldable", tablet: "Tablet", flip: "Flip phone" },
  KVMs: { kvm: "KVM", go: "KVM Go", cube: "KVM Cube", kvmlcd: "KVM Pro", switcher: "KVM switch" },
  Other: { pi: "Pi", browser: "Browser", camera: "Camera", router: "Router", tv: "TV" }
}, Gn = ["#26bde5", "#9b75ef", "#ed569e", "#fe9271", "#ebbd4d", "#5ed18f", "#30cebb", "#7998ff", "#9ba7c2", "#484962"];
function Yn(e) {
  try {
    return Kt(JSON.parse(e ?? "null"));
  } catch {
    return;
  }
}
function Kt(e) {
  const t = e, n = t?.icon;
  if (typeof n != "string" || !Object.values(Jt).some((o) => Object.hasOwn(o, n))) return;
  const r = (o) => typeof o == "string" && /^#[0-9a-f]{6}$/i.test(o) ? o : void 0, a = r(t?.color);
  return { icon: n, color: a, trim: a && r(t?.trim) };
}
function qt(e = globalThis.navigator) {
  if (!e) return "Browser";
  const t = e.userAgent;
  return /iPad|Tablet/i.test(t) || e.platform === "MacIntel" && e.maxTouchPoints > 1 || /Android/i.test(t) && !/Mobile/i.test(t) ? "Tablet" : /iPhone|iPod|Mobile/i.test(t) ? "Phone" : "Browser";
}
function Qn(e = "", t = "", n = "") {
  const r = /^browser\b/i.test(e);
  return /\b(iOS|iPadOS|Android|iPhone|iPad|phone|tablet)\b/i.test(e + " " + t) || r && !t && /phone|ipad|tablet/i.test(n) ? "Phones" : r ? "Browsers" : "Computers";
}
function Xn(e) {
  return [e.control && "Mouse & keyboard", e.audio && "Audio", e.clipboard && "Clipboard"].filter(Boolean).join(" · ");
}
function Zn(e = "") {
  return e.replace(/^windows\b/i, "Windows");
}
function er(e, t) {
  if (t) return { icon: /\bgo\b/i.test(e) ? "go" : /pro/i.test(e) ? "kvmlcd" : "kvm" };
  for (const [n, r] of [
    [/raspberry|\bpi\b/i, "pi"],
    [/android/i, "android"],
    [/ipad|tablet/i, "tablet"],
    [/iphone|ios\b|phone/i, "phone"],
    [/browser|web app/i, "browser"],
    [/camera|webcam/i, "camera"],
    [/laptop|notebook|macbook|thinkpad/i, "laptop"],
    [/\bnas\b/i, "nas"],
    [/server|rack/i, "server"],
    [/router/i, "router"],
    [/\btv\b/i, "tv"]
  ]) if (n.test(e)) return { icon: r };
  return { icon: "desktop" };
}
const Tt = [
  ["palette", "Icon and colors"],
  ["chat", "Fleet Chat"],
  ["share", "Manage Sharing"],
  ["remote", "Remote control"],
  ["power", "Power"],
  ["wifi", "Wi-Fi"],
  ["sites", "Sites"],
  ["link", "Attach"],
  ["terminal", "Terminal"],
  ["support", "Support"],
  ["drives", "Drives"],
  ["media", "Insert Media via KVM"],
  ["files", "Files"],
  ["refresh", "Refresh details"],
  ["restartApp", "Restart app"],
  ["restartDevice", "Restart device"],
  ["forget", "Forget this node"]
], tr = Object.fromEntries(Tt), $t = Tt.map(([e]) => e);
function nr(e, t, n, r) {
  const a = { refresh: e };
  for (const [o, l] of Object.entries(n))
    l && (a[o] = e);
  return t && (a.media = a.power = t, r && (a.remote = t)), a;
}
function rr(e, t, n) {
  const r = $t.filter((o) => e[o]), a = n ? 0 : Math.max(0, Math.floor((t + 2) / 24));
  return { visible: r.slice(0, a), overflow: r.slice(a) };
}
function Ht() {
  return typeof document > "u" ? "" : document.documentElement.dataset.amsBuild ?? "";
}
function Gt(e) {
  const t = /<meta name="ams-build" content="((\d+\.\d+\.\d+(?:-[\w.-]+)?)\+[a-f0-9]{16})">/.exec(e);
  if (!t) throw new Error("Couldn’t verify the browser update. Try again later.");
  return { id: t[1], version: t[2] };
}
async function Yt(e) {
  const t = new URL("app/", document.baseURI);
  t.searchParams.set("ams-refresh", String(Date.now()));
  const n = await fetch(t, { cache: "no-store", redirect: "error", signal: e });
  if (!n.ok) throw new Error("Couldn’t reach the browser app. Check your connection.");
  return Gt(await n.text());
}
async function ar(e) {
  if (await Yt(e), e?.aborted) return;
  const t = new URL(location.href);
  t.searchParams.set("ams-refresh", String(Date.now())), location.replace(t);
}
function or(e) {
  const t = new URL(location.href);
  t.searchParams.has("ams-refresh") && (t.searchParams.delete("ams-refresh"), history.replaceState(history.state, "", t));
  let n = 0;
  const r = () => {
    document.hidden || Date.now() - n < 6e4 || (n = Date.now(), e());
  };
  document.addEventListener("visibilitychange", r), window.addEventListener("pageshow", r), window.addEventListener("online", r), setInterval(r, 60 * 6e4), r();
}
async function Qt(e) {
  const t = new URL(e.href.replace(/\.js$/, "_bg.wasm")), n = Ht();
  n && (e.search = t.search = "?build=" + n);
  const r = await import(
    /* @vite-ignore */
    e.href
  );
  return await r.default({ module_or_path: t }), r;
}
const Ge = "allmystuff/presence/v1", Et = {
  tags: [kt],
  extra: { runtime: "browser" }
}, Me = /* @__PURE__ */ new Map(), Pt = new EventTarget();
function Xt(e, t) {
  JSON.stringify(Me.get(e)) !== JSON.stringify(t ?? void 0) && (t ? Me.set(e, { icon: t.icon, color: t.color, trim: t.trim }) : Me.delete(e), Pt.dispatchEvent(new Event(e)));
}
function Ct(e, t, n) {
  Pt.addEventListener(e, t, { signal: n });
}
let Le, At;
function Ne() {
  if (!Le) {
    const e = new URL(
      /* @vite-ignore */
      "./ams-browser-core.js",
      import.meta.url
    );
    Le = Qt(e).then((t) => (At = t.browser_profile, t)).catch((t) => {
      throw Le = void 0, t;
    });
  }
  return Le;
}
function Lt(e, t) {
  const n = At?.(e.displayId, e.name, t, Date.now(), JSON.stringify({
    capabilities: e.capabilities ?? [],
    claimable: e.claimable ?? !1,
    owner: e.owner,
    fleet_id: e.fleetId,
    fleet_name: e.fleetName
  }));
  if (!n) throw new Error("Could not generate the browser device profile.");
  const r = JSON.parse(n);
  return r.summary.product = qt(), r.art = Me.get(e.displayId), e.chatFleet && (r.chat_fleet = e.chatFleet), { kind: "channel", channel: Ge, payload: r };
}
const ir = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AMS_PRESENCE_CHANNEL: Ge,
  browserCapabilities: Et,
  browserPresence: Lt,
  loadBrowserCore: Ne,
  setBrowserAppearance: Xt,
  watchBrowserAppearance: Ct
}, Symbol.toStringTag, { value: "Module" })), Zt = "allmystuff-browser", Je = "identity", De = "current", Ke = "abcdefghijklmnopqrstuvwxyz234567";
function be(e) {
  let t = 0, n = 0, r = "";
  for (const a of e)
    for (n = n << 8 | a, t += 8; t >= 5; )
      t -= 5, r += Ke[n >>> t & 31];
  return t && (r += Ke[n << 5 - t & 31]), r;
}
function en() {
  return new Promise((e, t) => {
    const n = indexedDB.open(Zt, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(Je), n.onerror = () => t(n.error), n.onsuccess = () => e(n.result);
  });
}
async function ie(e, t) {
  const n = await en();
  try {
    return await new Promise((r, a) => {
      const o = n.transaction(Je, e), l = t(o.objectStore(Je));
      o.oncomplete = () => r(l.result), o.onabort = () => a(l.error ?? o.error);
    });
  } finally {
    n.close();
  }
}
function ct() {
  return ie("readonly", (e) => e.get(De));
}
async function sr(e) {
  const t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey)), n = be(t), r = await Ne();
  return { name: e.name, id: n, displayId: r.mesh_display_id(n) };
}
function cr(e, { keepSuggested: t = !1 } = {}) {
  const n = e.trim();
  if (!n || n.length > 64) throw new Error("Enter a device name of up to 64 characters.");
  return ie("readwrite", (r) => {
    const a = r.get(De);
    return a.addEventListener("success", () => {
      const o = a.result;
      !o || t && !o.suggested || r.put({ ...o, name: n, suggested: !1 }, De);
    }), a;
  }).then((r) => {
    if (!r) throw new Error("Create a browser device first.");
    return t && !r.suggested ? r : { ...r, name: n, suggested: !1 };
  });
}
async function lr(e, { suggested: t = !1 } = {}) {
  const n = await ct();
  if (n) return n;
  const { publicKey: r, privateKey: a } = await crypto.subtle.generateKey("Ed25519", !0, ["sign", "verify"]), o = { name: e, publicKey: r, privateKey: a, suggested: t };
  try {
    return await ie("readwrite", (l) => l.add(o, De)), o;
  } catch (l) {
    if (l?.name !== "ConstraintError") throw l;
    const f = await ct();
    if (!f) throw l;
    return f;
  }
}
function lt(e, t) {
  if (typeof e != "string" || e.length !== Math.ceil(t * 8 / 5))
    throw new Error("Invalid MyOwnMesh key.");
  const n = new Uint8Array(t);
  let r = 0, a = 0, o = 0;
  for (const l of e) {
    const f = Ke.indexOf(l);
    if (f === -1) throw new Error("Invalid MyOwnMesh key.");
    a = a << 5 | f, r += 5, r >= 8 && (r -= 8, n[o++] = a >>> r & 255);
  }
  if (be(n) !== e) throw new Error("Invalid MyOwnMesh key.");
  return n;
}
const Rt = ["wss://nos.lol/", "wss://relay.primal.net/", "wss://relay.snort.social/"], Mt = "ams.signal.last-good.v1", tn = 360 * 60 * 1e3;
function nn(e) {
  if (Rt.includes(e))
    try {
      localStorage.setItem(Mt, JSON.stringify({ url: e, at: Date.now() }));
    } catch {
    }
}
function ut(e, t) {
  const n = t.trim();
  try {
    return JSON.stringify([e, new URL(n).href]);
  } catch {
    return JSON.stringify([e, n]);
  }
}
function xt(e) {
  return e.length > 0 && e.every((t) => ut("nostr", t) === ut("nostr", "wss://myownmesh.com"));
}
function rn(e, t, n = [], r = !0) {
  const a = e.map((l) => new URL(l).href);
  if (!a.length || t === !1 || t !== !0 && !xt(a)) return [];
  const o = Rt.filter((l) => !a.includes(l) && !n.some((f) => {
    const w = f.toLowerCase().trim();
    return w === new URL(l).hostname || w.replace(/\/$/, "") === l.slice(0, -1);
  }));
  if (!r) return o;
  try {
    const l = JSON.parse(localStorage.getItem(Mt) ?? "null"), f = Date.now() - l?.at;
    if (f >= 0 && f < tn && o.includes(l.url))
      return [l.url, ...o.filter((w) => w !== l.url)];
  } catch {
  }
  return o;
}
function an(e, t, n, r) {
  const a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), l = performance.now();
  let f, w = !1;
  function d() {
    for (const m of o) m();
    o.clear();
  }
  function p() {
    if (w || !e.length) return;
    clearTimeout(f);
    const m = o.size > 0, h = r ? r.next_ms(m, performance.now() - l, n) : a.size ? m ? 0 : void 0 : m ? void 0 : n ?? 2e4;
    h !== void 0 && (h > 0 ? f = setTimeout(r ? p : g, h) : m ? d() : g());
  }
  function g() {
    w || a.size || o.size || e.forEach((m, h) => {
      const k = setTimeout(() => {
        if (w || !o.size) return;
        const A = t(m);
        w || !o.size ? A() : o.add(A);
      }, h * 350);
      o.add(() => clearTimeout(k));
    });
  }
  function S(m, h) {
    w || h === a.has(m) || (h ? a.add(m) : a.delete(m), r?.update(m, h, performance.now() - l), p());
  }
  return p(), {
    available(m) {
      S(m, !0);
    },
    lost(m) {
      S(m, !1);
    },
    stop() {
      w || (w = !0, clearTimeout(f), d(), r?.free());
    }
  };
}
function on(e) {
  let t = !1, n = !1, r = !1;
  return {
    request: () => {
      if (!t) {
        if (n) {
          r = !0;
          return;
        }
        n = !0, (async () => {
          do {
            r = !1;
            try {
              await e();
            } catch {
            }
          } while (!t && r);
          n = !1;
        })();
      }
    },
    stop: () => {
      t = !0, r = !1;
    }
  };
}
let xe;
function ur(e) {
  xe = e;
}
function O(e) {
  return xe && Object.hasOwn(xe, e) ? xe[e] : void 0;
}
function re(e, t = (n) => {
  console.debug("Native event listener was already released:", n);
}) {
  let n = !0;
  return () => {
    if (n) {
      n = !1;
      try {
        const r = e();
        r && typeof r.then == "function" && r.catch(t);
      } catch (r) {
        t(r);
      }
    }
  };
}
const sn = "0.6.12";
function fr() {
  return c("sharing_connection", { payload: { action: "create_contact" } });
}
async function dr(e) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((r) => r.c), n = O("sharing_connection");
  return n ? await n({ payload: e }) : t("sharing_connection", { payload: e });
}
function pr(e) {
  return c("sharing_connection", { payload: { action: "device_style", ...e } });
}
async function mr() {
  return await b("host_wifi_scan", {}) ?? { supported: !1, current: null, networks: [], note: null };
}
async function wr(e, t, n) {
  if (!i()) throw new Error("not available in the browser preview");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return r("kvm_api", {
    port: e,
    path: t,
    method: n?.method,
    body: n?.body,
    timeoutMs: n?.timeoutMs
  });
}
function i() {
  return typeof window < "u" && "__TAURI_INTERNALS__" in window;
}
function cn() {
  if (typeof navigator > "u") return !1;
  const e = navigator.userAgent;
  return /Android|iPhone|iPad|iPod/i.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 2;
}
function hr() {
  return i() ? c("local_file_mapped_drives") : Promise.resolve([]);
}
async function c(e, t = {}) {
  const n = O(e);
  if (n) return await n(t);
  if (!i()) throw new Error("this action needs the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return r(e, t);
}
function yr() {
  return i() || O("local_file_locations") ? c("local_file_locations") : Promise.resolve([
    { id: "home", label: "Home", path: "/Users/you", kind: "favorite" },
    { id: "desktop", label: "Desktop", path: "/Users/you/Desktop", kind: "favorite" },
    { id: "documents", label: "Documents", path: "/Users/you/Documents", kind: "favorite" },
    { id: "downloads", label: "Downloads", path: "/Users/you/Downloads", kind: "favorite" }
  ]);
}
function _r() {
  return c("fleetfiles_local_desktop");
}
function vr(e, t) {
  if (!i() && !O("local_file_list")) {
    const n = Math.floor(Date.now() / 1e3);
    return Promise.resolve({
      id: `demo-directory:${e}`,
      path: e,
      platform: navigator.platform.includes("Win") ? "windows" : "macos",
      entries: [
        { id: "demo-projects", name: "Projects", path: `${e}/Projects`, dir: !0, size: 0, modified: n - 7200, hidden: !1, symlink: !1 },
        { id: "demo-photos", name: "Photos", path: `${e}/Photos`, dir: !0, size: 0, modified: n - 86400, hidden: !1, symlink: !1 },
        { id: "demo-plan", name: "Fleet storage plan.md", path: `${e}/Fleet storage plan.md`, dir: !1, size: 18432, modified: n - 900, hidden: !1, symlink: !1 },
        { id: "demo-design", name: "Canvas design.png", path: `${e}/Canvas design.png`, dir: !1, size: 24e5, modified: n - 3600, hidden: !1, symlink: !1 },
        { id: "demo-budget", name: "Storage budget.xlsx", path: `${e}/Storage budget.xlsx`, dir: !1, size: 89216, modified: n - 172800, hidden: !1, symlink: !1 }
      ],
      nextCursor: null,
      complete: !0
    });
  }
  return c("local_file_list", { path: e, cursor: t });
}
async function gr(e, t) {
  if (!i()) return () => {
  };
  const [{ listen: n }, { invoke: r }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./core-BGGCaPHL.js").then((h) => h.c)
  ]);
  let a = null, o = 0, l = null, f = !1;
  const w = re(await n(
    "allmystuff://local-directory-changed",
    ({ payload: h }) => {
      h.token === a && t(h);
    }
  )), d = () => {
    l !== null && window.clearTimeout(l), l = null;
  }, p = (h) => {
    h !== null && r("local_directory_unwatch", { token: h }).catch(() => {
    });
  }, g = async () => {
    const h = a, k = await r("local_directory_watch", { path: e });
    if (f) {
      p(k.token);
      return;
    }
    a = k.token, o = Date.now() + k.leaseMs, p(h), S(k.leaseMs * 0.8);
  }, S = (h) => {
    d(), !(f || document.visibilityState !== "visible") && (l = window.setTimeout(() => {
      l = null, g().catch((k) => {
        console.info("Local directory watcher lease renewal failed:", k);
      });
    }, Math.max(1e3, h)));
  }, m = () => {
    if (document.visibilityState !== "visible") {
      d();
      return;
    }
    const h = o - Date.now();
    h <= 0 ? g().catch((k) => {
      console.info("Local directory watcher could not resume:", k);
    }) : S(h * 0.8);
  };
  document.addEventListener("visibilitychange", m);
  try {
    await g();
  } catch (h) {
    throw f = !0, document.removeEventListener("visibilitychange", m), w(), h;
  }
  return () => {
    f || (f = !0, d(), document.removeEventListener("visibilitychange", m), w(), p(a), a = null);
  };
}
async function br(e, t, n) {
  const { convertFileSrc: r } = await import("./core-BGGCaPHL.js").then((o) => o.c), a = await c("open_chat_video", { path: e, size: t, sha256: n });
  return {
    url: r(a, "ams-video"),
    read: async (o, l) => new Uint8Array(await c("read_chat_video", { id: a, start: o, end: l })),
    release: () => void c("close_chat_video", { id: a }).catch(() => {
    })
  };
}
async function kr(e, t, n, r) {
  const a = await c("chat_image", { path: e, size: t, sha256: n, id: r });
  return new Blob([a]);
}
function Sr(e, t) {
  return c("chat_download_exists", { path: e, size: t });
}
function Tr(e, t, n, r, a) {
  const { name: o, size: l, sha256: f } = t;
  return c("save_chat_image", { id: e, file: { name: o, size: l, sha256: f }, path: n, saveAs: r, folder: a });
}
function Er(e) {
  return i() || O("local_file_preview") ? c("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function Pr(e) {
  return i() ? c("local_file_icon", { path: e }) : Promise.resolve(null);
}
function Cr(e, t = !1, n) {
  return c("local_file_open", { path: e, reveal: t, application: n });
}
function Ar(e) {
  return c("local_file_context_menu", { path: e });
}
function Lr(e, t, n = !1) {
  return c("local_file_mkdir", { parent: e, name: t, unique: n });
}
function Rr(e, t) {
  return c("local_file_rename", { path: e, name: t });
}
function Mr(e) {
  return c("local_file_trash", { paths: e });
}
function xr(e, t, n, r = []) {
  return c("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function Dr() {
  return c("local_file_operation_undo");
}
function Or() {
  return c("local_file_operation_redo");
}
function Nr() {
  return c("local_file_operation_state");
}
function Fr(e) {
  return c("local_file_clipboard_set", { paths: e });
}
function Ur() {
  return c("local_file_clipboard_get");
}
function Wr(e, t) {
  return c("local_file_transfer_scan", { id: e, paths: t });
}
function Br(e, t, n, r, a, o) {
  return c("local_file_transfer_start", {
    id: e,
    routeId: t,
    paths: n,
    destination: r,
    expectedFiles: o.files,
    targetLabel: a,
    expectedFolders: o.folders,
    expectedBytes: o.bytes
  });
}
function zr(e) {
  return c("local_file_transfer_cancel", { id: e });
}
function Ir(e) {
  return c("local_file_operation_dismiss", { id: e });
}
async function Vr() {
  try {
    return await c("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function jr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return re(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function Jr() {
  return c("lan_bridge_status");
}
function Kr() {
  return i() ? c("fleet_service_profiles") : Promise.resolve({ profiles: [] });
}
function qr() {
  return i() ? c("fleet_storage_local_volumes") : Promise.resolve([]);
}
function $r(e, t, n = 256) {
  return c("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function Hr(e, t, n = 256) {
  return c("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function Gr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return re(await t("allmystuff://fleetfiles-changed", e));
}
function Yr(e, t, n = 128) {
  return c("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function Qr(e) {
  return c("fleetfiles_activity", { paths: e });
}
function Xr(e, t) {
  return c("fleetfiles_storage_action", { paths: e, action: t });
}
function Zr(e) {
  return c("fleetfiles_materialize", { path: e });
}
function ea(e, t) {
  return c("fleetfiles_restore_version", { path: e, version: t });
}
function ta() {
  return c("fleet_storage_status");
}
function na(e) {
  return c("fleet_storage_set_policy", { policy: e });
}
function ra(e, t, n, r) {
  return c("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function aa(e, t) {
  return c("fleet_storage_set_device_role", { device: e, role: t });
}
async function oa(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://fleet-storage",
    (n) => e(n.payload.plan)
  );
}
function ia(e, t) {
  return i() ? c("files_namespace_adopt", {
    parent: e,
    observations: t
  }) : Promise.resolve(
    t.map((n) => ({
      provisionalId: n.provisionalId,
      entryId: n.provisionalId,
      objectId: n.nativeId,
      version: 1
    }))
  );
}
function sa() {
  return i() || O("files_canvas_snapshot") ? c("files_canvas_snapshot") : Promise.resolve([]);
}
function ca() {
  return i() ? c("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function la() {
  return i() ? c("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function ua(e) {
  return c("app_library_purge_tombstones", { scope: e });
}
function fa() {
  return c("app_pin_status");
}
function da(e, t, n) {
  return c("app_bundle_send", { scope: e, peer: t, packet: n });
}
async function pa(e) {
  if (!i()) {
    const n = (r) => e(r.detail);
    return window.addEventListener("ams-app-bundle", n), () => window.removeEventListener("ams-app-bundle", n);
  }
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return re(await t("allmystuff://app-bundle", (n) => e(n.payload)));
}
function ma(e, t) {
  return c(t ? "app_library_apply" : "app_library_snapshot", { scope: e, mutations: t });
}
async function wa(e) {
  if (!i()) {
    const n = (r) => e(r.detail);
    return window.addEventListener("ams-apps-changed", n), () => window.removeEventListener("ams-apps-changed", n);
  }
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return re(await t("allmystuff://apps", (n) => e(n.payload.scope)));
}
function ha(e) {
  return i() || O("files_canvas_apply") ? c("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function ya(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return re(await t(
    "allmystuff://files-canvas",
    (n) => e(n.payload.records)
  ));
}
async function _a() {
  if (!i()) return sn;
  try {
    const { getVersion: e } = await import("./app-b81A3SEq.js");
    return await e();
  } catch (e) {
    return console.warn("app version unavailable:", e), null;
  }
}
async function va(e) {
  if (i())
    try {
      const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
      await t().setTitle(e), window.dispatchEvent(new CustomEvent("allmystuff:window-title", { detail: e }));
    } catch (t) {
      console.warn("set window title failed:", t);
    }
}
async function b(e, t) {
  const n = O(e);
  if (n) return await n(t ?? {});
  if (!i()) return null;
  try {
    const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
    return await r(e, t);
  } catch (r) {
    return console.warn(`backend command ${e} failed:`, r), null;
  }
}
function ga(e) {
  console.info(e), b("client_log", { line: e });
}
function ba() {
  return b("scan_self");
}
let E;
function ka(e) {
  return !!E && !E.hasVideoTrack(e);
}
function Sa(e) {
  E = e;
}
function Ta(e, t, n, r, a, o) {
  return E ? Promise.resolve(E.connect(e, t, n, a ?? void 0, r, o ?? void 0)) : b("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: a ?? null,
    room: o ?? null
  });
}
function Ea(e, t) {
  return E ? (E.tune(e, t), Promise.resolve(null)) : b("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function Pa(e) {
  return b("route_dials", { routeId: e });
}
function Ca(e, t) {
  return b("labs_set", { on: e, feature: null });
}
function Aa(e) {
  return E ? (E.refresh(e), Promise.resolve(null)) : b("video_refresh", { routeId: e });
}
function La(e, t, n, r) {
  return E ? (E.feedback(e, t, n, r), Promise.resolve(null)) : b("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function Ra(e, t = !1) {
  return E ? (E.disconnect(e, t), Promise.resolve(null)) : b("disconnect_route", { routeId: e, closeApplication: t });
}
function Ma(e) {
  return b("retain_route", { routeId: e });
}
async function xa(e, t, n, r) {
  if (!i()) return null;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return a("drive_map", { target: e, root: t, label: n, mount: r });
}
async function Da(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("drive_map_from", { source: e, root: t, label: n, mount: r });
}
async function Oa() {
  if (!i()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return e("native_drives");
}
async function Na() {
  if (!i()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return (await e("drive_mappings")).mappings ?? [];
}
async function Fa(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("drive_refresh", { mapping: e });
}
async function Ua(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("drive_unmap", { mapping: e, source: t, target: n });
}
async function Wa(e, t, n) {
  if (!i()) return null;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return await r("folder_share_from", { source: e, path: t, label: n });
}
async function Ba(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("folder_open", { source: e, folder: t, mount: n });
}
async function za(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("folder_open_on", { target: e, source: t, folder: n, mount: r });
}
async function Ia(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("kvm_media_stage", { source: e, kvm: t, path: n, label: r });
}
async function Va(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("kvm_media_unmount", { kvm: e });
}
async function ja() {
  if (!i()) return null;
  const { open: e } = await import("./index-CkROt015.js"), t = await e({
    multiple: !1,
    directory: !1,
    filters: [{ name: "Bootable disk images", extensions: ["iso", "img"] }]
  });
  return typeof t == "string" ? t : null;
}
async function Ja(e, t = !1) {
  if (O("claim_node")) return c("claim_node", { node: e, publicOnce: t });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("claim_node", { node: e, publicOnce: t });
}
async function Ka(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("share_grant", { person: e, node: t, grant: n });
}
async function qa(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("share_revoke", { person: e, grantId: t });
}
async function $a(e) {
  if (O("share_stop")) return c("share_stop", { person: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function Ha(e) {
  !i() && !O("upgrade_node") || await c("upgrade_node", { node: e });
}
async function Ga(e) {
  !i() && !O("restart_node") || await c("restart_node", { node: e });
}
async function Ya() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function Qa(e) {
  !i() && !O("restart_device") || await c("restart_device", { node: e });
}
async function Xa(e) {
  !i() && !O("refresh_node") || await c("refresh_node", e ? { node: e } : {});
}
function Za(e, t, n = !1) {
  return i() || O("set_claimable") ? c("set_claimable", { claimable: e, publicMeshes: t, privateId: n }) : Promise.resolve(null);
}
function eo(e) {
  return i() || O("set_public_claims") ? c("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function to(e, t, n) {
  const r = (p, g) => c("phone_pairing", { action: p, code: e, peer: g }), { number: a } = await r("open");
  let o = !0, l, f;
  function w() {
    o && (o = !1, clearTimeout(l), r("cancel").catch(() => {
    }));
  }
  async function d() {
    try {
      const p = await r("poll");
      if (!o) return;
      if (f && p?.id !== f) throw Error("The phone changed or disconnected. Scan a new code.");
      p && !f && (f = p.id, t(p)), l = setTimeout(d, 800);
    } catch (p) {
      o && (w(), n(String(p)));
    }
  }
  return d(), { number: a, close: w, async approve(p) {
    if (!o || !f || p !== f) throw Error("Start pairing again.");
    o = !1, clearTimeout(l), await r("approve", p);
  } };
}
async function no(e, t = !1) {
  if (O("claim_via_code")) return c("claim_via_code", { code: e, publicOnce: t });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function ro(e, t) {
  !i() && !O("kvm_attach") || await c("kvm_attach", { node: e, target: t });
}
async function ao(e) {
  !i() && !O("kvm_detach") || await c("kvm_detach", { node: e });
}
async function oo(e, t) {
  !i() && !O("kvm_mesh_add") || await c("kvm_mesh_add", { node: e, networkId: t });
}
async function io(e, t) {
  !i() && !O("kvm_mesh_remove") || await c("kvm_mesh_remove", { node: e, networkId: t });
}
async function so(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function co(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function lo() {
  return b("session_snapshot");
}
async function uo(e, t, n = !1) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function fo() {
  return i() && !cn() ? new URLSearchParams(window.location.search).get("ams-app") : null;
}
function po(e) {
  return c("local_client", e);
}
function mo(e, t, n, r = !1) {
  return c("launch_app_view", { page: e, filter: t, selected: n, inline: r });
}
function ln() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function wo(e, t) {
  return E ? (E.input(e, t), Promise.resolve(null)) : b("send_input", { routeId: e, action: t });
}
async function ho(e) {
  if (E) return c("clipboard_paste", { routeId: e });
  if (!i()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function yo(e, t) {
  if (E) return c("clipboard_drop", { routeId: e, files: t });
  if (!i()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function _o(e) {
  if (!i()) return () => {
  };
  const [{ getCurrentWebview: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./webview-CqJoMSyE.js"),
    import("./window-BiBi3NFn.js")
  ]), r = await n().scaleFactor();
  return t().onDragDropEvent((a) => {
    const o = a.payload;
    if (o.type === "leave") {
      e({ type: "leave" });
      return;
    }
    const l = o.position.x / r, f = o.position.y / r;
    o.type === "over" ? e({ type: "over", x: l, y: f }) : e({ type: o.type, paths: o.paths, x: l, y: f });
  });
}
function vo(e) {
  return E ? c("clipboard_pull", { routeId: e }) : b("clipboard_pull", { routeId: e });
}
function un(e, t, n) {
  if (n < 28) return null;
  const r = new DataView(e, t, 28), a = r.getUint8(0);
  return a !== 1 && a !== 2 && a !== 3 ? null : {
    kind: a === 3 ? "raw" : a === 2 ? "h264" : "jpeg",
    key: (r.getUint8(1) & 1) === 1,
    width: r.getUint32(4, !0),
    height: r.getUint32(8, !0),
    sourceWidth: r.getUint32(12, !0),
    sourceHeight: r.getUint32(16, !0),
    seq: Number(r.getBigUint64(20, !0)),
    data: new Uint8Array(e.slice(t + 28, t + n))
  };
}
async function go(e, t, n) {
  if (E) return E.watchVideo(e, t);
  if (!i()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((p) => p.c), { listen: a } = await import("./event-BZd9QWXi.js"), o = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let l = !1;
  const f = on(async () => {
    const p = await r("video_poll", { routeId: e });
    if (l || !(p instanceof ArrayBuffer)) return;
    const g = new DataView(p);
    let S = 0;
    for (; S + 4 <= p.byteLength; ) {
      const m = g.getUint32(S, !0);
      if (S += 4, m === 0 || S + m > p.byteLength) break;
      const h = un(p, S, m);
      S += m, h && t(h);
    }
  }), w = await a("allmystuff://video-ready", (p) => {
    p.payload === e && f.request();
  }), d = setInterval(f.request, 16);
  return () => {
    l = !0, f.stop(), clearInterval(d), w(), r("video_unwatch", { routeId: e, token: o }).catch(() => {
    });
  };
}
async function bo(e, t) {
  if (E) return E.watchStatus(e, t);
  if (!i()) return () => {
  };
  const { listen: n } = await import("./event-BZd9QWXi.js"), r = await n(
    "allmystuff://video-status",
    (a) => {
      a.payload.route === e && t(a.payload);
    }
  );
  return () => r();
}
async function ko(e, t) {
  if (!i()) return () => {
  };
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://control-panel-applet",
    ({ payload: r }) => {
      r.route === e && t(r.key, r.title);
    }
  );
}
async function So(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function To() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function Eo() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function Po(e, t) {
  if (E) return E.sendTerminal(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function Co(e, t) {
  if (E) return E.watchTerminal(e, t);
  if (!i()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((p) => p.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("term_watch", { routeId: e });
  let o = !1, l = !1;
  const f = async () => {
    if (!(o || l)) {
      l = !0;
      try {
        const p = await n("term_poll", { routeId: e });
        if (o || !(p instanceof ArrayBuffer)) return;
        const g = new DataView(p);
        let S = 0;
        for (; S + 4 <= p.byteLength; ) {
          const m = g.getUint32(S, !0);
          if (S += 4, S + m > p.byteLength) break;
          m > 0 && t(new Uint8Array(p.slice(S, S + m))), S += m;
        }
      } catch {
      } finally {
        l = !1;
      }
    }
  }, w = await r("allmystuff://term-ready", (p) => {
    p.payload === e && f();
  }), d = setInterval(() => void f(), 50);
  return f(), () => {
    o = !0, clearInterval(d), w(), n("term_unwatch", { routeId: e, token: a }).catch(() => {
    });
  };
}
async function Ao(e) {
  if (E) return E.onTermExit(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function Lo(e) {
  if (E) return E.onTermResize(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function Ro(e) {
  return E ? (E.requestTerminalSessions(e), null) : b("terminal_sessions", { node: e });
}
async function Mo(e) {
  if (E) return E.onTerminalSessions(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function xo(e) {
  i() && await b("open_files_window", { node: e });
}
function Do() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
function Oo() {
  if (typeof window > "u") return null;
  const e = new URLSearchParams(window.location.search).get("files-workspace");
  if (!e) return null;
  try {
    const t = e.replaceAll("-", "+").replaceAll("_", "/"), n = t + "=".repeat((4 - t.length % 4) % 4), r = atob(n), a = Uint8Array.from(r, (o) => o.charCodeAt(0));
    return new TextDecoder().decode(a);
  } catch {
    return null;
  }
}
function No(e, t) {
  if (E) {
    const n = E.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return c("connect_route", { from: e, to: t, media: "generic" });
}
let ke;
function Fo(e) {
  ke = e;
}
async function Uo(e, t) {
  if (ke) return ke.sendEvent(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function Wo(e, t) {
  if (ke) return ke.watch(e, t);
  if (!i()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((g) => g.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("file_watch", { routeId: e }), o = new TextDecoder();
  let l = !1, f = !1;
  const w = async () => {
    if (!(l || f)) {
      f = !0;
      try {
        const g = await n("file_poll", { routeId: e });
        if (l || !(g instanceof ArrayBuffer)) return;
        const S = new DataView(g);
        let m = 0;
        for (; m + 4 <= g.byteLength; ) {
          const h = S.getUint32(m, !0);
          if (m += 4, h === 0 || m + h > g.byteLength) break;
          try {
            t(
              JSON.parse(
                o.decode(new Uint8Array(g, m, h))
              )
            );
          } catch {
          }
          m += h;
        }
      } catch {
      } finally {
        f = !1;
      }
    }
  }, d = await r("allmystuff://file-ready", (g) => {
    g.payload === e && w();
  }), p = setInterval(() => void w(), 100);
  return w(), re(() => {
    l = !0, clearInterval(p);
    const g = d();
    return n("file_unwatch", { routeId: e, token: a }).catch(() => {
    }), g;
  });
}
function Bo(e) {
  return c("chat_action", { payload: { action: "attachment_sources", id: e } });
}
function zo(e, t, n) {
  return c("chat_action", { payload: { action: "photo_cache", id: e, save: t, folder: n } });
}
async function Io(e, t, n, r) {
  if (!i()) throw new Error("Downloads need the desktop app");
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await a("file_download", { routeId: e, req: t, name: n, folder: r });
}
async function Vo(e, t, n, r, a) {
  if (!i()) throw new Error("Opening a fleet file needs the desktop app");
  return c("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: a
  });
}
async function jo(e, t) {
  return i() ? c("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function Jo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return re(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function Ko(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function qo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function $o(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function Ho(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function Go(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function Yo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function Qo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function Xo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function Zo(e, t) {
  return await b("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function ei(e, t) {
  return b("room_set_share_peers", { tokens: e, members: t });
}
function ti(e) {
  return b("room_unshare", { tokens: e });
}
function ni(e, t) {
  return b("room_scope_set", { room: e, members: t });
}
function ri(e) {
  return b("room_scope_leave", { room: e });
}
async function ai(e = "Share files with the call") {
  if (!i()) return [];
  try {
    const { open: t } = await import("./index-CkROt015.js"), n = await t({
      multiple: !0,
      directory: !1,
      title: e
    });
    return n == null ? [] : Array.isArray(n) ? n : [n];
  } catch (t) {
    return console.warn("file picker failed:", t), [];
  }
}
async function oi(e = "Choose a drive or folder to map") {
  if (!i()) return null;
  try {
    const { open: t } = await import("./index-CkROt015.js"), n = await t({
      multiple: !1,
      directory: !0,
      title: e
    });
    return typeof n == "string" ? n : null;
  } catch (t) {
    return console.warn("drive folder picker failed:", t), null;
  }
}
async function ii(e) {
  if (i()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function si() {
  if (i()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function ci(e) {
  if (i()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function li() {
  if (!i()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function ui(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function fi() {
  return b("owned_roster");
}
async function di(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function pi() {
  if (O("fleet_leave")) return c("fleet_leave");
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function mi() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function wi() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function hi(e, t) {
  if (O("fleet_kick")) return c("fleet_kick", { device: e });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function yi(e) {
  return c("fleet_start", { name: e });
}
async function _i(e) {
  if (O("fleet_set_name")) return c("fleet_set_name", { name: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
function vi(e) {
  return c("fleet_management", { input: e });
}
async function gi(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function bi(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function ki(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("fleet_set_hubs", {
    ring: e,
    hubs: t,
    redundancy: n ?? null,
    code: r ?? null
  });
}
async function Si() {
  if (!i()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
async function Ti() {
  if (!i()) throw new Error("desktop app only");
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_enroll");
}
async function Ei(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function Pi() {
  return b("cec_status");
}
function Ci() {
  return c("agent_skill_integrations");
}
function Ai(e) {
  return c("agent_skill_install", { harness: e });
}
function Li() {
  return b("machine_specs");
}
function Ri(e, t = "status", n, r) {
  return c("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function Mi(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function xi(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function Di() {
  const e = await b("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function Oi(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function Ni(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function Fi(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function Ui() {
  const e = await b("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function Wi() {
  const e = await b("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function Bi() {
  await b("cec_cancel_dial");
}
async function zi(e) {
  !i() && !O("forget_node") || await c("forget_node", { node: e });
}
async function Ii(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function Vi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function ji(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function Ji(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function Ki(e, t) {
  return b("cec_chat_send", { peer: e, text: t });
}
async function qi(e) {
  const t = await b("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function $i(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function Hi(e, t) {
  return await b("room_send", { members: e, message: t }) ?? 0;
}
async function Gi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function Yi(e) {
  i() && await c("open_room_window", { room: e });
}
function Qi() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function Xi(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function Zi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function es() {
  if (i())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function ts(e, t) {
  if (!i() || typeof navigator > "u" || !/Macintosh|Mac OS X/.test(navigator.userAgent) || navigator.maxTouchPoints > 2)
    return !1;
  try {
    const { getCurrentWindow: n, LogicalPosition: r } = await import("./window-BiBi3NFn.js"), a = n();
    if (e) {
      await a.setFocus(), t && await a.setCursorPosition(new r(t.x, t.y)), await a.setCursorGrab(!0);
      try {
        await a.setCursorVisible(!1);
      } catch (o) {
        throw await a.setCursorGrab(!1), o;
      }
    } else
      await a.setCursorGrab(!1), await a.setCursorVisible(!0);
    return !0;
  } catch (n) {
    return console.warn(`native macOS pointer ${e ? "capture" : "release"} failed:`, n), !1;
  }
}
async function ns() {
  if (!i()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (ln() || dn()?.startsWith("cap:")) && b("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function fn() {
  if (!i()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function rs(e) {
  let t = !1, n = 0;
  const r = () => {
    const a = ++n;
    fn().then(
      (o) => {
        !t && a === n && e(o);
      },
      () => {
        !t && a === n && e(!1);
      }
    );
  };
  return window.addEventListener("resize", r), window.addEventListener("focus", r), window.addEventListener("allmystuff:window-fullscreen", r), document.addEventListener("fullscreenchange", r), r(), () => {
    t = !0, n++, window.removeEventListener("resize", r), window.removeEventListener("focus", r), window.removeEventListener("allmystuff:window-fullscreen", r), document.removeEventListener("fullscreenchange", r);
  };
}
async function as(e, t, n = "automatic", r) {
  return await b("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function os(e) {
  return await b("saved_console_popouts", { node: e }) ?? [];
}
function dn() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function is() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function ss(e, t = !1) {
  return c("open_toolbox_window", { peer: e, support: t });
}
async function cs(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return re(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const ls = (e) => c("toolbox", { node: e, operation: { kind: "catalog" } }), us = (e) => c("toolbox", { node: e, operation: { kind: "health" } }), fs = () => c("toolbox", { node: "local", operation: { kind: "cached_health" } }), ds = (e) => c("toolbox", { node: e, operation: { kind: "fix_all" } }), ps = (e) => c("toolbox", { node: e, operation: { kind: "fix_all_status" } }), ms = (e) => c("toolbox", { node: e, operation: { kind: "recent_events" } });
async function ws(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const hs = (e, t) => c("toolbox", { node: e, operation: { kind: "start", tool: t } }), ys = (e, t) => c("toolbox", { node: e, operation: { kind: "status", run: t } });
async function _s(e) {
  await c("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const vs = (e, t, n, r, a) => c("toolbox", {
  node: e,
  operation: {
    kind: "resize_window",
    tool: t,
    width: n,
    height: r,
    logical: a === void 0,
    viewer_scale_milli: a
  }
});
async function gs(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function bs() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
async function ks(e) {
  i() && await b("open_chat_window", { peer: e });
}
function Ss() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function Ts(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function Es(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function Ps() {
  const e = await b("site_scan");
  return Array.isArray(e) ? e : null;
}
async function Cs() {
  const e = await b("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function As(e) {
  if (!i()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function Ls(e, t, n = !0, r = n) {
  return b("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function Rs(e, t, n = !0) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function Ms() {
  const e = await b("site_mappings");
  return Array.isArray(e) ? e : [];
}
function xs(e) {
  return b("site_remote_list", { node: e });
}
function Ds(e, t) {
  return b("site_remote_set_exposed", { node: e, exposed: t });
}
async function Os(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function Ns() {
  return b("update_status");
}
function Fs() {
  return b("component_status");
}
async function Us(e) {
  if (!i()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function Ws(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function Bs() {
  return b("update_check");
}
function zs() {
  return b("update_apply");
}
async function Is() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function Vs(e) {
  return b("update_set_prefs", { prefs: e });
}
function js() {
  return b("update_latest_version");
}
function Js() {
  return b("service_status");
}
async function Te(e) {
  if (!i())
    return {
      ok: !1,
      output: "The background service needs the desktop app"
    };
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t(e);
}
function Ks() {
  return Te("service_install");
}
function qs() {
  return Te("service_start");
}
function $s() {
  return Te("service_stop");
}
function Hs() {
  return Te("service_restart");
}
function Gs() {
  return Te("service_uninstall");
}
function Ys() {
  return b("debug_logging_get");
}
async function Qs(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function Xs() {
  return b("window_behavior_get");
}
function Zs(e) {
  return b("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function ec(e, t) {
  return c("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function tc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return re(await t("allmystuff://auto-hide-mouse-changed", e));
}
function nc() {
  return b("autostart_get");
}
async function rc(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function ac(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function oc(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function ic(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return re(await t("allmystuff://backend-ready", () => e()));
}
async function K(e, t) {
  return c(e, t);
}
const sc = () => K("mesh_identity"), cc = (e) => K("mesh_identity_set_label", { label: e });
async function lc() {
  const e = await K("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const uc = (e, t) => c("set_performance_foreground", { foreground: e, observedAt: t }), fc = () => c("performance_history"), dc = (e = !1) => c("performance_temperatures", { refreshCpu: e }), pc = () => c("performance_settings"), mc = (e) => c("set_performance_settings", { settings: e }), wc = (e) => c("performance_sampling", { patch: e });
async function hc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function yc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function _c(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const vc = (e = !1) => c("performance_pawnio", { install: e }), gc = (e) => c("traffic_capture", { action: e });
async function bc(e) {
  if (O("on_traffic_capture")) return c("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const kc = () => c("open_performance_window"), Sc = (e) => c("resize_performance_window", { compact: e }), Tc = (e) => c("open_performance_destination", { destination: e });
async function Ec(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function Pc(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function Cc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Ac = (e) => K("mesh_network_add", { config: e }), Lc = (e) => K("mesh_network_update", { config: e }), Rc = (e) => K("mesh_network_remove", { network: e });
async function Mc() {
  const e = await K("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const xc = (e, t) => K("network_set_enabled", { network: e, enabled: t }), Dc = (e = {}) => K("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function Oc() {
  const e = await K(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function Nc(e) {
  const t = await K("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const Fc = (e, t, n) => K("mesh_roster_approve", { network: e, deviceId: t, label: n }), Uc = (e, t) => K("mesh_roster_remove", { network: e, deviceId: t });
async function Wc(e) {
  const t = await K("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function Bc() {
  if (!i()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function zc(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://event",
    (n) => e(n.payload)
  );
}
const Dt = "wss://myownmesh.com", Ot = "stun:stun.myownmesh.com:3478", Nt = "turn:turn.myownmesh.com:3478", Ft = "guest", Ut = "theguestpassword";
function pn() {
  return `net_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function Ic(e) {
  const t = e.signaling ?? [Dt], n = e.stun ?? [Ot], r = e.turn ?? [
    {
      url: Nt,
      username: Ft,
      credential: Ut
    }
  ];
  return {
    id: pn(),
    network_id: e.networkId,
    label: e.label?.trim() || void 0,
    signaling: t.length > 0 ? { servers: t, public_fallback: xt(t) } : void 0,
    stun_servers: n.length > 0 ? n.map((a) => ({ urls: [a] })) : void 0,
    turn_servers: r.length > 0 ? r.map((a) => ({
      urls: [a.url],
      username: a.username || void 0,
      credential: a.credential || void 0
    })) : void 0,
    auto_approve: e.autoApprove ?? !0
  };
}
async function Vc(e, t) {
  if (O("mesh_network_export_file"))
    return K("mesh_network_export_file", { path: e, config: t });
  if (!i()) return null;
  const { save: n } = await import("./index-CkROt015.js"), r = await n({
    defaultPath: e,
    filters: [{ name: "AllMyStuff network settings", extensions: ["json"] }]
  });
  return r ? (await K("mesh_network_export_file", {
    path: r,
    config: t
  }), r) : null;
}
function mn(e) {
  const { type: t, sdp: n } = e;
  if (!n?.includes("msid:myownmesh video-0")) return e;
  const r = n.split(/(?=^m=)/m).map((a) => {
    if (!a.startsWith("m=video ") || !/^a=msid:myownmesh video-0\s*$/m.test(a)) return a;
    const o = Wt(a);
    if (!o.size) return a;
    const l = a.replace(/^a=extmap:\d+(?:\/\w+)? http:\/\/www\.ietf\.org\/id\/draft-holmer-rmcat-transport-wide-cc-extensions-01[ \t]*\r?\n/gm, "");
    return t !== "offer" ? l : l.replace(/^(m=video \S+ \S+ )(.+)/, (f, w, d) => {
      const p = d.trim().split(/\s+/);
      return w + [...p.filter((g) => o.has(g)), ...p.filter((g) => !o.has(g))].join(" ");
    });
  }).join("");
  return { ...e, sdp: r };
}
function Wt(e) {
  const t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
  for (const r of e.split(/\r?\n/)) {
    const a = /^a=rtpmap:(\d+) H264\/90000\s*$/i.exec(r);
    a && t.add(a[1]);
    const o = /^a=fmtp:(\d+) (.+)/.exec(r);
    o && /(?:^|;)\s*packetization-mode=1\s*(?:;|$)/.test(o[2]) && n.add(o[1]);
  }
  return new Set([...t].filter((r) => n.has(r)));
}
function ft(e) {
  const t = e.sdp?.split(/(?=^m=)/m).find((r) => r.startsWith("m=video "));
  if (!t || t.startsWith("m=video 0 ") || /^a=(inactive|sendonly)\s*$/m.test(t)) return !1;
  const n = Wt(t);
  return t.split(/\r?\n/, 1)[0].split(/\s+/).slice(3).some((r) => n.has(r));
}
async function dt(e, t, n) {
  const r = () => t === "offer" ? e.createOffer() : e.createAnswer(), a = await r();
  if (n?.direction !== "sendrecv" || ft(a) || t === "answer" && !e.remoteDescription?.sdp?.includes("msid:myownmesh video-0")) return a;
  try {
    n.direction = "recvonly";
    const o = await r();
    if (ft(o)) return o;
  } catch {
  }
  return n.direction !== "sendrecv" && (n.direction = "sendrecv"), a;
}
const pe = () => ({ received: 0, sent: 0 }), he = /* @__PURE__ */ new Map(), qe = /* @__PURE__ */ new Set(), pt = 12e4;
let ne = { status: "idle" }, Ve = 0, mt;
function $e(e) {
  return {
    config_id: e,
    network_id: e,
    label: e,
    totals: {
      app: pe(),
      app_frames: pe(),
      control: pe(),
      keepalive: pe(),
      gossip: pe(),
      other: pe(),
      presence: pe(),
      negotiation: pe()
    }
  };
}
function we(e, t, n, r) {
  const a = /^cec-/.test(e) ? "Support" : e.startsWith("amsclaim-") ? "Claiming" : e;
  let o = he.get(a);
  if (o || (he.size >= 128 && he.delete(he.keys().next().value), o = $e(a), he.set(a, o)), o.totals[t][n] += r, ne.status === "running" && Date.now() < ne.endsAt) {
    let l = ne.meshes.find((f) => f.config_id === a);
    l || (l = $e(a), ne.meshes.push(l)), l.totals[t][n] += r;
  }
}
function Oe(e, t, n) {
  we(e, t ? "presence" : "negotiation", n, 1);
}
function wt(e, t, n, r) {
  switch (t.kind) {
    case "channel":
    case "rpc":
    case "rpc_response":
    case "ack":
      we(e, "app", n, r), we(e, "app_frames", n, 1);
      break;
    case "ping":
    case "pong":
      we(e, "keepalive", n, r);
      break;
    case "roster_entries":
    case "roster_summary":
    case "roster_request":
    case "network_state":
      we(e, "gossip", n, r);
      break;
    case "hello":
    case "approve":
    case "auth_response":
    case "capabilities_update":
      we(e, "control", n, r);
      break;
    default:
      we(e, "other", n, r);
  }
}
function wn() {
  const e = structuredClone(ne);
  for (const t of qe) t(e);
  return e;
}
function hn(e) {
  return e === "start" && ne.status !== "running" && (Ve = Date.now(), ne = { status: "running", partial: !1, endsAt: Ve + pt, meshes: [] }, mt = setInterval(() => hn(), 3e3)), ne.status === "running" && (e === "stop" || Date.now() >= ne.endsAt) && (clearInterval(mt), ne = { status: "complete", partial: !1, elapsedMs: Math.min(pt, Date.now() - Ve), meshes: ne.meshes }), wn();
}
function jc(e) {
  return qe.add(e), () => {
    qe.delete(e);
  };
}
function Jc(e, t) {
  const n = new Map(e.map((l) => [l.network_id, l])), r = /* @__PURE__ */ new Set([...n.keys(), ...he.keys()]), a = Array.from(r, (l) => {
    const f = he.get(l) ?? $e(l), w = {};
    for (const p of ["app", "control", "keepalive", "gossip", "other"])
      w[`${p}_rx`] = { bytes: f.totals[p].received }, w[`${p}_tx`] = { bytes: f.totals[p].sent };
    const d = n.get(l);
    return { config_id: l, network_id: l, label: d?.label ?? f.label, traffic: w };
  }), o = Date.now();
  return { time: o, sampledAt: o, intervalMs: t, networks: a, sample: null };
}
const ht = new TextEncoder(), yn = new TextDecoder("utf-8", { fatal: !0 }), yt = "myownmesh";
function _t(e) {
  const t = e?.sdp?.match(/^a=fingerprint:(.+)$/m)?.[1].trim().toLowerCase();
  if (!t) throw new Error("The peer channel has no DTLS fingerprint.");
  return t;
}
function G(e) {
  return typeof e == "string" ? e.trim().slice(0, 96) : "";
}
function vt(e) {
  if (!(typeof e?.os != "string" || typeof e.cpu != "string" || !Number.isSafeInteger(e.ram_bytes) || e.ram_bytes < 0 || !Number.isSafeInteger(e.device_count) || e.device_count < 0))
    return {
      os: G(e.os),
      cpu: G(e.cpu),
      ram_bytes: e.ram_bytes,
      device_count: e.device_count,
      product: G(e.product)
    };
}
function _n({ core: e, mesh: t, identity: n, boot: r, peerId: a, iceServers: o, direct: l, onDevice: f, onLatency: w, onChannel: d, onMeshFrame: p, onClose: g, initiate: S = !1, governance: m = !1, denial: h }) {
  const k = be(crypto.getRandomValues(new Uint8Array(32)));
  let A = new e.BrowserHandshake(n.id, a, k), _;
  try {
    _ = new RTCPeerConnection({ iceServers: o });
  } catch (s) {
    throw A.free(), s;
  }
  const x = /* @__PURE__ */ new Map();
  function W(s, y) {
    const T = s === "video" ? "video/h264" : "audio/opus", P = globalThis.RTCRtpReceiver?.getCapabilities?.(s)?.codecs?.filter(($) => $.mimeType.toLowerCase() === T && (s !== "video" || /packetization-mode=1/.test($.sdpFmtpLine ?? "")));
    if (!(!P?.length || !_.addTransceiver))
      try {
        const $ = y ?? _.addTransceiver(s, { direction: "sendrecv" });
        y && ($.direction = "sendrecv"), x.set(s, $), $.setCodecPreferences?.(P);
      } catch {
      }
  }
  function B(s, y) {
    const T = y === void 0 || y === 0 ? x.get(s) : _.getTransceivers().filter((de) => de.receiver.track.kind === s)[y];
    if (!R || u || ee === "browser" && y === void 0 || !T?.currentDirection?.includes("recv")) return;
    const P = T.receiver, $ = s === "video" ? "video/h264" : "audio/opus";
    if (P.track.readyState === "live" && P.getParameters?.()?.codecs?.some((de) => de.mimeType.toLowerCase() === $)) return P;
  }
  const V = be(crypto.getRandomValues(new Uint8Array(4))).slice(0, 6), N = [];
  let L, q, U;
  const X = /* @__PURE__ */ new Set(), se = e.mesh_candidate_limit();
  let F, u = !1, v = !1, C, J = !1, R = !1, D = "", H = "", Z = "", M = "", z = !1, ee, Y, le, ue, _e, ye = [], ve = [], ae, Ee, I = 0, Q = Promise.resolve(), ce = Promise.resolve();
  const oe = performance.now() + e.mesh_open_timeout_ms();
  let te;
  function Pe() {
    if (clearTimeout(te), u || F?.readyState === "open") return;
    const s = performance.now(), y = U !== void 0 && !_.remoteDescription ? U + e.mesh_replay_ms() : oe;
    te = setTimeout(() => {
      if (!(u || F?.readyState === "open")) {
        if (performance.now() >= oe) return j();
        ce = ce.then(Qe).catch(() => j());
      }
    }, Math.max(1, Math.ceil(Math.min(oe, y) - s)));
  }
  async function Qe() {
    if (u || performance.now() >= oe) return j();
    U !== void 0 && _.signalingState === "have-local-offer" && e.mesh_replay_due(performance.now() - U, !!_.remoteDescription, F?.readyState === "open") && (U = performance.now(), await l("offer", { offer_id: L, sdp: _.localDescription.sdp })), Pe();
  }
  Pe();
  function j(s = !1) {
    if (!u) {
      if (u = !0, A?.free(), A = void 0, C?.free(), C = void 0, clearTimeout(te), clearInterval(Ee), Ce(new Error("The device disconnected.")), s === !0 && F?.readyState === "open") {
        const y = setTimeout(() => _.close(), 1e3);
        F.addEventListener("close", () => {
          clearTimeout(y), _.close();
        }, { once: !0 }), F.close();
      } else _.close();
      g({ unanswered: !s && U !== void 0 && !_.remoteDescription });
    }
  }
  function fe(s) {
    if (F?.readyState !== "open") throw new Error("The peer channel is closed.");
    const y = ht.encode(JSON.stringify(s));
    C ? Ue(C.seal(y)) : F.send(y), t && wt(t, s, "sent", y.byteLength);
  }
  function Ue(s) {
    for (; s && (F.send(s), !(s.byteLength < 65535)); )
      s = C.flight();
  }
  function Xe() {
    v = !0;
    const s = h?.(a);
    if (s) {
      fe(s), j(!0);
      return;
    }
    fe({ kind: "approve" }), tt();
  }
  let Ze;
  function We() {
    f({ id: a, dataProtection: C ? "hybrid_tls" : "classical", name: D, hostname: H, appVersion: Z, os: M, app: z, runtime: ee, presence: Ze, summary: Y, owner: le, fleetName: ue, fleetOwner: _e, capabilities: ye, features: ve });
  }
  function Ce(s) {
    if (!ae) return;
    const { start: y, timer: T, resolve: P, reject: $ } = ae;
    if (clearTimeout(T), ae = void 0, s) {
      $(s);
      return;
    }
    const de = Math.max(1, Math.round(performance.now() - y));
    w?.(a, de), P(de);
  }
  function Ae() {
    if (!R || u) return Promise.reject(new Error("The device is offline."));
    if (ae) return ae.result;
    const s = Date.now(), y = {
      t: s,
      start: performance.now(),
      timer: setTimeout(() => Ce(new Error("No reply from the device.")), 5e3)
    };
    y.result = new Promise((T, P) => Object.assign(y, { resolve: T, reject: P })), ae = y;
    try {
      fe({ kind: "ping", t: s });
    } catch {
      j();
    }
    return y.result;
  }
  let et = n.capabilities;
  function Be(s = et) {
    if (et = s, !R || u) return;
    const y = n.screenFor?.(a), T = y ? [...s ?? [], y] : s;
    try {
      const P = Lt({ ...n, capabilities: T }, r);
      B("audio", 0) && P.payload.features.push("room-opus-v1"), fe(P);
    } catch {
      j();
    }
  }
  function tt() {
    if (R || !v || !J) return;
    R = !0, clearTimeout(te), I = performance.now();
    let s = I;
    Ee = setInterval(() => {
      const y = performance.now(), T = e.mesh_wake_gap(y - s);
      if (s = y, !u)
        if (T) {
          Ce(new Error("The browser resumed during the probe."));
          const P = I;
          Ae().catch(() => {
            !u && I === P && e.mesh_peer_timed_out(performance.now() - P) && j();
          });
        } else e.mesh_peer_timed_out(y - I) ? j() : Ae().catch(() => {
        });
    }, e.mesh_heartbeat_ms()), We(), Be(), Ae().catch(() => {
    });
  }
  function nt(s) {
    Array.isArray(s?.tags) && s.tags.includes(kt) && (z = !0, ee = s.extra?.runtime === "browser" ? "browser" : void 0, Z = G(s.app_version), Y = vt(s.extra?.summary) ?? Y, M = G(s.extra?.summary?.os) || M);
  }
  async function Bt(s) {
    if (u || typeof s != "string" && !(s instanceof ArrayBuffer)) return;
    if ((s.byteLength ?? s.length) > 65535) throw new Error("Oversize mesh packet.");
    if (C) {
      if (typeof s == "string") throw new Error("Unprotected mesh frame.");
      if (s = C.open(new Uint8Array(s)), Ue(C.flight()), !v && C.ready() && Xe(), !s || u) return;
    }
    const y = JSON.parse(typeof s == "string" ? s : yn.decode(s));
    switch (t && y && wt(t, y, "received", typeof s == "string" ? ht.encode(s).byteLength : s.byteLength), R && (I = performance.now()), y.kind) {
      case "hello": {
        if (!A) throw new Error("Unexpected hello.");
        const T = new Uint8Array(await crypto.subtle.exportKey("pkcs8", n.privateKey));
        try {
          if (u) return;
          const P = A.answer(JSON.stringify(y), _t(_.localDescription), T);
          D = G(y.label), nt(y.capabilities), fe(JSON.parse(P));
        } finally {
          T.fill(0);
        }
        break;
      }
      case "auth_response": {
        if (!A) throw new Error("Unexpected authentication response.");
        if (C = A.verify(
          JSON.stringify(y),
          _t(_.remoteDescription),
          _.localDescription.type === "offer"
        ), A.free(), A = void 0, !C) {
          Xe();
          break;
        }
        J = !1, Ue(C.flight());
        break;
      }
      case "approve":
        J = !0, tt();
        break;
      case "deny":
        v && p?.(a, y), j();
        break;
      case "ping":
        R && Number.isSafeInteger(y.t) && fe({ kind: "pong", t: y.t });
        break;
      case "pong":
        R && ae?.t === y.t && Ce();
        break;
      case "capabilities_update":
        R && (nt(y.capabilities), We());
        break;
      case "channel": {
        const T = y.payload;
        R && y.channel === Ge && typeof T?.node == "string" && T.node.split("-")[0] === a ? (Ze = T, D = G(T.label) || D, H = G(T.hostname), M = G(T.summary?.os) || M, z = !0, Z = G(T.version) || Z, Y = vt(T.summary) ?? Y, le = G(T.owner) || void 0, ue = G(T.fleet_name) || void 0, _e = G(T.fleet_owner) || void 0, ye = (Array.isArray(T.capabilities) ? T.capabilities : []).filter((P) => typeof P?.id == "string" && typeof P.node == "string" && typeof P.label == "string" && typeof P.origin == "string" && P.node.split("-")[0] === a && P.id.split(":")[0].split("-")[0] === a && ["display", "input", "video", "audio"].includes(P.media) && ["source", "sink", "duplex"].includes(P.flow)), ve = (Array.isArray(T.features) ? T.features : []).filter((P) => typeof P == "string"), We()) : R && y.channel === "allmystuff/control/v1" && T?.t === "profile_request" ? Be() : R && typeof y.channel == "string" && d?.(a, y.channel, y.payload);
        break;
      }
      default:
        R && p?.(a, y);
    }
  }
  function rt(s) {
    if (F || s.label !== yt) {
      s.close();
      return;
    }
    F = s, F.binaryType = "arraybuffer", F.addEventListener("open", () => {
      if (!u) {
        clearTimeout(te), te = setTimeout(j, e.mesh_handshake_timeout_ms());
        try {
          fe(JSON.parse(A.hello(n.name ?? "", V, JSON.stringify(Et), m)));
        } catch {
          j();
        }
      }
    }), F.addEventListener("message", (y) => {
      Q = Q.then(() => Bt(y.data)).catch(j);
    }), F.addEventListener("close", j), F.addEventListener("error", j);
  }
  async function at(s) {
    await _.setRemoteDescription(mn(s));
    for (const y of N.splice(0)) await _.addIceCandidate(y).catch(() => {
    });
  }
  async function zt(s) {
    if (!q || s.offer_id !== L || R || _.localDescription?.type !== "answer" || _.signalingState !== "stable" || !e.mesh_same_offer_generation(q, s.sdp)) return;
    const y = s.sdp.split(/^m=/m), T = y.shift();
    for (const [P, $] of y.entries()) {
      const de = $.match(/^a=mid:(\S+)/m)?.[1], ot = $.match(/^a=ice-ufrag:(\S+)/m)?.[1] ?? T.match(/^a=ice-ufrag:(\S+)/m)?.[1];
      for (const Vt of $.matchAll(/^a=(candidate:[^\r\n]+)/gm)) {
        if (u || X.size >= se) break;
        const ze = Vt[1], it = P + "/" + ze, st = ze.match(/\bufrag\s+(\S+)/)?.[1];
        X.has(it) || st && st !== ot || (X.add(it), await _.addIceCandidate({ candidate: ze, sdpMid: de, sdpMLineIndex: P, usernameFragment: ot }).catch(() => {
        }));
      }
    }
    !u && !R && await l("answer", { offer_id: L, sdp: _.localDescription.sdp });
  }
  async function It(s) {
    if (!u)
      switch (s.kind) {
        case "announce":
          if (L) {
            U !== void 0 && !_.remoteDescription && await Qe();
            break;
          }
          if (!S && n.id >= a) break;
          if (L = crypto.randomUUID(), W("video"), W("audio"), rt(_.createDataChannel(yt)), await _.setLocalDescription(await dt(_, "offer", x.get("video"))), u) return;
          U = performance.now(), Pe(), await l("offer", { offer_id: L, sdp: _.localDescription.sdp });
          break;
        case "offer":
          if (!s.offer_id || typeof s.offer_id != "string" || typeof s.sdp != "string") break;
          if (L) {
            await zt(s);
            break;
          }
          L = s.offer_id, await at({ type: "offer", sdp: s.sdp }), q = s.sdp;
          for (const y of _.getTransceivers?.() ?? []) {
            const T = y.receiver.track.kind;
            x.has(T) || W(T, y);
          }
          await _.setLocalDescription(await dt(_, "answer", x.get("video"))), u || await l("answer", { offer_id: L, sdp: _.localDescription.sdp });
          break;
        case "answer":
          L === s.offer_id && _.signalingState === "have-local-offer" && (await at({ type: "answer", sdp: s.sdp }), Pe());
          break;
        case "candidate": {
          if (typeof s.candidate != "string") break;
          const y = {
            candidate: s.candidate,
            sdpMid: s.sdp_mid,
            sdpMLineIndex: s.sdp_mline_index,
            usernameFragment: s.username_fragment
          };
          _.remoteDescription ? await _.addIceCandidate(y).catch(() => {
          }) : N.length < se && N.push(y);
          break;
        }
      }
  }
  return _.addEventListener("datachannel", (s) => rt(s.channel)), _.addEventListener("icecandidate", ({ candidate: s }) => {
    !u && s && l("candidate", {
      candidate: s.candidate,
      sdp_mid: s.sdpMid,
      sdp_mline_index: s.sdpMLineIndex,
      username_fragment: s.usernameFragment
    });
  }), _.addEventListener("connectionstatechange", () => {
    _.connectionState === "failed" && j();
  }), {
    // The lower ID owns a crossed initial dial. Replacement is limited
    // to initial setup and must never evict a working channel.
    supersededBy(s) {
      return u || s.kind !== "offer" || typeof s.offer_id != "string" || !s.offer_id || s.offer_id === L || typeof s.sdp != "string" || !e.mesh_same_offer_generation(s.sdp, s.sdp) ? !1 : e.mesh_yield_initial(n.id, a, !!L, !!_.remoteDescription, F?.readyState === "open") || _.remoteDescription?.type === "offer" && !F && (_.connectionState === "new" || _.connectionState === "connecting");
    },
    handle(s) {
      ce = ce.then(() => It(s)).catch(j);
    },
    close: j,
    ping: Ae,
    publishPresence: Be,
    receiver: B,
    callSender(s) {
      const y = x.get(s);
      if (!R || u || !y?.currentDirection?.includes("send")) return;
      const T = s === "video" ? "video/h264" : "audio/opus", P = y.sender.getParameters?.()?.codecs?.[0];
      if (P?.mimeType.toLowerCase() === T && (s !== "video" || /packetization-mode=1/.test(P.sdpFmtpLine ?? ""))) return y.sender;
    },
    canSendMedia() {
      return R && !u && F.readyState === "open" && F.bufferedAmount <= 65536;
    },
    sendChannel(s, y) {
      return this.sendMeshFrame({ kind: "channel", channel: s, payload: y });
    },
    sendMeshFrame(s) {
      if (!R || u) return !1;
      try {
        return fe(s), !0;
      } catch {
        return j(), !1;
      }
    }
  };
}
function vn({ identity: e, signal: t, onMessage: n, onRetry: r, onAdmitted: a }) {
  const o = "Can't reach ams.local. Check local network permission and keep an AMS computer on this network.";
  return new Promise((l, f) => {
    let w, d, p, g = !1, S = !1, m = 0;
    function h(x) {
      !S || w?.readyState !== WebSocket.OPEN || t.aborted || (w.send(JSON.stringify(x)), Oe(Re, x.kind === "announce", "sent"));
    }
    const k = {
      announce: () => h({ kind: "announce" }),
      direct: (x, W, B) => h({ ...B, to: x, kind: W })
    };
    function A() {
      clearTimeout(d), clearTimeout(p), w?.close(), w = void 0, g || f(new Error(o));
    }
    function _() {
      if (t.aborted) return A();
      let x;
      function W() {
        if (!(t.aborted || x !== w)) {
          if (w = void 0, clearTimeout(d), x?.close(), !g && m >= 2) return A();
          S && r?.("Reconnecting to ams.local…"), S = !1, p = setTimeout(_, Math.min(1e3 * 2 ** Math.min(m++, 4), 15e3));
        }
      }
      try {
        x = w = new WebSocket("ws://ams.local:47837/ams/local/v1");
      } catch {
        return W();
      }
      d = setTimeout(W, 6500), x.onclose = x.onerror = W;
      let B = "challenge";
      x.onmessage = async (V) => {
        if (!(t.aborted || x !== w || typeof V.data != "string" || V.data.length > 65536))
          try {
            const N = JSON.parse(V.data);
            if (B === "challenge") {
              lt(N.challenge, 32), B = "signing";
              const L = new TextEncoder().encode("allmystuff/local-discovery/v1|" + N.challenge + "|" + e.id), q = new Uint8Array(await crypto.subtle.sign("Ed25519", e.privateKey, L));
              if (x !== w || t.aborted) return;
              x.send(JSON.stringify({ device: e.id, signature: be(q) })), B = "admission";
            } else if (S) {
              if (N.from === e.id || !["announce", "offer", "answer", "candidate"].includes(N.kind) || N.kind !== "announce" && N.peer_id !== N.from) return;
              lt(N.from, 32), Oe(Re, N.kind === "announce", "received"), n(N);
            } else {
              if (B !== "admission" || N.ready !== Re) throw Error();
              clearTimeout(d), m = 0, S = !0, g ? a() : (g = !0, l(k));
            }
          } catch {
            S || W();
          }
      };
    }
    t.addEventListener("abort", A, { once: !0 }), _();
  });
}
const ge = /* @__PURE__ */ new Set();
let gn = 0;
function bn(e, t = Date.now, n = setTimeout, r = clearTimeout) {
  const a = [];
  let o, l = 0;
  function f() {
    for (o = void 0; a.length; ) {
      const w = t();
      if (w - a[0].at > 1e4) {
        a.shift();
        continue;
      }
      const d = l - 682 - w;
      if (d > 0) {
        o = n(f, d);
        return;
      }
      const { owner: p, data: g } = a.shift();
      l = Math.max(w, l) + 22, e(p, g);
    }
  }
  return {
    push(w, d) {
      return a.length >= 384 ? !1 : (a.push({ owner: w, data: d, at: t() }), o === void 0 && f(), !0);
    },
    remove(w) {
      for (let d = a.length - 1; d >= 0; d--)
        a[d].owner === w && a.splice(d, 1);
      a.length || (r(o), o = void 0);
    }
  };
}
function gt(e, t, n) {
  const r = new WebSocket(e), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), l = bn((w, d) => {
    if (!(!a.has(w) || r.readyState !== WebSocket.OPEN))
      try {
        r.send(d.text), w.sent(d.announce);
      } catch {
        r.close();
      }
  }), f = { url: e, device: t, ws: r, members: a, routes: o, queue: l, scoped: n ? void 0 : !1 };
  return n && ge.add(f), r.addEventListener("open", () => {
    a.values().next().value?.subscribe();
  }), r.addEventListener("close", () => {
    ge.delete(f);
    for (const w of [...a]) w.close();
  }, { once: !0 }), r.addEventListener("message", (w) => {
    if (typeof w.data != "string" || w.data.length > 65536) return;
    let d;
    try {
      d = JSON.parse(w.data);
    } catch {
      return;
    }
    if (!Array.isArray(d)) return;
    const [p, g] = d;
    if (p === "NOTICE") {
      for (const m of [...a]) m.message(d);
      return;
    }
    const S = o.get(g);
    if (!(!S || !["EVENT", "EOSE", "CLOSED"].includes(p))) {
      if (p === "EOSE" && S.name === "presence" && f.scoped === void 0) {
        f.scoped = d[2] === "mom-room-v1", f.scoped || ge.delete(f);
        for (const m of [...a])
          m !== S.member && (f.scoped ? m.subscribe() : m.isolate());
      }
      d[1] = S.name, S.member.message(d);
    }
  }), f;
}
function kn({ url: e, device: t, mesh: n, shared: r, subscriptions: a, opened: o, message: l, lost: f, sent: w }) {
  let d, p = !1, g = !1;
  const S = r ? "mom/" + ++gn + "/" : "", m = {
    mesh: n,
    message: l,
    sent: w,
    subscribe() {
      if (!g) {
        try {
          for (const h of a()) {
            const k = JSON.parse(h), A = k[1];
            p && A !== "presence" || (k[1] = S + A, d.routes.set(k[1], { member: m, name: A }), d.ws.send(JSON.stringify(k)));
          }
        } catch {
          m.close();
          return;
        }
        p || (p = !0, o(m));
      }
    },
    isolate() {
      d.members.delete(m);
      try {
        d = gt(e, t, !1), d.members.add(m);
      } catch {
        m.close();
      }
    },
    send(h) {
      g || !p || d.ws.readyState !== WebSocket.OPEN || d.queue.push(m, h) || m.close();
    },
    close() {
      if (!g) {
        g = !0, d.members.delete(m), d.queue.remove(m);
        for (const [h, k] of d.routes)
          if (k.member === m && (d.routes.delete(h), d.scoped && d.members.size && d.ws.readyState === WebSocket.OPEN))
            try {
              d.ws.send(JSON.stringify(["CLOSE", h]));
            } catch {
              d.ws.close();
            }
        (!d.members.size || p && d.scoped === void 0) && (ge.delete(d), d.ws.close()), f(m);
      }
    }
  };
  return r && (d = [...ge].find((h) => h.url === e && h.device === t && h.members.size < 8 && h.ws.readyState <= WebSocket.OPEN && ![...h.members].some((k) => k.mesh === n))), d ??= gt(e, t, r), d.members.add(m), d.scoped && d.ws.readyState === WebSocket.OPEN && queueMicrotask(m.subscribe), m;
}
const je = () => Math.floor(Date.now() / 1e3);
async function Sn({
  mesh: e,
  relay: t,
  relays: n,
  deviceId: r,
  signal: a,
  onMessage: o,
  onClose: l,
  discoveryOnly: f = !1,
  onConfigure: w,
  onAdmitted: d,
  onRetry: p,
  hasPeers: g = () => !1,
  publicFallback: S,
  denylist: m
}) {
  const { BrowserVenue: h, BrowserRelayRetry: k, BrowserVenueRecovery: A } = await Ne();
  a.throwIfAborted();
  const _ = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Set(), W = new h(e, r), B = /* @__PURE__ */ new Set(), V = /* @__PURE__ */ new Set();
  let N, L, q = !1, U = !1;
  function X() {
    if (!U) {
      U = !0, L?.stop();
      for (const u of V) u();
      V.clear(), B.clear(), W.free();
    }
  }
  function se(u, v, C = {}, J = B) {
    if (U || !B.size) return;
    const R = W.publish(v, JSON.stringify({ ...C, kind: u, peer_id: r }), je());
    if (R)
      for (const D of J) D.send({ text: R, announce: u === "announce" });
  }
  const F = {
    announce: () => se("announce"),
    direct: (u, v, C) => se(v, u, C)
  };
  return new Promise((u, v) => {
    const C = /* @__PURE__ */ new Set();
    a.addEventListener("abort", () => {
      X(), v(a.reason);
    }, { once: !0 });
    function J(D) {
      if (U) return;
      const H = new Set((D.relays?.length ? D.relays : [D.relay]).map((M) => new URL(M).href)), Z = rn([...H], D.publicFallback, D.denylist);
      for (const [M, z] of _)
        H.has(M) || (z(), _.delete(M), x.delete(M), C.delete(M), L.lost(M));
      if (!N || JSON.stringify(N) !== JSON.stringify(Z)) {
        L?.stop(), N = Z, L = an(N, (M) => R(M, !0), p ? void 0 : 4e3, new A());
        for (const M of x) L.available(M);
      }
      for (const M of H) _.has(M) || C.add(M);
      for (const M of H) !_.has(M) && !U && _.set(M, R(M, !1));
    }
    w ? w(J) : J({ relay: t, relays: n, publicFallback: S, denylist: m });
    function R(D, H) {
      const Z = new AbortController();
      let M = !1, z, ee, Y, le, ue = !1;
      const _e = new k(e, r, D), ye = () => {
        M || (M = !0, Z.abort(), V.delete(ye), B.delete(z), clearTimeout(ee), z?.close(), _e.free());
      };
      V.add(ye);
      function ve() {
        if (U || M) return;
        if (H || (x.delete(D), L.lost(D)), clearTimeout(ee), B.delete(z), z = void 0, H || C.delete(D), !C.size && !B.size && !g()) {
          const Q = le || (q ? "The venue disconnected." : "Couldn't open the venue. Check its address and TLS certificate.");
          if (!p && !N.length) {
            X(), q ? l(Q) : v(new Error(Q));
            return;
          }
          if (p?.(Q), U) return;
        }
        const I = Y === void 0 ? 0 : performance.now() - Y;
        ee = setTimeout(ae, _e.retry_ms(I));
      }
      function ae() {
        if (!(U || M)) {
          Y = void 0, ue = !1, le = void 0;
          try {
            z = kn({
              url: D,
              device: r,
              mesh: e,
              shared: !!p && !f,
              subscriptions: () => W.subscriptions(je(), f),
              opened(I) {
                U || z !== I || (H || C.delete(D), B.add(I), q || (q = !0, u(F)));
              },
              sent: (I) => Oe(e, I, "sent"),
              lost: ve,
              message: Ee
            });
          } catch {
            ve();
            return;
          }
          ee = setTimeout(() => z?.close(), 1e4);
        }
      }
      function Ee(I) {
        if (U || M || !z) return;
        const [Q, ce] = I;
        if (Q === "EOSE" && ce === "presence" && (Y === void 0 || ue)) {
          clearTimeout(ee), ue = !1, Y ??= performance.now(), H || (x.add(D), L.available(D));
          const oe = z;
          d?.(() => {
            B.has(oe) && se("announce", void 0, {}, [oe]);
          });
        } else if (Q === "CLOSED")
          le = "The venue refused the mesh subscription.", z.close();
        else if (Q === "NOTICE" && ce === "too many connections from your address")
          le = "The venue reached its connection limit for this network.";
        else if (Q === "NOTICE" && typeof ce == "string" && ce.startsWith("rate limit exceeded"))
          le = "The venue limited signaling traffic.";
        else if (Q === "EVENT") {
          const oe = W.receive(JSON.stringify(I), je());
          if (!oe) return;
          const te = JSON.parse(oe);
          if (f && te.kind !== "announce") return;
          H && te.from !== r && nn(D), Oe(e, te.kind === "announce", "received"), o(te);
        }
      }
      if (p) {
        const I = () => {
          U || ue || document.hidden || !z || Y === void 0 || (ue = !0, clearTimeout(ee), ee = setTimeout(() => z?.close(), 1e4), z.subscribe());
        };
        document.addEventListener("visibilitychange", I, { signal: Z.signal }), window.addEventListener("online", I, { signal: Z.signal });
      }
      return ae(), ye;
    }
  });
}
const bt = Dt, Tn = [
  { urls: Ot },
  { urls: Nt, username: Ft, credential: Ut }
], En = 12, Pn = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function Kc(e, t) {
  const n = e.trim().toLowerCase();
  if (n === Re) throw new Error("Local discovery is available in the desktop app. Use a QR code or Connect Number to pair this browser.");
  if (!/^[a-z0-9_-]{3,64}$/.test(n))
    throw new Error("Use 3 to 64 letters, numbers, hyphens, or underscores for the mesh name.");
  let r;
  try {
    r = new URL(t.trim() || bt);
  } catch {
    throw new Error("Enter a valid venue WebSocket URL.");
  }
  const a = ["localhost", "127.0.0.1", "[::1]"].includes(r.hostname);
  if (r.protocol !== "wss:" && !(a && r.protocol === "ws:") || r.username || r.password || r.search || r.hash)
    throw new Error("Use a wss:// venue URL. Local test venues can use ws://.");
  const o = r.href === bt + "/" ? Tn : [];
  return { mesh: n, relay: r.href, iceServers: o };
}
function qc(e, t, { onStatus: n, onDevices: r, onLatency: a, onChannel: o, onMeshFrame: l, onRetry: f }, { targetPeer: w, mode: d, allowPeer: p, denial: g, local: S, directPeers: m } = {}) {
  const h = new AbortController(), k = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map();
  let x;
  const W = { ...t };
  Ct(W.displayId, () => {
    for (const u of k.values()) u.publishPresence();
  }, h.signal);
  let B, V, N = !1, L, q;
  function U(u = "Disconnected") {
    if (!h.signal.aborted) {
      h.abort(), clearInterval(L), clearTimeout(q);
      for (const v of k.values()) v.close(!0);
      n("idle", u), r([]);
    }
  }
  function X(u) {
    const v = u.from;
    if (d === "announce" || d === "answer" && u.kind === "announce" || w && v !== w || p && !p(v)) return;
    const C = _.get(v);
    if (C && u.kind === "announce" && performance.now() < C.until) return;
    let J = k.get(v);
    if (J?.supersededBy(u) && (J.close(!0), J = void 0), !J) {
      if (k.size >= En || !["announce", "offer", "candidate"].includes(u.kind)) return;
      try {
        J = _n({
          core: B,
          mesh: e.mesh,
          identity: W,
          boot: Pn,
          peerId: v,
          iceServers: e.iceServers,
          initiate: !!(w || m?.includes(v)),
          governance: !!l,
          denial: g,
          direct: (R, D) => V.direct(v, R, D),
          onLatency: a,
          onDevice: (R) => {
            h.signal.aborted || (_.delete(v), A.set(v, R), r(Array.from(A.values())));
          },
          onChannel: o,
          onMeshFrame: l,
          onClose: ({ unanswered: R }) => {
            if (k.get(v) === J) {
              if (k.delete(v), R && !h.signal.aborted) {
                const D = _.get(v)?.attempt ?? 0;
                _.delete(v), _.size >= 128 && _.delete(_.keys().next().value), _.set(v, { attempt: D + 1, until: performance.now() + B.mesh_unanswered_delay_ms(D) });
              }
              A.delete(v) && (r(Array.from(A.values())), l && !h.signal.aborted && (!p || p(v)) && !q && (q = setTimeout(() => {
                q = void 0, V?.announce();
              }, 2e3)));
            }
          }
        });
      } catch {
        return;
      }
      k.set(v, J);
    }
    J.handle(u);
  }
  function se() {
    for (const u of m) k.has(u) || X({ kind: "announce", from: u });
  }
  function F(u) {
    !N && (N = !0, n("joined", "Joined " + e.mesh), h.signal.aborted) || (m ? (se(), m.length && (L ??= setInterval(se, 3e4))) : w || (u ? u() : V.announce(), L ??= setInterval(() => void V.announce(), 3e4)));
  }
  return n("connecting", "Opening the venue…"), Ne().then((u) => {
    if (B = u, !h.signal.aborted)
      return S ? vn({
        identity: t,
        signal: h.signal,
        onMessage: X,
        onAdmitted: F,
        onRetry(v) {
          N = !1, clearInterval(L), L = void 0, f?.(v);
        }
      }) : Sn({
        ...e,
        deviceId: t.id,
        signal: h.signal,
        onMessage: X,
        onClose: U,
        discoveryOnly: d === "announce",
        onConfigure(v) {
          x = v, v(e);
        },
        hasPeers: () => A.size > 0,
        onAdmitted: F,
        onRetry: f && ((v) => {
          N = !1, clearInterval(L), L = void 0, f(v);
        })
      });
  }).then((u) => {
    !u || h.signal.aborted || (V = u, S && F());
  }).catch((u) => U(u.message)), {
    close: U,
    setVenues(u) {
      h.signal.aborted || u.mesh !== e.mesh || (e = u, x?.(u));
    },
    rename(u) {
      if (!(h.signal.aborted || u === W.name)) {
        W.name = u;
        for (const v of k.values()) v.publishPresence();
      }
    },
    setProfile(u) {
      if (!(h.signal.aborted || Object.keys(u).every((v) => W[v] === u[v]))) {
        Object.assign(W, u);
        for (const v of k.values()) v.publishPresence();
      }
    },
    prunePeers(u) {
      for (const [v, C] of k)
        u(v) || C.close(!0);
    },
    sendMeshFrame(u, v) {
      return k.get(u)?.sendMeshFrame(v) ?? !1;
    },
    publishPresence(u, v) {
      k.get(u)?.publishPresence(v);
    },
    hasPeer(u) {
      return !h.signal.aborted && A.has(u);
    },
    isBrowser(u) {
      return A.get(u)?.runtime === "browser";
    },
    callSender(u, v) {
      return k.get(u)?.callSender(v);
    },
    receiver(u, v, C) {
      return k.get(u.split("-")[0])?.receiver(v, C);
    },
    canSendMedia(u) {
      return k.get(u)?.canSendMedia() ?? !1;
    },
    sendChannel(u, v, C) {
      return k.get(u.split("-")[0])?.sendChannel(v, C) ?? !1;
    },
    reconnectPeer(u) {
      _.delete(u);
      const v = k.get(u);
      return !v || !V || h.signal.aborted ? !1 : (v.close(!0), m ? m.includes(u) && X({ kind: "announce", from: u }) : V.announce(), !0);
    },
    probe(u) {
      return k.get(u)?.ping() ?? Promise.reject(new Error("The device is offline."));
    }
  };
}
const Se = "mesh-history", Cn = 128;
function me({ mesh: e, relay: t }) {
  return JSON.stringify([t, e]);
}
async function He() {
  const e = await ie("readonly", (n) => n.get(Se));
  if (e) return { ...e, enabled: Ye(e) };
  const t = await ie("readonly", (n) => n.get("last-mesh"));
  return { active: null, enabled: [], last: t, meshes: t ? [t] : [] };
}
function Ye(e) {
  return e.enabled ?? (e.active ? [e.active] : []);
}
async function $c({ mesh: e, relay: t, iceServers: n, relays: r, publicFallback: a, denylist: o }, l) {
  const f = { mesh: e, relay: t, iceServers: n, relays: r, publicFallback: a, denylist: o }, w = await He();
  let d;
  return await ie("readwrite", (p) => {
    const g = p.get(Se);
    return g.onsuccess = () => {
      const S = g.result ?? w, m = me(f), h = Ye(S).filter((k) => me(k) !== m);
      l && h.unshift(f), d = {
        enabled: h,
        active: h[0] ?? null,
        last: f,
        meshes: [f, ...S.meshes.filter((k) => me(k) !== m)]
      }, p.put(d, Se);
    }, g;
  }), d;
}
async function Hc(e) {
  const t = await He(), n = me(e);
  return await ie("readwrite", (r) => {
    const a = r.get(Se);
    return a.onsuccess = () => {
      const o = a.result ?? t, l = o.meshes.filter((p) => me(p) !== n), f = Ye(o).filter((p) => me(p) !== n), w = f[0] ?? null, d = o.last && me(o.last) !== n ? o.last : l[0];
      r.put({ enabled: f, active: w, last: d, meshes: l }, Se), r.delete(Fe(e));
    }, a;
  }), He();
}
function Fe(e) {
  return ["mesh-roster", me(e)];
}
async function Gc(e) {
  return await ie("readonly", (t) => t.get(Fe(e))) ?? [];
}
function An(e, t) {
  const n = [];
  for (const r of t)
    JSON.stringify(e.get(r.id)) !== JSON.stringify(r) && (e.delete(r.id), e.set(r.id, r), n.push(r));
  for (const r of e.keys()) {
    if (e.size <= Cn) break;
    e.delete(r);
  }
  return n;
}
function Yc(e, t) {
  const n = Fe(e);
  return ie("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => {
      const o = new Map((a.result ?? []).map((l) => [l.id, l]));
      An(o, t), r.put(Array.from(o.values()), n);
    }, a;
  });
}
function Qc(e, t) {
  const n = Fe(e);
  return ie("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => r.put((a.result ?? []).filter((o) => o.id !== t), n), a;
  });
}
export {
  Yo as $,
  Oo as A,
  Qi as B,
  dn as C,
  bs as D,
  Ss as E,
  zn as F,
  Wn as G,
  Si as H,
  gi as I,
  bi as J,
  ki as K,
  Re as L,
  Dt as M,
  _i as N,
  yi as O,
  ji as P,
  $i as Q,
  Ws as R,
  cn as S,
  Gi as T,
  Zi as U,
  Xi as V,
  Xo as W,
  Jo as X,
  Ko as Y,
  $o as Z,
  Go as _,
  Sn as a,
  Fn as a$,
  Qo as a0,
  qo as a1,
  ac as a2,
  ic as a3,
  Os as a4,
  oc as a5,
  Bc as a6,
  zc as a7,
  Ho as a8,
  Ii as a9,
  Ra as aA,
  as as aB,
  jn as aC,
  uo as aD,
  wo as aE,
  ga as aF,
  Ea as aG,
  Ca as aH,
  ho as aI,
  vo as aJ,
  yo as aK,
  Ma as aL,
  Ts as aM,
  li as aN,
  So as aO,
  Ro as aP,
  xo as aQ,
  ja as aR,
  Ia as aS,
  Va as aT,
  xa as aU,
  Da as aV,
  Ua as aW,
  Fa as aX,
  No as aY,
  Ba as aZ,
  za as a_,
  Vi as aa,
  Ji as ab,
  Es as ac,
  di as ad,
  so as ae,
  co as af,
  lo as ag,
  Wc as ah,
  Nc as ai,
  kt as aj,
  ba as ak,
  Na as al,
  Ln as am,
  Rn as an,
  In as ao,
  Vn as ap,
  Mn as aq,
  xn as ar,
  Kt as as,
  kc as at,
  mo as au,
  dr as av,
  Un as aw,
  Wa as ax,
  oi as ay,
  Ta as az,
  Kc as b,
  Fi as b$,
  Ps as b0,
  Cs as b1,
  Ms as b2,
  As as b3,
  Ls as b4,
  Rs as b5,
  On as b6,
  Dn as b7,
  Nn as b8,
  Ri as b9,
  sc as bA,
  lc as bB,
  cc as bC,
  Ac as bD,
  Vc as bE,
  Rc as bF,
  Mc as bG,
  xc as bH,
  Dc as bI,
  Xa as bJ,
  Oc as bK,
  Lc as bL,
  Fc as bM,
  Uc as bN,
  qi as bO,
  Ki as bP,
  ss as bQ,
  Ui as bR,
  Di as bS,
  Wi as bT,
  Pi as bU,
  xi as bV,
  Mi as bW,
  Bi as bX,
  zi as bY,
  Oi as bZ,
  Ni as b_,
  wr as ba,
  mr as bb,
  ro as bc,
  ao as bd,
  oo as be,
  io as bf,
  hi as bg,
  xs as bh,
  Ds as bi,
  Ja as bj,
  eo as bk,
  no as bl,
  Za as bm,
  Hi as bn,
  Yi as bo,
  ni as bp,
  ri as bq,
  ai as br,
  Zo as bs,
  ti as bt,
  jo as bu,
  zo as bv,
  Bo as bw,
  Io as bx,
  Uo as by,
  ei as bz,
  lt as c,
  Bn as c$,
  fi as c0,
  pi as c1,
  Ya as c2,
  mi as c3,
  wi as c4,
  Ns as c5,
  Fs as c6,
  $n as c7,
  Bs as c8,
  zs as c9,
  sn as cA,
  hc as cB,
  _c as cC,
  yc as cD,
  pc as cE,
  wc as cF,
  mc as cG,
  Ec as cH,
  Pc as cI,
  fc as cJ,
  uc as cK,
  dc as cL,
  ii as cM,
  fr as cN,
  vi as cO,
  pr as cP,
  qt as cQ,
  er as cR,
  Yn as cS,
  nr as cT,
  rr as cU,
  Wo as cV,
  tr as cW,
  Jt as cX,
  Gn as cY,
  Jn as cZ,
  Zn as c_,
  Is as ca,
  Vs as cb,
  Js as cc,
  Ks as cd,
  qs as ce,
  $s as cf,
  Hs as cg,
  Gs as ch,
  Ys as ci,
  Qs as cj,
  Xs as ck,
  Zs as cl,
  nc as cm,
  rc as cn,
  js as co,
  Ha as cp,
  Ga as cq,
  Qa as cr,
  $a as cs,
  Ka as ct,
  qa as cu,
  Us as cv,
  O as cw,
  ks as cx,
  wa as cy,
  fa as cz,
  Qt as d,
  Dr as d$,
  qn as d0,
  Ie as d1,
  Kn as d2,
  ts as d3,
  go as d4,
  ns as d5,
  es as d6,
  ui as d7,
  va as d8,
  pa as d9,
  ms as dA,
  ps as dB,
  ys as dC,
  hs as dD,
  ds as dE,
  hr as dF,
  Oa as dG,
  $r as dH,
  Hr as dI,
  Yr as dJ,
  Gr as dK,
  ya as dL,
  yr as dM,
  sa as dN,
  Nr as dO,
  Vr as dP,
  jr as dQ,
  Cr as dR,
  zr as dS,
  Er as dT,
  Qr as dU,
  _r as dV,
  vr as dW,
  Xr as dX,
  Zr as dY,
  Fr as dZ,
  Ur as d_,
  da,
  ua as db,
  ma as dc,
  ec as dd,
  tc as de,
  Pa as df,
  rs as dg,
  Aa as dh,
  _o as di,
  La as dj,
  bo as dk,
  Xn as dl,
  ka as dm,
  os as dn,
  Li as dp,
  ws as dq,
  us as dr,
  fs as ds,
  is as dt,
  _s as du,
  gs as dv,
  ko as dw,
  vs as dx,
  cs as dy,
  ls as dz,
  St as e,
  sr as e$,
  Or as e0,
  ha as e1,
  ia as e2,
  gr as e3,
  Lr as e4,
  Ar as e5,
  Rr as e6,
  Mr as e7,
  xr as e8,
  Vo as e9,
  ca as eA,
  la as eB,
  br as eC,
  Tr as eD,
  bc as eE,
  gc as eF,
  vc as eG,
  Hn as eH,
  Sc as eI,
  Tc as eJ,
  Ao as eK,
  Mo as eL,
  Lo as eM,
  Co as eN,
  Po as eO,
  si as eP,
  Eo as eQ,
  Cc as eR,
  Ne as eS,
  He as eT,
  Ht as eU,
  Jc as eV,
  ar as eW,
  Yt as eX,
  lr as eY,
  or as eZ,
  Hc as e_,
  Wr as ea,
  Br as eb,
  Ir as ec,
  ea as ed,
  Pr as ee,
  an as ef,
  rn as eg,
  nn as eh,
  kr as ei,
  Sr as ej,
  Ci as ek,
  Ai as el,
  oa as em,
  ta as en,
  na as eo,
  _a as ep,
  to as eq,
  Qn as er,
  xt as es,
  Jr as et,
  Ei as eu,
  Kr as ev,
  Ti as ew,
  qr as ex,
  aa as ey,
  ra as ez,
  me as f,
  hn as f0,
  jc as f1,
  ur as f2,
  $c as f3,
  Sa as f4,
  Fo as f5,
  cr as f6,
  ct as f7,
  ir as f8,
  Qc as g,
  Gc as h,
  Ut as i,
  qc as j,
  Ft as k,
  po as l,
  An as m,
  Nt as n,
  ci as o,
  Ot as p,
  Ic as q,
  Yc as r,
  Xt as s,
  i as t,
  ie as u,
  ut as v,
  fo as w,
  ln as x,
  To as y,
  Do as z
};

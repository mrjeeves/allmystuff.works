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
    const s = o.indexOf("-"), f = (s >= 0 ? o.slice(0, s) : o).split(".").slice(0, 3).map((m) => Number.parseInt(m, 10) || 0);
    for (; f.length < 3; ) f.push(0);
    return { core: f, pre: s >= 0 ? o.slice(s + 1) : "" };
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
  const n = Ie(e), r = Ie(t), a = r.slice(r.indexOf(" ")), o = e / t * 100, s = o > 0 && o < 1 ? "<1" : String(Math.round(o));
  return (n.endsWith(a) ? n.slice(0, -a.length) : n) + "/" + r + " · " + s + "%";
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
  ["meshes", "Meshes"],
  ["update", "Update"],
  ["refresh", "Refresh details"],
  ["restartApp", "Restart app"],
  ["restartDevice", "Restart device"],
  ["forget", "Forget this node"]
], tr = Object.fromEntries(Tt), $t = Tt.map(([e]) => e);
function nr(e, t, n, r) {
  const a = { refresh: e };
  for (const [o, s] of Object.entries(n))
    s && (a[o] = e);
  return t && (a.media = a.power = t, r && (a.remote = t)), a;
}
function rr(e, t, n, r = !1) {
  const a = $t.filter((s) => e[s]);
  if (r) {
    const s = (f) => f === "refresh" || f === "forget";
    return { visible: a.filter((f) => !s(f)), overflow: a.filter(s) };
  }
  const o = n ? 0 : Math.max(0, Math.floor((t + 2) / 24));
  return { visible: a.slice(0, o), overflow: a.slice(o) };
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
      const o = n.transaction(Je, e), s = t(o.objectStore(Je));
      o.oncomplete = () => r(s.result), o.onabort = () => a(s.error ?? o.error);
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
    return await ie("readwrite", (s) => s.add(o, De)), o;
  } catch (s) {
    if (s?.name !== "ConstraintError") throw s;
    const f = await ct();
    if (!f) throw s;
    return f;
  }
}
function lt(e, t) {
  if (typeof e != "string" || e.length !== Math.ceil(t * 8 / 5))
    throw new Error("Invalid MyOwnMesh key.");
  const n = new Uint8Array(t);
  let r = 0, a = 0, o = 0;
  for (const s of e) {
    const f = Ke.indexOf(s);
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
  const a = e.map((s) => new URL(s).href);
  if (!a.length || t === !1 || t !== !0 && !xt(a)) return [];
  const o = Rt.filter((s) => !a.includes(s) && !n.some((f) => {
    const m = f.toLowerCase().trim();
    return m === new URL(s).hostname || m.replace(/\/$/, "") === s.slice(0, -1);
  }));
  if (!r) return o;
  try {
    const s = JSON.parse(localStorage.getItem(Mt) ?? "null"), f = Date.now() - s?.at;
    if (f >= 0 && f < tn && o.includes(s.url))
      return [s.url, ...o.filter((m) => m !== s.url)];
  } catch {
  }
  return o;
}
function an(e, t, n, r) {
  const a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = performance.now();
  let f, m = !1;
  function p() {
    for (const w of o) w();
    o.clear();
  }
  function d() {
    if (m || !e.length) return;
    clearTimeout(f);
    const w = o.size > 0, h = r ? r.next_ms(w, performance.now() - s, n) : a.size ? w ? 0 : void 0 : w ? void 0 : n ?? 2e4;
    h !== void 0 && (h > 0 ? f = setTimeout(r ? d : b, h) : w ? p() : b());
  }
  function b() {
    m || a.size || o.size || e.forEach((w, h) => {
      const k = setTimeout(() => {
        if (m || !o.size) return;
        const P = t(w);
        m || !o.size ? P() : o.add(P);
      }, h * 350);
      o.add(() => clearTimeout(k));
    });
  }
  function S(w, h) {
    m || h === a.has(w) || (h ? a.add(w) : a.delete(w), r?.update(w, h, performance.now() - s), d());
  }
  return d(), {
    available(w) {
      S(w, !0);
    },
    lost(w) {
      S(w, !1);
    },
    stop() {
      m || (m = !0, clearTimeout(f), p(), r?.free());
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
function X(e, t = (n) => {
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
const sn = "0.6.13";
function fr() {
  return l("sharing_connection", { payload: { action: "create_contact" } });
}
async function dr(e) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((r) => r.c), n = O("sharing_connection");
  return n ? await n({ payload: e }) : t("sharing_connection", { payload: e });
}
function pr(e) {
  return l("sharing_connection", { payload: { action: "device_style", ...e } });
}
async function mr() {
  return await g("host_wifi_scan", {}) ?? { supported: !1, current: null, networks: [], note: null };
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
  return i() ? l("local_file_mapped_drives") : Promise.resolve([]);
}
async function l(e, t = {}) {
  const n = O(e);
  if (n) return await n(t);
  if (!i()) throw new Error("this action needs the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return r(e, t);
}
function yr() {
  return i() || O("local_file_locations") ? l("local_file_locations") : Promise.resolve([
    { id: "home", label: "Home", path: "/Users/you", kind: "favorite" },
    { id: "desktop", label: "Desktop", path: "/Users/you/Desktop", kind: "favorite" },
    { id: "documents", label: "Documents", path: "/Users/you/Documents", kind: "favorite" },
    { id: "downloads", label: "Downloads", path: "/Users/you/Downloads", kind: "favorite" }
  ]);
}
function _r() {
  return l("fleetfiles_local_desktop");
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
  return l("local_file_list", { path: e, cursor: t });
}
async function gr(e, t) {
  if (!i()) return () => {
  };
  const [{ listen: n }, { invoke: r }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./core-BGGCaPHL.js").then((h) => h.c)
  ]);
  let a = null, o = 0, s = null, f = !1;
  const m = X(await n(
    "allmystuff://local-directory-changed",
    ({ payload: h }) => {
      h.token === a && t(h);
    }
  )), p = () => {
    s !== null && window.clearTimeout(s), s = null;
  }, d = (h) => {
    h !== null && r("local_directory_unwatch", { token: h }).catch(() => {
    });
  }, b = async () => {
    const h = a, k = await r("local_directory_watch", { path: e });
    if (f) {
      d(k.token);
      return;
    }
    a = k.token, o = Date.now() + k.leaseMs, d(h), S(k.leaseMs * 0.8);
  }, S = (h) => {
    p(), !(f || document.visibilityState !== "visible") && (s = window.setTimeout(() => {
      s = null, b().catch((k) => {
        console.info("Local directory watcher lease renewal failed:", k);
      });
    }, Math.max(1e3, h)));
  }, w = () => {
    if (document.visibilityState !== "visible") {
      p();
      return;
    }
    const h = o - Date.now();
    h <= 0 ? b().catch((k) => {
      console.info("Local directory watcher could not resume:", k);
    }) : S(h * 0.8);
  };
  document.addEventListener("visibilitychange", w);
  try {
    await b();
  } catch (h) {
    throw f = !0, document.removeEventListener("visibilitychange", w), m(), h;
  }
  return () => {
    f || (f = !0, p(), document.removeEventListener("visibilitychange", w), m(), d(a), a = null);
  };
}
async function br(e, t, n) {
  const { convertFileSrc: r } = await import("./core-BGGCaPHL.js").then((o) => o.c), a = await l("open_chat_video", { path: e, size: t, sha256: n });
  return {
    url: r(a, "ams-video"),
    read: async (o, s) => new Uint8Array(await l("read_chat_video", { id: a, start: o, end: s })),
    release: () => void l("close_chat_video", { id: a }).catch(() => {
    })
  };
}
async function kr(e, t, n, r) {
  const a = await l("chat_image", { path: e, size: t, sha256: n, id: r });
  return new Blob([a]);
}
function Sr(e, t) {
  return l("chat_download_exists", { path: e, size: t });
}
function Tr(e, t, n, r, a) {
  const { name: o, size: s, sha256: f } = t;
  return l("save_chat_image", { id: e, file: { name: o, size: s, sha256: f }, path: n, saveAs: r, folder: a });
}
function Er(e) {
  return i() || O("local_file_preview") ? l("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function Pr(e) {
  return i() ? l("local_file_icon", { path: e }) : Promise.resolve(null);
}
function Cr(e, t = !1, n) {
  return l("local_file_open", { path: e, reveal: t, application: n });
}
function Ar(e) {
  return l("local_file_context_menu", { path: e });
}
function Lr(e, t, n = !1) {
  return l("local_file_mkdir", { parent: e, name: t, unique: n });
}
function Rr(e, t) {
  return l("local_file_rename", { path: e, name: t });
}
function Mr(e) {
  return l("local_file_trash", { paths: e });
}
function xr(e, t, n, r = []) {
  return l("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function Dr() {
  return l("local_file_operation_undo");
}
function Or() {
  return l("local_file_operation_redo");
}
function Nr() {
  return l("local_file_operation_state");
}
function Fr(e) {
  return l("local_file_clipboard_set", { paths: e });
}
function Ur() {
  return l("local_file_clipboard_get");
}
function Wr(e, t) {
  return l("local_file_transfer_scan", { id: e, paths: t });
}
function Br(e, t, n, r, a, o) {
  return l("local_file_transfer_start", {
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
  return l("local_file_transfer_cancel", { id: e });
}
function Ir(e) {
  return l("local_file_operation_dismiss", { id: e });
}
async function Vr() {
  try {
    return await l("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function jr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function Jr() {
  return l("lan_bridge_status");
}
function Kr() {
  return i() ? l("fleet_service_profiles") : Promise.resolve({ profiles: [] });
}
function qr() {
  return i() ? l("fleet_storage_local_volumes") : Promise.resolve([]);
}
function $r(e, t, n = 256) {
  return l("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function Hr(e, t, n = 256) {
  return l("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function Gr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t("allmystuff://fleetfiles-changed", e));
}
function Yr(e, t, n = 128) {
  return l("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function Qr(e) {
  return l("fleetfiles_activity", { paths: e });
}
function Xr(e, t) {
  return l("fleetfiles_storage_action", { paths: e, action: t });
}
function Zr(e) {
  return l("fleetfiles_materialize", { path: e });
}
function ea(e, t) {
  return l("fleetfiles_restore_version", { path: e, version: t });
}
function ta() {
  return l("fleet_storage_status");
}
function na(e) {
  return l("fleet_storage_set_policy", { policy: e });
}
function ra(e, t, n, r) {
  return l("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function aa(e, t) {
  return l("fleet_storage_set_device_role", { device: e, role: t });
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
  return i() ? l("files_namespace_adopt", {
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
  return i() || O("files_canvas_snapshot") ? l("files_canvas_snapshot") : Promise.resolve([]);
}
function ca() {
  return i() ? l("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function la() {
  return i() ? l("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function ua(e) {
  return l("app_library_purge_tombstones", { scope: e });
}
function fa() {
  return l("app_pin_status");
}
function da(e, t, n) {
  return l("app_bundle_send", { scope: e, peer: t, packet: n });
}
async function pa(e) {
  if (!i()) {
    const n = (r) => e(r.detail);
    return window.addEventListener("ams-app-bundle", n), () => window.removeEventListener("ams-app-bundle", n);
  }
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t("allmystuff://app-bundle", (n) => e(n.payload)));
}
function ma(e, t) {
  return l(t ? "app_library_apply" : "app_library_snapshot", { scope: e, mutations: t });
}
async function wa(e) {
  if (!i()) {
    const n = (r) => e(r.detail);
    return window.addEventListener("ams-apps-changed", n), () => window.removeEventListener("ams-apps-changed", n);
  }
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t("allmystuff://apps", (n) => e(n.payload.scope)));
}
function ha(e) {
  return i() || O("files_canvas_apply") ? l("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function ya(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t(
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
async function g(e, t) {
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
  console.info(e), g("client_log", { line: e });
}
function ba() {
  return g("scan_self");
}
let E;
function ka(e) {
  return !!E && !E.hasVideoTrack(e);
}
function Sa(e) {
  E = e;
}
function Ta(e, t, n, r, a, o) {
  return E ? Promise.resolve(E.connect(e, t, n, a ?? void 0, r, o ?? void 0)) : g("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: a ?? null,
    room: o ?? null
  });
}
function Ea(e, t) {
  return E ? (E.tune(e, t), Promise.resolve(null)) : g("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function Pa(e) {
  return g("route_dials", { routeId: e });
}
function Ca(e, t) {
  return g("labs_set", { on: e, feature: null });
}
function Aa(e) {
  return E ? (E.refresh(e), Promise.resolve(null)) : g("video_refresh", { routeId: e });
}
function La(e, t, n, r) {
  return E ? (E.feedback(e, t, n, r), Promise.resolve(null)) : g("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function Ra(e, t = !1) {
  return E ? (E.disconnect(e, t), Promise.resolve(null)) : g("disconnect_route", { routeId: e, closeApplication: t });
}
function Ma(e) {
  return g("retain_route", { routeId: e });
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
  if (O("claim_node")) return l("claim_node", { node: e, publicOnce: t });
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
  if (O("share_stop")) return l("share_stop", { person: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function Ha(e) {
  !i() && !O("upgrade_node") || await l("upgrade_node", { node: e });
}
async function Ga(e) {
  !i() && !O("restart_node") || await l("restart_node", { node: e });
}
async function Ya() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function Qa(e) {
  !i() && !O("restart_device") || await l("restart_device", { node: e });
}
async function Xa(e) {
  !i() && !O("refresh_node") || await l("refresh_node", e ? { node: e } : {});
}
function Za(e, t, n = !1) {
  return i() || O("set_claimable") ? l("set_claimable", { claimable: e, publicMeshes: t, privateId: n }) : Promise.resolve(null);
}
function eo(e) {
  return i() || O("set_public_claims") ? l("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function to(e, t, n) {
  const r = (d, b) => l("phone_pairing", { action: d, code: e, peer: b }), { number: a } = await r("open");
  let o = !0, s, f;
  function m() {
    o && (o = !1, clearTimeout(s), r("cancel").catch(() => {
    }));
  }
  async function p() {
    try {
      const d = await r("poll");
      if (!o) return;
      if (f && d?.id !== f) throw Error("The phone changed or disconnected. Scan a new code.");
      d && !f && (f = d.id, t(d)), s = setTimeout(p, 800);
    } catch (d) {
      o && (m(), n(String(d)));
    }
  }
  return p(), { number: a, close: m, async approve(d) {
    if (!o || !f || d !== f) throw Error("Start pairing again.");
    o = !1, clearTimeout(s), await r("approve", d);
  } };
}
async function no(e, t = !1) {
  if (O("claim_via_code")) return l("claim_via_code", { code: e, publicOnce: t });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function ro(e, t) {
  !i() && !O("kvm_attach") || await l("kvm_attach", { node: e, target: t });
}
async function ao(e) {
  !i() && !O("kvm_detach") || await l("kvm_detach", { node: e });
}
async function oo(e, t) {
  !i() && !O("kvm_mesh_add") || await l("kvm_mesh_add", { node: e, networkId: t });
}
async function io(e, t) {
  !i() && !O("kvm_mesh_remove") || await l("kvm_mesh_remove", { node: e, networkId: t });
}
async function so(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t("allmystuff://meshes", (n) => e(n.payload)));
}
async function co(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function lo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function uo() {
  return g("session_snapshot");
}
async function fo(e, t, n = !1) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function po() {
  return i() && !cn() ? new URLSearchParams(window.location.search).get("ams-app") : null;
}
function mo(e) {
  return l("local_client", e);
}
function wo(e, t, n, r = !1) {
  return l("launch_app_view", { page: e, filter: t, selected: n, inline: r });
}
function ln() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function ho(e, t) {
  return E ? (E.input(e, t), Promise.resolve(null)) : g("send_input", { routeId: e, action: t });
}
async function yo(e) {
  if (E) return l("clipboard_paste", { routeId: e });
  if (!i()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function _o(e, t) {
  if (E) return l("clipboard_drop", { routeId: e, files: t });
  if (!i()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function vo(e) {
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
    const s = o.position.x / r, f = o.position.y / r;
    o.type === "over" ? e({ type: "over", x: s, y: f }) : e({ type: o.type, paths: o.paths, x: s, y: f });
  });
}
function go(e) {
  return E ? l("clipboard_pull", { routeId: e }) : g("clipboard_pull", { routeId: e });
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
async function bo(e, t, n) {
  if (E) return E.watchVideo(e, t);
  if (!i()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((d) => d.c), { listen: a } = await import("./event-BZd9QWXi.js"), o = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let s = !1;
  const f = on(async () => {
    const d = await r("video_poll", { routeId: e });
    if (s || !(d instanceof ArrayBuffer)) return;
    const b = new DataView(d);
    let S = 0;
    for (; S + 4 <= d.byteLength; ) {
      const w = b.getUint32(S, !0);
      if (S += 4, w === 0 || S + w > d.byteLength) break;
      const h = un(d, S, w);
      S += w, h && t(h);
    }
  }), m = await a("allmystuff://video-ready", (d) => {
    d.payload === e && f.request();
  }), p = setInterval(f.request, 16);
  return () => {
    s = !0, f.stop(), clearInterval(p), m(), r("video_unwatch", { routeId: e, token: o }).catch(() => {
    });
  };
}
async function ko(e, t) {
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
async function So(e, t) {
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
async function To(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function Eo() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function Po() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function Co(e, t) {
  if (E) return E.sendTerminal(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function Ao(e, t) {
  if (E) return E.watchTerminal(e, t);
  if (!i()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((d) => d.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("term_watch", { routeId: e });
  let o = !1, s = !1;
  const f = async () => {
    if (!(o || s)) {
      s = !0;
      try {
        const d = await n("term_poll", { routeId: e });
        if (o || !(d instanceof ArrayBuffer)) return;
        const b = new DataView(d);
        let S = 0;
        for (; S + 4 <= d.byteLength; ) {
          const w = b.getUint32(S, !0);
          if (S += 4, S + w > d.byteLength) break;
          w > 0 && t(new Uint8Array(d.slice(S, S + w))), S += w;
        }
      } catch {
      } finally {
        s = !1;
      }
    }
  }, m = await r("allmystuff://term-ready", (d) => {
    d.payload === e && f();
  }), p = setInterval(() => void f(), 50);
  return f(), () => {
    o = !0, clearInterval(p), m(), n("term_unwatch", { routeId: e, token: a }).catch(() => {
    });
  };
}
async function Lo(e) {
  if (E) return E.onTermExit(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function Ro(e) {
  if (E) return E.onTermResize(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function Mo(e) {
  return E ? (E.requestTerminalSessions(e), null) : g("terminal_sessions", { node: e });
}
async function xo(e) {
  if (E) return E.onTerminalSessions(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function Do(e) {
  i() && await g("open_files_window", { node: e });
}
function Oo() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
function No() {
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
function Fo(e, t) {
  if (E) {
    const n = E.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return l("connect_route", { from: e, to: t, media: "generic" });
}
let ke;
function Uo(e) {
  ke = e;
}
async function Wo(e, t) {
  if (ke) return ke.sendEvent(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function Bo(e, t) {
  if (ke) return ke.watch(e, t);
  if (!i()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((b) => b.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("file_watch", { routeId: e }), o = new TextDecoder();
  let s = !1, f = !1;
  const m = async () => {
    if (!(s || f)) {
      f = !0;
      try {
        const b = await n("file_poll", { routeId: e });
        if (s || !(b instanceof ArrayBuffer)) return;
        const S = new DataView(b);
        let w = 0;
        for (; w + 4 <= b.byteLength; ) {
          const h = S.getUint32(w, !0);
          if (w += 4, h === 0 || w + h > b.byteLength) break;
          try {
            t(
              JSON.parse(
                o.decode(new Uint8Array(b, w, h))
              )
            );
          } catch {
          }
          w += h;
        }
      } catch {
      } finally {
        f = !1;
      }
    }
  }, p = await r("allmystuff://file-ready", (b) => {
    b.payload === e && m();
  }), d = setInterval(() => void m(), 100);
  return m(), X(() => {
    s = !0, clearInterval(d);
    const b = p();
    return n("file_unwatch", { routeId: e, token: a }).catch(() => {
    }), b;
  });
}
function zo(e) {
  return l("chat_action", { payload: { action: "attachment_sources", id: e } });
}
function Io(e, t, n) {
  return l("chat_action", { payload: { action: "photo_cache", id: e, save: t, folder: n } });
}
async function Vo(e, t, n, r) {
  if (!i()) throw new Error("Downloads need the desktop app");
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await a("file_download", { routeId: e, req: t, name: n, folder: r });
}
async function jo(e, t, n, r, a) {
  if (!i()) throw new Error("Opening a fleet file needs the desktop app");
  return l("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: a
  });
}
async function Jo(e, t) {
  return i() ? l("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function Ko(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function qo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function $o(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function Ho(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function Go(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function Yo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function Qo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function Xo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function Zo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function ei(e, t) {
  return await g("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function ti(e, t) {
  return g("room_set_share_peers", { tokens: e, members: t });
}
function ni(e) {
  return g("room_unshare", { tokens: e });
}
function ri(e, t) {
  return g("room_scope_set", { room: e, members: t });
}
function ai(e) {
  return g("room_scope_leave", { room: e });
}
async function oi(e = "Share files with the call") {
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
async function ii(e = "Choose a drive or folder to map") {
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
async function si(e) {
  if (i()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function ci() {
  if (i()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function li(e) {
  if (i()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function ui() {
  if (!i()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function fi(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function di() {
  return g("owned_roster");
}
async function pi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function mi() {
  if (O("fleet_leave")) return l("fleet_leave");
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function wi() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function hi() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function yi(e, t) {
  if (O("fleet_kick")) return l("fleet_kick", { device: e });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function _i(e) {
  return l("fleet_start", { name: e });
}
async function vi(e) {
  if (O("fleet_set_name")) return l("fleet_set_name", { name: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
function gi(e) {
  return l("fleet_management", { input: e });
}
async function bi(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function ki(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function Si(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("fleet_set_hubs", {
    ring: e,
    hubs: t,
    redundancy: n ?? null,
    code: r ?? null
  });
}
async function Ti() {
  if (!i()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
async function Ei() {
  if (!i()) throw new Error("desktop app only");
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_enroll");
}
async function Pi(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function Ci() {
  return g("cec_status");
}
function Ai() {
  return l("agent_skill_integrations");
}
function Li(e) {
  return l("agent_skill_install", { harness: e });
}
function Ri() {
  return g("machine_specs");
}
function Mi(e, t = "status", n, r) {
  return l("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function xi(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function Di(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function Oi() {
  const e = await g("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function Ni(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function Fi(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function Ui(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function Wi() {
  const e = await g("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function Bi() {
  const e = await g("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function zi() {
  await g("cec_cancel_dial");
}
async function Ii(e) {
  !i() && !O("forget_node") || await l("forget_node", { node: e });
}
async function Vi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function ji(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function Ji(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function Ki(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function qi(e, t) {
  return g("cec_chat_send", { peer: e, text: t });
}
async function $i(e) {
  const t = await g("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function Hi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function Gi(e, t) {
  return await g("room_send", { members: e, message: t }) ?? 0;
}
async function Yi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function Qi(e) {
  i() && await l("open_room_window", { room: e });
}
function Xi() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function Zi(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function es(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function ts() {
  if (i())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function ns(e, t) {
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
async function rs() {
  if (!i()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (ln() || dn()?.startsWith("cap:")) && g("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function fn() {
  if (!i()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function as(e) {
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
async function os(e, t, n = "automatic", r) {
  return await g("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function is(e) {
  return await g("saved_console_popouts", { node: e }) ?? [];
}
function dn() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function ss() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function cs(e, t = !1) {
  return l("open_toolbox_window", { peer: e, support: t });
}
async function ls(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return X(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const us = (e) => l("toolbox", { node: e, operation: { kind: "catalog" } }), fs = (e) => l("toolbox", { node: e, operation: { kind: "health" } }), ds = () => l("toolbox", { node: "local", operation: { kind: "cached_health" } }), ps = (e) => l("toolbox", { node: e, operation: { kind: "fix_all" } }), ms = (e) => l("toolbox", { node: e, operation: { kind: "fix_all_status" } }), ws = (e) => l("toolbox", { node: e, operation: { kind: "recent_events" } });
async function hs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const ys = (e, t) => l("toolbox", { node: e, operation: { kind: "start", tool: t } }), _s = (e, t) => l("toolbox", { node: e, operation: { kind: "status", run: t } });
async function vs(e) {
  await l("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const gs = (e, t, n, r, a) => l("toolbox", {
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
async function bs(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function ks() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
async function Ss(e) {
  i() && await g("open_chat_window", { peer: e });
}
function Ts() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function Es(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function Ps(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function Cs() {
  const e = await g("site_scan");
  return Array.isArray(e) ? e : null;
}
async function As() {
  const e = await g("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function Ls(e) {
  if (!i()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function Rs(e, t, n = !0, r = n) {
  return g("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function Ms(e, t, n = !0) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function xs() {
  const e = await g("site_mappings");
  return Array.isArray(e) ? e : [];
}
function Ds(e) {
  return g("site_remote_list", { node: e });
}
function Os(e, t) {
  return g("site_remote_set_exposed", { node: e, exposed: t });
}
async function Ns(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function Fs() {
  return g("update_status");
}
function Us() {
  return g("component_status");
}
async function Ws(e) {
  if (!i()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function Bs(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function zs() {
  return g("update_check");
}
function Is() {
  return g("update_apply");
}
async function Vs() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function js(e) {
  return g("update_set_prefs", { prefs: e });
}
function Js() {
  return g("update_latest_version");
}
function Ks() {
  return g("service_status");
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
function qs() {
  return Te("service_install");
}
function $s() {
  return Te("service_start");
}
function Hs() {
  return Te("service_stop");
}
function Gs() {
  return Te("service_restart");
}
function Ys() {
  return Te("service_uninstall");
}
function Qs() {
  return g("debug_logging_get");
}
async function Xs(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function Zs() {
  return g("window_behavior_get");
}
function ec(e) {
  return g("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function tc(e, t) {
  return l("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function nc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t("allmystuff://auto-hide-mouse-changed", e));
}
function rc() {
  return g("autostart_get");
}
async function ac(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function oc(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function ic(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function sc(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t("allmystuff://backend-ready", () => e()));
}
async function K(e, t) {
  return l(e, t);
}
const cc = () => K("mesh_identity"), lc = (e) => K("mesh_identity_set_label", { label: e });
async function uc() {
  const e = await K("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const fc = (e, t) => l("set_performance_foreground", { foreground: e, observedAt: t }), dc = () => l("performance_history"), pc = (e = !1) => l("performance_temperatures", { refreshCpu: e }), mc = () => l("performance_settings"), wc = (e) => l("set_performance_settings", { settings: e }), hc = (e) => l("performance_sampling", { patch: e });
async function yc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function _c(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function vc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const gc = (e = !1) => l("performance_pawnio", { install: e }), bc = (e) => l("traffic_capture", { action: e });
async function kc(e) {
  if (O("on_traffic_capture")) return l("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const Sc = () => l("open_performance_window"), Tc = (e) => l("resize_performance_window", { compact: e }), Ec = (e) => l("open_performance_destination", { destination: e });
async function Pc(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function Cc(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function Ac(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Lc = (e) => K("mesh_network_add", { config: e }), Rc = (e) => K("mesh_network_update", { config: e }), Mc = (e, t, n) => K("device_meshes", { node: e, key: t, enabled: n }), xc = (e) => K("mesh_network_remove", { network: e });
async function Dc() {
  const e = await K("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const Oc = (e, t) => K("network_set_enabled", { network: e, enabled: t }), Nc = (e = {}) => K("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function Fc() {
  const e = await K(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function Uc(e) {
  const t = await K("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const Wc = (e, t, n) => K("mesh_roster_approve", { network: e, deviceId: t, label: n }), Bc = (e, t) => K("mesh_roster_remove", { network: e, deviceId: t });
async function zc(e) {
  const t = await K("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function Ic() {
  if (!i()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function Vc(e) {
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
function jc(e) {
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
async function Jc(e, t) {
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
    const s = a.replace(/^a=extmap:\d+(?:\/\w+)? http:\/\/www\.ietf\.org\/id\/draft-holmer-rmcat-transport-wide-cc-extensions-01[ \t]*\r?\n/gm, "");
    return t !== "offer" ? s : s.replace(/^(m=video \S+ \S+ )(.+)/, (f, m, p) => {
      const d = p.trim().split(/\s+/);
      return m + [...d.filter((b) => o.has(b)), ...d.filter((b) => !o.has(b))].join(" ");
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
let re = { status: "idle" }, Ve = 0, mt;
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
  if (o || (he.size >= 128 && he.delete(he.keys().next().value), o = $e(a), he.set(a, o)), o.totals[t][n] += r, re.status === "running" && Date.now() < re.endsAt) {
    let s = re.meshes.find((f) => f.config_id === a);
    s || (s = $e(a), re.meshes.push(s)), s.totals[t][n] += r;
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
  const e = structuredClone(re);
  for (const t of qe) t(e);
  return e;
}
function hn(e) {
  return e === "start" && re.status !== "running" && (Ve = Date.now(), re = { status: "running", partial: !1, endsAt: Ve + pt, meshes: [] }, mt = setInterval(() => hn(), 3e3)), re.status === "running" && (e === "stop" || Date.now() >= re.endsAt) && (clearInterval(mt), re = { status: "complete", partial: !1, elapsedMs: Math.min(pt, Date.now() - Ve), meshes: re.meshes }), wn();
}
function Kc(e) {
  return qe.add(e), () => {
    qe.delete(e);
  };
}
function qc(e, t) {
  const n = new Map(e.map((s) => [s.network_id, s])), r = /* @__PURE__ */ new Set([...n.keys(), ...he.keys()]), a = Array.from(r, (s) => {
    const f = he.get(s) ?? $e(s), m = {};
    for (const d of ["app", "control", "keepalive", "gossip", "other"])
      m[`${d}_rx`] = { bytes: f.totals[d].received }, m[`${d}_tx`] = { bytes: f.totals[d].sent };
    const p = n.get(s);
    return { config_id: s, network_id: s, label: p?.label ?? f.label, traffic: m };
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
function _n({ core: e, mesh: t, identity: n, boot: r, peerId: a, iceServers: o, direct: s, onDevice: f, onLatency: m, onChannel: p, onMeshFrame: d, onClose: b, initiate: S = !1, governance: w = !1, denial: h }) {
  const k = be(crypto.getRandomValues(new Uint8Array(32)));
  let P = new e.BrowserHandshake(n.id, a, k), _;
  try {
    _ = new RTCPeerConnection({ iceServers: o });
  } catch (c) {
    throw P.free(), c;
  }
  const x = /* @__PURE__ */ new Map();
  function W(c, y) {
    const T = c === "video" ? "video/h264" : "audio/opus", C = globalThis.RTCRtpReceiver?.getCapabilities?.(c)?.codecs?.filter(($) => $.mimeType.toLowerCase() === T && (c !== "video" || /packetization-mode=1/.test($.sdpFmtpLine ?? "")));
    if (!(!C?.length || !_.addTransceiver))
      try {
        const $ = y ?? _.addTransceiver(c, { direction: "sendrecv" });
        y && ($.direction = "sendrecv"), x.set(c, $), $.setCodecPreferences?.(C);
      } catch {
      }
  }
  function B(c, y) {
    const T = y === void 0 || y === 0 ? x.get(c) : _.getTransceivers().filter((de) => de.receiver.track.kind === c)[y];
    if (!R || u || te === "browser" && y === void 0 || !T?.currentDirection?.includes("recv")) return;
    const C = T.receiver, $ = c === "video" ? "video/h264" : "audio/opus";
    if (C.track.readyState === "live" && C.getParameters?.()?.codecs?.some((de) => de.mimeType.toLowerCase() === $)) return C;
  }
  const V = be(crypto.getRandomValues(new Uint8Array(4))).slice(0, 6), N = [];
  let L, q, U;
  const Z = /* @__PURE__ */ new Set(), se = e.mesh_candidate_limit();
  let F, u = !1, v = !1, A, J = !1, R = !1, D = "", H = "", ee = "", M = "", z = !1, te, Y, le, ue, _e, ye = [], ve = [], ae, Ee, I = 0, Q = Promise.resolve(), ce = Promise.resolve();
  const oe = performance.now() + e.mesh_open_timeout_ms();
  let ne;
  function Pe() {
    if (clearTimeout(ne), u || F?.readyState === "open") return;
    const c = performance.now(), y = U !== void 0 && !_.remoteDescription ? U + e.mesh_replay_ms() : oe;
    ne = setTimeout(() => {
      if (!(u || F?.readyState === "open")) {
        if (performance.now() >= oe) return j();
        ce = ce.then(Qe).catch(() => j());
      }
    }, Math.max(1, Math.ceil(Math.min(oe, y) - c)));
  }
  async function Qe() {
    if (u || performance.now() >= oe) return j();
    U !== void 0 && _.signalingState === "have-local-offer" && e.mesh_replay_due(performance.now() - U, !!_.remoteDescription, F?.readyState === "open") && (U = performance.now(), await s("offer", { offer_id: L, sdp: _.localDescription.sdp })), Pe();
  }
  Pe();
  function j(c = !1) {
    if (!u) {
      if (u = !0, P?.free(), P = void 0, A?.free(), A = void 0, clearTimeout(ne), clearInterval(Ee), Ce(new Error("The device disconnected.")), c === !0 && F?.readyState === "open") {
        const y = setTimeout(() => _.close(), 1e3);
        F.addEventListener("close", () => {
          clearTimeout(y), _.close();
        }, { once: !0 }), F.close();
      } else _.close();
      b({ unanswered: !c && U !== void 0 && !_.remoteDescription });
    }
  }
  function fe(c) {
    if (F?.readyState !== "open") throw new Error("The peer channel is closed.");
    const y = ht.encode(JSON.stringify(c));
    A ? Ue(A.seal(y)) : F.send(y), t && wt(t, c, "sent", y.byteLength);
  }
  function Ue(c) {
    for (; c && (F.send(c), !(c.byteLength < 65535)); )
      c = A.flight();
  }
  function Xe() {
    v = !0;
    const c = h?.(a);
    if (c) {
      fe(c), j(!0);
      return;
    }
    fe({ kind: "approve" }), tt();
  }
  let Ze;
  function We() {
    f({ id: a, dataProtection: A ? "hybrid_tls" : "classical", name: D, hostname: H, appVersion: ee, os: M, app: z, runtime: te, presence: Ze, summary: Y, owner: le, fleetName: ue, fleetOwner: _e, capabilities: ye, features: ve });
  }
  function Ce(c) {
    if (!ae) return;
    const { start: y, timer: T, resolve: C, reject: $ } = ae;
    if (clearTimeout(T), ae = void 0, c) {
      $(c);
      return;
    }
    const de = Math.max(1, Math.round(performance.now() - y));
    m?.(a, de), C(de);
  }
  function Ae() {
    if (!R || u) return Promise.reject(new Error("The device is offline."));
    if (ae) return ae.result;
    const c = Date.now(), y = {
      t: c,
      start: performance.now(),
      timer: setTimeout(() => Ce(new Error("No reply from the device.")), 5e3)
    };
    y.result = new Promise((T, C) => Object.assign(y, { resolve: T, reject: C })), ae = y;
    try {
      fe({ kind: "ping", t: c });
    } catch {
      j();
    }
    return y.result;
  }
  let et = n.capabilities;
  function Be(c = et) {
    if (et = c, !R || u) return;
    const y = n.screenFor?.(a), T = y ? [...c ?? [], y] : c;
    try {
      const C = Lt({ ...n, capabilities: T }, r);
      B("audio", 0) && C.payload.features.push("room-opus-v1"), fe(C);
    } catch {
      j();
    }
  }
  function tt() {
    if (R || !v || !J) return;
    R = !0, clearTimeout(ne), I = performance.now();
    let c = I;
    Ee = setInterval(() => {
      const y = performance.now(), T = e.mesh_wake_gap(y - c);
      if (c = y, !u)
        if (T) {
          Ce(new Error("The browser resumed during the probe."));
          const C = I;
          Ae().catch(() => {
            !u && I === C && e.mesh_peer_timed_out(performance.now() - C) && j();
          });
        } else e.mesh_peer_timed_out(y - I) ? j() : Ae().catch(() => {
        });
    }, e.mesh_heartbeat_ms()), We(), Be(), Ae().catch(() => {
    });
  }
  function nt(c) {
    Array.isArray(c?.tags) && c.tags.includes(kt) && (z = !0, te = c.extra?.runtime === "browser" ? "browser" : void 0, ee = G(c.app_version), Y = vt(c.extra?.summary) ?? Y, M = G(c.extra?.summary?.os) || M);
  }
  async function Bt(c) {
    if (u || typeof c != "string" && !(c instanceof ArrayBuffer)) return;
    if ((c.byteLength ?? c.length) > 65535) throw new Error("Oversize mesh packet.");
    if (A) {
      if (typeof c == "string") throw new Error("Unprotected mesh frame.");
      if (c = A.open(new Uint8Array(c)), Ue(A.flight()), !v && A.ready() && Xe(), !c || u) return;
    }
    const y = JSON.parse(typeof c == "string" ? c : yn.decode(c));
    switch (t && y && wt(t, y, "received", typeof c == "string" ? ht.encode(c).byteLength : c.byteLength), R && (I = performance.now()), y.kind) {
      case "hello": {
        if (!P) throw new Error("Unexpected hello.");
        const T = new Uint8Array(await crypto.subtle.exportKey("pkcs8", n.privateKey));
        try {
          if (u) return;
          const C = P.answer(JSON.stringify(y), _t(_.localDescription), T);
          D = G(y.label), nt(y.capabilities), fe(JSON.parse(C));
        } finally {
          T.fill(0);
        }
        break;
      }
      case "auth_response": {
        if (!P) throw new Error("Unexpected authentication response.");
        if (A = P.verify(
          JSON.stringify(y),
          _t(_.remoteDescription),
          _.localDescription.type === "offer"
        ), P.free(), P = void 0, !A) {
          Xe();
          break;
        }
        J = !1, Ue(A.flight());
        break;
      }
      case "approve":
        J = !0, tt();
        break;
      case "deny":
        v && d?.(a, y), j();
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
        R && y.channel === Ge && typeof T?.node == "string" && T.node.split("-")[0] === a ? (Ze = T, D = G(T.label) || D, H = G(T.hostname), M = G(T.summary?.os) || M, z = !0, ee = G(T.version) || ee, Y = vt(T.summary) ?? Y, le = G(T.owner) || void 0, ue = G(T.fleet_name) || void 0, _e = G(T.fleet_owner) || void 0, ye = (Array.isArray(T.capabilities) ? T.capabilities : []).filter((C) => typeof C?.id == "string" && typeof C.node == "string" && typeof C.label == "string" && typeof C.origin == "string" && C.node.split("-")[0] === a && C.id.split(":")[0].split("-")[0] === a && ["display", "input", "video", "audio"].includes(C.media) && ["source", "sink", "duplex"].includes(C.flow)), ve = (Array.isArray(T.features) ? T.features : []).filter((C) => typeof C == "string"), We()) : R && y.channel === "allmystuff/control/v1" && T?.t === "profile_request" ? Be() : R && typeof y.channel == "string" && p?.(a, y.channel, y.payload);
        break;
      }
      default:
        R && d?.(a, y);
    }
  }
  function rt(c) {
    if (F || c.label !== yt) {
      c.close();
      return;
    }
    F = c, F.binaryType = "arraybuffer", F.addEventListener("open", () => {
      if (!u) {
        clearTimeout(ne), ne = setTimeout(j, e.mesh_handshake_timeout_ms());
        try {
          fe(JSON.parse(P.hello(n.name ?? "", V, JSON.stringify(Et), w)));
        } catch {
          j();
        }
      }
    }), F.addEventListener("message", (y) => {
      Q = Q.then(() => Bt(y.data)).catch(j);
    }), F.addEventListener("close", j), F.addEventListener("error", j);
  }
  async function at(c) {
    await _.setRemoteDescription(mn(c));
    for (const y of N.splice(0)) await _.addIceCandidate(y).catch(() => {
    });
  }
  async function zt(c) {
    if (!q || c.offer_id !== L || R || _.localDescription?.type !== "answer" || _.signalingState !== "stable" || !e.mesh_same_offer_generation(q, c.sdp)) return;
    const y = c.sdp.split(/^m=/m), T = y.shift();
    for (const [C, $] of y.entries()) {
      const de = $.match(/^a=mid:(\S+)/m)?.[1], ot = $.match(/^a=ice-ufrag:(\S+)/m)?.[1] ?? T.match(/^a=ice-ufrag:(\S+)/m)?.[1];
      for (const Vt of $.matchAll(/^a=(candidate:[^\r\n]+)/gm)) {
        if (u || Z.size >= se) break;
        const ze = Vt[1], it = C + "/" + ze, st = ze.match(/\bufrag\s+(\S+)/)?.[1];
        Z.has(it) || st && st !== ot || (Z.add(it), await _.addIceCandidate({ candidate: ze, sdpMid: de, sdpMLineIndex: C, usernameFragment: ot }).catch(() => {
        }));
      }
    }
    !u && !R && await s("answer", { offer_id: L, sdp: _.localDescription.sdp });
  }
  async function It(c) {
    if (!u)
      switch (c.kind) {
        case "announce":
          if (L) {
            U !== void 0 && !_.remoteDescription && await Qe();
            break;
          }
          if (!S && n.id >= a) break;
          if (L = crypto.randomUUID(), W("video"), W("audio"), rt(_.createDataChannel(yt)), await _.setLocalDescription(await dt(_, "offer", x.get("video"))), u) return;
          U = performance.now(), Pe(), await s("offer", { offer_id: L, sdp: _.localDescription.sdp });
          break;
        case "offer":
          if (!c.offer_id || typeof c.offer_id != "string" || typeof c.sdp != "string") break;
          if (L) {
            await zt(c);
            break;
          }
          L = c.offer_id, await at({ type: "offer", sdp: c.sdp }), q = c.sdp;
          for (const y of _.getTransceivers?.() ?? []) {
            const T = y.receiver.track.kind;
            x.has(T) || W(T, y);
          }
          await _.setLocalDescription(await dt(_, "answer", x.get("video"))), u || await s("answer", { offer_id: L, sdp: _.localDescription.sdp });
          break;
        case "answer":
          L === c.offer_id && _.signalingState === "have-local-offer" && (await at({ type: "answer", sdp: c.sdp }), Pe());
          break;
        case "candidate": {
          if (typeof c.candidate != "string") break;
          const y = {
            candidate: c.candidate,
            sdpMid: c.sdp_mid,
            sdpMLineIndex: c.sdp_mline_index,
            usernameFragment: c.username_fragment
          };
          _.remoteDescription ? await _.addIceCandidate(y).catch(() => {
          }) : N.length < se && N.push(y);
          break;
        }
      }
  }
  return _.addEventListener("datachannel", (c) => rt(c.channel)), _.addEventListener("icecandidate", ({ candidate: c }) => {
    !u && c && s("candidate", {
      candidate: c.candidate,
      sdp_mid: c.sdpMid,
      sdp_mline_index: c.sdpMLineIndex,
      username_fragment: c.usernameFragment
    });
  }), _.addEventListener("connectionstatechange", () => {
    _.connectionState === "failed" && j();
  }), {
    // The lower ID owns a crossed initial dial. Replacement is limited
    // to initial setup and must never evict a working channel.
    supersededBy(c) {
      return u || c.kind !== "offer" || typeof c.offer_id != "string" || !c.offer_id || c.offer_id === L || typeof c.sdp != "string" || !e.mesh_same_offer_generation(c.sdp, c.sdp) ? !1 : e.mesh_yield_initial(n.id, a, !!L, !!_.remoteDescription, F?.readyState === "open") || _.remoteDescription?.type === "offer" && !F && (_.connectionState === "new" || _.connectionState === "connecting");
    },
    handle(c) {
      ce = ce.then(() => It(c)).catch(j);
    },
    close: j,
    ping: Ae,
    publishPresence: Be,
    receiver: B,
    callSender(c) {
      const y = x.get(c);
      if (!R || u || !y?.currentDirection?.includes("send")) return;
      const T = c === "video" ? "video/h264" : "audio/opus", C = y.sender.getParameters?.()?.codecs?.[0];
      if (C?.mimeType.toLowerCase() === T && (c !== "video" || /packetization-mode=1/.test(C.sdpFmtpLine ?? ""))) return y.sender;
    },
    canSendMedia() {
      return R && !u && F.readyState === "open" && F.bufferedAmount <= 65536;
    },
    sendChannel(c, y) {
      return this.sendMeshFrame({ kind: "channel", channel: c, payload: y });
    },
    sendMeshFrame(c) {
      if (!R || u) return !1;
      try {
        return fe(c), !0;
      } catch {
        return j(), !1;
      }
    }
  };
}
function vn({ identity: e, signal: t, onMessage: n, onRetry: r, onAdmitted: a }) {
  const o = "Can't reach ams.local. Check local network permission and keep an AMS computer on this network.";
  return new Promise((s, f) => {
    let m, p, d, b = !1, S = !1, w = 0;
    function h(x) {
      !S || m?.readyState !== WebSocket.OPEN || t.aborted || (m.send(JSON.stringify(x)), Oe(Re, x.kind === "announce", "sent"));
    }
    const k = {
      announce: () => h({ kind: "announce" }),
      direct: (x, W, B) => h({ ...B, to: x, kind: W })
    };
    function P() {
      clearTimeout(p), clearTimeout(d), m?.close(), m = void 0, b || f(new Error(o));
    }
    function _() {
      if (t.aborted) return P();
      let x;
      function W() {
        if (!(t.aborted || x !== m)) {
          if (m = void 0, clearTimeout(p), x?.close(), !b && w >= 2) return P();
          S && r?.("Reconnecting to ams.local…"), S = !1, d = setTimeout(_, Math.min(1e3 * 2 ** Math.min(w++, 4), 15e3));
        }
      }
      try {
        x = m = new WebSocket("ws://ams.local:47837/ams/local/v1");
      } catch {
        return W();
      }
      p = setTimeout(W, 6500), x.onclose = x.onerror = W;
      let B = "challenge";
      x.onmessage = async (V) => {
        if (!(t.aborted || x !== m || typeof V.data != "string" || V.data.length > 65536))
          try {
            const N = JSON.parse(V.data);
            if (B === "challenge") {
              lt(N.challenge, 32), B = "signing";
              const L = new TextEncoder().encode("allmystuff/local-discovery/v1|" + N.challenge + "|" + e.id), q = new Uint8Array(await crypto.subtle.sign("Ed25519", e.privateKey, L));
              if (x !== m || t.aborted) return;
              x.send(JSON.stringify({ device: e.id, signature: be(q) })), B = "admission";
            } else if (S) {
              if (N.from === e.id || !["announce", "offer", "answer", "candidate"].includes(N.kind) || N.kind !== "announce" && N.peer_id !== N.from) return;
              lt(N.from, 32), Oe(Re, N.kind === "announce", "received"), n(N);
            } else {
              if (B !== "admission" || N.ready !== Re) throw Error();
              clearTimeout(p), w = 0, S = !0, b ? a() : (b = !0, s(k));
            }
          } catch {
            S || W();
          }
      };
    }
    t.addEventListener("abort", P, { once: !0 }), _();
  });
}
const ge = /* @__PURE__ */ new Set();
let gn = 0;
function bn(e, t = Date.now, n = setTimeout, r = clearTimeout) {
  const a = [];
  let o, s = 0;
  function f() {
    for (o = void 0; a.length; ) {
      const m = t();
      if (m - a[0].at > 1e4) {
        a.shift();
        continue;
      }
      const p = s - 682 - m;
      if (p > 0) {
        o = n(f, p);
        return;
      }
      const { owner: d, data: b } = a.shift();
      s = Math.max(m, s) + 22, e(d, b);
    }
  }
  return {
    push(m, p) {
      return a.length >= 384 ? !1 : (a.push({ owner: m, data: p, at: t() }), o === void 0 && f(), !0);
    },
    remove(m) {
      for (let p = a.length - 1; p >= 0; p--)
        a[p].owner === m && a.splice(p, 1);
      a.length || (r(o), o = void 0);
    }
  };
}
function gt(e, t, n) {
  const r = new WebSocket(e), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = bn((m, p) => {
    if (!(!a.has(m) || r.readyState !== WebSocket.OPEN))
      try {
        r.send(p.text), m.sent(p.announce);
      } catch {
        r.close();
      }
  }), f = { url: e, device: t, ws: r, members: a, routes: o, queue: s, scoped: n ? void 0 : !1 };
  return n && ge.add(f), r.addEventListener("open", () => {
    a.values().next().value?.subscribe();
  }), r.addEventListener("close", () => {
    ge.delete(f);
    for (const m of [...a]) m.close();
  }, { once: !0 }), r.addEventListener("message", (m) => {
    if (typeof m.data != "string" || m.data.length > 65536) return;
    let p;
    try {
      p = JSON.parse(m.data);
    } catch {
      return;
    }
    if (!Array.isArray(p)) return;
    const [d, b] = p;
    if (d === "NOTICE") {
      for (const w of [...a]) w.message(p);
      return;
    }
    const S = o.get(b);
    if (!(!S || !["EVENT", "EOSE", "CLOSED"].includes(d))) {
      if (d === "EOSE" && S.name === "presence" && f.scoped === void 0) {
        f.scoped = p[2] === "mom-room-v1", f.scoped || ge.delete(f);
        for (const w of [...a])
          w !== S.member && (f.scoped ? w.subscribe() : w.isolate());
      }
      p[1] = S.name, S.member.message(p);
    }
  }), f;
}
function kn({ url: e, device: t, mesh: n, shared: r, subscriptions: a, opened: o, message: s, lost: f, sent: m }) {
  let p, d = !1, b = !1;
  const S = r ? "mom/" + ++gn + "/" : "", w = {
    mesh: n,
    message: s,
    sent: m,
    subscribe() {
      if (!b) {
        try {
          for (const h of a()) {
            const k = JSON.parse(h), P = k[1];
            d && P !== "presence" || (k[1] = S + P, p.routes.set(k[1], { member: w, name: P }), p.ws.send(JSON.stringify(k)));
          }
        } catch {
          w.close();
          return;
        }
        d || (d = !0, o(w));
      }
    },
    isolate() {
      p.members.delete(w);
      try {
        p = gt(e, t, !1), p.members.add(w);
      } catch {
        w.close();
      }
    },
    send(h) {
      b || !d || p.ws.readyState !== WebSocket.OPEN || p.queue.push(w, h) || w.close();
    },
    close() {
      if (!b) {
        b = !0, p.members.delete(w), p.queue.remove(w);
        for (const [h, k] of p.routes)
          if (k.member === w && (p.routes.delete(h), p.scoped && p.members.size && p.ws.readyState === WebSocket.OPEN))
            try {
              p.ws.send(JSON.stringify(["CLOSE", h]));
            } catch {
              p.ws.close();
            }
        (!p.members.size || d && p.scoped === void 0) && (ge.delete(p), p.ws.close()), f(w);
      }
    }
  };
  return r && (p = [...ge].find((h) => h.url === e && h.device === t && h.members.size < 8 && h.ws.readyState <= WebSocket.OPEN && ![...h.members].some((k) => k.mesh === n))), p ??= gt(e, t, r), p.members.add(w), p.scoped && p.ws.readyState === WebSocket.OPEN && queueMicrotask(w.subscribe), w;
}
const je = () => Math.floor(Date.now() / 1e3);
async function Sn({
  mesh: e,
  relay: t,
  relays: n,
  deviceId: r,
  signal: a,
  onMessage: o,
  onClose: s,
  discoveryOnly: f = !1,
  onConfigure: m,
  onAdmitted: p,
  onRetry: d,
  hasPeers: b = () => !1,
  publicFallback: S,
  denylist: w
}) {
  const { BrowserVenue: h, BrowserRelayRetry: k, BrowserVenueRecovery: P } = await Ne();
  a.throwIfAborted();
  const _ = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Set(), W = new h(e, r), B = /* @__PURE__ */ new Set(), V = /* @__PURE__ */ new Set();
  let N, L, q = !1, U = !1;
  function Z() {
    if (!U) {
      U = !0, L?.stop();
      for (const u of V) u();
      V.clear(), B.clear(), W.free();
    }
  }
  function se(u, v, A = {}, J = B) {
    if (U || !B.size) return;
    const R = W.publish(v, JSON.stringify({ ...A, kind: u, peer_id: r }), je());
    if (R)
      for (const D of J) D.send({ text: R, announce: u === "announce" });
  }
  const F = {
    announce: () => se("announce"),
    direct: (u, v, A) => se(v, u, A)
  };
  return new Promise((u, v) => {
    const A = /* @__PURE__ */ new Set();
    a.addEventListener("abort", () => {
      Z(), v(a.reason);
    }, { once: !0 });
    function J(D) {
      if (U) return;
      const H = new Set((D.relays?.length ? D.relays : [D.relay]).map((M) => new URL(M).href)), ee = rn([...H], D.publicFallback, D.denylist);
      for (const [M, z] of _)
        H.has(M) || (z(), _.delete(M), x.delete(M), A.delete(M), L.lost(M));
      if (!N || JSON.stringify(N) !== JSON.stringify(ee)) {
        L?.stop(), N = ee, L = an(N, (M) => R(M, !0), d ? void 0 : 4e3, new P());
        for (const M of x) L.available(M);
      }
      for (const M of H) _.has(M) || A.add(M);
      for (const M of H) !_.has(M) && !U && _.set(M, R(M, !1));
    }
    m ? m(J) : J({ relay: t, relays: n, publicFallback: S, denylist: w });
    function R(D, H) {
      const ee = new AbortController();
      let M = !1, z, te, Y, le, ue = !1;
      const _e = new k(e, r, D), ye = () => {
        M || (M = !0, ee.abort(), V.delete(ye), B.delete(z), clearTimeout(te), z?.close(), _e.free());
      };
      V.add(ye);
      function ve() {
        if (U || M) return;
        if (H || (x.delete(D), L.lost(D)), clearTimeout(te), B.delete(z), z = void 0, H || A.delete(D), !A.size && !B.size && !b()) {
          const Q = le || (q ? "The venue disconnected." : "Couldn't open the venue. Check its address and TLS certificate.");
          if (!d && !N.length) {
            Z(), q ? s(Q) : v(new Error(Q));
            return;
          }
          if (d?.(Q), U) return;
        }
        const I = Y === void 0 ? 0 : performance.now() - Y;
        te = setTimeout(ae, _e.retry_ms(I));
      }
      function ae() {
        if (!(U || M)) {
          Y = void 0, ue = !1, le = void 0;
          try {
            z = kn({
              url: D,
              device: r,
              mesh: e,
              shared: !!d && !f,
              subscriptions: () => W.subscriptions(je(), f),
              opened(I) {
                U || z !== I || (H || A.delete(D), B.add(I), q || (q = !0, u(F)));
              },
              sent: (I) => Oe(e, I, "sent"),
              lost: ve,
              message: Ee
            });
          } catch {
            ve();
            return;
          }
          te = setTimeout(() => z?.close(), 1e4);
        }
      }
      function Ee(I) {
        if (U || M || !z) return;
        const [Q, ce] = I;
        if (Q === "EOSE" && ce === "presence" && (Y === void 0 || ue)) {
          clearTimeout(te), ue = !1, Y ??= performance.now(), H || (x.add(D), L.available(D));
          const oe = z;
          p?.(() => {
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
          const ne = JSON.parse(oe);
          if (f && ne.kind !== "announce") return;
          H && ne.from !== r && nn(D), Oe(e, ne.kind === "announce", "received"), o(ne);
        }
      }
      if (d) {
        const I = () => {
          U || ue || document.hidden || !z || Y === void 0 || (ue = !0, clearTimeout(te), te = setTimeout(() => z?.close(), 1e4), z.subscribe());
        };
        document.addEventListener("visibilitychange", I, { signal: ee.signal }), window.addEventListener("online", I, { signal: ee.signal });
      }
      return ae(), ye;
    }
  });
}
const bt = Dt, Tn = [
  { urls: Ot },
  { urls: Nt, username: Ft, credential: Ut }
], En = 12, Pn = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function $c(e, t) {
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
function Hc(e, t, { onStatus: n, onDevices: r, onLatency: a, onChannel: o, onMeshFrame: s, onRetry: f }, { targetPeer: m, mode: p, allowPeer: d, denial: b, local: S, directPeers: w } = {}) {
  const h = new AbortController(), k = /* @__PURE__ */ new Map(), P = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map();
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
  function Z(u) {
    const v = u.from;
    if (p === "announce" || p === "answer" && u.kind === "announce" || m && v !== m || d && !d(v)) return;
    const A = _.get(v);
    if (A && u.kind === "announce" && performance.now() < A.until) return;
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
          initiate: !!(m || w?.includes(v)),
          governance: !!s,
          denial: b,
          direct: (R, D) => V.direct(v, R, D),
          onLatency: a,
          onDevice: (R) => {
            h.signal.aborted || (_.delete(v), P.set(v, R), r(Array.from(P.values())));
          },
          onChannel: o,
          onMeshFrame: s,
          onClose: ({ unanswered: R }) => {
            if (k.get(v) === J) {
              if (k.delete(v), R && !h.signal.aborted) {
                const D = _.get(v)?.attempt ?? 0;
                _.delete(v), _.size >= 128 && _.delete(_.keys().next().value), _.set(v, { attempt: D + 1, until: performance.now() + B.mesh_unanswered_delay_ms(D) });
              }
              P.delete(v) && (r(Array.from(P.values())), s && !h.signal.aborted && (!d || d(v)) && !q && (q = setTimeout(() => {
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
    for (const u of w) k.has(u) || Z({ kind: "announce", from: u });
  }
  function F(u) {
    !N && (N = !0, n("joined", "Joined " + e.mesh), h.signal.aborted) || (w ? (se(), w.length && (L ??= setInterval(se, 3e4))) : m || (u ? u() : V.announce(), L ??= setInterval(() => void V.announce(), 3e4)));
  }
  return n("connecting", "Opening the venue…"), Ne().then((u) => {
    if (B = u, !h.signal.aborted)
      return S ? vn({
        identity: t,
        signal: h.signal,
        onMessage: Z,
        onAdmitted: F,
        onRetry(v) {
          N = !1, clearInterval(L), L = void 0, f?.(v);
        }
      }) : Sn({
        ...e,
        deviceId: t.id,
        signal: h.signal,
        onMessage: Z,
        onClose: U,
        discoveryOnly: p === "announce",
        onConfigure(v) {
          x = v, v(e);
        },
        hasPeers: () => P.size > 0,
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
      for (const [v, A] of k)
        u(v) || A.close(!0);
    },
    sendMeshFrame(u, v) {
      return k.get(u)?.sendMeshFrame(v) ?? !1;
    },
    publishPresence(u, v) {
      k.get(u)?.publishPresence(v);
    },
    hasPeer(u) {
      return !h.signal.aborted && P.has(u);
    },
    isBrowser(u) {
      return P.get(u)?.runtime === "browser";
    },
    callSender(u, v) {
      return k.get(u)?.callSender(v);
    },
    receiver(u, v, A) {
      return k.get(u.split("-")[0])?.receiver(v, A);
    },
    canSendMedia(u) {
      return k.get(u)?.canSendMedia() ?? !1;
    },
    sendChannel(u, v, A) {
      return k.get(u.split("-")[0])?.sendChannel(v, A) ?? !1;
    },
    reconnectPeer(u) {
      _.delete(u);
      const v = k.get(u);
      return !v || !V || h.signal.aborted ? !1 : (v.close(!0), w ? w.includes(u) && Z({ kind: "announce", from: u }) : V.announce(), !0);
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
async function Gc({ mesh: e, label: t, relay: n, iceServers: r, relays: a, publicFallback: o, denylist: s }, f) {
  const m = { mesh: e, ...t ? { label: t } : {}, relay: n, iceServers: r, relays: a, publicFallback: o, denylist: s }, p = await He();
  let d;
  return await ie("readwrite", (b) => {
    const S = b.get(Se);
    return S.onsuccess = () => {
      const w = S.result ?? p, h = me(m), k = Ye(w).filter((P) => me(P) !== h);
      f && k.unshift(m), d = {
        enabled: k,
        active: k[0] ?? null,
        last: m,
        meshes: [m, ...w.meshes.filter((P) => me(P) !== h)]
      }, b.put(d, Se);
    }, S;
  }), d;
}
async function Yc(e) {
  const t = await He(), n = me(e);
  return await ie("readwrite", (r) => {
    const a = r.get(Se);
    return a.onsuccess = () => {
      const o = a.result ?? t, s = o.meshes.filter((d) => me(d) !== n), f = Ye(o).filter((d) => me(d) !== n), m = f[0] ?? null, p = o.last && me(o.last) !== n ? o.last : s[0];
      r.put({ enabled: f, active: m, last: p, meshes: s }, Se), r.delete(Fe(e));
    }, a;
  }), He();
}
function Fe(e) {
  return ["mesh-roster", me(e)];
}
async function Qc(e) {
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
function Xc(e, t) {
  const n = Fe(e);
  return ie("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => {
      const o = new Map((a.result ?? []).map((s) => [s.id, s]));
      An(o, t), r.put(Array.from(o.values()), n);
    }, a;
  });
}
function Zc(e, t) {
  const n = Fe(e);
  return ie("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => r.put((a.result ?? []).filter((o) => o.id !== t), n), a;
  });
}
export {
  Qo as $,
  No as A,
  Xi as B,
  dn as C,
  ks as D,
  Ts as E,
  zn as F,
  Wn as G,
  Ti as H,
  bi as I,
  ki as J,
  Si as K,
  Re as L,
  Dt as M,
  vi as N,
  _i as O,
  Ji as P,
  Hi as Q,
  Bs as R,
  cn as S,
  Yi as T,
  es as U,
  Zi as V,
  Zo as W,
  Ko as X,
  qo as Y,
  Ho as Z,
  Yo as _,
  Sn as a,
  za as a$,
  Xo as a0,
  $o as a1,
  oc as a2,
  sc as a3,
  Ns as a4,
  ic as a5,
  Ic as a6,
  Vc as a7,
  Go as a8,
  Vi as a9,
  Ta as aA,
  Ra as aB,
  os as aC,
  jn as aD,
  fo as aE,
  ho as aF,
  ga as aG,
  Ea as aH,
  Ca as aI,
  yo as aJ,
  go as aK,
  _o as aL,
  Ma as aM,
  Es as aN,
  ui as aO,
  To as aP,
  Mo as aQ,
  Do as aR,
  ja as aS,
  Ia as aT,
  Va as aU,
  xa as aV,
  Da as aW,
  Ua as aX,
  Fa as aY,
  Fo as aZ,
  Ba as a_,
  ji as aa,
  Ki as ab,
  Ps as ac,
  pi as ad,
  so as ae,
  co as af,
  lo as ag,
  uo as ah,
  zc as ai,
  Uc as aj,
  kt as ak,
  ba as al,
  Na as am,
  Ln as an,
  Rn as ao,
  In as ap,
  Vn as aq,
  Mn as ar,
  xn as as,
  Kt as at,
  Sc as au,
  wo as av,
  dr as aw,
  Un as ax,
  Wa as ay,
  ii as az,
  $c as b,
  Fi as b$,
  Fn as b0,
  Cs as b1,
  As as b2,
  xs as b3,
  Ls as b4,
  Rs as b5,
  Ms as b6,
  On as b7,
  Dn as b8,
  Nn as b9,
  ti as bA,
  cc as bB,
  uc as bC,
  lc as bD,
  Lc as bE,
  Jc as bF,
  xc as bG,
  Dc as bH,
  Oc as bI,
  Nc as bJ,
  Xa as bK,
  Fc as bL,
  Rc as bM,
  Wc as bN,
  Bc as bO,
  $i as bP,
  qi as bQ,
  cs as bR,
  Wi as bS,
  Oi as bT,
  Bi as bU,
  Ci as bV,
  Di as bW,
  xi as bX,
  zi as bY,
  Ii as bZ,
  Ni as b_,
  Mi as ba,
  wr as bb,
  mr as bc,
  ro as bd,
  ao as be,
  oo as bf,
  io as bg,
  yi as bh,
  Ds as bi,
  Os as bj,
  Ja as bk,
  eo as bl,
  no as bm,
  Za as bn,
  Gi as bo,
  Qi as bp,
  ri as bq,
  ai as br,
  oi as bs,
  ei as bt,
  ni as bu,
  Jo as bv,
  Io as bw,
  zo as bx,
  Vo as by,
  Wo as bz,
  lt as c,
  Jn as c$,
  Ui as c0,
  di as c1,
  mi as c2,
  Ya as c3,
  wi as c4,
  hi as c5,
  Fs as c6,
  Us as c7,
  $n as c8,
  zs as c9,
  fa as cA,
  sn as cB,
  yc as cC,
  vc as cD,
  _c as cE,
  mc as cF,
  hc as cG,
  wc as cH,
  Pc as cI,
  Cc as cJ,
  dc as cK,
  fc as cL,
  pc as cM,
  si as cN,
  fr as cO,
  gi as cP,
  pr as cQ,
  qt as cR,
  er as cS,
  Yn as cT,
  nr as cU,
  rr as cV,
  Bo as cW,
  Mc as cX,
  tr as cY,
  Jt as cZ,
  Gn as c_,
  Is as ca,
  Vs as cb,
  js as cc,
  Ks as cd,
  qs as ce,
  $s as cf,
  Hs as cg,
  Gs as ch,
  Ys as ci,
  Qs as cj,
  Xs as ck,
  Zs as cl,
  ec as cm,
  rc as cn,
  ac as co,
  Js as cp,
  Ha as cq,
  Ga as cr,
  Qa as cs,
  $a as ct,
  Ka as cu,
  qa as cv,
  Ws as cw,
  O as cx,
  Ss as cy,
  wa as cz,
  Qt as d,
  Fr as d$,
  Zn as d0,
  Bn as d1,
  qn as d2,
  Ie as d3,
  Kn as d4,
  ns as d5,
  bo as d6,
  rs as d7,
  ts as d8,
  fi as d9,
  ls as dA,
  us as dB,
  ws as dC,
  ms as dD,
  _s as dE,
  ys as dF,
  ps as dG,
  hr as dH,
  Oa as dI,
  $r as dJ,
  Hr as dK,
  Yr as dL,
  Gr as dM,
  ya as dN,
  yr as dO,
  sa as dP,
  Nr as dQ,
  Vr as dR,
  jr as dS,
  Cr as dT,
  zr as dU,
  Er as dV,
  Qr as dW,
  _r as dX,
  vr as dY,
  Xr as dZ,
  Zr as d_,
  va as da,
  pa as db,
  da as dc,
  ua as dd,
  ma as de,
  nc as df,
  tc as dg,
  Pa as dh,
  as as di,
  Aa as dj,
  vo as dk,
  La as dl,
  ko as dm,
  Xn as dn,
  ka as dp,
  is as dq,
  Ri as dr,
  hs as ds,
  fs as dt,
  ds as du,
  ss as dv,
  vs as dw,
  bs as dx,
  So as dy,
  gs as dz,
  St as e,
  or as e$,
  Ur as e0,
  Dr as e1,
  Or as e2,
  ha as e3,
  ia as e4,
  gr as e5,
  Lr as e6,
  Ar as e7,
  Rr as e8,
  Mr as e9,
  aa as eA,
  ra as eB,
  ca as eC,
  la as eD,
  br as eE,
  Tr as eF,
  kc as eG,
  bc as eH,
  gc as eI,
  Hn as eJ,
  Tc as eK,
  Ec as eL,
  Lo as eM,
  xo as eN,
  Ro as eO,
  Ao as eP,
  Co as eQ,
  ci as eR,
  Po as eS,
  Ac as eT,
  Ne as eU,
  He as eV,
  Ht as eW,
  qc as eX,
  ar as eY,
  Yt as eZ,
  lr as e_,
  xr as ea,
  jo as eb,
  Wr as ec,
  Br as ed,
  Ir as ee,
  ea as ef,
  Pr as eg,
  an as eh,
  rn as ei,
  nn as ej,
  kr as ek,
  Sr as el,
  Ai as em,
  Li as en,
  oa as eo,
  ta as ep,
  na as eq,
  _a as er,
  to as es,
  Qn as et,
  xt as eu,
  Jr as ev,
  Pi as ew,
  Kr as ex,
  Ei as ey,
  qr as ez,
  me as f,
  sr as f0,
  hn as f1,
  Kc as f2,
  ur as f3,
  Yc as f4,
  Gc as f5,
  Sa as f6,
  Uo as f7,
  cr as f8,
  ct as f9,
  ir as fa,
  Zc as g,
  Qc as h,
  Ut as i,
  Hc as j,
  Ft as k,
  mo as l,
  An as m,
  Nt as n,
  li as o,
  Ot as p,
  jc as q,
  Xc as r,
  Xt as s,
  i as t,
  ie as u,
  ut as v,
  po as w,
  ln as x,
  Eo as y,
  Oo as z
};

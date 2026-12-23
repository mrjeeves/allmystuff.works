const dt = "allmystuff", un = "terminal", fn = "files", dn = "camera", pn = "sites", mn = "kvm", wn = "kvm_host_power", hn = "device-support-v1";
function yn(e) {
  return e.scheme === "http" || e.scheme === "https";
}
function vn(e) {
  return Number.parseInt(e.slice(e.lastIndexOf(":") + 1), 10) || 0;
}
function _n(e) {
  return e.kind === "this" || e.app === !0;
}
function gn(e, t) {
  let n = 0;
  for (const r of e)
    (r.kind === "this" ? t : r.online) && n++;
  return { online: n, total: e.length };
}
const ye = "allmystuff-local-claim-v1";
function bn(e) {
  return e.label?.trim() || e.network_id?.trim() || e.config_id || "";
}
const kn = "rooms", Sn = "chat-v2";
function En(e) {
  const t = e.hostname?.trim();
  return t && t !== e.label ? `${e.label} (${t})` : e.label;
}
const pt = {
  audio: { label: "Audio", color: "var(--m-audio)", icon: "🎙" },
  video: { label: "Video", color: "var(--m-video)", icon: "🎬" },
  display: { label: "Screen", color: "var(--m-display)", icon: "🖥" },
  input: { label: "Controls", color: "var(--m-input)", icon: "⌨️" },
  storage: { label: "Files", color: "var(--m-storage)", icon: "🗂" },
  clipboard: { label: "Clipboard", color: "var(--m-clipboard)", icon: "📋" },
  generic: { label: "Data", color: "var(--m-data)", icon: "📦" }
};
function Tn(e) {
  return pt[e].color;
}
function Pn(e, t) {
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
  }[e] ?? pt[t].icon;
}
function An(e) {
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
function Ct(e, t) {
  const n = (o) => {
    const l = o.indexOf("-"), d = (l >= 0 ? o.slice(0, l) : o).split(".").slice(0, 3).map((v) => Number.parseInt(v, 10) || 0);
    for (; d.length < 3; ) d.push(0);
    return { core: d, pre: l >= 0 ? o.slice(l + 1) : "" };
  }, r = n(e), a = n(t);
  for (let o = 0; o < 3; o += 1)
    if (r.core[o] !== a.core[o]) return r.core[o] < a.core[o] ? -1 : 1;
  return r.pre === a.pre ? 0 : r.pre === "" ? 1 : a.pre === "" || r.pre < a.pre ? -1 : 1;
}
function Cn(e, t) {
  return !e || !t ? !1 : Ct(e, t) < 0;
}
function Ln(e, t) {
  if (e === null) return "—";
  if (!t || t < 0) return xe(e);
  const n = xe(e), r = xe(t), a = r.slice(r.indexOf(" ")), o = e / t * 100, l = o > 0 && o < 1 ? "<1" : String(Math.round(o));
  return (n.endsWith(a) ? n.slice(0, -a.length) : n) + "/" + r + " · " + l + "%";
}
function xe(e) {
  if (!e) return "0 B";
  const t = ["B", "KB", "MB", "GB", "TB", "PB"];
  let n = e, r = 0;
  for (; n >= 1024 && r < t.length - 1; )
    n /= 1024, r += 1;
  return `${n >= 100 || r === 0 ? Math.round(n) : n.toFixed(1)} ${t[r]}`;
}
const Lt = {
  PCs: { desktop: "Desktop", wide: "Ultrawide", dual: "Dual displays", tower: "PC tower", imac: "All-in-one" },
  Laptops: { laptop: "Laptop", pro: "Notebook Pro", gaming: "Gaming laptop", tent: "Convertible", book: "Netbook" },
  Servers: { server: "Server", rack: "Rack mount", nas: "Storage array", cluster: "Cluster", cloud: "Cloud server" },
  Phones: { phone: "Phone", android: "Android", fold: "Foldable", tablet: "Tablet", flip: "Flip phone" },
  KVMs: { kvm: "KVM", go: "KVM Go", cube: "KVM Cube", kvmlcd: "KVM Pro", switcher: "KVM switch" },
  Other: { pi: "Pi", browser: "Browser", camera: "Camera", router: "Router", tv: "TV" }
}, xn = ["#26bde5", "#9b75ef", "#ed569e", "#fe9271", "#ebbd4d", "#5ed18f", "#30cebb", "#7998ff", "#9ba7c2", "#484962"];
function Rn(e) {
  try {
    return xt(JSON.parse(e ?? "null"));
  } catch {
    return;
  }
}
function xt(e) {
  const t = e, n = t?.icon;
  if (typeof n != "string" || !Object.values(Lt).some((o) => Object.hasOwn(o, n))) return;
  const r = (o) => typeof o == "string" && /^#[0-9a-f]{6}$/i.test(o) ? o : void 0, a = r(t?.color);
  return { icon: n, color: a, trim: a && r(t?.trim) };
}
function Rt(e = globalThis.navigator) {
  if (!e) return "Browser";
  const t = e.userAgent;
  return /iPad|Tablet/i.test(t) || e.platform === "MacIntel" && e.maxTouchPoints > 1 || /Android/i.test(t) && !/Mobile/i.test(t) ? "Tablet" : /iPhone|iPod|Mobile/i.test(t) ? "Phone" : "Browser";
}
function Mn(e = "", t = "", n = "") {
  const r = /^browser\b/i.test(e);
  return /\b(iOS|iPadOS|Android|iPhone|iPad|phone|tablet)\b/i.test(e + " " + t) || r && !t && /phone|ipad|tablet/i.test(n) ? "Phones" : r ? "Browsers" : "Computers";
}
function Dn(e) {
  return [e.control && "Mouse & keyboard", e.audio && "Audio", e.clipboard && "Clipboard"].filter(Boolean).join(" · ");
}
function On(e = "") {
  return e.replace(/^windows\b/i, "Windows");
}
function Nn(e, t) {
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
const mt = [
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
], Fn = Object.fromEntries(mt), Mt = mt.map(([e]) => e);
function Un(e, t, n, r) {
  const a = { refresh: e };
  for (const [o, l] of Object.entries(n))
    l && (a[o] = e);
  return t && (a.media = a.power = t, r && (a.remote = t)), a;
}
function Wn(e, t, n) {
  const r = Mt.filter((o) => e[o]), a = n ? 0 : Math.max(0, Math.floor((t + 2) / 24));
  return { visible: r.slice(0, a), overflow: r.slice(a) };
}
function Dt() {
  return typeof document > "u" ? "" : document.documentElement.dataset.amsBuild ?? "";
}
function Ot(e) {
  const t = /<meta name="ams-build" content="((\d+\.\d+\.\d+(?:-[\w.-]+)?)\+[a-f0-9]{16})">/.exec(e);
  if (!t) throw new Error("Couldn’t verify the browser update. Try again later.");
  return { id: t[1], version: t[2] };
}
async function Nt(e) {
  const t = new URL("app/", document.baseURI);
  t.searchParams.set("ams-refresh", String(Date.now()));
  const n = await fetch(t, { cache: "no-store", redirect: "error", signal: e });
  if (!n.ok) throw new Error("Couldn’t reach the browser app. Check your connection.");
  return Ot(await n.text());
}
async function Bn(e) {
  if (await Nt(e), e?.aborted) return;
  const t = new URL(location.href);
  t.searchParams.set("ams-refresh", String(Date.now())), location.replace(t);
}
function Vn(e) {
  const t = new URL(location.href);
  t.searchParams.has("ams-refresh") && (t.searchParams.delete("ams-refresh"), history.replaceState(history.state, "", t));
  let n = 0;
  const r = () => {
    document.hidden || Date.now() - n < 6e4 || (n = Date.now(), e());
  };
  document.addEventListener("visibilitychange", r), window.addEventListener("pageshow", r), window.addEventListener("online", r), setInterval(r, 60 * 6e4), r();
}
async function Ft(e) {
  const t = new URL(e.href.replace(/\.js$/, "_bg.wasm")), n = Dt();
  n && (e.search = t.search = "?build=" + n);
  const r = await import(
    /* @vite-ignore */
    e.href
  );
  return await r.default({ module_or_path: t }), r;
}
const We = "allmystuff/presence/v1", wt = {
  tags: [dt],
  extra: { runtime: "browser" }
}, ve = /* @__PURE__ */ new Map(), ht = new EventTarget();
function Ut(e, t) {
  JSON.stringify(ve.get(e)) !== JSON.stringify(t ?? void 0) && (t ? ve.set(e, { icon: t.icon, color: t.color, trim: t.trim }) : ve.delete(e), ht.dispatchEvent(new Event(e)));
}
function yt(e, t, n) {
  ht.addEventListener(e, t, { signal: n });
}
let he, vt;
function ke() {
  if (!he) {
    const e = new URL(
      /* @vite-ignore */
      "./ams-browser-core.js",
      import.meta.url
    );
    he = Ft(e).then((t) => (vt = t.browser_profile, t)).catch((t) => {
      throw he = void 0, t;
    });
  }
  return he;
}
function _t(e, t) {
  const n = vt?.(e.displayId, e.name, t, Date.now(), JSON.stringify({
    capabilities: e.capabilities ?? [],
    claimable: e.claimable ?? !1,
    owner: e.owner,
    fleet_id: e.fleetId,
    fleet_name: e.fleetName
  }));
  if (!n) throw new Error("Could not generate the browser device profile.");
  const r = JSON.parse(n);
  return r.summary.product = Rt(), r.art = ve.get(e.displayId), e.chatFleet && (r.chat_fleet = e.chatFleet), { kind: "channel", channel: We, payload: r };
}
const In = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AMS_PRESENCE_CHANNEL: We,
  browserCapabilities: wt,
  browserPresence: _t,
  loadBrowserCore: ke,
  setBrowserAppearance: Ut,
  watchBrowserAppearance: yt
}, Symbol.toStringTag, { value: "Module" })), Wt = "allmystuff-browser", De = "identity", ge = "current", Oe = "abcdefghijklmnopqrstuvwxyz234567";
function fe(e) {
  let t = 0, n = 0, r = "";
  for (const a of e)
    for (n = n << 8 | a, t += 8; t >= 5; )
      t -= 5, r += Oe[n >>> t & 31];
  return t && (r += Oe[n << 5 - t & 31]), r;
}
function Bt() {
  return new Promise((e, t) => {
    const n = indexedDB.open(Wt, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(De), n.onerror = () => t(n.error), n.onsuccess = () => e(n.result);
  });
}
async function $(e, t) {
  const n = await Bt();
  try {
    return await new Promise((r, a) => {
      const o = n.transaction(De, e), l = t(o.objectStore(De));
      o.oncomplete = () => r(l.result), o.onabort = () => a(l.error ?? o.error);
    });
  } finally {
    n.close();
  }
}
function Ze() {
  return $("readonly", (e) => e.get(ge));
}
async function zn(e) {
  const t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey)), n = fe(t), r = await ke();
  return { name: e.name, id: n, displayId: r.mesh_display_id(n) };
}
function jn(e, { keepSuggested: t = !1 } = {}) {
  const n = e.trim();
  if (!n || n.length > 64) throw new Error("Enter a device name of up to 64 characters.");
  return $("readwrite", (r) => {
    const a = r.get(ge);
    return a.addEventListener("success", () => {
      const o = a.result;
      !o || t && !o.suggested || r.put({ ...o, name: n, suggested: !1 }, ge);
    }), a;
  }).then((r) => {
    if (!r) throw new Error("Create a browser device first.");
    return t && !r.suggested ? r : { ...r, name: n, suggested: !1 };
  });
}
async function Kn(e, { suggested: t = !1 } = {}) {
  const n = await Ze();
  if (n) return n;
  const { publicKey: r, privateKey: a } = await crypto.subtle.generateKey("Ed25519", !0, ["sign", "verify"]), o = { name: e, publicKey: r, privateKey: a, suggested: t };
  try {
    return await $("readwrite", (l) => l.add(o, ge)), o;
  } catch (l) {
    if (l?.name !== "ConstraintError") throw l;
    const d = await Ze();
    if (!d) throw l;
    return d;
  }
}
function et(e, t) {
  if (typeof e != "string" || e.length !== Math.ceil(t * 8 / 5))
    throw new Error("Invalid MyOwnMesh key.");
  const n = new Uint8Array(t);
  let r = 0, a = 0, o = 0;
  for (const l of e) {
    const d = Oe.indexOf(l);
    if (d === -1) throw new Error("Invalid MyOwnMesh key.");
    a = a << 5 | d, r += 5, r >= 8 && (r -= 8, n[o++] = a >>> r & 255);
  }
  if (fe(n) !== e) throw new Error("Invalid MyOwnMesh key.");
  return n;
}
function Vt(e) {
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
let _e;
function qn(e) {
  _e = e;
}
function x(e) {
  return _e && Object.hasOwn(_e, e) ? _e[e] : void 0;
}
function H(e, t = (n) => {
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
const It = "0.6.7";
async function Jn(e) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((r) => r.c), n = x("sharing_connection");
  return n ? await n({ payload: e }) : t("sharing_connection", { payload: e });
}
function $n(e) {
  return s("sharing_connection", { payload: { action: "device_style", ...e } });
}
async function Hn() {
  return await _("host_wifi_scan", {}) ?? { supported: !1, current: null, networks: [], note: null };
}
async function Gn(e, t, n) {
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
function zt() {
  if (typeof navigator > "u") return !1;
  const e = navigator.userAgent;
  return /Android|iPhone|iPad|iPod/i.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 2;
}
function Yn() {
  return i() ? s("local_file_mapped_drives") : Promise.resolve([]);
}
async function s(e, t = {}) {
  const n = x(e);
  if (n) return await n(t);
  if (!i()) throw new Error("this action needs the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return r(e, t);
}
function Qn() {
  return i() || x("local_file_locations") ? s("local_file_locations") : Promise.resolve([
    { id: "home", label: "Home", path: "/Users/you", kind: "favorite" },
    { id: "desktop", label: "Desktop", path: "/Users/you/Desktop", kind: "favorite" },
    { id: "documents", label: "Documents", path: "/Users/you/Documents", kind: "favorite" },
    { id: "downloads", label: "Downloads", path: "/Users/you/Downloads", kind: "favorite" }
  ]);
}
function Xn() {
  return s("fleetfiles_local_desktop");
}
function Zn(e, t) {
  if (!i() && !x("local_file_list")) {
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
  return s("local_file_list", { path: e, cursor: t });
}
async function er(e, t) {
  if (!i()) return () => {
  };
  const [{ listen: n }, { invoke: r }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./core-BGGCaPHL.js").then((m) => m.c)
  ]);
  let a = null, o = 0, l = null, d = !1;
  const v = H(await n(
    "allmystuff://local-directory-changed",
    ({ payload: m }) => {
      m.token === a && t(m);
    }
  )), u = () => {
    l !== null && window.clearTimeout(l), l = null;
  }, p = (m) => {
    m !== null && r("local_directory_unwatch", { token: m }).catch(() => {
    });
  }, k = async () => {
    const m = a, b = await r("local_directory_watch", { path: e });
    if (d) {
      p(b.token);
      return;
    }
    a = b.token, o = Date.now() + b.leaseMs, p(m), S(b.leaseMs * 0.8);
  }, S = (m) => {
    u(), !(d || document.visibilityState !== "visible") && (l = window.setTimeout(() => {
      l = null, k().catch((b) => {
        console.info("Local directory watcher lease renewal failed:", b);
      });
    }, Math.max(1e3, m)));
  }, w = () => {
    if (document.visibilityState !== "visible") {
      u();
      return;
    }
    const m = o - Date.now();
    m <= 0 ? k().catch((b) => {
      console.info("Local directory watcher could not resume:", b);
    }) : S(m * 0.8);
  };
  document.addEventListener("visibilitychange", w);
  try {
    await k();
  } catch (m) {
    throw d = !0, document.removeEventListener("visibilitychange", w), v(), m;
  }
  return () => {
    d || (d = !0, u(), document.removeEventListener("visibilitychange", w), v(), p(a), a = null);
  };
}
async function tr(e, t, n) {
  const { convertFileSrc: r } = await import("./core-BGGCaPHL.js").then((o) => o.c), a = await s("open_chat_video", { path: e, size: t, sha256: n });
  return {
    url: r(a, "ams-video"),
    read: async (o, l) => new Uint8Array(await s("read_chat_video", { id: a, start: o, end: l })),
    release: () => void s("close_chat_video", { id: a }).catch(() => {
    })
  };
}
async function nr(e, t, n, r) {
  const a = await s("chat_image", { path: e, size: t, sha256: n, id: r });
  return new Blob([a]);
}
function rr(e) {
  return i() || x("local_file_preview") ? s("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function ar(e) {
  return i() ? s("local_file_icon", { path: e }) : Promise.resolve(null);
}
function or(e, t = !1, n) {
  return s("local_file_open", { path: e, reveal: t, application: n });
}
function ir(e) {
  return s("local_file_context_menu", { path: e });
}
function sr(e, t, n = !1) {
  return s("local_file_mkdir", { parent: e, name: t, unique: n });
}
function cr(e, t) {
  return s("local_file_rename", { path: e, name: t });
}
function lr(e) {
  return s("local_file_trash", { paths: e });
}
function ur(e, t, n, r = []) {
  return s("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function fr() {
  return s("local_file_operation_undo");
}
function dr() {
  return s("local_file_operation_redo");
}
function pr() {
  return s("local_file_operation_state");
}
function mr(e) {
  return s("local_file_clipboard_set", { paths: e });
}
function wr() {
  return s("local_file_clipboard_get");
}
function hr(e, t) {
  return s("local_file_transfer_scan", { id: e, paths: t });
}
function yr(e, t, n, r, a, o) {
  return s("local_file_transfer_start", {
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
function vr(e) {
  return s("local_file_transfer_cancel", { id: e });
}
function _r(e) {
  return s("local_file_operation_dismiss", { id: e });
}
async function gr() {
  try {
    return await s("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function br(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function kr() {
  return i() ? s("fleet_service_profiles") : Promise.resolve({ profiles: [] });
}
function Sr() {
  return i() ? s("fleet_storage_local_volumes") : Promise.resolve([]);
}
function Er(e, t, n = 256) {
  return s("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function Tr(e, t, n = 256) {
  return s("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function Pr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://fleetfiles-changed", e));
}
function Ar(e, t, n = 128) {
  return s("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function Cr(e) {
  return s("fleetfiles_activity", { paths: e });
}
function Lr(e, t) {
  return s("fleetfiles_storage_action", { paths: e, action: t });
}
function xr(e) {
  return s("fleetfiles_materialize", { path: e });
}
function Rr(e, t) {
  return s("fleetfiles_restore_version", { path: e, version: t });
}
function Mr() {
  return s("fleet_storage_status");
}
function Dr(e) {
  return s("fleet_storage_set_policy", { policy: e });
}
function Or(e, t, n, r) {
  return s("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function Nr(e, t) {
  return s("fleet_storage_set_device_role", { device: e, role: t });
}
async function Fr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://fleet-storage",
    (n) => e(n.payload.plan)
  );
}
function Ur(e, t) {
  return i() ? s("files_namespace_adopt", {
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
function Wr() {
  return i() || x("files_canvas_snapshot") ? s("files_canvas_snapshot") : Promise.resolve([]);
}
function Br() {
  return i() ? s("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function Vr() {
  return i() ? s("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function Ir(e) {
  return s("app_library_purge_tombstones", { scope: e });
}
function zr() {
  return s("app_pin_status");
}
function jr(e, t) {
  return s(t ? "app_library_apply" : "app_library_snapshot", { scope: e, mutations: t });
}
async function Kr(e) {
  if (!i()) {
    const n = (r) => e(r.detail);
    return window.addEventListener("ams-apps-changed", n), () => window.removeEventListener("ams-apps-changed", n);
  }
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://apps", (n) => e(n.payload.scope)));
}
function qr(e) {
  return i() || x("files_canvas_apply") ? s("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function Jr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t(
    "allmystuff://files-canvas",
    (n) => e(n.payload.records)
  ));
}
async function $r() {
  if (!i()) return It;
  try {
    const { getVersion: e } = await import("./app-b81A3SEq.js");
    return await e();
  } catch (e) {
    return console.warn("app version unavailable:", e), null;
  }
}
async function Hr(e) {
  if (i())
    try {
      const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
      await t().setTitle(e), window.dispatchEvent(new CustomEvent("allmystuff:window-title", { detail: e }));
    } catch (t) {
      console.warn("set window title failed:", t);
    }
}
async function _(e, t) {
  const n = x(e);
  if (n) return await n(t ?? {});
  if (!i()) return null;
  try {
    const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
    return await r(e, t);
  } catch (r) {
    return console.warn(`backend command ${e} failed:`, r), null;
  }
}
function Gr(e) {
  console.info(e), _("client_log", { line: e });
}
function Yr() {
  return _("scan_self");
}
let T;
function Qr(e) {
  return !!T && !T.hasVideoTrack(e);
}
function Xr(e) {
  T = e;
}
function Zr(e, t, n, r, a, o) {
  return T ? Promise.resolve(T.connect(e, t, n, a ?? void 0, r, o ?? void 0)) : _("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: a ?? null,
    room: o ?? null
  });
}
function ea(e, t) {
  return T ? (T.tune(e, t), Promise.resolve(null)) : _("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function ta(e) {
  return _("route_dials", { routeId: e });
}
function na(e, t) {
  return _("labs_set", { on: e, feature: null });
}
function ra(e) {
  return T ? (T.refresh(e), Promise.resolve(null)) : _("video_refresh", { routeId: e });
}
function aa(e, t, n, r) {
  return T ? (T.feedback(e, t, n, r), Promise.resolve(null)) : _("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function oa(e, t = !1) {
  return T ? (T.disconnect(e, t), Promise.resolve(null)) : _("disconnect_route", { routeId: e, closeApplication: t });
}
function ia(e) {
  return _("retain_route", { routeId: e });
}
async function sa(e, t, n, r) {
  if (!i()) return null;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return a("drive_map", { target: e, root: t, label: n, mount: r });
}
async function ca(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("drive_map_from", { source: e, root: t, label: n, mount: r });
}
async function la() {
  if (!i()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return e("native_drives");
}
async function ua() {
  if (!i()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return (await e("drive_mappings")).mappings ?? [];
}
async function fa(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("drive_refresh", { mapping: e });
}
async function da(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("drive_unmap", { mapping: e, source: t, target: n });
}
async function pa(e, t, n) {
  if (!i()) return null;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return await r("folder_share_from", { source: e, path: t, label: n });
}
async function ma(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("folder_open", { source: e, folder: t, mount: n });
}
async function wa(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("folder_open_on", { target: e, source: t, folder: n, mount: r });
}
async function ha(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("kvm_media_stage", { source: e, kvm: t, path: n, label: r });
}
async function ya(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("kvm_media_unmount", { kvm: e });
}
async function va() {
  if (!i()) return null;
  const { open: e } = await import("./index-CkROt015.js"), t = await e({
    multiple: !1,
    directory: !1,
    filters: [{ name: "Bootable disk images", extensions: ["iso", "img"] }]
  });
  return typeof t == "string" ? t : null;
}
async function _a(e, t = !1) {
  if (x("claim_node")) return s("claim_node", { node: e, publicOnce: t });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("claim_node", { node: e, publicOnce: t });
}
async function ga(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("share_grant", { person: e, node: t, grant: n });
}
async function ba(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("share_revoke", { person: e, grantId: t });
}
async function ka(e) {
  if (x("share_stop")) return s("share_stop", { person: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function Sa(e) {
  !i() && !x("upgrade_node") || await s("upgrade_node", { node: e });
}
async function Ea(e) {
  !i() && !x("restart_node") || await s("restart_node", { node: e });
}
async function Ta() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function Pa(e) {
  !i() && !x("restart_device") || await s("restart_device", { node: e });
}
async function Aa(e) {
  !i() && !x("refresh_node") || await s("refresh_node", e ? { node: e } : {});
}
function Ca(e, t, n = !1) {
  return i() || x("set_claimable") ? s("set_claimable", { claimable: e, publicMeshes: t, privateId: n }) : Promise.resolve(null);
}
function La(e) {
  return i() || x("set_public_claims") ? s("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function xa(e, t = !1) {
  if (x("claim_via_code")) return s("claim_via_code", { code: e, publicOnce: t });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function Ra(e, t) {
  !i() && !x("kvm_attach") || await s("kvm_attach", { node: e, target: t });
}
async function Ma(e) {
  !i() && !x("kvm_detach") || await s("kvm_detach", { node: e });
}
async function Da(e, t) {
  !i() && !x("kvm_mesh_add") || await s("kvm_mesh_add", { node: e, networkId: t });
}
async function Oa(e, t) {
  !i() && !x("kvm_mesh_remove") || await s("kvm_mesh_remove", { node: e, networkId: t });
}
async function Na(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function Fa(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function Ua() {
  return _("session_snapshot");
}
async function Wa(e, t, n = !1) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function Ba() {
  return i() && !zt() ? new URLSearchParams(window.location.search).get("ams-app") : null;
}
function Va(e) {
  return s("local_client", e);
}
function Ia(e, t, n, r = !1) {
  return s("launch_app_view", { page: e, filter: t, selected: n, inline: r });
}
function jt() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function za(e, t) {
  return T ? (T.input(e, t), Promise.resolve(null)) : _("send_input", { routeId: e, action: t });
}
async function ja(e) {
  if (T) return s("clipboard_paste", { routeId: e });
  if (!i()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function Ka(e, t) {
  if (T) return s("clipboard_drop", { routeId: e, files: t });
  if (!i()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function qa(e) {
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
    const l = o.position.x / r, d = o.position.y / r;
    o.type === "over" ? e({ type: "over", x: l, y: d }) : e({ type: o.type, paths: o.paths, x: l, y: d });
  });
}
function Ja(e) {
  return T ? s("clipboard_pull", { routeId: e }) : _("clipboard_pull", { routeId: e });
}
function Kt(e, t, n) {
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
async function $a(e, t, n) {
  if (T) return T.watchVideo(e, t);
  if (!i()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((p) => p.c), { listen: a } = await import("./event-BZd9QWXi.js"), o = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let l = !1;
  const d = Vt(async () => {
    const p = await r("video_poll", { routeId: e });
    if (l || !(p instanceof ArrayBuffer)) return;
    const k = new DataView(p);
    let S = 0;
    for (; S + 4 <= p.byteLength; ) {
      const w = k.getUint32(S, !0);
      if (S += 4, w === 0 || S + w > p.byteLength) break;
      const m = Kt(p, S, w);
      S += w, m && t(m);
    }
  }), v = await a("allmystuff://video-ready", (p) => {
    p.payload === e && d.request();
  }), u = setInterval(d.request, 16);
  return () => {
    l = !0, d.stop(), clearInterval(u), v(), r("video_unwatch", { routeId: e, token: o }).catch(() => {
    });
  };
}
async function Ha(e, t) {
  if (T) return T.watchStatus(e, t);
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
async function Ga(e, t) {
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
async function Ya(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function Qa() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function Xa() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function Za(e, t) {
  if (T) return T.sendTerminal(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function eo(e, t) {
  if (T) return T.watchTerminal(e, t);
  if (!i()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((p) => p.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("term_watch", { routeId: e });
  let o = !1, l = !1;
  const d = async () => {
    if (!(o || l)) {
      l = !0;
      try {
        const p = await n("term_poll", { routeId: e });
        if (o || !(p instanceof ArrayBuffer)) return;
        const k = new DataView(p);
        let S = 0;
        for (; S + 4 <= p.byteLength; ) {
          const w = k.getUint32(S, !0);
          if (S += 4, S + w > p.byteLength) break;
          w > 0 && t(new Uint8Array(p.slice(S, S + w))), S += w;
        }
      } catch {
      } finally {
        l = !1;
      }
    }
  }, v = await r("allmystuff://term-ready", (p) => {
    p.payload === e && d();
  }), u = setInterval(() => void d(), 50);
  return d(), () => {
    o = !0, clearInterval(u), v(), n("term_unwatch", { routeId: e, token: a }).catch(() => {
    });
  };
}
async function to(e) {
  if (T) return T.onTermExit(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function no(e) {
  if (T) return T.onTermResize(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function ro(e) {
  return T ? (T.requestTerminalSessions(e), null) : _("terminal_sessions", { node: e });
}
async function ao(e) {
  if (T) return T.onTerminalSessions(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function oo(e) {
  i() && await _("open_files_window", { node: e });
}
function io() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
function so() {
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
function co(e, t) {
  if (T) {
    const n = T.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return s("connect_route", { from: e, to: t, media: "generic" });
}
let de;
function lo(e) {
  de = e;
}
async function uo(e, t) {
  if (de) return de.sendEvent(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function fo(e, t) {
  if (de) return de.watch(e, t);
  if (!i()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((k) => k.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("file_watch", { routeId: e }), o = new TextDecoder();
  let l = !1, d = !1;
  const v = async () => {
    if (!(l || d)) {
      d = !0;
      try {
        const k = await n("file_poll", { routeId: e });
        if (l || !(k instanceof ArrayBuffer)) return;
        const S = new DataView(k);
        let w = 0;
        for (; w + 4 <= k.byteLength; ) {
          const m = S.getUint32(w, !0);
          if (w += 4, m === 0 || w + m > k.byteLength) break;
          try {
            t(
              JSON.parse(
                o.decode(new Uint8Array(k, w, m))
              )
            );
          } catch {
          }
          w += m;
        }
      } catch {
      } finally {
        d = !1;
      }
    }
  }, u = await r("allmystuff://file-ready", (k) => {
    k.payload === e && v();
  }), p = setInterval(() => void v(), 100);
  return v(), H(() => {
    l = !0, clearInterval(p);
    const k = u();
    return n("file_unwatch", { routeId: e, token: a }).catch(() => {
    }), k;
  });
}
function po(e) {
  return s("chat_action", { payload: { action: "attachment_sources", id: e } });
}
function mo(e, t, n) {
  return s("chat_action", { payload: { action: "photo_cache", id: e, save: t, folder: n } });
}
async function wo(e, t, n, r) {
  if (!i()) throw new Error("Downloads need the desktop app");
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await a("file_download", { routeId: e, req: t, name: n, folder: r });
}
async function ho(e, t, n, r, a) {
  if (!i()) throw new Error("Opening a fleet file needs the desktop app");
  return s("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: a
  });
}
async function yo(e, t) {
  return i() ? s("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function vo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function _o(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function go(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function bo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function ko(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function So(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function Eo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function To(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function Po(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function Ao(e, t) {
  return await _("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function Co(e, t) {
  return _("room_set_share_peers", { tokens: e, members: t });
}
function Lo(e) {
  return _("room_unshare", { tokens: e });
}
function xo(e, t) {
  return _("room_scope_set", { room: e, members: t });
}
function Ro(e) {
  return _("room_scope_leave", { room: e });
}
async function Mo(e = "Share files with the call") {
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
async function Do(e = "Choose a drive or folder to map") {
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
async function Oo(e) {
  if (i()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function No() {
  if (i()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function Fo(e) {
  if (i()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function Uo() {
  if (!i()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function Wo(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function Bo() {
  return _("owned_roster");
}
async function Vo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function Io() {
  if (x("fleet_leave")) return s("fleet_leave");
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function zo() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function jo() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function Ko(e, t) {
  if (x("fleet_kick")) return s("fleet_kick", { device: e });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function qo(e) {
  return s("fleet_start", { name: e });
}
async function Jo(e) {
  if (x("fleet_set_name")) return s("fleet_set_name", { name: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
function $o(e) {
  return s("fleet_management", { input: e });
}
async function Ho(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function Go(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function Yo(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("fleet_set_hubs", {
    ring: e,
    hubs: t,
    redundancy: n ?? null,
    code: r ?? null
  });
}
async function Qo() {
  if (!i()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
async function Xo() {
  if (!i()) throw new Error("desktop app only");
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_enroll");
}
async function Zo(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function ei() {
  return _("cec_status");
}
function ti() {
  return s("agent_skill_integrations");
}
function ni(e) {
  return s("agent_skill_install", { harness: e });
}
function ri() {
  return _("machine_specs");
}
function ai(e, t = "status", n, r) {
  return s("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function oi(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function ii(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function si() {
  const e = await _("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function ci(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function li(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function ui(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function fi() {
  const e = await _("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function di() {
  const e = await _("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function pi() {
  await _("cec_cancel_dial");
}
async function mi(e) {
  !i() && !x("forget_node") || await s("forget_node", { node: e });
}
async function wi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function hi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function yi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function vi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function _i(e, t) {
  return _("cec_chat_send", { peer: e, text: t });
}
async function gi(e) {
  const t = await _("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function bi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function ki(e, t) {
  return await _("room_send", { members: e, message: t }) ?? 0;
}
async function Si(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function Ei(e) {
  i() && await s("open_room_window", { room: e });
}
function Ti() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function Pi(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function Ai(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function Ci() {
  if (i())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function Li(e, t) {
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
async function xi() {
  if (!i()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (jt() || Jt()?.startsWith("cap:")) && _("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function qt() {
  if (!i()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function Ri(e) {
  let t = !1, n = 0;
  const r = () => {
    const a = ++n;
    qt().then(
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
async function Mi(e, t, n = "automatic", r) {
  return await _("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function Di(e) {
  return await _("saved_console_popouts", { node: e }) ?? [];
}
function Jt() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function Oi() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function Ni(e, t = !1) {
  return s("open_toolbox_window", { peer: e, support: t });
}
async function Fi(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return H(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const Ui = (e) => s("toolbox", { node: e, operation: { kind: "catalog" } }), Wi = (e) => s("toolbox", { node: e, operation: { kind: "health" } }), Bi = () => s("toolbox", { node: "local", operation: { kind: "cached_health" } }), Vi = (e) => s("toolbox", { node: e, operation: { kind: "fix_all" } }), Ii = (e) => s("toolbox", { node: e, operation: { kind: "fix_all_status" } }), zi = (e) => s("toolbox", { node: e, operation: { kind: "recent_events" } });
async function ji(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const Ki = (e, t) => s("toolbox", { node: e, operation: { kind: "start", tool: t } }), qi = (e, t) => s("toolbox", { node: e, operation: { kind: "status", run: t } });
async function Ji(e) {
  await s("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const $i = (e, t, n, r, a) => s("toolbox", {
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
async function Hi(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function Gi() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
async function Yi(e) {
  i() && await _("open_chat_window", { peer: e });
}
function Qi() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function Xi(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function Zi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function es() {
  const e = await _("site_scan");
  return Array.isArray(e) ? e : null;
}
async function ts() {
  const e = await _("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function ns(e) {
  if (!i()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function rs(e, t, n = !0, r = n) {
  return _("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function as(e, t, n = !0) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function os() {
  const e = await _("site_mappings");
  return Array.isArray(e) ? e : [];
}
function is(e) {
  return _("site_remote_list", { node: e });
}
function ss(e, t) {
  return _("site_remote_set_exposed", { node: e, exposed: t });
}
async function cs(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function ls() {
  return _("update_status");
}
function us() {
  return _("component_status");
}
async function fs(e) {
  if (!i()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function ds(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function ps() {
  return _("update_check");
}
function ms() {
  return _("update_apply");
}
async function ws() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function hs(e) {
  return _("update_set_prefs", { prefs: e });
}
function ys() {
  return _("update_latest_version");
}
function vs() {
  return _("service_status");
}
async function me(e) {
  if (!i())
    return {
      ok: !1,
      output: "The background service needs the desktop app"
    };
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t(e);
}
function _s() {
  return me("service_install");
}
function gs() {
  return me("service_start");
}
function bs() {
  return me("service_stop");
}
function ks() {
  return me("service_restart");
}
function Ss() {
  return me("service_uninstall");
}
function Es() {
  return _("debug_logging_get");
}
async function Ts(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function Ps() {
  return _("window_behavior_get");
}
function As(e) {
  return _("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function Cs(e, t) {
  return s("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function Ls(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://auto-hide-mouse-changed", e));
}
function xs() {
  return _("autostart_get");
}
async function Rs(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function Ms(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function Ds(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function Os(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://backend-ready", () => e()));
}
async function W(e, t) {
  return s(e, t);
}
const Ns = () => W("mesh_identity"), Fs = (e) => W("mesh_identity_set_label", { label: e });
async function Us() {
  const e = await W("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const Ws = (e, t) => s("set_performance_foreground", { foreground: e, observedAt: t }), Bs = () => s("performance_history"), Vs = (e = !1) => s("performance_temperatures", { refreshCpu: e }), Is = () => s("performance_settings"), zs = (e) => s("set_performance_settings", { settings: e }), js = (e) => s("performance_sampling", { patch: e });
async function Ks(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function qs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function Js(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const $s = (e = !1) => s("performance_pawnio", { install: e }), Hs = (e) => s("traffic_capture", { action: e });
async function Gs(e) {
  if (x("on_traffic_capture")) return s("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const Ys = () => s("open_performance_window"), Qs = (e) => s("resize_performance_window", { compact: e }), Xs = (e) => s("open_performance_destination", { destination: e });
async function Zs(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function ec(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function tc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const nc = (e) => W("mesh_network_add", { config: e }), rc = (e) => W("mesh_network_update", { config: e }), ac = (e) => W("mesh_network_remove", { network: e });
async function oc() {
  const e = await W("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const ic = (e, t) => W("network_set_enabled", { network: e, enabled: t }), sc = (e = {}) => W("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function cc() {
  const e = await W(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function lc(e) {
  const t = await W("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const uc = (e, t, n) => W("mesh_roster_approve", { network: e, deviceId: t, label: n }), fc = (e, t) => W("mesh_roster_remove", { network: e, deviceId: t });
async function dc(e) {
  const t = await W("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function pc() {
  if (!i()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function mc(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://event",
    (n) => e(n.payload)
  );
}
const gt = "wss://myownmesh.com", bt = "stun:stun.myownmesh.com:3478", kt = "turn:turn.myownmesh.com:3478", St = "guest", Et = "theguestpassword";
function $t() {
  return `net_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function wc(e) {
  const t = e.signaling ?? [gt], n = e.stun ?? [bt], r = e.turn ?? [
    {
      url: kt,
      username: St,
      credential: Et
    }
  ];
  return {
    id: $t(),
    network_id: e.networkId,
    label: e.label?.trim() || void 0,
    signaling: t.length > 0 ? { servers: t } : void 0,
    stun_servers: n.length > 0 ? n.map((a) => ({ urls: [a] })) : void 0,
    turn_servers: r.length > 0 ? r.map((a) => ({
      urls: [a.url],
      username: a.username || void 0,
      credential: a.credential || void 0
    })) : void 0,
    auto_approve: e.autoApprove ?? !0
  };
}
async function hc(e, t) {
  if (x("mesh_network_export_file"))
    return W("mesh_network_export_file", { path: e, config: t });
  if (!i()) return null;
  const { save: n } = await import("./index-CkROt015.js"), r = await n({
    defaultPath: e,
    filters: [{ name: "AllMyStuff network settings", extensions: ["json"] }]
  });
  return r ? (await W("mesh_network_export_file", {
    path: r,
    config: t
  }), r) : null;
}
function Ht(e) {
  const { type: t, sdp: n } = e;
  if (!n?.includes("msid:myownmesh video-0")) return e;
  const r = n.split(/(?=^m=)/m).map((a) => {
    if (!a.startsWith("m=video ") || !/^a=msid:myownmesh video-0\s*$/m.test(a)) return a;
    const o = Tt(a);
    if (!o.size) return a;
    const l = a.replace(/^a=extmap:\d+(?:\/\w+)? http:\/\/www\.ietf\.org\/id\/draft-holmer-rmcat-transport-wide-cc-extensions-01[ \t]*\r?\n/gm, "");
    return t !== "offer" ? l : l.replace(/^(m=video \S+ \S+ )(.+)/, (d, v, u) => {
      const p = u.trim().split(/\s+/);
      return v + [...p.filter((k) => o.has(k)), ...p.filter((k) => !o.has(k))].join(" ");
    });
  }).join("");
  return { ...e, sdp: r };
}
function Tt(e) {
  const t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
  for (const r of e.split(/\r?\n/)) {
    const a = /^a=rtpmap:(\d+) H264\/90000\s*$/i.exec(r);
    a && t.add(a[1]);
    const o = /^a=fmtp:(\d+) (.+)/.exec(r);
    o && /(?:^|;)\s*packetization-mode=1\s*(?:;|$)/.test(o[2]) && n.add(o[1]);
  }
  return new Set([...t].filter((r) => n.has(r)));
}
function tt(e) {
  const t = e.sdp?.split(/(?=^m=)/m).find((r) => r.startsWith("m=video "));
  if (!t || t.startsWith("m=video 0 ") || /^a=(inactive|sendonly)\s*$/m.test(t)) return !1;
  const n = Tt(t);
  return t.split(/\r?\n/, 1)[0].split(/\s+/).slice(3).some((r) => n.has(r));
}
async function nt(e, t, n) {
  const r = () => t === "offer" ? e.createOffer() : e.createAnswer(), a = await r();
  if (n?.direction !== "sendrecv" || tt(a) || t === "answer" && !e.remoteDescription?.sdp?.includes("msid:myownmesh video-0")) return a;
  try {
    n.direction = "recvonly";
    const o = await r();
    if (tt(o)) return o;
  } catch {
  }
  return n.direction !== "sendrecv" && (n.direction = "sendrecv"), a;
}
const X = () => ({ received: 0, sent: 0 }), oe = /* @__PURE__ */ new Map(), Ne = /* @__PURE__ */ new Set(), rt = 12e4;
let q = { status: "idle" }, Re = 0, at;
function Fe(e) {
  return {
    config_id: e,
    network_id: e,
    label: e,
    totals: {
      app: X(),
      app_frames: X(),
      control: X(),
      keepalive: X(),
      gossip: X(),
      other: X(),
      presence: X(),
      negotiation: X()
    }
  };
}
function ae(e, t, n, r) {
  const a = /^cec-/.test(e) ? "Support" : e.startsWith("amsclaim-") ? "Claiming" : e;
  let o = oe.get(a);
  if (o || (oe.size >= 128 && oe.delete(oe.keys().next().value), o = Fe(a), oe.set(a, o)), o.totals[t][n] += r, q.status === "running" && Date.now() < q.endsAt) {
    let l = q.meshes.find((d) => d.config_id === a);
    l || (l = Fe(a), q.meshes.push(l)), l.totals[t][n] += r;
  }
}
function be(e, t, n) {
  ae(e, t ? "presence" : "negotiation", n, 1);
}
function ot(e, t, n, r) {
  switch (t.kind) {
    case "channel":
    case "rpc":
    case "rpc_response":
    case "ack":
      ae(e, "app", n, r), ae(e, "app_frames", n, 1);
      break;
    case "ping":
    case "pong":
      ae(e, "keepalive", n, r);
      break;
    case "roster_entries":
    case "roster_summary":
    case "roster_request":
    case "network_state":
      ae(e, "gossip", n, r);
      break;
    case "hello":
    case "approve":
    case "auth_response":
    case "capabilities_update":
      ae(e, "control", n, r);
      break;
    default:
      ae(e, "other", n, r);
  }
}
function Gt() {
  const e = structuredClone(q);
  for (const t of Ne) t(e);
  return e;
}
function Yt(e) {
  return e === "start" && q.status !== "running" && (Re = Date.now(), q = { status: "running", partial: !1, endsAt: Re + rt, meshes: [] }, at = setInterval(() => Yt(), 3e3)), q.status === "running" && (e === "stop" || Date.now() >= q.endsAt) && (clearInterval(at), q = { status: "complete", partial: !1, elapsedMs: Math.min(rt, Date.now() - Re), meshes: q.meshes }), Gt();
}
function yc(e) {
  return Ne.add(e), () => {
    Ne.delete(e);
  };
}
function vc(e, t) {
  const n = new Map(e.map((l) => [l.network_id, l])), r = /* @__PURE__ */ new Set([...n.keys(), ...oe.keys()]), a = Array.from(r, (l) => {
    const d = oe.get(l) ?? Fe(l), v = {};
    for (const p of ["app", "control", "keepalive", "gossip", "other"])
      v[`${p}_rx`] = { bytes: d.totals[p].received }, v[`${p}_tx`] = { bytes: d.totals[p].sent };
    const u = n.get(l);
    return { config_id: l, network_id: l, label: u?.label ?? d.label, traffic: v };
  }), o = Date.now();
  return { time: o, sampledAt: o, intervalMs: t, networks: a, sample: null };
}
const it = new TextEncoder(), Qt = new TextDecoder("utf-8", { fatal: !0 }), st = "myownmesh";
function ct(e) {
  const t = e?.sdp?.match(/^a=fingerprint:(.+)$/m)?.[1].trim().toLowerCase();
  if (!t) throw new Error("The peer channel has no DTLS fingerprint.");
  return t;
}
function I(e) {
  return typeof e == "string" ? e.trim().slice(0, 96) : "";
}
function lt(e) {
  if (!(typeof e?.os != "string" || typeof e.cpu != "string" || !Number.isSafeInteger(e.ram_bytes) || e.ram_bytes < 0 || !Number.isSafeInteger(e.device_count) || e.device_count < 0))
    return {
      os: I(e.os),
      cpu: I(e.cpu),
      ram_bytes: e.ram_bytes,
      device_count: e.device_count,
      product: I(e.product)
    };
}
function Xt({ core: e, mesh: t, identity: n, boot: r, peerId: a, iceServers: o, direct: l, onDevice: d, onLatency: v, onChannel: u, onMeshFrame: p, onClose: k, initiate: S = !1, governance: w = !1, denial: m }) {
  const b = fe(crypto.getRandomValues(new Uint8Array(32)));
  let E = new e.BrowserHandshake(n.id, a, b), y;
  try {
    y = new RTCPeerConnection({ iceServers: o });
  } catch (c) {
    throw E.free(), c;
  }
  const M = /* @__PURE__ */ new Map();
  function O(c, h) {
    const P = c === "video" ? "video/h264" : "audio/opus", L = globalThis.RTCRtpReceiver?.getCapabilities?.(c)?.codecs?.filter((J) => J.mimeType.toLowerCase() === P && (c !== "video" || /packetization-mode=1/.test(J.sdpFmtpLine ?? "")));
    if (!(!L?.length || !y.addTransceiver))
      try {
        const J = h ?? y.addTransceiver(c, { direction: "sendrecv" });
        h && (J.direction = "sendrecv"), M.set(c, J), J.setCodecPreferences?.(L);
      } catch {
      }
  }
  function j(c, h) {
    const P = h === void 0 || h === 0 ? M.get(c) : y.getTransceivers().filter((se) => se.receiver.track.kind === c)[h];
    if (!R || f || U === "browser" && h === void 0 || !P?.currentDirection?.includes("recv")) return;
    const L = P.receiver, J = c === "video" ? "video/h264" : "audio/opus";
    if (L.track.readyState === "live" && L.getParameters?.()?.codecs?.some((se) => se.mimeType.toLowerCase() === J)) return L;
  }
  const G = fe(crypto.getRandomValues(new Uint8Array(4))).slice(0, 6), N = [];
  let D, F, K = 0, A, f = !1, g = !1, C, z = !1, R = !1, ee = "", we = "", te = "", Y = "", ce = !1, U, B, ne, le, ie, Ve = [], Ie = [], re, ze, Ee = 0, je = Promise.resolve(), Ke = Promise.resolve();
  const qe = setTimeout(V, 45e3);
  function V(c = !1) {
    if (!f) {
      if (f = !0, E?.free(), E = void 0, C?.free(), C = void 0, clearTimeout(qe), clearTimeout(F), clearInterval(ze), Ae(new Error("The device disconnected.")), c === !0 && A?.readyState === "open") {
        const h = setTimeout(() => y.close(), 1e3);
        A.addEventListener("close", () => {
          clearTimeout(h), y.close();
        }, { once: !0 }), A.close();
      } else y.close();
      k();
    }
  }
  function Q(c) {
    if (A?.readyState !== "open") throw new Error("The peer channel is closed.");
    const h = it.encode(JSON.stringify(c));
    C ? Te(C.seal(h)) : A.send(h), t && ot(t, c, "sent", h.byteLength);
  }
  function Te(c) {
    for (; c && (A.send(c), !(c.byteLength < 65535)); )
      c = C.flight();
  }
  function Je() {
    g = !0;
    const c = m?.(a);
    if (c) {
      Q(c), V(!0);
      return;
    }
    Q({ kind: "approve" }), Ge();
  }
  let $e;
  function Pe() {
    d({ id: a, dataProtection: C ? "hybrid_tls" : "classical", name: ee, hostname: we, appVersion: te, os: Y, app: ce, runtime: U, presence: $e, summary: B, owner: ne, fleetName: le, fleetOwner: ie, capabilities: Ve, features: Ie });
  }
  function Ae(c) {
    if (!re) return;
    const { start: h, timer: P, resolve: L, reject: J } = re;
    if (clearTimeout(P), re = void 0, c) {
      J(c);
      return;
    }
    const se = Math.max(1, Math.round(performance.now() - h));
    v?.(a, se), L(se);
  }
  function Ce() {
    if (!R || f) return Promise.reject(new Error("The device is offline."));
    if (re) return re.result;
    const c = Date.now(), h = {
      t: c,
      start: performance.now(),
      timer: setTimeout(() => Ae(new Error("No reply from the device.")), 5e3)
    };
    h.result = new Promise((P, L) => Object.assign(h, { resolve: P, reject: L })), re = h;
    try {
      Q({ kind: "ping", t: c });
    } catch {
      V();
    }
    return h.result;
  }
  let He = n.capabilities;
  function Le(c = He) {
    if (He = c, !R || f) return;
    const h = n.screenFor?.(a), P = h ? [...c ?? [], h] : c;
    try {
      const L = _t({ ...n, capabilities: P }, r);
      j("audio", 0) && L.payload.features.push("room-opus-v1"), Q(L);
    } catch {
      V();
    }
  }
  function Ge() {
    R || !g || !z || (R = !0, clearTimeout(qe), Ee = performance.now(), ze = setInterval(() => {
      e.mesh_peer_timed_out(performance.now() - Ee) ? V() : Ce().catch(() => {
      });
    }, e.mesh_heartbeat_ms()), Pe(), Le(), Ce().catch(() => {
    }));
  }
  function Ye(c) {
    Array.isArray(c?.tags) && c.tags.includes(dt) && (ce = !0, U = c.extra?.runtime === "browser" ? "browser" : void 0, te = I(c.app_version), B = lt(c.extra?.summary) ?? B, Y = I(c.extra?.summary?.os) || Y);
  }
  async function Pt(c) {
    if (f || typeof c != "string" && !(c instanceof ArrayBuffer)) return;
    if ((c.byteLength ?? c.length) > 65535) throw new Error("Oversize mesh packet.");
    if (C) {
      if (typeof c == "string") throw new Error("Unprotected mesh frame.");
      if (c = C.open(new Uint8Array(c)), Te(C.flight()), !g && C.ready() && Je(), !c || f) return;
    }
    const h = JSON.parse(typeof c == "string" ? c : Qt.decode(c));
    switch (t && h && ot(t, h, "received", typeof c == "string" ? it.encode(c).byteLength : c.byteLength), R && (Ee = performance.now()), h.kind) {
      case "hello": {
        if (!E) throw new Error("Unexpected hello.");
        const P = new Uint8Array(await crypto.subtle.exportKey("pkcs8", n.privateKey));
        try {
          if (f) return;
          const L = E.answer(JSON.stringify(h), ct(y.localDescription), P);
          ee = I(h.label), Ye(h.capabilities), Q(JSON.parse(L));
        } finally {
          P.fill(0);
        }
        break;
      }
      case "auth_response": {
        if (!E) throw new Error("Unexpected authentication response.");
        if (C = E.verify(
          JSON.stringify(h),
          ct(y.remoteDescription),
          y.localDescription.type === "offer"
        ), E.free(), E = void 0, !C) {
          Je();
          break;
        }
        z = !1, Te(C.flight());
        break;
      }
      case "approve":
        z = !0, Ge();
        break;
      case "deny":
        g && p?.(a, h), V();
        break;
      case "ping":
        R && Number.isSafeInteger(h.t) && Q({ kind: "pong", t: h.t });
        break;
      case "pong":
        R && re?.t === h.t && Ae();
        break;
      case "capabilities_update":
        R && (Ye(h.capabilities), Pe());
        break;
      case "channel": {
        const P = h.payload;
        R && h.channel === We && typeof P?.node == "string" && P.node.split("-")[0] === a ? ($e = P, ee = I(P.label) || ee, we = I(P.hostname), Y = I(P.summary?.os) || Y, ce = !0, te = I(P.version) || te, B = lt(P.summary) ?? B, ne = I(P.owner) || void 0, le = I(P.fleet_name) || void 0, ie = I(P.fleet_owner) || void 0, Ve = (Array.isArray(P.capabilities) ? P.capabilities : []).filter((L) => typeof L?.id == "string" && typeof L.node == "string" && typeof L.label == "string" && typeof L.origin == "string" && L.node.split("-")[0] === a && L.id.split(":")[0].split("-")[0] === a && ["display", "input", "video", "audio"].includes(L.media) && ["source", "sink", "duplex"].includes(L.flow)), Ie = (Array.isArray(P.features) ? P.features : []).filter((L) => typeof L == "string"), Pe()) : R && h.channel === "allmystuff/control/v1" && P?.t === "profile_request" ? Le() : R && typeof h.channel == "string" && u?.(a, h.channel, h.payload);
        break;
      }
      default:
        R && p?.(a, h);
    }
  }
  function Qe(c) {
    if (A || c.label !== st) {
      c.close();
      return;
    }
    A = c, A.binaryType = "arraybuffer", A.addEventListener("open", () => {
      try {
        Q(JSON.parse(E.hello(n.name ?? "", G, JSON.stringify(wt), w)));
      } catch {
        V();
      }
    }), A.addEventListener("message", (h) => {
      je = je.then(() => Pt(h.data)).catch(V);
    }), A.addEventListener("close", V), A.addEventListener("error", V);
  }
  async function Xe(c) {
    await y.setRemoteDescription(Ht(c));
    for (const h of N.splice(0)) await y.addIceCandidate(h).catch(() => {
    });
  }
  async function At(c) {
    if (!f)
      switch (c.kind) {
        case "announce":
          if (D) {
            y.signalingState === "have-local-offer" && !F && K < 2 && (F = setTimeout(() => {
              F = void 0, !(f || y.signalingState !== "have-local-offer") && (K++, l("offer", { offer_id: D, sdp: y.localDescription.sdp }));
            }, 200));
            break;
          }
          if (!S && n.id >= a) break;
          D = crypto.randomUUID(), O("video"), O("audio"), Qe(y.createDataChannel(st)), await y.setLocalDescription(await nt(y, "offer", M.get("video"))), await l("offer", { offer_id: D, sdp: y.localDescription.sdp });
          break;
        case "offer":
          if (D || typeof c.offer_id != "string") break;
          D = c.offer_id, await Xe({ type: "offer", sdp: c.sdp });
          for (const h of y.getTransceivers?.() ?? []) {
            const P = h.receiver.track.kind;
            M.has(P) || O(P, h);
          }
          await y.setLocalDescription(await nt(y, "answer", M.get("video"))), await l("answer", { offer_id: D, sdp: y.localDescription.sdp });
          break;
        case "answer":
          D === c.offer_id && y.signalingState === "have-local-offer" && await Xe({ type: "answer", sdp: c.sdp });
          break;
        case "candidate": {
          if (typeof c.candidate != "string") break;
          const h = {
            candidate: c.candidate,
            sdpMid: c.sdp_mid,
            sdpMLineIndex: c.sdp_mline_index,
            usernameFragment: c.username_fragment
          };
          y.remoteDescription ? await y.addIceCandidate(h).catch(() => {
          }) : N.length < 32 && N.push(h);
          break;
        }
      }
  }
  return y.addEventListener("datachannel", (c) => Qe(c.channel)), y.addEventListener("icecandidate", ({ candidate: c }) => {
    !f && c && l("candidate", {
      candidate: c.candidate,
      sdp_mid: c.sdpMid,
      sdp_mline_index: c.sdpMLineIndex,
      username_fragment: c.usernameFragment
    });
  }), y.addEventListener("connectionstatechange", () => {
    y.connectionState === "failed" && V();
  }), {
    // A reload can send a new offer while our answer to the old tab is
    // still waiting for ICE. Reuse retries of the same offer, and never
    // replace an outgoing offer or an established transport via signaling.
    supersededBy(c) {
      return c.kind === "offer" && typeof c.offer_id == "string" && !!c.offer_id && c.offer_id !== D && typeof c.sdp == "string" && y.remoteDescription?.type === "offer" && !A && (y.connectionState === "new" || y.connectionState === "connecting");
    },
    handle(c) {
      Ke = Ke.then(() => At(c)).catch(V);
    },
    close: V,
    ping: Ce,
    publishPresence: Le,
    receiver: j,
    callSender(c) {
      const h = M.get(c);
      if (!R || f || !h?.currentDirection?.includes("send")) return;
      const P = c === "video" ? "video/h264" : "audio/opus", L = h.sender.getParameters?.()?.codecs?.[0];
      if (L?.mimeType.toLowerCase() === P && (c !== "video" || /packetization-mode=1/.test(L.sdpFmtpLine ?? ""))) return h.sender;
    },
    canSendMedia() {
      return R && !f && A.readyState === "open" && A.bufferedAmount <= 65536;
    },
    sendChannel(c, h) {
      return this.sendMeshFrame({ kind: "channel", channel: c, payload: h });
    },
    sendMeshFrame(c) {
      if (!R || f) return !1;
      try {
        return Q(c), !0;
      } catch {
        return V(), !1;
      }
    }
  };
}
function Zt({ identity: e, nearby: t, signal: n, onMessage: r, onClose: a }) {
  const o = t ? "allmystuff.local" : "127.0.0.1", l = new WebSocket("ws://" + o + ":47837/ams/local/v1");
  return new Promise((d, v) => {
    let u = !1, p = !1, k = !1;
    function S(E) {
      k || (k = !0, clearTimeout(b), l.close(), p ? a(E) : v(new Error(E)));
    }
    function w(E) {
      l.readyState !== WebSocket.OPEN || k || (l.send(JSON.stringify(E)), be(ye, E.kind === "announce", "sent"));
    }
    const m = "Couldn't reach AMS on " + o + ". Check the discovery command and the site's local network permission.", b = setTimeout(() => S(m), 2e4);
    n.addEventListener("abort", () => S("Local discovery stopped."), { once: !0 }), l.addEventListener("close", () => S(p ? "Local discovery disconnected." : m)), l.addEventListener("error", () => S(m)), l.addEventListener("message", async (E) => {
      if (!(k || typeof E.data != "string" || E.data.length > 65536))
        try {
          const y = JSON.parse(E.data);
          if (u)
            if (p) {
              if (y.from === e.id || !["announce", "offer", "answer", "candidate"].includes(y.kind) || y.kind !== "announce" && y.peer_id !== y.from) return;
              try {
                et(y.from, 32);
              } catch {
                return;
              }
              be(ye, y.kind === "announce", "received"), r(y);
            } else {
              if (y.ready !== ye) throw new Error();
              clearTimeout(b), p = !0, d({
                announce: () => w({ kind: "announce" }),
                direct: (M, O, j) => w({ ...j, to: M, kind: O })
              });
            }
          else {
            et(y.challenge, 32), u = !0;
            const M = new TextEncoder().encode("allmystuff/local-discovery/v1|" + y.challenge + "|" + e.id), O = new Uint8Array(await crypto.subtle.sign("Ed25519", e.privateKey, M));
            k || l.send(JSON.stringify({ device: e.id, signature: fe(O) }));
          }
        } catch {
          p || S("AMS could not verify the local discovery connection.");
        }
    });
  });
}
const ue = /* @__PURE__ */ new Set();
let en = 0;
function tn(e, t = Date.now, n = setTimeout, r = clearTimeout) {
  const a = [];
  let o, l = 0;
  function d() {
    for (o = void 0; a.length; ) {
      const v = t();
      if (v - a[0].at > 1e4) {
        a.shift();
        continue;
      }
      const u = l - 682 - v;
      if (u > 0) {
        o = n(d, u);
        return;
      }
      const { owner: p, data: k } = a.shift();
      l = Math.max(v, l) + 22, e(p, k);
    }
  }
  return {
    push(v, u) {
      return a.length >= 384 ? !1 : (a.push({ owner: v, data: u, at: t() }), o === void 0 && d(), !0);
    },
    remove(v) {
      for (let u = a.length - 1; u >= 0; u--)
        a[u].owner === v && a.splice(u, 1);
      a.length || (r(o), o = void 0);
    }
  };
}
function ut(e, t, n) {
  const r = new WebSocket(e), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), l = tn((v, u) => {
    if (!(!a.has(v) || r.readyState !== WebSocket.OPEN))
      try {
        r.send(u.text), v.sent(u.announce);
      } catch {
        r.close();
      }
  }), d = { url: e, device: t, ws: r, members: a, routes: o, queue: l, scoped: n ? void 0 : !1 };
  return n && ue.add(d), r.addEventListener("open", () => {
    a.values().next().value?.subscribe();
  }), r.addEventListener("close", () => {
    ue.delete(d);
    for (const v of [...a]) v.close();
  }, { once: !0 }), r.addEventListener("message", (v) => {
    if (typeof v.data != "string" || v.data.length > 65536) return;
    let u;
    try {
      u = JSON.parse(v.data);
    } catch {
      return;
    }
    if (!Array.isArray(u)) return;
    const [p, k] = u;
    if (p === "NOTICE") {
      for (const w of [...a]) w.message(u);
      return;
    }
    const S = o.get(k);
    if (!(!S || !["EVENT", "EOSE", "CLOSED"].includes(p))) {
      if (p === "EOSE" && S.name === "presence" && d.scoped === void 0) {
        d.scoped = u[2] === "mom-room-v1", d.scoped || ue.delete(d);
        for (const w of [...a])
          w !== S.member && (d.scoped ? w.subscribe() : w.isolate());
      }
      u[1] = S.name, S.member.message(u);
    }
  }), d;
}
function nn({ url: e, device: t, mesh: n, shared: r, subscriptions: a, opened: o, message: l, lost: d, sent: v }) {
  let u, p = !1, k = !1;
  const S = r ? "mom/" + ++en + "/" : "", w = {
    mesh: n,
    message: l,
    sent: v,
    subscribe() {
      if (!k) {
        try {
          for (const m of a()) {
            const b = JSON.parse(m), E = b[1];
            p && E !== "presence" || (b[1] = S + E, u.routes.set(b[1], { member: w, name: E }), u.ws.send(JSON.stringify(b)));
          }
        } catch {
          w.close();
          return;
        }
        p || (p = !0, o(w));
      }
    },
    isolate() {
      u.members.delete(w);
      try {
        u = ut(e, t, !1), u.members.add(w);
      } catch {
        w.close();
      }
    },
    send(m) {
      k || !p || u.ws.readyState !== WebSocket.OPEN || u.queue.push(w, m) || w.close();
    },
    close() {
      if (!k) {
        k = !0, u.members.delete(w), u.queue.remove(w);
        for (const [m, b] of u.routes)
          if (b.member === w && (u.routes.delete(m), u.scoped && u.members.size && u.ws.readyState === WebSocket.OPEN))
            try {
              u.ws.send(JSON.stringify(["CLOSE", m]));
            } catch {
              u.ws.close();
            }
        (!u.members.size || p && u.scoped === void 0) && (ue.delete(u), u.ws.close()), d(w);
      }
    }
  };
  return r && (u = [...ue].find((m) => m.url === e && m.device === t && m.members.size < 8 && m.ws.readyState <= WebSocket.OPEN && ![...m.members].some((b) => b.mesh === n))), u ??= ut(e, t, r), u.members.add(w), u.scoped && u.ws.readyState === WebSocket.OPEN && queueMicrotask(w.subscribe), w;
}
const Me = () => Math.floor(Date.now() / 1e3);
async function rn({
  mesh: e,
  relay: t,
  relays: n,
  deviceId: r,
  signal: a,
  onMessage: o,
  onClose: l,
  discoveryOnly: d = !1,
  onAdmitted: v,
  onRetry: u,
  hasPeers: p = () => !1
}) {
  const { BrowserVenue: k, BrowserRelayRetry: S } = await ke();
  a.throwIfAborted();
  const w = [...new Set(n?.length ? n : [t])], m = new k(e, r), b = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Set();
  let y = !1, M = !1;
  function O() {
    if (!M) {
      M = !0;
      for (const N of E) N();
      E.clear(), b.clear(), m.free();
    }
  }
  function j(N, D, F = {}) {
    if (M || !b.size) return;
    const K = m.publish(D, JSON.stringify({ ...F, kind: N, peer_id: r }), Me());
    if (K)
      for (const A of b) A.send({ text: K, announce: N === "announce" });
  }
  const G = {
    announce: () => j("announce"),
    direct: (N, D, F) => j(D, N, F)
  };
  return new Promise((N, D) => {
    let F = w.length;
    a.addEventListener("abort", () => {
      O(), D(a.reason);
    }, { once: !0 });
    for (const K of w) {
      let te = function() {
        if (M) return;
        if (clearTimeout(f), b.delete(A), A = void 0, z || (z = !0, F--), !F && !b.size && !p()) {
          const B = C || (y ? "The venue disconnected." : "Couldn't open the venue. Check its address and TLS certificate.");
          if (!u) {
            O(), y ? l(B) : D(new Error(B));
            return;
          }
          if (u(B), M) return;
        }
        const U = g === void 0 ? 0 : performance.now() - g;
        f = setTimeout(Y, ee.retry_ms(U));
      }, Y = function() {
        if (!M) {
          g = void 0, R = !1, C = void 0;
          try {
            A = nn({
              url: K,
              device: r,
              mesh: e,
              shared: !!u && !d,
              subscriptions: () => m.subscriptions(Me(), d),
              opened(U) {
                M || A !== U || (z || (z = !0, F--), b.add(U), y || (y = !0, N(G)));
              },
              sent: (U) => be(e, U, "sent"),
              lost: te,
              message: ce
            });
          } catch {
            te();
            return;
          }
          f = setTimeout(() => A?.close(), 1e4);
        }
      }, ce = function(U) {
        if (M || !A) return;
        const [B, ne] = U;
        if (B === "EOSE" && ne === "presence" && (g === void 0 || R))
          clearTimeout(f), R = !1, g ??= performance.now(), v?.();
        else if (B === "CLOSED")
          C = "The venue refused the mesh subscription.", A.close();
        else if (B === "NOTICE" && ne === "too many connections from your address")
          C = "The venue reached its connection limit for this network.";
        else if (B === "NOTICE" && typeof ne == "string" && ne.startsWith("rate limit exceeded"))
          C = "The venue limited signaling traffic.";
        else if (B === "EVENT") {
          const le = m.receive(JSON.stringify(U), Me());
          if (!le) return;
          const ie = JSON.parse(le);
          if (d && ie.kind !== "announce") return;
          be(e, ie.kind === "announce", "received"), o(ie);
        }
      }, A, f, g, C, z = !1, R = !1;
      const ee = new S(e, r, K), we = () => {
        clearTimeout(f), A?.close(), ee.free();
      };
      if (E.add(we), u) {
        const U = () => {
          M || R || document.hidden || !A || g === void 0 || (R = !0, clearTimeout(f), f = setTimeout(() => A?.close(), 1e4), A.subscribe());
        };
        document.addEventListener("visibilitychange", U, { signal: a }), window.addEventListener("online", U, { signal: a });
      }
      Y();
    }
  });
}
const ft = gt, an = [
  { urls: bt },
  { urls: kt, username: St, credential: Et }
], on = 12, sn = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function _c(e, t) {
  const n = e.trim().toLowerCase();
  if (n === ye) throw new Error("Use Find local devices to join the Local mesh.");
  if (!/^[a-z0-9_-]{3,64}$/.test(n))
    throw new Error("Use 3 to 64 letters, numbers, hyphens, or underscores for the mesh name.");
  let r;
  try {
    r = new URL(t.trim() || ft);
  } catch {
    throw new Error("Enter a valid venue WebSocket URL.");
  }
  const a = ["localhost", "127.0.0.1", "[::1]"].includes(r.hostname);
  if (r.protocol !== "wss:" && !(a && r.protocol === "ws:") || r.username || r.password || r.search || r.hash)
    throw new Error("Use a wss:// venue URL. Local test venues can use ws://.");
  const o = r.href === ft + "/" ? an : [];
  return { mesh: n, relay: r.href, iceServers: o };
}
function gc(e, t, { onStatus: n, onDevices: r, onLatency: a, onChannel: o, onMeshFrame: l, onRetry: d }, { targetPeer: v, mode: u, allowPeer: p, denial: k, local: S, directPeers: w } = {}) {
  const m = new AbortController(), b = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), y = { ...t };
  yt(y.displayId, () => {
    for (const f of b.values()) f.publishPresence();
  }, m.signal);
  let M, O, j = !1, G, N;
  function D(f = "Disconnected") {
    if (!m.signal.aborted) {
      m.abort(), clearInterval(G), clearTimeout(N);
      for (const g of b.values()) g.close(!0);
      n("idle", f), r([]);
    }
  }
  function F(f) {
    const g = f.from;
    if (u === "announce" || u === "answer" && f.kind === "announce" || v && g !== v || p && !p(g)) return;
    let C = b.get(g);
    if (C?.supersededBy(f) && (C.close(), C = void 0), !C) {
      if (b.size >= on || !["announce", "offer", "candidate"].includes(f.kind)) return;
      try {
        C = Xt({
          core: M,
          mesh: e.mesh,
          identity: y,
          boot: sn,
          peerId: g,
          iceServers: e.iceServers,
          initiate: !!(v || w?.includes(g)),
          governance: !!l,
          denial: k,
          direct: (z, R) => O.direct(g, z, R),
          onLatency: a,
          onDevice: (z) => {
            m.signal.aborted || (E.set(g, z), r(Array.from(E.values())));
          },
          onChannel: o,
          onMeshFrame: l,
          onClose: () => {
            b.delete(g), E.delete(g) && (r(Array.from(E.values())), l && !m.signal.aborted && (!p || p(g)) && !N && (N = setTimeout(() => {
              N = void 0, O?.announce();
            }, 2e3)));
          }
        });
      } catch {
        return;
      }
      b.set(g, C);
    }
    C.handle(f);
  }
  function K() {
    for (const f of w) b.has(f) || F({ kind: "announce", from: f });
  }
  function A() {
    !j && (j = !0, n("joined", "Joined " + e.mesh), m.signal.aborted) || (w ? (K(), w.length && (G ??= setInterval(K, 3e4))) : v || (O.announce(), G ??= setInterval(() => void O.announce(), 3e4)));
  }
  return n("connecting", "Opening the venue…"), ke().then((f) => {
    if (M = f, !m.signal.aborted)
      return S ? Zt({
        identity: t,
        nearby: S === "nearby",
        signal: m.signal,
        onMessage: F,
        onClose: D
      }) : rn({
        ...e,
        deviceId: t.id,
        signal: m.signal,
        onMessage: F,
        onClose: D,
        discoveryOnly: u === "announce",
        hasPeers: () => E.size > 0,
        onAdmitted: A,
        onRetry: d && ((g) => {
          j = !1, clearInterval(G), G = void 0, d(g);
        })
      });
  }).then((f) => {
    !f || m.signal.aborted || (O = f, S && A());
  }).catch((f) => D(f.message)), {
    close: D,
    rename(f) {
      if (!(m.signal.aborted || f === y.name)) {
        y.name = f;
        for (const g of b.values()) g.publishPresence();
      }
    },
    setProfile(f) {
      if (!(m.signal.aborted || Object.keys(f).every((g) => y[g] === f[g]))) {
        Object.assign(y, f);
        for (const g of b.values()) g.publishPresence();
      }
    },
    prunePeers(f) {
      for (const [g, C] of b)
        f(g) || C.close(!0);
    },
    sendMeshFrame(f, g) {
      return b.get(f)?.sendMeshFrame(g) ?? !1;
    },
    publishPresence(f, g) {
      b.get(f)?.publishPresence(g);
    },
    hasPeer(f) {
      return !m.signal.aborted && E.has(f);
    },
    isBrowser(f) {
      return E.get(f)?.runtime === "browser";
    },
    callSender(f, g) {
      return b.get(f)?.callSender(g);
    },
    receiver(f, g, C) {
      return b.get(f.split("-")[0])?.receiver(g, C);
    },
    canSendMedia(f) {
      return b.get(f)?.canSendMedia() ?? !1;
    },
    sendChannel(f, g, C) {
      return b.get(f.split("-")[0])?.sendChannel(g, C) ?? !1;
    },
    reconnectPeer(f) {
      const g = b.get(f);
      return !g || !O || m.signal.aborted ? !1 : (g.close(!0), w ? w.includes(f) && F({ kind: "announce", from: f }) : O.announce(), !0);
    },
    probe(f) {
      return b.get(f)?.ping() ?? Promise.reject(new Error("The device is offline."));
    }
  };
}
const pe = "mesh-history", cn = 128;
function Z({ mesh: e, relay: t }) {
  return JSON.stringify([t, e]);
}
async function Ue() {
  const e = await $("readonly", (n) => n.get(pe));
  if (e) return { ...e, enabled: Be(e) };
  const t = await $("readonly", (n) => n.get("last-mesh"));
  return { active: null, enabled: [], last: t, meshes: t ? [t] : [] };
}
function Be(e) {
  return e.enabled ?? (e.active ? [e.active] : []);
}
async function bc({ mesh: e, relay: t, iceServers: n, relays: r }, a) {
  const o = { mesh: e, relay: t, iceServers: n, relays: r }, l = await Ue();
  let d;
  return await $("readwrite", (v) => {
    const u = v.get(pe);
    return u.onsuccess = () => {
      const p = u.result ?? l, k = Z(o), S = Be(p).filter((w) => Z(w) !== k);
      a && S.unshift(o), d = {
        enabled: S,
        active: S[0] ?? null,
        last: o,
        meshes: [o, ...p.meshes.filter((w) => Z(w) !== k)]
      }, v.put(d, pe);
    }, u;
  }), d;
}
async function kc(e) {
  const t = await Ue(), n = Z(e);
  return await $("readwrite", (r) => {
    const a = r.get(pe);
    return a.onsuccess = () => {
      const o = a.result ?? t, l = o.meshes.filter((p) => Z(p) !== n), d = Be(o).filter((p) => Z(p) !== n), v = d[0] ?? null, u = o.last && Z(o.last) !== n ? o.last : l[0];
      r.put({ enabled: d, active: v, last: u, meshes: l }, pe), r.delete(Se(e));
    }, a;
  }), Ue();
}
function Se(e) {
  return ["mesh-roster", Z(e)];
}
async function Sc(e) {
  return await $("readonly", (t) => t.get(Se(e))) ?? [];
}
function ln(e, t) {
  const n = [];
  for (const r of t)
    JSON.stringify(e.get(r.id)) !== JSON.stringify(r) && (e.delete(r.id), e.set(r.id, r), n.push(r));
  for (const r of e.keys()) {
    if (e.size <= cn) break;
    e.delete(r);
  }
  return n;
}
function Ec(e, t) {
  const n = Se(e);
  return $("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => {
      const o = new Map((a.result ?? []).map((l) => [l.id, l]));
      ln(o, t), r.put(Array.from(o.values()), n);
    }, a;
  });
}
function Tc(e, t) {
  const n = Se(e);
  return $("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => r.put((a.result ?? []).filter((o) => o.id !== t), n), a;
  });
}
export {
  go as $,
  Jt as A,
  Gi as B,
  Qi as C,
  bn as D,
  _n as E,
  Qo as F,
  Ho as G,
  Go as H,
  Yo as I,
  Jo as J,
  qo as K,
  ye as L,
  gt as M,
  yi as N,
  bi as O,
  ds as P,
  zt as Q,
  Si as R,
  Ai as S,
  Pi as T,
  Po as U,
  vo as V,
  _o as W,
  bo as X,
  So as Y,
  Eo as Z,
  To as _,
  rn as a,
  ts as a$,
  Ms as a0,
  Os as a1,
  cs as a2,
  Ds as a3,
  pc as a4,
  mc as a5,
  ko as a6,
  wi as a7,
  hi as a8,
  vi as a9,
  En as aA,
  Wa as aB,
  za as aC,
  Gr as aD,
  ea as aE,
  na as aF,
  ja as aG,
  Ja as aH,
  Ka as aI,
  ia as aJ,
  Xi as aK,
  Uo as aL,
  Ya as aM,
  ro as aN,
  oo as aO,
  va as aP,
  ha as aQ,
  ya as aR,
  sa as aS,
  ca as aT,
  da as aU,
  fa as aV,
  co as aW,
  ma as aX,
  wa as aY,
  yn as aZ,
  es as a_,
  Zi as aa,
  Vo as ab,
  Na as ac,
  Fa as ad,
  Ua as ae,
  dc as af,
  lc as ag,
  dt as ah,
  Yr as ai,
  ua as aj,
  un as ak,
  fn as al,
  kn as am,
  Sn as an,
  dn as ao,
  pn as ap,
  xt as aq,
  Ys as ar,
  Ia as as,
  Jn as at,
  vn as au,
  pa as av,
  Do as aw,
  Zr as ax,
  oa as ay,
  Mi as az,
  _c as b,
  Io as b$,
  os as b0,
  ns as b1,
  rs as b2,
  as as b3,
  wn as b4,
  mn as b5,
  hn as b6,
  ai as b7,
  Gn as b8,
  Hn as b9,
  Fs as bA,
  nc as bB,
  hc as bC,
  ac as bD,
  oc as bE,
  ic as bF,
  sc as bG,
  Aa as bH,
  cc as bI,
  rc as bJ,
  uc as bK,
  fc as bL,
  gi as bM,
  _i as bN,
  Ni as bO,
  fi as bP,
  si as bQ,
  di as bR,
  ei as bS,
  ii as bT,
  oi as bU,
  pi as bV,
  mi as bW,
  ci as bX,
  li as bY,
  ui as bZ,
  Bo as b_,
  Ra as ba,
  Ma as bb,
  Da as bc,
  Oa as bd,
  Ko as be,
  is as bf,
  ss as bg,
  _a as bh,
  La as bi,
  xa as bj,
  Ca as bk,
  ki as bl,
  Ei as bm,
  xo as bn,
  Ro as bo,
  Mo as bp,
  Ao as bq,
  Lo as br,
  yo as bs,
  mo as bt,
  po as bu,
  wo as bv,
  uo as bw,
  Co as bx,
  Ns as by,
  Us as bz,
  et as c,
  Pn as c$,
  Ta as c0,
  zo as c1,
  jo as c2,
  ls as c3,
  us as c4,
  Cn as c5,
  ps as c6,
  ms as c7,
  ws as c8,
  hs as c9,
  Js as cA,
  qs as cB,
  Is as cC,
  js as cD,
  zs as cE,
  Zs as cF,
  ec as cG,
  Bs as cH,
  Ws as cI,
  Vs as cJ,
  Oo as cK,
  $o as cL,
  $n as cM,
  Rt as cN,
  Nn as cO,
  Rn as cP,
  Un as cQ,
  Wn as cR,
  fo as cS,
  Fn as cT,
  Lt as cU,
  xn as cV,
  Tn as cW,
  gn as cX,
  On as cY,
  An as cZ,
  xe as c_,
  vs as ca,
  _s as cb,
  gs as cc,
  bs as cd,
  ks as ce,
  Ss as cf,
  Es as cg,
  Ts as ch,
  Ps as ci,
  As as cj,
  xs as ck,
  Rs as cl,
  ys as cm,
  Sa as cn,
  Ea as co,
  Pa as cp,
  ka as cq,
  ga as cr,
  ba as cs,
  fs as ct,
  x as cu,
  Yi as cv,
  Kr as cw,
  zr as cx,
  It as cy,
  Ks as cz,
  pt as d,
  sr as d$,
  Li as d0,
  $a as d1,
  xi as d2,
  Ci as d3,
  Wo as d4,
  Hr as d5,
  Ir as d6,
  jr as d7,
  Cs as d8,
  Ls as d9,
  Yn as dA,
  la as dB,
  Er as dC,
  Tr as dD,
  Ar as dE,
  Pr as dF,
  Jr as dG,
  Qn as dH,
  Wr as dI,
  pr as dJ,
  gr as dK,
  br as dL,
  or as dM,
  vr as dN,
  rr as dO,
  Cr as dP,
  Xn as dQ,
  Zn as dR,
  Lr as dS,
  xr as dT,
  mr as dU,
  wr as dV,
  fr as dW,
  dr as dX,
  qr as dY,
  Ur as dZ,
  er as d_,
  ta as da,
  Ri as db,
  ra as dc,
  qa as dd,
  aa as de,
  Ha as df,
  Dn as dg,
  Qr as dh,
  Di as di,
  ri as dj,
  ji as dk,
  Wi as dl,
  Bi as dm,
  Oi as dn,
  Ji as dp,
  Hi as dq,
  Ga as dr,
  $i as ds,
  Fi as dt,
  Ui as du,
  zi as dv,
  Ii as dw,
  qi as dx,
  Ki as dy,
  Vi as dz,
  Z as e,
  lr as e0,
  ur as e1,
  cr as e2,
  hr as e3,
  ir as e4,
  yr as e5,
  Rr as e6,
  _r as e7,
  ho as e8,
  ar as e9,
  no as eA,
  eo as eB,
  Za as eC,
  No as eD,
  Xa as eE,
  tc as eF,
  ke as eG,
  Ue as eH,
  Dt as eI,
  vc as eJ,
  Bn as eK,
  Nt as eL,
  Kn as eM,
  Vn as eN,
  kc as eO,
  zn as eP,
  Yt as eQ,
  yc as eR,
  qn as eS,
  bc as eT,
  Xr as eU,
  lo as eV,
  jn as eW,
  Ze as eX,
  In as eY,
  Va as ea,
  ti as eb,
  ni as ec,
  Fr as ed,
  Mr as ee,
  Dr as ef,
  $r as eg,
  Mn as eh,
  Zo as ei,
  kr as ej,
  Xo as ek,
  Sr as el,
  Nr as em,
  Or as en,
  Br as eo,
  Vr as ep,
  tr as eq,
  nr as er,
  Gs as es,
  Hs as et,
  $s as eu,
  Ln as ev,
  Qs as ew,
  Xs as ex,
  to as ey,
  ao as ez,
  Tc as f,
  Sc as g,
  Et as h,
  St as i,
  gc as j,
  kt as k,
  Ft as l,
  ln as m,
  bt as n,
  Fo as o,
  wc as p,
  i as q,
  Ec as r,
  Ut as s,
  Ba as t,
  $ as u,
  jt as v,
  Qa as w,
  io as x,
  so as y,
  Ti as z
};

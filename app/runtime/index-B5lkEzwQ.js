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
function bn(e, t) {
  let n = 0;
  for (const r of e)
    (r.kind === "this" ? t : r.online) && n++;
  return { online: n, total: e.length };
}
const ye = "allmystuff-local-claim-v1";
function gn(e) {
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
function Cn(e) {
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
function At(e, t) {
  const n = (o) => {
    const l = o.indexOf("-"), d = (l >= 0 ? o.slice(0, l) : o).split(".").slice(0, 3).map((v) => Number.parseInt(v, 10) || 0);
    for (; d.length < 3; ) d.push(0);
    return { core: d, pre: l >= 0 ? o.slice(l + 1) : "" };
  }, r = n(e), a = n(t);
  for (let o = 0; o < 3; o += 1)
    if (r.core[o] !== a.core[o]) return r.core[o] < a.core[o] ? -1 : 1;
  return r.pre === a.pre ? 0 : r.pre === "" ? 1 : a.pre === "" || r.pre < a.pre ? -1 : 1;
}
function An(e, t) {
  return !e || !t ? !1 : At(e, t) < 0;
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
function In(e) {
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
const Vn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AMS_PRESENCE_CHANNEL: We,
  browserCapabilities: wt,
  browserPresence: _t,
  loadBrowserCore: ke,
  setBrowserAppearance: Ut,
  watchBrowserAppearance: yt
}, Symbol.toStringTag, { value: "Module" })), Wt = "allmystuff-browser", De = "identity", be = "current", Oe = "abcdefghijklmnopqrstuvwxyz234567";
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
async function H(e, t) {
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
  return H("readonly", (e) => e.get(be));
}
async function zn(e) {
  const t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey)), n = fe(t), r = await ke();
  return { name: e.name, id: n, displayId: r.mesh_display_id(n) };
}
function jn(e, { keepSuggested: t = !1 } = {}) {
  const n = e.trim();
  if (!n || n.length > 64) throw new Error("Enter a device name of up to 64 characters.");
  return H("readwrite", (r) => {
    const a = r.get(be);
    return a.addEventListener("success", () => {
      const o = a.result;
      !o || t && !o.suggested || r.put({ ...o, name: n, suggested: !1 }, be);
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
    return await H("readwrite", (l) => l.add(o, be)), o;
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
function It(e) {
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
function J(e, t = (n) => {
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
const Vt = "0.6.9";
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
  const v = J(await n(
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
    const m = a, g = await r("local_directory_watch", { path: e });
    if (d) {
      p(g.token);
      return;
    }
    a = g.token, o = Date.now() + g.leaseMs, p(m), S(g.leaseMs * 0.8);
  }, S = (m) => {
    u(), !(d || document.visibilityState !== "visible") && (l = window.setTimeout(() => {
      l = null, k().catch((g) => {
        console.info("Local directory watcher lease renewal failed:", g);
      });
    }, Math.max(1e3, m)));
  }, w = () => {
    if (document.visibilityState !== "visible") {
      u();
      return;
    }
    const m = o - Date.now();
    m <= 0 ? k().catch((g) => {
      console.info("Local directory watcher could not resume:", g);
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
function rr(e, t) {
  return s("chat_download_exists", { path: e, size: t });
}
function ar(e, t, n, r, a) {
  const { name: o, size: l, sha256: d } = t;
  return s("save_chat_image", { id: e, file: { name: o, size: l, sha256: d }, path: n, saveAs: r, folder: a });
}
function or(e) {
  return i() || x("local_file_preview") ? s("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function ir(e) {
  return i() ? s("local_file_icon", { path: e }) : Promise.resolve(null);
}
function sr(e, t = !1, n) {
  return s("local_file_open", { path: e, reveal: t, application: n });
}
function cr(e) {
  return s("local_file_context_menu", { path: e });
}
function lr(e, t, n = !1) {
  return s("local_file_mkdir", { parent: e, name: t, unique: n });
}
function ur(e, t) {
  return s("local_file_rename", { path: e, name: t });
}
function fr(e) {
  return s("local_file_trash", { paths: e });
}
function dr(e, t, n, r = []) {
  return s("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function pr() {
  return s("local_file_operation_undo");
}
function mr() {
  return s("local_file_operation_redo");
}
function wr() {
  return s("local_file_operation_state");
}
function hr(e) {
  return s("local_file_clipboard_set", { paths: e });
}
function yr() {
  return s("local_file_clipboard_get");
}
function vr(e, t) {
  return s("local_file_transfer_scan", { id: e, paths: t });
}
function _r(e, t, n, r, a, o) {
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
function br(e) {
  return s("local_file_transfer_cancel", { id: e });
}
function gr(e) {
  return s("local_file_operation_dismiss", { id: e });
}
async function kr() {
  try {
    return await s("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function Sr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function Er() {
  return i() ? s("fleet_service_profiles") : Promise.resolve({ profiles: [] });
}
function Tr() {
  return i() ? s("fleet_storage_local_volumes") : Promise.resolve([]);
}
function Pr(e, t, n = 256) {
  return s("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function Cr(e, t, n = 256) {
  return s("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function Ar(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t("allmystuff://fleetfiles-changed", e));
}
function Lr(e, t, n = 128) {
  return s("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function xr(e) {
  return s("fleetfiles_activity", { paths: e });
}
function Rr(e, t) {
  return s("fleetfiles_storage_action", { paths: e, action: t });
}
function Mr(e) {
  return s("fleetfiles_materialize", { path: e });
}
function Dr(e, t) {
  return s("fleetfiles_restore_version", { path: e, version: t });
}
function Or() {
  return s("fleet_storage_status");
}
function Nr(e) {
  return s("fleet_storage_set_policy", { policy: e });
}
function Fr(e, t, n, r) {
  return s("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function Ur(e, t) {
  return s("fleet_storage_set_device_role", { device: e, role: t });
}
async function Wr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://fleet-storage",
    (n) => e(n.payload.plan)
  );
}
function Br(e, t) {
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
function Ir() {
  return i() || x("files_canvas_snapshot") ? s("files_canvas_snapshot") : Promise.resolve([]);
}
function Vr() {
  return i() ? s("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function zr() {
  return i() ? s("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function jr(e) {
  return s("app_library_purge_tombstones", { scope: e });
}
function Kr() {
  return s("app_pin_status");
}
function qr(e, t, n) {
  return s("app_bundle_send", { scope: e, peer: t, packet: n });
}
async function Jr(e) {
  if (!i()) {
    const n = (r) => e(r.detail);
    return window.addEventListener("ams-app-bundle", n), () => window.removeEventListener("ams-app-bundle", n);
  }
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t("allmystuff://app-bundle", (n) => e(n.payload)));
}
function $r(e, t) {
  return s(t ? "app_library_apply" : "app_library_snapshot", { scope: e, mutations: t });
}
async function Hr(e) {
  if (!i()) {
    const n = (r) => e(r.detail);
    return window.addEventListener("ams-apps-changed", n), () => window.removeEventListener("ams-apps-changed", n);
  }
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t("allmystuff://apps", (n) => e(n.payload.scope)));
}
function Gr(e) {
  return i() || x("files_canvas_apply") ? s("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function Yr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t(
    "allmystuff://files-canvas",
    (n) => e(n.payload.records)
  ));
}
async function Qr() {
  if (!i()) return Vt;
  try {
    const { getVersion: e } = await import("./app-b81A3SEq.js");
    return await e();
  } catch (e) {
    return console.warn("app version unavailable:", e), null;
  }
}
async function Xr(e) {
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
function Zr(e) {
  console.info(e), _("client_log", { line: e });
}
function ea() {
  return _("scan_self");
}
let T;
function ta(e) {
  return !!T && !T.hasVideoTrack(e);
}
function na(e) {
  T = e;
}
function ra(e, t, n, r, a, o) {
  return T ? Promise.resolve(T.connect(e, t, n, a ?? void 0, r, o ?? void 0)) : _("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: a ?? null,
    room: o ?? null
  });
}
function aa(e, t) {
  return T ? (T.tune(e, t), Promise.resolve(null)) : _("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function oa(e) {
  return _("route_dials", { routeId: e });
}
function ia(e, t) {
  return _("labs_set", { on: e, feature: null });
}
function sa(e) {
  return T ? (T.refresh(e), Promise.resolve(null)) : _("video_refresh", { routeId: e });
}
function ca(e, t, n, r) {
  return T ? (T.feedback(e, t, n, r), Promise.resolve(null)) : _("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function la(e, t = !1) {
  return T ? (T.disconnect(e, t), Promise.resolve(null)) : _("disconnect_route", { routeId: e, closeApplication: t });
}
function ua(e) {
  return _("retain_route", { routeId: e });
}
async function fa(e, t, n, r) {
  if (!i()) return null;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return a("drive_map", { target: e, root: t, label: n, mount: r });
}
async function da(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("drive_map_from", { source: e, root: t, label: n, mount: r });
}
async function pa() {
  if (!i()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return e("native_drives");
}
async function ma() {
  if (!i()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return (await e("drive_mappings")).mappings ?? [];
}
async function wa(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("drive_refresh", { mapping: e });
}
async function ha(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("drive_unmap", { mapping: e, source: t, target: n });
}
async function ya(e, t, n) {
  if (!i()) return null;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return await r("folder_share_from", { source: e, path: t, label: n });
}
async function va(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("folder_open", { source: e, folder: t, mount: n });
}
async function _a(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("folder_open_on", { target: e, source: t, folder: n, mount: r });
}
async function ba(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("kvm_media_stage", { source: e, kvm: t, path: n, label: r });
}
async function ga(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("kvm_media_unmount", { kvm: e });
}
async function ka() {
  if (!i()) return null;
  const { open: e } = await import("./index-CkROt015.js"), t = await e({
    multiple: !1,
    directory: !1,
    filters: [{ name: "Bootable disk images", extensions: ["iso", "img"] }]
  });
  return typeof t == "string" ? t : null;
}
async function Sa(e, t = !1) {
  if (x("claim_node")) return s("claim_node", { node: e, publicOnce: t });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("claim_node", { node: e, publicOnce: t });
}
async function Ea(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("share_grant", { person: e, node: t, grant: n });
}
async function Ta(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("share_revoke", { person: e, grantId: t });
}
async function Pa(e) {
  if (x("share_stop")) return s("share_stop", { person: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function Ca(e) {
  !i() && !x("upgrade_node") || await s("upgrade_node", { node: e });
}
async function Aa(e) {
  !i() && !x("restart_node") || await s("restart_node", { node: e });
}
async function La() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function xa(e) {
  !i() && !x("restart_device") || await s("restart_device", { node: e });
}
async function Ra(e) {
  !i() && !x("refresh_node") || await s("refresh_node", e ? { node: e } : {});
}
function Ma(e, t, n = !1) {
  return i() || x("set_claimable") ? s("set_claimable", { claimable: e, publicMeshes: t, privateId: n }) : Promise.resolve(null);
}
function Da(e) {
  return i() || x("set_public_claims") ? s("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function Oa(e, t = !1) {
  if (x("claim_via_code")) return s("claim_via_code", { code: e, publicOnce: t });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function Na(e, t) {
  !i() && !x("kvm_attach") || await s("kvm_attach", { node: e, target: t });
}
async function Fa(e) {
  !i() && !x("kvm_detach") || await s("kvm_detach", { node: e });
}
async function Ua(e, t) {
  !i() && !x("kvm_mesh_add") || await s("kvm_mesh_add", { node: e, networkId: t });
}
async function Wa(e, t) {
  !i() && !x("kvm_mesh_remove") || await s("kvm_mesh_remove", { node: e, networkId: t });
}
async function Ba(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function Ia(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function Va() {
  return _("session_snapshot");
}
async function za(e, t, n = !1) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function ja() {
  return i() && !zt() ? new URLSearchParams(window.location.search).get("ams-app") : null;
}
function Ka(e) {
  return s("local_client", e);
}
function qa(e, t, n, r = !1) {
  return s("launch_app_view", { page: e, filter: t, selected: n, inline: r });
}
function jt() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function Ja(e, t) {
  return T ? (T.input(e, t), Promise.resolve(null)) : _("send_input", { routeId: e, action: t });
}
async function $a(e) {
  if (T) return s("clipboard_paste", { routeId: e });
  if (!i()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function Ha(e, t) {
  if (T) return s("clipboard_drop", { routeId: e, files: t });
  if (!i()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function Ga(e) {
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
function Ya(e) {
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
async function Qa(e, t, n) {
  if (T) return T.watchVideo(e, t);
  if (!i()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((p) => p.c), { listen: a } = await import("./event-BZd9QWXi.js"), o = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let l = !1;
  const d = It(async () => {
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
async function Xa(e, t) {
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
async function Za(e, t) {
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
async function eo(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function to() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function no() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function ro(e, t) {
  if (T) return T.sendTerminal(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function ao(e, t) {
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
async function oo(e) {
  if (T) return T.onTermExit(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function io(e) {
  if (T) return T.onTermResize(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function so(e) {
  return T ? (T.requestTerminalSessions(e), null) : _("terminal_sessions", { node: e });
}
async function co(e) {
  if (T) return T.onTerminalSessions(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function lo(e) {
  i() && await _("open_files_window", { node: e });
}
function uo() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
function fo() {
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
function po(e, t) {
  if (T) {
    const n = T.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return s("connect_route", { from: e, to: t, media: "generic" });
}
let de;
function mo(e) {
  de = e;
}
async function wo(e, t) {
  if (de) return de.sendEvent(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function ho(e, t) {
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
  return v(), J(() => {
    l = !0, clearInterval(p);
    const k = u();
    return n("file_unwatch", { routeId: e, token: a }).catch(() => {
    }), k;
  });
}
function yo(e) {
  return s("chat_action", { payload: { action: "attachment_sources", id: e } });
}
function vo(e, t, n) {
  return s("chat_action", { payload: { action: "photo_cache", id: e, save: t, folder: n } });
}
async function _o(e, t, n, r) {
  if (!i()) throw new Error("Downloads need the desktop app");
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await a("file_download", { routeId: e, req: t, name: n, folder: r });
}
async function bo(e, t, n, r, a) {
  if (!i()) throw new Error("Opening a fleet file needs the desktop app");
  return s("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: a
  });
}
async function go(e, t) {
  return i() ? s("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function ko(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function So(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function Eo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function To(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function Po(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function Co(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function Ao(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function Lo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function xo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function Ro(e, t) {
  return await _("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function Mo(e, t) {
  return _("room_set_share_peers", { tokens: e, members: t });
}
function Do(e) {
  return _("room_unshare", { tokens: e });
}
function Oo(e, t) {
  return _("room_scope_set", { room: e, members: t });
}
function No(e) {
  return _("room_scope_leave", { room: e });
}
async function Fo(e = "Share files with the call") {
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
async function Uo(e = "Choose a drive or folder to map") {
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
async function Wo(e) {
  if (i()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function Bo() {
  if (i()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function Io(e) {
  if (i()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function Vo() {
  if (!i()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function zo(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function jo() {
  return _("owned_roster");
}
async function Ko(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function qo() {
  if (x("fleet_leave")) return s("fleet_leave");
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function Jo() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function $o() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function Ho(e, t) {
  if (x("fleet_kick")) return s("fleet_kick", { device: e });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function Go(e) {
  return s("fleet_start", { name: e });
}
async function Yo(e) {
  if (x("fleet_set_name")) return s("fleet_set_name", { name: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
function Qo(e) {
  return s("fleet_management", { input: e });
}
async function Xo(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function Zo(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function ei(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("fleet_set_hubs", {
    ring: e,
    hubs: t,
    redundancy: n ?? null,
    code: r ?? null
  });
}
async function ti() {
  if (!i()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
async function ni() {
  if (!i()) throw new Error("desktop app only");
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_enroll");
}
async function ri(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function ai() {
  return _("cec_status");
}
function oi() {
  return s("agent_skill_integrations");
}
function ii(e) {
  return s("agent_skill_install", { harness: e });
}
function si() {
  return _("machine_specs");
}
function ci(e, t = "status", n, r) {
  return s("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function li(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function ui(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function fi() {
  const e = await _("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function di(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function pi(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function mi(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function wi() {
  const e = await _("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function hi() {
  const e = await _("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function yi() {
  await _("cec_cancel_dial");
}
async function vi(e) {
  !i() && !x("forget_node") || await s("forget_node", { node: e });
}
async function _i(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function bi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function gi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function ki(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function Si(e, t) {
  return _("cec_chat_send", { peer: e, text: t });
}
async function Ei(e) {
  const t = await _("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function Ti(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function Pi(e, t) {
  return await _("room_send", { members: e, message: t }) ?? 0;
}
async function Ci(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function Ai(e) {
  i() && await s("open_room_window", { room: e });
}
function Li() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function xi(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function Ri(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function Mi() {
  if (i())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function Di(e, t) {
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
async function Oi() {
  if (!i()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (jt() || Jt()?.startsWith("cap:")) && _("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function qt() {
  if (!i()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function Ni(e) {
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
async function Fi(e, t, n = "automatic", r) {
  return await _("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function Ui(e) {
  return await _("saved_console_popouts", { node: e }) ?? [];
}
function Jt() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function Wi() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function Bi(e, t = !1) {
  return s("open_toolbox_window", { peer: e, support: t });
}
async function Ii(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return J(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const Vi = (e) => s("toolbox", { node: e, operation: { kind: "catalog" } }), zi = (e) => s("toolbox", { node: e, operation: { kind: "health" } }), ji = () => s("toolbox", { node: "local", operation: { kind: "cached_health" } }), Ki = (e) => s("toolbox", { node: e, operation: { kind: "fix_all" } }), qi = (e) => s("toolbox", { node: e, operation: { kind: "fix_all_status" } }), Ji = (e) => s("toolbox", { node: e, operation: { kind: "recent_events" } });
async function $i(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const Hi = (e, t) => s("toolbox", { node: e, operation: { kind: "start", tool: t } }), Gi = (e, t) => s("toolbox", { node: e, operation: { kind: "status", run: t } });
async function Yi(e) {
  await s("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const Qi = (e, t, n, r, a) => s("toolbox", {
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
async function Xi(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function Zi() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
async function es(e) {
  i() && await _("open_chat_window", { peer: e });
}
function ts() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function ns(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function rs(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function as() {
  const e = await _("site_scan");
  return Array.isArray(e) ? e : null;
}
async function os() {
  const e = await _("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function is(e) {
  if (!i()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function ss(e, t, n = !0, r = n) {
  return _("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function cs(e, t, n = !0) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function ls() {
  const e = await _("site_mappings");
  return Array.isArray(e) ? e : [];
}
function us(e) {
  return _("site_remote_list", { node: e });
}
function fs(e, t) {
  return _("site_remote_set_exposed", { node: e, exposed: t });
}
async function ds(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function ps() {
  return _("update_status");
}
function ms() {
  return _("component_status");
}
async function ws(e) {
  if (!i()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function hs(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function ys() {
  return _("update_check");
}
function vs() {
  return _("update_apply");
}
async function _s() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function bs(e) {
  return _("update_set_prefs", { prefs: e });
}
function gs() {
  return _("update_latest_version");
}
function ks() {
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
function Ss() {
  return me("service_install");
}
function Es() {
  return me("service_start");
}
function Ts() {
  return me("service_stop");
}
function Ps() {
  return me("service_restart");
}
function Cs() {
  return me("service_uninstall");
}
function As() {
  return _("debug_logging_get");
}
async function Ls(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function xs() {
  return _("window_behavior_get");
}
function Rs(e) {
  return _("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function Ms(e, t) {
  return s("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function Ds(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t("allmystuff://auto-hide-mouse-changed", e));
}
function Os() {
  return _("autostart_get");
}
async function Ns(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function Fs(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function Us(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function Ws(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t("allmystuff://backend-ready", () => e()));
}
async function W(e, t) {
  return s(e, t);
}
const Bs = () => W("mesh_identity"), Is = (e) => W("mesh_identity_set_label", { label: e });
async function Vs() {
  const e = await W("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const zs = (e, t) => s("set_performance_foreground", { foreground: e, observedAt: t }), js = () => s("performance_history"), Ks = (e = !1) => s("performance_temperatures", { refreshCpu: e }), qs = () => s("performance_settings"), Js = (e) => s("set_performance_settings", { settings: e }), $s = (e) => s("performance_sampling", { patch: e });
async function Hs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function Gs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function Ys(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Qs = (e = !1) => s("performance_pawnio", { install: e }), Xs = (e) => s("traffic_capture", { action: e });
async function Zs(e) {
  if (x("on_traffic_capture")) return s("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const ec = () => s("open_performance_window"), tc = (e) => s("resize_performance_window", { compact: e }), nc = (e) => s("open_performance_destination", { destination: e });
async function rc(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function ac(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function oc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const ic = (e) => W("mesh_network_add", { config: e }), sc = (e) => W("mesh_network_update", { config: e }), cc = (e) => W("mesh_network_remove", { network: e });
async function lc() {
  const e = await W("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const uc = (e, t) => W("network_set_enabled", { network: e, enabled: t }), fc = (e = {}) => W("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function dc() {
  const e = await W(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function pc(e) {
  const t = await W("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const mc = (e, t, n) => W("mesh_roster_approve", { network: e, deviceId: t, label: n }), wc = (e, t) => W("mesh_roster_remove", { network: e, deviceId: t });
async function hc(e) {
  const t = await W("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function yc() {
  if (!i()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function vc(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://event",
    (n) => e(n.payload)
  );
}
const bt = "wss://myownmesh.com", gt = "stun:stun.myownmesh.com:3478", kt = "turn:turn.myownmesh.com:3478", St = "guest", Et = "theguestpassword";
function $t() {
  return `net_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function _c(e) {
  const t = e.signaling ?? [bt], n = e.stun ?? [gt], r = e.turn ?? [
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
async function bc(e, t) {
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
function ge(e, t, n) {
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
function gc(e) {
  return Ne.add(e), () => {
    Ne.delete(e);
  };
}
function kc(e, t) {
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
function V(e) {
  return typeof e == "string" ? e.trim().slice(0, 96) : "";
}
function lt(e) {
  if (!(typeof e?.os != "string" || typeof e.cpu != "string" || !Number.isSafeInteger(e.ram_bytes) || e.ram_bytes < 0 || !Number.isSafeInteger(e.device_count) || e.device_count < 0))
    return {
      os: V(e.os),
      cpu: V(e.cpu),
      ram_bytes: e.ram_bytes,
      device_count: e.device_count,
      product: V(e.product)
    };
}
function Xt({ core: e, mesh: t, identity: n, boot: r, peerId: a, iceServers: o, direct: l, onDevice: d, onLatency: v, onChannel: u, onMeshFrame: p, onClose: k, initiate: S = !1, governance: w = !1, denial: m }) {
  const g = fe(crypto.getRandomValues(new Uint8Array(32)));
  let E = new e.BrowserHandshake(n.id, a, g), y;
  try {
    y = new RTCPeerConnection({ iceServers: o });
  } catch (c) {
    throw E.free(), c;
  }
  const M = /* @__PURE__ */ new Map();
  function O(c, h) {
    const P = c === "video" ? "video/h264" : "audio/opus", L = globalThis.RTCRtpReceiver?.getCapabilities?.(c)?.codecs?.filter(($) => $.mimeType.toLowerCase() === P && (c !== "video" || /packetization-mode=1/.test($.sdpFmtpLine ?? "")));
    if (!(!L?.length || !y.addTransceiver))
      try {
        const $ = h ?? y.addTransceiver(c, { direction: "sendrecv" });
        h && ($.direction = "sendrecv"), M.set(c, $), $.setCodecPreferences?.(L);
      } catch {
      }
  }
  function j(c, h) {
    const P = h === void 0 || h === 0 ? M.get(c) : y.getTransceivers().filter((se) => se.receiver.track.kind === c)[h];
    if (!R || f || U === "browser" && h === void 0 || !P?.currentDirection?.includes("recv")) return;
    const L = P.receiver, $ = c === "video" ? "video/h264" : "audio/opus";
    if (L.track.readyState === "live" && L.getParameters?.()?.codecs?.some((se) => se.mimeType.toLowerCase() === $)) return L;
  }
  const G = fe(crypto.getRandomValues(new Uint8Array(4))).slice(0, 6), N = [];
  let D, F, K = 0, C, f = !1, b = !1, A, z = !1, R = !1, ee = "", we = "", te = "", Y = "", ce = !1, U, B, ne, le, ie, Ie = [], Ve = [], re, ze, Ee = 0, je = Promise.resolve(), Ke = Promise.resolve();
  const qe = setTimeout(I, 45e3);
  function I(c = !1) {
    if (!f) {
      if (f = !0, E?.free(), E = void 0, A?.free(), A = void 0, clearTimeout(qe), clearTimeout(F), clearInterval(ze), Ce(new Error("The device disconnected.")), c === !0 && C?.readyState === "open") {
        const h = setTimeout(() => y.close(), 1e3);
        C.addEventListener("close", () => {
          clearTimeout(h), y.close();
        }, { once: !0 }), C.close();
      } else y.close();
      k();
    }
  }
  function Q(c) {
    if (C?.readyState !== "open") throw new Error("The peer channel is closed.");
    const h = it.encode(JSON.stringify(c));
    A ? Te(A.seal(h)) : C.send(h), t && ot(t, c, "sent", h.byteLength);
  }
  function Te(c) {
    for (; c && (C.send(c), !(c.byteLength < 65535)); )
      c = A.flight();
  }
  function Je() {
    b = !0;
    const c = m?.(a);
    if (c) {
      Q(c), I(!0);
      return;
    }
    Q({ kind: "approve" }), Ge();
  }
  let $e;
  function Pe() {
    d({ id: a, dataProtection: A ? "hybrid_tls" : "classical", name: ee, hostname: we, appVersion: te, os: Y, app: ce, runtime: U, presence: $e, summary: B, owner: ne, fleetName: le, fleetOwner: ie, capabilities: Ie, features: Ve });
  }
  function Ce(c) {
    if (!re) return;
    const { start: h, timer: P, resolve: L, reject: $ } = re;
    if (clearTimeout(P), re = void 0, c) {
      $(c);
      return;
    }
    const se = Math.max(1, Math.round(performance.now() - h));
    v?.(a, se), L(se);
  }
  function Ae() {
    if (!R || f) return Promise.reject(new Error("The device is offline."));
    if (re) return re.result;
    const c = Date.now(), h = {
      t: c,
      start: performance.now(),
      timer: setTimeout(() => Ce(new Error("No reply from the device.")), 5e3)
    };
    h.result = new Promise((P, L) => Object.assign(h, { resolve: P, reject: L })), re = h;
    try {
      Q({ kind: "ping", t: c });
    } catch {
      I();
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
      I();
    }
  }
  function Ge() {
    R || !b || !z || (R = !0, clearTimeout(qe), Ee = performance.now(), ze = setInterval(() => {
      e.mesh_peer_timed_out(performance.now() - Ee) ? I() : Ae().catch(() => {
      });
    }, e.mesh_heartbeat_ms()), Pe(), Le(), Ae().catch(() => {
    }));
  }
  function Ye(c) {
    Array.isArray(c?.tags) && c.tags.includes(dt) && (ce = !0, U = c.extra?.runtime === "browser" ? "browser" : void 0, te = V(c.app_version), B = lt(c.extra?.summary) ?? B, Y = V(c.extra?.summary?.os) || Y);
  }
  async function Pt(c) {
    if (f || typeof c != "string" && !(c instanceof ArrayBuffer)) return;
    if ((c.byteLength ?? c.length) > 65535) throw new Error("Oversize mesh packet.");
    if (A) {
      if (typeof c == "string") throw new Error("Unprotected mesh frame.");
      if (c = A.open(new Uint8Array(c)), Te(A.flight()), !b && A.ready() && Je(), !c || f) return;
    }
    const h = JSON.parse(typeof c == "string" ? c : Qt.decode(c));
    switch (t && h && ot(t, h, "received", typeof c == "string" ? it.encode(c).byteLength : c.byteLength), R && (Ee = performance.now()), h.kind) {
      case "hello": {
        if (!E) throw new Error("Unexpected hello.");
        const P = new Uint8Array(await crypto.subtle.exportKey("pkcs8", n.privateKey));
        try {
          if (f) return;
          const L = E.answer(JSON.stringify(h), ct(y.localDescription), P);
          ee = V(h.label), Ye(h.capabilities), Q(JSON.parse(L));
        } finally {
          P.fill(0);
        }
        break;
      }
      case "auth_response": {
        if (!E) throw new Error("Unexpected authentication response.");
        if (A = E.verify(
          JSON.stringify(h),
          ct(y.remoteDescription),
          y.localDescription.type === "offer"
        ), E.free(), E = void 0, !A) {
          Je();
          break;
        }
        z = !1, Te(A.flight());
        break;
      }
      case "approve":
        z = !0, Ge();
        break;
      case "deny":
        b && p?.(a, h), I();
        break;
      case "ping":
        R && Number.isSafeInteger(h.t) && Q({ kind: "pong", t: h.t });
        break;
      case "pong":
        R && re?.t === h.t && Ce();
        break;
      case "capabilities_update":
        R && (Ye(h.capabilities), Pe());
        break;
      case "channel": {
        const P = h.payload;
        R && h.channel === We && typeof P?.node == "string" && P.node.split("-")[0] === a ? ($e = P, ee = V(P.label) || ee, we = V(P.hostname), Y = V(P.summary?.os) || Y, ce = !0, te = V(P.version) || te, B = lt(P.summary) ?? B, ne = V(P.owner) || void 0, le = V(P.fleet_name) || void 0, ie = V(P.fleet_owner) || void 0, Ie = (Array.isArray(P.capabilities) ? P.capabilities : []).filter((L) => typeof L?.id == "string" && typeof L.node == "string" && typeof L.label == "string" && typeof L.origin == "string" && L.node.split("-")[0] === a && L.id.split(":")[0].split("-")[0] === a && ["display", "input", "video", "audio"].includes(L.media) && ["source", "sink", "duplex"].includes(L.flow)), Ve = (Array.isArray(P.features) ? P.features : []).filter((L) => typeof L == "string"), Pe()) : R && h.channel === "allmystuff/control/v1" && P?.t === "profile_request" ? Le() : R && typeof h.channel == "string" && u?.(a, h.channel, h.payload);
        break;
      }
      default:
        R && p?.(a, h);
    }
  }
  function Qe(c) {
    if (C || c.label !== st) {
      c.close();
      return;
    }
    C = c, C.binaryType = "arraybuffer", C.addEventListener("open", () => {
      try {
        Q(JSON.parse(E.hello(n.name ?? "", G, JSON.stringify(wt), w)));
      } catch {
        I();
      }
    }), C.addEventListener("message", (h) => {
      je = je.then(() => Pt(h.data)).catch(I);
    }), C.addEventListener("close", I), C.addEventListener("error", I);
  }
  async function Xe(c) {
    await y.setRemoteDescription(Ht(c));
    for (const h of N.splice(0)) await y.addIceCandidate(h).catch(() => {
    });
  }
  async function Ct(c) {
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
    y.connectionState === "failed" && I();
  }), {
    // A reload can send a new offer while our answer to the old tab is
    // still waiting for ICE. Reuse retries of the same offer, and never
    // replace an outgoing offer or an established transport via signaling.
    supersededBy(c) {
      return c.kind === "offer" && typeof c.offer_id == "string" && !!c.offer_id && c.offer_id !== D && typeof c.sdp == "string" && y.remoteDescription?.type === "offer" && !C && (y.connectionState === "new" || y.connectionState === "connecting");
    },
    handle(c) {
      Ke = Ke.then(() => Ct(c)).catch(I);
    },
    close: I,
    ping: Ae,
    publishPresence: Le,
    receiver: j,
    callSender(c) {
      const h = M.get(c);
      if (!R || f || !h?.currentDirection?.includes("send")) return;
      const P = c === "video" ? "video/h264" : "audio/opus", L = h.sender.getParameters?.()?.codecs?.[0];
      if (L?.mimeType.toLowerCase() === P && (c !== "video" || /packetization-mode=1/.test(L.sdpFmtpLine ?? ""))) return h.sender;
    },
    canSendMedia() {
      return R && !f && C.readyState === "open" && C.bufferedAmount <= 65536;
    },
    sendChannel(c, h) {
      return this.sendMeshFrame({ kind: "channel", channel: c, payload: h });
    },
    sendMeshFrame(c) {
      if (!R || f) return !1;
      try {
        return Q(c), !0;
      } catch {
        return I(), !1;
      }
    }
  };
}
function Zt({ identity: e, nearby: t, signal: n, onMessage: r, onClose: a }) {
  const o = t ? "allmystuff.local" : "127.0.0.1", l = new WebSocket("ws://" + o + ":47837/ams/local/v1");
  return new Promise((d, v) => {
    let u = !1, p = !1, k = !1;
    function S(E) {
      k || (k = !0, clearTimeout(g), l.close(), p ? a(E) : v(new Error(E)));
    }
    function w(E) {
      l.readyState !== WebSocket.OPEN || k || (l.send(JSON.stringify(E)), ge(ye, E.kind === "announce", "sent"));
    }
    const m = "Couldn't reach AMS on " + o + ". Check the discovery command and the site's local network permission.", g = setTimeout(() => S(m), 2e4);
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
              ge(ye, y.kind === "announce", "received"), r(y);
            } else {
              if (y.ready !== ye) throw new Error();
              clearTimeout(g), p = !0, d({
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
            const g = JSON.parse(m), E = g[1];
            p && E !== "presence" || (g[1] = S + E, u.routes.set(g[1], { member: w, name: E }), u.ws.send(JSON.stringify(g)));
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
        for (const [m, g] of u.routes)
          if (g.member === w && (u.routes.delete(m), u.scoped && u.members.size && u.ws.readyState === WebSocket.OPEN))
            try {
              u.ws.send(JSON.stringify(["CLOSE", m]));
            } catch {
              u.ws.close();
            }
        (!u.members.size || p && u.scoped === void 0) && (ue.delete(u), u.ws.close()), d(w);
      }
    }
  };
  return r && (u = [...ue].find((m) => m.url === e && m.device === t && m.members.size < 8 && m.ws.readyState <= WebSocket.OPEN && ![...m.members].some((g) => g.mesh === n))), u ??= ut(e, t, r), u.members.add(w), u.scoped && u.ws.readyState === WebSocket.OPEN && queueMicrotask(w.subscribe), w;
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
  const w = [...new Set(n?.length ? n : [t])], m = new k(e, r), g = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Set();
  let y = !1, M = !1;
  function O() {
    if (!M) {
      M = !0;
      for (const N of E) N();
      E.clear(), g.clear(), m.free();
    }
  }
  function j(N, D, F = {}) {
    if (M || !g.size) return;
    const K = m.publish(D, JSON.stringify({ ...F, kind: N, peer_id: r }), Me());
    if (K)
      for (const C of g) C.send({ text: K, announce: N === "announce" });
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
        if (clearTimeout(f), g.delete(C), C = void 0, z || (z = !0, F--), !F && !g.size && !p()) {
          const B = A || (y ? "The venue disconnected." : "Couldn't open the venue. Check its address and TLS certificate.");
          if (!u) {
            O(), y ? l(B) : D(new Error(B));
            return;
          }
          if (u(B), M) return;
        }
        const U = b === void 0 ? 0 : performance.now() - b;
        f = setTimeout(Y, ee.retry_ms(U));
      }, Y = function() {
        if (!M) {
          b = void 0, R = !1, A = void 0;
          try {
            C = nn({
              url: K,
              device: r,
              mesh: e,
              shared: !!u && !d,
              subscriptions: () => m.subscriptions(Me(), d),
              opened(U) {
                M || C !== U || (z || (z = !0, F--), g.add(U), y || (y = !0, N(G)));
              },
              sent: (U) => ge(e, U, "sent"),
              lost: te,
              message: ce
            });
          } catch {
            te();
            return;
          }
          f = setTimeout(() => C?.close(), 1e4);
        }
      }, ce = function(U) {
        if (M || !C) return;
        const [B, ne] = U;
        if (B === "EOSE" && ne === "presence" && (b === void 0 || R))
          clearTimeout(f), R = !1, b ??= performance.now(), v?.();
        else if (B === "CLOSED")
          A = "The venue refused the mesh subscription.", C.close();
        else if (B === "NOTICE" && ne === "too many connections from your address")
          A = "The venue reached its connection limit for this network.";
        else if (B === "NOTICE" && typeof ne == "string" && ne.startsWith("rate limit exceeded"))
          A = "The venue limited signaling traffic.";
        else if (B === "EVENT") {
          const le = m.receive(JSON.stringify(U), Me());
          if (!le) return;
          const ie = JSON.parse(le);
          if (d && ie.kind !== "announce") return;
          ge(e, ie.kind === "announce", "received"), o(ie);
        }
      }, C, f, b, A, z = !1, R = !1;
      const ee = new S(e, r, K), we = () => {
        clearTimeout(f), C?.close(), ee.free();
      };
      if (E.add(we), u) {
        const U = () => {
          M || R || document.hidden || !C || b === void 0 || (R = !0, clearTimeout(f), f = setTimeout(() => C?.close(), 1e4), C.subscribe());
        };
        document.addEventListener("visibilitychange", U, { signal: a }), window.addEventListener("online", U, { signal: a });
      }
      Y();
    }
  });
}
const ft = bt, an = [
  { urls: gt },
  { urls: kt, username: St, credential: Et }
], on = 12, sn = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function Sc(e, t) {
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
function Ec(e, t, { onStatus: n, onDevices: r, onLatency: a, onChannel: o, onMeshFrame: l, onRetry: d }, { targetPeer: v, mode: u, allowPeer: p, denial: k, local: S, directPeers: w } = {}) {
  const m = new AbortController(), g = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), y = { ...t };
  yt(y.displayId, () => {
    for (const f of g.values()) f.publishPresence();
  }, m.signal);
  let M, O, j = !1, G, N;
  function D(f = "Disconnected") {
    if (!m.signal.aborted) {
      m.abort(), clearInterval(G), clearTimeout(N);
      for (const b of g.values()) b.close(!0);
      n("idle", f), r([]);
    }
  }
  function F(f) {
    const b = f.from;
    if (u === "announce" || u === "answer" && f.kind === "announce" || v && b !== v || p && !p(b)) return;
    let A = g.get(b);
    if (A?.supersededBy(f) && (A.close(), A = void 0), !A) {
      if (g.size >= on || !["announce", "offer", "candidate"].includes(f.kind)) return;
      try {
        A = Xt({
          core: M,
          mesh: e.mesh,
          identity: y,
          boot: sn,
          peerId: b,
          iceServers: e.iceServers,
          initiate: !!(v || w?.includes(b)),
          governance: !!l,
          denial: k,
          direct: (z, R) => O.direct(b, z, R),
          onLatency: a,
          onDevice: (z) => {
            m.signal.aborted || (E.set(b, z), r(Array.from(E.values())));
          },
          onChannel: o,
          onMeshFrame: l,
          onClose: () => {
            g.delete(b), E.delete(b) && (r(Array.from(E.values())), l && !m.signal.aborted && (!p || p(b)) && !N && (N = setTimeout(() => {
              N = void 0, O?.announce();
            }, 2e3)));
          }
        });
      } catch {
        return;
      }
      g.set(b, A);
    }
    A.handle(f);
  }
  function K() {
    for (const f of w) g.has(f) || F({ kind: "announce", from: f });
  }
  function C() {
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
        onAdmitted: C,
        onRetry: d && ((b) => {
          j = !1, clearInterval(G), G = void 0, d(b);
        })
      });
  }).then((f) => {
    !f || m.signal.aborted || (O = f, S && C());
  }).catch((f) => D(f.message)), {
    close: D,
    rename(f) {
      if (!(m.signal.aborted || f === y.name)) {
        y.name = f;
        for (const b of g.values()) b.publishPresence();
      }
    },
    setProfile(f) {
      if (!(m.signal.aborted || Object.keys(f).every((b) => y[b] === f[b]))) {
        Object.assign(y, f);
        for (const b of g.values()) b.publishPresence();
      }
    },
    prunePeers(f) {
      for (const [b, A] of g)
        f(b) || A.close(!0);
    },
    sendMeshFrame(f, b) {
      return g.get(f)?.sendMeshFrame(b) ?? !1;
    },
    publishPresence(f, b) {
      g.get(f)?.publishPresence(b);
    },
    hasPeer(f) {
      return !m.signal.aborted && E.has(f);
    },
    isBrowser(f) {
      return E.get(f)?.runtime === "browser";
    },
    callSender(f, b) {
      return g.get(f)?.callSender(b);
    },
    receiver(f, b, A) {
      return g.get(f.split("-")[0])?.receiver(b, A);
    },
    canSendMedia(f) {
      return g.get(f)?.canSendMedia() ?? !1;
    },
    sendChannel(f, b, A) {
      return g.get(f.split("-")[0])?.sendChannel(b, A) ?? !1;
    },
    reconnectPeer(f) {
      const b = g.get(f);
      return !b || !O || m.signal.aborted ? !1 : (b.close(!0), w ? w.includes(f) && F({ kind: "announce", from: f }) : O.announce(), !0);
    },
    probe(f) {
      return g.get(f)?.ping() ?? Promise.reject(new Error("The device is offline."));
    }
  };
}
const pe = "mesh-history", cn = 128;
function Z({ mesh: e, relay: t }) {
  return JSON.stringify([t, e]);
}
async function Ue() {
  const e = await H("readonly", (n) => n.get(pe));
  if (e) return { ...e, enabled: Be(e) };
  const t = await H("readonly", (n) => n.get("last-mesh"));
  return { active: null, enabled: [], last: t, meshes: t ? [t] : [] };
}
function Be(e) {
  return e.enabled ?? (e.active ? [e.active] : []);
}
async function Tc({ mesh: e, relay: t, iceServers: n, relays: r }, a) {
  const o = { mesh: e, relay: t, iceServers: n, relays: r }, l = await Ue();
  let d;
  return await H("readwrite", (v) => {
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
async function Pc(e) {
  const t = await Ue(), n = Z(e);
  return await H("readwrite", (r) => {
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
async function Cc(e) {
  return await H("readonly", (t) => t.get(Se(e))) ?? [];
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
function Ac(e, t) {
  const n = Se(e);
  return H("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => {
      const o = new Map((a.result ?? []).map((l) => [l.id, l]));
      ln(o, t), r.put(Array.from(o.values()), n);
    }, a;
  });
}
function Lc(e, t) {
  const n = Se(e);
  return H("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => r.put((a.result ?? []).filter((o) => o.id !== t), n), a;
  });
}
export {
  Lo as $,
  Li as A,
  Jt as B,
  Zi as C,
  ts as D,
  gn as E,
  _n as F,
  ti as G,
  Xo as H,
  Zo as I,
  ei as J,
  Yo as K,
  ye as L,
  bt as M,
  Go as N,
  gi as O,
  Ti as P,
  hs as Q,
  zt as R,
  Ci as S,
  Ri as T,
  xi as U,
  xo as V,
  ko as W,
  So as X,
  To as Y,
  Co as Z,
  Ao as _,
  rn as a,
  as as a$,
  Eo as a0,
  Fs as a1,
  Ws as a2,
  ds as a3,
  Us as a4,
  yc as a5,
  vc as a6,
  Po as a7,
  _i as a8,
  bi as a9,
  Fi as aA,
  En as aB,
  za as aC,
  Ja as aD,
  Zr as aE,
  aa as aF,
  ia as aG,
  $a as aH,
  Ya as aI,
  Ha as aJ,
  ua as aK,
  ns as aL,
  Vo as aM,
  eo as aN,
  so as aO,
  lo as aP,
  ka as aQ,
  ba as aR,
  ga as aS,
  fa as aT,
  da as aU,
  ha as aV,
  wa as aW,
  po as aX,
  va as aY,
  _a as aZ,
  yn as a_,
  ki as aa,
  rs as ab,
  Ko as ac,
  Ba as ad,
  Ia as ae,
  Va as af,
  hc as ag,
  pc as ah,
  dt as ai,
  ea as aj,
  ma as ak,
  un as al,
  fn as am,
  kn as an,
  Sn as ao,
  dn as ap,
  pn as aq,
  xt as ar,
  ec as as,
  qa as at,
  Jn as au,
  vn as av,
  ya as aw,
  Uo as ax,
  ra as ay,
  la as az,
  Sc as b,
  jo as b$,
  os as b0,
  ls as b1,
  is as b2,
  ss as b3,
  cs as b4,
  wn as b5,
  mn as b6,
  hn as b7,
  ci as b8,
  Gn as b9,
  Vs as bA,
  Is as bB,
  ic as bC,
  bc as bD,
  cc as bE,
  lc as bF,
  uc as bG,
  fc as bH,
  Ra as bI,
  dc as bJ,
  sc as bK,
  mc as bL,
  wc as bM,
  Ei as bN,
  Si as bO,
  Bi as bP,
  wi as bQ,
  fi as bR,
  hi as bS,
  ai as bT,
  ui as bU,
  li as bV,
  yi as bW,
  vi as bX,
  di as bY,
  pi as bZ,
  mi as b_,
  Hn as ba,
  Na as bb,
  Fa as bc,
  Ua as bd,
  Wa as be,
  Ho as bf,
  us as bg,
  fs as bh,
  Sa as bi,
  Da as bj,
  Oa as bk,
  Ma as bl,
  Pi as bm,
  Ai as bn,
  Oo as bo,
  No as bp,
  Fo as bq,
  Ro as br,
  Do as bs,
  go as bt,
  vo as bu,
  yo as bv,
  _o as bw,
  wo as bx,
  Mo as by,
  Bs as bz,
  et as c,
  xe as c$,
  qo as c0,
  La as c1,
  Jo as c2,
  $o as c3,
  ps as c4,
  ms as c5,
  An as c6,
  ys as c7,
  vs as c8,
  _s as c9,
  Hs as cA,
  Ys as cB,
  Gs as cC,
  qs as cD,
  $s as cE,
  Js as cF,
  rc as cG,
  ac as cH,
  js as cI,
  zs as cJ,
  Ks as cK,
  Wo as cL,
  Qo as cM,
  $n as cN,
  Rt as cO,
  Nn as cP,
  Rn as cQ,
  Un as cR,
  Wn as cS,
  ho as cT,
  Fn as cU,
  Lt as cV,
  xn as cW,
  Tn as cX,
  On as cY,
  bn as cZ,
  Cn as c_,
  bs as ca,
  ks as cb,
  Ss as cc,
  Es as cd,
  Ts as ce,
  Ps as cf,
  Cs as cg,
  As as ch,
  Ls as ci,
  xs as cj,
  Rs as ck,
  Os as cl,
  Ns as cm,
  gs as cn,
  Ca as co,
  Aa as cp,
  xa as cq,
  Pa as cr,
  Ea as cs,
  Ta as ct,
  ws as cu,
  x as cv,
  es as cw,
  Hr as cx,
  Kr as cy,
  Vt as cz,
  Ft as d,
  Gr as d$,
  Pn as d0,
  Di as d1,
  Qa as d2,
  Oi as d3,
  Mi as d4,
  zo as d5,
  Xr as d6,
  Jr as d7,
  qr as d8,
  jr as d9,
  Gi as dA,
  Hi as dB,
  Ki as dC,
  Yn as dD,
  pa as dE,
  Pr as dF,
  Cr as dG,
  Lr as dH,
  Ar as dI,
  Yr as dJ,
  Qn as dK,
  Ir as dL,
  wr as dM,
  kr as dN,
  Sr as dO,
  sr as dP,
  br as dQ,
  or as dR,
  xr as dS,
  Xn as dT,
  Zn as dU,
  Rr as dV,
  Mr as dW,
  hr as dX,
  yr as dY,
  pr as dZ,
  mr as d_,
  $r as da,
  Ms as db,
  Ds as dc,
  oa as dd,
  Ni as de,
  sa as df,
  Ga as dg,
  ca as dh,
  Xa as di,
  Dn as dj,
  ta as dk,
  Ui as dl,
  si as dm,
  $i as dn,
  zi as dp,
  ji as dq,
  Wi as dr,
  Yi as ds,
  Xi as dt,
  Za as du,
  Qi as dv,
  Ii as dw,
  Vi as dx,
  Ji as dy,
  qi as dz,
  pt as e,
  Ze as e$,
  Br as e0,
  er as e1,
  lr as e2,
  cr as e3,
  ur as e4,
  fr as e5,
  dr as e6,
  bo as e7,
  vr as e8,
  _r as e9,
  tc as eA,
  nc as eB,
  oo as eC,
  co as eD,
  io as eE,
  ao as eF,
  ro as eG,
  Bo as eH,
  no as eI,
  oc as eJ,
  ke as eK,
  Ue as eL,
  Dt as eM,
  kc as eN,
  Bn as eO,
  Nt as eP,
  Kn as eQ,
  In as eR,
  Pc as eS,
  zn as eT,
  Yt as eU,
  gc as eV,
  qn as eW,
  Tc as eX,
  na as eY,
  mo as eZ,
  jn as e_,
  gr as ea,
  Dr as eb,
  ir as ec,
  nr as ed,
  rr as ee,
  oi as ef,
  ii as eg,
  Wr as eh,
  Or as ei,
  Nr as ej,
  Qr as ek,
  Mn as el,
  ri as em,
  Er as en,
  ni as eo,
  Tr as ep,
  Ur as eq,
  Fr as er,
  Vr as es,
  zr as et,
  tr as eu,
  ar as ev,
  Zs as ew,
  Xs as ex,
  Qs as ey,
  Ln as ez,
  Z as f,
  Vn as f0,
  Lc as g,
  Cc as h,
  Et as i,
  Ec as j,
  St as k,
  Ka as l,
  ln as m,
  kt as n,
  Io as o,
  gt as p,
  _c as q,
  Ac as r,
  Ut as s,
  i as t,
  H as u,
  ja as v,
  jt as w,
  to as x,
  uo as y,
  fo as z
};

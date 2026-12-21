const ut = "allmystuff", sn = "terminal", cn = "files", ln = "camera", un = "sites", fn = "kvm", dn = "kvm_host_power", pn = "device-support-v1";
function mn(e) {
  return e.scheme === "http" || e.scheme === "https";
}
function wn(e) {
  return Number.parseInt(e.slice(e.lastIndexOf(":") + 1), 10) || 0;
}
function hn(e) {
  return e.kind === "this" || e.app === !0;
}
function yn(e, t) {
  let n = 0;
  for (const r of e)
    (r.kind === "this" ? t : r.online) && n++;
  return { online: n, total: e.length };
}
const ye = "allmystuff-local-claim-v1";
function vn(e) {
  return e.label?.trim() || e.network_id?.trim() || e.config_id || "";
}
const _n = "rooms", bn = "chat-v2";
function gn(e) {
  const t = e.hostname?.trim();
  return t && t !== e.label ? `${e.label} (${t})` : e.label;
}
const ft = {
  audio: { label: "Audio", color: "var(--m-audio)", icon: "🎙" },
  video: { label: "Video", color: "var(--m-video)", icon: "🎬" },
  display: { label: "Screen", color: "var(--m-display)", icon: "🖥" },
  input: { label: "Controls", color: "var(--m-input)", icon: "⌨️" },
  storage: { label: "Files", color: "var(--m-storage)", icon: "🗂" },
  clipboard: { label: "Clipboard", color: "var(--m-clipboard)", icon: "📋" },
  generic: { label: "Data", color: "var(--m-data)", icon: "📦" }
};
function kn(e) {
  return ft[e].color;
}
function Sn(e, t) {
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
  }[e] ?? ft[t].icon;
}
function En(e) {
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
function Tt(e, t) {
  const n = (i) => {
    const l = i.indexOf("-"), d = (l >= 0 ? i.slice(0, l) : i).split(".").slice(0, 3).map((v) => Number.parseInt(v, 10) || 0);
    for (; d.length < 3; ) d.push(0);
    return { core: d, pre: l >= 0 ? i.slice(l + 1) : "" };
  }, r = n(e), a = n(t);
  for (let i = 0; i < 3; i += 1)
    if (r.core[i] !== a.core[i]) return r.core[i] < a.core[i] ? -1 : 1;
  return r.pre === a.pre ? 0 : r.pre === "" ? 1 : a.pre === "" || r.pre < a.pre ? -1 : 1;
}
function Tn(e, t) {
  return !e || !t ? !1 : Tt(e, t) < 0;
}
function Pn(e, t) {
  if (e === null) return "—";
  if (!t || t < 0) return xe(e);
  const n = xe(e), r = xe(t), a = r.slice(r.indexOf(" ")), i = e / t * 100, l = i > 0 && i < 1 ? "<1" : String(Math.round(i));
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
const Pt = {
  PCs: { desktop: "Desktop", wide: "Ultrawide", dual: "Dual displays", tower: "PC tower", imac: "All-in-one" },
  Laptops: { laptop: "Laptop", pro: "Notebook Pro", gaming: "Gaming laptop", tent: "Convertible", book: "Netbook" },
  Servers: { server: "Server", rack: "Rack mount", nas: "Storage array", cluster: "Cluster", cloud: "Cloud server" },
  Phones: { phone: "Phone", android: "Android", fold: "Foldable", tablet: "Tablet", flip: "Flip phone" },
  KVMs: { kvm: "KVM", go: "KVM Go", cube: "KVM Cube", kvmlcd: "KVM Pro", switcher: "KVM switch" },
  Other: { pi: "Pi", browser: "Browser", camera: "Camera", router: "Router", tv: "TV" }
}, An = ["#26bde5", "#9b75ef", "#ed569e", "#fe9271", "#ebbd4d", "#5ed18f", "#30cebb", "#7998ff", "#9ba7c2", "#484962"];
function Cn(e) {
  try {
    return At(JSON.parse(e ?? "null"));
  } catch {
    return;
  }
}
function At(e) {
  const t = e, n = t?.icon;
  if (typeof n != "string" || !Object.values(Pt).some((i) => Object.hasOwn(i, n))) return;
  const r = (i) => typeof i == "string" && /^#[0-9a-f]{6}$/i.test(i) ? i : void 0, a = r(t?.color);
  return { icon: n, color: a, trim: a && r(t?.trim) };
}
function Ct(e = globalThis.navigator) {
  if (!e) return "Browser";
  const t = e.userAgent;
  return /iPad|Tablet/i.test(t) || e.platform === "MacIntel" && e.maxTouchPoints > 1 || /Android/i.test(t) && !/Mobile/i.test(t) ? "Tablet" : /iPhone|iPod|Mobile/i.test(t) ? "Phone" : "Browser";
}
function Ln(e = "", t = "", n = "") {
  const r = /^browser\b/i.test(e);
  return /\b(iOS|iPadOS|Android|iPhone|iPad|phone|tablet)\b/i.test(e + " " + t) || r && !t && /phone|ipad|tablet/i.test(n) ? "Phones" : r ? "Browsers" : "Computers";
}
function xn(e) {
  return [e.control && "Mouse & keyboard", e.audio && "Audio", e.clipboard && "Clipboard"].filter(Boolean).join(" · ");
}
function Rn(e = "") {
  return e.replace(/^windows\b/i, "Windows");
}
function Mn(e, t) {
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
const dt = [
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
], Dn = Object.fromEntries(dt), Lt = dt.map(([e]) => e);
function On(e, t, n, r) {
  const a = { refresh: e };
  for (const [i, l] of Object.entries(n))
    l && (a[i] = e);
  return t && (a.media = a.power = t, r && (a.remote = t)), a;
}
function Nn(e, t, n) {
  const r = Lt.filter((i) => e[i]), a = n ? 0 : Math.max(0, Math.floor((t + 2) / 24));
  return { visible: r.slice(0, a), overflow: r.slice(a) };
}
function xt() {
  return typeof document > "u" ? "" : document.documentElement.dataset.amsBuild ?? "";
}
function Rt(e) {
  const t = /<meta name="ams-build" content="((\d+\.\d+\.\d+(?:-[\w.-]+)?)\+[a-f0-9]{16})">/.exec(e);
  if (!t) throw new Error("Couldn’t verify the browser update. Try again later.");
  return { id: t[1], version: t[2] };
}
async function Mt(e) {
  const t = new URL("app/", document.baseURI);
  t.searchParams.set("ams-refresh", String(Date.now()));
  const n = await fetch(t, { cache: "no-store", redirect: "error", signal: e });
  if (!n.ok) throw new Error("Couldn’t reach the browser app. Check your connection.");
  return Rt(await n.text());
}
async function Fn(e) {
  if (await Mt(e), e?.aborted) return;
  const t = new URL(location.href);
  t.searchParams.set("ams-refresh", String(Date.now())), location.replace(t);
}
function Un(e) {
  const t = new URL(location.href);
  t.searchParams.has("ams-refresh") && (t.searchParams.delete("ams-refresh"), history.replaceState(history.state, "", t));
  let n = 0;
  const r = () => {
    document.hidden || Date.now() - n < 6e4 || (n = Date.now(), e());
  };
  document.addEventListener("visibilitychange", r), window.addEventListener("pageshow", r), window.addEventListener("online", r), setInterval(r, 60 * 6e4), r();
}
async function Dt(e) {
  const t = new URL(e.href.replace(/\.js$/, "_bg.wasm")), n = xt();
  n && (e.search = t.search = "?build=" + n);
  const r = await import(
    /* @vite-ignore */
    e.href
  );
  return await r.default({ module_or_path: t }), r;
}
const We = "allmystuff/presence/v1", pt = {
  tags: [ut],
  extra: { runtime: "browser" }
}, ve = /* @__PURE__ */ new Map(), mt = new EventTarget();
function Ot(e, t) {
  JSON.stringify(ve.get(e)) !== JSON.stringify(t ?? void 0) && (t ? ve.set(e, { icon: t.icon, color: t.color, trim: t.trim }) : ve.delete(e), mt.dispatchEvent(new Event(e)));
}
function wt(e, t, n) {
  mt.addEventListener(e, t, { signal: n });
}
let he, ht;
function ke() {
  if (!he) {
    const e = new URL(
      /* @vite-ignore */
      "./ams-browser-core.js",
      import.meta.url
    );
    he = Dt(e).then((t) => (ht = t.browser_profile, t)).catch((t) => {
      throw he = void 0, t;
    });
  }
  return he;
}
function yt(e, t) {
  const n = ht?.(e.displayId, e.name, t, Date.now(), JSON.stringify({
    capabilities: e.capabilities ?? [],
    claimable: e.claimable ?? !1,
    owner: e.owner,
    fleet_id: e.fleetId,
    fleet_name: e.fleetName
  }));
  if (!n) throw new Error("Could not generate the browser device profile.");
  const r = JSON.parse(n);
  return r.summary.product = Ct(), r.art = ve.get(e.displayId), e.chatFleet && (r.chat_fleet = e.chatFleet), { kind: "channel", channel: We, payload: r };
}
const Wn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AMS_PRESENCE_CHANNEL: We,
  browserCapabilities: pt,
  browserPresence: yt,
  loadBrowserCore: ke,
  setBrowserAppearance: Ot,
  watchBrowserAppearance: wt
}, Symbol.toStringTag, { value: "Module" })), Nt = "allmystuff-browser", De = "identity", be = "current", Oe = "abcdefghijklmnopqrstuvwxyz234567";
function fe(e) {
  let t = 0, n = 0, r = "";
  for (const a of e)
    for (n = n << 8 | a, t += 8; t >= 5; )
      t -= 5, r += Oe[n >>> t & 31];
  return t && (r += Oe[n << 5 - t & 31]), r;
}
function Ft() {
  return new Promise((e, t) => {
    const n = indexedDB.open(Nt, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(De), n.onerror = () => t(n.error), n.onsuccess = () => e(n.result);
  });
}
async function $(e, t) {
  const n = await Ft();
  try {
    return await new Promise((r, a) => {
      const i = n.transaction(De, e), l = t(i.objectStore(De));
      i.oncomplete = () => r(l.result), i.onabort = () => a(l.error ?? i.error);
    });
  } finally {
    n.close();
  }
}
function Ze() {
  return $("readonly", (e) => e.get(be));
}
async function Bn(e) {
  const t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey)), n = fe(t), r = await ke();
  return { name: e.name, id: n, displayId: r.mesh_display_id(n) };
}
function Vn(e, { keepSuggested: t = !1 } = {}) {
  const n = e.trim();
  if (!n || n.length > 64) throw new Error("Enter a device name of up to 64 characters.");
  return $("readwrite", (r) => {
    const a = r.get(be);
    return a.addEventListener("success", () => {
      const i = a.result;
      !i || t && !i.suggested || r.put({ ...i, name: n, suggested: !1 }, be);
    }), a;
  }).then((r) => {
    if (!r) throw new Error("Create a browser device first.");
    return t && !r.suggested ? r : { ...r, name: n, suggested: !1 };
  });
}
async function In(e, { suggested: t = !1 } = {}) {
  const n = await Ze();
  if (n) return n;
  const { publicKey: r, privateKey: a } = await crypto.subtle.generateKey("Ed25519", !0, ["sign", "verify"]), i = { name: e, publicKey: r, privateKey: a, suggested: t };
  try {
    return await $("readwrite", (l) => l.add(i, be)), i;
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
  let r = 0, a = 0, i = 0;
  for (const l of e) {
    const d = Oe.indexOf(l);
    if (d === -1) throw new Error("Invalid MyOwnMesh key.");
    a = a << 5 | d, r += 5, r >= 8 && (r -= 8, n[i++] = a >>> r & 255);
  }
  if (fe(n) !== e) throw new Error("Invalid MyOwnMesh key.");
  return n;
}
function Ut(e) {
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
function zn(e) {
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
const Wt = "0.6.2";
async function jn(e) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((r) => r.c), n = x("sharing_connection");
  return n ? await n({ payload: e }) : t("sharing_connection", { payload: e });
}
function Kn(e) {
  return s("sharing_connection", { payload: { action: "device_style", ...e } });
}
async function qn() {
  return await _("host_wifi_scan", {}) ?? { supported: !1, current: null, networks: [], note: null };
}
async function Jn(e, t, n) {
  if (!o()) throw new Error("not available in the browser preview");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return r("kvm_api", {
    port: e,
    path: t,
    method: n?.method,
    body: n?.body,
    timeoutMs: n?.timeoutMs
  });
}
function o() {
  return typeof window < "u" && "__TAURI_INTERNALS__" in window;
}
function Bt() {
  if (typeof navigator > "u") return !1;
  const e = navigator.userAgent;
  return /Android|iPhone|iPad|iPod/i.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 2;
}
function $n() {
  return o() ? s("local_file_mapped_drives") : Promise.resolve([]);
}
async function s(e, t = {}) {
  const n = x(e);
  if (n) return await n(t);
  if (!o()) throw new Error("this action needs the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return r(e, t);
}
function Hn() {
  return o() || x("local_file_locations") ? s("local_file_locations") : Promise.resolve([
    { id: "home", label: "Home", path: "/Users/you", kind: "favorite" },
    { id: "desktop", label: "Desktop", path: "/Users/you/Desktop", kind: "favorite" },
    { id: "documents", label: "Documents", path: "/Users/you/Documents", kind: "favorite" },
    { id: "downloads", label: "Downloads", path: "/Users/you/Downloads", kind: "favorite" }
  ]);
}
function Gn() {
  return s("fleetfiles_local_desktop");
}
function Yn(e, t) {
  if (!o() && !x("local_file_list")) {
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
async function Qn(e, t) {
  if (!o()) return () => {
  };
  const [{ listen: n }, { invoke: r }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./core-BGGCaPHL.js").then((w) => w.c)
  ]);
  let a = null, i = 0, l = null, d = !1;
  const v = H(await n(
    "allmystuff://local-directory-changed",
    ({ payload: w }) => {
      w.token === a && t(w);
    }
  )), u = () => {
    l !== null && window.clearTimeout(l), l = null;
  }, p = (w) => {
    w !== null && r("local_directory_unwatch", { token: w }).catch(() => {
    });
  }, b = async () => {
    const w = a, S = await r("local_directory_watch", { path: e });
    if (d) {
      p(S.token);
      return;
    }
    a = S.token, i = Date.now() + S.leaseMs, p(w), k(S.leaseMs * 0.8);
  }, k = (w) => {
    u(), !(d || document.visibilityState !== "visible") && (l = window.setTimeout(() => {
      l = null, b().catch((S) => {
        console.info("Local directory watcher lease renewal failed:", S);
      });
    }, Math.max(1e3, w)));
  }, m = () => {
    if (document.visibilityState !== "visible") {
      u();
      return;
    }
    const w = i - Date.now();
    w <= 0 ? b().catch((S) => {
      console.info("Local directory watcher could not resume:", S);
    }) : k(w * 0.8);
  };
  document.addEventListener("visibilitychange", m);
  try {
    await b();
  } catch (w) {
    throw d = !0, document.removeEventListener("visibilitychange", m), v(), w;
  }
  return () => {
    d || (d = !0, u(), document.removeEventListener("visibilitychange", m), v(), p(a), a = null);
  };
}
async function Xn(e, t, n) {
  const { convertFileSrc: r } = await import("./core-BGGCaPHL.js").then((i) => i.c), a = await s("open_chat_video", { path: e, size: t, sha256: n });
  return {
    url: r(a, "ams-video"),
    read: async (i, l) => new Uint8Array(await s("read_chat_video", { id: a, start: i, end: l })),
    release: () => void s("close_chat_video", { id: a }).catch(() => {
    })
  };
}
async function Zn(e, t, n, r) {
  const a = await s("chat_image", { path: e, size: t, sha256: n, id: r });
  return new Blob([a]);
}
function er(e) {
  return o() || x("local_file_preview") ? s("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function tr(e) {
  return o() ? s("local_file_icon", { path: e }) : Promise.resolve(null);
}
function nr(e, t = !1, n) {
  return s("local_file_open", { path: e, reveal: t, application: n });
}
function rr(e) {
  return s("local_file_context_menu", { path: e });
}
function ar(e, t, n = !1) {
  return s("local_file_mkdir", { parent: e, name: t, unique: n });
}
function or(e, t) {
  return s("local_file_rename", { path: e, name: t });
}
function ir(e) {
  return s("local_file_trash", { paths: e });
}
function sr(e, t, n, r = []) {
  return s("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function cr() {
  return s("local_file_operation_undo");
}
function lr() {
  return s("local_file_operation_redo");
}
function ur() {
  return s("local_file_operation_state");
}
function fr(e) {
  return s("local_file_clipboard_set", { paths: e });
}
function dr() {
  return s("local_file_clipboard_get");
}
function pr(e, t) {
  return s("local_file_transfer_scan", { id: e, paths: t });
}
function mr(e, t, n, r, a, i) {
  return s("local_file_transfer_start", {
    id: e,
    routeId: t,
    paths: n,
    destination: r,
    expectedFiles: i.files,
    targetLabel: a,
    expectedFolders: i.folders,
    expectedBytes: i.bytes
  });
}
function wr(e) {
  return s("local_file_transfer_cancel", { id: e });
}
function hr(e) {
  return s("local_file_operation_dismiss", { id: e });
}
async function yr() {
  try {
    return await s("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function vr(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function _r() {
  return o() ? s("fleet_service_profiles") : Promise.resolve({ profiles: [] });
}
function br() {
  return o() ? s("fleet_storage_local_volumes") : Promise.resolve([]);
}
function gr(e, t, n = 256) {
  return s("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function kr(e, t, n = 256) {
  return s("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function Sr(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://fleetfiles-changed", e));
}
function Er(e, t, n = 128) {
  return s("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function Tr(e) {
  return s("fleetfiles_activity", { paths: e });
}
function Pr(e, t) {
  return s("fleetfiles_storage_action", { paths: e, action: t });
}
function Ar(e) {
  return s("fleetfiles_materialize", { path: e });
}
function Cr(e, t) {
  return s("fleetfiles_restore_version", { path: e, version: t });
}
function Lr() {
  return s("fleet_storage_status");
}
function xr(e) {
  return s("fleet_storage_set_policy", { policy: e });
}
function Rr(e, t, n, r) {
  return s("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function Mr(e, t) {
  return s("fleet_storage_set_device_role", { device: e, role: t });
}
async function Dr(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://fleet-storage",
    (n) => e(n.payload.plan)
  );
}
function Or(e, t) {
  return o() ? s("files_namespace_adopt", {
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
function Nr() {
  return o() || x("files_canvas_snapshot") ? s("files_canvas_snapshot") : Promise.resolve([]);
}
function Fr() {
  return o() ? s("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function Ur() {
  return o() ? s("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function Wr(e) {
  return s("app_library_purge_tombstones", { scope: e });
}
function Br(e, t) {
  return s(t ? "app_library_apply" : "app_library_snapshot", { scope: e, mutations: t });
}
async function Vr(e) {
  if (!o()) {
    const n = (r) => e(r.detail);
    return window.addEventListener("ams-apps-changed", n), () => window.removeEventListener("ams-apps-changed", n);
  }
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://apps", (n) => e(n.payload.scope)));
}
function Ir(e) {
  return o() || x("files_canvas_apply") ? s("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function zr(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t(
    "allmystuff://files-canvas",
    (n) => e(n.payload.records)
  ));
}
async function jr() {
  if (!o()) return Wt;
  try {
    const { getVersion: e } = await import("./app-b81A3SEq.js");
    return await e();
  } catch (e) {
    return console.warn("app version unavailable:", e), null;
  }
}
async function Kr(e) {
  if (o())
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
  if (!o()) return null;
  try {
    const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
    return await r(e, t);
  } catch (r) {
    return console.warn(`backend command ${e} failed:`, r), null;
  }
}
function qr(e) {
  console.info(e), _("client_log", { line: e });
}
function Jr() {
  return _("scan_self");
}
let T;
function $r(e) {
  return !!T && !T.hasVideoTrack(e);
}
function Hr(e) {
  T = e;
}
function Gr(e, t, n, r, a, i) {
  return T ? Promise.resolve(T.connect(e, t, n, a ?? void 0, r, i ?? void 0)) : _("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: a ?? null,
    room: i ?? null
  });
}
function Yr(e, t) {
  return T ? (T.tune(e, t), Promise.resolve(null)) : _("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function Qr(e) {
  return _("route_dials", { routeId: e });
}
function Xr(e, t) {
  return _("labs_set", { on: e, feature: null });
}
function Zr(e) {
  return T ? (T.refresh(e), Promise.resolve(null)) : _("video_refresh", { routeId: e });
}
function ea(e, t, n, r) {
  return T ? (T.feedback(e, t, n, r), Promise.resolve(null)) : _("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function ta(e, t = !1) {
  return T ? (T.disconnect(e, t), Promise.resolve(null)) : _("disconnect_route", { routeId: e, closeApplication: t });
}
function na(e) {
  return _("retain_route", { routeId: e });
}
async function ra(e, t, n, r) {
  if (!o()) return null;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  return a("drive_map", { target: e, root: t, label: n, mount: r });
}
async function aa(e, t, n, r) {
  if (!o()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await a("drive_map_from", { source: e, root: t, label: n, mount: r });
}
async function oa() {
  if (!o()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return e("native_drives");
}
async function ia() {
  if (!o()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return (await e("drive_mappings")).mappings ?? [];
}
async function sa(e) {
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("drive_refresh", { mapping: e });
}
async function ca(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("drive_unmap", { mapping: e, source: t, target: n });
}
async function la(e, t, n) {
  if (!o()) return null;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return await r("folder_share_from", { source: e, path: t, label: n });
}
async function ua(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("folder_open", { source: e, folder: t, mount: n });
}
async function fa(e, t, n, r) {
  if (!o()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await a("folder_open_on", { target: e, source: t, folder: n, mount: r });
}
async function da(e, t, n, r) {
  if (!o()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await a("kvm_media_stage", { source: e, kvm: t, path: n, label: r });
}
async function pa(e) {
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("kvm_media_unmount", { kvm: e });
}
async function ma() {
  if (!o()) return null;
  const { open: e } = await import("./index-CkROt015.js"), t = await e({
    multiple: !1,
    directory: !1,
    filters: [{ name: "Bootable disk images", extensions: ["iso", "img"] }]
  });
  return typeof t == "string" ? t : null;
}
async function wa(e, t = !1) {
  if (x("claim_node")) return s("claim_node", { node: e, publicOnce: t });
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("claim_node", { node: e, publicOnce: t });
}
async function ha(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("share_grant", { person: e, node: t, grant: n });
}
async function ya(e, t) {
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("share_revoke", { person: e, grantId: t });
}
async function va(e) {
  if (x("share_stop")) return s("share_stop", { person: e });
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function _a(e) {
  !o() && !x("upgrade_node") || await s("upgrade_node", { node: e });
}
async function ba(e) {
  !o() && !x("restart_node") || await s("restart_node", { node: e });
}
async function ga() {
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function ka(e) {
  !o() && !x("restart_device") || await s("restart_device", { node: e });
}
async function Sa(e) {
  !o() && !x("refresh_node") || await s("refresh_node", e ? { node: e } : {});
}
function Ea(e, t, n = !1) {
  return o() || x("set_claimable") ? s("set_claimable", { claimable: e, publicMeshes: t, privateId: n }) : Promise.resolve(null);
}
function Ta(e) {
  return o() || x("set_public_claims") ? s("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function Pa(e, t = !1) {
  if (x("claim_via_code")) return s("claim_via_code", { code: e, publicOnce: t });
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function Aa(e, t) {
  !o() && !x("kvm_attach") || await s("kvm_attach", { node: e, target: t });
}
async function Ca(e) {
  !o() && !x("kvm_detach") || await s("kvm_detach", { node: e });
}
async function La(e, t) {
  !o() && !x("kvm_mesh_add") || await s("kvm_mesh_add", { node: e, networkId: t });
}
async function xa(e, t) {
  !o() && !x("kvm_mesh_remove") || await s("kvm_mesh_remove", { node: e, networkId: t });
}
async function Ra(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function Ma(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function Da() {
  return _("session_snapshot");
}
async function Oa(e, t, n = !1) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function Na() {
  return o() && !Bt() ? new URLSearchParams(window.location.search).get("ams-app") : null;
}
function Fa(e) {
  return s("local_client", e);
}
function Ua(e, t, n, r = !1) {
  return s("launch_app_view", { page: e, filter: t, selected: n, inline: r });
}
function Vt() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function Wa(e, t) {
  return T ? (T.input(e, t), Promise.resolve(null)) : _("send_input", { routeId: e, action: t });
}
async function Ba(e) {
  if (T) return s("clipboard_paste", { routeId: e });
  if (!o()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function Va(e, t) {
  if (T) return s("clipboard_drop", { routeId: e, files: t });
  if (!o()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function Ia(e) {
  if (!o()) return () => {
  };
  const [{ getCurrentWebview: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./webview-CqJoMSyE.js"),
    import("./window-BiBi3NFn.js")
  ]), r = await n().scaleFactor();
  return t().onDragDropEvent((a) => {
    const i = a.payload;
    if (i.type === "leave") {
      e({ type: "leave" });
      return;
    }
    const l = i.position.x / r, d = i.position.y / r;
    i.type === "over" ? e({ type: "over", x: l, y: d }) : e({ type: i.type, paths: i.paths, x: l, y: d });
  });
}
function za(e) {
  return T ? s("clipboard_pull", { routeId: e }) : _("clipboard_pull", { routeId: e });
}
function It(e, t, n) {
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
async function ja(e, t, n) {
  if (T) return T.watchVideo(e, t);
  if (!o()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((p) => p.c), { listen: a } = await import("./event-BZd9QWXi.js"), i = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let l = !1;
  const d = Ut(async () => {
    const p = await r("video_poll", { routeId: e });
    if (l || !(p instanceof ArrayBuffer)) return;
    const b = new DataView(p);
    let k = 0;
    for (; k + 4 <= p.byteLength; ) {
      const m = b.getUint32(k, !0);
      if (k += 4, m === 0 || k + m > p.byteLength) break;
      const w = It(p, k, m);
      k += m, w && t(w);
    }
  }), v = await a("allmystuff://video-ready", (p) => {
    p.payload === e && d.request();
  }), u = setInterval(d.request, 16);
  return () => {
    l = !0, d.stop(), clearInterval(u), v(), r("video_unwatch", { routeId: e, token: i }).catch(() => {
    });
  };
}
async function Ka(e, t) {
  if (T) return T.watchStatus(e, t);
  if (!o()) return () => {
  };
  const { listen: n } = await import("./event-BZd9QWXi.js"), r = await n(
    "allmystuff://video-status",
    (a) => {
      a.payload.route === e && t(a.payload);
    }
  );
  return () => r();
}
async function qa(e, t) {
  if (!o()) return () => {
  };
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://control-panel-applet",
    ({ payload: r }) => {
      r.route === e && t(r.key, r.title);
    }
  );
}
async function Ja(e, t) {
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function $a() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function Ha() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function Ga(e, t) {
  if (T) return T.sendTerminal(e, t);
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function Ya(e, t) {
  if (T) return T.watchTerminal(e, t);
  if (!o()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((p) => p.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("term_watch", { routeId: e });
  let i = !1, l = !1;
  const d = async () => {
    if (!(i || l)) {
      l = !0;
      try {
        const p = await n("term_poll", { routeId: e });
        if (i || !(p instanceof ArrayBuffer)) return;
        const b = new DataView(p);
        let k = 0;
        for (; k + 4 <= p.byteLength; ) {
          const m = b.getUint32(k, !0);
          if (k += 4, k + m > p.byteLength) break;
          m > 0 && t(new Uint8Array(p.slice(k, k + m))), k += m;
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
    i = !0, clearInterval(u), v(), n("term_unwatch", { routeId: e, token: a }).catch(() => {
    });
  };
}
async function Qa(e) {
  if (T) return T.onTermExit(e);
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function Xa(e) {
  if (T) return T.onTermResize(e);
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function Za(e) {
  return T ? (T.requestTerminalSessions(e), null) : _("terminal_sessions", { node: e });
}
async function eo(e) {
  if (T) return T.onTerminalSessions(e);
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function to(e) {
  o() && await _("open_files_window", { node: e });
}
function no() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
function ro() {
  if (typeof window > "u") return null;
  const e = new URLSearchParams(window.location.search).get("files-workspace");
  if (!e) return null;
  try {
    const t = e.replaceAll("-", "+").replaceAll("_", "/"), n = t + "=".repeat((4 - t.length % 4) % 4), r = atob(n), a = Uint8Array.from(r, (i) => i.charCodeAt(0));
    return new TextDecoder().decode(a);
  } catch {
    return null;
  }
}
function ao(e, t) {
  if (T) {
    const n = T.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return s("connect_route", { from: e, to: t, media: "generic" });
}
let de;
function oo(e) {
  de = e;
}
async function io(e, t) {
  if (de) return de.sendEvent(e, t);
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function so(e, t) {
  if (de) return de.watch(e, t);
  if (!o()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((b) => b.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("file_watch", { routeId: e }), i = new TextDecoder();
  let l = !1, d = !1;
  const v = async () => {
    if (!(l || d)) {
      d = !0;
      try {
        const b = await n("file_poll", { routeId: e });
        if (l || !(b instanceof ArrayBuffer)) return;
        const k = new DataView(b);
        let m = 0;
        for (; m + 4 <= b.byteLength; ) {
          const w = k.getUint32(m, !0);
          if (m += 4, w === 0 || m + w > b.byteLength) break;
          try {
            t(
              JSON.parse(
                i.decode(new Uint8Array(b, m, w))
              )
            );
          } catch {
          }
          m += w;
        }
      } catch {
      } finally {
        d = !1;
      }
    }
  }, u = await r("allmystuff://file-ready", (b) => {
    b.payload === e && v();
  }), p = setInterval(() => void v(), 100);
  return v(), H(() => {
    l = !0, clearInterval(p);
    const b = u();
    return n("file_unwatch", { routeId: e, token: a }).catch(() => {
    }), b;
  });
}
function co(e, t, n) {
  return s("chat_action", { payload: { action: "photo_cache", id: e, save: t, folder: n } });
}
async function lo(e, t, n, r) {
  if (!o()) throw new Error("Downloads need the desktop app");
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  return await a("file_download", { routeId: e, req: t, name: n, folder: r });
}
async function uo(e, t, n, r, a) {
  if (!o()) throw new Error("Opening a fleet file needs the desktop app");
  return s("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: a
  });
}
async function fo(e, t) {
  return o() ? s("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function po(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function mo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function wo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function ho(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function yo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function vo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function _o(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function bo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function go(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function ko(e, t) {
  return await _("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function So(e, t) {
  return _("room_set_share_peers", { tokens: e, members: t });
}
function Eo(e) {
  return _("room_unshare", { tokens: e });
}
function To(e, t) {
  return _("room_scope_set", { room: e, members: t });
}
function Po(e) {
  return _("room_scope_leave", { room: e });
}
async function Ao(e = "Share files with the call") {
  if (!o()) return [];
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
async function Co(e = "Choose a drive or folder to map") {
  if (!o()) return null;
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
async function Lo(e) {
  if (o()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function xo() {
  if (o()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function Ro(e) {
  if (o()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function Mo() {
  if (!o()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function Do(e) {
  if (!o()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function Oo() {
  return _("owned_roster");
}
async function No(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function Fo() {
  if (x("fleet_leave")) return s("fleet_leave");
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function Uo() {
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function Wo() {
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function Bo(e, t) {
  if (x("fleet_kick")) return s("fleet_kick", { device: e });
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function Vo(e) {
  return s("fleet_start", { name: e });
}
async function Io(e) {
  if (x("fleet_set_name")) return s("fleet_set_name", { name: e });
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
function zo(e) {
  return s("fleet_management", { input: e });
}
async function jo(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function Ko(e, t) {
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function qo(e, t, n, r) {
  if (!o()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await a("fleet_set_hubs", {
    ring: e,
    hubs: t,
    redundancy: n ?? null,
    code: r ?? null
  });
}
async function Jo() {
  if (!o()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
async function $o() {
  if (!o()) throw new Error("desktop app only");
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_enroll");
}
async function Ho(e) {
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function Go() {
  return s("agent_skill_integrations");
}
function Yo(e) {
  return s("agent_skill_install", { harness: e });
}
function Qo() {
  return _("machine_specs");
}
function Xo(e, t = "status", n, r) {
  return s("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function Zo(e, t) {
  if (!o()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function ei(e, t) {
  if (!o()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function ti() {
  const e = await _("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function ni(e, t, n, r) {
  if (!o()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await a("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function ri(e, t) {
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function ai(e) {
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function oi() {
  const e = await _("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function ii() {
  const e = await _("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function si() {
  await _("cec_cancel_dial");
}
async function ci(e) {
  !o() && !x("forget_node") || await s("forget_node", { node: e });
}
async function li(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function ui(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function fi(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function di(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function pi(e, t) {
  return _("cec_chat_send", { peer: e, text: t });
}
async function mi(e) {
  const t = await _("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function wi(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function hi(e, t) {
  return await _("room_send", { members: e, message: t }) ?? 0;
}
async function yi(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function vi(e) {
  o() && await s("open_room_window", { room: e });
}
function _i() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function bi(e) {
  if (!o()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function gi(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function ki() {
  if (o())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function Si(e, t) {
  if (!o() || typeof navigator > "u" || !/Macintosh|Mac OS X/.test(navigator.userAgent) || navigator.maxTouchPoints > 2)
    return !1;
  try {
    const { getCurrentWindow: n, LogicalPosition: r } = await import("./window-BiBi3NFn.js"), a = n();
    if (e) {
      await a.setFocus(), t && await a.setCursorPosition(new r(t.x, t.y)), await a.setCursorGrab(!0);
      try {
        await a.setCursorVisible(!1);
      } catch (i) {
        throw await a.setCursorGrab(!1), i;
      }
    } else
      await a.setCursorGrab(!1), await a.setCursorVisible(!0);
    return !0;
  } catch (n) {
    return console.warn(`native macOS pointer ${e ? "capture" : "release"} failed:`, n), !1;
  }
}
async function Ei() {
  if (!o()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (Vt() || jt()?.startsWith("cap:")) && _("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function zt() {
  if (!o()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function Ti(e) {
  let t = !1, n = 0;
  const r = () => {
    const a = ++n;
    zt().then(
      (i) => {
        !t && a === n && e(i);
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
async function Pi(e, t, n = "automatic", r) {
  return await _("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function Ai(e) {
  return await _("saved_console_popouts", { node: e }) ?? [];
}
function jt() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function Ci() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function Li(e, t = !1) {
  return s("open_toolbox_window", { peer: e, support: t });
}
async function xi(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return H(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const Ri = (e) => s("toolbox", { node: e, operation: { kind: "catalog" } }), Mi = (e) => s("toolbox", { node: e, operation: { kind: "health" } }), Di = () => s("toolbox", { node: "local", operation: { kind: "cached_health" } }), Oi = (e) => s("toolbox", { node: e, operation: { kind: "fix_all" } }), Ni = (e) => s("toolbox", { node: e, operation: { kind: "fix_all_status" } }), Fi = (e) => s("toolbox", { node: e, operation: { kind: "recent_events" } });
async function Ui(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const Wi = (e, t) => s("toolbox", { node: e, operation: { kind: "start", tool: t } }), Bi = (e, t) => s("toolbox", { node: e, operation: { kind: "status", run: t } });
async function Vi(e) {
  await s("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const Ii = (e, t, n, r, a) => s("toolbox", {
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
async function zi(e) {
  if (!o()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function ji() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
async function Ki(e) {
  o() && await _("open_chat_window", { peer: e });
}
function qi() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function Ji(e) {
  if (!o()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function $i(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function Hi() {
  const e = await _("site_scan");
  return Array.isArray(e) ? e : null;
}
async function Gi() {
  const e = await _("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function Yi(e) {
  if (!o()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function Qi(e, t, n = !0, r = n) {
  return _("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function Xi(e, t, n = !0) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function Zi() {
  const e = await _("site_mappings");
  return Array.isArray(e) ? e : [];
}
function es(e) {
  return _("site_remote_list", { node: e });
}
function ts(e, t) {
  return _("site_remote_set_exposed", { node: e, exposed: t });
}
async function ns(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function rs() {
  return _("update_status");
}
function as() {
  return _("component_status");
}
async function os(e) {
  if (!o()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function is(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function ss() {
  return _("update_check");
}
function cs() {
  return _("update_apply");
}
async function ls() {
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function us(e) {
  return _("update_set_prefs", { prefs: e });
}
function fs() {
  return _("update_latest_version");
}
function ds() {
  return _("service_status");
}
async function me(e) {
  if (!o())
    return {
      ok: !1,
      output: "The background service needs the desktop app"
    };
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t(e);
}
function ps() {
  return me("service_install");
}
function ms() {
  return me("service_start");
}
function ws() {
  return me("service_stop");
}
function hs() {
  return me("service_restart");
}
function ys() {
  return me("service_uninstall");
}
function vs() {
  return _("debug_logging_get");
}
async function _s(e) {
  if (!o()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function bs() {
  return _("window_behavior_get");
}
function gs(e) {
  return _("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function ks(e, t) {
  return s("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function Ss(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://auto-hide-mouse-changed", e));
}
function Es() {
  return _("autostart_get");
}
async function Ts(e) {
  if (!o()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function Ps(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function As(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function Cs(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://backend-ready", () => e()));
}
async function W(e, t) {
  return s(e, t);
}
const Ls = () => W("mesh_identity"), xs = (e) => W("mesh_identity_set_label", { label: e });
async function Rs() {
  const e = await W("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const Ms = (e, t) => s("set_performance_foreground", { foreground: e, observedAt: t }), Ds = () => s("performance_history"), Os = (e = !1) => s("performance_temperatures", { refreshCpu: e }), Ns = () => s("performance_settings"), Fs = (e) => s("set_performance_settings", { settings: e }), Us = (e) => s("performance_sampling", { patch: e });
async function Ws(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function Bs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function Vs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Is = (e = !1) => s("performance_pawnio", { install: e }), zs = (e) => s("traffic_capture", { action: e });
async function js(e) {
  if (x("on_traffic_capture")) return s("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const Ks = () => s("open_performance_window"), qs = (e) => s("resize_performance_window", { compact: e }), Js = (e) => s("open_performance_destination", { destination: e });
async function $s(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function Hs(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function Gs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Ys = (e) => W("mesh_network_add", { config: e }), Qs = (e) => W("mesh_network_update", { config: e }), Xs = (e) => W("mesh_network_remove", { network: e });
async function Zs() {
  const e = await W("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const ec = (e, t) => W("network_set_enabled", { network: e, enabled: t }), tc = (e = {}) => W("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function nc() {
  const e = await W(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function rc(e) {
  const t = await W("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const ac = (e, t, n) => W("mesh_roster_approve", { network: e, deviceId: t, label: n }), oc = (e, t) => W("mesh_roster_remove", { network: e, deviceId: t });
async function ic(e) {
  const t = await W("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function sc() {
  if (!o()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function cc(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://event",
    (n) => e(n.payload)
  );
}
const vt = "wss://myownmesh.com", _t = "stun:stun.myownmesh.com:3478", bt = "turn:turn.myownmesh.com:3478", gt = "guest", kt = "theguestpassword";
function Kt() {
  return `net_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function lc(e) {
  const t = e.signaling ?? [vt], n = e.stun ?? [_t], r = e.turn ?? [
    {
      url: bt,
      username: gt,
      credential: kt
    }
  ];
  return {
    id: Kt(),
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
async function uc(e, t) {
  if (x("mesh_network_export_file"))
    return W("mesh_network_export_file", { path: e, config: t });
  if (!o()) return null;
  const { save: n } = await import("./index-CkROt015.js"), r = await n({
    defaultPath: e,
    filters: [{ name: "AllMyStuff network settings", extensions: ["json"] }]
  });
  return r ? (await W("mesh_network_export_file", {
    path: r,
    config: t
  }), r) : null;
}
function qt(e) {
  const { type: t, sdp: n } = e;
  if (!n?.includes("msid:myownmesh video-0")) return e;
  const r = n.split(/(?=^m=)/m).map((a) => {
    if (!a.startsWith("m=video ") || !/^a=msid:myownmesh video-0\s*$/m.test(a)) return a;
    const i = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
    for (const u of a.split(/\r?\n/)) {
      const p = /^a=rtpmap:(\d+) H264\/90000\s*$/i.exec(u);
      p && i.add(p[1]);
      const b = /^a=fmtp:(\d+) (.+)/.exec(u);
      b && /(?:^|;)\s*packetization-mode=1\s*(?:;|$)/.test(b[2]) && l.add(b[1]);
    }
    const d = (u) => i.has(u) && l.has(u);
    if (![...i].some(d)) return a;
    const v = a.replace(/^a=extmap:\d+(?:\/\w+)? http:\/\/www\.ietf\.org\/id\/draft-holmer-rmcat-transport-wide-cc-extensions-01[ \t]*\r?\n/gm, "");
    return t !== "offer" ? v : v.replace(/^(m=video \S+ \S+ )(.+)/, (u, p, b) => {
      const k = b.trim().split(/\s+/);
      return p + [...k.filter(d), ...k.filter((m) => !d(m))].join(" ");
    });
  }).join("");
  return { ...e, sdp: r };
}
const X = () => ({ received: 0, sent: 0 }), oe = /* @__PURE__ */ new Map(), Ne = /* @__PURE__ */ new Set(), tt = 12e4;
let q = { status: "idle" }, Re = 0, nt;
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
  let i = oe.get(a);
  if (i || (oe.size >= 128 && oe.delete(oe.keys().next().value), i = Fe(a), oe.set(a, i)), i.totals[t][n] += r, q.status === "running" && Date.now() < q.endsAt) {
    let l = q.meshes.find((d) => d.config_id === a);
    l || (l = Fe(a), q.meshes.push(l)), l.totals[t][n] += r;
  }
}
function ge(e, t, n) {
  ae(e, t ? "presence" : "negotiation", n, 1);
}
function rt(e, t, n, r) {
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
function Jt() {
  const e = structuredClone(q);
  for (const t of Ne) t(e);
  return e;
}
function $t(e) {
  return e === "start" && q.status !== "running" && (Re = Date.now(), q = { status: "running", partial: !1, endsAt: Re + tt, meshes: [] }, nt = setInterval(() => $t(), 3e3)), q.status === "running" && (e === "stop" || Date.now() >= q.endsAt) && (clearInterval(nt), q = { status: "complete", partial: !1, elapsedMs: Math.min(tt, Date.now() - Re), meshes: q.meshes }), Jt();
}
function fc(e) {
  return Ne.add(e), () => {
    Ne.delete(e);
  };
}
function dc(e, t) {
  const n = new Map(e.map((l) => [l.network_id, l])), r = /* @__PURE__ */ new Set([...n.keys(), ...oe.keys()]), a = Array.from(r, (l) => {
    const d = oe.get(l) ?? Fe(l), v = {};
    for (const p of ["app", "control", "keepalive", "gossip", "other"])
      v[`${p}_rx`] = { bytes: d.totals[p].received }, v[`${p}_tx`] = { bytes: d.totals[p].sent };
    const u = n.get(l);
    return { config_id: l, network_id: l, label: u?.label ?? d.label, traffic: v };
  }), i = Date.now();
  return { time: i, sampledAt: i, intervalMs: t, networks: a, sample: null };
}
const at = new TextEncoder(), Ht = new TextDecoder("utf-8", { fatal: !0 }), ot = "myownmesh";
function it(e) {
  const t = e?.sdp?.match(/^a=fingerprint:(.+)$/m)?.[1].trim().toLowerCase();
  if (!t) throw new Error("The peer channel has no DTLS fingerprint.");
  return t;
}
function I(e) {
  return typeof e == "string" ? e.trim().slice(0, 96) : "";
}
function st(e) {
  if (!(typeof e?.os != "string" || typeof e.cpu != "string" || !Number.isSafeInteger(e.ram_bytes) || e.ram_bytes < 0 || !Number.isSafeInteger(e.device_count) || e.device_count < 0))
    return {
      os: I(e.os),
      cpu: I(e.cpu),
      ram_bytes: e.ram_bytes,
      device_count: e.device_count,
      product: I(e.product)
    };
}
function Gt({ core: e, mesh: t, identity: n, boot: r, peerId: a, iceServers: i, direct: l, onDevice: d, onLatency: v, onChannel: u, onMeshFrame: p, onClose: b, initiate: k = !1, governance: m = !1, denial: w }) {
  const S = fe(crypto.getRandomValues(new Uint8Array(32)));
  let E = new e.BrowserHandshake(n.id, a, S), y;
  try {
    y = new RTCPeerConnection({ iceServers: i });
  } catch (c) {
    throw E.free(), c;
  }
  const M = /* @__PURE__ */ new Map();
  function O(c, h) {
    const P = c === "video" ? "video/h264" : "audio/opus", L = globalThis.RTCRtpReceiver?.getCapabilities?.(c)?.codecs?.filter((J) => J.mimeType.toLowerCase() === P && (c !== "video" || /packetization-mode=1/.test(J.sdpFmtpLine ?? "")));
    if (!(!L?.length || !y.addTransceiver))
      try {
        const J = h ?? y.addTransceiver(c, { direction: "sendrecv" });
        h && (J.direction = "sendrecv"), J.setCodecPreferences?.(L), M.set(c, J);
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
      b();
    }
  }
  function Q(c) {
    if (A?.readyState !== "open") throw new Error("The peer channel is closed.");
    const h = at.encode(JSON.stringify(c));
    C ? Te(C.seal(h)) : A.send(h), t && rt(t, c, "sent", h.byteLength);
  }
  function Te(c) {
    for (; c && (A.send(c), !(c.byteLength < 65535)); )
      c = C.flight();
  }
  function Je() {
    g = !0;
    const c = w?.(a);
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
      const L = yt({ ...n, capabilities: P }, r);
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
    Array.isArray(c?.tags) && c.tags.includes(ut) && (ce = !0, U = c.extra?.runtime === "browser" ? "browser" : void 0, te = I(c.app_version), B = st(c.extra?.summary) ?? B, Y = I(c.extra?.summary?.os) || Y);
  }
  async function St(c) {
    if (f || typeof c != "string" && !(c instanceof ArrayBuffer)) return;
    if ((c.byteLength ?? c.length) > 65535) throw new Error("Oversize mesh packet.");
    if (C) {
      if (typeof c == "string") throw new Error("Unprotected mesh frame.");
      if (c = C.open(new Uint8Array(c)), Te(C.flight()), !g && C.ready() && Je(), !c || f) return;
    }
    const h = JSON.parse(typeof c == "string" ? c : Ht.decode(c));
    switch (t && h && rt(t, h, "received", typeof c == "string" ? at.encode(c).byteLength : c.byteLength), R && (Ee = performance.now()), h.kind) {
      case "hello": {
        if (!E) throw new Error("Unexpected hello.");
        const P = new Uint8Array(await crypto.subtle.exportKey("pkcs8", n.privateKey));
        try {
          if (f) return;
          const L = E.answer(JSON.stringify(h), it(y.localDescription), P);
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
          it(y.remoteDescription),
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
        R && h.channel === We && typeof P?.node == "string" && P.node.split("-")[0] === a ? ($e = P, ee = I(P.label) || ee, we = I(P.hostname), Y = I(P.summary?.os) || Y, ce = !0, te = I(P.version) || te, B = st(P.summary) ?? B, ne = I(P.owner) || void 0, le = I(P.fleet_name) || void 0, ie = I(P.fleet_owner) || void 0, Ve = (Array.isArray(P.capabilities) ? P.capabilities : []).filter((L) => typeof L?.id == "string" && typeof L.node == "string" && typeof L.label == "string" && typeof L.origin == "string" && L.node.split("-")[0] === a && L.id.split(":")[0].split("-")[0] === a && ["display", "input", "video", "audio"].includes(L.media) && ["source", "sink", "duplex"].includes(L.flow)), Ie = (Array.isArray(P.features) ? P.features : []).filter((L) => typeof L == "string"), Pe()) : R && h.channel === "allmystuff/control/v1" && P?.t === "profile_request" ? Le() : R && typeof h.channel == "string" && u?.(a, h.channel, h.payload);
        break;
      }
      default:
        R && p?.(a, h);
    }
  }
  function Qe(c) {
    if (A || c.label !== ot) {
      c.close();
      return;
    }
    A = c, A.binaryType = "arraybuffer", A.addEventListener("open", () => {
      try {
        Q(JSON.parse(E.hello(n.name ?? "", G, JSON.stringify(pt), m)));
      } catch {
        V();
      }
    }), A.addEventListener("message", (h) => {
      je = je.then(() => St(h.data)).catch(V);
    }), A.addEventListener("close", V), A.addEventListener("error", V);
  }
  async function Xe(c) {
    await y.setRemoteDescription(qt(c));
    for (const h of N.splice(0)) await y.addIceCandidate(h).catch(() => {
    });
  }
  async function Et(c) {
    if (!f)
      switch (c.kind) {
        case "announce":
          if (D) {
            y.signalingState === "have-local-offer" && !F && K < 2 && (F = setTimeout(() => {
              F = void 0, !(f || y.signalingState !== "have-local-offer") && (K++, l("offer", { offer_id: D, sdp: y.localDescription.sdp }));
            }, 200));
            break;
          }
          if (!k && n.id >= a) break;
          D = crypto.randomUUID(), O("video"), O("audio"), Qe(y.createDataChannel(ot)), await y.setLocalDescription(await y.createOffer()), await l("offer", { offer_id: D, sdp: y.localDescription.sdp });
          break;
        case "offer":
          if (D || typeof c.offer_id != "string") break;
          D = c.offer_id, await Xe({ type: "offer", sdp: c.sdp });
          for (const h of y.getTransceivers?.() ?? []) {
            const P = h.receiver.track.kind;
            M.has(P) || O(P, h);
          }
          await y.setLocalDescription(await y.createAnswer()), await l("answer", { offer_id: D, sdp: y.localDescription.sdp });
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
      Ke = Ke.then(() => Et(c)).catch(V);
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
function Yt({ identity: e, nearby: t, signal: n, onMessage: r, onClose: a }) {
  const i = t ? "allmystuff.local" : "127.0.0.1", l = new WebSocket("ws://" + i + ":47837/ams/local/v1");
  return new Promise((d, v) => {
    let u = !1, p = !1, b = !1;
    function k(E) {
      b || (b = !0, clearTimeout(S), l.close(), p ? a(E) : v(new Error(E)));
    }
    function m(E) {
      l.readyState !== WebSocket.OPEN || b || (l.send(JSON.stringify(E)), ge(ye, E.kind === "announce", "sent"));
    }
    const w = "Couldn't reach AMS on " + i + ". Check the discovery command and the site's local network permission.", S = setTimeout(() => k(w), 2e4);
    n.addEventListener("abort", () => k("Local discovery stopped."), { once: !0 }), l.addEventListener("close", () => k(p ? "Local discovery disconnected." : w)), l.addEventListener("error", () => k(w)), l.addEventListener("message", async (E) => {
      if (!(b || typeof E.data != "string" || E.data.length > 65536))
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
              clearTimeout(S), p = !0, d({
                announce: () => m({ kind: "announce" }),
                direct: (M, O, j) => m({ ...j, to: M, kind: O })
              });
            }
          else {
            et(y.challenge, 32), u = !0;
            const M = new TextEncoder().encode("allmystuff/local-discovery/v1|" + y.challenge + "|" + e.id), O = new Uint8Array(await crypto.subtle.sign("Ed25519", e.privateKey, M));
            b || l.send(JSON.stringify({ device: e.id, signature: fe(O) }));
          }
        } catch {
          p || k("AMS could not verify the local discovery connection.");
        }
    });
  });
}
const ue = /* @__PURE__ */ new Set();
let Qt = 0;
function Xt(e, t = Date.now, n = setTimeout, r = clearTimeout) {
  const a = [];
  let i, l = 0;
  function d() {
    for (i = void 0; a.length; ) {
      const v = t();
      if (v - a[0].at > 1e4) {
        a.shift();
        continue;
      }
      const u = l - 682 - v;
      if (u > 0) {
        i = n(d, u);
        return;
      }
      const { owner: p, data: b } = a.shift();
      l = Math.max(v, l) + 22, e(p, b);
    }
  }
  return {
    push(v, u) {
      return a.length >= 384 ? !1 : (a.push({ owner: v, data: u, at: t() }), i === void 0 && d(), !0);
    },
    remove(v) {
      for (let u = a.length - 1; u >= 0; u--)
        a[u].owner === v && a.splice(u, 1);
      a.length || (r(i), i = void 0);
    }
  };
}
function ct(e, t, n) {
  const r = new WebSocket(e), a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map(), l = Xt((v, u) => {
    if (!(!a.has(v) || r.readyState !== WebSocket.OPEN))
      try {
        r.send(u.text), v.sent(u.announce);
      } catch {
        r.close();
      }
  }), d = { url: e, device: t, ws: r, members: a, routes: i, queue: l, scoped: n ? void 0 : !1 };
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
    const [p, b] = u;
    if (p === "NOTICE") {
      for (const m of [...a]) m.message(u);
      return;
    }
    const k = i.get(b);
    if (!(!k || !["EVENT", "EOSE", "CLOSED"].includes(p))) {
      if (p === "EOSE" && k.name === "presence" && d.scoped === void 0) {
        d.scoped = u[2] === "mom-room-v1", d.scoped || ue.delete(d);
        for (const m of [...a])
          m !== k.member && (d.scoped ? m.subscribe() : m.isolate());
      }
      u[1] = k.name, k.member.message(u);
    }
  }), d;
}
function Zt({ url: e, device: t, mesh: n, shared: r, subscriptions: a, opened: i, message: l, lost: d, sent: v }) {
  let u, p = !1, b = !1;
  const k = r ? "mom/" + ++Qt + "/" : "", m = {
    mesh: n,
    message: l,
    sent: v,
    subscribe() {
      if (!b) {
        try {
          for (const w of a()) {
            const S = JSON.parse(w), E = S[1];
            p && E !== "presence" || (S[1] = k + E, u.routes.set(S[1], { member: m, name: E }), u.ws.send(JSON.stringify(S)));
          }
        } catch {
          m.close();
          return;
        }
        p || (p = !0, i(m));
      }
    },
    isolate() {
      u.members.delete(m);
      try {
        u = ct(e, t, !1), u.members.add(m);
      } catch {
        m.close();
      }
    },
    send(w) {
      b || !p || u.ws.readyState !== WebSocket.OPEN || u.queue.push(m, w) || m.close();
    },
    close() {
      if (!b) {
        b = !0, u.members.delete(m), u.queue.remove(m);
        for (const [w, S] of u.routes)
          if (S.member === m && (u.routes.delete(w), u.scoped && u.members.size && u.ws.readyState === WebSocket.OPEN))
            try {
              u.ws.send(JSON.stringify(["CLOSE", w]));
            } catch {
              u.ws.close();
            }
        (!u.members.size || p && u.scoped === void 0) && (ue.delete(u), u.ws.close()), d(m);
      }
    }
  };
  return r && (u = [...ue].find((w) => w.url === e && w.device === t && w.members.size < 8 && w.ws.readyState <= WebSocket.OPEN && ![...w.members].some((S) => S.mesh === n))), u ??= ct(e, t, r), u.members.add(m), u.scoped && u.ws.readyState === WebSocket.OPEN && queueMicrotask(m.subscribe), m;
}
const Me = () => Math.floor(Date.now() / 1e3);
async function en({
  mesh: e,
  relay: t,
  relays: n,
  deviceId: r,
  signal: a,
  onMessage: i,
  onClose: l,
  discoveryOnly: d = !1,
  onAdmitted: v,
  onRetry: u,
  hasPeers: p = () => !1
}) {
  const { BrowserVenue: b, BrowserRelayRetry: k } = await ke();
  a.throwIfAborted();
  const m = [...new Set(n?.length ? n : [t])], w = new b(e, r), S = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Set();
  let y = !1, M = !1;
  function O() {
    if (!M) {
      M = !0;
      for (const N of E) N();
      E.clear(), S.clear(), w.free();
    }
  }
  function j(N, D, F = {}) {
    if (M || !S.size) return;
    const K = w.publish(D, JSON.stringify({ ...F, kind: N, peer_id: r }), Me());
    if (K)
      for (const A of S) A.send({ text: K, announce: N === "announce" });
  }
  const G = {
    announce: () => j("announce"),
    direct: (N, D, F) => j(D, N, F)
  };
  return new Promise((N, D) => {
    let F = m.length;
    a.addEventListener("abort", () => {
      O(), D(a.reason);
    }, { once: !0 });
    for (const K of m) {
      let te = function() {
        if (M) return;
        if (clearTimeout(f), S.delete(A), A = void 0, z || (z = !0, F--), !F && !S.size && !p()) {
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
            A = Zt({
              url: K,
              device: r,
              mesh: e,
              shared: !!u && !d,
              subscriptions: () => w.subscriptions(Me(), d),
              opened(U) {
                M || A !== U || (z || (z = !0, F--), S.add(U), y || (y = !0, N(G)));
              },
              sent: (U) => ge(e, U, "sent"),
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
          const le = w.receive(JSON.stringify(U), Me());
          if (!le) return;
          const ie = JSON.parse(le);
          if (d && ie.kind !== "announce") return;
          ge(e, ie.kind === "announce", "received"), i(ie);
        }
      }, A, f, g, C, z = !1, R = !1;
      const ee = new k(e, r, K), we = () => {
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
const lt = vt, tn = [
  { urls: _t },
  { urls: bt, username: gt, credential: kt }
], nn = 12, rn = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function pc(e, t) {
  const n = e.trim().toLowerCase();
  if (n === ye) throw new Error("Use Find local devices to join the Local mesh.");
  if (!/^[a-z0-9_-]{3,64}$/.test(n))
    throw new Error("Use 3 to 64 letters, numbers, hyphens, or underscores for the mesh name.");
  let r;
  try {
    r = new URL(t.trim() || lt);
  } catch {
    throw new Error("Enter a valid venue WebSocket URL.");
  }
  const a = ["localhost", "127.0.0.1", "[::1]"].includes(r.hostname);
  if (r.protocol !== "wss:" && !(a && r.protocol === "ws:") || r.username || r.password || r.search || r.hash)
    throw new Error("Use a wss:// venue URL. Local test venues can use ws://.");
  const i = r.href === lt + "/" ? tn : [];
  return { mesh: n, relay: r.href, iceServers: i };
}
function mc(e, t, { onStatus: n, onDevices: r, onLatency: a, onChannel: i, onMeshFrame: l, onRetry: d }, { targetPeer: v, mode: u, allowPeer: p, denial: b, local: k, directPeers: m } = {}) {
  const w = new AbortController(), S = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), y = { ...t };
  wt(y.displayId, () => {
    for (const f of S.values()) f.publishPresence();
  }, w.signal);
  let M, O, j = !1, G, N;
  function D(f = "Disconnected") {
    if (!w.signal.aborted) {
      w.abort(), clearInterval(G), clearTimeout(N);
      for (const g of S.values()) g.close(!0);
      n("idle", f), r([]);
    }
  }
  function F(f) {
    const g = f.from;
    if (u === "announce" || u === "answer" && f.kind === "announce" || v && g !== v || p && !p(g)) return;
    let C = S.get(g);
    if (C?.supersededBy(f) && (C.close(), C = void 0), !C) {
      if (S.size >= nn || !["announce", "offer", "candidate"].includes(f.kind)) return;
      try {
        C = Gt({
          core: M,
          mesh: e.mesh,
          identity: y,
          boot: rn,
          peerId: g,
          iceServers: e.iceServers,
          initiate: !!(v || m?.includes(g)),
          governance: !!l,
          denial: b,
          direct: (z, R) => O.direct(g, z, R),
          onLatency: a,
          onDevice: (z) => {
            w.signal.aborted || (E.set(g, z), r(Array.from(E.values())));
          },
          onChannel: i,
          onMeshFrame: l,
          onClose: () => {
            S.delete(g), E.delete(g) && (r(Array.from(E.values())), l && !w.signal.aborted && (!p || p(g)) && !N && (N = setTimeout(() => {
              N = void 0, O?.announce();
            }, 2e3)));
          }
        });
      } catch {
        return;
      }
      S.set(g, C);
    }
    C.handle(f);
  }
  function K() {
    for (const f of m) S.has(f) || F({ kind: "announce", from: f });
  }
  function A() {
    !j && (j = !0, n("joined", "Joined " + e.mesh), w.signal.aborted) || (m ? (K(), m.length && (G ??= setInterval(K, 3e4))) : v || (O.announce(), G ??= setInterval(() => void O.announce(), 3e4)));
  }
  return n("connecting", "Opening the venue…"), ke().then((f) => {
    if (M = f, !w.signal.aborted)
      return k ? Yt({
        identity: t,
        nearby: k === "nearby",
        signal: w.signal,
        onMessage: F,
        onClose: D
      }) : en({
        ...e,
        deviceId: t.id,
        signal: w.signal,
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
    !f || w.signal.aborted || (O = f, k && A());
  }).catch((f) => D(f.message)), {
    close: D,
    rename(f) {
      if (!(w.signal.aborted || f === y.name)) {
        y.name = f;
        for (const g of S.values()) g.publishPresence();
      }
    },
    setProfile(f) {
      if (!(w.signal.aborted || Object.keys(f).every((g) => y[g] === f[g]))) {
        Object.assign(y, f);
        for (const g of S.values()) g.publishPresence();
      }
    },
    prunePeers(f) {
      for (const [g, C] of S)
        f(g) || C.close(!0);
    },
    sendMeshFrame(f, g) {
      return S.get(f)?.sendMeshFrame(g) ?? !1;
    },
    publishPresence(f, g) {
      S.get(f)?.publishPresence(g);
    },
    hasPeer(f) {
      return !w.signal.aborted && E.has(f);
    },
    isBrowser(f) {
      return E.get(f)?.runtime === "browser";
    },
    callSender(f, g) {
      return S.get(f)?.callSender(g);
    },
    receiver(f, g, C) {
      return S.get(f.split("-")[0])?.receiver(g, C);
    },
    canSendMedia(f) {
      return S.get(f)?.canSendMedia() ?? !1;
    },
    sendChannel(f, g, C) {
      return S.get(f.split("-")[0])?.sendChannel(g, C) ?? !1;
    },
    reconnectPeer(f) {
      const g = S.get(f);
      return !g || !O || w.signal.aborted ? !1 : (g.close(!0), m ? m.includes(f) && F({ kind: "announce", from: f }) : O.announce(), !0);
    },
    probe(f) {
      return S.get(f)?.ping() ?? Promise.reject(new Error("The device is offline."));
    }
  };
}
const pe = "mesh-history", an = 128;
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
async function wc({ mesh: e, relay: t, iceServers: n, relays: r }, a) {
  const i = { mesh: e, relay: t, iceServers: n, relays: r }, l = await Ue();
  let d;
  return await $("readwrite", (v) => {
    const u = v.get(pe);
    return u.onsuccess = () => {
      const p = u.result ?? l, b = Z(i), k = Be(p).filter((m) => Z(m) !== b);
      a && k.unshift(i), d = {
        enabled: k,
        active: k[0] ?? null,
        last: i,
        meshes: [i, ...p.meshes.filter((m) => Z(m) !== b)]
      }, v.put(d, pe);
    }, u;
  }), d;
}
async function hc(e) {
  const t = await Ue(), n = Z(e);
  return await $("readwrite", (r) => {
    const a = r.get(pe);
    return a.onsuccess = () => {
      const i = a.result ?? t, l = i.meshes.filter((p) => Z(p) !== n), d = Be(i).filter((p) => Z(p) !== n), v = d[0] ?? null, u = i.last && Z(i.last) !== n ? i.last : l[0];
      r.put({ enabled: d, active: v, last: u, meshes: l }, pe), r.delete(Se(e));
    }, a;
  }), Ue();
}
function Se(e) {
  return ["mesh-roster", Z(e)];
}
async function yc(e) {
  return await $("readonly", (t) => t.get(Se(e))) ?? [];
}
function on(e, t) {
  const n = [];
  for (const r of t)
    JSON.stringify(e.get(r.id)) !== JSON.stringify(r) && (e.delete(r.id), e.set(r.id, r), n.push(r));
  for (const r of e.keys()) {
    if (e.size <= an) break;
    e.delete(r);
  }
  return n;
}
function vc(e, t) {
  const n = Se(e);
  return $("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => {
      const i = new Map((a.result ?? []).map((l) => [l.id, l]));
      on(i, t), r.put(Array.from(i.values()), n);
    }, a;
  });
}
function _c(e, t) {
  const n = Se(e);
  return $("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => r.put((a.result ?? []).filter((i) => i.id !== t), n), a;
  });
}
export {
  Ps as $,
  ji as A,
  qi as B,
  vn as C,
  hn as D,
  Jo as E,
  jo as F,
  Ko as G,
  qo as H,
  Io as I,
  Vo as J,
  fi as K,
  ye as L,
  vt as M,
  wi as N,
  is as O,
  Bt as P,
  yi as Q,
  gi as R,
  bi as S,
  go as T,
  po as U,
  mo as V,
  ho as W,
  vo as X,
  _o as Y,
  bo as Z,
  wo as _,
  et as a,
  Gi as a$,
  Cs as a0,
  ns as a1,
  As as a2,
  sc as a3,
  cc as a4,
  yo as a5,
  li as a6,
  ui as a7,
  di as a8,
  $i as a9,
  Oa as aA,
  Wa as aB,
  qr as aC,
  Yr as aD,
  Xr as aE,
  Ba as aF,
  za as aG,
  Va as aH,
  na as aI,
  Ji as aJ,
  Mo as aK,
  Ja as aL,
  Za as aM,
  to as aN,
  ma as aO,
  da as aP,
  pa as aQ,
  ra as aR,
  aa as aS,
  ca as aT,
  sa as aU,
  ao as aV,
  ua as aW,
  fa as aX,
  mn as aY,
  Ro as aZ,
  Hi as a_,
  No as aa,
  Ra as ab,
  Ma as ac,
  Da as ad,
  ic as ae,
  rc as af,
  ut as ag,
  Jr as ah,
  ia as ai,
  sn as aj,
  cn as ak,
  _n as al,
  bn as am,
  ln as an,
  un as ao,
  At as ap,
  Ks as aq,
  Ua as ar,
  jn as as,
  wn as at,
  la as au,
  Co as av,
  Gr as aw,
  ta as ax,
  Pi as ay,
  gn as az,
  pc as b,
  Uo as b$,
  Zi as b0,
  Yi as b1,
  Qi as b2,
  Xi as b3,
  dn as b4,
  fn as b5,
  pn as b6,
  Xo as b7,
  Jn as b8,
  qn as b9,
  Ys as bA,
  uc as bB,
  Xs as bC,
  Zs as bD,
  ec as bE,
  tc as bF,
  Sa as bG,
  nc as bH,
  Qs as bI,
  ac as bJ,
  oc as bK,
  mi as bL,
  pi as bM,
  Li as bN,
  oi as bO,
  ti as bP,
  ii as bQ,
  ei as bR,
  Zo as bS,
  si as bT,
  ci as bU,
  ni as bV,
  ri as bW,
  ai as bX,
  Oo as bY,
  Fo as bZ,
  ga as b_,
  Aa as ba,
  Ca as bb,
  La as bc,
  xa as bd,
  Bo as be,
  es as bf,
  ts as bg,
  wa as bh,
  Ta as bi,
  Pa as bj,
  Ea as bk,
  hi as bl,
  vi as bm,
  To as bn,
  Po as bo,
  Ao as bp,
  ko as bq,
  Eo as br,
  fo as bs,
  co as bt,
  lo as bu,
  io as bv,
  So as bw,
  Ls as bx,
  Rs as by,
  xs as bz,
  ft as c,
  Kr as c$,
  Wo as c0,
  rs as c1,
  as as c2,
  Tn as c3,
  ss as c4,
  cs as c5,
  ls as c6,
  us as c7,
  ds as c8,
  ps as c9,
  $s as cA,
  Hs as cB,
  Ds as cC,
  Ms as cD,
  Os as cE,
  zo as cF,
  Kn as cG,
  Ct as cH,
  Mn as cI,
  Cn as cJ,
  On as cK,
  Nn as cL,
  so as cM,
  Dn as cN,
  Pt as cO,
  An as cP,
  kn as cQ,
  yn as cR,
  Rn as cS,
  En as cT,
  xe as cU,
  Sn as cV,
  Si as cW,
  ja as cX,
  Ei as cY,
  ki as cZ,
  Do as c_,
  ms as ca,
  ws as cb,
  hs as cc,
  ys as cd,
  vs as ce,
  _s as cf,
  bs as cg,
  gs as ch,
  Es as ci,
  Ts as cj,
  fs as ck,
  _a as cl,
  ba as cm,
  ka as cn,
  va as co,
  ha as cp,
  ya as cq,
  os as cr,
  x as cs,
  Ki as ct,
  Ws as cu,
  Vs as cv,
  Bs as cw,
  Ns as cx,
  Us as cy,
  Fs as cz,
  Z as d,
  pr as d$,
  Wr as d0,
  Br as d1,
  Vr as d2,
  Lo as d3,
  ks as d4,
  Ss as d5,
  Qr as d6,
  Ti as d7,
  Ia as d8,
  ea as d9,
  Er as dA,
  Sr as dB,
  zr as dC,
  Hn as dD,
  Nr as dE,
  ur as dF,
  yr as dG,
  vr as dH,
  nr as dI,
  wr as dJ,
  er as dK,
  Tr as dL,
  Gn as dM,
  Yn as dN,
  Pr as dO,
  Ar as dP,
  fr as dQ,
  dr as dR,
  cr as dS,
  lr as dT,
  Ir as dU,
  Or as dV,
  Qn as dW,
  ar as dX,
  ir as dY,
  sr as dZ,
  or as d_,
  Ka as da,
  Zr as db,
  xn as dc,
  $r as dd,
  Ai as de,
  Qo as df,
  Ui as dg,
  Mi as dh,
  Di as di,
  Ci as dj,
  Vi as dk,
  zi as dl,
  qa as dm,
  Ii as dn,
  xi as dp,
  Ri as dq,
  Fi as dr,
  Ni as ds,
  Bi as dt,
  Wi as du,
  Oi as dv,
  $n as dw,
  oa as dx,
  gr as dy,
  kr as dz,
  yc as e,
  rr as e0,
  mr as e1,
  Cr as e2,
  hr as e3,
  uo as e4,
  tr as e5,
  Fa as e6,
  Go as e7,
  Yo as e8,
  Dr as e9,
  Ha as eA,
  Gs as eB,
  ke as eC,
  Ue as eD,
  xt as eE,
  dc as eF,
  Fn as eG,
  Mt as eH,
  Wt as eI,
  In as eJ,
  Un as eK,
  hc as eL,
  Bn as eM,
  $t as eN,
  fc as eO,
  zn as eP,
  wc as eQ,
  Hr as eR,
  oo as eS,
  Vn as eT,
  Ze as eU,
  Wn as eV,
  Lr as ea,
  xr as eb,
  jr as ec,
  Ln as ed,
  Ho as ee,
  _r as ef,
  $o as eg,
  br as eh,
  Mr as ei,
  Rr as ej,
  Fr as ek,
  Ur as el,
  Xn as em,
  Zn as en,
  js as eo,
  zs as ep,
  Is as eq,
  Pn as er,
  qs as es,
  Js as et,
  Qa as eu,
  eo as ev,
  Xa as ew,
  Ya as ex,
  Ga as ey,
  xo as ez,
  _c as f,
  kt as g,
  gt as h,
  bt as i,
  mc as j,
  _t as k,
  Dt as l,
  on as m,
  lc as n,
  en as o,
  o as p,
  Na as q,
  vc as r,
  Ot as s,
  Vt as t,
  $ as u,
  $a as v,
  no as w,
  ro as x,
  _i as y,
  jt as z
};

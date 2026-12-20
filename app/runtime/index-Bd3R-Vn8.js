const lt = "allmystuff", an = "terminal", on = "files", sn = "camera", cn = "sites", ln = "kvm", un = "kvm_host_power", fn = "device-support-v1";
function dn(e) {
  return e.scheme === "http" || e.scheme === "https";
}
function pn(e) {
  return Number.parseInt(e.slice(e.lastIndexOf(":") + 1), 10) || 0;
}
function mn(e) {
  return e.kind === "this" || e.app === !0;
}
function wn(e, t) {
  let n = 0;
  for (const r of e)
    (r.kind === "this" ? t : r.online) && n++;
  return { online: n, total: e.length };
}
const ye = "allmystuff-local-claim-v1";
function hn(e) {
  return e.label?.trim() || e.network_id?.trim() || e.config_id || "";
}
const yn = "rooms", vn = "chat-v2";
function _n(e) {
  const t = e.hostname?.trim();
  return t && t !== e.label ? `${e.label} (${t})` : e.label;
}
const ut = {
  audio: { label: "Audio", color: "var(--m-audio)", icon: "🎙" },
  video: { label: "Video", color: "var(--m-video)", icon: "🎬" },
  display: { label: "Screen", color: "var(--m-display)", icon: "🖥" },
  input: { label: "Controls", color: "var(--m-input)", icon: "⌨️" },
  storage: { label: "Files", color: "var(--m-storage)", icon: "🗂" },
  clipboard: { label: "Clipboard", color: "var(--m-clipboard)", icon: "📋" },
  generic: { label: "Data", color: "var(--m-data)", icon: "📦" }
};
function bn(e) {
  return ut[e].color;
}
function gn(e, t) {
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
  }[e] ?? ut[t].icon;
}
function kn(e) {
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
function kt(e, t) {
  const n = (o) => {
    const l = o.indexOf("-"), d = (l >= 0 ? o.slice(0, l) : o).split(".").slice(0, 3).map((v) => Number.parseInt(v, 10) || 0);
    for (; d.length < 3; ) d.push(0);
    return { core: d, pre: l >= 0 ? o.slice(l + 1) : "" };
  }, r = n(e), a = n(t);
  for (let o = 0; o < 3; o += 1)
    if (r.core[o] !== a.core[o]) return r.core[o] < a.core[o] ? -1 : 1;
  return r.pre === a.pre ? 0 : r.pre === "" ? 1 : a.pre === "" || r.pre < a.pre ? -1 : 1;
}
function Sn(e, t) {
  return !e || !t ? !1 : kt(e, t) < 0;
}
function En(e, t) {
  if (e === null) return "—";
  if (!t || t < 0) return Le(e);
  const n = Le(e), r = Le(t), a = r.slice(r.indexOf(" ")), o = e / t * 100, l = o > 0 && o < 1 ? "<1" : String(Math.round(o));
  return (n.endsWith(a) ? n.slice(0, -a.length) : n) + "/" + r + " · " + l + "%";
}
function Le(e) {
  if (!e) return "0 B";
  const t = ["B", "KB", "MB", "GB", "TB", "PB"];
  let n = e, r = 0;
  for (; n >= 1024 && r < t.length - 1; )
    n /= 1024, r += 1;
  return `${n >= 100 || r === 0 ? Math.round(n) : n.toFixed(1)} ${t[r]}`;
}
const St = {
  PCs: { desktop: "Desktop", wide: "Ultrawide", dual: "Dual displays", tower: "PC tower", imac: "All-in-one" },
  Laptops: { laptop: "Laptop", pro: "Notebook Pro", gaming: "Gaming laptop", tent: "Convertible", book: "Netbook" },
  Servers: { server: "Server", rack: "Rack mount", nas: "Storage array", cluster: "Cluster", cloud: "Cloud server" },
  Phones: { phone: "Phone", android: "Android", fold: "Foldable", tablet: "Tablet", flip: "Flip phone" },
  KVMs: { kvm: "KVM", go: "KVM Go", cube: "KVM Cube", kvmlcd: "KVM Pro", switcher: "KVM switch" },
  Other: { pi: "Pi", browser: "Browser", camera: "Camera", router: "Router", tv: "TV" }
}, Tn = ["#26bde5", "#9b75ef", "#ed569e", "#fe9271", "#ebbd4d", "#5ed18f", "#30cebb", "#7998ff", "#9ba7c2", "#484962"];
function Pn(e) {
  try {
    return Et(JSON.parse(e ?? "null"));
  } catch {
    return;
  }
}
function Et(e) {
  const t = e, n = t?.icon;
  if (typeof n != "string" || !Object.values(St).some((o) => Object.hasOwn(o, n))) return;
  const r = (o) => typeof o == "string" && /^#[0-9a-f]{6}$/i.test(o) ? o : void 0, a = r(t?.color);
  return { icon: n, color: a, trim: a && r(t?.trim) };
}
function Tt(e = globalThis.navigator) {
  if (!e) return "Browser";
  const t = e.userAgent;
  return /iPad|Tablet/i.test(t) || e.platform === "MacIntel" && e.maxTouchPoints > 1 || /Android/i.test(t) && !/Mobile/i.test(t) ? "Tablet" : /iPhone|iPod|Mobile/i.test(t) ? "Phone" : "Browser";
}
function Cn(e = "", t = "", n = "") {
  const r = /^browser\b/i.test(e);
  return /\b(iOS|iPadOS|Android|iPhone|iPad|phone|tablet)\b/i.test(e + " " + t) || r && !t && /phone|ipad|tablet/i.test(n) ? "Phones" : r ? "Browsers" : "Computers";
}
function An(e) {
  return [e.control && "Mouse & keyboard", e.audio && "Audio", e.clipboard && "Clipboard"].filter(Boolean).join(" · ");
}
function Ln(e = "") {
  return e.replace(/^windows\b/i, "Windows");
}
function xn(e, t) {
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
const ft = [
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
], Rn = Object.fromEntries(ft), Pt = ft.map(([e]) => e);
function Mn(e, t, n, r) {
  const a = { refresh: e };
  for (const [o, l] of Object.entries(n))
    l && (a[o] = e);
  return t && (a.media = a.power = t, r && (a.remote = t)), a;
}
function Dn(e, t, n) {
  const r = Pt.filter((o) => e[o]), a = n ? 0 : Math.max(0, Math.floor((t + 2) / 24));
  return { visible: r.slice(0, a), overflow: r.slice(a) };
}
function Ct() {
  return typeof document > "u" ? "" : document.documentElement.dataset.amsBuild ?? "";
}
function At(e) {
  const t = /<meta name="ams-build" content="((\d+\.\d+\.\d+(?:-[\w.-]+)?)\+[a-f0-9]{16})">/.exec(e);
  if (!t) throw new Error("Couldn’t verify the browser update. Try again later.");
  return { id: t[1], version: t[2] };
}
async function Lt(e) {
  const t = new URL("app/", document.baseURI);
  t.searchParams.set("ams-refresh", String(Date.now()));
  const n = await fetch(t, { cache: "no-store", redirect: "error", signal: e });
  if (!n.ok) throw new Error("Couldn’t reach the browser app. Check your connection.");
  return At(await n.text());
}
async function Nn(e) {
  if (await Lt(e), e?.aborted) return;
  const t = new URL(location.href);
  t.searchParams.set("ams-refresh", String(Date.now())), location.replace(t);
}
function On(e) {
  const t = new URL(location.href);
  t.searchParams.has("ams-refresh") && (t.searchParams.delete("ams-refresh"), history.replaceState(history.state, "", t));
  let n = 0;
  const r = () => {
    document.hidden || Date.now() - n < 6e4 || (n = Date.now(), e());
  };
  document.addEventListener("visibilitychange", r), window.addEventListener("pageshow", r), window.addEventListener("online", r), setInterval(r, 60 * 6e4), r();
}
async function xt(e) {
  const t = new URL(e.href.replace(/\.js$/, "_bg.wasm")), n = Ct();
  n && (e.search = t.search = "?build=" + n);
  const r = await import(
    /* @vite-ignore */
    e.href
  );
  return await r.default({ module_or_path: t }), r;
}
const dt = "allmystuff/presence/v1", Rt = {
  tags: [lt],
  extra: { runtime: "browser" }
}, ve = /* @__PURE__ */ new Map(), pt = new EventTarget();
function Fn(e, t) {
  JSON.stringify(ve.get(e)) !== JSON.stringify(t ?? void 0) && (t ? ve.set(e, { icon: t.icon, color: t.color, trim: t.trim }) : ve.delete(e), pt.dispatchEvent(new Event(e)));
}
function Mt(e, t, n) {
  pt.addEventListener(e, t, { signal: n });
}
let he, mt;
function Ue() {
  if (!he) {
    const e = new URL(
      /* @vite-ignore */
      "./ams-browser-core.js",
      import.meta.url
    );
    he = xt(e).then((t) => (mt = t.browser_profile, t)).catch((t) => {
      throw he = void 0, t;
    });
  }
  return he;
}
function Dt(e, t) {
  const n = mt?.(e.displayId, e.name, t, Date.now(), JSON.stringify({
    capabilities: e.capabilities ?? [],
    claimable: e.claimable ?? !1,
    owner: e.owner,
    fleet_id: e.fleetId,
    fleet_name: e.fleetName
  }));
  if (!n) throw new Error("Could not generate the browser device profile.");
  const r = JSON.parse(n);
  return r.summary.product = Tt(), r.art = ve.get(e.displayId), e.chatFleet && (r.chat_fleet = e.chatFleet), { kind: "channel", channel: dt, payload: r };
}
const Nt = "allmystuff-browser", Me = "identity", be = "current", De = "abcdefghijklmnopqrstuvwxyz234567";
function fe(e) {
  let t = 0, n = 0, r = "";
  for (const a of e)
    for (n = n << 8 | a, t += 8; t >= 5; )
      t -= 5, r += De[n >>> t & 31];
  return t && (r += De[n << 5 - t & 31]), r;
}
function Ot() {
  return new Promise((e, t) => {
    const n = indexedDB.open(Nt, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(Me), n.onerror = () => t(n.error), n.onsuccess = () => e(n.result);
  });
}
async function $(e, t) {
  const n = await Ot();
  try {
    return await new Promise((r, a) => {
      const o = n.transaction(Me, e), l = t(o.objectStore(Me));
      o.oncomplete = () => r(l.result), o.onabort = () => a(l.error ?? o.error);
    });
  } finally {
    n.close();
  }
}
function Xe() {
  return $("readonly", (e) => e.get(be));
}
async function Un(e) {
  const t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey)), n = fe(t), r = await Ue();
  return { name: e.name, id: n, displayId: r.mesh_display_id(n) };
}
function Wn(e, { keepSuggested: t = !1 } = {}) {
  const n = e.trim();
  if (!n || n.length > 64) throw new Error("Enter a device name of up to 64 characters.");
  return $("readwrite", (r) => {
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
async function Bn(e, { suggested: t = !1 } = {}) {
  const n = await Xe();
  if (n) return n;
  const { publicKey: r, privateKey: a } = await crypto.subtle.generateKey("Ed25519", !0, ["sign", "verify"]), o = { name: e, publicKey: r, privateKey: a, suggested: t };
  try {
    return await $("readwrite", (l) => l.add(o, be)), o;
  } catch (l) {
    if (l?.name !== "ConstraintError") throw l;
    const d = await Xe();
    if (!d) throw l;
    return d;
  }
}
function Ze(e, t) {
  if (typeof e != "string" || e.length !== Math.ceil(t * 8 / 5))
    throw new Error("Invalid MyOwnMesh key.");
  const n = new Uint8Array(t);
  let r = 0, a = 0, o = 0;
  for (const l of e) {
    const d = De.indexOf(l);
    if (d === -1) throw new Error("Invalid MyOwnMesh key.");
    a = a << 5 | d, r += 5, r >= 8 && (r -= 8, n[o++] = a >>> r & 255);
  }
  if (fe(n) !== e) throw new Error("Invalid MyOwnMesh key.");
  return n;
}
function Ft(e) {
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
function In(e) {
  _e = e;
}
function x(e) {
  return _e && Object.hasOwn(_e, e) ? _e[e] : void 0;
}
function G(e, t = (n) => {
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
const Ut = "0.5.17";
async function Vn(e) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((r) => r.c), n = x("sharing_connection");
  return n ? await n({ payload: e }) : t("sharing_connection", { payload: e });
}
function zn(e) {
  return s("sharing_connection", { payload: { action: "device_style", ...e } });
}
async function jn() {
  return await _("host_wifi_scan", {}) ?? { supported: !1, current: null, networks: [], note: null };
}
async function Kn(e, t, n) {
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
function qn() {
  if (typeof navigator > "u") return !1;
  const e = navigator.userAgent;
  return /Android|iPhone|iPad|iPod/i.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 2;
}
function Jn() {
  return i() ? s("local_file_mapped_drives") : Promise.resolve([]);
}
async function s(e, t = {}) {
  const n = x(e);
  if (n) return await n(t);
  if (!i()) throw new Error("this action needs the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return r(e, t);
}
function $n() {
  return i() || x("local_file_locations") ? s("local_file_locations") : Promise.resolve([
    { id: "home", label: "Home", path: "/Users/you", kind: "favorite" },
    { id: "desktop", label: "Desktop", path: "/Users/you/Desktop", kind: "favorite" },
    { id: "documents", label: "Documents", path: "/Users/you/Documents", kind: "favorite" },
    { id: "downloads", label: "Downloads", path: "/Users/you/Downloads", kind: "favorite" }
  ]);
}
function Hn() {
  return s("fleetfiles_local_desktop");
}
function Gn(e, t) {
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
async function Yn(e, t) {
  if (!i()) return () => {
  };
  const [{ listen: n }, { invoke: r }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./core-BGGCaPHL.js").then((w) => w.c)
  ]);
  let a = null, o = 0, l = null, d = !1;
  const v = G(await n(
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
    a = S.token, o = Date.now() + S.leaseMs, p(w), k(S.leaseMs * 0.8);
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
    const w = o - Date.now();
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
async function Qn(e, t, n) {
  const { convertFileSrc: r } = await import("./core-BGGCaPHL.js").then((o) => o.c), a = await s("open_chat_video", { path: e, size: t, sha256: n });
  return {
    url: r(a, "ams-video"),
    read: async (o, l) => new Uint8Array(await s("read_chat_video", { id: a, start: o, end: l })),
    release: () => void s("close_chat_video", { id: a }).catch(() => {
    })
  };
}
async function Xn(e, t, n, r) {
  const a = await s("chat_image", { path: e, size: t, sha256: n, id: r });
  return new Blob([a]);
}
function Zn(e) {
  return i() || x("local_file_preview") ? s("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function er(e) {
  return i() ? s("local_file_icon", { path: e }) : Promise.resolve(null);
}
function tr(e, t = !1, n) {
  return s("local_file_open", { path: e, reveal: t, application: n });
}
function nr(e) {
  return s("local_file_context_menu", { path: e });
}
function rr(e, t, n = !1) {
  return s("local_file_mkdir", { parent: e, name: t, unique: n });
}
function ar(e, t) {
  return s("local_file_rename", { path: e, name: t });
}
function or(e) {
  return s("local_file_trash", { paths: e });
}
function ir(e, t, n, r = []) {
  return s("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function sr() {
  return s("local_file_operation_undo");
}
function cr() {
  return s("local_file_operation_redo");
}
function lr() {
  return s("local_file_operation_state");
}
function ur(e) {
  return s("local_file_clipboard_set", { paths: e });
}
function fr() {
  return s("local_file_clipboard_get");
}
function dr(e, t) {
  return s("local_file_transfer_scan", { id: e, paths: t });
}
function pr(e, t, n, r, a, o) {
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
function mr(e) {
  return s("local_file_transfer_cancel", { id: e });
}
function wr(e) {
  return s("local_file_operation_dismiss", { id: e });
}
async function hr() {
  try {
    return await s("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function yr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return G(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function vr() {
  return i() ? s("fleet_service_profiles") : Promise.resolve({ profiles: [] });
}
function _r() {
  return i() ? s("fleet_storage_local_volumes") : Promise.resolve([]);
}
function br(e, t, n = 256) {
  return s("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function gr(e, t, n = 256) {
  return s("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function kr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return G(await t("allmystuff://fleetfiles-changed", e));
}
function Sr(e, t, n = 128) {
  return s("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function Er(e) {
  return s("fleetfiles_activity", { paths: e });
}
function Tr(e, t) {
  return s("fleetfiles_storage_action", { paths: e, action: t });
}
function Pr(e) {
  return s("fleetfiles_materialize", { path: e });
}
function Cr(e, t) {
  return s("fleetfiles_restore_version", { path: e, version: t });
}
function Ar() {
  return s("fleet_storage_status");
}
function Lr(e) {
  return s("fleet_storage_set_policy", { policy: e });
}
function xr(e, t, n, r) {
  return s("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function Rr(e, t) {
  return s("fleet_storage_set_device_role", { device: e, role: t });
}
async function Mr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://fleet-storage",
    (n) => e(n.payload.plan)
  );
}
function Dr(e, t) {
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
function Nr() {
  return i() || x("files_canvas_snapshot") ? s("files_canvas_snapshot") : Promise.resolve([]);
}
function Or() {
  return i() ? s("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function Fr() {
  return i() ? s("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function Ur(e) {
  return i() || x("files_canvas_apply") ? s("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function Wr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return G(await t(
    "allmystuff://files-canvas",
    (n) => e(n.payload.records)
  ));
}
async function Br() {
  if (!i()) return Ut;
  try {
    const { getVersion: e } = await import("./app-b81A3SEq.js");
    return await e();
  } catch (e) {
    return console.warn("app version unavailable:", e), null;
  }
}
async function Ir(e) {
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
function Vr(e) {
  console.info(e), _("client_log", { line: e });
}
function zr() {
  return _("scan_self");
}
let T;
function jr(e) {
  return !!T && !T.hasVideoTrack(e);
}
function Kr(e) {
  T = e;
}
function qr(e, t, n, r, a, o) {
  return T ? Promise.resolve(T.connect(e, t, n, a ?? void 0, r, o ?? void 0)) : _("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: a ?? null,
    room: o ?? null
  });
}
function Jr(e, t) {
  return T ? (T.tune(e, t), Promise.resolve(null)) : _("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function $r(e) {
  return _("route_dials", { routeId: e });
}
function Hr(e, t) {
  return _("labs_set", { on: e, feature: null });
}
function Gr(e) {
  return T ? (T.refresh(e), Promise.resolve(null)) : _("video_refresh", { routeId: e });
}
function Yr(e, t, n, r) {
  return T ? (T.feedback(e, t, n, r), Promise.resolve(null)) : _("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function Qr(e, t = !1) {
  return T ? (T.disconnect(e, t), Promise.resolve(null)) : _("disconnect_route", { routeId: e, closeApplication: t });
}
function Xr(e) {
  return _("retain_route", { routeId: e });
}
async function Zr(e, t, n, r) {
  if (!i()) return null;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return a("drive_map", { target: e, root: t, label: n, mount: r });
}
async function ea(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("drive_map_from", { source: e, root: t, label: n, mount: r });
}
async function ta() {
  if (!i()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return e("native_drives");
}
async function na() {
  if (!i()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return (await e("drive_mappings")).mappings ?? [];
}
async function ra(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("drive_refresh", { mapping: e });
}
async function aa(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("drive_unmap", { mapping: e, source: t, target: n });
}
async function oa(e, t, n) {
  if (!i()) return null;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return await r("folder_share_from", { source: e, path: t, label: n });
}
async function ia(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("folder_open", { source: e, folder: t, mount: n });
}
async function sa(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("folder_open_on", { target: e, source: t, folder: n, mount: r });
}
async function ca(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("kvm_media_stage", { source: e, kvm: t, path: n, label: r });
}
async function la(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("kvm_media_unmount", { kvm: e });
}
async function ua() {
  if (!i()) return null;
  const { open: e } = await import("./index-CkROt015.js"), t = await e({
    multiple: !1,
    directory: !1,
    filters: [{ name: "Bootable disk images", extensions: ["iso", "img"] }]
  });
  return typeof t == "string" ? t : null;
}
async function fa(e, t = !1) {
  if (x("claim_node")) return s("claim_node", { node: e, publicOnce: t });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("claim_node", { node: e, publicOnce: t });
}
async function da(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("share_grant", { person: e, node: t, grant: n });
}
async function pa(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("share_revoke", { person: e, grantId: t });
}
async function ma(e) {
  if (x("share_stop")) return s("share_stop", { person: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function wa(e) {
  !i() && !x("upgrade_node") || await s("upgrade_node", { node: e });
}
async function ha(e) {
  !i() && !x("restart_node") || await s("restart_node", { node: e });
}
async function ya() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function va(e) {
  !i() && !x("restart_device") || await s("restart_device", { node: e });
}
async function _a(e) {
  !i() && !x("refresh_node") || await s("refresh_node", e ? { node: e } : {});
}
function ba(e, t, n = !1) {
  return i() || x("set_claimable") ? s("set_claimable", { claimable: e, publicMeshes: t, privateId: n }) : Promise.resolve(null);
}
function ga(e) {
  return i() || x("set_public_claims") ? s("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function ka(e, t = !1) {
  if (x("claim_via_code")) return s("claim_via_code", { code: e, publicOnce: t });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function Sa(e, t) {
  !i() && !x("kvm_attach") || await s("kvm_attach", { node: e, target: t });
}
async function Ea(e) {
  !i() && !x("kvm_detach") || await s("kvm_detach", { node: e });
}
async function Ta(e, t) {
  !i() && !x("kvm_mesh_add") || await s("kvm_mesh_add", { node: e, networkId: t });
}
async function Pa(e, t) {
  !i() && !x("kvm_mesh_remove") || await s("kvm_mesh_remove", { node: e, networkId: t });
}
async function Ca(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function Aa(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function La() {
  return _("session_snapshot");
}
async function xa(e, t, n = !1) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function Wt() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function Ra(e, t) {
  return T ? (T.input(e, t), Promise.resolve(null)) : _("send_input", { routeId: e, action: t });
}
async function Ma(e) {
  if (T) return s("clipboard_paste", { routeId: e });
  if (!i()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function Da(e, t) {
  if (T) return s("clipboard_drop", { routeId: e, files: t });
  if (!i()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function Na(e) {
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
function Oa(e) {
  return T ? s("clipboard_pull", { routeId: e }) : _("clipboard_pull", { routeId: e });
}
function Bt(e, t, n) {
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
async function Fa(e, t, n) {
  if (T) return T.watchVideo(e, t);
  if (!i()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((p) => p.c), { listen: a } = await import("./event-BZd9QWXi.js"), o = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let l = !1;
  const d = Ft(async () => {
    const p = await r("video_poll", { routeId: e });
    if (l || !(p instanceof ArrayBuffer)) return;
    const b = new DataView(p);
    let k = 0;
    for (; k + 4 <= p.byteLength; ) {
      const m = b.getUint32(k, !0);
      if (k += 4, m === 0 || k + m > p.byteLength) break;
      const w = Bt(p, k, m);
      k += m, w && t(w);
    }
  }), v = await a("allmystuff://video-ready", (p) => {
    p.payload === e && d.request();
  }), u = setInterval(d.request, 16);
  return () => {
    l = !0, d.stop(), clearInterval(u), v(), r("video_unwatch", { routeId: e, token: o }).catch(() => {
    });
  };
}
async function Ua(e, t) {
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
async function Wa(e, t) {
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
async function Ba(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function Ia() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function Va() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function za(e, t) {
  if (T) return T.sendTerminal(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function ja(e, t) {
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
    o = !0, clearInterval(u), v(), n("term_unwatch", { routeId: e, token: a }).catch(() => {
    });
  };
}
async function Ka(e) {
  if (T) return T.onTermExit(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function qa(e) {
  if (T) return T.onTermResize(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function Ja(e) {
  return T ? (T.requestTerminalSessions(e), null) : _("terminal_sessions", { node: e });
}
async function $a(e) {
  if (T) return T.onTerminalSessions(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function Ha(e) {
  i() && await _("open_files_window", { node: e });
}
function Ga() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
function Ya() {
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
function Qa(e, t) {
  if (T) {
    const n = T.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return s("connect_route", { from: e, to: t, media: "generic" });
}
let de;
function Xa(e) {
  de = e;
}
async function Za(e, t) {
  if (de) return de.sendEvent(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function eo(e, t) {
  if (de) return de.watch(e, t);
  if (!i()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((b) => b.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("file_watch", { routeId: e }), o = new TextDecoder();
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
                o.decode(new Uint8Array(b, m, w))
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
  return v(), G(() => {
    l = !0, clearInterval(p);
    const b = u();
    return n("file_unwatch", { routeId: e, token: a }).catch(() => {
    }), b;
  });
}
function to(e, t, n) {
  return s("chat_action", { payload: { action: "photo_cache", id: e, save: t, folder: n } });
}
async function no(e, t, n, r) {
  if (!i()) throw new Error("Downloads need the desktop app");
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await a("file_download", { routeId: e, req: t, name: n, folder: r });
}
async function ro(e, t, n, r, a) {
  if (!i()) throw new Error("Opening a fleet file needs the desktop app");
  return s("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: a
  });
}
async function ao(e, t) {
  return i() ? s("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function oo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return G(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function io(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function so(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function co(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function lo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function uo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function fo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function po(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function mo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function wo(e, t) {
  return await _("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function ho(e, t) {
  return _("room_set_share_peers", { tokens: e, members: t });
}
function yo(e) {
  return _("room_unshare", { tokens: e });
}
function vo(e, t) {
  return _("room_scope_set", { room: e, members: t });
}
function _o(e) {
  return _("room_scope_leave", { room: e });
}
async function bo(e = "Share files with the call") {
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
async function go(e = "Choose a drive or folder to map") {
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
async function ko(e) {
  if (i()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function So() {
  if (i()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function Eo(e) {
  if (i()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function To() {
  if (!i()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function Po(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function Co() {
  return _("owned_roster");
}
async function Ao(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function Lo() {
  if (x("fleet_leave")) return s("fleet_leave");
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function xo() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function Ro() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function Mo(e, t) {
  if (x("fleet_kick")) return s("fleet_kick", { device: e });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function Do(e) {
  return s("fleet_start", { name: e });
}
async function No(e) {
  if (x("fleet_set_name")) return s("fleet_set_name", { name: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
function Oo(e) {
  return s("fleet_management", { input: e });
}
async function Fo(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function Uo(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function Wo(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("fleet_set_hubs", {
    ring: e,
    hubs: t,
    redundancy: n ?? null,
    code: r ?? null
  });
}
async function Bo() {
  if (!i()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
async function Io() {
  if (!i()) throw new Error("desktop app only");
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_enroll");
}
async function Vo(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function zo() {
  return s("agent_skill_integrations");
}
function jo(e) {
  return s("agent_skill_install", { harness: e });
}
function Ko() {
  return _("machine_specs");
}
function qo(e, t = "status", n, r) {
  return s("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function Jo(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function $o(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function Ho() {
  const e = await _("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function Go(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function Yo(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function Qo(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function Xo() {
  const e = await _("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function Zo() {
  const e = await _("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function ei() {
  await _("cec_cancel_dial");
}
async function ti(e) {
  !i() && !x("forget_node") || await s("forget_node", { node: e });
}
async function ni(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function ri(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function ai(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function oi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function ii(e, t) {
  return _("cec_chat_send", { peer: e, text: t });
}
async function si(e) {
  const t = await _("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function ci(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function li(e, t) {
  return await _("room_send", { members: e, message: t }) ?? 0;
}
async function ui(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function fi(e) {
  i() && await s("open_room_window", { room: e });
}
function di() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function pi(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function mi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function wi() {
  if (i())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function hi(e, t) {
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
async function yi() {
  if (!i()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (Wt() || Vt()?.startsWith("cap:")) && _("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function It() {
  if (!i()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function vi(e) {
  let t = !1, n = 0;
  const r = () => {
    const a = ++n;
    It().then(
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
async function _i(e, t, n = "automatic", r) {
  return await _("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function bi(e) {
  return await _("saved_console_popouts", { node: e }) ?? [];
}
function Vt() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function gi() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function ki(e, t = !1) {
  return s("open_toolbox_window", { peer: e, support: t });
}
async function Si(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return G(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const Ei = (e) => s("toolbox", { node: e, operation: { kind: "catalog" } }), Ti = (e) => s("toolbox", { node: e, operation: { kind: "health" } }), Pi = () => s("toolbox", { node: "local", operation: { kind: "cached_health" } }), Ci = (e) => s("toolbox", { node: e, operation: { kind: "fix_all" } }), Ai = (e) => s("toolbox", { node: e, operation: { kind: "fix_all_status" } }), Li = (e) => s("toolbox", { node: e, operation: { kind: "recent_events" } });
async function xi(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const Ri = (e, t) => s("toolbox", { node: e, operation: { kind: "start", tool: t } }), Mi = (e, t) => s("toolbox", { node: e, operation: { kind: "status", run: t } });
async function Di(e) {
  await s("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const Ni = (e, t, n, r, a) => s("toolbox", {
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
async function Oi(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function Fi() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
async function Ui(e) {
  i() && await _("open_chat_window", { peer: e });
}
function Wi() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function Bi(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function Ii(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function Vi() {
  const e = await _("site_scan");
  return Array.isArray(e) ? e : null;
}
async function zi() {
  const e = await _("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function ji(e) {
  if (!i()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function Ki(e, t, n = !0, r = n) {
  return _("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function qi(e, t, n = !0) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function Ji() {
  const e = await _("site_mappings");
  return Array.isArray(e) ? e : [];
}
function $i(e) {
  return _("site_remote_list", { node: e });
}
function Hi(e, t) {
  return _("site_remote_set_exposed", { node: e, exposed: t });
}
async function Gi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function Yi() {
  return _("update_status");
}
function Qi() {
  return _("component_status");
}
async function Xi(e) {
  if (!i()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function Zi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function es() {
  return _("update_check");
}
function ts() {
  return _("update_apply");
}
async function ns() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function rs(e) {
  return _("update_set_prefs", { prefs: e });
}
function as() {
  return _("update_latest_version");
}
function os() {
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
function is() {
  return me("service_install");
}
function ss() {
  return me("service_start");
}
function cs() {
  return me("service_stop");
}
function ls() {
  return me("service_restart");
}
function us() {
  return me("service_uninstall");
}
function fs() {
  return _("debug_logging_get");
}
async function ds(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function ps() {
  return _("window_behavior_get");
}
function ms(e) {
  return _("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function ws(e, t) {
  return s("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function hs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return G(await t("allmystuff://auto-hide-mouse-changed", e));
}
function ys() {
  return _("autostart_get");
}
async function vs(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function _s(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function bs(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function gs(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return G(await t("allmystuff://backend-ready", () => e()));
}
async function W(e, t) {
  return s(e, t);
}
const ks = () => W("mesh_identity"), Ss = (e) => W("mesh_identity_set_label", { label: e });
async function Es() {
  const e = await W("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const Ts = (e, t) => s("set_performance_foreground", { foreground: e, observedAt: t }), Ps = () => s("performance_history"), Cs = (e = !1) => s("performance_temperatures", { refreshCpu: e }), As = () => s("performance_settings"), Ls = (e) => s("set_performance_settings", { settings: e }), xs = (e) => s("performance_sampling", { patch: e });
async function Rs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function Ms(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function Ds(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Ns = (e = !1) => s("performance_pawnio", { install: e }), Os = (e) => s("traffic_capture", { action: e });
async function Fs(e) {
  if (x("on_traffic_capture")) return s("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const Us = () => s("open_performance_window"), Ws = (e) => s("resize_performance_window", { compact: e }), Bs = (e) => s("open_performance_destination", { destination: e });
async function Is(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function Vs(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function zs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const js = (e) => W("mesh_network_add", { config: e }), Ks = (e) => W("mesh_network_update", { config: e }), qs = (e) => W("mesh_network_remove", { network: e });
async function Js() {
  const e = await W("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const $s = (e, t) => W("network_set_enabled", { network: e, enabled: t }), Hs = (e = {}) => W("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function Gs() {
  const e = await W(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function Ys(e) {
  const t = await W("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const Qs = (e, t, n) => W("mesh_roster_approve", { network: e, deviceId: t, label: n }), Xs = (e, t) => W("mesh_roster_remove", { network: e, deviceId: t });
async function Zs(e) {
  const t = await W("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function ec() {
  if (!i()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function tc(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://event",
    (n) => e(n.payload)
  );
}
const wt = "wss://myownmesh.com", ht = "stun:stun.myownmesh.com:3478", yt = "turn:turn.myownmesh.com:3478", vt = "guest", _t = "theguestpassword";
function zt() {
  return `net_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function nc(e) {
  const t = e.signaling ?? [wt], n = e.stun ?? [ht], r = e.turn ?? [
    {
      url: yt,
      username: vt,
      credential: _t
    }
  ];
  return {
    id: zt(),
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
async function rc(e, t) {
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
function jt(e) {
  const { type: t, sdp: n } = e;
  if (!n?.includes("msid:myownmesh video-0")) return e;
  const r = n.split(/(?=^m=)/m).map((a) => {
    if (!a.startsWith("m=video ") || !/^a=msid:myownmesh video-0\s*$/m.test(a)) return a;
    const o = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
    for (const u of a.split(/\r?\n/)) {
      const p = /^a=rtpmap:(\d+) H264\/90000\s*$/i.exec(u);
      p && o.add(p[1]);
      const b = /^a=fmtp:(\d+) (.+)/.exec(u);
      b && /(?:^|;)\s*packetization-mode=1\s*(?:;|$)/.test(b[2]) && l.add(b[1]);
    }
    const d = (u) => o.has(u) && l.has(u);
    if (![...o].some(d)) return a;
    const v = a.replace(/^a=extmap:\d+(?:\/\w+)? http:\/\/www\.ietf\.org\/id\/draft-holmer-rmcat-transport-wide-cc-extensions-01[ \t]*\r?\n/gm, "");
    return t !== "offer" ? v : v.replace(/^(m=video \S+ \S+ )(.+)/, (u, p, b) => {
      const k = b.trim().split(/\s+/);
      return p + [...k.filter(d), ...k.filter((m) => !d(m))].join(" ");
    });
  }).join("");
  return { ...e, sdp: r };
}
const X = () => ({ received: 0, sent: 0 }), oe = /* @__PURE__ */ new Map(), Ne = /* @__PURE__ */ new Set(), et = 12e4;
let q = { status: "idle" }, xe = 0, tt;
function Oe(e) {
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
  if (o || (oe.size >= 128 && oe.delete(oe.keys().next().value), o = Oe(a), oe.set(a, o)), o.totals[t][n] += r, q.status === "running" && Date.now() < q.endsAt) {
    let l = q.meshes.find((d) => d.config_id === a);
    l || (l = Oe(a), q.meshes.push(l)), l.totals[t][n] += r;
  }
}
function ge(e, t, n) {
  ae(e, t ? "presence" : "negotiation", n, 1);
}
function nt(e, t, n, r) {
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
function Kt() {
  const e = structuredClone(q);
  for (const t of Ne) t(e);
  return e;
}
function qt(e) {
  return e === "start" && q.status !== "running" && (xe = Date.now(), q = { status: "running", partial: !1, endsAt: xe + et, meshes: [] }, tt = setInterval(() => qt(), 3e3)), q.status === "running" && (e === "stop" || Date.now() >= q.endsAt) && (clearInterval(tt), q = { status: "complete", partial: !1, elapsedMs: Math.min(et, Date.now() - xe), meshes: q.meshes }), Kt();
}
function ac(e) {
  return Ne.add(e), () => {
    Ne.delete(e);
  };
}
function oc(e, t) {
  const n = new Map(e.map((l) => [l.network_id, l])), r = /* @__PURE__ */ new Set([...n.keys(), ...oe.keys()]), a = Array.from(r, (l) => {
    const d = oe.get(l) ?? Oe(l), v = {};
    for (const p of ["app", "control", "keepalive", "gossip", "other"])
      v[`${p}_rx`] = { bytes: d.totals[p].received }, v[`${p}_tx`] = { bytes: d.totals[p].sent };
    const u = n.get(l);
    return { config_id: l, network_id: l, label: u?.label ?? d.label, traffic: v };
  }), o = Date.now();
  return { time: o, sampledAt: o, intervalMs: t, networks: a, sample: null };
}
const rt = new TextEncoder(), Jt = new TextDecoder("utf-8", { fatal: !0 }), at = "myownmesh";
function ot(e) {
  const t = e?.sdp?.match(/^a=fingerprint:(.+)$/m)?.[1].trim().toLowerCase();
  if (!t) throw new Error("The peer channel has no DTLS fingerprint.");
  return t;
}
function V(e) {
  return typeof e == "string" ? e.trim().slice(0, 96) : "";
}
function it(e) {
  if (!(typeof e?.os != "string" || typeof e.cpu != "string" || !Number.isSafeInteger(e.ram_bytes) || e.ram_bytes < 0 || !Number.isSafeInteger(e.device_count) || e.device_count < 0))
    return {
      os: V(e.os),
      cpu: V(e.cpu),
      ram_bytes: e.ram_bytes,
      device_count: e.device_count,
      product: V(e.product)
    };
}
function $t({ core: e, mesh: t, identity: n, boot: r, peerId: a, iceServers: o, direct: l, onDevice: d, onLatency: v, onChannel: u, onMeshFrame: p, onClose: b, initiate: k = !1, governance: m = !1, denial: w }) {
  const S = fe(crypto.getRandomValues(new Uint8Array(32)));
  let E = new e.BrowserHandshake(n.id, a, S), y;
  try {
    y = new RTCPeerConnection({ iceServers: o });
  } catch (c) {
    throw E.free(), c;
  }
  const M = /* @__PURE__ */ new Map();
  function N(c, h) {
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
  const H = fe(crypto.getRandomValues(new Uint8Array(4))).slice(0, 6), O = [];
  let D, F, K = 0, C, f = !1, g = !1, A, z = !1, R = !1, ee = "", we = "", te = "", Y = "", ce = !1, U, B, ne, le, ie, Be = [], Ie = [], re, Ve, Se = 0, ze = Promise.resolve(), je = Promise.resolve();
  const Ke = setTimeout(I, 45e3);
  function I(c = !1) {
    if (!f) {
      if (f = !0, E?.free(), E = void 0, A?.free(), A = void 0, clearTimeout(Ke), clearTimeout(F), clearInterval(Ve), Pe(new Error("The device disconnected.")), c === !0 && C?.readyState === "open") {
        const h = setTimeout(() => y.close(), 1e3);
        C.addEventListener("close", () => {
          clearTimeout(h), y.close();
        }, { once: !0 }), C.close();
      } else y.close();
      b();
    }
  }
  function Q(c) {
    if (C?.readyState !== "open") throw new Error("The peer channel is closed.");
    const h = rt.encode(JSON.stringify(c));
    A ? Ee(A.seal(h)) : C.send(h), t && nt(t, c, "sent", h.byteLength);
  }
  function Ee(c) {
    for (; c && (C.send(c), !(c.byteLength < 65535)); )
      c = A.flight();
  }
  function qe() {
    g = !0;
    const c = w?.(a);
    if (c) {
      Q(c), I(!0);
      return;
    }
    Q({ kind: "approve" }), He();
  }
  let Je;
  function Te() {
    d({ id: a, dataProtection: A ? "hybrid_tls" : "classical", name: ee, hostname: we, appVersion: te, os: Y, app: ce, runtime: U, presence: Je, summary: B, owner: ne, fleetName: le, fleetOwner: ie, capabilities: Be, features: Ie });
  }
  function Pe(c) {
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
      timer: setTimeout(() => Pe(new Error("No reply from the device.")), 5e3)
    };
    h.result = new Promise((P, L) => Object.assign(h, { resolve: P, reject: L })), re = h;
    try {
      Q({ kind: "ping", t: c });
    } catch {
      I();
    }
    return h.result;
  }
  let $e = n.capabilities;
  function Ae(c = $e) {
    if ($e = c, !R || f) return;
    const h = n.screenFor?.(a), P = h ? [...c ?? [], h] : c;
    try {
      const L = Dt({ ...n, capabilities: P }, r);
      j("audio", 0) && L.payload.features.push("room-opus-v1"), Q(L);
    } catch {
      I();
    }
  }
  function He() {
    R || !g || !z || (R = !0, clearTimeout(Ke), Se = performance.now(), Ve = setInterval(() => {
      e.mesh_peer_timed_out(performance.now() - Se) ? I() : Ce().catch(() => {
      });
    }, e.mesh_heartbeat_ms()), Te(), Ae(), Ce().catch(() => {
    }));
  }
  function Ge(c) {
    Array.isArray(c?.tags) && c.tags.includes(lt) && (ce = !0, U = c.extra?.runtime === "browser" ? "browser" : void 0, te = V(c.app_version), B = it(c.extra?.summary) ?? B, Y = V(c.extra?.summary?.os) || Y);
  }
  async function bt(c) {
    if (f || typeof c != "string" && !(c instanceof ArrayBuffer)) return;
    if ((c.byteLength ?? c.length) > 65535) throw new Error("Oversize mesh packet.");
    if (A) {
      if (typeof c == "string") throw new Error("Unprotected mesh frame.");
      if (c = A.open(new Uint8Array(c)), Ee(A.flight()), !g && A.ready() && qe(), !c || f) return;
    }
    const h = JSON.parse(typeof c == "string" ? c : Jt.decode(c));
    switch (t && h && nt(t, h, "received", typeof c == "string" ? rt.encode(c).byteLength : c.byteLength), R && (Se = performance.now()), h.kind) {
      case "hello": {
        if (!E) throw new Error("Unexpected hello.");
        const P = new Uint8Array(await crypto.subtle.exportKey("pkcs8", n.privateKey));
        try {
          if (f) return;
          const L = E.answer(JSON.stringify(h), ot(y.localDescription), P);
          ee = V(h.label), Ge(h.capabilities), Q(JSON.parse(L));
        } finally {
          P.fill(0);
        }
        break;
      }
      case "auth_response": {
        if (!E) throw new Error("Unexpected authentication response.");
        if (A = E.verify(
          JSON.stringify(h),
          ot(y.remoteDescription),
          y.localDescription.type === "offer"
        ), E.free(), E = void 0, !A) {
          qe();
          break;
        }
        z = !1, Ee(A.flight());
        break;
      }
      case "approve":
        z = !0, He();
        break;
      case "deny":
        g && p?.(a, h), I();
        break;
      case "ping":
        R && Number.isSafeInteger(h.t) && Q({ kind: "pong", t: h.t });
        break;
      case "pong":
        R && re?.t === h.t && Pe();
        break;
      case "capabilities_update":
        R && (Ge(h.capabilities), Te());
        break;
      case "channel": {
        const P = h.payload;
        R && h.channel === dt && typeof P?.node == "string" && P.node.split("-")[0] === a ? (Je = P, ee = V(P.label) || ee, we = V(P.hostname), Y = V(P.summary?.os) || Y, ce = !0, te = V(P.version) || te, B = it(P.summary) ?? B, ne = V(P.owner) || void 0, le = V(P.fleet_name) || void 0, ie = V(P.fleet_owner) || void 0, Be = (Array.isArray(P.capabilities) ? P.capabilities : []).filter((L) => typeof L?.id == "string" && typeof L.node == "string" && typeof L.label == "string" && typeof L.origin == "string" && L.node.split("-")[0] === a && L.id.split(":")[0].split("-")[0] === a && ["display", "input", "video", "audio"].includes(L.media) && ["source", "sink", "duplex"].includes(L.flow)), Ie = (Array.isArray(P.features) ? P.features : []).filter((L) => typeof L == "string"), Te()) : R && h.channel === "allmystuff/control/v1" && P?.t === "profile_request" ? Ae() : R && typeof h.channel == "string" && u?.(a, h.channel, h.payload);
        break;
      }
      default:
        R && p?.(a, h);
    }
  }
  function Ye(c) {
    if (C || c.label !== at) {
      c.close();
      return;
    }
    C = c, C.binaryType = "arraybuffer", C.addEventListener("open", () => {
      try {
        Q(JSON.parse(E.hello(n.name ?? "", H, JSON.stringify(Rt), m)));
      } catch {
        I();
      }
    }), C.addEventListener("message", (h) => {
      ze = ze.then(() => bt(h.data)).catch(I);
    }), C.addEventListener("close", I), C.addEventListener("error", I);
  }
  async function Qe(c) {
    await y.setRemoteDescription(jt(c));
    for (const h of O.splice(0)) await y.addIceCandidate(h).catch(() => {
    });
  }
  async function gt(c) {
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
          D = crypto.randomUUID(), N("video"), N("audio"), Ye(y.createDataChannel(at)), await y.setLocalDescription(await y.createOffer()), await l("offer", { offer_id: D, sdp: y.localDescription.sdp });
          break;
        case "offer":
          if (D || typeof c.offer_id != "string") break;
          D = c.offer_id, await Qe({ type: "offer", sdp: c.sdp });
          for (const h of y.getTransceivers?.() ?? []) {
            const P = h.receiver.track.kind;
            M.has(P) || N(P, h);
          }
          await y.setLocalDescription(await y.createAnswer()), await l("answer", { offer_id: D, sdp: y.localDescription.sdp });
          break;
        case "answer":
          D === c.offer_id && y.signalingState === "have-local-offer" && await Qe({ type: "answer", sdp: c.sdp });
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
          }) : O.length < 32 && O.push(h);
          break;
        }
      }
  }
  return y.addEventListener("datachannel", (c) => Ye(c.channel)), y.addEventListener("icecandidate", ({ candidate: c }) => {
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
      je = je.then(() => gt(c)).catch(I);
    },
    close: I,
    ping: Ce,
    publishPresence: Ae,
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
function Ht({ identity: e, nearby: t, signal: n, onMessage: r, onClose: a }) {
  const o = t ? "allmystuff.local" : "127.0.0.1", l = new WebSocket("ws://" + o + ":47837/ams/local/v1");
  return new Promise((d, v) => {
    let u = !1, p = !1, b = !1;
    function k(E) {
      b || (b = !0, clearTimeout(S), l.close(), p ? a(E) : v(new Error(E)));
    }
    function m(E) {
      l.readyState !== WebSocket.OPEN || b || (l.send(JSON.stringify(E)), ge(ye, E.kind === "announce", "sent"));
    }
    const w = "Couldn't reach AMS on " + o + ". Check the discovery command and the site's local network permission.", S = setTimeout(() => k(w), 2e4);
    n.addEventListener("abort", () => k("Local discovery stopped."), { once: !0 }), l.addEventListener("close", () => k(p ? "Local discovery disconnected." : w)), l.addEventListener("error", () => k(w)), l.addEventListener("message", async (E) => {
      if (!(b || typeof E.data != "string" || E.data.length > 65536))
        try {
          const y = JSON.parse(E.data);
          if (u)
            if (p) {
              if (y.from === e.id || !["announce", "offer", "answer", "candidate"].includes(y.kind) || y.kind !== "announce" && y.peer_id !== y.from) return;
              try {
                Ze(y.from, 32);
              } catch {
                return;
              }
              ge(ye, y.kind === "announce", "received"), r(y);
            } else {
              if (y.ready !== ye) throw new Error();
              clearTimeout(S), p = !0, d({
                announce: () => m({ kind: "announce" }),
                direct: (M, N, j) => m({ ...j, to: M, kind: N })
              });
            }
          else {
            Ze(y.challenge, 32), u = !0;
            const M = new TextEncoder().encode("allmystuff/local-discovery/v1|" + y.challenge + "|" + e.id), N = new Uint8Array(await crypto.subtle.sign("Ed25519", e.privateKey, M));
            b || l.send(JSON.stringify({ device: e.id, signature: fe(N) }));
          }
        } catch {
          p || k("AMS could not verify the local discovery connection.");
        }
    });
  });
}
const ue = /* @__PURE__ */ new Set();
let Gt = 0;
function Yt(e, t = Date.now, n = setTimeout, r = clearTimeout) {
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
      const { owner: p, data: b } = a.shift();
      l = Math.max(v, l) + 22, e(p, b);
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
function st(e, t, n) {
  const r = new WebSocket(e), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), l = Yt((v, u) => {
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
    const [p, b] = u;
    if (p === "NOTICE") {
      for (const m of [...a]) m.message(u);
      return;
    }
    const k = o.get(b);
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
function Qt({ url: e, device: t, mesh: n, shared: r, subscriptions: a, opened: o, message: l, lost: d, sent: v }) {
  let u, p = !1, b = !1;
  const k = r ? "mom/" + ++Gt + "/" : "", m = {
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
        p || (p = !0, o(m));
      }
    },
    isolate() {
      u.members.delete(m);
      try {
        u = st(e, t, !1), u.members.add(m);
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
  return r && (u = [...ue].find((w) => w.url === e && w.device === t && w.members.size < 8 && w.ws.readyState <= WebSocket.OPEN && ![...w.members].some((S) => S.mesh === n))), u ??= st(e, t, r), u.members.add(m), u.scoped && u.ws.readyState === WebSocket.OPEN && queueMicrotask(m.subscribe), m;
}
const Re = () => Math.floor(Date.now() / 1e3);
async function Xt({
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
  const { BrowserVenue: b, BrowserRelayRetry: k } = await Ue();
  a.throwIfAborted();
  const m = [...new Set(n?.length ? n : [t])], w = new b(e, r), S = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Set();
  let y = !1, M = !1;
  function N() {
    if (!M) {
      M = !0;
      for (const O of E) O();
      E.clear(), S.clear(), w.free();
    }
  }
  function j(O, D, F = {}) {
    if (M || !S.size) return;
    const K = w.publish(D, JSON.stringify({ ...F, kind: O, peer_id: r }), Re());
    if (K)
      for (const C of S) C.send({ text: K, announce: O === "announce" });
  }
  const H = {
    announce: () => j("announce"),
    direct: (O, D, F) => j(D, O, F)
  };
  return new Promise((O, D) => {
    let F = m.length;
    a.addEventListener("abort", () => {
      N(), D(a.reason);
    }, { once: !0 });
    for (const K of m) {
      let te = function() {
        if (M) return;
        if (clearTimeout(f), S.delete(C), C = void 0, z || (z = !0, F--), !F && !S.size && !p()) {
          const B = A || (y ? "The venue disconnected." : "Couldn't open the venue. Check its address and TLS certificate.");
          if (!u) {
            N(), y ? l(B) : D(new Error(B));
            return;
          }
          if (u(B), M) return;
        }
        const U = g === void 0 ? 0 : performance.now() - g;
        f = setTimeout(Y, ee.retry_ms(U));
      }, Y = function() {
        if (!M) {
          g = void 0, R = !1, A = void 0;
          try {
            C = Qt({
              url: K,
              device: r,
              mesh: e,
              shared: !!u && !d,
              subscriptions: () => w.subscriptions(Re(), d),
              opened(U) {
                M || C !== U || (z || (z = !0, F--), S.add(U), y || (y = !0, O(H)));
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
        if (B === "EOSE" && ne === "presence" && (g === void 0 || R))
          clearTimeout(f), R = !1, g ??= performance.now(), v?.();
        else if (B === "CLOSED")
          A = "The venue refused the mesh subscription.", C.close();
        else if (B === "NOTICE" && ne === "too many connections from your address")
          A = "The venue reached its connection limit for this network.";
        else if (B === "NOTICE" && typeof ne == "string" && ne.startsWith("rate limit exceeded"))
          A = "The venue limited signaling traffic.";
        else if (B === "EVENT") {
          const le = w.receive(JSON.stringify(U), Re());
          if (!le) return;
          const ie = JSON.parse(le);
          if (d && ie.kind !== "announce") return;
          ge(e, ie.kind === "announce", "received"), o(ie);
        }
      }, C, f, g, A, z = !1, R = !1;
      const ee = new k(e, r, K), we = () => {
        clearTimeout(f), C?.close(), ee.free();
      };
      if (E.add(we), u) {
        const U = () => {
          M || R || document.hidden || !C || g === void 0 || (R = !0, clearTimeout(f), f = setTimeout(() => C?.close(), 1e4), C.subscribe());
        };
        document.addEventListener("visibilitychange", U, { signal: a }), window.addEventListener("online", U, { signal: a });
      }
      Y();
    }
  });
}
const ct = wt, Zt = [
  { urls: ht },
  { urls: yt, username: vt, credential: _t }
], en = 12, tn = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function ic(e, t) {
  const n = e.trim().toLowerCase();
  if (n === ye) throw new Error("Use Find local devices to join the Local mesh.");
  if (!/^[a-z0-9_-]{3,64}$/.test(n))
    throw new Error("Use 3 to 64 letters, numbers, hyphens, or underscores for the mesh name.");
  let r;
  try {
    r = new URL(t.trim() || ct);
  } catch {
    throw new Error("Enter a valid venue WebSocket URL.");
  }
  const a = ["localhost", "127.0.0.1", "[::1]"].includes(r.hostname);
  if (r.protocol !== "wss:" && !(a && r.protocol === "ws:") || r.username || r.password || r.search || r.hash)
    throw new Error("Use a wss:// venue URL. Local test venues can use ws://.");
  const o = r.href === ct + "/" ? Zt : [];
  return { mesh: n, relay: r.href, iceServers: o };
}
function sc(e, t, { onStatus: n, onDevices: r, onLatency: a, onChannel: o, onMeshFrame: l, onRetry: d }, { targetPeer: v, mode: u, allowPeer: p, denial: b, local: k, directPeers: m } = {}) {
  const w = new AbortController(), S = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), y = { ...t };
  Mt(y.displayId, () => {
    for (const f of S.values()) f.publishPresence();
  }, w.signal);
  let M, N, j = !1, H, O;
  function D(f = "Disconnected") {
    if (!w.signal.aborted) {
      w.abort(), clearInterval(H), clearTimeout(O);
      for (const g of S.values()) g.close(!0);
      n("idle", f), r([]);
    }
  }
  function F(f) {
    const g = f.from;
    if (u === "announce" || u === "answer" && f.kind === "announce" || v && g !== v || p && !p(g)) return;
    let A = S.get(g);
    if (A?.supersededBy(f) && (A.close(), A = void 0), !A) {
      if (S.size >= en || !["announce", "offer", "candidate"].includes(f.kind)) return;
      try {
        A = $t({
          core: M,
          mesh: e.mesh,
          identity: y,
          boot: tn,
          peerId: g,
          iceServers: e.iceServers,
          initiate: !!(v || m?.includes(g)),
          governance: !!l,
          denial: b,
          direct: (z, R) => N.direct(g, z, R),
          onLatency: a,
          onDevice: (z) => {
            w.signal.aborted || (E.set(g, z), r(Array.from(E.values())));
          },
          onChannel: o,
          onMeshFrame: l,
          onClose: () => {
            S.delete(g), E.delete(g) && (r(Array.from(E.values())), l && !w.signal.aborted && (!p || p(g)) && !O && (O = setTimeout(() => {
              O = void 0, N?.announce();
            }, 2e3)));
          }
        });
      } catch {
        return;
      }
      S.set(g, A);
    }
    A.handle(f);
  }
  function K() {
    for (const f of m) S.has(f) || F({ kind: "announce", from: f });
  }
  function C() {
    !j && (j = !0, n("joined", "Joined " + e.mesh), w.signal.aborted) || (m ? (K(), m.length && (H ??= setInterval(K, 3e4))) : v || (N.announce(), H ??= setInterval(() => void N.announce(), 3e4)));
  }
  return n("connecting", "Opening the venue…"), Ue().then((f) => {
    if (M = f, !w.signal.aborted)
      return k ? Ht({
        identity: t,
        nearby: k === "nearby",
        signal: w.signal,
        onMessage: F,
        onClose: D
      }) : Xt({
        ...e,
        deviceId: t.id,
        signal: w.signal,
        onMessage: F,
        onClose: D,
        discoveryOnly: u === "announce",
        hasPeers: () => E.size > 0,
        onAdmitted: C,
        onRetry: d && ((g) => {
          j = !1, clearInterval(H), H = void 0, d(g);
        })
      });
  }).then((f) => {
    !f || w.signal.aborted || (N = f, k && C());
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
      for (const [g, A] of S)
        f(g) || A.close(!0);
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
    receiver(f, g, A) {
      return S.get(f.split("-")[0])?.receiver(g, A);
    },
    canSendMedia(f) {
      return S.get(f)?.canSendMedia() ?? !1;
    },
    sendChannel(f, g, A) {
      return S.get(f.split("-")[0])?.sendChannel(g, A) ?? !1;
    },
    reconnectPeer(f) {
      const g = S.get(f);
      return !g || !N || w.signal.aborted ? !1 : (g.close(!0), m ? m.includes(f) && F({ kind: "announce", from: f }) : N.announce(), !0);
    },
    probe(f) {
      return S.get(f)?.ping() ?? Promise.reject(new Error("The device is offline."));
    }
  };
}
const pe = "mesh-history", nn = 128;
function Z({ mesh: e, relay: t }) {
  return JSON.stringify([t, e]);
}
async function Fe() {
  const e = await $("readonly", (n) => n.get(pe));
  if (e) return { ...e, enabled: We(e) };
  const t = await $("readonly", (n) => n.get("last-mesh"));
  return { active: null, enabled: [], last: t, meshes: t ? [t] : [] };
}
function We(e) {
  return e.enabled ?? (e.active ? [e.active] : []);
}
async function cc({ mesh: e, relay: t, iceServers: n, relays: r }, a) {
  const o = { mesh: e, relay: t, iceServers: n, relays: r }, l = await Fe();
  let d;
  return await $("readwrite", (v) => {
    const u = v.get(pe);
    return u.onsuccess = () => {
      const p = u.result ?? l, b = Z(o), k = We(p).filter((m) => Z(m) !== b);
      a && k.unshift(o), d = {
        enabled: k,
        active: k[0] ?? null,
        last: o,
        meshes: [o, ...p.meshes.filter((m) => Z(m) !== b)]
      }, v.put(d, pe);
    }, u;
  }), d;
}
async function lc(e) {
  const t = await Fe(), n = Z(e);
  return await $("readwrite", (r) => {
    const a = r.get(pe);
    return a.onsuccess = () => {
      const o = a.result ?? t, l = o.meshes.filter((p) => Z(p) !== n), d = We(o).filter((p) => Z(p) !== n), v = d[0] ?? null, u = o.last && Z(o.last) !== n ? o.last : l[0];
      r.put({ enabled: d, active: v, last: u, meshes: l }, pe), r.delete(ke(e));
    }, a;
  }), Fe();
}
function ke(e) {
  return ["mesh-roster", Z(e)];
}
async function uc(e) {
  return await $("readonly", (t) => t.get(ke(e))) ?? [];
}
function rn(e, t) {
  const n = [];
  for (const r of t)
    JSON.stringify(e.get(r.id)) !== JSON.stringify(r) && (e.delete(r.id), e.set(r.id, r), n.push(r));
  for (const r of e.keys()) {
    if (e.size <= nn) break;
    e.delete(r);
  }
  return n;
}
function fc(e, t) {
  const n = ke(e);
  return $("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => {
      const o = new Map((a.result ?? []).map((l) => [l.id, l]));
      rn(o, t), r.put(Array.from(o.values()), n);
    }, a;
  });
}
function dc(e, t) {
  const n = ke(e);
  return $("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => r.put((a.result ?? []).filter((o) => o.id !== t), n), a;
  });
}
export {
  gs as $,
  Wi as A,
  hn as B,
  mn as C,
  Bo as D,
  Fo as E,
  Uo as F,
  Wo as G,
  No as H,
  Do as I,
  ai as J,
  ci as K,
  ye as L,
  wt as M,
  Zi as N,
  qn as O,
  ui as P,
  mi as Q,
  pi as R,
  mo as S,
  oo as T,
  io as U,
  co as V,
  uo as W,
  fo as X,
  po as Y,
  so as Z,
  _s as _,
  Ze as a,
  Ki as a$,
  Gi as a0,
  bs as a1,
  ec as a2,
  tc as a3,
  lo as a4,
  ni as a5,
  ri as a6,
  oi as a7,
  Ii as a8,
  Ao as a9,
  Jr as aA,
  Hr as aB,
  Ma as aC,
  Oa as aD,
  Da as aE,
  Xr as aF,
  Bi as aG,
  To as aH,
  Ba as aI,
  Ja as aJ,
  Ha as aK,
  ua as aL,
  ca as aM,
  la as aN,
  Zr as aO,
  ea as aP,
  aa as aQ,
  ra as aR,
  Qa as aS,
  ia as aT,
  sa as aU,
  dn as aV,
  Eo as aW,
  Vi as aX,
  zi as aY,
  Ji as aZ,
  ji as a_,
  Ca as aa,
  Aa as ab,
  La as ac,
  Zs as ad,
  Ys as ae,
  lt as af,
  zr as ag,
  na as ah,
  an as ai,
  on as aj,
  yn as ak,
  vn as al,
  sn as am,
  cn as an,
  Et as ao,
  Vn as ap,
  pn as aq,
  oa as ar,
  go as as,
  qr as at,
  Qr as au,
  _i as av,
  _n as aw,
  xa as ax,
  Ra as ay,
  Vr as az,
  ic as b,
  Qi as b$,
  qi as b0,
  un as b1,
  ln as b2,
  fn as b3,
  qo as b4,
  Kn as b5,
  jn as b6,
  Sa as b7,
  Ea as b8,
  Ta as b9,
  Js as bA,
  $s as bB,
  Hs as bC,
  _a as bD,
  Gs as bE,
  Ks as bF,
  Qs as bG,
  Xs as bH,
  si as bI,
  ii as bJ,
  ki as bK,
  Xo as bL,
  Ho as bM,
  Zo as bN,
  $o as bO,
  Jo as bP,
  ei as bQ,
  ti as bR,
  Go as bS,
  Yo as bT,
  Qo as bU,
  Co as bV,
  Lo as bW,
  ya as bX,
  xo as bY,
  Ro as bZ,
  Yi as b_,
  Pa as ba,
  Mo as bb,
  $i as bc,
  Hi as bd,
  fa as be,
  ga as bf,
  ka as bg,
  ba as bh,
  li as bi,
  fi as bj,
  vo as bk,
  _o as bl,
  bo as bm,
  wo as bn,
  yo as bo,
  ao as bp,
  to as bq,
  no as br,
  Za as bs,
  ho as bt,
  ks as bu,
  Es as bv,
  Ss as bw,
  js as bx,
  rc as by,
  qs as bz,
  ut as c,
  ko as c$,
  Sn as c0,
  es as c1,
  ts as c2,
  ns as c3,
  rs as c4,
  os as c5,
  is as c6,
  ss as c7,
  cs as c8,
  ls as c9,
  Ts as cA,
  Cs as cB,
  Oo as cC,
  zn as cD,
  Tt as cE,
  xn as cF,
  Pn as cG,
  Mn as cH,
  Dn as cI,
  eo as cJ,
  Rn as cK,
  St as cL,
  Tn as cM,
  bn as cN,
  wn as cO,
  Ln as cP,
  kn as cQ,
  Le as cR,
  gn as cS,
  hi as cT,
  Fa as cU,
  yi as cV,
  wi as cW,
  Po as cX,
  Ir as cY,
  zo as cZ,
  jo as c_,
  us as ca,
  fs as cb,
  ds as cc,
  ps as cd,
  ms as ce,
  ys as cf,
  vs as cg,
  as as ch,
  wa as ci,
  ha as cj,
  va as ck,
  ma as cl,
  da as cm,
  pa as cn,
  Xi as co,
  x as cp,
  Ui as cq,
  Rs as cr,
  Ds as cs,
  Ms as ct,
  As as cu,
  xs as cv,
  Ls as cw,
  Is as cx,
  Vs as cy,
  Ps as cz,
  Z as d,
  sr as d$,
  Br as d0,
  Cn as d1,
  Vo as d2,
  vr as d3,
  Io as d4,
  Mr as d5,
  Ar as d6,
  Lr as d7,
  _r as d8,
  Rr as d9,
  Li as dA,
  Ai as dB,
  Mi as dC,
  Ri as dD,
  Ci as dE,
  Jn as dF,
  ta as dG,
  br as dH,
  gr as dI,
  Sr as dJ,
  kr as dK,
  Wr as dL,
  $n as dM,
  Nr as dN,
  lr as dO,
  hr as dP,
  yr as dQ,
  tr as dR,
  mr as dS,
  Zn as dT,
  Er as dU,
  Hn as dV,
  Gn as dW,
  Tr as dX,
  Pr as dY,
  ur as dZ,
  fr as d_,
  xr as da,
  Or as db,
  Fr as dc,
  hs as dd,
  ws as de,
  $r as df,
  vi as dg,
  Na as dh,
  Yr as di,
  Ua as dj,
  Gr as dk,
  An as dl,
  jr as dm,
  bi as dn,
  Ko as dp,
  xi as dq,
  Ti as dr,
  Pi as ds,
  gi as dt,
  Di as du,
  Oi as dv,
  Wa as dw,
  Ni as dx,
  Si as dy,
  Ei as dz,
  uc as e,
  cr as e0,
  Ur as e1,
  Dr as e2,
  Yn as e3,
  ir as e4,
  ar as e5,
  dr as e6,
  rr as e7,
  nr as e8,
  pr as e9,
  Nn as eA,
  Lt as eB,
  Ut as eC,
  Bn as eD,
  On as eE,
  lc as eF,
  Un as eG,
  qt as eH,
  ac as eI,
  In as eJ,
  cc as eK,
  Kr as eL,
  Xa as eM,
  Wn as eN,
  Xe as eO,
  or as ea,
  Cr as eb,
  wr as ec,
  ro as ed,
  er as ee,
  Qn as ef,
  Xn as eg,
  Fs as eh,
  Os as ei,
  Ns as ej,
  En as ek,
  Us as el,
  Ws as em,
  Bs as en,
  Ka as eo,
  $a as ep,
  qa as eq,
  ja as er,
  za as es,
  So as et,
  Va as eu,
  zs as ev,
  Ue as ew,
  Fe as ex,
  Ct as ey,
  oc as ez,
  dc as f,
  _t as g,
  vt as h,
  yt as i,
  sc as j,
  ht as k,
  xt as l,
  rn as m,
  nc as n,
  Xt as o,
  i as p,
  Wt as q,
  fc as r,
  Fn as s,
  Ia as t,
  $ as u,
  Ga as v,
  Ya as w,
  di as x,
  Vt as y,
  Fi as z
};

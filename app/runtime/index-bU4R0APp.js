const st = "allmystuff", Gt = "terminal", Yt = "files", Xt = "camera", Qt = "sites", Zt = "kvm", en = "kvm_host_power", tn = "device-support-v1";
function nn(e) {
  return e.scheme === "http" || e.scheme === "https";
}
function rn(e) {
  return Number.parseInt(e.slice(e.lastIndexOf(":") + 1), 10) || 0;
}
function an(e) {
  return e.kind === "this" || e.app === !0;
}
function on(e, t) {
  let n = 0;
  for (const r of e)
    (r.kind === "this" ? t : r.online) && n++;
  return { online: n, total: e.length };
}
const pe = "allmystuff-local-claim-v1";
function sn(e) {
  return e.label?.trim() || e.network_id?.trim() || e.config_id || "";
}
const cn = "rooms", ln = "chat-v2";
function un(e) {
  const t = e.hostname?.trim();
  return t && t !== e.label ? `${e.label} (${t})` : e.label;
}
const ct = {
  audio: { label: "Audio", color: "var(--m-audio)", icon: "🎙" },
  video: { label: "Video", color: "var(--m-video)", icon: "🎬" },
  display: { label: "Screen", color: "var(--m-display)", icon: "🖥" },
  input: { label: "Controls", color: "var(--m-input)", icon: "⌨️" },
  storage: { label: "Files", color: "var(--m-storage)", icon: "🗂" },
  clipboard: { label: "Clipboard", color: "var(--m-clipboard)", icon: "📋" },
  generic: { label: "Data", color: "var(--m-data)", icon: "📦" }
};
function fn(e) {
  return ct[e].color;
}
function dn(e, t) {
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
  }[e] ?? ct[t].icon;
}
function pn(e) {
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
function gt(e, t) {
  const n = (i) => {
    const l = i.indexOf("-"), f = (l >= 0 ? i.slice(0, l) : i).split(".").slice(0, 3).map((E) => Number.parseInt(E, 10) || 0);
    for (; f.length < 3; ) f.push(0);
    return { core: f, pre: l >= 0 ? i.slice(l + 1) : "" };
  }, r = n(e), a = n(t);
  for (let i = 0; i < 3; i += 1)
    if (r.core[i] !== a.core[i]) return r.core[i] < a.core[i] ? -1 : 1;
  return r.pre === a.pre ? 0 : r.pre === "" ? 1 : a.pre === "" || r.pre < a.pre ? -1 : 1;
}
function mn(e, t) {
  return !e || !t ? !1 : gt(e, t) < 0;
}
function wn(e, t) {
  if (e === null) return "—";
  if (!t || t < 0) return Ee(e);
  const n = Ee(e), r = Ee(t), a = r.slice(r.indexOf(" ")), i = e / t * 100, l = i > 0 && i < 1 ? "<1" : String(Math.round(i));
  return (n.endsWith(a) ? n.slice(0, -a.length) : n) + "/" + r + " · " + l + "%";
}
function Ee(e) {
  if (!e) return "0 B";
  const t = ["B", "KB", "MB", "GB", "TB", "PB"];
  let n = e, r = 0;
  for (; n >= 1024 && r < t.length - 1; )
    n /= 1024, r += 1;
  return `${n >= 100 || r === 0 ? Math.round(n) : n.toFixed(1)} ${t[r]}`;
}
const bt = {
  PCs: { desktop: "Desktop", wide: "Ultrawide", dual: "Dual displays", tower: "PC tower", imac: "All-in-one" },
  Laptops: { laptop: "Laptop", pro: "Notebook Pro", gaming: "Gaming laptop", tent: "Convertible", book: "Netbook" },
  Servers: { server: "Server", rack: "Rack mount", nas: "Storage array", cluster: "Cluster", cloud: "Cloud server" },
  Phones: { phone: "Phone", android: "Android", fold: "Foldable", tablet: "Tablet", flip: "Flip phone" },
  KVMs: { kvm: "KVM", go: "KVM Go", cube: "KVM Cube", kvmlcd: "KVM Pro", switcher: "KVM switch" },
  Other: { pi: "Pi", browser: "Browser", camera: "Camera", router: "Router", tv: "TV" }
}, hn = ["#26bde5", "#9b75ef", "#ed569e", "#fe9271", "#ebbd4d", "#5ed18f", "#30cebb", "#7998ff", "#9ba7c2", "#484962"];
function yn(e) {
  try {
    return kt(JSON.parse(e ?? "null"));
  } catch {
    return;
  }
}
function kt(e) {
  const t = e, n = t?.icon;
  if (typeof n != "string" || !Object.values(bt).some((i) => Object.hasOwn(i, n))) return;
  const r = (i) => typeof i == "string" && /^#[0-9a-f]{6}$/i.test(i) ? i : void 0, a = r(t?.color);
  return { icon: n, color: a, trim: a && r(t?.trim) };
}
function St(e = globalThis.navigator) {
  if (!e) return "Browser";
  const t = e.userAgent;
  return /iPad|Tablet/i.test(t) || e.platform === "MacIntel" && e.maxTouchPoints > 1 || /Android/i.test(t) && !/Mobile/i.test(t) ? "Tablet" : /iPhone|iPod|Mobile/i.test(t) ? "Phone" : "Browser";
}
function _n(e = "", t = "", n = "") {
  const r = /^browser\b/i.test(e);
  return /\b(iOS|iPadOS|Android|iPhone|iPad|phone|tablet)\b/i.test(e + " " + t) || r && !t && /phone|ipad|tablet/i.test(n) ? "Phones" : r ? "Browsers" : "Computers";
}
function vn(e) {
  return [e.control && "Mouse & keyboard", e.audio && "Audio", e.clipboard && "Clipboard"].filter(Boolean).join(" · ");
}
function gn(e = "") {
  return e.replace(/^windows\b/i, "Windows");
}
function bn(e, t) {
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
const lt = [
  ["palette", "Icon and colors"],
  ["chat", "Private Chat"],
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
], kn = Object.fromEntries(lt), Tt = lt.map(([e]) => e);
function Sn(e, t, n, r) {
  const a = { refresh: e };
  for (const [i, l] of Object.entries(n))
    l && (a[i] = e);
  return t && (a.media = a.power = t, r && (a.remote = t)), a;
}
function Tn(e, t, n) {
  const r = Tt.filter((i) => e[i]), a = n ? 0 : Math.max(0, Math.floor((t + 2) / 24));
  return { visible: r.slice(0, a), overflow: r.slice(a) };
}
const ut = "allmystuff/presence/v1", Et = {
  tags: [st],
  extra: { runtime: "browser" }
}, me = /* @__PURE__ */ new Map(), ft = new EventTarget();
function En(e, t) {
  JSON.stringify(me.get(e)) !== JSON.stringify(t ?? void 0) && (t ? me.set(e, { icon: t.icon, color: t.color, trim: t.trim }) : me.delete(e), ft.dispatchEvent(new Event(e)));
}
function At(e, t, n) {
  ft.addEventListener(e, t, { signal: n });
}
let de, dt;
function De() {
  return de || (de = import(new URL(
    /* @vite-ignore */
    "./ams-browser-core.js",
    import.meta.url
  ).href).then(async (t) => (await t.default(), dt = t.browser_profile, t)).catch((t) => {
    throw de = void 0, t;
  })), de;
}
function Pt(e, t) {
  const n = dt?.(e.displayId, e.name, t, Date.now(), JSON.stringify({
    capabilities: e.capabilities ?? [],
    claimable: e.claimable ?? !1,
    owner: e.owner,
    fleet_id: e.fleetId,
    fleet_name: e.fleetName
  }));
  if (!n) throw new Error("Could not generate the browser device profile.");
  const r = JSON.parse(n);
  return r.summary.product = St(), r.art = me.get(e.displayId), e.chatFleet && (r.chat_fleet = e.chatFleet), { kind: "channel", channel: ut, payload: r };
}
const Ct = "allmystuff-browser", Ce = "identity", he = "current", Re = "abcdefghijklmnopqrstuvwxyz234567";
function ce(e) {
  let t = 0, n = 0, r = "";
  for (const a of e)
    for (n = n << 8 | a, t += 8; t >= 5; )
      t -= 5, r += Re[n >>> t & 31];
  return t && (r += Re[n << 5 - t & 31]), r;
}
function Rt() {
  return new Promise((e, t) => {
    const n = indexedDB.open(Ct, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(Ce), n.onerror = () => t(n.error), n.onsuccess = () => e(n.result);
  });
}
async function H(e, t) {
  const n = await Rt();
  try {
    return await new Promise((r, a) => {
      const i = n.transaction(Ce, e), l = t(i.objectStore(Ce));
      i.oncomplete = () => r(l.result), i.onabort = () => a(l.error ?? i.error);
    });
  } finally {
    n.close();
  }
}
function Xe() {
  return H("readonly", (e) => e.get(he));
}
async function An(e) {
  const t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey)), n = ce(t), r = await De();
  return { name: e.name, id: n, displayId: r.mesh_display_id(n) };
}
function Pn(e, { keepSuggested: t = !1 } = {}) {
  const n = e.trim();
  if (!n || n.length > 64) throw new Error("Enter a device name of up to 64 characters.");
  return H("readwrite", (r) => {
    const a = r.get(he);
    return a.addEventListener("success", () => {
      const i = a.result;
      !i || t && !i.suggested || r.put({ ...i, name: n, suggested: !1 }, he);
    }), a;
  }).then((r) => {
    if (!r) throw new Error("Create a browser device first.");
    return t && !r.suggested ? r : { ...r, name: n, suggested: !1 };
  });
}
async function Cn(e, { suggested: t = !1 } = {}) {
  const n = await Xe();
  if (n) return n;
  const { publicKey: r, privateKey: a } = await crypto.subtle.generateKey("Ed25519", !0, ["sign", "verify"]), i = { name: e, publicKey: r, privateKey: a, suggested: t };
  try {
    return await H("readwrite", (l) => l.add(i, he)), i;
  } catch (l) {
    if (l?.name !== "ConstraintError") throw l;
    const f = await Xe();
    if (!f) throw l;
    return f;
  }
}
function Qe(e, t) {
  if (typeof e != "string" || e.length !== Math.ceil(t * 8 / 5))
    throw new Error("Invalid MyOwnMesh key.");
  const n = new Uint8Array(t);
  let r = 0, a = 0, i = 0;
  for (const l of e) {
    const f = Re.indexOf(l);
    if (f === -1) throw new Error("Invalid MyOwnMesh key.");
    a = a << 5 | f, r += 5, r >= 8 && (r -= 8, n[i++] = a >>> r & 255);
  }
  if (ce(n) !== e) throw new Error("Invalid MyOwnMesh key.");
  return n;
}
function Lt(e) {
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
let we;
function Rn(e) {
  we = e;
}
function C(e) {
  return we && Object.hasOwn(we, e) ? we[e] : void 0;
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
const Mt = "0.5.9";
async function Ln(e) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((r) => r.c), n = C("sharing_connection");
  return n ? await n({ payload: e }) : t("sharing_connection", { payload: e });
}
function Mn(e) {
  return c("sharing_connection", { payload: { action: "device_style", ...e } });
}
async function xn() {
  return await h("host_wifi_scan", {}) ?? { supported: !1, current: null, networks: [], note: null };
}
async function Dn(e, t, n) {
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
function Fn() {
  if (typeof navigator > "u") return !1;
  const e = navigator.userAgent;
  return /Android|iPhone|iPad|iPod/i.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 2;
}
function Nn() {
  return o() ? c("local_file_mapped_drives") : Promise.resolve([]);
}
async function c(e, t = {}) {
  const n = C(e);
  if (n) return await n(t);
  if (!o()) throw new Error("this action needs the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return r(e, t);
}
function On() {
  return o() || C("local_file_locations") ? c("local_file_locations") : Promise.resolve([
    { id: "home", label: "Home", path: "/Users/you", kind: "favorite" },
    { id: "desktop", label: "Desktop", path: "/Users/you/Desktop", kind: "favorite" },
    { id: "documents", label: "Documents", path: "/Users/you/Documents", kind: "favorite" },
    { id: "downloads", label: "Downloads", path: "/Users/you/Downloads", kind: "favorite" }
  ]);
}
function Un() {
  return c("fleetfiles_local_desktop");
}
function Wn(e, t) {
  if (!o() && !C("local_file_list")) {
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
async function Bn(e, t) {
  if (!o()) return () => {
  };
  const [{ listen: n }, { invoke: r }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./core-BGGCaPHL.js").then((p) => p.c)
  ]);
  let a = null, i = 0, l = null, f = !1;
  const E = J(await n(
    "allmystuff://local-directory-changed",
    ({ payload: p }) => {
      p.token === a && t(p);
    }
  )), b = () => {
    l !== null && window.clearTimeout(l), l = null;
  }, w = (p) => {
    p !== null && r("local_directory_unwatch", { token: p }).catch(() => {
    });
  }, g = async () => {
    const p = a, R = await r("local_directory_watch", { path: e });
    if (f) {
      w(R.token);
      return;
    }
    a = R.token, i = Date.now() + R.leaseMs, w(p), v(R.leaseMs * 0.8);
  }, v = (p) => {
    b(), !(f || document.visibilityState !== "visible") && (l = window.setTimeout(() => {
      l = null, g().catch((R) => {
        console.info("Local directory watcher lease renewal failed:", R);
      });
    }, Math.max(1e3, p)));
  }, y = () => {
    if (document.visibilityState !== "visible") {
      b();
      return;
    }
    const p = i - Date.now();
    p <= 0 ? g().catch((R) => {
      console.info("Local directory watcher could not resume:", R);
    }) : v(p * 0.8);
  };
  document.addEventListener("visibilitychange", y);
  try {
    await g();
  } catch (p) {
    throw f = !0, document.removeEventListener("visibilitychange", y), E(), p;
  }
  return () => {
    f || (f = !0, b(), document.removeEventListener("visibilitychange", y), E(), w(a), a = null);
  };
}
async function In(e, t, n, r) {
  const a = await c("chat_image", { path: e, size: t, sha256: n, id: r });
  return new Blob([a]);
}
function Vn(e) {
  return o() || C("local_file_preview") ? c("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function zn(e) {
  return o() ? c("local_file_icon", { path: e }) : Promise.resolve(null);
}
function jn(e, t = !1, n) {
  return c("local_file_open", { path: e, reveal: t, application: n });
}
function Kn(e) {
  return c("local_file_context_menu", { path: e });
}
function $n(e, t, n = !1) {
  return c("local_file_mkdir", { parent: e, name: t, unique: n });
}
function qn(e, t) {
  return c("local_file_rename", { path: e, name: t });
}
function Hn(e) {
  return c("local_file_trash", { paths: e });
}
function Jn(e, t, n, r = []) {
  return c("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function Gn() {
  return c("local_file_operation_undo");
}
function Yn() {
  return c("local_file_operation_redo");
}
function Xn() {
  return c("local_file_operation_state");
}
function Qn(e) {
  return c("local_file_clipboard_set", { paths: e });
}
function Zn() {
  return c("local_file_clipboard_get");
}
function er(e, t) {
  return c("local_file_transfer_scan", { id: e, paths: t });
}
function tr(e, t, n, r, a, i) {
  return c("local_file_transfer_start", {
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
function nr(e) {
  return c("local_file_transfer_cancel", { id: e });
}
function rr(e) {
  return c("local_file_operation_dismiss", { id: e });
}
async function ar() {
  try {
    return await c("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function or(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function ir() {
  return o() ? c("fleet_storage_local_volumes") : Promise.resolve([]);
}
function sr(e, t, n = 256) {
  return c("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function cr(e, t, n = 256) {
  return c("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function lr(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t("allmystuff://fleetfiles-changed", e));
}
function ur(e, t, n = 128) {
  return c("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function fr(e) {
  return c("fleetfiles_activity", { paths: e });
}
function dr(e, t) {
  return c("fleetfiles_storage_action", { paths: e, action: t });
}
function pr(e) {
  return c("fleetfiles_materialize", { path: e });
}
function mr(e, t) {
  return c("fleetfiles_restore_version", { path: e, version: t });
}
function wr() {
  return c("fleet_storage_status");
}
function hr(e) {
  return c("fleet_storage_set_policy", { policy: e });
}
function yr(e, t, n, r) {
  return c("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function _r(e, t) {
  return c("fleet_storage_set_device_role", { device: e, role: t });
}
async function vr(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://fleet-storage",
    (n) => e(n.payload.plan)
  );
}
function gr(e, t) {
  return o() ? c("files_namespace_adopt", {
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
function br() {
  return o() || C("files_canvas_snapshot") ? c("files_canvas_snapshot") : Promise.resolve([]);
}
function kr() {
  return o() ? c("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function Sr() {
  return o() ? c("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function Tr(e) {
  return o() || C("files_canvas_apply") ? c("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function Er(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t(
    "allmystuff://files-canvas",
    (n) => e(n.payload.records)
  ));
}
async function Ar() {
  if (!o()) return Mt;
  try {
    const { getVersion: e } = await import("./app-b81A3SEq.js");
    return await e();
  } catch (e) {
    return console.warn("app version unavailable:", e), null;
  }
}
async function Pr(e) {
  if (o())
    try {
      const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
      await t().setTitle(e), window.dispatchEvent(new CustomEvent("allmystuff:window-title", { detail: e }));
    } catch (t) {
      console.warn("set window title failed:", t);
    }
}
async function h(e, t) {
  const n = C(e);
  if (n) return await n(t ?? {});
  if (!o()) return null;
  try {
    const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
    return await r(e, t);
  } catch (r) {
    return console.warn(`backend command ${e} failed:`, r), null;
  }
}
function Cr(e) {
  console.info(e), h("client_log", { line: e });
}
function Rr() {
  return h("scan_self");
}
let S;
function Lr(e) {
  return !!S && !S.hasVideoTrack(e);
}
function Mr(e) {
  S = e;
}
function xr(e, t, n, r, a, i) {
  return S ? Promise.resolve(S.connect(e, t, n, a ?? void 0, r, i ?? void 0)) : h("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: a ?? null,
    room: i ?? null
  });
}
function Dr(e, t) {
  return S ? (S.tune(e, t), Promise.resolve(null)) : h("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function Fr(e) {
  return h("route_dials", { routeId: e });
}
function Nr(e, t) {
  return h("labs_set", { on: e, feature: null });
}
function Or(e) {
  return S ? (S.refresh(e), Promise.resolve(null)) : h("video_refresh", { routeId: e });
}
function Ur(e, t, n, r) {
  return S ? (S.feedback(e, t, n, r), Promise.resolve(null)) : h("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function Wr(e, t = !1) {
  return S ? (S.disconnect(e, t), Promise.resolve(null)) : h("disconnect_route", { routeId: e, closeApplication: t });
}
function Br(e) {
  return h("retain_route", { routeId: e });
}
async function Ir(e, t, n, r) {
  if (!o()) return null;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  return a("drive_map", { target: e, root: t, label: n, mount: r });
}
async function Vr(e, t, n, r) {
  if (!o()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await a("drive_map_from", { source: e, root: t, label: n, mount: r });
}
async function zr() {
  if (!o()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return e("native_drives");
}
async function jr() {
  if (!o()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return (await e("drive_mappings")).mappings ?? [];
}
async function Kr(e) {
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("drive_refresh", { mapping: e });
}
async function $r(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("drive_unmap", { mapping: e, source: t, target: n });
}
async function qr(e, t, n) {
  if (!o()) return null;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return await r("folder_share_from", { source: e, path: t, label: n });
}
async function Hr(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("folder_open", { source: e, folder: t, mount: n });
}
async function Jr(e, t, n, r) {
  if (!o()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await a("folder_open_on", { target: e, source: t, folder: n, mount: r });
}
async function Gr(e, t, n, r) {
  if (!o()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await a("kvm_media_stage", { source: e, kvm: t, path: n, label: r });
}
async function Yr(e) {
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("kvm_media_unmount", { kvm: e });
}
async function Xr() {
  if (!o()) return null;
  const { open: e } = await import("./index-CkROt015.js"), t = await e({
    multiple: !1,
    directory: !1,
    filters: [{ name: "Bootable disk images", extensions: ["iso", "img"] }]
  });
  return typeof t == "string" ? t : null;
}
async function Qr(e, t = !1) {
  if (C("claim_node")) return c("claim_node", { node: e, publicOnce: t });
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("claim_node", { node: e, publicOnce: t });
}
async function Zr(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("share_grant", { person: e, node: t, grant: n });
}
async function ea(e, t) {
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("share_revoke", { person: e, grantId: t });
}
async function ta(e) {
  if (C("share_stop")) return c("share_stop", { person: e });
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function na(e) {
  !o() && !C("upgrade_node") || await c("upgrade_node", { node: e });
}
async function ra(e) {
  !o() && !C("restart_node") || await c("restart_node", { node: e });
}
async function aa() {
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function oa(e) {
  !o() && !C("restart_device") || await c("restart_device", { node: e });
}
async function ia(e) {
  !o() && !C("refresh_node") || await c("refresh_node", e ? { node: e } : {});
}
function sa(e, t) {
  return o() || C("set_claimable") ? c("set_claimable", { claimable: e, publicMeshes: t }) : Promise.resolve(null);
}
function ca(e) {
  return o() || C("set_public_claims") ? c("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function la(e, t = !1) {
  if (C("claim_via_code")) return c("claim_via_code", { code: e, publicOnce: t });
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function ua(e, t) {
  !o() && !C("kvm_attach") || await c("kvm_attach", { node: e, target: t });
}
async function fa(e) {
  !o() && !C("kvm_detach") || await c("kvm_detach", { node: e });
}
async function da(e, t) {
  !o() && !C("kvm_mesh_add") || await c("kvm_mesh_add", { node: e, networkId: t });
}
async function pa(e, t) {
  !o() && !C("kvm_mesh_remove") || await c("kvm_mesh_remove", { node: e, networkId: t });
}
async function ma(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function wa(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function ha() {
  return h("session_snapshot");
}
async function ya(e, t, n = !1) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function xt() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function _a(e, t) {
  return S ? (S.input(e, t), Promise.resolve(null)) : h("send_input", { routeId: e, action: t });
}
async function va(e) {
  if (S) return c("clipboard_paste", { routeId: e });
  if (!o()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function ga(e, t) {
  if (S) return c("clipboard_drop", { routeId: e, files: t });
  if (!o()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function ba(e) {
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
    const l = i.position.x / r, f = i.position.y / r;
    i.type === "over" ? e({ type: "over", x: l, y: f }) : e({ type: i.type, paths: i.paths, x: l, y: f });
  });
}
function ka(e) {
  return S ? c("clipboard_pull", { routeId: e }) : h("clipboard_pull", { routeId: e });
}
function Dt(e, t, n) {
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
async function Sa(e, t, n) {
  if (S) return S.watchVideo(e, t);
  if (!o()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((w) => w.c), { listen: a } = await import("./event-BZd9QWXi.js"), i = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let l = !1;
  const f = Lt(async () => {
    const w = await r("video_poll", { routeId: e });
    if (l || !(w instanceof ArrayBuffer)) return;
    const g = new DataView(w);
    let v = 0;
    for (; v + 4 <= w.byteLength; ) {
      const y = g.getUint32(v, !0);
      if (v += 4, y === 0 || v + y > w.byteLength) break;
      const p = Dt(w, v, y);
      v += y, p && t(p);
    }
  }), E = await a("allmystuff://video-ready", (w) => {
    w.payload === e && f.request();
  }), b = setInterval(f.request, 16);
  return () => {
    l = !0, f.stop(), clearInterval(b), E(), r("video_unwatch", { routeId: e, token: i }).catch(() => {
    });
  };
}
async function Ta(e, t) {
  if (S) return S.watchStatus(e, t);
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
async function Ea(e, t) {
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
async function Aa(e, t) {
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function Pa() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function Ca() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function Ra(e, t) {
  if (S) return S.sendTerminal(e, t);
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function La(e, t) {
  if (S) return S.watchTerminal(e, t);
  if (!o()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((w) => w.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("term_watch", { routeId: e });
  let i = !1, l = !1;
  const f = async () => {
    if (!(i || l)) {
      l = !0;
      try {
        const w = await n("term_poll", { routeId: e });
        if (i || !(w instanceof ArrayBuffer)) return;
        const g = new DataView(w);
        let v = 0;
        for (; v + 4 <= w.byteLength; ) {
          const y = g.getUint32(v, !0);
          if (v += 4, v + y > w.byteLength) break;
          y > 0 && t(new Uint8Array(w.slice(v, v + y))), v += y;
        }
      } catch {
      } finally {
        l = !1;
      }
    }
  }, E = await r("allmystuff://term-ready", (w) => {
    w.payload === e && f();
  }), b = setInterval(() => void f(), 50);
  return f(), () => {
    i = !0, clearInterval(b), E(), n("term_unwatch", { routeId: e, token: a }).catch(() => {
    });
  };
}
async function Ma(e) {
  if (S) return S.onTermExit(e);
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function xa(e) {
  if (S) return S.onTermResize(e);
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function Da(e) {
  return S ? (S.requestTerminalSessions(e), null) : h("terminal_sessions", { node: e });
}
async function Fa(e) {
  if (S) return S.onTerminalSessions(e);
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function Na(e) {
  o() && await h("open_files_window", { node: e });
}
function Oa() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
async function Ua(e, t) {
  if (!o()) return;
  const n = typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  await c("open_files_workspace_window", { target: e, title: t, instance: n });
}
function Wa() {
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
function Ba(e, t) {
  if (S) {
    const n = S.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return c("connect_route", { from: e, to: t, media: "generic" });
}
let le;
function Ia(e) {
  le = e;
}
async function Va(e, t) {
  if (le) return le.sendEvent(e, t);
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function za(e, t) {
  if (le) return le.watch(e, t);
  if (!o()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((g) => g.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("file_watch", { routeId: e }), i = new TextDecoder();
  let l = !1, f = !1;
  const E = async () => {
    if (!(l || f)) {
      f = !0;
      try {
        const g = await n("file_poll", { routeId: e });
        if (l || !(g instanceof ArrayBuffer)) return;
        const v = new DataView(g);
        let y = 0;
        for (; y + 4 <= g.byteLength; ) {
          const p = v.getUint32(y, !0);
          if (y += 4, p === 0 || y + p > g.byteLength) break;
          try {
            t(
              JSON.parse(
                i.decode(new Uint8Array(g, y, p))
              )
            );
          } catch {
          }
          y += p;
        }
      } catch {
      } finally {
        f = !1;
      }
    }
  }, b = await r("allmystuff://file-ready", (g) => {
    g.payload === e && E();
  }), w = setInterval(() => void E(), 100);
  return E(), J(() => {
    l = !0, clearInterval(w);
    const g = b();
    return n("file_unwatch", { routeId: e, token: a }).catch(() => {
    }), g;
  });
}
function ja(e, t, n) {
  return c("chat_action", { payload: { action: "photo_cache", id: e, save: t, folder: n } });
}
async function Ka(e, t, n, r) {
  if (!o()) throw new Error("Downloads need the desktop app");
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  return await a("file_download", { routeId: e, req: t, name: n, folder: r });
}
async function $a(e, t, n, r, a) {
  if (!o()) throw new Error("Opening a fleet file needs the desktop app");
  return c("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: a
  });
}
async function qa(e, t) {
  return o() ? c("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function Ha(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function Ja(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function Ga(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function Ya(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function Xa(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function Qa(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function Za(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function eo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function to(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function no(e, t) {
  return await h("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function ro(e, t) {
  return h("room_set_share_peers", { tokens: e, members: t });
}
function ao(e) {
  return h("room_unshare", { tokens: e });
}
function oo(e, t) {
  return h("room_scope_set", { room: e, members: t });
}
function io(e) {
  return h("room_scope_leave", { room: e });
}
async function so(e = "Share files with the room") {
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
async function co(e = "Choose a drive or folder to map") {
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
async function lo(e) {
  if (o()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function uo() {
  if (o()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function fo(e) {
  if (o()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function po() {
  if (!o()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function mo(e) {
  if (!o()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function wo() {
  return h("owned_roster");
}
async function ho(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function yo() {
  if (C("fleet_leave")) return c("fleet_leave");
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function _o() {
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function vo() {
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function go(e, t) {
  if (C("fleet_kick")) return c("fleet_kick", { device: e });
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function bo(e) {
  return c("fleet_start", { name: e });
}
async function ko(e) {
  if (C("fleet_set_name")) return c("fleet_set_name", { name: e });
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
function So(e) {
  return c("fleet_management", { input: e });
}
async function To(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function Eo(e, t) {
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function Ao(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("fleet_set_hubs", {
    hubs: e,
    redundancy: t ?? null,
    code: n ?? null
  });
}
async function Po() {
  if (!o()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
async function Co() {
  if (!o()) throw new Error("desktop app only");
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_enroll");
}
async function Ro(e) {
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function Lo() {
  return c("agent_skill_integrations");
}
function Mo(e) {
  return c("agent_skill_install", { harness: e });
}
function xo() {
  return h("machine_specs");
}
function Do(e, t = "status", n, r) {
  return c("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function Fo(e, t) {
  if (!o()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function No(e, t) {
  if (!o()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function Oo() {
  const e = await h("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function Uo(e, t, n, r) {
  if (!o()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await a("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function Wo(e, t) {
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function Bo(e) {
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function Io() {
  const e = await h("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function Vo() {
  const e = await h("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function zo() {
  await h("cec_cancel_dial");
}
async function jo(e) {
  !o() && !C("forget_node") || await c("forget_node", { node: e });
}
async function Ko(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function $o(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function qo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function Ho(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function Jo(e, t) {
  return h("cec_chat_send", { peer: e, text: t });
}
async function Go(e) {
  const t = await h("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function Yo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function Xo(e, t) {
  return await h("room_send", { members: e, message: t }) ?? 0;
}
async function Qo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function Zo(e) {
  o() && await h("open_room_window", { room: e });
}
function ei() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function ti(e) {
  if (!o()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function ni(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function ri() {
  if (o())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function ai(e, t) {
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
async function oi() {
  if (!o()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (xt() || Nt()?.startsWith("cap:")) && h("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function Ft() {
  if (!o()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function ii(e) {
  let t = !1, n = 0;
  const r = () => {
    const a = ++n;
    Ft().then(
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
async function si(e, t, n = "automatic", r) {
  return await h("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function ci(e) {
  return await h("saved_console_popouts", { node: e }) ?? [];
}
function Nt() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function li() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function ui(e, t = !1) {
  return c("open_toolbox_window", { peer: e, support: t });
}
async function fi(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return J(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const di = (e) => c("toolbox", { node: e, operation: { kind: "catalog" } }), pi = (e) => c("toolbox", { node: e, operation: { kind: "health" } }), mi = () => c("toolbox", { node: "local", operation: { kind: "cached_health" } }), wi = (e) => c("toolbox", { node: e, operation: { kind: "fix_all" } }), hi = (e) => c("toolbox", { node: e, operation: { kind: "fix_all_status" } }), yi = (e) => c("toolbox", { node: e, operation: { kind: "recent_events" } });
async function _i(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const vi = (e, t) => c("toolbox", { node: e, operation: { kind: "start", tool: t } }), gi = (e, t) => c("toolbox", { node: e, operation: { kind: "status", run: t } });
async function bi(e) {
  await c("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const ki = (e, t, n, r, a) => c("toolbox", {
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
async function Si(e) {
  if (!o()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function Ti() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
async function Ei(e) {
  o() && await h("open_chat_window", { peer: e });
}
function Ai() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function Pi(e) {
  if (!o()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function Ci(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function Ri() {
  const e = await h("site_scan");
  return Array.isArray(e) ? e : null;
}
async function Li() {
  const e = await h("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function Mi(e) {
  if (!o()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function xi(e, t, n = !0, r = n) {
  return h("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function Di(e, t, n = !0) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function Fi() {
  const e = await h("site_mappings");
  return Array.isArray(e) ? e : [];
}
function Ni(e) {
  return h("site_remote_list", { node: e });
}
function Oi(e, t) {
  return h("site_remote_set_exposed", { node: e, exposed: t });
}
async function Ui(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function Wi() {
  return h("update_status");
}
function Bi() {
  return h("component_status");
}
async function Ii(e) {
  if (!o()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function Vi(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function zi() {
  return h("update_check");
}
function ji() {
  return h("update_apply");
}
async function Ki() {
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function $i(e) {
  return h("update_set_prefs", { prefs: e });
}
function qi() {
  return h("update_latest_version");
}
function Hi() {
  return h("service_status");
}
async function fe(e) {
  if (!o())
    return {
      ok: !1,
      output: "The background service needs the desktop app"
    };
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t(e);
}
function Ji() {
  return fe("service_install");
}
function Gi() {
  return fe("service_start");
}
function Yi() {
  return fe("service_stop");
}
function Xi() {
  return fe("service_restart");
}
function Qi() {
  return fe("service_uninstall");
}
function Zi() {
  return h("debug_logging_get");
}
async function es(e) {
  if (!o()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function ts() {
  return h("window_behavior_get");
}
function ns(e) {
  return h("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function rs(e, t) {
  return c("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function as(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t("allmystuff://auto-hide-mouse-changed", e));
}
function os() {
  return h("autostart_get");
}
async function is(e) {
  if (!o()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function ss(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function cs(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function ls(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return J(await t("allmystuff://backend-ready", () => e()));
}
async function N(e, t) {
  return c(e, t);
}
const us = () => N("mesh_identity"), fs = (e) => N("mesh_identity_set_label", { label: e });
async function ds() {
  const e = await N("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const ps = (e, t) => c("set_performance_foreground", { foreground: e, observedAt: t }), ms = () => c("performance_history"), ws = (e = !1) => c("performance_temperatures", { refreshCpu: e }), hs = () => c("performance_settings"), ys = (e) => c("set_performance_settings", { settings: e }), _s = (e) => c("performance_sampling", { patch: e });
async function vs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function gs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function bs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const ks = (e = !1) => c("performance_pawnio", { install: e }), Ss = (e) => c("traffic_capture", { action: e });
async function Ts(e) {
  if (C("on_traffic_capture")) return c("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const Es = () => c("open_performance_window"), As = (e) => c("resize_performance_window", { compact: e }), Ps = (e) => c("open_performance_destination", { destination: e });
async function Cs(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function Rs(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function Ls(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Ms = (e) => N("mesh_network_add", { config: e }), xs = (e) => N("mesh_network_update", { config: e }), Ds = (e) => N("mesh_network_remove", { network: e });
async function Fs() {
  const e = await N("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const Ns = (e, t) => N("network_set_enabled", { network: e, enabled: t }), Os = (e = {}) => N("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function Us() {
  const e = await N(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function Ws(e) {
  const t = await N("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const Bs = (e, t, n) => N("mesh_roster_approve", { network: e, deviceId: t, label: n }), Is = (e, t) => N("mesh_roster_remove", { network: e, deviceId: t });
async function Vs(e) {
  const t = await N("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function zs() {
  if (!o()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function js(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://event",
    (n) => e(n.payload)
  );
}
const pt = "wss://myownmesh.com", mt = "stun:stun.myownmesh.com:3478", wt = "turn:turn.myownmesh.com:3478", ht = "guest", yt = "theguestpassword";
function Ot() {
  return `net_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function Ks(e) {
  const t = e.signaling ?? [pt], n = e.stun ?? [mt], r = e.turn ?? [
    {
      url: wt,
      username: ht,
      credential: yt
    }
  ];
  return {
    id: Ot(),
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
async function $s(e, t) {
  if (C("mesh_network_export_file"))
    return N("mesh_network_export_file", { path: e, config: t });
  if (!o()) return null;
  const { save: n } = await import("./index-CkROt015.js"), r = await n({
    defaultPath: e,
    filters: [{ name: "AllMyStuff network settings", extensions: ["json"] }]
  });
  return r ? (await N("mesh_network_export_file", {
    path: r,
    config: t
  }), r) : null;
}
function Ut(e) {
  const { type: t, sdp: n } = e;
  if (!n?.includes("msid:myownmesh video-0")) return e;
  const r = n.split(/(?=^m=)/m).map((a) => {
    if (!a.startsWith("m=video ") || !/^a=msid:myownmesh video-0\s*$/m.test(a)) return a;
    const i = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
    for (const b of a.split(/\r?\n/)) {
      const w = /^a=rtpmap:(\d+) H264\/90000\s*$/i.exec(b);
      w && i.add(w[1]);
      const g = /^a=fmtp:(\d+) (.+)/.exec(b);
      g && /(?:^|;)\s*packetization-mode=1\s*(?:;|$)/.test(g[2]) && l.add(g[1]);
    }
    const f = (b) => i.has(b) && l.has(b);
    if (![...i].some(f)) return a;
    const E = a.replace(/^a=extmap:\d+(?:\/\w+)? http:\/\/www\.ietf\.org\/id\/draft-holmer-rmcat-transport-wide-cc-extensions-01[ \t]*\r?\n/gm, "");
    return t !== "offer" ? E : E.replace(/^(m=video \S+ \S+ )(.+)/, (b, w, g) => {
      const v = g.trim().split(/\s+/);
      return w + [...v.filter(f), ...v.filter((y) => !f(y))].join(" ");
    });
  }).join("");
  return { ...e, sdp: r };
}
const X = () => ({ received: 0, sent: 0 }), re = /* @__PURE__ */ new Map(), Le = /* @__PURE__ */ new Set(), Ze = 12e4;
let $ = { status: "idle" }, Ae = 0, et;
function Me(e) {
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
function ne(e, t, n, r) {
  const a = /^cec-/.test(e) ? "Support" : e.startsWith("amsclaim-") ? "Claiming" : e;
  let i = re.get(a);
  if (i || (re.size >= 128 && re.delete(re.keys().next().value), i = Me(a), re.set(a, i)), i.totals[t][n] += r, $.status === "running" && Date.now() < $.endsAt) {
    let l = $.meshes.find((f) => f.config_id === a);
    l || (l = Me(a), $.meshes.push(l)), l.totals[t][n] += r;
  }
}
function ye(e, t, n) {
  ne(e, t ? "presence" : "negotiation", n, 1);
}
function tt(e, t, n, r) {
  switch (t.kind) {
    case "channel":
    case "rpc":
    case "rpc_response":
    case "ack":
      ne(e, "app", n, r), ne(e, "app_frames", n, 1);
      break;
    case "ping":
    case "pong":
      ne(e, "keepalive", n, r);
      break;
    case "roster_entries":
    case "roster_summary":
    case "roster_request":
    case "network_state":
      ne(e, "gossip", n, r);
      break;
    case "hello":
    case "approve":
    case "auth_response":
    case "capabilities_update":
      ne(e, "control", n, r);
      break;
    default:
      ne(e, "other", n, r);
  }
}
function Wt() {
  const e = structuredClone($);
  for (const t of Le) t(e);
  return e;
}
function Bt(e) {
  return e === "start" && $.status !== "running" && (Ae = Date.now(), $ = { status: "running", partial: !1, endsAt: Ae + Ze, meshes: [] }, et = setInterval(() => Bt(), 3e3)), $.status === "running" && (e === "stop" || Date.now() >= $.endsAt) && (clearInterval(et), $ = { status: "complete", partial: !1, elapsedMs: Math.min(Ze, Date.now() - Ae), meshes: $.meshes }), Wt();
}
function qs(e) {
  return Le.add(e), () => {
    Le.delete(e);
  };
}
function Hs(e, t) {
  const n = new Map(e.map((l) => [l.network_id, l])), r = /* @__PURE__ */ new Set([...n.keys(), ...re.keys()]), a = Array.from(r, (l) => {
    const f = re.get(l) ?? Me(l), E = {};
    for (const w of ["app", "control", "keepalive", "gossip", "other"])
      E[`${w}_rx`] = { bytes: f.totals[w].received }, E[`${w}_tx`] = { bytes: f.totals[w].sent };
    const b = n.get(l);
    return { config_id: l, network_id: l, label: b?.label ?? f.label, traffic: E };
  }), i = Date.now();
  return { time: i, sampledAt: i, intervalMs: t, networks: a, sample: null };
}
const nt = new TextEncoder(), It = new TextDecoder("utf-8", { fatal: !0 }), rt = "myownmesh";
function at(e) {
  const t = e?.sdp?.match(/^a=fingerprint:(.+)$/m)?.[1].trim().toLowerCase();
  if (!t) throw new Error("The peer channel has no DTLS fingerprint.");
  return t;
}
function V(e) {
  return typeof e == "string" ? e.trim().slice(0, 96) : "";
}
function ot(e) {
  if (!(typeof e?.os != "string" || typeof e.cpu != "string" || !Number.isSafeInteger(e.ram_bytes) || e.ram_bytes < 0 || !Number.isSafeInteger(e.device_count) || e.device_count < 0))
    return {
      os: V(e.os),
      cpu: V(e.cpu),
      ram_bytes: e.ram_bytes,
      device_count: e.device_count,
      product: V(e.product)
    };
}
function Vt({ core: e, mesh: t, identity: n, boot: r, peerId: a, iceServers: i, direct: l, onDevice: f, onLatency: E, onChannel: b, onMeshFrame: w, onClose: g, initiate: v = !1, governance: y = !1, denial: p }) {
  const R = ce(crypto.getRandomValues(new Uint8Array(32)));
  let A = new e.BrowserHandshake(n.id, a, R), m;
  try {
    m = new RTCPeerConnection({ iceServers: i });
  } catch (s) {
    throw A.free(), s;
  }
  const x = /* @__PURE__ */ new Map();
  function W(s, d) {
    const T = s === "video" ? "video/h264" : "audio/opus", P = globalThis.RTCRtpReceiver?.getCapabilities?.(s)?.codecs?.filter((q) => q.mimeType.toLowerCase() === T && (s !== "video" || /packetization-mode=1/.test(q.sdpFmtpLine ?? "")));
    if (!(!P?.length || !m.addTransceiver))
      try {
        const q = d ?? m.addTransceiver(s, { direction: "sendrecv" });
        d && (q.direction = "sendrecv"), q.setCodecPreferences?.(P), x.set(s, q);
      } catch {
      }
  }
  function j(s, d) {
    const T = d === void 0 || d === 0 ? x.get(s) : m.getTransceivers().filter((ae) => ae.receiver.track.kind === s)[d];
    if (!D || L || ie === "browser" && d === void 0 || !T?.currentDirection?.includes("recv")) return;
    const P = T.receiver, q = s === "video" ? "video/h264" : "audio/opus";
    if (P.track.readyState === "live" && P.getParameters?.()?.codecs?.some((ae) => ae.mimeType.toLowerCase() === q)) return P;
  }
  const O = ce(crypto.getRandomValues(new Uint8Array(4))).slice(0, 6), U = [];
  let M, u, _ = 0, k, L = !1, K = !1, F, oe = !1, D = !1, Z = "", B = "", z = "", G = "", ee = !1, ie, se, Ne, Oe, Ue, We = [], Be = [], te, Ie, ve = 0, Ve = Promise.resolve(), ze = Promise.resolve();
  const je = setTimeout(I, 45e3);
  function I(s = !1) {
    if (!L) {
      if (L = !0, A?.free(), A = void 0, F?.free(), F = void 0, clearTimeout(je), clearTimeout(u), clearInterval(Ie), ke(new Error("The device disconnected.")), s === !0 && k?.readyState === "open") {
        const d = setTimeout(() => m.close(), 1e3);
        k.addEventListener("close", () => {
          clearTimeout(d), m.close();
        }, { once: !0 }), k.close();
      } else m.close();
      g();
    }
  }
  function Y(s) {
    if (k?.readyState !== "open") throw new Error("The peer channel is closed.");
    const d = nt.encode(JSON.stringify(s));
    F ? ge(F.seal(d)) : k.send(d), t && tt(t, s, "sent", d.byteLength);
  }
  function ge(s) {
    for (; s && (k.send(s), !(s.byteLength < 65535)); )
      s = F.flight();
  }
  function Ke() {
    K = !0;
    const s = p?.(a);
    if (s) {
      Y(s), I(!0);
      return;
    }
    Y({ kind: "approve" }), He();
  }
  let $e;
  function be() {
    f({ id: a, dataProtection: F ? "hybrid_tls" : "classical", name: Z, hostname: B, appVersion: z, os: G, app: ee, runtime: ie, presence: $e, summary: se, owner: Ne, fleetName: Oe, fleetOwner: Ue, capabilities: We, features: Be });
  }
  function ke(s) {
    if (!te) return;
    const { start: d, timer: T, resolve: P, reject: q } = te;
    if (clearTimeout(T), te = void 0, s) {
      q(s);
      return;
    }
    const ae = Math.max(1, Math.round(performance.now() - d));
    E?.(a, ae), P(ae);
  }
  function Se() {
    if (!D || L) return Promise.reject(new Error("The device is offline."));
    if (te) return te.result;
    const s = Date.now(), d = {
      t: s,
      start: performance.now(),
      timer: setTimeout(() => ke(new Error("No reply from the device.")), 5e3)
    };
    d.result = new Promise((T, P) => Object.assign(d, { resolve: T, reject: P })), te = d;
    try {
      Y({ kind: "ping", t: s });
    } catch {
      I();
    }
    return d.result;
  }
  let qe = n.capabilities;
  function Te(s = qe) {
    if (qe = s, !D || L) return;
    const d = n.screenFor?.(a), T = d ? [...s ?? [], d] : s;
    try {
      const P = Pt({ ...n, capabilities: T }, r);
      j("audio", 0) && P.payload.features.push("room-opus-v1"), Y(P);
    } catch {
      I();
    }
  }
  function He() {
    D || !K || !oe || (D = !0, clearTimeout(je), ve = performance.now(), Ie = setInterval(() => {
      e.mesh_peer_timed_out(performance.now() - ve) ? I() : Se().catch(() => {
      });
    }, e.mesh_heartbeat_ms()), be(), Te(), Se().catch(() => {
    }));
  }
  function Je(s) {
    Array.isArray(s?.tags) && s.tags.includes(st) && (ee = !0, ie = s.extra?.runtime === "browser" ? "browser" : void 0, z = V(s.app_version), se = ot(s.extra?.summary) ?? se, G = V(s.extra?.summary?.os) || G);
  }
  async function _t(s) {
    if (L || typeof s != "string" && !(s instanceof ArrayBuffer)) return;
    if ((s.byteLength ?? s.length) > 65535) throw new Error("Oversize mesh packet.");
    if (F) {
      if (typeof s == "string") throw new Error("Unprotected mesh frame.");
      if (s = F.open(new Uint8Array(s)), ge(F.flight()), !K && F.ready() && Ke(), !s || L) return;
    }
    const d = JSON.parse(typeof s == "string" ? s : It.decode(s));
    switch (t && d && tt(t, d, "received", typeof s == "string" ? nt.encode(s).byteLength : s.byteLength), D && (ve = performance.now()), d.kind) {
      case "hello": {
        if (!A) throw new Error("Unexpected hello.");
        const T = new Uint8Array(await crypto.subtle.exportKey("pkcs8", n.privateKey));
        try {
          if (L) return;
          const P = A.answer(JSON.stringify(d), at(m.localDescription), T);
          Z = V(d.label), Je(d.capabilities), Y(JSON.parse(P));
        } finally {
          T.fill(0);
        }
        break;
      }
      case "auth_response": {
        if (!A) throw new Error("Unexpected authentication response.");
        if (F = A.verify(
          JSON.stringify(d),
          at(m.remoteDescription),
          m.localDescription.type === "offer"
        ), A.free(), A = void 0, !F) {
          Ke();
          break;
        }
        oe = !1, ge(F.flight());
        break;
      }
      case "approve":
        oe = !0, He();
        break;
      case "deny":
        K && w?.(a, d), I();
        break;
      case "ping":
        D && Number.isSafeInteger(d.t) && Y({ kind: "pong", t: d.t });
        break;
      case "pong":
        D && te?.t === d.t && ke();
        break;
      case "capabilities_update":
        D && (Je(d.capabilities), be());
        break;
      case "channel": {
        const T = d.payload;
        D && d.channel === ut && typeof T?.node == "string" && T.node.split("-")[0] === a ? ($e = T, Z = V(T.label) || Z, B = V(T.hostname), G = V(T.summary?.os) || G, ee = !0, z = V(T.version) || z, se = ot(T.summary) ?? se, Ne = V(T.owner) || void 0, Oe = V(T.fleet_name) || void 0, Ue = V(T.fleet_owner) || void 0, We = (Array.isArray(T.capabilities) ? T.capabilities : []).filter((P) => typeof P?.id == "string" && typeof P.node == "string" && typeof P.label == "string" && typeof P.origin == "string" && P.node.split("-")[0] === a && P.id.split(":")[0].split("-")[0] === a && ["display", "input", "video", "audio"].includes(P.media) && ["source", "sink", "duplex"].includes(P.flow)), Be = (Array.isArray(T.features) ? T.features : []).filter((P) => typeof P == "string"), be()) : D && d.channel === "allmystuff/control/v1" && T?.t === "profile_request" ? Te() : D && typeof d.channel == "string" && b?.(a, d.channel, d.payload);
        break;
      }
      default:
        D && w?.(a, d);
    }
  }
  function Ge(s) {
    if (k || s.label !== rt) {
      s.close();
      return;
    }
    k = s, k.binaryType = "arraybuffer", k.addEventListener("open", () => {
      try {
        Y(JSON.parse(A.hello(n.name ?? "", O, JSON.stringify(Et), y)));
      } catch {
        I();
      }
    }), k.addEventListener("message", (d) => {
      Ve = Ve.then(() => _t(d.data)).catch(I);
    }), k.addEventListener("close", I), k.addEventListener("error", I);
  }
  async function Ye(s) {
    await m.setRemoteDescription(Ut(s));
    for (const d of U.splice(0)) await m.addIceCandidate(d).catch(() => {
    });
  }
  async function vt(s) {
    if (!L)
      switch (s.kind) {
        case "announce":
          if (M) {
            m.signalingState === "have-local-offer" && !u && _ < 2 && (u = setTimeout(() => {
              u = void 0, !(L || m.signalingState !== "have-local-offer") && (_++, l("offer", { offer_id: M, sdp: m.localDescription.sdp }));
            }, 200));
            break;
          }
          if (!v && n.id >= a) break;
          M = crypto.randomUUID(), W("video"), W("audio"), Ge(m.createDataChannel(rt)), await m.setLocalDescription(await m.createOffer()), await l("offer", { offer_id: M, sdp: m.localDescription.sdp });
          break;
        case "offer":
          if (M || typeof s.offer_id != "string") break;
          M = s.offer_id, await Ye({ type: "offer", sdp: s.sdp });
          for (const d of m.getTransceivers?.() ?? []) {
            const T = d.receiver.track.kind;
            x.has(T) || W(T, d);
          }
          await m.setLocalDescription(await m.createAnswer()), await l("answer", { offer_id: M, sdp: m.localDescription.sdp });
          break;
        case "answer":
          M === s.offer_id && m.signalingState === "have-local-offer" && await Ye({ type: "answer", sdp: s.sdp });
          break;
        case "candidate": {
          if (typeof s.candidate != "string") break;
          const d = {
            candidate: s.candidate,
            sdpMid: s.sdp_mid,
            sdpMLineIndex: s.sdp_mline_index,
            usernameFragment: s.username_fragment
          };
          m.remoteDescription ? await m.addIceCandidate(d).catch(() => {
          }) : U.length < 32 && U.push(d);
          break;
        }
      }
  }
  return m.addEventListener("datachannel", (s) => Ge(s.channel)), m.addEventListener("icecandidate", ({ candidate: s }) => {
    !L && s && l("candidate", {
      candidate: s.candidate,
      sdp_mid: s.sdpMid,
      sdp_mline_index: s.sdpMLineIndex,
      username_fragment: s.usernameFragment
    });
  }), m.addEventListener("connectionstatechange", () => {
    m.connectionState === "failed" && I();
  }), {
    // A reload can send a new offer while our answer to the old tab is
    // still waiting for ICE. Reuse retries of the same offer, and never
    // replace an outgoing offer or an established transport via signaling.
    supersededBy(s) {
      return s.kind === "offer" && typeof s.offer_id == "string" && !!s.offer_id && s.offer_id !== M && typeof s.sdp == "string" && m.remoteDescription?.type === "offer" && !k && (m.connectionState === "new" || m.connectionState === "connecting");
    },
    handle(s) {
      ze = ze.then(() => vt(s)).catch(I);
    },
    close: I,
    ping: Se,
    publishPresence: Te,
    receiver: j,
    callSender(s) {
      const d = x.get(s);
      if (!D || L || !d?.currentDirection?.includes("send")) return;
      const T = s === "video" ? "video/h264" : "audio/opus", P = d.sender.getParameters?.()?.codecs?.[0];
      if (P?.mimeType.toLowerCase() === T && (s !== "video" || /packetization-mode=1/.test(P.sdpFmtpLine ?? ""))) return d.sender;
    },
    canSendMedia() {
      return D && !L && k.readyState === "open" && k.bufferedAmount <= 65536;
    },
    sendChannel(s, d) {
      return this.sendMeshFrame({ kind: "channel", channel: s, payload: d });
    },
    sendMeshFrame(s) {
      if (!D || L) return !1;
      try {
        return Y(s), !0;
      } catch {
        return I(), !1;
      }
    }
  };
}
function zt({ identity: e, nearby: t, signal: n, onMessage: r, onClose: a }) {
  const i = t ? "allmystuff.local" : "127.0.0.1", l = new WebSocket("ws://" + i + ":47837/ams/local/v1");
  return new Promise((f, E) => {
    let b = !1, w = !1, g = !1;
    function v(A) {
      g || (g = !0, clearTimeout(R), l.close(), w ? a(A) : E(new Error(A)));
    }
    function y(A) {
      l.readyState !== WebSocket.OPEN || g || (l.send(JSON.stringify(A)), ye(pe, A.kind === "announce", "sent"));
    }
    const p = "Couldn't reach AMS on " + i + ". Check the discovery command and the site's local network permission.", R = setTimeout(() => v(p), 2e4);
    n.addEventListener("abort", () => v("Local discovery stopped."), { once: !0 }), l.addEventListener("close", () => v(w ? "Local discovery disconnected." : p)), l.addEventListener("error", () => v(p)), l.addEventListener("message", async (A) => {
      if (!(g || typeof A.data != "string" || A.data.length > 65536))
        try {
          const m = JSON.parse(A.data);
          if (b)
            if (w) {
              if (m.from === e.id || !["announce", "offer", "answer", "candidate"].includes(m.kind) || m.kind !== "announce" && m.peer_id !== m.from) return;
              try {
                Qe(m.from, 32);
              } catch {
                return;
              }
              ye(pe, m.kind === "announce", "received"), r(m);
            } else {
              if (m.ready !== pe) throw new Error();
              clearTimeout(R), w = !0, f({
                announce: () => y({ kind: "announce" }),
                direct: (x, W, j) => y({ ...j, to: x, kind: W })
              });
            }
          else {
            Qe(m.challenge, 32), b = !0;
            const x = new TextEncoder().encode("allmystuff/local-discovery/v1|" + m.challenge + "|" + e.id), W = new Uint8Array(await crypto.subtle.sign("Ed25519", e.privateKey, x));
            g || l.send(JSON.stringify({ device: e.id, signature: ce(W) }));
          }
        } catch {
          w || v("AMS could not verify the local discovery connection.");
        }
    });
  });
}
const Pe = () => Math.floor(Date.now() / 1e3);
async function jt({
  mesh: e,
  relay: t,
  relays: n,
  deviceId: r,
  signal: a,
  onMessage: i,
  onClose: l,
  discoveryOnly: f = !1,
  onRejoin: E,
  hasPeers: b = () => !1
}) {
  const { BrowserVenue: w, BrowserRelayRetry: g } = await De();
  a.throwIfAborted();
  const v = [...new Set(n?.length ? n : [t])], y = new w(e, r), p = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Set();
  let A = !1, m = !1;
  function x() {
    if (!m) {
      m = !0;
      for (const O of R) O();
      R.clear(), p.clear(), y.free();
    }
  }
  function W(O, U, M = {}) {
    if (m || !p.size) return;
    const u = y.publish(U, JSON.stringify({ ...M, kind: O, peer_id: r }), Pe());
    if (u) {
      for (const _ of p)
        if (_.readyState === WebSocket.OPEN)
          try {
            _.send(u), ye(e, O === "announce", "sent");
          } catch {
            _.close();
          }
    }
  }
  const j = {
    announce: () => W("announce"),
    direct: (O, U, M) => W(U, O, M)
  };
  return new Promise((O, U) => {
    let M = v.length;
    a.addEventListener("abort", () => {
      x(), U(a.reason);
    }, { once: !0 });
    for (const u of v) {
      let D = function() {
        if (m) return;
        if (clearTimeout(k), p.delete(_), _ = void 0, K || (K = !0, M--), !M && !p.size && !b()) {
          x(), A ? l("The venue disconnected.") : U(new Error("Couldn't open the venue. Check its address and TLS certificate."));
          return;
        }
        const B = L === void 0 ? 0 : performance.now() - L;
        k = setTimeout(Z, F.retry_ms(B));
      }, Z = function() {
        if (m) return;
        L = void 0;
        try {
          _ = new WebSocket(u);
        } catch {
          D();
          return;
        }
        const B = _;
        k = setTimeout(() => B.close(), 1e4), B.addEventListener("close", D, { once: !0 }), B.addEventListener("open", () => {
          if (!(m || _ !== B)) {
            clearTimeout(k);
            try {
              for (const z of y.subscriptions(Pe(), f)) B.send(z);
            } catch {
              B.close();
              return;
            }
            K || (K = !0, M--), p.add(B), A ? E?.() : (A = !0, O(j));
          }
        }, { once: !0 }), B.addEventListener("message", (z) => {
          if (m || _ !== B || typeof z.data != "string" || z.data.length > 65536) return;
          const G = y.receive(z.data, Pe());
          if (!G) {
            if (L === void 0 && z.data.startsWith('["EOSE"'))
              try {
                const [, ie] = JSON.parse(z.data);
                ie === "presence" && (L = performance.now());
              } catch {
              }
            return;
          }
          const ee = JSON.parse(G);
          f && ee.kind !== "announce" || (ye(e, ee.kind === "announce", "received"), i(ee));
        });
      }, _, k, L, K = !1;
      const F = new g(e, r, u), oe = () => {
        clearTimeout(k), _?.close(), F.free();
      };
      R.add(oe), Z();
    }
  });
}
const it = pt, Kt = [
  { urls: mt },
  { urls: wt, username: ht, credential: yt }
], $t = 12, qt = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function Js(e, t) {
  const n = e.trim().toLowerCase();
  if (n === pe) throw new Error("Use Find local devices to join the Local mesh.");
  if (!/^[a-z0-9_-]{3,64}$/.test(n))
    throw new Error("Use 3 to 64 letters, numbers, hyphens, or underscores for the mesh name.");
  let r;
  try {
    r = new URL(t.trim() || it);
  } catch {
    throw new Error("Enter a valid venue WebSocket URL.");
  }
  const a = ["localhost", "127.0.0.1", "[::1]"].includes(r.hostname);
  if (r.protocol !== "wss:" && !(a && r.protocol === "ws:") || r.username || r.password || r.search || r.hash)
    throw new Error("Use a wss:// venue URL. Local test venues can use ws://.");
  const i = r.href === it + "/" ? Kt : [];
  return { mesh: n, relay: r.href, iceServers: i };
}
function Gs(e, t, { onStatus: n, onDevices: r, onLatency: a, onChannel: i, onMeshFrame: l }, { targetPeer: f, mode: E, allowPeer: b, denial: w, local: g, directPeers: v } = {}) {
  const y = new AbortController(), p = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Map(), A = { ...t };
  At(A.displayId, () => {
    for (const u of p.values()) u.publishPresence();
  }, y.signal);
  let m, x, W, j;
  function O(u = "Disconnected") {
    if (!y.signal.aborted) {
      y.abort(), clearInterval(W), clearTimeout(j);
      for (const _ of p.values()) _.close(!0);
      n("idle", u), r([]);
    }
  }
  function U(u) {
    const _ = u.from;
    if (E === "announce" || E === "answer" && u.kind === "announce" || f && _ !== f || b && !b(_)) return;
    let k = p.get(_);
    if (k?.supersededBy(u) && (k.close(), k = void 0), !k) {
      if (p.size >= $t || !["announce", "offer", "candidate"].includes(u.kind)) return;
      try {
        k = Vt({
          core: m,
          mesh: e.mesh,
          identity: A,
          boot: qt,
          peerId: _,
          iceServers: e.iceServers,
          initiate: !!(f || v?.includes(_)),
          governance: !!l,
          denial: w,
          direct: (L, K) => x.direct(_, L, K),
          onLatency: a,
          onDevice: (L) => {
            y.signal.aborted || (R.set(_, L), r(Array.from(R.values())));
          },
          onChannel: i,
          onMeshFrame: l,
          onClose: () => {
            p.delete(_), R.delete(_) && (r(Array.from(R.values())), l && !y.signal.aborted && (!b || b(_)) && !j && (j = setTimeout(() => {
              j = void 0, x?.announce();
            }, 2e3)));
          }
        });
      } catch {
        return;
      }
      p.set(_, k);
    }
    k.handle(u);
  }
  function M() {
    for (const u of v) p.has(u) || U({ kind: "announce", from: u });
  }
  return n("connecting", "Opening the venue…"), De().then((u) => {
    if (m = u, !y.signal.aborted)
      return g ? zt({
        identity: t,
        nearby: g === "nearby",
        signal: y.signal,
        onMessage: U,
        onClose: O
      }) : jt({
        ...e,
        deviceId: t.id,
        signal: y.signal,
        onMessage: U,
        onClose: O,
        discoveryOnly: E === "announce",
        hasPeers: () => R.size > 0,
        onRejoin: () => {
          v ? M() : f || x?.announce();
        }
      });
  }).then((u) => {
    !u || y.signal.aborted || (x = u, n("joined", "Joined " + e.mesh), v ? (M(), v.length && (W = setInterval(M, 3e4))) : f || (x.announce(), W = setInterval(() => void x.announce(), 3e4)));
  }).catch((u) => O(u.message)), {
    close: O,
    rename(u) {
      if (!(y.signal.aborted || u === A.name)) {
        A.name = u;
        for (const _ of p.values()) _.publishPresence();
      }
    },
    setProfile(u) {
      if (!(y.signal.aborted || Object.keys(u).every((_) => A[_] === u[_]))) {
        Object.assign(A, u);
        for (const _ of p.values()) _.publishPresence();
      }
    },
    prunePeers(u) {
      for (const [_, k] of p)
        u(_) || k.close(!0);
    },
    sendMeshFrame(u, _) {
      return p.get(u)?.sendMeshFrame(_) ?? !1;
    },
    publishPresence(u, _) {
      p.get(u)?.publishPresence(_);
    },
    hasPeer(u) {
      return !y.signal.aborted && R.has(u);
    },
    isBrowser(u) {
      return R.get(u)?.runtime === "browser";
    },
    callSender(u, _) {
      return p.get(u)?.callSender(_);
    },
    receiver(u, _, k) {
      return p.get(u.split("-")[0])?.receiver(_, k);
    },
    canSendMedia(u) {
      return p.get(u)?.canSendMedia() ?? !1;
    },
    sendChannel(u, _, k) {
      return p.get(u.split("-")[0])?.sendChannel(_, k) ?? !1;
    },
    reconnectPeer(u) {
      const _ = p.get(u);
      return !_ || !x || y.signal.aborted ? !1 : (_.close(!0), v ? v.includes(u) && U({ kind: "announce", from: u }) : x.announce(), !0);
    },
    probe(u) {
      return p.get(u)?.ping() ?? Promise.reject(new Error("The device is offline."));
    }
  };
}
const ue = "mesh-history", Ht = 128;
function Q({ mesh: e, relay: t }) {
  return JSON.stringify([t, e]);
}
async function xe() {
  const e = await H("readonly", (n) => n.get(ue));
  if (e) return { ...e, enabled: Fe(e) };
  const t = await H("readonly", (n) => n.get("last-mesh"));
  return { active: null, enabled: [], last: t, meshes: t ? [t] : [] };
}
function Fe(e) {
  return e.enabled ?? (e.active ? [e.active] : []);
}
async function Ys({ mesh: e, relay: t, iceServers: n, relays: r }, a) {
  const i = { mesh: e, relay: t, iceServers: n, relays: r }, l = await xe();
  let f;
  return await H("readwrite", (E) => {
    const b = E.get(ue);
    return b.onsuccess = () => {
      const w = b.result ?? l, g = Q(i), v = Fe(w).filter((y) => Q(y) !== g);
      a && v.unshift(i), f = {
        enabled: v,
        active: v[0] ?? null,
        last: i,
        meshes: [i, ...w.meshes.filter((y) => Q(y) !== g)]
      }, E.put(f, ue);
    }, b;
  }), f;
}
async function Xs(e) {
  const t = await xe(), n = Q(e);
  return await H("readwrite", (r) => {
    const a = r.get(ue);
    return a.onsuccess = () => {
      const i = a.result ?? t, l = i.meshes.filter((w) => Q(w) !== n), f = Fe(i).filter((w) => Q(w) !== n), E = f[0] ?? null, b = i.last && Q(i.last) !== n ? i.last : l[0];
      r.put({ enabled: f, active: E, last: b, meshes: l }, ue), r.delete(_e(e));
    }, a;
  }), xe();
}
function _e(e) {
  return ["mesh-roster", Q(e)];
}
async function Qs(e) {
  return await H("readonly", (t) => t.get(_e(e))) ?? [];
}
function Jt(e, t) {
  const n = [];
  for (const r of t)
    JSON.stringify(e.get(r.id)) !== JSON.stringify(r) && (e.delete(r.id), e.set(r.id, r), n.push(r));
  for (const r of e.keys()) {
    if (e.size <= Ht) break;
    e.delete(r);
  }
  return n;
}
function Zs(e, t) {
  const n = _e(e);
  return H("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => {
      const i = new Map((a.result ?? []).map((l) => [l.id, l]));
      Jt(i, t), r.put(Array.from(i.values()), n);
    }, a;
  });
}
function ec(e, t) {
  const n = _e(e);
  return H("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => r.put((a.result ?? []).filter((i) => i.id !== t), n), a;
  });
}
export {
  cs as $,
  sn as A,
  an as B,
  Po as C,
  To as D,
  Eo as E,
  Ao as F,
  ko as G,
  bo as H,
  qo as I,
  Yo as J,
  Vi as K,
  pe as L,
  pt as M,
  Fn as N,
  Qo as O,
  ni as P,
  to as Q,
  Ha as R,
  Ja as S,
  Ya as T,
  Qa as U,
  Za as V,
  eo as W,
  Ga as X,
  ss as Y,
  ls as Z,
  Ui as _,
  Qe as a,
  en as a$,
  zs as a0,
  js as a1,
  Xa as a2,
  Ko as a3,
  $o as a4,
  Ho as a5,
  Ci as a6,
  ho as a7,
  ma as a8,
  wa as a9,
  va as aA,
  ka as aB,
  ga as aC,
  Br as aD,
  Pi as aE,
  po as aF,
  Aa as aG,
  Da as aH,
  Na as aI,
  Xr as aJ,
  Gr as aK,
  Yr as aL,
  Ir as aM,
  Vr as aN,
  $r as aO,
  Kr as aP,
  Ba as aQ,
  Hr as aR,
  Jr as aS,
  nn as aT,
  fo as aU,
  Ri as aV,
  Li as aW,
  Fi as aX,
  Mi as aY,
  xi as aZ,
  Di as a_,
  ha as aa,
  Vs as ab,
  Ws as ac,
  st as ad,
  Rr as ae,
  jr as af,
  Gt as ag,
  Yt as ah,
  cn as ai,
  ln as aj,
  Xt as ak,
  Qt as al,
  kt as am,
  Ln as an,
  rn as ao,
  qr as ap,
  co as aq,
  xr as ar,
  Wr as as,
  si as at,
  un as au,
  ya as av,
  _a as aw,
  Cr as ax,
  Dr as ay,
  Nr as az,
  Js as b,
  mn as b$,
  Zt as b0,
  tn as b1,
  Do as b2,
  Dn as b3,
  xn as b4,
  ua as b5,
  fa as b6,
  da as b7,
  pa as b8,
  go as b9,
  Ns as bA,
  Os as bB,
  ia as bC,
  Us as bD,
  xs as bE,
  Bs as bF,
  Is as bG,
  Go as bH,
  Jo as bI,
  ui as bJ,
  Io as bK,
  Oo as bL,
  Vo as bM,
  No as bN,
  Fo as bO,
  zo as bP,
  jo as bQ,
  Uo as bR,
  Wo as bS,
  Bo as bT,
  wo as bU,
  yo as bV,
  aa as bW,
  _o as bX,
  vo as bY,
  Wi as bZ,
  Bi as b_,
  Ni as ba,
  Oi as bb,
  Qr as bc,
  ca as bd,
  la as be,
  sa as bf,
  Xo as bg,
  Zo as bh,
  ti as bi,
  oo as bj,
  io as bk,
  so as bl,
  no as bm,
  ao as bn,
  qa as bo,
  ja as bp,
  Ka as bq,
  Va as br,
  ro as bs,
  us as bt,
  ds as bu,
  fs as bv,
  Ms as bw,
  $s as bx,
  Ds as by,
  Fs as bz,
  ct as c,
  Ar as c$,
  zi as c0,
  ji as c1,
  Ki as c2,
  $i as c3,
  Hi as c4,
  Ji as c5,
  Gi as c6,
  Yi as c7,
  Xi as c8,
  Qi as c9,
  ws as cA,
  So as cB,
  Mn as cC,
  St as cD,
  bn as cE,
  yn as cF,
  bt as cG,
  hn as cH,
  za as cI,
  fn as cJ,
  Sn as cK,
  Tn as cL,
  on as cM,
  gn as cN,
  kn as cO,
  pn as cP,
  Ee as cQ,
  dn as cR,
  ai as cS,
  Sa as cT,
  oi as cU,
  ri as cV,
  lo as cW,
  mo as cX,
  Pr as cY,
  Lo as cZ,
  Mo as c_,
  Zi as ca,
  es as cb,
  ts as cc,
  ns as cd,
  os as ce,
  is as cf,
  qi as cg,
  na as ch,
  ra as ci,
  oa as cj,
  ta as ck,
  Zr as cl,
  ea as cm,
  Ii as cn,
  C as co,
  Ei as cp,
  vs as cq,
  bs as cr,
  gs as cs,
  hs as ct,
  _s as cu,
  ys as cv,
  Cs as cw,
  Rs as cx,
  ms as cy,
  ps as cz,
  Q as d,
  Jn as d$,
  Ro as d0,
  Co as d1,
  vr as d2,
  wr as d3,
  hr as d4,
  ir as d5,
  _r as d6,
  yr as d7,
  kr as d8,
  Sr as d9,
  vi as dA,
  wi as dB,
  Nn as dC,
  zr as dD,
  sr as dE,
  cr as dF,
  ur as dG,
  lr as dH,
  Er as dI,
  On as dJ,
  br as dK,
  Xn as dL,
  ar as dM,
  or as dN,
  jn as dO,
  nr as dP,
  Vn as dQ,
  fr as dR,
  Un as dS,
  Wn as dT,
  Qn as dU,
  Zn as dV,
  Gn as dW,
  Yn as dX,
  Tr as dY,
  gr as dZ,
  Bn as d_,
  as as da,
  rs as db,
  Fr as dc,
  ii as dd,
  ba as de,
  Ur as df,
  Ta as dg,
  Or as dh,
  vn as di,
  Lr as dj,
  ci as dk,
  _i as dl,
  pi as dm,
  mi as dn,
  xo as dp,
  li as dq,
  bi as dr,
  Si as ds,
  Ea as dt,
  ki as du,
  fi as dv,
  di as dw,
  yi as dx,
  hi as dy,
  gi as dz,
  yt as e,
  qn as e0,
  er as e1,
  Ua as e2,
  $n as e3,
  Kn as e4,
  tr as e5,
  dr as e6,
  Hn as e7,
  mr as e8,
  rr as e9,
  Bt as eA,
  qs as eB,
  Rn as eC,
  Ys as eD,
  Mr as eE,
  Ia as eF,
  Mt as eG,
  Pn as eH,
  Xe as eI,
  pr as ea,
  $a as eb,
  zn as ec,
  In as ed,
  _n as ee,
  Ts as ef,
  Ss as eg,
  ks as eh,
  wn as ei,
  Es as ej,
  As as ek,
  Ps as el,
  Ma as em,
  Fa as en,
  xa as eo,
  La as ep,
  Ra as eq,
  uo as er,
  Ca as es,
  Ls as et,
  De as eu,
  xe as ev,
  Hs as ew,
  Cn as ex,
  Xs as ey,
  An as ez,
  ec as f,
  ht as g,
  wt as h,
  mt as i,
  Gs as j,
  Ks as k,
  Qs as l,
  Jt as m,
  o as n,
  jt as o,
  xt as p,
  Oa as q,
  Zs as r,
  En as s,
  Pa as t,
  H as u,
  Wa as v,
  ei as w,
  Nt as x,
  Ti as y,
  Ai as z
};

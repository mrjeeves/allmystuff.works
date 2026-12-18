const st = "allmystuff", Zt = "terminal", en = "files", tn = "camera", nn = "sites", rn = "kvm", an = "kvm_host_power", on = "device-support-v1";
function sn(e) {
  return e.scheme === "http" || e.scheme === "https";
}
function cn(e) {
  return Number.parseInt(e.slice(e.lastIndexOf(":") + 1), 10) || 0;
}
function ln(e) {
  return e.kind === "this" || e.app === !0;
}
function un(e, t) {
  let n = 0;
  for (const r of e)
    (r.kind === "this" ? t : r.online) && n++;
  return { online: n, total: e.length };
}
const he = "allmystuff-local-claim-v1";
function fn(e) {
  return e.label?.trim() || e.network_id?.trim() || e.config_id || "";
}
const dn = "rooms", pn = "chat-v2";
function mn(e) {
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
function wn(e) {
  return ct[e].color;
}
function hn(e, t) {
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
function yn(e) {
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
    const l = i.indexOf("-"), p = (l >= 0 ? i.slice(0, l) : i).split(".").slice(0, 3).map((E) => Number.parseInt(E, 10) || 0);
    for (; p.length < 3; ) p.push(0);
    return { core: p, pre: l >= 0 ? i.slice(l + 1) : "" };
  }, r = n(e), a = n(t);
  for (let i = 0; i < 3; i += 1)
    if (r.core[i] !== a.core[i]) return r.core[i] < a.core[i] ? -1 : 1;
  return r.pre === a.pre ? 0 : r.pre === "" ? 1 : a.pre === "" || r.pre < a.pre ? -1 : 1;
}
function vn(e, t) {
  return !e || !t ? !1 : gt(e, t) < 0;
}
function _n(e, t) {
  if (e === null) return "—";
  if (!t || t < 0) return Ae(e);
  const n = Ae(e), r = Ae(t), a = r.slice(r.indexOf(" ")), i = e / t * 100, l = i > 0 && i < 1 ? "<1" : String(Math.round(i));
  return (n.endsWith(a) ? n.slice(0, -a.length) : n) + "/" + r + " · " + l + "%";
}
function Ae(e) {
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
}, gn = ["#26bde5", "#9b75ef", "#ed569e", "#fe9271", "#ebbd4d", "#5ed18f", "#30cebb", "#7998ff", "#9ba7c2", "#484962"];
function bn(e) {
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
function kn(e = "", t = "", n = "") {
  const r = /^browser\b/i.test(e);
  return /\b(iOS|iPadOS|Android|iPhone|iPad|phone|tablet)\b/i.test(e + " " + t) || r && !t && /phone|ipad|tablet/i.test(n) ? "Phones" : r ? "Browsers" : "Computers";
}
function Sn(e) {
  return [e.control && "Mouse & keyboard", e.audio && "Audio", e.clipboard && "Clipboard"].filter(Boolean).join(" · ");
}
function En(e = "") {
  return e.replace(/^windows\b/i, "Windows");
}
function Tn(e, t) {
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
], Cn = Object.fromEntries(lt), Et = lt.map(([e]) => e);
function Pn(e, t, n, r) {
  const a = { refresh: e };
  for (const [i, l] of Object.entries(n))
    l && (a[i] = e);
  return t && (a.media = a.power = t, r && (a.remote = t)), a;
}
function An(e, t, n) {
  const r = Et.filter((i) => e[i]), a = n ? 0 : Math.max(0, Math.floor((t + 2) / 24));
  return { visible: r.slice(0, a), overflow: r.slice(a) };
}
function Tt() {
  return typeof document > "u" ? "" : document.documentElement.dataset.amsBuild ?? "";
}
function Ct(e) {
  const t = /<meta name="ams-build" content="((\d+\.\d+\.\d+(?:-[\w.-]+)?)\+[a-f0-9]{16})">/.exec(e);
  if (!t) throw new Error("Couldn’t verify the browser update. Try again later.");
  return { id: t[1], version: t[2] };
}
async function Pt(e) {
  const t = new URL("app/", document.baseURI);
  t.searchParams.set("ams-refresh", String(Date.now()));
  const n = await fetch(t, { cache: "no-store", redirect: "error", signal: e });
  if (!n.ok) throw new Error("Couldn’t reach the browser app. Check your connection.");
  return Ct(await n.text());
}
async function Ln(e) {
  if (await Pt(e), e?.aborted) return;
  const t = new URL(location.href);
  t.searchParams.set("ams-refresh", String(Date.now())), location.replace(t);
}
function Rn(e) {
  const t = new URL(location.href);
  t.searchParams.has("ams-refresh") && (t.searchParams.delete("ams-refresh"), history.replaceState(history.state, "", t));
  let n = 0;
  const r = () => {
    document.hidden || Date.now() - n < 6e4 || (n = Date.now(), e());
  };
  document.addEventListener("visibilitychange", r), window.addEventListener("pageshow", r), window.addEventListener("online", r), setInterval(r, 60 * 6e4), r();
}
async function At(e) {
  const t = new URL(e.href.replace(/\.js$/, "_bg.wasm")), n = Tt();
  n && (e.search = t.search = "?build=" + n);
  const r = await import(
    /* @vite-ignore */
    e.href
  );
  return await r.default({ module_or_path: t }), r;
}
const ut = "allmystuff/presence/v1", Lt = {
  tags: [st],
  extra: { runtime: "browser" }
}, ye = /* @__PURE__ */ new Map(), ft = new EventTarget();
function xn(e, t) {
  JSON.stringify(ye.get(e)) !== JSON.stringify(t ?? void 0) && (t ? ye.set(e, { icon: t.icon, color: t.color, trim: t.trim }) : ye.delete(e), ft.dispatchEvent(new Event(e)));
}
function Rt(e, t, n) {
  ft.addEventListener(e, t, { signal: n });
}
let we, dt;
function Oe() {
  if (!we) {
    const e = new URL(
      /* @vite-ignore */
      "./ams-browser-core.js",
      import.meta.url
    );
    we = At(e).then((t) => (dt = t.browser_profile, t)).catch((t) => {
      throw we = void 0, t;
    });
  }
  return we;
}
function xt(e, t) {
  const n = dt?.(e.displayId, e.name, t, Date.now(), JSON.stringify({
    capabilities: e.capabilities ?? [],
    claimable: e.claimable ?? !1,
    owner: e.owner,
    fleet_id: e.fleetId,
    fleet_name: e.fleetName
  }));
  if (!n) throw new Error("Could not generate the browser device profile.");
  const r = JSON.parse(n);
  return r.summary.product = St(), r.art = ye.get(e.displayId), e.chatFleet && (r.chat_fleet = e.chatFleet), { kind: "channel", channel: ut, payload: r };
}
const Mt = "allmystuff-browser", xe = "identity", _e = "current", Me = "abcdefghijklmnopqrstuvwxyz234567";
function fe(e) {
  let t = 0, n = 0, r = "";
  for (const a of e)
    for (n = n << 8 | a, t += 8; t >= 5; )
      t -= 5, r += Me[n >>> t & 31];
  return t && (r += Me[n << 5 - t & 31]), r;
}
function Dt() {
  return new Promise((e, t) => {
    const n = indexedDB.open(Mt, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(xe), n.onerror = () => t(n.error), n.onsuccess = () => e(n.result);
  });
}
async function J(e, t) {
  const n = await Dt();
  try {
    return await new Promise((r, a) => {
      const i = n.transaction(xe, e), l = t(i.objectStore(xe));
      i.oncomplete = () => r(l.result), i.onabort = () => a(l.error ?? i.error);
    });
  } finally {
    n.close();
  }
}
function Xe() {
  return J("readonly", (e) => e.get(_e));
}
async function Mn(e) {
  const t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey)), n = fe(t), r = await Oe();
  return { name: e.name, id: n, displayId: r.mesh_display_id(n) };
}
function Dn(e, { keepSuggested: t = !1 } = {}) {
  const n = e.trim();
  if (!n || n.length > 64) throw new Error("Enter a device name of up to 64 characters.");
  return J("readwrite", (r) => {
    const a = r.get(_e);
    return a.addEventListener("success", () => {
      const i = a.result;
      !i || t && !i.suggested || r.put({ ...i, name: n, suggested: !1 }, _e);
    }), a;
  }).then((r) => {
    if (!r) throw new Error("Create a browser device first.");
    return t && !r.suggested ? r : { ...r, name: n, suggested: !1 };
  });
}
async function Fn(e, { suggested: t = !1 } = {}) {
  const n = await Xe();
  if (n) return n;
  const { publicKey: r, privateKey: a } = await crypto.subtle.generateKey("Ed25519", !0, ["sign", "verify"]), i = { name: e, publicKey: r, privateKey: a, suggested: t };
  try {
    return await J("readwrite", (l) => l.add(i, _e)), i;
  } catch (l) {
    if (l?.name !== "ConstraintError") throw l;
    const p = await Xe();
    if (!p) throw l;
    return p;
  }
}
function Qe(e, t) {
  if (typeof e != "string" || e.length !== Math.ceil(t * 8 / 5))
    throw new Error("Invalid MyOwnMesh key.");
  const n = new Uint8Array(t);
  let r = 0, a = 0, i = 0;
  for (const l of e) {
    const p = Me.indexOf(l);
    if (p === -1) throw new Error("Invalid MyOwnMesh key.");
    a = a << 5 | p, r += 5, r >= 8 && (r -= 8, n[i++] = a >>> r & 255);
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
let ve;
function Nn(e) {
  ve = e;
}
function R(e) {
  return ve && Object.hasOwn(ve, e) ? ve[e] : void 0;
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
const Nt = "0.5.10";
async function On(e) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((r) => r.c), n = R("sharing_connection");
  return n ? await n({ payload: e }) : t("sharing_connection", { payload: e });
}
function Un(e) {
  return c("sharing_connection", { payload: { action: "device_style", ...e } });
}
async function Bn() {
  return await w("host_wifi_scan", {}) ?? { supported: !1, current: null, networks: [], note: null };
}
async function Wn(e, t, n) {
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
function In() {
  if (typeof navigator > "u") return !1;
  const e = navigator.userAgent;
  return /Android|iPhone|iPad|iPod/i.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 2;
}
function Vn() {
  return o() ? c("local_file_mapped_drives") : Promise.resolve([]);
}
async function c(e, t = {}) {
  const n = R(e);
  if (n) return await n(t);
  if (!o()) throw new Error("this action needs the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return r(e, t);
}
function zn() {
  return o() || R("local_file_locations") ? c("local_file_locations") : Promise.resolve([
    { id: "home", label: "Home", path: "/Users/you", kind: "favorite" },
    { id: "desktop", label: "Desktop", path: "/Users/you/Desktop", kind: "favorite" },
    { id: "documents", label: "Documents", path: "/Users/you/Documents", kind: "favorite" },
    { id: "downloads", label: "Downloads", path: "/Users/you/Downloads", kind: "favorite" }
  ]);
}
function jn() {
  return c("fleetfiles_local_desktop");
}
function Kn(e, t) {
  if (!o() && !R("local_file_list")) {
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
async function $n(e, t) {
  if (!o()) return () => {
  };
  const [{ listen: n }, { invoke: r }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./core-BGGCaPHL.js").then((h) => h.c)
  ]);
  let a = null, i = 0, l = null, p = !1;
  const E = X(await n(
    "allmystuff://local-directory-changed",
    ({ payload: h }) => {
      h.token === a && t(h);
    }
  )), k = () => {
    l !== null && window.clearTimeout(l), l = null;
  }, d = (h) => {
    h !== null && r("local_directory_unwatch", { token: h }).catch(() => {
    });
  }, _ = async () => {
    const h = a, b = await r("local_directory_watch", { path: e });
    if (p) {
      d(b.token);
      return;
    }
    a = b.token, i = Date.now() + b.leaseMs, d(h), g(b.leaseMs * 0.8);
  }, g = (h) => {
    k(), !(p || document.visibilityState !== "visible") && (l = window.setTimeout(() => {
      l = null, _().catch((b) => {
        console.info("Local directory watcher lease renewal failed:", b);
      });
    }, Math.max(1e3, h)));
  }, v = () => {
    if (document.visibilityState !== "visible") {
      k();
      return;
    }
    const h = i - Date.now();
    h <= 0 ? _().catch((b) => {
      console.info("Local directory watcher could not resume:", b);
    }) : g(h * 0.8);
  };
  document.addEventListener("visibilitychange", v);
  try {
    await _();
  } catch (h) {
    throw p = !0, document.removeEventListener("visibilitychange", v), E(), h;
  }
  return () => {
    p || (p = !0, k(), document.removeEventListener("visibilitychange", v), E(), d(a), a = null);
  };
}
async function qn(e, t, n, r) {
  const a = await c("chat_image", { path: e, size: t, sha256: n, id: r });
  return new Blob([a]);
}
function Jn(e) {
  return o() || R("local_file_preview") ? c("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function Hn(e) {
  return o() ? c("local_file_icon", { path: e }) : Promise.resolve(null);
}
function Gn(e, t = !1, n) {
  return c("local_file_open", { path: e, reveal: t, application: n });
}
function Yn(e) {
  return c("local_file_context_menu", { path: e });
}
function Xn(e, t, n = !1) {
  return c("local_file_mkdir", { parent: e, name: t, unique: n });
}
function Qn(e, t) {
  return c("local_file_rename", { path: e, name: t });
}
function Zn(e) {
  return c("local_file_trash", { paths: e });
}
function er(e, t, n, r = []) {
  return c("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function tr() {
  return c("local_file_operation_undo");
}
function nr() {
  return c("local_file_operation_redo");
}
function rr() {
  return c("local_file_operation_state");
}
function ar(e) {
  return c("local_file_clipboard_set", { paths: e });
}
function or() {
  return c("local_file_clipboard_get");
}
function ir(e, t) {
  return c("local_file_transfer_scan", { id: e, paths: t });
}
function sr(e, t, n, r, a, i) {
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
function cr(e) {
  return c("local_file_transfer_cancel", { id: e });
}
function lr(e) {
  return c("local_file_operation_dismiss", { id: e });
}
async function ur() {
  try {
    return await c("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function fr(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function dr() {
  return o() ? c("fleet_storage_local_volumes") : Promise.resolve([]);
}
function pr(e, t, n = 256) {
  return c("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function mr(e, t, n = 256) {
  return c("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function wr(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t("allmystuff://fleetfiles-changed", e));
}
function hr(e, t, n = 128) {
  return c("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function yr(e) {
  return c("fleetfiles_activity", { paths: e });
}
function vr(e, t) {
  return c("fleetfiles_storage_action", { paths: e, action: t });
}
function _r(e) {
  return c("fleetfiles_materialize", { path: e });
}
function gr(e, t) {
  return c("fleetfiles_restore_version", { path: e, version: t });
}
function br() {
  return c("fleet_storage_status");
}
function kr(e) {
  return c("fleet_storage_set_policy", { policy: e });
}
function Sr(e, t, n, r) {
  return c("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function Er(e, t) {
  return c("fleet_storage_set_device_role", { device: e, role: t });
}
async function Tr(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://fleet-storage",
    (n) => e(n.payload.plan)
  );
}
function Cr(e, t) {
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
function Pr() {
  return o() || R("files_canvas_snapshot") ? c("files_canvas_snapshot") : Promise.resolve([]);
}
function Ar() {
  return o() ? c("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function Lr() {
  return o() ? c("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function Rr(e) {
  return o() || R("files_canvas_apply") ? c("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function xr(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t(
    "allmystuff://files-canvas",
    (n) => e(n.payload.records)
  ));
}
async function Mr() {
  if (!o()) return Nt;
  try {
    const { getVersion: e } = await import("./app-b81A3SEq.js");
    return await e();
  } catch (e) {
    return console.warn("app version unavailable:", e), null;
  }
}
async function Dr(e) {
  if (o())
    try {
      const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
      await t().setTitle(e), window.dispatchEvent(new CustomEvent("allmystuff:window-title", { detail: e }));
    } catch (t) {
      console.warn("set window title failed:", t);
    }
}
async function w(e, t) {
  const n = R(e);
  if (n) return await n(t ?? {});
  if (!o()) return null;
  try {
    const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
    return await r(e, t);
  } catch (r) {
    return console.warn(`backend command ${e} failed:`, r), null;
  }
}
function Fr(e) {
  console.info(e), w("client_log", { line: e });
}
function Nr() {
  return w("scan_self");
}
let S;
function Or(e) {
  return !!S && !S.hasVideoTrack(e);
}
function Ur(e) {
  S = e;
}
function Br(e, t, n, r, a, i) {
  return S ? Promise.resolve(S.connect(e, t, n, a ?? void 0, r, i ?? void 0)) : w("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: a ?? null,
    room: i ?? null
  });
}
function Wr(e, t) {
  return S ? (S.tune(e, t), Promise.resolve(null)) : w("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function Ir(e) {
  return w("route_dials", { routeId: e });
}
function Vr(e, t) {
  return w("labs_set", { on: e, feature: null });
}
function zr(e) {
  return S ? (S.refresh(e), Promise.resolve(null)) : w("video_refresh", { routeId: e });
}
function jr(e, t, n, r) {
  return S ? (S.feedback(e, t, n, r), Promise.resolve(null)) : w("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function Kr(e, t = !1) {
  return S ? (S.disconnect(e, t), Promise.resolve(null)) : w("disconnect_route", { routeId: e, closeApplication: t });
}
function $r(e) {
  return w("retain_route", { routeId: e });
}
async function qr(e, t, n, r) {
  if (!o()) return null;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  return a("drive_map", { target: e, root: t, label: n, mount: r });
}
async function Jr(e, t, n, r) {
  if (!o()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await a("drive_map_from", { source: e, root: t, label: n, mount: r });
}
async function Hr() {
  if (!o()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return e("native_drives");
}
async function Gr() {
  if (!o()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return (await e("drive_mappings")).mappings ?? [];
}
async function Yr(e) {
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("drive_refresh", { mapping: e });
}
async function Xr(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("drive_unmap", { mapping: e, source: t, target: n });
}
async function Qr(e, t, n) {
  if (!o()) return null;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return await r("folder_share_from", { source: e, path: t, label: n });
}
async function Zr(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("folder_open", { source: e, folder: t, mount: n });
}
async function ea(e, t, n, r) {
  if (!o()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await a("folder_open_on", { target: e, source: t, folder: n, mount: r });
}
async function ta(e, t, n, r) {
  if (!o()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await a("kvm_media_stage", { source: e, kvm: t, path: n, label: r });
}
async function na(e) {
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("kvm_media_unmount", { kvm: e });
}
async function ra() {
  if (!o()) return null;
  const { open: e } = await import("./index-CkROt015.js"), t = await e({
    multiple: !1,
    directory: !1,
    filters: [{ name: "Bootable disk images", extensions: ["iso", "img"] }]
  });
  return typeof t == "string" ? t : null;
}
async function aa(e, t = !1) {
  if (R("claim_node")) return c("claim_node", { node: e, publicOnce: t });
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("claim_node", { node: e, publicOnce: t });
}
async function oa(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("share_grant", { person: e, node: t, grant: n });
}
async function ia(e, t) {
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("share_revoke", { person: e, grantId: t });
}
async function sa(e) {
  if (R("share_stop")) return c("share_stop", { person: e });
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function ca(e) {
  !o() && !R("upgrade_node") || await c("upgrade_node", { node: e });
}
async function la(e) {
  !o() && !R("restart_node") || await c("restart_node", { node: e });
}
async function ua() {
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function fa(e) {
  !o() && !R("restart_device") || await c("restart_device", { node: e });
}
async function da(e) {
  !o() && !R("refresh_node") || await c("refresh_node", e ? { node: e } : {});
}
function pa(e, t) {
  return o() || R("set_claimable") ? c("set_claimable", { claimable: e, publicMeshes: t }) : Promise.resolve(null);
}
function ma(e) {
  return o() || R("set_public_claims") ? c("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function wa(e, t = !1) {
  if (R("claim_via_code")) return c("claim_via_code", { code: e, publicOnce: t });
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function ha(e, t) {
  !o() && !R("kvm_attach") || await c("kvm_attach", { node: e, target: t });
}
async function ya(e) {
  !o() && !R("kvm_detach") || await c("kvm_detach", { node: e });
}
async function va(e, t) {
  !o() && !R("kvm_mesh_add") || await c("kvm_mesh_add", { node: e, networkId: t });
}
async function _a(e, t) {
  !o() && !R("kvm_mesh_remove") || await c("kvm_mesh_remove", { node: e, networkId: t });
}
async function ga(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function ba(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function ka() {
  return w("session_snapshot");
}
async function Sa(e, t, n = !1) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function Ot() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function Ea(e, t) {
  return S ? (S.input(e, t), Promise.resolve(null)) : w("send_input", { routeId: e, action: t });
}
async function Ta(e) {
  if (S) return c("clipboard_paste", { routeId: e });
  if (!o()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function Ca(e, t) {
  if (S) return c("clipboard_drop", { routeId: e, files: t });
  if (!o()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function Pa(e) {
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
    const l = i.position.x / r, p = i.position.y / r;
    i.type === "over" ? e({ type: "over", x: l, y: p }) : e({ type: i.type, paths: i.paths, x: l, y: p });
  });
}
function Aa(e) {
  return S ? c("clipboard_pull", { routeId: e }) : w("clipboard_pull", { routeId: e });
}
function Ut(e, t, n) {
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
async function La(e, t, n) {
  if (S) return S.watchVideo(e, t);
  if (!o()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((d) => d.c), { listen: a } = await import("./event-BZd9QWXi.js"), i = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let l = !1;
  const p = Ft(async () => {
    const d = await r("video_poll", { routeId: e });
    if (l || !(d instanceof ArrayBuffer)) return;
    const _ = new DataView(d);
    let g = 0;
    for (; g + 4 <= d.byteLength; ) {
      const v = _.getUint32(g, !0);
      if (g += 4, v === 0 || g + v > d.byteLength) break;
      const h = Ut(d, g, v);
      g += v, h && t(h);
    }
  }), E = await a("allmystuff://video-ready", (d) => {
    d.payload === e && p.request();
  }), k = setInterval(p.request, 16);
  return () => {
    l = !0, p.stop(), clearInterval(k), E(), r("video_unwatch", { routeId: e, token: i }).catch(() => {
    });
  };
}
async function Ra(e, t) {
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
async function xa(e, t) {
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
async function Ma(e, t) {
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function Da() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function Fa() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function Na(e, t) {
  if (S) return S.sendTerminal(e, t);
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function Oa(e, t) {
  if (S) return S.watchTerminal(e, t);
  if (!o()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((d) => d.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("term_watch", { routeId: e });
  let i = !1, l = !1;
  const p = async () => {
    if (!(i || l)) {
      l = !0;
      try {
        const d = await n("term_poll", { routeId: e });
        if (i || !(d instanceof ArrayBuffer)) return;
        const _ = new DataView(d);
        let g = 0;
        for (; g + 4 <= d.byteLength; ) {
          const v = _.getUint32(g, !0);
          if (g += 4, g + v > d.byteLength) break;
          v > 0 && t(new Uint8Array(d.slice(g, g + v))), g += v;
        }
      } catch {
      } finally {
        l = !1;
      }
    }
  }, E = await r("allmystuff://term-ready", (d) => {
    d.payload === e && p();
  }), k = setInterval(() => void p(), 50);
  return p(), () => {
    i = !0, clearInterval(k), E(), n("term_unwatch", { routeId: e, token: a }).catch(() => {
    });
  };
}
async function Ua(e) {
  if (S) return S.onTermExit(e);
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function Ba(e) {
  if (S) return S.onTermResize(e);
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function Wa(e) {
  return S ? (S.requestTerminalSessions(e), null) : w("terminal_sessions", { node: e });
}
async function Ia(e) {
  if (S) return S.onTerminalSessions(e);
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function Va(e) {
  o() && await w("open_files_window", { node: e });
}
function za() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
async function ja(e, t) {
  if (!o()) return;
  const n = typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  await c("open_files_workspace_window", { target: e, title: t, instance: n });
}
function Ka() {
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
function $a(e, t) {
  if (S) {
    const n = S.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return c("connect_route", { from: e, to: t, media: "generic" });
}
let de;
function qa(e) {
  de = e;
}
async function Ja(e, t) {
  if (de) return de.sendEvent(e, t);
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function Ha(e, t) {
  if (de) return de.watch(e, t);
  if (!o()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((_) => _.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("file_watch", { routeId: e }), i = new TextDecoder();
  let l = !1, p = !1;
  const E = async () => {
    if (!(l || p)) {
      p = !0;
      try {
        const _ = await n("file_poll", { routeId: e });
        if (l || !(_ instanceof ArrayBuffer)) return;
        const g = new DataView(_);
        let v = 0;
        for (; v + 4 <= _.byteLength; ) {
          const h = g.getUint32(v, !0);
          if (v += 4, h === 0 || v + h > _.byteLength) break;
          try {
            t(
              JSON.parse(
                i.decode(new Uint8Array(_, v, h))
              )
            );
          } catch {
          }
          v += h;
        }
      } catch {
      } finally {
        p = !1;
      }
    }
  }, k = await r("allmystuff://file-ready", (_) => {
    _.payload === e && E();
  }), d = setInterval(() => void E(), 100);
  return E(), X(() => {
    l = !0, clearInterval(d);
    const _ = k();
    return n("file_unwatch", { routeId: e, token: a }).catch(() => {
    }), _;
  });
}
function Ga(e, t, n) {
  return c("chat_action", { payload: { action: "photo_cache", id: e, save: t, folder: n } });
}
async function Ya(e, t, n, r) {
  if (!o()) throw new Error("Downloads need the desktop app");
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  return await a("file_download", { routeId: e, req: t, name: n, folder: r });
}
async function Xa(e, t, n, r, a) {
  if (!o()) throw new Error("Opening a fleet file needs the desktop app");
  return c("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: a
  });
}
async function Qa(e, t) {
  return o() ? c("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function Za(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function eo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function to(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function no(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function ro(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function ao(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function oo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function io(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function so(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function co(e, t) {
  return await w("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function lo(e, t) {
  return w("room_set_share_peers", { tokens: e, members: t });
}
function uo(e) {
  return w("room_unshare", { tokens: e });
}
function fo(e, t) {
  return w("room_scope_set", { room: e, members: t });
}
function po(e) {
  return w("room_scope_leave", { room: e });
}
async function mo(e = "Share files with the room") {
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
async function wo(e = "Choose a drive or folder to map") {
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
async function ho(e) {
  if (o()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function yo() {
  if (o()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function vo(e) {
  if (o()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function _o() {
  if (!o()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function go(e) {
  if (!o()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function bo() {
  return w("owned_roster");
}
async function ko(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function So() {
  if (R("fleet_leave")) return c("fleet_leave");
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function Eo() {
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function To() {
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function Co(e, t) {
  if (R("fleet_kick")) return c("fleet_kick", { device: e });
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function Po(e) {
  return c("fleet_start", { name: e });
}
async function Ao(e) {
  if (R("fleet_set_name")) return c("fleet_set_name", { name: e });
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
function Lo(e) {
  return c("fleet_management", { input: e });
}
async function Ro(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function xo(e, t) {
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function Mo(e, t, n) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("fleet_set_hubs", {
    hubs: e,
    redundancy: t ?? null,
    code: n ?? null
  });
}
async function Do() {
  if (!o()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
async function Fo() {
  if (!o()) throw new Error("desktop app only");
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_enroll");
}
async function No(e) {
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function Oo() {
  return c("agent_skill_integrations");
}
function Uo(e) {
  return c("agent_skill_install", { harness: e });
}
function Bo() {
  return w("machine_specs");
}
function Wo(e, t = "status", n, r) {
  return c("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function Io(e, t) {
  if (!o()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function Vo(e, t) {
  if (!o()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function zo() {
  const e = await w("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function jo(e, t, n, r) {
  if (!o()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await a("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function Ko(e, t) {
  if (!o()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function $o(e) {
  if (!o()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function qo() {
  const e = await w("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function Jo() {
  const e = await w("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function Ho() {
  await w("cec_cancel_dial");
}
async function Go(e) {
  !o() && !R("forget_node") || await c("forget_node", { node: e });
}
async function Yo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function Xo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function Qo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function Zo(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function ei(e, t) {
  return w("cec_chat_send", { peer: e, text: t });
}
async function ti(e) {
  const t = await w("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function ni(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function ri(e, t) {
  return await w("room_send", { members: e, message: t }) ?? 0;
}
async function ai(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function oi(e) {
  o() && await w("open_room_window", { room: e });
}
function ii() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function si(e) {
  if (!o()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function ci(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function li() {
  if (o())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function ui(e, t) {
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
async function fi() {
  if (!o()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (Ot() || Wt()?.startsWith("cap:")) && w("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function Bt() {
  if (!o()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function di(e) {
  let t = !1, n = 0;
  const r = () => {
    const a = ++n;
    Bt().then(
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
async function pi(e, t, n = "automatic", r) {
  return await w("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function mi(e) {
  return await w("saved_console_popouts", { node: e }) ?? [];
}
function Wt() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function wi() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function hi(e, t = !1) {
  return c("open_toolbox_window", { peer: e, support: t });
}
async function yi(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return X(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const vi = (e) => c("toolbox", { node: e, operation: { kind: "catalog" } }), _i = (e) => c("toolbox", { node: e, operation: { kind: "health" } }), gi = () => c("toolbox", { node: "local", operation: { kind: "cached_health" } }), bi = (e) => c("toolbox", { node: e, operation: { kind: "fix_all" } }), ki = (e) => c("toolbox", { node: e, operation: { kind: "fix_all_status" } }), Si = (e) => c("toolbox", { node: e, operation: { kind: "recent_events" } });
async function Ei(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const Ti = (e, t) => c("toolbox", { node: e, operation: { kind: "start", tool: t } }), Ci = (e, t) => c("toolbox", { node: e, operation: { kind: "status", run: t } });
async function Pi(e) {
  await c("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const Ai = (e, t, n, r, a) => c("toolbox", {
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
async function Li(e) {
  if (!o()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function Ri() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
async function xi(e) {
  o() && await w("open_chat_window", { peer: e });
}
function Mi() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function Di(e) {
  if (!o()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function Fi(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function Ni() {
  const e = await w("site_scan");
  return Array.isArray(e) ? e : null;
}
async function Oi() {
  const e = await w("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function Ui(e) {
  if (!o()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function Bi(e, t, n = !0, r = n) {
  return w("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function Wi(e, t, n = !0) {
  if (!o()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function Ii() {
  const e = await w("site_mappings");
  return Array.isArray(e) ? e : [];
}
function Vi(e) {
  return w("site_remote_list", { node: e });
}
function zi(e, t) {
  return w("site_remote_set_exposed", { node: e, exposed: t });
}
async function ji(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function Ki() {
  return w("update_status");
}
function $i() {
  return w("component_status");
}
async function qi(e) {
  if (!o()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function Ji(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function Hi() {
  return w("update_check");
}
function Gi() {
  return w("update_apply");
}
async function Yi() {
  if (!o()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function Xi(e) {
  return w("update_set_prefs", { prefs: e });
}
function Qi() {
  return w("update_latest_version");
}
function Zi() {
  return w("service_status");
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
function es() {
  return me("service_install");
}
function ts() {
  return me("service_start");
}
function ns() {
  return me("service_stop");
}
function rs() {
  return me("service_restart");
}
function as() {
  return me("service_uninstall");
}
function os() {
  return w("debug_logging_get");
}
async function is(e) {
  if (!o()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function ss() {
  return w("window_behavior_get");
}
function cs(e) {
  return w("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function ls(e, t) {
  return c("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function us(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t("allmystuff://auto-hide-mouse-changed", e));
}
function fs() {
  return w("autostart_get");
}
async function ds(e) {
  if (!o()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function ps(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function ms(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function ws(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return X(await t("allmystuff://backend-ready", () => e()));
}
async function B(e, t) {
  return c(e, t);
}
const hs = () => B("mesh_identity"), ys = (e) => B("mesh_identity_set_label", { label: e });
async function vs() {
  const e = await B("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const _s = (e, t) => c("set_performance_foreground", { foreground: e, observedAt: t }), gs = () => c("performance_history"), bs = (e = !1) => c("performance_temperatures", { refreshCpu: e }), ks = () => c("performance_settings"), Ss = (e) => c("set_performance_settings", { settings: e }), Es = (e) => c("performance_sampling", { patch: e });
async function Ts(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function Cs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function Ps(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const As = (e = !1) => c("performance_pawnio", { install: e }), Ls = (e) => c("traffic_capture", { action: e });
async function Rs(e) {
  if (R("on_traffic_capture")) return c("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const xs = () => c("open_performance_window"), Ms = (e) => c("resize_performance_window", { compact: e }), Ds = (e) => c("open_performance_destination", { destination: e });
async function Fs(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function Ns(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function Os(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Us = (e) => B("mesh_network_add", { config: e }), Bs = (e) => B("mesh_network_update", { config: e }), Ws = (e) => B("mesh_network_remove", { network: e });
async function Is() {
  const e = await B("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const Vs = (e, t) => B("network_set_enabled", { network: e, enabled: t }), zs = (e = {}) => B("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function js() {
  const e = await B(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function Ks(e) {
  const t = await B("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const $s = (e, t, n) => B("mesh_roster_approve", { network: e, deviceId: t, label: n }), qs = (e, t) => B("mesh_roster_remove", { network: e, deviceId: t });
async function Js(e) {
  const t = await B("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function Hs() {
  if (!o()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function Gs(e) {
  if (!o()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://event",
    (n) => e(n.payload)
  );
}
const pt = "wss://myownmesh.com", mt = "stun:stun.myownmesh.com:3478", wt = "turn:turn.myownmesh.com:3478", ht = "guest", yt = "theguestpassword";
function It() {
  return `net_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function Ys(e) {
  const t = e.signaling ?? [pt], n = e.stun ?? [mt], r = e.turn ?? [
    {
      url: wt,
      username: ht,
      credential: yt
    }
  ];
  return {
    id: It(),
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
async function Xs(e, t) {
  if (R("mesh_network_export_file"))
    return B("mesh_network_export_file", { path: e, config: t });
  if (!o()) return null;
  const { save: n } = await import("./index-CkROt015.js"), r = await n({
    defaultPath: e,
    filters: [{ name: "AllMyStuff network settings", extensions: ["json"] }]
  });
  return r ? (await B("mesh_network_export_file", {
    path: r,
    config: t
  }), r) : null;
}
function Vt(e) {
  const { type: t, sdp: n } = e;
  if (!n?.includes("msid:myownmesh video-0")) return e;
  const r = n.split(/(?=^m=)/m).map((a) => {
    if (!a.startsWith("m=video ") || !/^a=msid:myownmesh video-0\s*$/m.test(a)) return a;
    const i = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
    for (const k of a.split(/\r?\n/)) {
      const d = /^a=rtpmap:(\d+) H264\/90000\s*$/i.exec(k);
      d && i.add(d[1]);
      const _ = /^a=fmtp:(\d+) (.+)/.exec(k);
      _ && /(?:^|;)\s*packetization-mode=1\s*(?:;|$)/.test(_[2]) && l.add(_[1]);
    }
    const p = (k) => i.has(k) && l.has(k);
    if (![...i].some(p)) return a;
    const E = a.replace(/^a=extmap:\d+(?:\/\w+)? http:\/\/www\.ietf\.org\/id\/draft-holmer-rmcat-transport-wide-cc-extensions-01[ \t]*\r?\n/gm, "");
    return t !== "offer" ? E : E.replace(/^(m=video \S+ \S+ )(.+)/, (k, d, _) => {
      const g = _.trim().split(/\s+/);
      return d + [...g.filter(p), ...g.filter((v) => !p(v))].join(" ");
    });
  }).join("");
  return { ...e, sdp: r };
}
const Z = () => ({ received: 0, sent: 0 }), oe = /* @__PURE__ */ new Map(), De = /* @__PURE__ */ new Set(), Ze = 12e4;
let $ = { status: "idle" }, Le = 0, et;
function Fe(e) {
  return {
    config_id: e,
    network_id: e,
    label: e,
    totals: {
      app: Z(),
      app_frames: Z(),
      control: Z(),
      keepalive: Z(),
      gossip: Z(),
      other: Z(),
      presence: Z(),
      negotiation: Z()
    }
  };
}
function ae(e, t, n, r) {
  const a = /^cec-/.test(e) ? "Support" : e.startsWith("amsclaim-") ? "Claiming" : e;
  let i = oe.get(a);
  if (i || (oe.size >= 128 && oe.delete(oe.keys().next().value), i = Fe(a), oe.set(a, i)), i.totals[t][n] += r, $.status === "running" && Date.now() < $.endsAt) {
    let l = $.meshes.find((p) => p.config_id === a);
    l || (l = Fe(a), $.meshes.push(l)), l.totals[t][n] += r;
  }
}
function ge(e, t, n) {
  ae(e, t ? "presence" : "negotiation", n, 1);
}
function tt(e, t, n, r) {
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
function zt() {
  const e = structuredClone($);
  for (const t of De) t(e);
  return e;
}
function jt(e) {
  return e === "start" && $.status !== "running" && (Le = Date.now(), $ = { status: "running", partial: !1, endsAt: Le + Ze, meshes: [] }, et = setInterval(() => jt(), 3e3)), $.status === "running" && (e === "stop" || Date.now() >= $.endsAt) && (clearInterval(et), $ = { status: "complete", partial: !1, elapsedMs: Math.min(Ze, Date.now() - Le), meshes: $.meshes }), zt();
}
function Qs(e) {
  return De.add(e), () => {
    De.delete(e);
  };
}
function Zs(e, t) {
  const n = new Map(e.map((l) => [l.network_id, l])), r = /* @__PURE__ */ new Set([...n.keys(), ...oe.keys()]), a = Array.from(r, (l) => {
    const p = oe.get(l) ?? Fe(l), E = {};
    for (const d of ["app", "control", "keepalive", "gossip", "other"])
      E[`${d}_rx`] = { bytes: p.totals[d].received }, E[`${d}_tx`] = { bytes: p.totals[d].sent };
    const k = n.get(l);
    return { config_id: l, network_id: l, label: k?.label ?? p.label, traffic: E };
  }), i = Date.now();
  return { time: i, sampledAt: i, intervalMs: t, networks: a, sample: null };
}
const nt = new TextEncoder(), Kt = new TextDecoder("utf-8", { fatal: !0 }), rt = "myownmesh";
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
function $t({ core: e, mesh: t, identity: n, boot: r, peerId: a, iceServers: i, direct: l, onDevice: p, onLatency: E, onChannel: k, onMeshFrame: d, onClose: _, initiate: g = !1, governance: v = !1, denial: h }) {
  const b = fe(crypto.getRandomValues(new Uint8Array(32)));
  let P = new e.BrowserHandshake(n.id, a, b), m;
  try {
    m = new RTCPeerConnection({ iceServers: i });
  } catch (s) {
    throw P.free(), s;
  }
  const D = /* @__PURE__ */ new Map();
  function F(s, f) {
    const T = s === "video" ? "video/h264" : "audio/opus", L = globalThis.RTCRtpReceiver?.getCapabilities?.(s)?.codecs?.filter((q) => q.mimeType.toLowerCase() === T && (s !== "video" || /packetization-mode=1/.test(q.sdpFmtpLine ?? "")));
    if (!(!L?.length || !m.addTransceiver))
      try {
        const q = f ?? m.addTransceiver(s, { direction: "sendrecv" });
        f && (q.direction = "sendrecv"), q.setCodecPreferences?.(L), D.set(s, q);
      } catch {
      }
  }
  function j(s, f) {
    const T = f === void 0 || f === 0 ? D.get(s) : m.getTransceivers().filter((ce) => ce.receiver.track.kind === s)[f];
    if (!M || u || se === "browser" && f === void 0 || !T?.currentDirection?.includes("recv")) return;
    const L = T.receiver, q = s === "video" ? "video/h264" : "audio/opus";
    if (L.track.readyState === "live" && L.getParameters?.()?.codecs?.some((ce) => ce.mimeType.toLowerCase() === q)) return L;
  }
  const H = fe(crypto.getRandomValues(new Uint8Array(4))).slice(0, 6), O = [];
  let x, U, K = 0, A, u = !1, y = !1, C, z = !1, M = !1, ie = "", le = "", te = "", N = "", W = !1, se, G, ue, ne, Y, Be = [], We = [], re, Ie, ke = 0, Ve = Promise.resolve(), ze = Promise.resolve();
  const je = setTimeout(I, 45e3);
  function I(s = !1) {
    if (!u) {
      if (u = !0, P?.free(), P = void 0, C?.free(), C = void 0, clearTimeout(je), clearTimeout(U), clearInterval(Ie), Te(new Error("The device disconnected.")), s === !0 && A?.readyState === "open") {
        const f = setTimeout(() => m.close(), 1e3);
        A.addEventListener("close", () => {
          clearTimeout(f), m.close();
        }, { once: !0 }), A.close();
      } else m.close();
      _();
    }
  }
  function Q(s) {
    if (A?.readyState !== "open") throw new Error("The peer channel is closed.");
    const f = nt.encode(JSON.stringify(s));
    C ? Se(C.seal(f)) : A.send(f), t && tt(t, s, "sent", f.byteLength);
  }
  function Se(s) {
    for (; s && (A.send(s), !(s.byteLength < 65535)); )
      s = C.flight();
  }
  function Ke() {
    y = !0;
    const s = h?.(a);
    if (s) {
      Q(s), I(!0);
      return;
    }
    Q({ kind: "approve" }), Je();
  }
  let $e;
  function Ee() {
    p({ id: a, dataProtection: C ? "hybrid_tls" : "classical", name: ie, hostname: le, appVersion: te, os: N, app: W, runtime: se, presence: $e, summary: G, owner: ue, fleetName: ne, fleetOwner: Y, capabilities: Be, features: We });
  }
  function Te(s) {
    if (!re) return;
    const { start: f, timer: T, resolve: L, reject: q } = re;
    if (clearTimeout(T), re = void 0, s) {
      q(s);
      return;
    }
    const ce = Math.max(1, Math.round(performance.now() - f));
    E?.(a, ce), L(ce);
  }
  function Ce() {
    if (!M || u) return Promise.reject(new Error("The device is offline."));
    if (re) return re.result;
    const s = Date.now(), f = {
      t: s,
      start: performance.now(),
      timer: setTimeout(() => Te(new Error("No reply from the device.")), 5e3)
    };
    f.result = new Promise((T, L) => Object.assign(f, { resolve: T, reject: L })), re = f;
    try {
      Q({ kind: "ping", t: s });
    } catch {
      I();
    }
    return f.result;
  }
  let qe = n.capabilities;
  function Pe(s = qe) {
    if (qe = s, !M || u) return;
    const f = n.screenFor?.(a), T = f ? [...s ?? [], f] : s;
    try {
      const L = xt({ ...n, capabilities: T }, r);
      j("audio", 0) && L.payload.features.push("room-opus-v1"), Q(L);
    } catch {
      I();
    }
  }
  function Je() {
    M || !y || !z || (M = !0, clearTimeout(je), ke = performance.now(), Ie = setInterval(() => {
      e.mesh_peer_timed_out(performance.now() - ke) ? I() : Ce().catch(() => {
      });
    }, e.mesh_heartbeat_ms()), Ee(), Pe(), Ce().catch(() => {
    }));
  }
  function He(s) {
    Array.isArray(s?.tags) && s.tags.includes(st) && (W = !0, se = s.extra?.runtime === "browser" ? "browser" : void 0, te = V(s.app_version), G = ot(s.extra?.summary) ?? G, N = V(s.extra?.summary?.os) || N);
  }
  async function vt(s) {
    if (u || typeof s != "string" && !(s instanceof ArrayBuffer)) return;
    if ((s.byteLength ?? s.length) > 65535) throw new Error("Oversize mesh packet.");
    if (C) {
      if (typeof s == "string") throw new Error("Unprotected mesh frame.");
      if (s = C.open(new Uint8Array(s)), Se(C.flight()), !y && C.ready() && Ke(), !s || u) return;
    }
    const f = JSON.parse(typeof s == "string" ? s : Kt.decode(s));
    switch (t && f && tt(t, f, "received", typeof s == "string" ? nt.encode(s).byteLength : s.byteLength), M && (ke = performance.now()), f.kind) {
      case "hello": {
        if (!P) throw new Error("Unexpected hello.");
        const T = new Uint8Array(await crypto.subtle.exportKey("pkcs8", n.privateKey));
        try {
          if (u) return;
          const L = P.answer(JSON.stringify(f), at(m.localDescription), T);
          ie = V(f.label), He(f.capabilities), Q(JSON.parse(L));
        } finally {
          T.fill(0);
        }
        break;
      }
      case "auth_response": {
        if (!P) throw new Error("Unexpected authentication response.");
        if (C = P.verify(
          JSON.stringify(f),
          at(m.remoteDescription),
          m.localDescription.type === "offer"
        ), P.free(), P = void 0, !C) {
          Ke();
          break;
        }
        z = !1, Se(C.flight());
        break;
      }
      case "approve":
        z = !0, Je();
        break;
      case "deny":
        y && d?.(a, f), I();
        break;
      case "ping":
        M && Number.isSafeInteger(f.t) && Q({ kind: "pong", t: f.t });
        break;
      case "pong":
        M && re?.t === f.t && Te();
        break;
      case "capabilities_update":
        M && (He(f.capabilities), Ee());
        break;
      case "channel": {
        const T = f.payload;
        M && f.channel === ut && typeof T?.node == "string" && T.node.split("-")[0] === a ? ($e = T, ie = V(T.label) || ie, le = V(T.hostname), N = V(T.summary?.os) || N, W = !0, te = V(T.version) || te, G = ot(T.summary) ?? G, ue = V(T.owner) || void 0, ne = V(T.fleet_name) || void 0, Y = V(T.fleet_owner) || void 0, Be = (Array.isArray(T.capabilities) ? T.capabilities : []).filter((L) => typeof L?.id == "string" && typeof L.node == "string" && typeof L.label == "string" && typeof L.origin == "string" && L.node.split("-")[0] === a && L.id.split(":")[0].split("-")[0] === a && ["display", "input", "video", "audio"].includes(L.media) && ["source", "sink", "duplex"].includes(L.flow)), We = (Array.isArray(T.features) ? T.features : []).filter((L) => typeof L == "string"), Ee()) : M && f.channel === "allmystuff/control/v1" && T?.t === "profile_request" ? Pe() : M && typeof f.channel == "string" && k?.(a, f.channel, f.payload);
        break;
      }
      default:
        M && d?.(a, f);
    }
  }
  function Ge(s) {
    if (A || s.label !== rt) {
      s.close();
      return;
    }
    A = s, A.binaryType = "arraybuffer", A.addEventListener("open", () => {
      try {
        Q(JSON.parse(P.hello(n.name ?? "", H, JSON.stringify(Lt), v)));
      } catch {
        I();
      }
    }), A.addEventListener("message", (f) => {
      Ve = Ve.then(() => vt(f.data)).catch(I);
    }), A.addEventListener("close", I), A.addEventListener("error", I);
  }
  async function Ye(s) {
    await m.setRemoteDescription(Vt(s));
    for (const f of O.splice(0)) await m.addIceCandidate(f).catch(() => {
    });
  }
  async function _t(s) {
    if (!u)
      switch (s.kind) {
        case "announce":
          if (x) {
            m.signalingState === "have-local-offer" && !U && K < 2 && (U = setTimeout(() => {
              U = void 0, !(u || m.signalingState !== "have-local-offer") && (K++, l("offer", { offer_id: x, sdp: m.localDescription.sdp }));
            }, 200));
            break;
          }
          if (!g && n.id >= a) break;
          x = crypto.randomUUID(), F("video"), F("audio"), Ge(m.createDataChannel(rt)), await m.setLocalDescription(await m.createOffer()), await l("offer", { offer_id: x, sdp: m.localDescription.sdp });
          break;
        case "offer":
          if (x || typeof s.offer_id != "string") break;
          x = s.offer_id, await Ye({ type: "offer", sdp: s.sdp });
          for (const f of m.getTransceivers?.() ?? []) {
            const T = f.receiver.track.kind;
            D.has(T) || F(T, f);
          }
          await m.setLocalDescription(await m.createAnswer()), await l("answer", { offer_id: x, sdp: m.localDescription.sdp });
          break;
        case "answer":
          x === s.offer_id && m.signalingState === "have-local-offer" && await Ye({ type: "answer", sdp: s.sdp });
          break;
        case "candidate": {
          if (typeof s.candidate != "string") break;
          const f = {
            candidate: s.candidate,
            sdpMid: s.sdp_mid,
            sdpMLineIndex: s.sdp_mline_index,
            usernameFragment: s.username_fragment
          };
          m.remoteDescription ? await m.addIceCandidate(f).catch(() => {
          }) : O.length < 32 && O.push(f);
          break;
        }
      }
  }
  return m.addEventListener("datachannel", (s) => Ge(s.channel)), m.addEventListener("icecandidate", ({ candidate: s }) => {
    !u && s && l("candidate", {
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
      return s.kind === "offer" && typeof s.offer_id == "string" && !!s.offer_id && s.offer_id !== x && typeof s.sdp == "string" && m.remoteDescription?.type === "offer" && !A && (m.connectionState === "new" || m.connectionState === "connecting");
    },
    handle(s) {
      ze = ze.then(() => _t(s)).catch(I);
    },
    close: I,
    ping: Ce,
    publishPresence: Pe,
    receiver: j,
    callSender(s) {
      const f = D.get(s);
      if (!M || u || !f?.currentDirection?.includes("send")) return;
      const T = s === "video" ? "video/h264" : "audio/opus", L = f.sender.getParameters?.()?.codecs?.[0];
      if (L?.mimeType.toLowerCase() === T && (s !== "video" || /packetization-mode=1/.test(L.sdpFmtpLine ?? ""))) return f.sender;
    },
    canSendMedia() {
      return M && !u && A.readyState === "open" && A.bufferedAmount <= 65536;
    },
    sendChannel(s, f) {
      return this.sendMeshFrame({ kind: "channel", channel: s, payload: f });
    },
    sendMeshFrame(s) {
      if (!M || u) return !1;
      try {
        return Q(s), !0;
      } catch {
        return I(), !1;
      }
    }
  };
}
function qt({ identity: e, nearby: t, signal: n, onMessage: r, onClose: a }) {
  const i = t ? "allmystuff.local" : "127.0.0.1", l = new WebSocket("ws://" + i + ":47837/ams/local/v1");
  return new Promise((p, E) => {
    let k = !1, d = !1, _ = !1;
    function g(P) {
      _ || (_ = !0, clearTimeout(b), l.close(), d ? a(P) : E(new Error(P)));
    }
    function v(P) {
      l.readyState !== WebSocket.OPEN || _ || (l.send(JSON.stringify(P)), ge(he, P.kind === "announce", "sent"));
    }
    const h = "Couldn't reach AMS on " + i + ". Check the discovery command and the site's local network permission.", b = setTimeout(() => g(h), 2e4);
    n.addEventListener("abort", () => g("Local discovery stopped."), { once: !0 }), l.addEventListener("close", () => g(d ? "Local discovery disconnected." : h)), l.addEventListener("error", () => g(h)), l.addEventListener("message", async (P) => {
      if (!(_ || typeof P.data != "string" || P.data.length > 65536))
        try {
          const m = JSON.parse(P.data);
          if (k)
            if (d) {
              if (m.from === e.id || !["announce", "offer", "answer", "candidate"].includes(m.kind) || m.kind !== "announce" && m.peer_id !== m.from) return;
              try {
                Qe(m.from, 32);
              } catch {
                return;
              }
              ge(he, m.kind === "announce", "received"), r(m);
            } else {
              if (m.ready !== he) throw new Error();
              clearTimeout(b), d = !0, p({
                announce: () => v({ kind: "announce" }),
                direct: (D, F, j) => v({ ...j, to: D, kind: F })
              });
            }
          else {
            Qe(m.challenge, 32), k = !0;
            const D = new TextEncoder().encode("allmystuff/local-discovery/v1|" + m.challenge + "|" + e.id), F = new Uint8Array(await crypto.subtle.sign("Ed25519", e.privateKey, D));
            _ || l.send(JSON.stringify({ device: e.id, signature: fe(F) }));
          }
        } catch {
          d || g("AMS could not verify the local discovery connection.");
        }
    });
  });
}
const Re = () => Math.floor(Date.now() / 1e3);
async function Jt({
  mesh: e,
  relay: t,
  relays: n,
  deviceId: r,
  signal: a,
  onMessage: i,
  onClose: l,
  discoveryOnly: p = !1,
  onAdmitted: E,
  onRetry: k,
  hasPeers: d = () => !1
}) {
  const { BrowserVenue: _, BrowserRelayRetry: g } = await Oe();
  a.throwIfAborted();
  const v = [...new Set(n?.length ? n : [t])], h = new _(e, r), b = /* @__PURE__ */ new Set(), P = /* @__PURE__ */ new Set();
  let m = !1, D = !1;
  function F() {
    if (!D) {
      D = !0;
      for (const O of P) O();
      P.clear(), b.clear(), h.free();
    }
  }
  function j(O, x, U = {}) {
    if (D || !b.size) return;
    const K = h.publish(x, JSON.stringify({ ...U, kind: O, peer_id: r }), Re());
    if (K) {
      for (const A of b)
        if (A.readyState === WebSocket.OPEN)
          try {
            A.send(K), ge(e, O === "announce", "sent");
          } catch {
            A.close();
          }
    }
  }
  const H = {
    announce: () => j("announce"),
    direct: (O, x, U) => j(x, O, U)
  };
  return new Promise((O, x) => {
    let U = v.length;
    a.addEventListener("abort", () => {
      F(), x(a.reason);
    }, { once: !0 });
    for (const K of v) {
      let le = function() {
        if (D) return;
        if (clearTimeout(u), b.delete(A), A = void 0, z || (z = !0, U--), !U && !b.size && !d()) {
          const W = C || (m ? "The venue disconnected." : "Couldn't open the venue. Check its address and TLS certificate.");
          if (!k) {
            F(), m ? l(W) : x(new Error(W));
            return;
          }
          if (k(W), D) return;
        }
        const N = y === void 0 ? 0 : performance.now() - y;
        u = setTimeout(te, M.retry_ms(N));
      }, te = function() {
        if (D) return;
        y = void 0, C = void 0;
        try {
          A = new WebSocket(K);
        } catch {
          le();
          return;
        }
        const N = A;
        u = setTimeout(() => N.close(), 1e4), N.addEventListener("close", le, { once: !0 }), N.addEventListener("open", () => {
          if (!(D || A !== N)) {
            try {
              for (const W of h.subscriptions(Re(), p)) N.send(W);
            } catch {
              N.close();
              return;
            }
            z || (z = !0, U--), b.add(N), m || (m = !0, O(H));
          }
        }, { once: !0 }), N.addEventListener("message", (W) => {
          if (D || A !== N || typeof W.data != "string" || W.data.length > 65536) return;
          if (/^\s*\[\s*"(EOSE|NOTICE|CLOSED)"/.test(W.data)) {
            let ue;
            try {
              ue = JSON.parse(W.data);
            } catch {
              return;
            }
            const [ne, Y] = ue;
            ne === "EOSE" && Y === "presence" && y === void 0 ? (clearTimeout(u), y = performance.now(), E?.()) : ne === "CLOSED" && (Y === "presence" || Y === "negotiation") ? (C = "The venue refused the mesh subscription.", N.close()) : ne === "NOTICE" && Y === "too many connections from your address" ? C = "The venue reached its connection limit for this network." : ne === "NOTICE" && typeof Y == "string" && Y.startsWith("rate limit exceeded") && (C = "The venue limited signaling traffic.");
            return;
          }
          const se = h.receive(W.data, Re());
          if (!se) return;
          const G = JSON.parse(se);
          p && G.kind !== "announce" || (ge(e, G.kind === "announce", "received"), i(G));
        });
      }, A, u, y, C, z = !1;
      const M = new g(e, r, K), ie = () => {
        clearTimeout(u), A?.close(), M.free();
      };
      P.add(ie), te();
    }
  });
}
const it = pt, Ht = [
  { urls: mt },
  { urls: wt, username: ht, credential: yt }
], Gt = 12, Yt = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function ec(e, t) {
  const n = e.trim().toLowerCase();
  if (n === he) throw new Error("Use Find local devices to join the Local mesh.");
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
  const i = r.href === it + "/" ? Ht : [];
  return { mesh: n, relay: r.href, iceServers: i };
}
function tc(e, t, { onStatus: n, onDevices: r, onLatency: a, onChannel: i, onMeshFrame: l, onRetry: p }, { targetPeer: E, mode: k, allowPeer: d, denial: _, local: g, directPeers: v } = {}) {
  const h = new AbortController(), b = /* @__PURE__ */ new Map(), P = /* @__PURE__ */ new Map(), m = { ...t };
  Rt(m.displayId, () => {
    for (const u of b.values()) u.publishPresence();
  }, h.signal);
  let D, F, j = !1, H, O;
  function x(u = "Disconnected") {
    if (!h.signal.aborted) {
      h.abort(), clearInterval(H), clearTimeout(O);
      for (const y of b.values()) y.close(!0);
      n("idle", u), r([]);
    }
  }
  function U(u) {
    const y = u.from;
    if (k === "announce" || k === "answer" && u.kind === "announce" || E && y !== E || d && !d(y)) return;
    let C = b.get(y);
    if (C?.supersededBy(u) && (C.close(), C = void 0), !C) {
      if (b.size >= Gt || !["announce", "offer", "candidate"].includes(u.kind)) return;
      try {
        C = $t({
          core: D,
          mesh: e.mesh,
          identity: m,
          boot: Yt,
          peerId: y,
          iceServers: e.iceServers,
          initiate: !!(E || v?.includes(y)),
          governance: !!l,
          denial: _,
          direct: (z, M) => F.direct(y, z, M),
          onLatency: a,
          onDevice: (z) => {
            h.signal.aborted || (P.set(y, z), r(Array.from(P.values())));
          },
          onChannel: i,
          onMeshFrame: l,
          onClose: () => {
            b.delete(y), P.delete(y) && (r(Array.from(P.values())), l && !h.signal.aborted && (!d || d(y)) && !O && (O = setTimeout(() => {
              O = void 0, F?.announce();
            }, 2e3)));
          }
        });
      } catch {
        return;
      }
      b.set(y, C);
    }
    C.handle(u);
  }
  function K() {
    for (const u of v) b.has(u) || U({ kind: "announce", from: u });
  }
  function A() {
    !j && (j = !0, n("joined", "Joined " + e.mesh), h.signal.aborted) || (v ? (K(), v.length && (H ??= setInterval(K, 3e4))) : E || (F.announce(), H ??= setInterval(() => void F.announce(), 3e4)));
  }
  return n("connecting", "Opening the venue…"), Oe().then((u) => {
    if (D = u, !h.signal.aborted)
      return g ? qt({
        identity: t,
        nearby: g === "nearby",
        signal: h.signal,
        onMessage: U,
        onClose: x
      }) : Jt({
        ...e,
        deviceId: t.id,
        signal: h.signal,
        onMessage: U,
        onClose: x,
        discoveryOnly: k === "announce",
        hasPeers: () => P.size > 0,
        onAdmitted: A,
        onRetry: p && ((y) => {
          j = !1, clearInterval(H), H = void 0, p(y);
        })
      });
  }).then((u) => {
    !u || h.signal.aborted || (F = u, g && A());
  }).catch((u) => x(u.message)), {
    close: x,
    rename(u) {
      if (!(h.signal.aborted || u === m.name)) {
        m.name = u;
        for (const y of b.values()) y.publishPresence();
      }
    },
    setProfile(u) {
      if (!(h.signal.aborted || Object.keys(u).every((y) => m[y] === u[y]))) {
        Object.assign(m, u);
        for (const y of b.values()) y.publishPresence();
      }
    },
    prunePeers(u) {
      for (const [y, C] of b)
        u(y) || C.close(!0);
    },
    sendMeshFrame(u, y) {
      return b.get(u)?.sendMeshFrame(y) ?? !1;
    },
    publishPresence(u, y) {
      b.get(u)?.publishPresence(y);
    },
    hasPeer(u) {
      return !h.signal.aborted && P.has(u);
    },
    isBrowser(u) {
      return P.get(u)?.runtime === "browser";
    },
    callSender(u, y) {
      return b.get(u)?.callSender(y);
    },
    receiver(u, y, C) {
      return b.get(u.split("-")[0])?.receiver(y, C);
    },
    canSendMedia(u) {
      return b.get(u)?.canSendMedia() ?? !1;
    },
    sendChannel(u, y, C) {
      return b.get(u.split("-")[0])?.sendChannel(y, C) ?? !1;
    },
    reconnectPeer(u) {
      const y = b.get(u);
      return !y || !F || h.signal.aborted ? !1 : (y.close(!0), v ? v.includes(u) && U({ kind: "announce", from: u }) : F.announce(), !0);
    },
    probe(u) {
      return b.get(u)?.ping() ?? Promise.reject(new Error("The device is offline."));
    }
  };
}
const pe = "mesh-history", Xt = 128;
function ee({ mesh: e, relay: t }) {
  return JSON.stringify([t, e]);
}
async function Ne() {
  const e = await J("readonly", (n) => n.get(pe));
  if (e) return { ...e, enabled: Ue(e) };
  const t = await J("readonly", (n) => n.get("last-mesh"));
  return { active: null, enabled: [], last: t, meshes: t ? [t] : [] };
}
function Ue(e) {
  return e.enabled ?? (e.active ? [e.active] : []);
}
async function nc({ mesh: e, relay: t, iceServers: n, relays: r }, a) {
  const i = { mesh: e, relay: t, iceServers: n, relays: r }, l = await Ne();
  let p;
  return await J("readwrite", (E) => {
    const k = E.get(pe);
    return k.onsuccess = () => {
      const d = k.result ?? l, _ = ee(i), g = Ue(d).filter((v) => ee(v) !== _);
      a && g.unshift(i), p = {
        enabled: g,
        active: g[0] ?? null,
        last: i,
        meshes: [i, ...d.meshes.filter((v) => ee(v) !== _)]
      }, E.put(p, pe);
    }, k;
  }), p;
}
async function rc(e) {
  const t = await Ne(), n = ee(e);
  return await J("readwrite", (r) => {
    const a = r.get(pe);
    return a.onsuccess = () => {
      const i = a.result ?? t, l = i.meshes.filter((d) => ee(d) !== n), p = Ue(i).filter((d) => ee(d) !== n), E = p[0] ?? null, k = i.last && ee(i.last) !== n ? i.last : l[0];
      r.put({ enabled: p, active: E, last: k, meshes: l }, pe), r.delete(be(e));
    }, a;
  }), Ne();
}
function be(e) {
  return ["mesh-roster", ee(e)];
}
async function ac(e) {
  return await J("readonly", (t) => t.get(be(e))) ?? [];
}
function Qt(e, t) {
  const n = [];
  for (const r of t)
    JSON.stringify(e.get(r.id)) !== JSON.stringify(r) && (e.delete(r.id), e.set(r.id, r), n.push(r));
  for (const r of e.keys()) {
    if (e.size <= Xt) break;
    e.delete(r);
  }
  return n;
}
function oc(e, t) {
  const n = be(e);
  return J("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => {
      const i = new Map((a.result ?? []).map((l) => [l.id, l]));
      Qt(i, t), r.put(Array.from(i.values()), n);
    }, a;
  });
}
function ic(e, t) {
  const n = be(e);
  return J("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => r.put((a.result ?? []).filter((i) => i.id !== t), n), a;
  });
}
export {
  ji as $,
  Mi as A,
  fn as B,
  ln as C,
  Do as D,
  Ro as E,
  xo as F,
  Mo as G,
  Ao as H,
  Po as I,
  Qo as J,
  ni as K,
  he as L,
  pt as M,
  Ji as N,
  In as O,
  ai as P,
  ci as Q,
  so as R,
  Za as S,
  eo as T,
  no as U,
  ao as V,
  oo as W,
  io as X,
  to as Y,
  ps as Z,
  ws as _,
  Qe as a,
  Wi as a$,
  ms as a0,
  Hs as a1,
  Gs as a2,
  ro as a3,
  Yo as a4,
  Xo as a5,
  Zo as a6,
  Fi as a7,
  ko as a8,
  ga as a9,
  Vr as aA,
  Ta as aB,
  Aa as aC,
  Ca as aD,
  $r as aE,
  Di as aF,
  _o as aG,
  Ma as aH,
  Wa as aI,
  Va as aJ,
  ra as aK,
  ta as aL,
  na as aM,
  qr as aN,
  Jr as aO,
  Xr as aP,
  Yr as aQ,
  $a as aR,
  Zr as aS,
  ea as aT,
  sn as aU,
  vo as aV,
  Ni as aW,
  Oi as aX,
  Ii as aY,
  Ui as aZ,
  Bi as a_,
  ba as aa,
  ka as ab,
  Js as ac,
  Ks as ad,
  st as ae,
  Nr as af,
  Gr as ag,
  Zt as ah,
  en as ai,
  dn as aj,
  pn as ak,
  tn as al,
  nn as am,
  kt as an,
  On as ao,
  cn as ap,
  Qr as aq,
  wo as ar,
  Br as as,
  Kr as at,
  pi as au,
  mn as av,
  Sa as aw,
  Ea as ax,
  Fr as ay,
  Wr as az,
  ec as b,
  $i as b$,
  an as b0,
  rn as b1,
  on as b2,
  Wo as b3,
  Wn as b4,
  Bn as b5,
  ha as b6,
  ya as b7,
  va as b8,
  _a as b9,
  Is as bA,
  Vs as bB,
  zs as bC,
  da as bD,
  js as bE,
  Bs as bF,
  $s as bG,
  qs as bH,
  ti as bI,
  ei as bJ,
  hi as bK,
  qo as bL,
  zo as bM,
  Jo as bN,
  Vo as bO,
  Io as bP,
  Ho as bQ,
  Go as bR,
  jo as bS,
  Ko as bT,
  $o as bU,
  bo as bV,
  So as bW,
  ua as bX,
  Eo as bY,
  To as bZ,
  Ki as b_,
  Co as ba,
  Vi as bb,
  zi as bc,
  aa as bd,
  ma as be,
  wa as bf,
  pa as bg,
  ri as bh,
  oi as bi,
  si as bj,
  fo as bk,
  po as bl,
  mo as bm,
  co as bn,
  uo as bo,
  Qa as bp,
  Ga as bq,
  Ya as br,
  Ja as bs,
  lo as bt,
  hs as bu,
  vs as bv,
  ys as bw,
  Us as bx,
  Xs as by,
  Ws as bz,
  ct as c,
  Uo as c$,
  vn as c0,
  Hi as c1,
  Gi as c2,
  Yi as c3,
  Xi as c4,
  Zi as c5,
  es as c6,
  ts as c7,
  ns as c8,
  rs as c9,
  _s as cA,
  bs as cB,
  Lo as cC,
  Un as cD,
  St as cE,
  Tn as cF,
  bn as cG,
  bt as cH,
  gn as cI,
  Ha as cJ,
  wn as cK,
  Pn as cL,
  An as cM,
  un as cN,
  En as cO,
  Cn as cP,
  yn as cQ,
  Ae as cR,
  hn as cS,
  ui as cT,
  La as cU,
  fi as cV,
  li as cW,
  ho as cX,
  go as cY,
  Dr as cZ,
  Oo as c_,
  as as ca,
  os as cb,
  is as cc,
  ss as cd,
  cs as ce,
  fs as cf,
  ds as cg,
  Qi as ch,
  ca as ci,
  la as cj,
  fa as ck,
  sa as cl,
  oa as cm,
  ia as cn,
  qi as co,
  R as cp,
  xi as cq,
  Ts as cr,
  Ps as cs,
  Cs as ct,
  ks as cu,
  Es as cv,
  Ss as cw,
  Fs as cx,
  Ns as cy,
  gs as cz,
  ee as d,
  $n as d$,
  Mr as d0,
  No as d1,
  Fo as d2,
  Tr as d3,
  br as d4,
  kr as d5,
  dr as d6,
  Er as d7,
  Sr as d8,
  Ar as d9,
  Ci as dA,
  Ti as dB,
  bi as dC,
  Vn as dD,
  Hr as dE,
  pr as dF,
  mr as dG,
  hr as dH,
  wr as dI,
  xr as dJ,
  zn as dK,
  Pr as dL,
  rr as dM,
  ur as dN,
  fr as dO,
  Gn as dP,
  cr as dQ,
  Jn as dR,
  yr as dS,
  jn as dT,
  Kn as dU,
  ar as dV,
  or as dW,
  tr as dX,
  nr as dY,
  Rr as dZ,
  Cr as d_,
  Lr as da,
  us as db,
  ls as dc,
  Ir as dd,
  di as de,
  Pa as df,
  jr as dg,
  Ra as dh,
  zr as di,
  Sn as dj,
  Or as dk,
  mi as dl,
  Ei as dm,
  _i as dn,
  gi as dp,
  Bo as dq,
  wi as dr,
  Pi as ds,
  Li as dt,
  xa as du,
  Ai as dv,
  yi as dw,
  vi as dx,
  Si as dy,
  ki as dz,
  ac as e,
  er as e0,
  Qn as e1,
  ir as e2,
  ja as e3,
  Xn as e4,
  Yn as e5,
  sr as e6,
  vr as e7,
  Zn as e8,
  gr as e9,
  Pt as eA,
  Nt as eB,
  Fn as eC,
  Rn as eD,
  rc as eE,
  Mn as eF,
  jt as eG,
  Qs as eH,
  Nn as eI,
  nc as eJ,
  Ur as eK,
  qa as eL,
  Dn as eM,
  Xe as eN,
  lr as ea,
  _r as eb,
  Xa as ec,
  Hn as ed,
  qn as ee,
  kn as ef,
  Rs as eg,
  Ls as eh,
  As as ei,
  _n as ej,
  xs as ek,
  Ms as el,
  Ds as em,
  Ua as en,
  Ia as eo,
  Ba as ep,
  Oa as eq,
  Na as er,
  yo as es,
  Fa as et,
  Os as eu,
  Oe as ev,
  Ne as ew,
  Tt as ex,
  Zs as ey,
  Ln as ez,
  ic as f,
  yt as g,
  ht as h,
  wt as i,
  tc as j,
  mt as k,
  At as l,
  Qt as m,
  Ys as n,
  Jt as o,
  o as p,
  Ot as q,
  oc as r,
  xn as s,
  Da as t,
  J as u,
  za as v,
  Ka as w,
  ii as x,
  Wt as y,
  Ri as z
};

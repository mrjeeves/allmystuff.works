const dt = "allmystuff", hn = "terminal", yn = "files", vn = "camera", _n = "sites", gn = "kvm", bn = "kvm_host_power", kn = "device-support-v1";
function Sn(e) {
  return e.scheme === "http" || e.scheme === "https";
}
function En(e) {
  return Number.parseInt(e.slice(e.lastIndexOf(":") + 1), 10) || 0;
}
function Tn(e) {
  return e.kind === "this" || e.app === !0;
}
function Pn(e, t) {
  let n = 0;
  for (const r of e)
    (r.kind === "this" ? t : r.online) && n++;
  return { online: n, total: e.length };
}
const Ee = "allmystuff-local-claim-v1";
function Cn(e) {
  return e.label?.trim() || e.network_id?.trim() || e.config_id || "";
}
const An = "rooms", Ln = "chat-v2";
function Rn(e) {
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
function xn(e) {
  return pt[e].color;
}
function Mn(e, t) {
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
function Dn(e) {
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
function Rt(e, t) {
  const n = (o) => {
    const c = o.indexOf("-"), f = (c >= 0 ? o.slice(0, c) : o).split(".").slice(0, 3).map((m) => Number.parseInt(m, 10) || 0);
    for (; f.length < 3; ) f.push(0);
    return { core: f, pre: c >= 0 ? o.slice(c + 1) : "" };
  }, r = n(e), a = n(t);
  for (let o = 0; o < 3; o += 1)
    if (r.core[o] !== a.core[o]) return r.core[o] < a.core[o] ? -1 : 1;
  return r.pre === a.pre ? 0 : r.pre === "" ? 1 : a.pre === "" || r.pre < a.pre ? -1 : 1;
}
function On(e, t) {
  return !e || !t ? !1 : Rt(e, t) < 0;
}
function Nn(e, t) {
  if (e === null) return "—";
  if (!t || t < 0) return Fe(e);
  const n = Fe(e), r = Fe(t), a = r.slice(r.indexOf(" ")), o = e / t * 100, c = o > 0 && o < 1 ? "<1" : String(Math.round(o));
  return (n.endsWith(a) ? n.slice(0, -a.length) : n) + "/" + r + " · " + c + "%";
}
function Fe(e) {
  if (!e) return "0 B";
  const t = ["B", "KB", "MB", "GB", "TB", "PB"];
  let n = e, r = 0;
  for (; n >= 1024 && r < t.length - 1; )
    n /= 1024, r += 1;
  return `${n >= 100 || r === 0 ? Math.round(n) : n.toFixed(1)} ${t[r]}`;
}
const xt = {
  PCs: { desktop: "Desktop", wide: "Ultrawide", dual: "Dual displays", tower: "PC tower", imac: "All-in-one" },
  Laptops: { laptop: "Laptop", pro: "Notebook Pro", gaming: "Gaming laptop", tent: "Convertible", book: "Netbook" },
  Servers: { server: "Server", rack: "Rack mount", nas: "Storage array", cluster: "Cluster", cloud: "Cloud server" },
  Phones: { phone: "Phone", android: "Android", fold: "Foldable", tablet: "Tablet", flip: "Flip phone" },
  KVMs: { kvm: "KVM", go: "KVM Go", cube: "KVM Cube", kvmlcd: "KVM Pro", switcher: "KVM switch" },
  Other: { pi: "Pi", browser: "Browser", camera: "Camera", router: "Router", tv: "TV" }
}, Fn = ["#26bde5", "#9b75ef", "#ed569e", "#fe9271", "#ebbd4d", "#5ed18f", "#30cebb", "#7998ff", "#9ba7c2", "#484962"];
function Un(e) {
  try {
    return Mt(JSON.parse(e ?? "null"));
  } catch {
    return;
  }
}
function Mt(e) {
  const t = e, n = t?.icon;
  if (typeof n != "string" || !Object.values(xt).some((o) => Object.hasOwn(o, n))) return;
  const r = (o) => typeof o == "string" && /^#[0-9a-f]{6}$/i.test(o) ? o : void 0, a = r(t?.color);
  return { icon: n, color: a, trim: a && r(t?.trim) };
}
function Dt(e = globalThis.navigator) {
  if (!e) return "Browser";
  const t = e.userAgent;
  return /iPad|Tablet/i.test(t) || e.platform === "MacIntel" && e.maxTouchPoints > 1 || /Android/i.test(t) && !/Mobile/i.test(t) ? "Tablet" : /iPhone|iPod|Mobile/i.test(t) ? "Phone" : "Browser";
}
function Wn(e = "", t = "", n = "") {
  const r = /^browser\b/i.test(e);
  return /\b(iOS|iPadOS|Android|iPhone|iPad|phone|tablet)\b/i.test(e + " " + t) || r && !t && /phone|ipad|tablet/i.test(n) ? "Phones" : r ? "Browsers" : "Computers";
}
function Bn(e) {
  return [e.control && "Mouse & keyboard", e.audio && "Audio", e.clipboard && "Clipboard"].filter(Boolean).join(" · ");
}
function In(e = "") {
  return e.replace(/^windows\b/i, "Windows");
}
function Vn(e, t) {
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
], zn = Object.fromEntries(mt), Ot = mt.map(([e]) => e);
function jn(e, t, n, r) {
  const a = { refresh: e };
  for (const [o, c] of Object.entries(n))
    c && (a[o] = e);
  return t && (a.media = a.power = t, r && (a.remote = t)), a;
}
function Jn(e, t, n) {
  const r = Ot.filter((o) => e[o]), a = n ? 0 : Math.max(0, Math.floor((t + 2) / 24));
  return { visible: r.slice(0, a), overflow: r.slice(a) };
}
function Nt() {
  return typeof document > "u" ? "" : document.documentElement.dataset.amsBuild ?? "";
}
function Ft(e) {
  const t = /<meta name="ams-build" content="((\d+\.\d+\.\d+(?:-[\w.-]+)?)\+[a-f0-9]{16})">/.exec(e);
  if (!t) throw new Error("Couldn’t verify the browser update. Try again later.");
  return { id: t[1], version: t[2] };
}
async function Ut(e) {
  const t = new URL("app/", document.baseURI);
  t.searchParams.set("ams-refresh", String(Date.now()));
  const n = await fetch(t, { cache: "no-store", redirect: "error", signal: e });
  if (!n.ok) throw new Error("Couldn’t reach the browser app. Check your connection.");
  return Ft(await n.text());
}
async function Kn(e) {
  if (await Ut(e), e?.aborted) return;
  const t = new URL(location.href);
  t.searchParams.set("ams-refresh", String(Date.now())), location.replace(t);
}
function qn(e) {
  const t = new URL(location.href);
  t.searchParams.has("ams-refresh") && (t.searchParams.delete("ams-refresh"), history.replaceState(history.state, "", t));
  let n = 0;
  const r = () => {
    document.hidden || Date.now() - n < 6e4 || (n = Date.now(), e());
  };
  document.addEventListener("visibilitychange", r), window.addEventListener("pageshow", r), window.addEventListener("online", r), setInterval(r, 60 * 6e4), r();
}
async function Wt(e) {
  const t = new URL(e.href.replace(/\.js$/, "_bg.wasm")), n = Nt();
  n && (e.search = t.search = "?build=" + n);
  const r = await import(
    /* @vite-ignore */
    e.href
  );
  return await r.default({ module_or_path: t }), r;
}
const Je = "allmystuff/presence/v1", wt = {
  tags: [dt],
  extra: { runtime: "browser" }
}, Te = /* @__PURE__ */ new Map(), ht = new EventTarget();
function Bt(e, t) {
  JSON.stringify(Te.get(e)) !== JSON.stringify(t ?? void 0) && (t ? Te.set(e, { icon: t.icon, color: t.color, trim: t.trim }) : Te.delete(e), ht.dispatchEvent(new Event(e)));
}
function yt(e, t, n) {
  ht.addEventListener(e, t, { signal: n });
}
let Se, vt;
function Le() {
  if (!Se) {
    const e = new URL(
      /* @vite-ignore */
      "./ams-browser-core.js",
      import.meta.url
    );
    Se = Wt(e).then((t) => (vt = t.browser_profile, t)).catch((t) => {
      throw Se = void 0, t;
    });
  }
  return Se;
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
  return r.summary.product = Dt(), r.art = Te.get(e.displayId), e.chatFleet && (r.chat_fleet = e.chatFleet), { kind: "channel", channel: Je, payload: r };
}
const $n = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AMS_PRESENCE_CHANNEL: Je,
  browserCapabilities: wt,
  browserPresence: _t,
  loadBrowserCore: Le,
  setBrowserAppearance: Bt,
  watchBrowserAppearance: yt
}, Symbol.toStringTag, { value: "Module" })), It = "allmystuff-browser", Be = "identity", Ce = "current", Ie = "abcdefghijklmnopqrstuvwxyz234567";
function _e(e) {
  let t = 0, n = 0, r = "";
  for (const a of e)
    for (n = n << 8 | a, t += 8; t >= 5; )
      t -= 5, r += Ie[n >>> t & 31];
  return t && (r += Ie[n << 5 - t & 31]), r;
}
function Vt() {
  return new Promise((e, t) => {
    const n = indexedDB.open(It, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(Be), n.onerror = () => t(n.error), n.onsuccess = () => e(n.result);
  });
}
async function X(e, t) {
  const n = await Vt();
  try {
    return await new Promise((r, a) => {
      const o = n.transaction(Be, e), c = t(o.objectStore(Be));
      o.oncomplete = () => r(c.result), o.onabort = () => a(c.error ?? o.error);
    });
  } finally {
    n.close();
  }
}
function Ze() {
  return X("readonly", (e) => e.get(Ce));
}
async function Hn(e) {
  const t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey)), n = _e(t), r = await Le();
  return { name: e.name, id: n, displayId: r.mesh_display_id(n) };
}
function Gn(e, { keepSuggested: t = !1 } = {}) {
  const n = e.trim();
  if (!n || n.length > 64) throw new Error("Enter a device name of up to 64 characters.");
  return X("readwrite", (r) => {
    const a = r.get(Ce);
    return a.addEventListener("success", () => {
      const o = a.result;
      !o || t && !o.suggested || r.put({ ...o, name: n, suggested: !1 }, Ce);
    }), a;
  }).then((r) => {
    if (!r) throw new Error("Create a browser device first.");
    return t && !r.suggested ? r : { ...r, name: n, suggested: !1 };
  });
}
async function Yn(e, { suggested: t = !1 } = {}) {
  const n = await Ze();
  if (n) return n;
  const { publicKey: r, privateKey: a } = await crypto.subtle.generateKey("Ed25519", !0, ["sign", "verify"]), o = { name: e, publicKey: r, privateKey: a, suggested: t };
  try {
    return await X("readwrite", (c) => c.add(o, Ce)), o;
  } catch (c) {
    if (c?.name !== "ConstraintError") throw c;
    const f = await Ze();
    if (!f) throw c;
    return f;
  }
}
function et(e, t) {
  if (typeof e != "string" || e.length !== Math.ceil(t * 8 / 5))
    throw new Error("Invalid MyOwnMesh key.");
  const n = new Uint8Array(t);
  let r = 0, a = 0, o = 0;
  for (const c of e) {
    const f = Ie.indexOf(c);
    if (f === -1) throw new Error("Invalid MyOwnMesh key.");
    a = a << 5 | f, r += 5, r >= 8 && (r -= 8, n[o++] = a >>> r & 255);
  }
  if (_e(n) !== e) throw new Error("Invalid MyOwnMesh key.");
  return n;
}
function zt(e) {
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
let Pe;
function Qn(e) {
  Pe = e;
}
function M(e) {
  return Pe && Object.hasOwn(Pe, e) ? Pe[e] : void 0;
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
const jt = "0.6.10";
async function Xn(e) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((r) => r.c), n = M("sharing_connection");
  return n ? await n({ payload: e }) : t("sharing_connection", { payload: e });
}
function Zn(e) {
  return s("sharing_connection", { payload: { action: "device_style", ...e } });
}
async function er() {
  return await _("host_wifi_scan", {}) ?? { supported: !1, current: null, networks: [], note: null };
}
async function tr(e, t, n) {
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
function Jt() {
  if (typeof navigator > "u") return !1;
  const e = navigator.userAgent;
  return /Android|iPhone|iPad|iPod/i.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 2;
}
function nr() {
  return i() ? s("local_file_mapped_drives") : Promise.resolve([]);
}
async function s(e, t = {}) {
  const n = M(e);
  if (n) return await n(t);
  if (!i()) throw new Error("this action needs the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return r(e, t);
}
function rr() {
  return i() || M("local_file_locations") ? s("local_file_locations") : Promise.resolve([
    { id: "home", label: "Home", path: "/Users/you", kind: "favorite" },
    { id: "desktop", label: "Desktop", path: "/Users/you/Desktop", kind: "favorite" },
    { id: "documents", label: "Documents", path: "/Users/you/Documents", kind: "favorite" },
    { id: "downloads", label: "Downloads", path: "/Users/you/Downloads", kind: "favorite" }
  ]);
}
function ar() {
  return s("fleetfiles_local_desktop");
}
function or(e, t) {
  if (!i() && !M("local_file_list")) {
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
async function ir(e, t) {
  if (!i()) return () => {
  };
  const [{ listen: n }, { invoke: r }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./core-BGGCaPHL.js").then((w) => w.c)
  ]);
  let a = null, o = 0, c = null, f = !1;
  const m = H(await n(
    "allmystuff://local-directory-changed",
    ({ payload: w }) => {
      w.token === a && t(w);
    }
  )), u = () => {
    c !== null && window.clearTimeout(c), c = null;
  }, p = (w) => {
    w !== null && r("local_directory_unwatch", { token: w }).catch(() => {
    });
  }, b = async () => {
    const w = a, k = await r("local_directory_watch", { path: e });
    if (f) {
      p(k.token);
      return;
    }
    a = k.token, o = Date.now() + k.leaseMs, p(w), S(k.leaseMs * 0.8);
  }, S = (w) => {
    u(), !(f || document.visibilityState !== "visible") && (c = window.setTimeout(() => {
      c = null, b().catch((k) => {
        console.info("Local directory watcher lease renewal failed:", k);
      });
    }, Math.max(1e3, w)));
  }, h = () => {
    if (document.visibilityState !== "visible") {
      u();
      return;
    }
    const w = o - Date.now();
    w <= 0 ? b().catch((k) => {
      console.info("Local directory watcher could not resume:", k);
    }) : S(w * 0.8);
  };
  document.addEventListener("visibilitychange", h);
  try {
    await b();
  } catch (w) {
    throw f = !0, document.removeEventListener("visibilitychange", h), m(), w;
  }
  return () => {
    f || (f = !0, u(), document.removeEventListener("visibilitychange", h), m(), p(a), a = null);
  };
}
async function sr(e, t, n) {
  const { convertFileSrc: r } = await import("./core-BGGCaPHL.js").then((o) => o.c), a = await s("open_chat_video", { path: e, size: t, sha256: n });
  return {
    url: r(a, "ams-video"),
    read: async (o, c) => new Uint8Array(await s("read_chat_video", { id: a, start: o, end: c })),
    release: () => void s("close_chat_video", { id: a }).catch(() => {
    })
  };
}
async function cr(e, t, n, r) {
  const a = await s("chat_image", { path: e, size: t, sha256: n, id: r });
  return new Blob([a]);
}
function lr(e, t) {
  return s("chat_download_exists", { path: e, size: t });
}
function ur(e, t, n, r, a) {
  const { name: o, size: c, sha256: f } = t;
  return s("save_chat_image", { id: e, file: { name: o, size: c, sha256: f }, path: n, saveAs: r, folder: a });
}
function fr(e) {
  return i() || M("local_file_preview") ? s("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function dr(e) {
  return i() ? s("local_file_icon", { path: e }) : Promise.resolve(null);
}
function pr(e, t = !1, n) {
  return s("local_file_open", { path: e, reveal: t, application: n });
}
function mr(e) {
  return s("local_file_context_menu", { path: e });
}
function wr(e, t, n = !1) {
  return s("local_file_mkdir", { parent: e, name: t, unique: n });
}
function hr(e, t) {
  return s("local_file_rename", { path: e, name: t });
}
function yr(e) {
  return s("local_file_trash", { paths: e });
}
function vr(e, t, n, r = []) {
  return s("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function _r() {
  return s("local_file_operation_undo");
}
function gr() {
  return s("local_file_operation_redo");
}
function br() {
  return s("local_file_operation_state");
}
function kr(e) {
  return s("local_file_clipboard_set", { paths: e });
}
function Sr() {
  return s("local_file_clipboard_get");
}
function Er(e, t) {
  return s("local_file_transfer_scan", { id: e, paths: t });
}
function Tr(e, t, n, r, a, o) {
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
function Pr(e) {
  return s("local_file_transfer_cancel", { id: e });
}
function Cr(e) {
  return s("local_file_operation_dismiss", { id: e });
}
async function Ar() {
  try {
    return await s("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function Lr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function Rr() {
  return s("lan_bridge_status");
}
function xr() {
  return i() ? s("fleet_service_profiles") : Promise.resolve({ profiles: [] });
}
function Mr() {
  return i() ? s("fleet_storage_local_volumes") : Promise.resolve([]);
}
function Dr(e, t, n = 256) {
  return s("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function Or(e, t, n = 256) {
  return s("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function Nr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://fleetfiles-changed", e));
}
function Fr(e, t, n = 128) {
  return s("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function Ur(e) {
  return s("fleetfiles_activity", { paths: e });
}
function Wr(e, t) {
  return s("fleetfiles_storage_action", { paths: e, action: t });
}
function Br(e) {
  return s("fleetfiles_materialize", { path: e });
}
function Ir(e, t) {
  return s("fleetfiles_restore_version", { path: e, version: t });
}
function Vr() {
  return s("fleet_storage_status");
}
function zr(e) {
  return s("fleet_storage_set_policy", { policy: e });
}
function jr(e, t, n, r) {
  return s("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function Jr(e, t) {
  return s("fleet_storage_set_device_role", { device: e, role: t });
}
async function Kr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://fleet-storage",
    (n) => e(n.payload.plan)
  );
}
function qr(e, t) {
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
function $r() {
  return i() || M("files_canvas_snapshot") ? s("files_canvas_snapshot") : Promise.resolve([]);
}
function Hr() {
  return i() ? s("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function Gr() {
  return i() ? s("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function Yr(e) {
  return s("app_library_purge_tombstones", { scope: e });
}
function Qr() {
  return s("app_pin_status");
}
function Xr(e, t, n) {
  return s("app_bundle_send", { scope: e, peer: t, packet: n });
}
async function Zr(e) {
  if (!i()) {
    const n = (r) => e(r.detail);
    return window.addEventListener("ams-app-bundle", n), () => window.removeEventListener("ams-app-bundle", n);
  }
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://app-bundle", (n) => e(n.payload)));
}
function ea(e, t) {
  return s(t ? "app_library_apply" : "app_library_snapshot", { scope: e, mutations: t });
}
async function ta(e) {
  if (!i()) {
    const n = (r) => e(r.detail);
    return window.addEventListener("ams-apps-changed", n), () => window.removeEventListener("ams-apps-changed", n);
  }
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://apps", (n) => e(n.payload.scope)));
}
function na(e) {
  return i() || M("files_canvas_apply") ? s("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function ra(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t(
    "allmystuff://files-canvas",
    (n) => e(n.payload.records)
  ));
}
async function aa() {
  if (!i()) return jt;
  try {
    const { getVersion: e } = await import("./app-b81A3SEq.js");
    return await e();
  } catch (e) {
    return console.warn("app version unavailable:", e), null;
  }
}
async function oa(e) {
  if (i())
    try {
      const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
      await t().setTitle(e), window.dispatchEvent(new CustomEvent("allmystuff:window-title", { detail: e }));
    } catch (t) {
      console.warn("set window title failed:", t);
    }
}
async function _(e, t) {
  const n = M(e);
  if (n) return await n(t ?? {});
  if (!i()) return null;
  try {
    const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
    return await r(e, t);
  } catch (r) {
    return console.warn(`backend command ${e} failed:`, r), null;
  }
}
function ia(e) {
  console.info(e), _("client_log", { line: e });
}
function sa() {
  return _("scan_self");
}
let E;
function ca(e) {
  return !!E && !E.hasVideoTrack(e);
}
function la(e) {
  E = e;
}
function ua(e, t, n, r, a, o) {
  return E ? Promise.resolve(E.connect(e, t, n, a ?? void 0, r, o ?? void 0)) : _("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: a ?? null,
    room: o ?? null
  });
}
function fa(e, t) {
  return E ? (E.tune(e, t), Promise.resolve(null)) : _("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function da(e) {
  return _("route_dials", { routeId: e });
}
function pa(e, t) {
  return _("labs_set", { on: e, feature: null });
}
function ma(e) {
  return E ? (E.refresh(e), Promise.resolve(null)) : _("video_refresh", { routeId: e });
}
function wa(e, t, n, r) {
  return E ? (E.feedback(e, t, n, r), Promise.resolve(null)) : _("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function ha(e, t = !1) {
  return E ? (E.disconnect(e, t), Promise.resolve(null)) : _("disconnect_route", { routeId: e, closeApplication: t });
}
function ya(e) {
  return _("retain_route", { routeId: e });
}
async function va(e, t, n, r) {
  if (!i()) return null;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return a("drive_map", { target: e, root: t, label: n, mount: r });
}
async function _a(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("drive_map_from", { source: e, root: t, label: n, mount: r });
}
async function ga() {
  if (!i()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return e("native_drives");
}
async function ba() {
  if (!i()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return (await e("drive_mappings")).mappings ?? [];
}
async function ka(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("drive_refresh", { mapping: e });
}
async function Sa(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("drive_unmap", { mapping: e, source: t, target: n });
}
async function Ea(e, t, n) {
  if (!i()) return null;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return await r("folder_share_from", { source: e, path: t, label: n });
}
async function Ta(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("folder_open", { source: e, folder: t, mount: n });
}
async function Pa(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("folder_open_on", { target: e, source: t, folder: n, mount: r });
}
async function Ca(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("kvm_media_stage", { source: e, kvm: t, path: n, label: r });
}
async function Aa(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("kvm_media_unmount", { kvm: e });
}
async function La() {
  if (!i()) return null;
  const { open: e } = await import("./index-CkROt015.js"), t = await e({
    multiple: !1,
    directory: !1,
    filters: [{ name: "Bootable disk images", extensions: ["iso", "img"] }]
  });
  return typeof t == "string" ? t : null;
}
async function Ra(e, t = !1) {
  if (M("claim_node")) return s("claim_node", { node: e, publicOnce: t });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("claim_node", { node: e, publicOnce: t });
}
async function xa(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("share_grant", { person: e, node: t, grant: n });
}
async function Ma(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("share_revoke", { person: e, grantId: t });
}
async function Da(e) {
  if (M("share_stop")) return s("share_stop", { person: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function Oa(e) {
  !i() && !M("upgrade_node") || await s("upgrade_node", { node: e });
}
async function Na(e) {
  !i() && !M("restart_node") || await s("restart_node", { node: e });
}
async function Fa() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function Ua(e) {
  !i() && !M("restart_device") || await s("restart_device", { node: e });
}
async function Wa(e) {
  !i() && !M("refresh_node") || await s("refresh_node", e ? { node: e } : {});
}
function Ba(e, t, n = !1) {
  return i() || M("set_claimable") ? s("set_claimable", { claimable: e, publicMeshes: t, privateId: n }) : Promise.resolve(null);
}
function Ia(e) {
  return i() || M("set_public_claims") ? s("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function Va(e, t = !1) {
  if (M("claim_via_code")) return s("claim_via_code", { code: e, publicOnce: t });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function za(e, t) {
  !i() && !M("kvm_attach") || await s("kvm_attach", { node: e, target: t });
}
async function ja(e) {
  !i() && !M("kvm_detach") || await s("kvm_detach", { node: e });
}
async function Ja(e, t) {
  !i() && !M("kvm_mesh_add") || await s("kvm_mesh_add", { node: e, networkId: t });
}
async function Ka(e, t) {
  !i() && !M("kvm_mesh_remove") || await s("kvm_mesh_remove", { node: e, networkId: t });
}
async function qa(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function $a(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function Ha() {
  return _("session_snapshot");
}
async function Ga(e, t, n = !1) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function Ya() {
  return i() && !Jt() ? new URLSearchParams(window.location.search).get("ams-app") : null;
}
function Qa(e) {
  return s("local_client", e);
}
function Xa(e, t, n, r = !1) {
  return s("launch_app_view", { page: e, filter: t, selected: n, inline: r });
}
function Kt() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function Za(e, t) {
  return E ? (E.input(e, t), Promise.resolve(null)) : _("send_input", { routeId: e, action: t });
}
async function eo(e) {
  if (E) return s("clipboard_paste", { routeId: e });
  if (!i()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function to(e, t) {
  if (E) return s("clipboard_drop", { routeId: e, files: t });
  if (!i()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function no(e) {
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
    const c = o.position.x / r, f = o.position.y / r;
    o.type === "over" ? e({ type: "over", x: c, y: f }) : e({ type: o.type, paths: o.paths, x: c, y: f });
  });
}
function ro(e) {
  return E ? s("clipboard_pull", { routeId: e }) : _("clipboard_pull", { routeId: e });
}
function qt(e, t, n) {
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
async function ao(e, t, n) {
  if (E) return E.watchVideo(e, t);
  if (!i()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((p) => p.c), { listen: a } = await import("./event-BZd9QWXi.js"), o = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let c = !1;
  const f = zt(async () => {
    const p = await r("video_poll", { routeId: e });
    if (c || !(p instanceof ArrayBuffer)) return;
    const b = new DataView(p);
    let S = 0;
    for (; S + 4 <= p.byteLength; ) {
      const h = b.getUint32(S, !0);
      if (S += 4, h === 0 || S + h > p.byteLength) break;
      const w = qt(p, S, h);
      S += h, w && t(w);
    }
  }), m = await a("allmystuff://video-ready", (p) => {
    p.payload === e && f.request();
  }), u = setInterval(f.request, 16);
  return () => {
    c = !0, f.stop(), clearInterval(u), m(), r("video_unwatch", { routeId: e, token: o }).catch(() => {
    });
  };
}
async function oo(e, t) {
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
async function io(e, t) {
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
async function so(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function co() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function lo() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function uo(e, t) {
  if (E) return E.sendTerminal(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function fo(e, t) {
  if (E) return E.watchTerminal(e, t);
  if (!i()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((p) => p.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("term_watch", { routeId: e });
  let o = !1, c = !1;
  const f = async () => {
    if (!(o || c)) {
      c = !0;
      try {
        const p = await n("term_poll", { routeId: e });
        if (o || !(p instanceof ArrayBuffer)) return;
        const b = new DataView(p);
        let S = 0;
        for (; S + 4 <= p.byteLength; ) {
          const h = b.getUint32(S, !0);
          if (S += 4, S + h > p.byteLength) break;
          h > 0 && t(new Uint8Array(p.slice(S, S + h))), S += h;
        }
      } catch {
      } finally {
        c = !1;
      }
    }
  }, m = await r("allmystuff://term-ready", (p) => {
    p.payload === e && f();
  }), u = setInterval(() => void f(), 50);
  return f(), () => {
    o = !0, clearInterval(u), m(), n("term_unwatch", { routeId: e, token: a }).catch(() => {
    });
  };
}
async function po(e) {
  if (E) return E.onTermExit(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function mo(e) {
  if (E) return E.onTermResize(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function wo(e) {
  return E ? (E.requestTerminalSessions(e), null) : _("terminal_sessions", { node: e });
}
async function ho(e) {
  if (E) return E.onTerminalSessions(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function yo(e) {
  i() && await _("open_files_window", { node: e });
}
function vo() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
function _o() {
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
function go(e, t) {
  if (E) {
    const n = E.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return s("connect_route", { from: e, to: t, media: "generic" });
}
let ge;
function bo(e) {
  ge = e;
}
async function ko(e, t) {
  if (ge) return ge.sendEvent(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function So(e, t) {
  if (ge) return ge.watch(e, t);
  if (!i()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((b) => b.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("file_watch", { routeId: e }), o = new TextDecoder();
  let c = !1, f = !1;
  const m = async () => {
    if (!(c || f)) {
      f = !0;
      try {
        const b = await n("file_poll", { routeId: e });
        if (c || !(b instanceof ArrayBuffer)) return;
        const S = new DataView(b);
        let h = 0;
        for (; h + 4 <= b.byteLength; ) {
          const w = S.getUint32(h, !0);
          if (h += 4, w === 0 || h + w > b.byteLength) break;
          try {
            t(
              JSON.parse(
                o.decode(new Uint8Array(b, h, w))
              )
            );
          } catch {
          }
          h += w;
        }
      } catch {
      } finally {
        f = !1;
      }
    }
  }, u = await r("allmystuff://file-ready", (b) => {
    b.payload === e && m();
  }), p = setInterval(() => void m(), 100);
  return m(), H(() => {
    c = !0, clearInterval(p);
    const b = u();
    return n("file_unwatch", { routeId: e, token: a }).catch(() => {
    }), b;
  });
}
function Eo(e) {
  return s("chat_action", { payload: { action: "attachment_sources", id: e } });
}
function To(e, t, n) {
  return s("chat_action", { payload: { action: "photo_cache", id: e, save: t, folder: n } });
}
async function Po(e, t, n, r) {
  if (!i()) throw new Error("Downloads need the desktop app");
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await a("file_download", { routeId: e, req: t, name: n, folder: r });
}
async function Co(e, t, n, r, a) {
  if (!i()) throw new Error("Opening a fleet file needs the desktop app");
  return s("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: a
  });
}
async function Ao(e, t) {
  return i() ? s("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function Lo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function Ro(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function xo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function Mo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function Do(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function Oo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function No(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function Fo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function Uo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function Wo(e, t) {
  return await _("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function Bo(e, t) {
  return _("room_set_share_peers", { tokens: e, members: t });
}
function Io(e) {
  return _("room_unshare", { tokens: e });
}
function Vo(e, t) {
  return _("room_scope_set", { room: e, members: t });
}
function zo(e) {
  return _("room_scope_leave", { room: e });
}
async function jo(e = "Share files with the call") {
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
async function Jo(e = "Choose a drive or folder to map") {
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
async function Ko(e) {
  if (i()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function qo() {
  if (i()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function $o(e) {
  if (i()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function Ho() {
  if (!i()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function Go(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function Yo() {
  return _("owned_roster");
}
async function Qo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function Xo() {
  if (M("fleet_leave")) return s("fleet_leave");
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function Zo() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function ei() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function ti(e, t) {
  if (M("fleet_kick")) return s("fleet_kick", { device: e });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function ni(e) {
  return s("fleet_start", { name: e });
}
async function ri(e) {
  if (M("fleet_set_name")) return s("fleet_set_name", { name: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
function ai(e) {
  return s("fleet_management", { input: e });
}
async function oi(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function ii(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function si(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("fleet_set_hubs", {
    ring: e,
    hubs: t,
    redundancy: n ?? null,
    code: r ?? null
  });
}
async function ci() {
  if (!i()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
async function li() {
  if (!i()) throw new Error("desktop app only");
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_enroll");
}
async function ui(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function fi() {
  return _("cec_status");
}
function di() {
  return s("agent_skill_integrations");
}
function pi(e) {
  return s("agent_skill_install", { harness: e });
}
function mi() {
  return _("machine_specs");
}
function wi(e, t = "status", n, r) {
  return s("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function hi(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function yi(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function vi() {
  const e = await _("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function _i(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function gi(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function bi(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function ki() {
  const e = await _("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function Si() {
  const e = await _("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function Ei() {
  await _("cec_cancel_dial");
}
async function Ti(e) {
  !i() && !M("forget_node") || await s("forget_node", { node: e });
}
async function Pi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function Ci(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function Ai(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function Li(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function Ri(e, t) {
  return _("cec_chat_send", { peer: e, text: t });
}
async function xi(e) {
  const t = await _("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function Mi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function Di(e, t) {
  return await _("room_send", { members: e, message: t }) ?? 0;
}
async function Oi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function Ni(e) {
  i() && await s("open_room_window", { room: e });
}
function Fi() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function Ui(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function Wi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function Bi() {
  if (i())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function Ii(e, t) {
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
async function Vi() {
  if (!i()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (Kt() || Ht()?.startsWith("cap:")) && _("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function $t() {
  if (!i()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function zi(e) {
  let t = !1, n = 0;
  const r = () => {
    const a = ++n;
    $t().then(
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
async function ji(e, t, n = "automatic", r) {
  return await _("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function Ji(e) {
  return await _("saved_console_popouts", { node: e }) ?? [];
}
function Ht() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function Ki() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function qi(e, t = !1) {
  return s("open_toolbox_window", { peer: e, support: t });
}
async function $i(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return H(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const Hi = (e) => s("toolbox", { node: e, operation: { kind: "catalog" } }), Gi = (e) => s("toolbox", { node: e, operation: { kind: "health" } }), Yi = () => s("toolbox", { node: "local", operation: { kind: "cached_health" } }), Qi = (e) => s("toolbox", { node: e, operation: { kind: "fix_all" } }), Xi = (e) => s("toolbox", { node: e, operation: { kind: "fix_all_status" } }), Zi = (e) => s("toolbox", { node: e, operation: { kind: "recent_events" } });
async function es(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const ts = (e, t) => s("toolbox", { node: e, operation: { kind: "start", tool: t } }), ns = (e, t) => s("toolbox", { node: e, operation: { kind: "status", run: t } });
async function rs(e) {
  await s("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const as = (e, t, n, r, a) => s("toolbox", {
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
async function os(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function is() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
async function ss(e) {
  i() && await _("open_chat_window", { peer: e });
}
function cs() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function ls(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function us(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function fs() {
  const e = await _("site_scan");
  return Array.isArray(e) ? e : null;
}
async function ds() {
  const e = await _("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function ps(e) {
  if (!i()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function ms(e, t, n = !0, r = n) {
  return _("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function ws(e, t, n = !0) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function hs() {
  const e = await _("site_mappings");
  return Array.isArray(e) ? e : [];
}
function ys(e) {
  return _("site_remote_list", { node: e });
}
function vs(e, t) {
  return _("site_remote_set_exposed", { node: e, exposed: t });
}
async function _s(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function gs() {
  return _("update_status");
}
function bs() {
  return _("component_status");
}
async function ks(e) {
  if (!i()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function Ss(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function Es() {
  return _("update_check");
}
function Ts() {
  return _("update_apply");
}
async function Ps() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function Cs(e) {
  return _("update_set_prefs", { prefs: e });
}
function As() {
  return _("update_latest_version");
}
function Ls() {
  return _("service_status");
}
async function ke(e) {
  if (!i())
    return {
      ok: !1,
      output: "The background service needs the desktop app"
    };
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t(e);
}
function Rs() {
  return ke("service_install");
}
function xs() {
  return ke("service_start");
}
function Ms() {
  return ke("service_stop");
}
function Ds() {
  return ke("service_restart");
}
function Os() {
  return ke("service_uninstall");
}
function Ns() {
  return _("debug_logging_get");
}
async function Fs(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function Us() {
  return _("window_behavior_get");
}
function Ws(e) {
  return _("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function Bs(e, t) {
  return s("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function Is(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://auto-hide-mouse-changed", e));
}
function Vs() {
  return _("autostart_get");
}
async function zs(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function js(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function Js(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function Ks(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return H(await t("allmystuff://backend-ready", () => e()));
}
async function I(e, t) {
  return s(e, t);
}
const qs = () => I("mesh_identity"), $s = (e) => I("mesh_identity_set_label", { label: e });
async function Hs() {
  const e = await I("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const Gs = (e, t) => s("set_performance_foreground", { foreground: e, observedAt: t }), Ys = () => s("performance_history"), Qs = (e = !1) => s("performance_temperatures", { refreshCpu: e }), Xs = () => s("performance_settings"), Zs = (e) => s("set_performance_settings", { settings: e }), ec = (e) => s("performance_sampling", { patch: e });
async function tc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function nc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function rc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const ac = (e = !1) => s("performance_pawnio", { install: e }), oc = (e) => s("traffic_capture", { action: e });
async function ic(e) {
  if (M("on_traffic_capture")) return s("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const sc = () => s("open_performance_window"), cc = (e) => s("resize_performance_window", { compact: e }), lc = (e) => s("open_performance_destination", { destination: e });
async function uc(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function fc(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function dc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const pc = (e) => I("mesh_network_add", { config: e }), mc = (e) => I("mesh_network_update", { config: e }), wc = (e) => I("mesh_network_remove", { network: e });
async function hc() {
  const e = await I("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const yc = (e, t) => I("network_set_enabled", { network: e, enabled: t }), vc = (e = {}) => I("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function _c() {
  const e = await I(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function gc(e) {
  const t = await I("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const bc = (e, t, n) => I("mesh_roster_approve", { network: e, deviceId: t, label: n }), kc = (e, t) => I("mesh_roster_remove", { network: e, deviceId: t });
async function Sc(e) {
  const t = await I("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function Ec() {
  if (!i()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function Tc(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://event",
    (n) => e(n.payload)
  );
}
const gt = "wss://myownmesh.com", bt = "stun:stun.myownmesh.com:3478", kt = "turn:turn.myownmesh.com:3478", St = "guest", Et = "theguestpassword";
function Gt() {
  return `net_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function Pc(e) {
  const t = e.signaling ?? [gt], n = e.stun ?? [bt], r = e.turn ?? [
    {
      url: kt,
      username: St,
      credential: Et
    }
  ];
  return {
    id: Gt(),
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
async function Cc(e, t) {
  if (M("mesh_network_export_file"))
    return I("mesh_network_export_file", { path: e, config: t });
  if (!i()) return null;
  const { save: n } = await import("./index-CkROt015.js"), r = await n({
    defaultPath: e,
    filters: [{ name: "AllMyStuff network settings", extensions: ["json"] }]
  });
  return r ? (await I("mesh_network_export_file", {
    path: r,
    config: t
  }), r) : null;
}
function Yt(e) {
  const { type: t, sdp: n } = e;
  if (!n?.includes("msid:myownmesh video-0")) return e;
  const r = n.split(/(?=^m=)/m).map((a) => {
    if (!a.startsWith("m=video ") || !/^a=msid:myownmesh video-0\s*$/m.test(a)) return a;
    const o = Tt(a);
    if (!o.size) return a;
    const c = a.replace(/^a=extmap:\d+(?:\/\w+)? http:\/\/www\.ietf\.org\/id\/draft-holmer-rmcat-transport-wide-cc-extensions-01[ \t]*\r?\n/gm, "");
    return t !== "offer" ? c : c.replace(/^(m=video \S+ \S+ )(.+)/, (f, m, u) => {
      const p = u.trim().split(/\s+/);
      return m + [...p.filter((b) => o.has(b)), ...p.filter((b) => !o.has(b))].join(" ");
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
const oe = () => ({ received: 0, sent: 0 }), fe = /* @__PURE__ */ new Map(), Ve = /* @__PURE__ */ new Set(), rt = 12e4;
let $ = { status: "idle" }, Ue = 0, at;
function ze(e) {
  return {
    config_id: e,
    network_id: e,
    label: e,
    totals: {
      app: oe(),
      app_frames: oe(),
      control: oe(),
      keepalive: oe(),
      gossip: oe(),
      other: oe(),
      presence: oe(),
      negotiation: oe()
    }
  };
}
function ue(e, t, n, r) {
  const a = /^cec-/.test(e) ? "Support" : e.startsWith("amsclaim-") ? "Claiming" : e;
  let o = fe.get(a);
  if (o || (fe.size >= 128 && fe.delete(fe.keys().next().value), o = ze(a), fe.set(a, o)), o.totals[t][n] += r, $.status === "running" && Date.now() < $.endsAt) {
    let c = $.meshes.find((f) => f.config_id === a);
    c || (c = ze(a), $.meshes.push(c)), c.totals[t][n] += r;
  }
}
function Ae(e, t, n) {
  ue(e, t ? "presence" : "negotiation", n, 1);
}
function ot(e, t, n, r) {
  switch (t.kind) {
    case "channel":
    case "rpc":
    case "rpc_response":
    case "ack":
      ue(e, "app", n, r), ue(e, "app_frames", n, 1);
      break;
    case "ping":
    case "pong":
      ue(e, "keepalive", n, r);
      break;
    case "roster_entries":
    case "roster_summary":
    case "roster_request":
    case "network_state":
      ue(e, "gossip", n, r);
      break;
    case "hello":
    case "approve":
    case "auth_response":
    case "capabilities_update":
      ue(e, "control", n, r);
      break;
    default:
      ue(e, "other", n, r);
  }
}
function Qt() {
  const e = structuredClone($);
  for (const t of Ve) t(e);
  return e;
}
function Xt(e) {
  return e === "start" && $.status !== "running" && (Ue = Date.now(), $ = { status: "running", partial: !1, endsAt: Ue + rt, meshes: [] }, at = setInterval(() => Xt(), 3e3)), $.status === "running" && (e === "stop" || Date.now() >= $.endsAt) && (clearInterval(at), $ = { status: "complete", partial: !1, elapsedMs: Math.min(rt, Date.now() - Ue), meshes: $.meshes }), Qt();
}
function Ac(e) {
  return Ve.add(e), () => {
    Ve.delete(e);
  };
}
function Lc(e, t) {
  const n = new Map(e.map((c) => [c.network_id, c])), r = /* @__PURE__ */ new Set([...n.keys(), ...fe.keys()]), a = Array.from(r, (c) => {
    const f = fe.get(c) ?? ze(c), m = {};
    for (const p of ["app", "control", "keepalive", "gossip", "other"])
      m[`${p}_rx`] = { bytes: f.totals[p].received }, m[`${p}_tx`] = { bytes: f.totals[p].sent };
    const u = n.get(c);
    return { config_id: c, network_id: c, label: u?.label ?? f.label, traffic: m };
  }), o = Date.now();
  return { time: o, sampledAt: o, intervalMs: t, networks: a, sample: null };
}
const it = new TextEncoder(), Zt = new TextDecoder("utf-8", { fatal: !0 }), st = "myownmesh";
function ct(e) {
  const t = e?.sdp?.match(/^a=fingerprint:(.+)$/m)?.[1].trim().toLowerCase();
  if (!t) throw new Error("The peer channel has no DTLS fingerprint.");
  return t;
}
function q(e) {
  return typeof e == "string" ? e.trim().slice(0, 96) : "";
}
function lt(e) {
  if (!(typeof e?.os != "string" || typeof e.cpu != "string" || !Number.isSafeInteger(e.ram_bytes) || e.ram_bytes < 0 || !Number.isSafeInteger(e.device_count) || e.device_count < 0))
    return {
      os: q(e.os),
      cpu: q(e.cpu),
      ram_bytes: e.ram_bytes,
      device_count: e.device_count,
      product: q(e.product)
    };
}
function en({ core: e, mesh: t, identity: n, boot: r, peerId: a, iceServers: o, direct: c, onDevice: f, onLatency: m, onChannel: u, onMeshFrame: p, onClose: b, initiate: S = !1, governance: h = !1, denial: w }) {
  const k = _e(crypto.getRandomValues(new Uint8Array(32)));
  let C = new e.BrowserHandshake(n.id, a, k), g;
  try {
    g = new RTCPeerConnection({ iceServers: o });
  } catch (l) {
    throw C.free(), l;
  }
  const L = /* @__PURE__ */ new Map();
  function O(l, y) {
    const T = l === "video" ? "video/h264" : "audio/opus", x = globalThis.RTCRtpReceiver?.getCapabilities?.(l)?.codecs?.filter((Q) => Q.mimeType.toLowerCase() === T && (l !== "video" || /packetization-mode=1/.test(Q.sdpFmtpLine ?? "")));
    if (!(!x?.length || !g.addTransceiver))
      try {
        const Q = y ?? g.addTransceiver(l, { direction: "sendrecv" });
        y && (Q.direction = "sendrecv"), L.set(l, Q), Q.setCodecPreferences?.(x);
      } catch {
      }
  }
  function N(l, y) {
    const T = y === void 0 || y === 0 ? L.get(l) : g.getTransceivers().filter((pe) => pe.receiver.track.kind === l)[y];
    if (!D || d || Z === "browser" && y === void 0 || !T?.currentDirection?.includes("recv")) return;
    const x = T.receiver, Q = l === "video" ? "video/h264" : "audio/opus";
    if (x.track.readyState === "live" && x.getParameters?.()?.codecs?.some((pe) => pe.mimeType.toLowerCase() === Q)) return x;
  }
  const U = _e(crypto.getRandomValues(new Uint8Array(4))).slice(0, 6), A = [];
  let W, z, se = 0, R, d = !1, v = !1, P, F = !1, D = !1, te = "", ne = "", B = "", J = "", G = !1, Z, Y, re, me, de, we = [], he = [], ee, V, K = 0, ce = Promise.resolve(), ye = Promise.resolve();
  const le = setTimeout(j, 45e3);
  function j(l = !1) {
    if (!d) {
      if (d = !0, C?.free(), C = void 0, P?.free(), P = void 0, clearTimeout(le), clearTimeout(z), clearInterval(V), De(new Error("The device disconnected.")), l === !0 && R?.readyState === "open") {
        const y = setTimeout(() => g.close(), 1e3);
        R.addEventListener("close", () => {
          clearTimeout(y), g.close();
        }, { once: !0 }), R.close();
      } else g.close();
      b();
    }
  }
  function ae(l) {
    if (R?.readyState !== "open") throw new Error("The peer channel is closed.");
    const y = it.encode(JSON.stringify(l));
    P ? xe(P.seal(y)) : R.send(y), t && ot(t, l, "sent", y.byteLength);
  }
  function xe(l) {
    for (; l && (R.send(l), !(l.byteLength < 65535)); )
      l = P.flight();
  }
  function qe() {
    v = !0;
    const l = w?.(a);
    if (l) {
      ae(l), j(!0);
      return;
    }
    ae({ kind: "approve" }), Ge();
  }
  let $e;
  function Me() {
    f({ id: a, dataProtection: P ? "hybrid_tls" : "classical", name: te, hostname: ne, appVersion: B, os: J, app: G, runtime: Z, presence: $e, summary: Y, owner: re, fleetName: me, fleetOwner: de, capabilities: we, features: he });
  }
  function De(l) {
    if (!ee) return;
    const { start: y, timer: T, resolve: x, reject: Q } = ee;
    if (clearTimeout(T), ee = void 0, l) {
      Q(l);
      return;
    }
    const pe = Math.max(1, Math.round(performance.now() - y));
    m?.(a, pe), x(pe);
  }
  function Oe() {
    if (!D || d) return Promise.reject(new Error("The device is offline."));
    if (ee) return ee.result;
    const l = Date.now(), y = {
      t: l,
      start: performance.now(),
      timer: setTimeout(() => De(new Error("No reply from the device.")), 5e3)
    };
    y.result = new Promise((T, x) => Object.assign(y, { resolve: T, reject: x })), ee = y;
    try {
      ae({ kind: "ping", t: l });
    } catch {
      j();
    }
    return y.result;
  }
  let He = n.capabilities;
  function Ne(l = He) {
    if (He = l, !D || d) return;
    const y = n.screenFor?.(a), T = y ? [...l ?? [], y] : l;
    try {
      const x = _t({ ...n, capabilities: T }, r);
      N("audio", 0) && x.payload.features.push("room-opus-v1"), ae(x);
    } catch {
      j();
    }
  }
  function Ge() {
    D || !v || !F || (D = !0, clearTimeout(le), K = performance.now(), V = setInterval(() => {
      e.mesh_peer_timed_out(performance.now() - K) ? j() : Oe().catch(() => {
      });
    }, e.mesh_heartbeat_ms()), Me(), Ne(), Oe().catch(() => {
    }));
  }
  function Ye(l) {
    Array.isArray(l?.tags) && l.tags.includes(dt) && (G = !0, Z = l.extra?.runtime === "browser" ? "browser" : void 0, B = q(l.app_version), Y = lt(l.extra?.summary) ?? Y, J = q(l.extra?.summary?.os) || J);
  }
  async function At(l) {
    if (d || typeof l != "string" && !(l instanceof ArrayBuffer)) return;
    if ((l.byteLength ?? l.length) > 65535) throw new Error("Oversize mesh packet.");
    if (P) {
      if (typeof l == "string") throw new Error("Unprotected mesh frame.");
      if (l = P.open(new Uint8Array(l)), xe(P.flight()), !v && P.ready() && qe(), !l || d) return;
    }
    const y = JSON.parse(typeof l == "string" ? l : Zt.decode(l));
    switch (t && y && ot(t, y, "received", typeof l == "string" ? it.encode(l).byteLength : l.byteLength), D && (K = performance.now()), y.kind) {
      case "hello": {
        if (!C) throw new Error("Unexpected hello.");
        const T = new Uint8Array(await crypto.subtle.exportKey("pkcs8", n.privateKey));
        try {
          if (d) return;
          const x = C.answer(JSON.stringify(y), ct(g.localDescription), T);
          te = q(y.label), Ye(y.capabilities), ae(JSON.parse(x));
        } finally {
          T.fill(0);
        }
        break;
      }
      case "auth_response": {
        if (!C) throw new Error("Unexpected authentication response.");
        if (P = C.verify(
          JSON.stringify(y),
          ct(g.remoteDescription),
          g.localDescription.type === "offer"
        ), C.free(), C = void 0, !P) {
          qe();
          break;
        }
        F = !1, xe(P.flight());
        break;
      }
      case "approve":
        F = !0, Ge();
        break;
      case "deny":
        v && p?.(a, y), j();
        break;
      case "ping":
        D && Number.isSafeInteger(y.t) && ae({ kind: "pong", t: y.t });
        break;
      case "pong":
        D && ee?.t === y.t && De();
        break;
      case "capabilities_update":
        D && (Ye(y.capabilities), Me());
        break;
      case "channel": {
        const T = y.payload;
        D && y.channel === Je && typeof T?.node == "string" && T.node.split("-")[0] === a ? ($e = T, te = q(T.label) || te, ne = q(T.hostname), J = q(T.summary?.os) || J, G = !0, B = q(T.version) || B, Y = lt(T.summary) ?? Y, re = q(T.owner) || void 0, me = q(T.fleet_name) || void 0, de = q(T.fleet_owner) || void 0, we = (Array.isArray(T.capabilities) ? T.capabilities : []).filter((x) => typeof x?.id == "string" && typeof x.node == "string" && typeof x.label == "string" && typeof x.origin == "string" && x.node.split("-")[0] === a && x.id.split(":")[0].split("-")[0] === a && ["display", "input", "video", "audio"].includes(x.media) && ["source", "sink", "duplex"].includes(x.flow)), he = (Array.isArray(T.features) ? T.features : []).filter((x) => typeof x == "string"), Me()) : D && y.channel === "allmystuff/control/v1" && T?.t === "profile_request" ? Ne() : D && typeof y.channel == "string" && u?.(a, y.channel, y.payload);
        break;
      }
      default:
        D && p?.(a, y);
    }
  }
  function Qe(l) {
    if (R || l.label !== st) {
      l.close();
      return;
    }
    R = l, R.binaryType = "arraybuffer", R.addEventListener("open", () => {
      try {
        ae(JSON.parse(C.hello(n.name ?? "", U, JSON.stringify(wt), h)));
      } catch {
        j();
      }
    }), R.addEventListener("message", (y) => {
      ce = ce.then(() => At(y.data)).catch(j);
    }), R.addEventListener("close", j), R.addEventListener("error", j);
  }
  async function Xe(l) {
    await g.setRemoteDescription(Yt(l));
    for (const y of A.splice(0)) await g.addIceCandidate(y).catch(() => {
    });
  }
  async function Lt(l) {
    if (!d)
      switch (l.kind) {
        case "announce":
          if (W) {
            g.signalingState === "have-local-offer" && !z && se < 2 && (z = setTimeout(() => {
              z = void 0, !(d || g.signalingState !== "have-local-offer") && (se++, c("offer", { offer_id: W, sdp: g.localDescription.sdp }));
            }, 200));
            break;
          }
          if (!S && n.id >= a) break;
          W = crypto.randomUUID(), O("video"), O("audio"), Qe(g.createDataChannel(st)), await g.setLocalDescription(await nt(g, "offer", L.get("video"))), await c("offer", { offer_id: W, sdp: g.localDescription.sdp });
          break;
        case "offer":
          if (W || typeof l.offer_id != "string") break;
          W = l.offer_id, await Xe({ type: "offer", sdp: l.sdp });
          for (const y of g.getTransceivers?.() ?? []) {
            const T = y.receiver.track.kind;
            L.has(T) || O(T, y);
          }
          await g.setLocalDescription(await nt(g, "answer", L.get("video"))), await c("answer", { offer_id: W, sdp: g.localDescription.sdp });
          break;
        case "answer":
          W === l.offer_id && g.signalingState === "have-local-offer" && await Xe({ type: "answer", sdp: l.sdp });
          break;
        case "candidate": {
          if (typeof l.candidate != "string") break;
          const y = {
            candidate: l.candidate,
            sdpMid: l.sdp_mid,
            sdpMLineIndex: l.sdp_mline_index,
            usernameFragment: l.username_fragment
          };
          g.remoteDescription ? await g.addIceCandidate(y).catch(() => {
          }) : A.length < 32 && A.push(y);
          break;
        }
      }
  }
  return g.addEventListener("datachannel", (l) => Qe(l.channel)), g.addEventListener("icecandidate", ({ candidate: l }) => {
    !d && l && c("candidate", {
      candidate: l.candidate,
      sdp_mid: l.sdpMid,
      sdp_mline_index: l.sdpMLineIndex,
      username_fragment: l.usernameFragment
    });
  }), g.addEventListener("connectionstatechange", () => {
    g.connectionState === "failed" && j();
  }), {
    // A reload can send a new offer while our answer to the old tab is
    // still waiting for ICE. Reuse retries of the same offer, and never
    // replace an outgoing offer or an established transport via signaling.
    supersededBy(l) {
      return l.kind === "offer" && typeof l.offer_id == "string" && !!l.offer_id && l.offer_id !== W && typeof l.sdp == "string" && g.remoteDescription?.type === "offer" && !R && (g.connectionState === "new" || g.connectionState === "connecting");
    },
    handle(l) {
      ye = ye.then(() => Lt(l)).catch(j);
    },
    close: j,
    ping: Oe,
    publishPresence: Ne,
    receiver: N,
    callSender(l) {
      const y = L.get(l);
      if (!D || d || !y?.currentDirection?.includes("send")) return;
      const T = l === "video" ? "video/h264" : "audio/opus", x = y.sender.getParameters?.()?.codecs?.[0];
      if (x?.mimeType.toLowerCase() === T && (l !== "video" || /packetization-mode=1/.test(x.sdpFmtpLine ?? ""))) return y.sender;
    },
    canSendMedia() {
      return D && !d && R.readyState === "open" && R.bufferedAmount <= 65536;
    },
    sendChannel(l, y) {
      return this.sendMeshFrame({ kind: "channel", channel: l, payload: y });
    },
    sendMeshFrame(l) {
      if (!D || d) return !1;
      try {
        return ae(l), !0;
      } catch {
        return j(), !1;
      }
    }
  };
}
function tn({ identity: e, signal: t, onMessage: n, onRetry: r, onAdmitted: a }) {
  const o = "Can't reach ams.local. Check local network permission and keep an AMS computer on this network.";
  return new Promise((c, f) => {
    let m, u, p, b = !1, S = !1, h = 0;
    function w(L) {
      !S || m?.readyState !== WebSocket.OPEN || t.aborted || (m.send(JSON.stringify(L)), Ae(Ee, L.kind === "announce", "sent"));
    }
    const k = {
      announce: () => w({ kind: "announce" }),
      direct: (L, O, N) => w({ ...N, to: L, kind: O })
    };
    function C() {
      clearTimeout(u), clearTimeout(p), m?.close(), m = void 0, b || f(new Error(o));
    }
    function g() {
      if (t.aborted) return C();
      let L;
      function O() {
        if (!(t.aborted || L !== m)) {
          if (m = void 0, clearTimeout(u), L?.close(), !b && h >= 2) return C();
          S && r?.("Reconnecting to ams.local…"), S = !1, p = setTimeout(g, Math.min(1e3 * 2 ** Math.min(h++, 4), 15e3));
        }
      }
      try {
        L = m = new WebSocket("ws://ams.local:47837/ams/local/v1");
      } catch {
        return O();
      }
      u = setTimeout(O, 6500), L.onclose = L.onerror = O;
      let N = "challenge";
      L.onmessage = async (U) => {
        if (!(t.aborted || L !== m || typeof U.data != "string" || U.data.length > 65536))
          try {
            const A = JSON.parse(U.data);
            if (N === "challenge") {
              et(A.challenge, 32), N = "signing";
              const W = new TextEncoder().encode("allmystuff/local-discovery/v1|" + A.challenge + "|" + e.id), z = new Uint8Array(await crypto.subtle.sign("Ed25519", e.privateKey, W));
              if (L !== m || t.aborted) return;
              L.send(JSON.stringify({ device: e.id, signature: _e(z) })), N = "admission";
            } else if (S) {
              if (A.from === e.id || !["announce", "offer", "answer", "candidate"].includes(A.kind) || A.kind !== "announce" && A.peer_id !== A.from) return;
              et(A.from, 32), Ae(Ee, A.kind === "announce", "received"), n(A);
            } else {
              if (N !== "admission" || A.ready !== Ee) throw Error();
              clearTimeout(u), h = 0, S = !0, b ? a() : (b = !0, c(k));
            }
          } catch {
            S || O();
          }
      };
    }
    t.addEventListener("abort", C, { once: !0 }), g();
  });
}
const Pt = ["wss://nos.lol/", "wss://relay.primal.net/", "wss://relay.snort.social/"], Ct = "ams.signal.last-good.v1", nn = 360 * 60 * 1e3;
function rn(e) {
  if (Pt.includes(e))
    try {
      localStorage.setItem(Ct, JSON.stringify({ url: e, at: Date.now() }));
    } catch {
    }
}
function an(e, t, n = []) {
  const r = e.map((o) => new URL(o).href);
  if (!r.length || t === !1 || t !== !0 && !r.every((o) => o === "wss://myownmesh.com/")) return [];
  const a = Pt.filter((o) => !r.includes(o) && !n.some((c) => {
    const f = c.toLowerCase().trim();
    return f === new URL(o).hostname || f.replace(/\/$/, "") === o.slice(0, -1);
  }));
  try {
    const o = JSON.parse(localStorage.getItem(Ct) ?? "null"), c = Date.now() - o?.at;
    if (c >= 0 && c < nn && a.includes(o.url))
      return [o.url, ...a.filter((f) => f !== o.url)];
  } catch {
  }
  return a;
}
function on(e, t, n = 2e4) {
  const r = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  let o, c = !1;
  function f() {
    clearTimeout(o), o = void 0;
    for (const u of a) u();
    a.clear();
  }
  function m() {
    c || !e.length || r.size || o !== void 0 || a.size || (o = setTimeout(() => {
      o = void 0, e.forEach((u, p) => {
        const b = setTimeout(() => {
          if (c || r.size) return;
          const S = t(u);
          c || r.size ? S() : a.add(S);
        }, p * 350);
        a.add(() => clearTimeout(b));
      });
    }, n));
  }
  return m(), {
    available(u) {
      r.add(u), f();
    },
    lost(u) {
      r.delete(u), m();
    },
    stop() {
      c = !0, f();
    }
  };
}
const ve = /* @__PURE__ */ new Set();
let sn = 0;
function cn(e, t = Date.now, n = setTimeout, r = clearTimeout) {
  const a = [];
  let o, c = 0;
  function f() {
    for (o = void 0; a.length; ) {
      const m = t();
      if (m - a[0].at > 1e4) {
        a.shift();
        continue;
      }
      const u = c - 682 - m;
      if (u > 0) {
        o = n(f, u);
        return;
      }
      const { owner: p, data: b } = a.shift();
      c = Math.max(m, c) + 22, e(p, b);
    }
  }
  return {
    push(m, u) {
      return a.length >= 384 ? !1 : (a.push({ owner: m, data: u, at: t() }), o === void 0 && f(), !0);
    },
    remove(m) {
      for (let u = a.length - 1; u >= 0; u--)
        a[u].owner === m && a.splice(u, 1);
      a.length || (r(o), o = void 0);
    }
  };
}
function ut(e, t, n) {
  const r = new WebSocket(e), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), c = cn((m, u) => {
    if (!(!a.has(m) || r.readyState !== WebSocket.OPEN))
      try {
        r.send(u.text), m.sent(u.announce);
      } catch {
        r.close();
      }
  }), f = { url: e, device: t, ws: r, members: a, routes: o, queue: c, scoped: n ? void 0 : !1 };
  return n && ve.add(f), r.addEventListener("open", () => {
    a.values().next().value?.subscribe();
  }), r.addEventListener("close", () => {
    ve.delete(f);
    for (const m of [...a]) m.close();
  }, { once: !0 }), r.addEventListener("message", (m) => {
    if (typeof m.data != "string" || m.data.length > 65536) return;
    let u;
    try {
      u = JSON.parse(m.data);
    } catch {
      return;
    }
    if (!Array.isArray(u)) return;
    const [p, b] = u;
    if (p === "NOTICE") {
      for (const h of [...a]) h.message(u);
      return;
    }
    const S = o.get(b);
    if (!(!S || !["EVENT", "EOSE", "CLOSED"].includes(p))) {
      if (p === "EOSE" && S.name === "presence" && f.scoped === void 0) {
        f.scoped = u[2] === "mom-room-v1", f.scoped || ve.delete(f);
        for (const h of [...a])
          h !== S.member && (f.scoped ? h.subscribe() : h.isolate());
      }
      u[1] = S.name, S.member.message(u);
    }
  }), f;
}
function ln({ url: e, device: t, mesh: n, shared: r, subscriptions: a, opened: o, message: c, lost: f, sent: m }) {
  let u, p = !1, b = !1;
  const S = r ? "mom/" + ++sn + "/" : "", h = {
    mesh: n,
    message: c,
    sent: m,
    subscribe() {
      if (!b) {
        try {
          for (const w of a()) {
            const k = JSON.parse(w), C = k[1];
            p && C !== "presence" || (k[1] = S + C, u.routes.set(k[1], { member: h, name: C }), u.ws.send(JSON.stringify(k)));
          }
        } catch {
          h.close();
          return;
        }
        p || (p = !0, o(h));
      }
    },
    isolate() {
      u.members.delete(h);
      try {
        u = ut(e, t, !1), u.members.add(h);
      } catch {
        h.close();
      }
    },
    send(w) {
      b || !p || u.ws.readyState !== WebSocket.OPEN || u.queue.push(h, w) || h.close();
    },
    close() {
      if (!b) {
        b = !0, u.members.delete(h), u.queue.remove(h);
        for (const [w, k] of u.routes)
          if (k.member === h && (u.routes.delete(w), u.scoped && u.members.size && u.ws.readyState === WebSocket.OPEN))
            try {
              u.ws.send(JSON.stringify(["CLOSE", w]));
            } catch {
              u.ws.close();
            }
        (!u.members.size || p && u.scoped === void 0) && (ve.delete(u), u.ws.close()), f(h);
      }
    }
  };
  return r && (u = [...ve].find((w) => w.url === e && w.device === t && w.members.size < 8 && w.ws.readyState <= WebSocket.OPEN && ![...w.members].some((k) => k.mesh === n))), u ??= ut(e, t, r), u.members.add(h), u.scoped && u.ws.readyState === WebSocket.OPEN && queueMicrotask(h.subscribe), h;
}
const We = () => Math.floor(Date.now() / 1e3);
async function un({
  mesh: e,
  relay: t,
  relays: n,
  deviceId: r,
  signal: a,
  onMessage: o,
  onClose: c,
  discoveryOnly: f = !1,
  onAdmitted: m,
  onRetry: u,
  hasPeers: p = () => !1,
  publicFallback: b,
  denylist: S
}) {
  const { BrowserVenue: h, BrowserRelayRetry: w } = await Le();
  a.throwIfAborted();
  const k = [...new Set(n?.length ? n : [t])], C = new h(e, r), g = /* @__PURE__ */ new Set(), L = /* @__PURE__ */ new Set(), O = an(k, b, S);
  let N, U = !1, A = !1;
  function W() {
    if (!A) {
      A = !0, N?.stop();
      for (const R of L) R();
      L.clear(), g.clear(), C.free();
    }
  }
  function z(R, d, v = {}) {
    if (A || !g.size) return;
    const P = C.publish(d, JSON.stringify({ ...v, kind: R, peer_id: r }), We());
    if (P)
      for (const F of g) F.send({ text: P, announce: R === "announce" });
  }
  const se = {
    announce: () => z("announce"),
    direct: (R, d, v) => z(d, R, v)
  };
  return new Promise((R, d) => {
    let v = k.length;
    a.addEventListener("abort", () => {
      W(), d(a.reason);
    }, { once: !0 }), N = on(O, (F) => P(F, !0), u ? 2e4 : 4e3);
    for (const F of k) P(F, !1);
    function P(F, D) {
      const te = new AbortController();
      let ne = !1, B, J, G, Z, Y = !1, re = !1;
      const me = new w(e, r, F), de = () => {
        ne || (ne = !0, te.abort(), L.delete(de), g.delete(B), clearTimeout(J), B?.close(), me.free());
      };
      L.add(de);
      function we() {
        if (A || ne) return;
        if (D || N.lost(F), clearTimeout(J), g.delete(B), B = void 0, !D && !Y && (Y = !0, v--), !v && !g.size && !p()) {
          const K = Z || (U ? "The venue disconnected." : "Couldn't open the venue. Check its address and TLS certificate.");
          if (!u && !O.length) {
            W(), U ? c(K) : d(new Error(K));
            return;
          }
          if (u?.(K), A) return;
        }
        const V = G === void 0 ? 0 : performance.now() - G;
        J = setTimeout(he, me.retry_ms(V));
      }
      function he() {
        if (!(A || ne)) {
          G = void 0, re = !1, Z = void 0;
          try {
            B = ln({
              url: F,
              device: r,
              mesh: e,
              shared: !!u && !f,
              subscriptions: () => C.subscriptions(We(), f),
              opened(V) {
                A || B !== V || (!D && !Y && (Y = !0, v--), g.add(V), U || (U = !0, R(se)));
              },
              sent: (V) => Ae(e, V, "sent"),
              lost: we,
              message: ee
            });
          } catch {
            we();
            return;
          }
          J = setTimeout(() => B?.close(), 1e4);
        }
      }
      function ee(V) {
        if (A || ne || !B) return;
        const [K, ce] = V;
        if (K === "EOSE" && ce === "presence" && (G === void 0 || re))
          clearTimeout(J), re = !1, G ??= performance.now(), D || N.available(F), m?.();
        else if (K === "CLOSED")
          Z = "The venue refused the mesh subscription.", B.close();
        else if (K === "NOTICE" && ce === "too many connections from your address")
          Z = "The venue reached its connection limit for this network.";
        else if (K === "NOTICE" && typeof ce == "string" && ce.startsWith("rate limit exceeded"))
          Z = "The venue limited signaling traffic.";
        else if (K === "EVENT") {
          const ye = C.receive(JSON.stringify(V), We());
          if (!ye) return;
          const le = JSON.parse(ye);
          if (f && le.kind !== "announce") return;
          D && le.from !== r && rn(F), Ae(e, le.kind === "announce", "received"), o(le);
        }
      }
      if (u) {
        const V = () => {
          A || re || document.hidden || !B || G === void 0 || (re = !0, clearTimeout(J), J = setTimeout(() => B?.close(), 1e4), B.subscribe());
        };
        document.addEventListener("visibilitychange", V, { signal: te.signal }), window.addEventListener("online", V, { signal: te.signal });
      }
      return he(), de;
    }
  });
}
const ft = gt, fn = [
  { urls: bt },
  { urls: kt, username: St, credential: Et }
], dn = 12, pn = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function Rc(e, t) {
  const n = e.trim().toLowerCase();
  if (n === Ee) throw new Error("Use Find nearby to join the Local mesh.");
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
  const o = r.href === ft + "/" ? fn : [];
  return { mesh: n, relay: r.href, iceServers: o };
}
function xc(e, t, { onStatus: n, onDevices: r, onLatency: a, onChannel: o, onMeshFrame: c, onRetry: f }, { targetPeer: m, mode: u, allowPeer: p, denial: b, local: S, directPeers: h } = {}) {
  const w = new AbortController(), k = /* @__PURE__ */ new Map(), C = /* @__PURE__ */ new Map(), g = { ...t };
  yt(g.displayId, () => {
    for (const d of k.values()) d.publishPresence();
  }, w.signal);
  let L, O, N = !1, U, A;
  function W(d = "Disconnected") {
    if (!w.signal.aborted) {
      w.abort(), clearInterval(U), clearTimeout(A);
      for (const v of k.values()) v.close(!0);
      n("idle", d), r([]);
    }
  }
  function z(d) {
    const v = d.from;
    if (u === "announce" || u === "answer" && d.kind === "announce" || m && v !== m || p && !p(v)) return;
    let P = k.get(v);
    if (P?.supersededBy(d) && (P.close(), P = void 0), !P) {
      if (k.size >= dn || !["announce", "offer", "candidate"].includes(d.kind)) return;
      try {
        P = en({
          core: L,
          mesh: e.mesh,
          identity: g,
          boot: pn,
          peerId: v,
          iceServers: e.iceServers,
          initiate: !!(m || h?.includes(v)),
          governance: !!c,
          denial: b,
          direct: (F, D) => O.direct(v, F, D),
          onLatency: a,
          onDevice: (F) => {
            w.signal.aborted || (C.set(v, F), r(Array.from(C.values())));
          },
          onChannel: o,
          onMeshFrame: c,
          onClose: () => {
            k.delete(v), C.delete(v) && (r(Array.from(C.values())), c && !w.signal.aborted && (!p || p(v)) && !A && (A = setTimeout(() => {
              A = void 0, O?.announce();
            }, 2e3)));
          }
        });
      } catch {
        return;
      }
      k.set(v, P);
    }
    P.handle(d);
  }
  function se() {
    for (const d of h) k.has(d) || z({ kind: "announce", from: d });
  }
  function R() {
    !N && (N = !0, n("joined", "Joined " + e.mesh), w.signal.aborted) || (h ? (se(), h.length && (U ??= setInterval(se, 3e4))) : m || (O.announce(), U ??= setInterval(() => void O.announce(), 3e4)));
  }
  return n("connecting", "Opening the venue…"), Le().then((d) => {
    if (L = d, !w.signal.aborted)
      return S ? tn({
        identity: t,
        signal: w.signal,
        onMessage: z,
        onAdmitted: R,
        onRetry(v) {
          N = !1, clearInterval(U), U = void 0, f?.(v);
        }
      }) : un({
        ...e,
        deviceId: t.id,
        signal: w.signal,
        onMessage: z,
        onClose: W,
        discoveryOnly: u === "announce",
        hasPeers: () => C.size > 0,
        onAdmitted: R,
        onRetry: f && ((v) => {
          N = !1, clearInterval(U), U = void 0, f(v);
        })
      });
  }).then((d) => {
    !d || w.signal.aborted || (O = d, S && R());
  }).catch((d) => W(d.message)), {
    close: W,
    rename(d) {
      if (!(w.signal.aborted || d === g.name)) {
        g.name = d;
        for (const v of k.values()) v.publishPresence();
      }
    },
    setProfile(d) {
      if (!(w.signal.aborted || Object.keys(d).every((v) => g[v] === d[v]))) {
        Object.assign(g, d);
        for (const v of k.values()) v.publishPresence();
      }
    },
    prunePeers(d) {
      for (const [v, P] of k)
        d(v) || P.close(!0);
    },
    sendMeshFrame(d, v) {
      return k.get(d)?.sendMeshFrame(v) ?? !1;
    },
    publishPresence(d, v) {
      k.get(d)?.publishPresence(v);
    },
    hasPeer(d) {
      return !w.signal.aborted && C.has(d);
    },
    isBrowser(d) {
      return C.get(d)?.runtime === "browser";
    },
    callSender(d, v) {
      return k.get(d)?.callSender(v);
    },
    receiver(d, v, P) {
      return k.get(d.split("-")[0])?.receiver(v, P);
    },
    canSendMedia(d) {
      return k.get(d)?.canSendMedia() ?? !1;
    },
    sendChannel(d, v, P) {
      return k.get(d.split("-")[0])?.sendChannel(v, P) ?? !1;
    },
    reconnectPeer(d) {
      const v = k.get(d);
      return !v || !O || w.signal.aborted ? !1 : (v.close(!0), h ? h.includes(d) && z({ kind: "announce", from: d }) : O.announce(), !0);
    },
    probe(d) {
      return k.get(d)?.ping() ?? Promise.reject(new Error("The device is offline."));
    }
  };
}
const be = "mesh-history", mn = 128;
function ie({ mesh: e, relay: t }) {
  return JSON.stringify([t, e]);
}
async function je() {
  const e = await X("readonly", (n) => n.get(be));
  if (e) return { ...e, enabled: Ke(e) };
  const t = await X("readonly", (n) => n.get("last-mesh"));
  return { active: null, enabled: [], last: t, meshes: t ? [t] : [] };
}
function Ke(e) {
  return e.enabled ?? (e.active ? [e.active] : []);
}
async function Mc({ mesh: e, relay: t, iceServers: n, relays: r, publicFallback: a, denylist: o }, c) {
  const f = { mesh: e, relay: t, iceServers: n, relays: r, publicFallback: a, denylist: o }, m = await je();
  let u;
  return await X("readwrite", (p) => {
    const b = p.get(be);
    return b.onsuccess = () => {
      const S = b.result ?? m, h = ie(f), w = Ke(S).filter((k) => ie(k) !== h);
      c && w.unshift(f), u = {
        enabled: w,
        active: w[0] ?? null,
        last: f,
        meshes: [f, ...S.meshes.filter((k) => ie(k) !== h)]
      }, p.put(u, be);
    }, b;
  }), u;
}
async function Dc(e) {
  const t = await je(), n = ie(e);
  return await X("readwrite", (r) => {
    const a = r.get(be);
    return a.onsuccess = () => {
      const o = a.result ?? t, c = o.meshes.filter((p) => ie(p) !== n), f = Ke(o).filter((p) => ie(p) !== n), m = f[0] ?? null, u = o.last && ie(o.last) !== n ? o.last : c[0];
      r.put({ enabled: f, active: m, last: u, meshes: c }, be), r.delete(Re(e));
    }, a;
  }), je();
}
function Re(e) {
  return ["mesh-roster", ie(e)];
}
async function Oc(e) {
  return await X("readonly", (t) => t.get(Re(e))) ?? [];
}
function wn(e, t) {
  const n = [];
  for (const r of t)
    JSON.stringify(e.get(r.id)) !== JSON.stringify(r) && (e.delete(r.id), e.set(r.id, r), n.push(r));
  for (const r of e.keys()) {
    if (e.size <= mn) break;
    e.delete(r);
  }
  return n;
}
function Nc(e, t) {
  const n = Re(e);
  return X("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => {
      const o = new Map((a.result ?? []).map((c) => [c.id, c]));
      wn(o, t), r.put(Array.from(o.values()), n);
    }, a;
  });
}
function Fc(e, t) {
  const n = Re(e);
  return X("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => r.put((a.result ?? []).filter((o) => o.id !== t), n), a;
  });
}
export {
  Fo as $,
  Fi as A,
  Ht as B,
  is as C,
  cs as D,
  Cn as E,
  Tn as F,
  ci as G,
  oi as H,
  ii as I,
  si as J,
  ri as K,
  Ee as L,
  gt as M,
  ni as N,
  Ai as O,
  Mi as P,
  Ss as Q,
  Jt as R,
  Oi as S,
  Wi as T,
  Ui as U,
  Uo as V,
  Lo as W,
  Ro as X,
  Mo as Y,
  Oo as Z,
  No as _,
  un as a,
  fs as a$,
  xo as a0,
  js as a1,
  Ks as a2,
  _s as a3,
  Js as a4,
  Ec as a5,
  Tc as a6,
  Do as a7,
  Pi as a8,
  Ci as a9,
  ji as aA,
  Rn as aB,
  Ga as aC,
  Za as aD,
  ia as aE,
  fa as aF,
  pa as aG,
  eo as aH,
  ro as aI,
  to as aJ,
  ya as aK,
  ls as aL,
  Ho as aM,
  so as aN,
  wo as aO,
  yo as aP,
  La as aQ,
  Ca as aR,
  Aa as aS,
  va as aT,
  _a as aU,
  Sa as aV,
  ka as aW,
  go as aX,
  Ta as aY,
  Pa as aZ,
  Sn as a_,
  Li as aa,
  us as ab,
  Qo as ac,
  qa as ad,
  $a as ae,
  Ha as af,
  Sc as ag,
  gc as ah,
  dt as ai,
  sa as aj,
  ba as ak,
  hn as al,
  yn as am,
  An as an,
  Ln as ao,
  vn as ap,
  _n as aq,
  Mt as ar,
  sc as as,
  Xa as at,
  Xn as au,
  En as av,
  Ea as aw,
  Jo as ax,
  ua as ay,
  ha as az,
  Rc as b,
  Yo as b$,
  ds as b0,
  hs as b1,
  ps as b2,
  ms as b3,
  ws as b4,
  bn as b5,
  gn as b6,
  kn as b7,
  wi as b8,
  tr as b9,
  Hs as bA,
  $s as bB,
  pc as bC,
  Cc as bD,
  wc as bE,
  hc as bF,
  yc as bG,
  vc as bH,
  Wa as bI,
  _c as bJ,
  mc as bK,
  bc as bL,
  kc as bM,
  xi as bN,
  Ri as bO,
  qi as bP,
  ki as bQ,
  vi as bR,
  Si as bS,
  fi as bT,
  yi as bU,
  hi as bV,
  Ei as bW,
  Ti as bX,
  _i as bY,
  gi as bZ,
  bi as b_,
  er as ba,
  za as bb,
  ja as bc,
  Ja as bd,
  Ka as be,
  ti as bf,
  ys as bg,
  vs as bh,
  Ra as bi,
  Ia as bj,
  Va as bk,
  Ba as bl,
  Di as bm,
  Ni as bn,
  Vo as bo,
  zo as bp,
  jo as bq,
  Wo as br,
  Io as bs,
  Ao as bt,
  To as bu,
  Eo as bv,
  Po as bw,
  ko as bx,
  Bo as by,
  qs as bz,
  et as c,
  Fe as c$,
  Xo as c0,
  Fa as c1,
  Zo as c2,
  ei as c3,
  gs as c4,
  bs as c5,
  On as c6,
  Es as c7,
  Ts as c8,
  Ps as c9,
  tc as cA,
  rc as cB,
  nc as cC,
  Xs as cD,
  ec as cE,
  Zs as cF,
  uc as cG,
  fc as cH,
  Ys as cI,
  Gs as cJ,
  Qs as cK,
  Ko as cL,
  ai as cM,
  Zn as cN,
  Dt as cO,
  Vn as cP,
  Un as cQ,
  jn as cR,
  Jn as cS,
  So as cT,
  zn as cU,
  xt as cV,
  Fn as cW,
  xn as cX,
  In as cY,
  Pn as cZ,
  Dn as c_,
  Cs as ca,
  Ls as cb,
  Rs as cc,
  xs as cd,
  Ms as ce,
  Ds as cf,
  Os as cg,
  Ns as ch,
  Fs as ci,
  Us as cj,
  Ws as ck,
  Vs as cl,
  zs as cm,
  As as cn,
  Oa as co,
  Na as cp,
  Ua as cq,
  Da as cr,
  xa as cs,
  Ma as ct,
  ks as cu,
  M as cv,
  ss as cw,
  ta as cx,
  Qr as cy,
  jt as cz,
  Wt as d,
  na as d$,
  Mn as d0,
  Ii as d1,
  ao as d2,
  Vi as d3,
  Bi as d4,
  Go as d5,
  oa as d6,
  Zr as d7,
  Xr as d8,
  Yr as d9,
  ns as dA,
  ts as dB,
  Qi as dC,
  nr as dD,
  ga as dE,
  Dr as dF,
  Or as dG,
  Fr as dH,
  Nr as dI,
  ra as dJ,
  rr as dK,
  $r as dL,
  br as dM,
  Ar as dN,
  Lr as dO,
  pr as dP,
  Pr as dQ,
  fr as dR,
  Ur as dS,
  ar as dT,
  or as dU,
  Wr as dV,
  Br as dW,
  kr as dX,
  Sr as dY,
  _r as dZ,
  gr as d_,
  ea as da,
  Bs as db,
  Is as dc,
  da as dd,
  zi as de,
  ma as df,
  no as dg,
  wa as dh,
  oo as di,
  Bn as dj,
  ca as dk,
  Ji as dl,
  mi as dm,
  es as dn,
  Gi as dp,
  Yi as dq,
  Ki as dr,
  rs as ds,
  os as dt,
  io as du,
  as as dv,
  $i as dw,
  Hi as dx,
  Zi as dy,
  Xi as dz,
  pt as e,
  Mc as e$,
  qr as e0,
  ir as e1,
  wr as e2,
  mr as e3,
  hr as e4,
  yr as e5,
  vr as e6,
  Co as e7,
  Er as e8,
  Tr as e9,
  ic as eA,
  oc as eB,
  ac as eC,
  Nn as eD,
  cc as eE,
  lc as eF,
  po as eG,
  ho as eH,
  mo as eI,
  fo as eJ,
  uo as eK,
  qo as eL,
  lo as eM,
  dc as eN,
  Le as eO,
  je as eP,
  Nt as eQ,
  Lc as eR,
  Kn as eS,
  Ut as eT,
  Yn as eU,
  qn as eV,
  Dc as eW,
  Hn as eX,
  Xt as eY,
  Ac as eZ,
  Qn as e_,
  Cr as ea,
  Ir as eb,
  dr as ec,
  on as ed,
  an as ee,
  rn as ef,
  cr as eg,
  lr as eh,
  di as ei,
  pi as ej,
  Kr as ek,
  Vr as el,
  zr as em,
  aa as en,
  Wn as eo,
  Rr as ep,
  ui as eq,
  xr as er,
  li as es,
  Mr as et,
  Jr as eu,
  jr as ev,
  Hr as ew,
  Gr as ex,
  sr as ey,
  ur as ez,
  ie as f,
  la as f0,
  bo as f1,
  Gn as f2,
  Ze as f3,
  $n as f4,
  Fc as g,
  Oc as h,
  Et as i,
  xc as j,
  St as k,
  Qa as l,
  wn as m,
  kt as n,
  $o as o,
  bt as p,
  Pc as q,
  Nc as r,
  Bt as s,
  i as t,
  X as u,
  Ya as v,
  Kt as w,
  co as x,
  vo as y,
  _o as z
};

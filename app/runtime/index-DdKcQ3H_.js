const er = "allmystuff-browser", yt = "identity", je = "current", gt = "abcdefghijklmnopqrstuvwxyz234567";
function Se(e) {
  let t = 0, n = 0, r = "";
  for (const o of e)
    for (n = n << 8 | o, t += 8; t >= 5; )
      t -= 5, r += gt[n >>> t & 31];
  return t && (r += gt[n << 5 - t & 31]), r;
}
function Re(e, t) {
  if (typeof e != "string" || e.length !== Math.ceil(t * 8 / 5))
    throw new Error("Invalid MyOwnMesh key.");
  const n = new Uint8Array(t);
  let r = 0, o = 0, i = 0;
  for (const s of e) {
    const a = gt.indexOf(s);
    if (a < 0) throw new Error("Invalid MyOwnMesh key.");
    o = o << 5 | a, r += 5, r >= 8 && (r -= 8, n[i++] = o >>> r & 255);
  }
  if (Se(n) !== e) throw new Error("Invalid MyOwnMesh key.");
  return n;
}
async function At(e) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e)));
}
function tr() {
  return new Promise((e, t) => {
    const n = indexedDB.open(er, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(yt), n.onerror = () => t(n.error), n.onsuccess = () => e(n.result);
  });
}
async function pe(e, t) {
  const n = await tr();
  try {
    return await new Promise((r, o) => {
      const i = n.transaction(yt, e), s = t(i.objectStore(yt));
      i.oncomplete = () => r(s.result), i.onabort = () => o(s.error ?? i.error);
    });
  } finally {
    n.close();
  }
}
function Ht() {
  return pe("readonly", (e) => e.get(je));
}
async function yo(e) {
  const t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey)), n = Se(t), r = await At(n), o = Array.from(r.subarray(0, 3), (i) => i.toString(16).padStart(2, "0")).join("").slice(0, 5).toUpperCase();
  return { name: e.name, id: n, displayId: n + "-" + o };
}
function go(e, { keepSuggested: t = !1 } = {}) {
  const n = e.trim();
  if (!n || n.length > 64) throw new Error("Enter a device name of up to 64 characters.");
  return pe("readwrite", (r) => {
    const o = r.get(je);
    return o.addEventListener("success", () => {
      const i = o.result;
      !i || t && !i.suggested || r.put({ ...i, name: n, suggested: !1 }, je);
    }), o;
  }).then((r) => {
    if (!r) throw new Error("Create a browser device first.");
    return t && !r.suggested ? r : { ...r, name: n, suggested: !1 };
  });
}
async function bo(e, { suggested: t = !1 } = {}) {
  const n = await Ht();
  if (n) return n;
  const { publicKey: r, privateKey: o } = await crypto.subtle.generateKey("Ed25519", !0, ["sign", "verify"]), i = { name: e, publicKey: r, privateKey: o, suggested: t };
  try {
    return await pe("readwrite", (s) => s.add(i, je)), i;
  } catch (s) {
    if (s?.name !== "ConstraintError") throw s;
    const a = await Ht();
    if (!a) throw s;
    return a;
  }
}
const yn = "allmystuff", vo = "terminal", _o = "files", Eo = "camera", ko = "sites", xo = "kvm", So = "kvm_host_power", Ro = "device-support-v1";
function Ao(e) {
  return e.scheme === "http" || e.scheme === "https";
}
function To(e) {
  return Number.parseInt(e.slice(e.lastIndexOf(":") + 1), 10) || 0;
}
function Bo(e) {
  return e.kind === "this" || e.app === !0;
}
const Ve = "allmystuff-local-claim-v1";
function Fo(e) {
  return e.label?.trim() || e.network_id?.trim() || e.config_id || "";
}
const Oo = "rooms", Lo = "chat-v2";
function Co(e) {
  const t = e.hostname?.trim();
  return t && t !== e.label ? `${e.label} (${t})` : e.label;
}
const gn = {
  audio: { label: "Audio", color: "var(--m-audio)", icon: "🎙" },
  video: { label: "Video", color: "var(--m-video)", icon: "🎬" },
  display: { label: "Screen", color: "var(--m-display)", icon: "🖥" },
  input: { label: "Controls", color: "var(--m-input)", icon: "⌨️" },
  storage: { label: "Files", color: "var(--m-storage)", icon: "🗂" },
  clipboard: { label: "Clipboard", color: "var(--m-clipboard)", icon: "📋" },
  generic: { label: "Data", color: "var(--m-data)", icon: "📦" }
};
function No(e) {
  return gn[e].color;
}
function Do(e, t) {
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
  }[e] ?? gn[t].icon;
}
function Io(e) {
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
function nr(e, t) {
  const n = (i) => {
    const s = i.indexOf("-"), a = (s >= 0 ? i.slice(0, s) : i).split(".").slice(0, 3).map((f) => Number.parseInt(f, 10) || 0);
    for (; a.length < 3; ) a.push(0);
    return { core: a, pre: s >= 0 ? i.slice(s + 1) : "" };
  }, r = n(e), o = n(t);
  for (let i = 0; i < 3; i += 1)
    if (r.core[i] !== o.core[i]) return r.core[i] < o.core[i] ? -1 : 1;
  return r.pre === o.pre ? 0 : r.pre === "" ? 1 : o.pre === "" || r.pre < o.pre ? -1 : 1;
}
function Uo(e, t) {
  return !e || !t ? !1 : nr(e, t) < 0;
}
function Mo(e) {
  if (!e) return "0 B";
  const t = ["B", "KB", "MB", "GB", "TB", "PB"];
  let n = e, r = 0;
  for (; n >= 1024 && r < t.length - 1; )
    n /= 1024, r += 1;
  return `${n >= 100 || r === 0 ? Math.round(n) : n.toFixed(1)} ${t[r]}`;
}
const bn = "allmystuff/presence/v1", rr = {
  tags: [yn],
  extra: { runtime: "browser" }
};
let Pe, vn;
function _n() {
  return Pe || (Pe = import(new URL(
    /* @vite-ignore */
    "./ams-browser-core.js",
    import.meta.url
  ).href).then(async (t) => (await t.default(), vn = t.browser_profile, t)).catch((t) => {
    throw Pe = void 0, t;
  })), Pe;
}
function or(e, t) {
  const n = vn?.(e.displayId, e.name, t, Date.now(), JSON.stringify({
    capabilities: e.capabilities ?? [],
    claimable: e.claimable ?? !1,
    owner: e.owner,
    fleet_id: e.fleetId,
    fleet_name: e.fleetName
  }));
  if (!n) throw new Error("Could not generate the browser device profile.");
  const r = JSON.parse(n);
  return e.chatFleet && (r.chat_fleet = e.chatFleet), { kind: "channel", channel: bn, payload: r };
}
function ir(e) {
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
let ze;
function Po(e) {
  ze = e;
}
function z(e) {
  return ze && Object.hasOwn(ze, e) ? ze[e] : void 0;
}
function me(e, t = (n) => {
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
const sr = "0.5.5";
async function qo(e) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((r) => r.c), n = z("sharing_connection");
  return n ? await n({ payload: e }) : t("sharing_connection", { payload: e });
}
async function $o() {
  return await S("host_wifi_scan", {}) ?? { supported: !1, current: null, networks: [], note: null };
}
async function Wo(e, t, n) {
  if (!c()) throw new Error("not available in the browser preview");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return r("kvm_api", {
    port: e,
    path: t,
    method: n?.method,
    body: n?.body,
    timeoutMs: n?.timeoutMs
  });
}
function c() {
  return typeof window < "u" && "__TAURI_INTERNALS__" in window;
}
function Vo() {
  if (typeof navigator > "u") return !1;
  const e = navigator.userAgent;
  return /Android|iPhone|iPad|iPod/i.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 2;
}
function zo() {
  return c() ? h("local_file_mapped_drives") : Promise.resolve([]);
}
async function h(e, t = {}) {
  const n = z(e);
  if (n) return await n(t);
  if (!c()) throw new Error("this action needs the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return r(e, t);
}
function Ho() {
  return c() || z("local_file_locations") ? h("local_file_locations") : Promise.resolve([
    { id: "home", label: "Home", path: "/Users/you", kind: "favorite" },
    { id: "desktop", label: "Desktop", path: "/Users/you/Desktop", kind: "favorite" },
    { id: "documents", label: "Documents", path: "/Users/you/Documents", kind: "favorite" },
    { id: "downloads", label: "Downloads", path: "/Users/you/Downloads", kind: "favorite" }
  ]);
}
function jo() {
  return h("fleetfiles_local_desktop");
}
function Zo(e, t) {
  if (!c() && !z("local_file_list")) {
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
  return h("local_file_list", { path: e, cursor: t });
}
async function Ko(e, t) {
  if (!c()) return () => {
  };
  const [{ listen: n }, { invoke: r }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./core-BGGCaPHL.js").then((b) => b.c)
  ]);
  let o = null, i = 0, s = null, a = !1;
  const f = me(await n(
    "allmystuff://local-directory-changed",
    ({ payload: b }) => {
      b.token === o && t(b);
    }
  )), u = () => {
    s !== null && window.clearTimeout(s), s = null;
  }, l = (b) => {
    b !== null && r("local_directory_unwatch", { token: b }).catch(() => {
    });
  }, p = async () => {
    const b = o, T = await r("local_directory_watch", { path: e });
    if (a) {
      l(T.token);
      return;
    }
    o = T.token, i = Date.now() + T.leaseMs, l(b), y(T.leaseMs * 0.8);
  }, y = (b) => {
    u(), !(a || document.visibilityState !== "visible") && (s = window.setTimeout(() => {
      s = null, p().catch((T) => {
        console.info("Local directory watcher lease renewal failed:", T);
      });
    }, Math.max(1e3, b)));
  }, d = () => {
    if (document.visibilityState !== "visible") {
      u();
      return;
    }
    const b = i - Date.now();
    b <= 0 ? p().catch((T) => {
      console.info("Local directory watcher could not resume:", T);
    }) : y(b * 0.8);
  };
  document.addEventListener("visibilitychange", d);
  try {
    await p();
  } catch (b) {
    throw a = !0, document.removeEventListener("visibilitychange", d), f(), b;
  }
  return () => {
    a || (a = !0, u(), document.removeEventListener("visibilitychange", d), f(), l(o), o = null);
  };
}
function Yo(e) {
  return c() || z("local_file_preview") ? h("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function Go(e) {
  return c() ? h("local_file_icon", { path: e }) : Promise.resolve(null);
}
function Xo(e, t = !1, n) {
  return h("local_file_open", { path: e, reveal: t, application: n });
}
function Jo(e) {
  return h("local_file_context_menu", { path: e });
}
function Qo(e, t, n = !1) {
  return h("local_file_mkdir", { parent: e, name: t, unique: n });
}
function ei(e, t) {
  return h("local_file_rename", { path: e, name: t });
}
function ti(e) {
  return h("local_file_trash", { paths: e });
}
function ni(e, t, n, r = []) {
  return h("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function ri() {
  return h("local_file_operation_undo");
}
function oi() {
  return h("local_file_operation_redo");
}
function ii() {
  return h("local_file_operation_state");
}
function si(e) {
  return h("local_file_clipboard_set", { paths: e });
}
function ai() {
  return h("local_file_clipboard_get");
}
function ci(e, t) {
  return h("local_file_transfer_scan", { id: e, paths: t });
}
function li(e, t, n, r, o, i) {
  return h("local_file_transfer_start", {
    id: e,
    routeId: t,
    paths: n,
    destination: r,
    expectedFiles: i.files,
    targetLabel: o,
    expectedFolders: i.folders,
    expectedBytes: i.bytes
  });
}
function fi(e) {
  return h("local_file_transfer_cancel", { id: e });
}
function ui(e) {
  return h("local_file_operation_dismiss", { id: e });
}
async function di() {
  try {
    return await h("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function pi(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return me(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function wi() {
  return c() ? h("fleet_storage_local_volumes") : Promise.resolve([]);
}
function hi(e, t, n = 256) {
  return h("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function mi(e, t, n = 256) {
  return h("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function yi(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return me(await t("allmystuff://fleetfiles-changed", e));
}
function gi(e, t, n = 128) {
  return h("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function bi(e) {
  return h("fleetfiles_activity", { paths: e });
}
function vi(e, t) {
  return h("fleetfiles_storage_action", { paths: e, action: t });
}
function _i(e) {
  return h("fleetfiles_materialize", { path: e });
}
function Ei(e, t) {
  return h("fleetfiles_restore_version", { path: e, version: t });
}
function ki() {
  return h("fleet_storage_status");
}
function xi(e) {
  return h("fleet_storage_set_policy", { policy: e });
}
function Si(e, t, n, r) {
  return h("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function Ri(e, t) {
  return h("fleet_storage_set_device_role", { device: e, role: t });
}
async function Ai(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://fleet-storage",
    (n) => e(n.payload.plan)
  );
}
function Ti(e, t) {
  return c() ? h("files_namespace_adopt", {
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
function Bi() {
  return c() || z("files_canvas_snapshot") ? h("files_canvas_snapshot") : Promise.resolve([]);
}
function Fi() {
  return c() ? h("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function Oi() {
  return c() ? h("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function Li(e) {
  return c() || z("files_canvas_apply") ? h("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function Ci(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return me(await t(
    "allmystuff://files-canvas",
    (n) => e(n.payload.records)
  ));
}
async function Ni() {
  if (!c()) return sr;
  try {
    const { getVersion: e } = await import("./app-b81A3SEq.js");
    return await e();
  } catch (e) {
    return console.warn("app version unavailable:", e), null;
  }
}
async function Di(e) {
  if (c())
    try {
      const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
      await t().setTitle(e), window.dispatchEvent(new CustomEvent("allmystuff:window-title", { detail: e }));
    } catch (t) {
      console.warn("set window title failed:", t);
    }
}
async function S(e, t) {
  const n = z(e);
  if (n) return await n(t ?? {});
  if (!c()) return null;
  try {
    const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
    return await r(e, t);
  } catch (r) {
    return console.warn(`backend command ${e} failed:`, r), null;
  }
}
function Ii(e) {
  console.info(e), S("client_log", { line: e });
}
function Ui() {
  return S("scan_self");
}
let P;
function Mi(e) {
  return !!P && !P.hasVideoTrack(e);
}
function Pi(e) {
  P = e;
}
function qi(e, t, n, r, o, i) {
  return P ? Promise.resolve(P.connect(e, t, n, o ?? void 0, r, i ?? void 0)) : S("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: o ?? null,
    room: i ?? null
  });
}
function $i(e, t) {
  return P ? (P.tune(e, t), Promise.resolve(null)) : S("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function Wi(e) {
  return S("route_dials", { routeId: e });
}
function Vi(e, t) {
  return S("labs_set", { on: e, feature: null });
}
function zi(e) {
  return P ? (P.refresh(e), Promise.resolve(null)) : S("video_refresh", { routeId: e });
}
function Hi(e, t, n, r) {
  return P ? (P.feedback(e, t, n, r), Promise.resolve(null)) : S("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function ji(e, t = !1) {
  return P ? (P.disconnect(e, t), Promise.resolve(null)) : S("disconnect_route", { routeId: e, closeApplication: t });
}
function Zi(e) {
  return S("retain_route", { routeId: e });
}
async function Ki(e, t, n, r) {
  if (!c()) return null;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  return o("drive_map", { target: e, root: t, label: n, mount: r });
}
async function Yi(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("drive_map_from", { source: e, root: t, label: n, mount: r });
}
async function Gi() {
  if (!c()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return e("native_drives");
}
async function Xi() {
  if (!c()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return (await e("drive_mappings")).mappings ?? [];
}
async function Ji(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("drive_refresh", { mapping: e });
}
async function Qi(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("drive_unmap", { mapping: e, source: t, target: n });
}
async function es(e, t, n) {
  if (!c()) return null;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await r("folder_share_from", { source: e, path: t, label: n });
}
async function ts(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("folder_open", { source: e, folder: t, mount: n });
}
async function ns(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("folder_open_on", { target: e, source: t, folder: n, mount: r });
}
async function rs(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("kvm_media_stage", { source: e, kvm: t, path: n, label: r });
}
async function os(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("kvm_media_unmount", { kvm: e });
}
async function is() {
  if (!c()) return null;
  const { open: e } = await import("./index-CkROt015.js"), t = await e({
    multiple: !1,
    directory: !1,
    filters: [{ name: "Bootable disk images", extensions: ["iso", "img"] }]
  });
  return typeof t == "string" ? t : null;
}
async function ss(e, t = !1) {
  if (z("claim_node")) return h("claim_node", { node: e, publicOnce: t });
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("claim_node", { node: e, publicOnce: t });
}
async function as(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("share_grant", { person: e, node: t, grant: n });
}
async function cs(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("share_revoke", { person: e, grantId: t });
}
async function ls(e) {
  if (z("share_stop")) return h("share_stop", { person: e });
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function fs(e) {
  !c() && !z("upgrade_node") || await h("upgrade_node", { node: e });
}
async function us(e) {
  !c() && !z("restart_node") || await h("restart_node", { node: e });
}
async function ds() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function ps(e) {
  !c() && !z("restart_device") || await h("restart_device", { node: e });
}
async function ws(e) {
  !c() && !z("refresh_node") || await h("refresh_node", e ? { node: e } : {});
}
function hs(e, t) {
  return c() || z("set_claimable") ? h("set_claimable", { claimable: e, publicMeshes: t }) : Promise.resolve(null);
}
function ms(e) {
  return c() || z("set_public_claims") ? h("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function ys(e, t = !1) {
  if (z("claim_via_code")) return h("claim_via_code", { code: e, publicOnce: t });
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function gs(e, t) {
  !c() && !z("kvm_attach") || await h("kvm_attach", { node: e, target: t });
}
async function bs(e) {
  !c() && !z("kvm_detach") || await h("kvm_detach", { node: e });
}
async function vs(e, t) {
  !c() && !z("kvm_mesh_add") || await h("kvm_mesh_add", { node: e, networkId: t });
}
async function _s(e, t) {
  !c() && !z("kvm_mesh_remove") || await h("kvm_mesh_remove", { node: e, networkId: t });
}
async function Es(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function ks(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function xs() {
  return S("session_snapshot");
}
async function Ss(e, t, n = !1) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function ar() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function Rs(e, t) {
  return P ? (P.input(e, t), Promise.resolve(null)) : S("send_input", { routeId: e, action: t });
}
async function As(e) {
  if (P) return h("clipboard_paste", { routeId: e });
  if (!c()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function Ts(e, t) {
  if (P) return h("clipboard_drop", { routeId: e, files: t });
  if (!c()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function Bs(e) {
  if (!c()) return () => {
  };
  const [{ getCurrentWebview: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./webview-CqJoMSyE.js"),
    import("./window-BiBi3NFn.js")
  ]), r = await n().scaleFactor();
  return t().onDragDropEvent((o) => {
    const i = o.payload;
    if (i.type === "leave") {
      e({ type: "leave" });
      return;
    }
    const s = i.position.x / r, a = i.position.y / r;
    i.type === "over" ? e({ type: "over", x: s, y: a }) : e({ type: i.type, paths: i.paths, x: s, y: a });
  });
}
function Fs(e) {
  return P ? h("clipboard_pull", { routeId: e }) : S("clipboard_pull", { routeId: e });
}
function cr(e, t, n) {
  if (n < 28) return null;
  const r = new DataView(e, t, 28), o = r.getUint8(0);
  return o !== 1 && o !== 2 && o !== 3 ? null : {
    kind: o === 3 ? "raw" : o === 2 ? "h264" : "jpeg",
    key: (r.getUint8(1) & 1) === 1,
    width: r.getUint32(4, !0),
    height: r.getUint32(8, !0),
    sourceWidth: r.getUint32(12, !0),
    sourceHeight: r.getUint32(16, !0),
    seq: Number(r.getBigUint64(20, !0)),
    data: new Uint8Array(e.slice(t + 28, t + n))
  };
}
async function Os(e, t, n) {
  if (P) return P.watchVideo(e, t);
  if (!c()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((l) => l.c), { listen: o } = await import("./event-BZd9QWXi.js"), i = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let s = !1;
  const a = ir(async () => {
    const l = await r("video_poll", { routeId: e });
    if (s || !(l instanceof ArrayBuffer)) return;
    const p = new DataView(l);
    let y = 0;
    for (; y + 4 <= l.byteLength; ) {
      const d = p.getUint32(y, !0);
      if (y += 4, d === 0 || y + d > l.byteLength) break;
      const b = cr(l, y, d);
      y += d, b && t(b);
    }
  }), f = await o("allmystuff://video-ready", (l) => {
    l.payload === e && a.request();
  }), u = setInterval(a.request, 16);
  return () => {
    s = !0, a.stop(), clearInterval(u), f(), r("video_unwatch", { routeId: e, token: i }).catch(() => {
    });
  };
}
async function Ls(e, t) {
  if (P) return P.watchStatus(e, t);
  if (!c()) return () => {
  };
  const { listen: n } = await import("./event-BZd9QWXi.js"), r = await n(
    "allmystuff://video-status",
    (o) => {
      o.payload.route === e && t(o.payload);
    }
  );
  return () => r();
}
async function Cs(e, t) {
  if (!c()) return () => {
  };
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://control-panel-applet",
    ({ payload: r }) => {
      r.route === e && t(r.key, r.title);
    }
  );
}
async function Ns(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function Ds() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function Is() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function Us(e, t) {
  if (P) return P.sendTerminal(e, t);
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function Ms(e, t) {
  if (P) return P.watchTerminal(e, t);
  if (!c()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((l) => l.c), { listen: r } = await import("./event-BZd9QWXi.js"), o = await n("term_watch", { routeId: e });
  let i = !1, s = !1;
  const a = async () => {
    if (!(i || s)) {
      s = !0;
      try {
        const l = await n("term_poll", { routeId: e });
        if (i || !(l instanceof ArrayBuffer)) return;
        const p = new DataView(l);
        let y = 0;
        for (; y + 4 <= l.byteLength; ) {
          const d = p.getUint32(y, !0);
          if (y += 4, y + d > l.byteLength) break;
          d > 0 && t(new Uint8Array(l.slice(y, y + d))), y += d;
        }
      } catch {
      } finally {
        s = !1;
      }
    }
  }, f = await r("allmystuff://term-ready", (l) => {
    l.payload === e && a();
  }), u = setInterval(() => void a(), 50);
  return a(), () => {
    i = !0, clearInterval(u), f(), n("term_unwatch", { routeId: e, token: o }).catch(() => {
    });
  };
}
async function Ps(e) {
  if (P) return P.onTermExit(e);
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function qs(e) {
  if (P) return P.onTermResize(e);
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function $s(e) {
  return P ? (P.requestTerminalSessions(e), null) : S("terminal_sessions", { node: e });
}
async function Ws(e) {
  if (P) return P.onTerminalSessions(e);
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function Vs(e) {
  c() && await S("open_files_window", { node: e });
}
function zs() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
async function Hs(e, t) {
  if (!c()) return;
  const n = typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  await h("open_files_workspace_window", { target: e, title: t, instance: n });
}
function js() {
  if (typeof window > "u") return null;
  const e = new URLSearchParams(window.location.search).get("files-workspace");
  if (!e) return null;
  try {
    const t = e.replaceAll("-", "+").replaceAll("_", "/"), n = t + "=".repeat((4 - t.length % 4) % 4), r = atob(n), o = Uint8Array.from(r, (i) => i.charCodeAt(0));
    return new TextDecoder().decode(o);
  } catch {
    return null;
  }
}
function Zs(e, t) {
  if (P) {
    const n = P.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return h("connect_route", { from: e, to: t, media: "generic" });
}
let De;
function Ks(e) {
  De = e;
}
async function Ys(e, t) {
  if (De) return De.sendEvent(e, t);
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function Gs(e, t) {
  if (De) return De.watch(e, t);
  if (!c()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((p) => p.c), { listen: r } = await import("./event-BZd9QWXi.js"), o = await n("file_watch", { routeId: e }), i = new TextDecoder();
  let s = !1, a = !1;
  const f = async () => {
    if (!(s || a)) {
      a = !0;
      try {
        const p = await n("file_poll", { routeId: e });
        if (s || !(p instanceof ArrayBuffer)) return;
        const y = new DataView(p);
        let d = 0;
        for (; d + 4 <= p.byteLength; ) {
          const b = y.getUint32(d, !0);
          if (d += 4, b === 0 || d + b > p.byteLength) break;
          try {
            t(
              JSON.parse(
                i.decode(new Uint8Array(p, d, b))
              )
            );
          } catch {
          }
          d += b;
        }
      } catch {
      } finally {
        a = !1;
      }
    }
  }, u = await r("allmystuff://file-ready", (p) => {
    p.payload === e && f();
  }), l = setInterval(() => void f(), 100);
  return f(), me(() => {
    s = !0, clearInterval(l);
    const p = u();
    return n("file_unwatch", { routeId: e, token: o }).catch(() => {
    }), p;
  });
}
async function Xs(e, t, n) {
  if (!c()) throw new Error("Downloads need the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await r("file_download", { routeId: e, req: t, name: n });
}
async function Js(e, t, n, r, o) {
  if (!c()) throw new Error("Opening a fleet file needs the desktop app");
  return h("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: o
  });
}
async function Qs(e, t) {
  return c() ? h("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function ea(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return me(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function ta(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function na(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function ra(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function oa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function ia(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function sa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function aa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function ca(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function la(e, t) {
  return await S("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function fa(e, t) {
  return S("room_set_share_peers", { tokens: e, members: t });
}
function ua(e) {
  return S("room_unshare", { tokens: e });
}
function da(e, t) {
  return S("room_scope_set", { room: e, members: t });
}
function pa(e) {
  return S("room_scope_leave", { room: e });
}
async function wa(e = "Share files with the room") {
  if (!c()) return [];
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
async function ha(e = "Choose a drive or folder to map") {
  if (!c()) return null;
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
async function ma(e) {
  if (c()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function ya() {
  if (c()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function ga(e) {
  if (c()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function ba() {
  if (!c()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function va(e) {
  if (!c()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function _a() {
  return S("owned_roster");
}
async function Ea(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function ka() {
  if (z("fleet_leave")) return h("fleet_leave");
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function xa() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function Sa() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function Ra(e, t) {
  if (z("fleet_kick")) return h("fleet_kick", { device: e });
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function Aa(e) {
  return h("fleet_start", { name: e });
}
async function Ta(e) {
  if (z("fleet_set_name")) return h("fleet_set_name", { name: e });
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
async function Ba(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function Fa(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function Oa(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("fleet_set_hubs", {
    hubs: e,
    redundancy: t ?? null,
    code: n ?? null
  });
}
async function La() {
  if (!c()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
async function Ca() {
  if (!c()) throw new Error("desktop app only");
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_enroll");
}
async function Na(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function Da() {
  return h("agent_skill_integrations");
}
function Ia(e) {
  return h("agent_skill_install", { harness: e });
}
function Ua() {
  return S("machine_specs");
}
function Ma(e, t = "status", n, r) {
  return h("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function Pa(e, t) {
  if (!c()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function qa(e, t) {
  if (!c()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function $a() {
  const e = await S("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function Wa(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function Va(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function za(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function Ha() {
  const e = await S("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function ja() {
  const e = await S("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function Za() {
  await S("cec_cancel_dial");
}
async function Ka(e) {
  !c() && !z("forget_node") || await h("forget_node", { node: e });
}
async function Ya(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function Ga(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function Xa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function Ja(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function Qa(e, t) {
  return S("cec_chat_send", { peer: e, text: t });
}
async function ec(e) {
  const t = await S("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function tc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function nc(e, t) {
  return await S("room_send", { members: e, message: t }) ?? 0;
}
async function rc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function oc(e) {
  c() && await S("open_room_window", { room: e });
}
function ic() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function sc(e) {
  if (!c()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function ac(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function cc() {
  if (c())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function lc(e, t) {
  if (!c() || typeof navigator > "u" || !/Macintosh|Mac OS X/.test(navigator.userAgent) || navigator.maxTouchPoints > 2)
    return !1;
  try {
    const { getCurrentWindow: n, LogicalPosition: r } = await import("./window-BiBi3NFn.js"), o = n();
    if (e) {
      await o.setFocus(), t && await o.setCursorPosition(new r(t.x, t.y)), await o.setCursorGrab(!0);
      try {
        await o.setCursorVisible(!1);
      } catch (i) {
        throw await o.setCursorGrab(!1), i;
      }
    } else
      await o.setCursorGrab(!1), await o.setCursorVisible(!0);
    return !0;
  } catch (n) {
    return console.warn(`native macOS pointer ${e ? "capture" : "release"} failed:`, n), !1;
  }
}
async function fc() {
  if (!c()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (ar() || fr()?.startsWith("cap:")) && S("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function lr() {
  if (!c()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function uc(e) {
  let t = !1, n = 0;
  const r = () => {
    const o = ++n;
    lr().then(
      (i) => {
        !t && o === n && e(i);
      },
      () => {
        !t && o === n && e(!1);
      }
    );
  };
  return window.addEventListener("resize", r), window.addEventListener("focus", r), window.addEventListener("allmystuff:window-fullscreen", r), document.addEventListener("fullscreenchange", r), r(), () => {
    t = !0, n++, window.removeEventListener("resize", r), window.removeEventListener("focus", r), window.removeEventListener("allmystuff:window-fullscreen", r), document.removeEventListener("fullscreenchange", r);
  };
}
async function dc(e, t, n = "automatic", r) {
  return await S("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function pc(e) {
  return await S("saved_console_popouts", { node: e }) ?? [];
}
function fr() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function wc() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function hc(e, t = !1) {
  return h("open_toolbox_window", { peer: e, support: t });
}
async function mc(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return me(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const yc = (e) => h("toolbox", { node: e, operation: { kind: "catalog" } }), gc = (e) => h("toolbox", { node: e, operation: { kind: "health" } }), bc = () => h("toolbox", { node: "local", operation: { kind: "cached_health" } }), vc = (e) => h("toolbox", { node: e, operation: { kind: "fix_all" } }), _c = (e) => h("toolbox", { node: e, operation: { kind: "fix_all_status" } }), Ec = (e) => h("toolbox", { node: e, operation: { kind: "recent_events" } });
async function kc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const xc = (e, t) => h("toolbox", { node: e, operation: { kind: "start", tool: t } }), Sc = (e, t) => h("toolbox", { node: e, operation: { kind: "status", run: t } });
async function Rc(e) {
  await h("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const Ac = (e, t, n, r, o) => h("toolbox", {
  node: e,
  operation: {
    kind: "resize_window",
    tool: t,
    width: n,
    height: r,
    logical: o === void 0,
    viewer_scale_milli: o
  }
});
async function Tc(e) {
  if (!c()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function Bc() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
async function Fc(e) {
  c() && await S("open_chat_window", { peer: e });
}
function Oc() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function Lc(e) {
  if (!c()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function Cc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function Nc() {
  const e = await S("site_scan");
  return Array.isArray(e) ? e : null;
}
async function Dc() {
  const e = await S("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function Ic(e) {
  if (!c()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function Uc(e, t, n = !0, r = n) {
  return S("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function Mc(e, t, n = !0) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function Pc() {
  const e = await S("site_mappings");
  return Array.isArray(e) ? e : [];
}
function qc(e) {
  return S("site_remote_list", { node: e });
}
function $c(e, t) {
  return S("site_remote_set_exposed", { node: e, exposed: t });
}
async function Wc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function Vc() {
  return S("update_status");
}
function zc() {
  return S("component_status");
}
async function Hc(e) {
  if (!c()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function jc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function Zc() {
  return S("update_check");
}
function Kc() {
  return S("update_apply");
}
async function Yc() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function Gc(e) {
  return S("update_set_prefs", { prefs: e });
}
function Xc() {
  return S("update_latest_version");
}
function Jc() {
  return S("service_status");
}
async function Ue(e) {
  if (!c())
    return {
      ok: !1,
      output: "The background service needs the desktop app"
    };
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t(e);
}
function Qc() {
  return Ue("service_install");
}
function el() {
  return Ue("service_start");
}
function tl() {
  return Ue("service_stop");
}
function nl() {
  return Ue("service_restart");
}
function rl() {
  return Ue("service_uninstall");
}
function ol() {
  return S("debug_logging_get");
}
async function il(e) {
  if (!c()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function sl() {
  return S("window_behavior_get");
}
function al(e) {
  return S("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function cl(e, t) {
  return h("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function ll(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return me(await t("allmystuff://auto-hide-mouse-changed", e));
}
function fl() {
  return S("autostart_get");
}
async function ul(e) {
  if (!c()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function dl(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function pl(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function wl(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return me(await t("allmystuff://backend-ready", () => e()));
}
async function X(e, t) {
  return h(e, t);
}
const hl = () => X("mesh_identity"), ml = (e) => X("mesh_identity_set_label", { label: e });
async function yl() {
  const e = await X("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const gl = (e, t) => h("set_performance_foreground", { foreground: e, observedAt: t }), bl = () => h("performance_history"), vl = (e = !1) => h("performance_temperatures", { refreshCpu: e }), _l = () => h("performance_settings"), El = (e) => h("set_performance_settings", { settings: e }), kl = (e) => h("performance_sampling", { patch: e });
async function xl(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function Sl(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function Rl(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Al = (e = !1) => h("performance_pawnio", { install: e }), Tl = (e) => h("traffic_capture", { action: e });
async function Bl(e) {
  if (z("on_traffic_capture")) return h("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const Fl = () => h("open_performance_window"), Ol = (e) => h("resize_performance_window", { compact: e }), Ll = (e) => h("open_performance_destination", { destination: e });
async function Cl(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function Nl(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function Dl(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Il = (e) => X("mesh_network_add", { config: e }), Ul = (e) => X("mesh_network_update", { config: e }), Ml = (e) => X("mesh_network_remove", { network: e });
async function Pl() {
  const e = await X("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const ql = (e, t) => X("network_set_enabled", { network: e, enabled: t }), $l = (e = {}) => X("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function Wl() {
  const e = await X(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function Vl(e) {
  const t = await X("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const zl = (e, t, n) => X("mesh_roster_approve", { network: e, deviceId: t, label: n }), Hl = (e, t) => X("mesh_roster_remove", { network: e, deviceId: t });
async function jl(e) {
  const t = await X("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function Zl() {
  if (!c()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function Kl(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://event",
    (n) => e(n.payload)
  );
}
const En = "wss://myownmesh.com", kn = "stun:stun.myownmesh.com:3478", xn = "turn:turn.myownmesh.com:3478", Sn = "guest", Rn = "theguestpassword";
function ur() {
  return `net_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function Yl(e) {
  const t = e.signaling ?? [En], n = e.stun ?? [kn], r = e.turn ?? [
    {
      url: xn,
      username: Sn,
      credential: Rn
    }
  ];
  return {
    id: ur(),
    network_id: e.networkId,
    label: e.label?.trim() || void 0,
    signaling: t.length > 0 ? { servers: t } : void 0,
    stun_servers: n.length > 0 ? n.map((o) => ({ urls: [o] })) : void 0,
    turn_servers: r.length > 0 ? r.map((o) => ({
      urls: [o.url],
      username: o.username || void 0,
      credential: o.credential || void 0
    })) : void 0,
    auto_approve: e.autoApprove ?? !0
  };
}
async function Gl(e, t) {
  if (z("mesh_network_export_file"))
    return X("mesh_network_export_file", { path: e, config: t });
  if (!c()) return null;
  const { save: n } = await import("./index-CkROt015.js"), r = await n({
    defaultPath: e,
    filters: [{ name: "AllMyStuff network settings", extensions: ["json"] }]
  });
  return r ? (await X("mesh_network_export_file", {
    path: r,
    config: t
  }), r) : null;
}
function dr(e) {
  const { type: t, sdp: n } = e;
  if (!n?.includes("msid:myownmesh video-0")) return e;
  const r = n.split(/(?=^m=)/m).map((o) => {
    if (!o.startsWith("m=video ") || !/^a=msid:myownmesh video-0\s*$/m.test(o)) return o;
    const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
    for (const u of o.split(/\r?\n/)) {
      const l = /^a=rtpmap:(\d+) H264\/90000\s*$/i.exec(u);
      l && i.add(l[1]);
      const p = /^a=fmtp:(\d+) (.+)/.exec(u);
      p && /(?:^|;)\s*packetization-mode=1\s*(?:;|$)/.test(p[2]) && s.add(p[1]);
    }
    const a = (u) => i.has(u) && s.has(u);
    if (![...i].some(a)) return o;
    const f = o.replace(/^a=extmap:\d+(?:\/\w+)? http:\/\/www\.ietf\.org\/id\/draft-holmer-rmcat-transport-wide-cc-extensions-01[ \t]*\r?\n/gm, "");
    return t !== "offer" ? f : f.replace(/^(m=video \S+ \S+ )(.+)/, (u, l, p) => {
      const y = p.trim().split(/\s+/);
      return l + [...y.filter(a), ...y.filter((d) => !a(d))].join(" ");
    });
  }).join("");
  return { ...e, sdp: r };
}
const ge = () => ({ received: 0, sent: 0 }), ke = /* @__PURE__ */ new Map(), bt = /* @__PURE__ */ new Set(), jt = 12e4;
let ue = { status: "idle" }, ft = 0, Zt;
function vt(e) {
  return {
    config_id: e,
    network_id: e,
    label: e,
    totals: {
      app: ge(),
      app_frames: ge(),
      control: ge(),
      keepalive: ge(),
      gossip: ge(),
      other: ge(),
      presence: ge(),
      negotiation: ge()
    }
  };
}
function Ee(e, t, n, r) {
  const o = /^cec-/.test(e) ? "Support" : e.startsWith("amsclaim-") ? "Claiming" : e;
  let i = ke.get(o);
  if (i || (ke.size >= 128 && ke.delete(ke.keys().next().value), i = vt(o), ke.set(o, i)), i.totals[t][n] += r, ue.status === "running" && Date.now() < ue.endsAt) {
    let s = ue.meshes.find((a) => a.config_id === o);
    s || (s = vt(o), ue.meshes.push(s)), s.totals[t][n] += r;
  }
}
function Ze(e, t, n) {
  Ee(e, t ? "presence" : "negotiation", n, 1);
}
function Kt(e, t, n, r) {
  switch (t.kind) {
    case "channel":
    case "rpc":
    case "rpc_response":
    case "ack":
      Ee(e, "app", n, r), Ee(e, "app_frames", n, 1);
      break;
    case "ping":
    case "pong":
      Ee(e, "keepalive", n, r);
      break;
    case "roster_entries":
    case "roster_summary":
    case "roster_request":
    case "network_state":
      Ee(e, "gossip", n, r);
      break;
    case "hello":
    case "approve":
    case "auth_response":
    case "capabilities_update":
      Ee(e, "control", n, r);
      break;
    default:
      Ee(e, "other", n, r);
  }
}
function pr() {
  const e = structuredClone(ue);
  for (const t of bt) t(e);
  return e;
}
function wr(e) {
  return e === "start" && ue.status !== "running" && (ft = Date.now(), ue = { status: "running", partial: !1, endsAt: ft + jt, meshes: [] }, Zt = setInterval(() => wr(), 3e3)), ue.status === "running" && (e === "stop" || Date.now() >= ue.endsAt) && (clearInterval(Zt), ue = { status: "complete", partial: !1, elapsedMs: Math.min(jt, Date.now() - ft), meshes: ue.meshes }), pr();
}
function Xl(e) {
  return bt.add(e), () => {
    bt.delete(e);
  };
}
function Jl(e, t) {
  const n = new Map(e.map((s) => [s.network_id, s])), r = /* @__PURE__ */ new Set([...n.keys(), ...ke.keys()]), o = Array.from(r, (s) => {
    const a = ke.get(s) ?? vt(s), f = {};
    for (const l of ["app", "control", "keepalive", "gossip", "other"])
      f[`${l}_rx`] = { bytes: a.totals[l].received }, f[`${l}_tx`] = { bytes: a.totals[l].sent };
    const u = n.get(s);
    return { config_id: s, network_id: s, label: u?.label ?? a.label, traffic: f };
  }), i = Date.now();
  return { time: i, sampledAt: i, intervalMs: t, networks: o, sample: null };
}
const Ke = new TextEncoder(), hr = new TextDecoder("utf-8", { fatal: !0 }), Yt = "myownmesh", mr = 3e4;
function Gt(e, t, n, r) {
  const o = r?.sdp?.match(/^a=fingerprint:(.+)$/m)?.[1].trim().toLowerCase();
  if (!o) throw new Error("The peer channel has no DTLS fingerprint.");
  return Ke.encode("myownmesh-mesh-auth-v1:" + [e, t, n, o].join("|"));
}
function Xt(e) {
  const t = Ke.encode("myownmesh-hybrid-tls-v1:"), n = new Uint8Array(t.length + e.length);
  return n.set(t), n.set(e, t.length), n;
}
function ie(e) {
  return typeof e == "string" ? e.trim().slice(0, 96) : "";
}
function Jt(e) {
  if (!(typeof e?.os != "string" || typeof e.cpu != "string" || !Number.isSafeInteger(e.ram_bytes) || e.ram_bytes < 0 || !Number.isSafeInteger(e.device_count) || e.device_count < 0))
    return {
      os: ie(e.os),
      cpu: ie(e.cpu),
      ram_bytes: e.ram_bytes,
      device_count: e.device_count,
      product: ie(e.product)
    };
}
function yr({ mesh: e, identity: t, boot: n, peerId: r, iceServers: o, direct: i, onDevice: s, onChannel: a, onMeshFrame: f, onClose: u, initiate: l = !1, governance: p = !1, denial: y }) {
  const d = new RTCPeerConnection({ iceServers: o }), b = /* @__PURE__ */ new Map();
  function T(w, g) {
    const B = w === "video" ? "video/h264" : "audio/opus", M = globalThis.RTCRtpReceiver?.getCapabilities?.(w)?.codecs?.filter((Y) => Y.mimeType.toLowerCase() === B && (w !== "video" || /packetization-mode=1/.test(Y.sdpFmtpLine ?? "")));
    if (!(!M?.length || !d.addTransceiver))
      try {
        const Y = g ?? d.addTransceiver(w, { direction: "sendrecv" });
        g && (Y.direction = "sendrecv"), Y.setCodecPreferences?.(M), b.set(w, Y);
      } catch {
      }
  }
  function R(w, g) {
    const B = g === void 0 || g === 0 ? b.get(w) : d.getTransceivers().filter((ee) => ee.receiver.track.kind === w)[g];
    if (!_ || x || U === "browser" && g === void 0 || !B?.currentDirection?.includes("recv")) return;
    const M = B.receiver, Y = w === "video" ? "video/h264" : "audio/opus";
    if (M.track.readyState === "live" && M.getParameters?.()?.codecs?.some((ee) => ee.mimeType.toLowerCase() === Y)) return M;
  }
  const F = Se(crypto.getRandomValues(new Uint8Array(32))), V = Se(crypto.getRandomValues(new Uint8Array(4))).slice(0, 6), D = [];
  let q, E, v = 0, L, x = !1, ce = !1, le = !1, H = !1, m, k = !1, _ = !1, O = "", $ = "", I = "", C = "", A = !1, U, N, J, j, W, te = [], ne = [], re, K, oe = 0, Dt = Promise.resolve(), It = Promise.resolve();
  const Ut = setTimeout(Q, 45e3);
  function Q(w = !1) {
    if (!x) {
      if (x = !0, m?.free(), m = void 0, clearTimeout(Ut), clearTimeout(E), clearInterval(K), at(new Error("The device disconnected.")), w === !0 && L?.readyState === "open") {
        const g = setTimeout(() => d.close(), 1e3);
        L.addEventListener("close", () => {
          clearTimeout(g), d.close();
        }, { once: !0 }), L.close();
      } else d.close();
      u();
    }
  }
  function ye(w) {
    if (L?.readyState !== "open") throw new Error("The peer channel is closed.");
    const g = Ke.encode(JSON.stringify(w));
    m ? st(m.seal(g)) : L.send(g), e && Kt(e, w, "sent", g.byteLength);
  }
  function st(w) {
    if (!w) return;
    const g = 65535, B = 8;
    L.send(w.subarray(0, g));
    for (let M = g; M < w.length; M += g - B) {
      const Y = w.subarray(M, M + g - B), ee = new Uint8Array(B + Y.length);
      ee.set(w.subarray(0, B)), ee.set(Y, B), L.send(ee);
    }
  }
  function Mt() {
    le = !0;
    const w = y?.(r);
    if (w) {
      ye(w), Q(!0);
      return;
    }
    ye({ kind: "approve" }), $t();
  }
  let Pt;
  function Me(w) {
    s({ id: r, dataProtection: m ? "hybrid_tls" : "classical", name: O, hostname: $, appVersion: I, os: C, app: A, runtime: U, presence: Pt, summary: N, owner: J, fleetName: j, fleetOwner: W, capabilities: te, features: ne, roundTripMs: w });
  }
  function at(w) {
    if (!re) return;
    const { start: g, timer: B, resolve: M, reject: Y } = re;
    if (clearTimeout(B), re = void 0, w) {
      Y(w);
      return;
    }
    const ee = Math.max(1, Math.round(performance.now() - g));
    Me(ee), M(ee);
  }
  function ct() {
    if (!_ || x) return Promise.reject(new Error("The device is offline."));
    if (re) return re.result;
    const w = Date.now(), g = {
      t: w,
      start: performance.now(),
      timer: setTimeout(() => at(new Error("No reply from the device.")), 5e3)
    };
    g.result = new Promise((B, M) => Object.assign(g, { resolve: B, reject: M })), re = g;
    try {
      ye({ kind: "ping", t: w });
    } catch {
      Q();
    }
    return g.result;
  }
  let qt = t.capabilities;
  function lt(w = qt) {
    if (qt = w, !_ || x) return;
    const g = t.screenFor?.(r), B = g ? [...w ?? [], g] : w;
    try {
      const M = or({ ...t, capabilities: B }, n);
      R("audio", 0) && M.payload.features.push("room-opus-v1"), ye(M);
    } catch {
      Q();
    }
  }
  function $t() {
    _ || !le || !k || (_ = !0, clearTimeout(Ut), oe = performance.now(), K = setInterval(() => {
      performance.now() - oe > 75e3 ? Q() : ct().catch(() => {
      });
    }, mr), Me(), lt(), ct().catch(() => {
    }));
  }
  function Wt(w) {
    Array.isArray(w?.tags) && w.tags.includes(yn) && (A = !0, U = w.extra?.runtime === "browser" ? "browser" : void 0, I = ie(w.app_version), N = Jt(w.extra?.summary) ?? N, C = ie(w.extra?.summary?.os) || C);
  }
  async function Jn(w) {
    if (x || typeof w != "string" && !(w instanceof ArrayBuffer)) return;
    if ((w.byteLength ?? w.length) > 65535) throw new Error("Oversize mesh packet.");
    if (m) {
      if (typeof w == "string") throw new Error("Unprotected mesh frame.");
      if (w = m.open(new Uint8Array(w)), st(m.flight()), !le && m.ready() && Mt(), !w || x) return;
    }
    const g = JSON.parse(typeof w == "string" ? w : hr.decode(w));
    switch (e && g && Kt(e, g, "received", typeof w == "string" ? Ke.encode(w).byteLength : w.byteLength), _ && (oe = performance.now()), g.kind) {
      case "hello": {
        if (ce || g.protocol !== 1 || g.device_id !== r) throw new Error("Unexpected hello.");
        Re(g.nonce, 32), ce = !0, H = Array.isArray(g.features) && g.features.includes("hybrid_tls_v1"), O = ie(g.label), Wt(g.capabilities);
        const B = Gt(g.nonce, t.id, r, d.localDescription), [M, Y] = await Promise.all([B, Xt(B)].map(
          (ee) => crypto.subtle.sign("Ed25519", t.privateKey, ee)
        ));
        x || ye({
          kind: "auth_response",
          signature: Se(new Uint8Array(M)),
          hybrid_signature: Se(new Uint8Array(Y))
        });
        break;
      }
      case "auth_response": {
        if (!ce || le || m) throw new Error("Unexpected authentication response.");
        const B = await crypto.subtle.importKey("raw", Re(r, 32), "Ed25519", !1, ["verify"]), M = Gt(F, r, t.id, d.remoteDescription);
        if (!await crypto.subtle.verify("Ed25519", B, Re(g.signature, 64), M) || x) {
          Q();
          return;
        }
        if (g.hybrid_signature == null && !H) {
          Mt();
          break;
        }
        if (typeof g.hybrid_signature != "string" || !await crypto.subtle.verify("Ed25519", B, Re(g.hybrid_signature, 64), Xt(M)))
          throw new Error("Missing or invalid hybrid proof.");
        if (x) return;
        k = !1;
        const { BrowserTls: Y } = await _n(), ee = new Uint8Array(await crypto.subtle.exportKey("pkcs8", t.privateKey));
        try {
          if (x) return;
          m = new Y(ee, r, d.localDescription.type === "offer");
        } finally {
          ee.fill(0);
        }
        st(m.flight());
        break;
      }
      case "approve":
        k = !0, $t();
        break;
      case "deny":
        le && f?.(r, g), Q();
        break;
      case "ping":
        _ && Number.isSafeInteger(g.t) && ye({ kind: "pong", t: g.t });
        break;
      case "pong":
        _ && re?.t === g.t && at();
        break;
      case "capabilities_update":
        _ && (Wt(g.capabilities), Me());
        break;
      case "channel": {
        const B = g.payload;
        _ && g.channel === bn && typeof B?.node == "string" && B.node.split("-")[0] === r ? (Pt = B, O = ie(B.label) || O, $ = ie(B.hostname), C = ie(B.summary?.os) || C, A = !0, I = ie(B.version) || I, N = Jt(B.summary) ?? N, J = ie(B.owner) || void 0, j = ie(B.fleet_name) || void 0, W = ie(B.fleet_owner) || void 0, te = (Array.isArray(B.capabilities) ? B.capabilities : []).filter((M) => typeof M?.id == "string" && typeof M.node == "string" && typeof M.label == "string" && typeof M.origin == "string" && M.node.split("-")[0] === r && M.id.split(":")[0].split("-")[0] === r && ["display", "input", "video", "audio"].includes(M.media) && ["source", "sink", "duplex"].includes(M.flow)), ne = (Array.isArray(B.features) ? B.features : []).filter((M) => typeof M == "string"), Me()) : _ && g.channel === "allmystuff/control/v1" && B?.t === "profile_request" ? lt() : _ && typeof g.channel == "string" && a?.(r, g.channel, g.payload);
        break;
      }
      default:
        _ && f?.(r, g);
    }
  }
  function Vt(w) {
    if (L || w.label !== Yt) {
      w.close();
      return;
    }
    L = w, L.binaryType = "arraybuffer", L.addEventListener("open", () => {
      try {
        ye({
          kind: "hello",
          protocol: 1,
          device_id: t.id,
          nonce: F,
          label: t.name,
          verification_code: V,
          features: ["hybrid_tls_v1", "typed_channels", "capabilities_update", ...p ? ["network_state_v1"] : []],
          capabilities: rr
        });
      } catch {
        Q();
      }
    }), L.addEventListener("message", (g) => {
      Dt = Dt.then(() => Jn(g.data)).catch(Q);
    }), L.addEventListener("close", Q), L.addEventListener("error", Q);
  }
  async function zt(w) {
    await d.setRemoteDescription(dr(w));
    for (const g of D.splice(0)) await d.addIceCandidate(g).catch(() => {
    });
  }
  async function Qn(w) {
    if (!x)
      switch (w.kind) {
        case "announce":
          if (q) {
            d.signalingState === "have-local-offer" && !E && v < 2 && (E = setTimeout(() => {
              E = void 0, !(x || d.signalingState !== "have-local-offer") && (v++, i("offer", { offer_id: q, sdp: d.localDescription.sdp }));
            }, 200));
            break;
          }
          if (!l && t.id >= r) break;
          q = crypto.randomUUID(), T("video"), T("audio"), Vt(d.createDataChannel(Yt)), await d.setLocalDescription(await d.createOffer()), await i("offer", { offer_id: q, sdp: d.localDescription.sdp });
          break;
        case "offer":
          if (q || typeof w.offer_id != "string") break;
          q = w.offer_id, await zt({ type: "offer", sdp: w.sdp });
          for (const g of d.getTransceivers?.() ?? []) {
            const B = g.receiver.track.kind;
            b.has(B) || T(B, g);
          }
          await d.setLocalDescription(await d.createAnswer()), await i("answer", { offer_id: q, sdp: d.localDescription.sdp });
          break;
        case "answer":
          q === w.offer_id && d.signalingState === "have-local-offer" && await zt({ type: "answer", sdp: w.sdp });
          break;
        case "candidate": {
          if (typeof w.candidate != "string") break;
          const g = {
            candidate: w.candidate,
            sdpMid: w.sdp_mid,
            sdpMLineIndex: w.sdp_mline_index,
            usernameFragment: w.username_fragment
          };
          d.remoteDescription ? await d.addIceCandidate(g).catch(() => {
          }) : D.length < 32 && D.push(g);
          break;
        }
      }
  }
  return d.addEventListener("datachannel", (w) => Vt(w.channel)), d.addEventListener("icecandidate", ({ candidate: w }) => {
    !x && w && i("candidate", {
      candidate: w.candidate,
      sdp_mid: w.sdpMid,
      sdp_mline_index: w.sdpMLineIndex,
      username_fragment: w.usernameFragment
    });
  }), d.addEventListener("connectionstatechange", () => {
    d.connectionState === "failed" && Q();
  }), {
    // A reload can send a new offer while our answer to the old tab is
    // still waiting for ICE. Reuse retries of the same offer, and never
    // replace an outgoing offer or an established transport via signaling.
    supersededBy(w) {
      return w.kind === "offer" && typeof w.offer_id == "string" && !!w.offer_id && w.offer_id !== q && typeof w.sdp == "string" && d.remoteDescription?.type === "offer" && !L && (d.connectionState === "new" || d.connectionState === "connecting");
    },
    handle(w) {
      It = It.then(() => Qn(w)).catch(Q);
    },
    close: Q,
    ping: ct,
    publishPresence: lt,
    receiver: R,
    callSender(w) {
      const g = b.get(w);
      if (!_ || x || !g?.currentDirection?.includes("send")) return;
      const B = w === "video" ? "video/h264" : "audio/opus", M = g.sender.getParameters?.()?.codecs?.[0];
      if (M?.mimeType.toLowerCase() === B && (w !== "video" || /packetization-mode=1/.test(M.sdpFmtpLine ?? ""))) return g.sender;
    },
    canSendMedia() {
      return _ && !x && L.readyState === "open" && L.bufferedAmount <= 65536;
    },
    sendChannel(w, g) {
      return this.sendMeshFrame({ kind: "channel", channel: w, payload: g });
    },
    sendMeshFrame(w) {
      if (!_ || x) return !1;
      try {
        return ye(w), !0;
      } catch {
        return Q(), !1;
      }
    }
  };
}
function gr({ identity: e, nearby: t, signal: n, onMessage: r, onClose: o }) {
  const i = t ? "allmystuff.local" : "127.0.0.1", s = new WebSocket("ws://" + i + ":47837/ams/local/v1");
  return new Promise((a, f) => {
    let u = !1, l = !1, p = !1;
    function y(R) {
      p || (p = !0, clearTimeout(T), s.close(), l ? o(R) : f(new Error(R)));
    }
    function d(R) {
      s.readyState !== WebSocket.OPEN || p || (s.send(JSON.stringify(R)), Ze(Ve, R.kind === "announce", "sent"));
    }
    const b = "Couldn't reach AMS on " + i + ". Check the discovery command and the site's local network permission.", T = setTimeout(() => y(b), 2e4);
    n.addEventListener("abort", () => y("Local discovery stopped."), { once: !0 }), s.addEventListener("close", () => y(l ? "Local discovery disconnected." : b)), s.addEventListener("error", () => y(b)), s.addEventListener("message", async (R) => {
      if (!(p || typeof R.data != "string" || R.data.length > 65536))
        try {
          const F = JSON.parse(R.data);
          if (u)
            if (l) {
              if (F.from === e.id || !["announce", "offer", "answer", "candidate"].includes(F.kind) || F.kind !== "announce" && F.peer_id !== F.from) return;
              try {
                Re(F.from, 32);
              } catch {
                return;
              }
              Ze(Ve, F.kind === "announce", "received"), r(F);
            } else {
              if (F.ready !== Ve) throw new Error();
              clearTimeout(T), l = !0, a({
                announce: () => d({ kind: "announce" }),
                direct: (V, D, q) => d({ ...q, to: V, kind: D })
              });
            }
          else {
            Re(F.challenge, 32), u = !0;
            const V = new TextEncoder().encode("allmystuff/local-discovery/v1|" + F.challenge + "|" + e.id), D = new Uint8Array(await crypto.subtle.sign("Ed25519", e.privateKey, V));
            p || s.send(JSON.stringify({ device: e.id, signature: Se(D) }));
          }
        } catch {
          l || y("AMS could not verify the local discovery connection.");
        }
    });
  });
}
function br(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
function Tt(e, t = "") {
  if (typeof e != "number") {
    const n = t && `"${t}" `;
    throw new TypeError(`${n}expected number, got ${typeof e}`);
  }
  if (!Number.isSafeInteger(e) || e < 0) {
    const n = t && `"${t}" `;
    throw new RangeError(`${n}expected integer >= 0, got ${e}`);
  }
}
function Oe(e, t, n = "") {
  const r = br(e), o = e?.length, i = t !== void 0;
  if (!r || i && o !== t) {
    const s = n && `"${n}" `, a = i ? ` of length ${t}` : "", f = r ? `length=${o}` : `type=${typeof e}`, u = s + "expected Uint8Array" + a + ", got " + f;
    throw r ? new RangeError(u) : new TypeError(u);
  }
  return e;
}
function Qt(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function vr(e, t) {
  Oe(e, void 0, "digestInto() output");
  const n = t.outputLen;
  if (e.length < n)
    throw new RangeError('"digestInto() output" expected to be of length >=' + n);
}
function _t(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function ut(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function de(e, t) {
  return e << 32 - t | e >>> t;
}
const An = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", _r = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Bt(e) {
  if (Oe(e), An)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += _r[e[n]];
  return t;
}
const we = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
function en(e) {
  if (e >= we._0 && e <= we._9)
    return e - we._0;
  if (e >= we.A && e <= we.F)
    return e - (we.A - 10);
  if (e >= we.a && e <= we.f)
    return e - (we.a - 10);
}
function Tn(e) {
  if (typeof e != "string")
    throw new TypeError("hex string expected, got " + typeof e);
  if (An)
    try {
      return Uint8Array.fromHex(e);
    } catch (o) {
      throw o instanceof SyntaxError ? new RangeError(o.message) : o;
    }
  const t = e.length, n = t / 2;
  if (t % 2)
    throw new RangeError("hex string expected, got unpadded hex of length " + t);
  const r = new Uint8Array(n);
  for (let o = 0, i = 0; o < n; o++, i += 2) {
    const s = en(e.charCodeAt(i)), a = en(e.charCodeAt(i + 1));
    if (s === void 0 || a === void 0) {
      const f = e[i] + e[i + 1];
      throw new RangeError('hex string expected, got non-hex character "' + f + '" at index ' + i);
    }
    r[o] = s * 16 + a;
  }
  return r;
}
function Er(...e) {
  let t = 0;
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    Oe(o), t += o.length;
  }
  const n = new Uint8Array(t);
  for (let r = 0, o = 0; r < e.length; r++) {
    const i = e[r];
    n.set(i, o), o += i.length;
  }
  return n;
}
function kr(e, t = {}) {
  const n = (o, i) => e(i).update(o).digest(), r = e(void 0);
  return n.outputLen = r.outputLen, n.blockLen = r.blockLen, n.canXOF = r.canXOF, n.create = (o) => e(o), Object.assign(n, t), Object.freeze(n);
}
function Bn(e = 32) {
  Tt(e, "bytesLength");
  const t = typeof globalThis == "object" ? globalThis.crypto : null;
  if (typeof t?.getRandomValues != "function")
    throw new Error("crypto.getRandomValues must be defined");
  if (e > 65536)
    throw new RangeError(`"bytesLength" expected <= 65536, got ${e}`);
  return t.getRandomValues(new Uint8Array(e));
}
const xr = (e) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, e])
});
function Sr(e, t, n) {
  return e & t ^ ~e & n;
}
function Rr(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class Ar {
  blockLen;
  outputLen;
  canXOF = !1;
  padOffset;
  isLE;
  // For partial updates less than block size
  buffer;
  view;
  finished = !1;
  length = 0;
  pos = 0;
  destroyed = !1;
  constructor(t, n, r, o) {
    this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = o, this.buffer = new Uint8Array(t), this.view = ut(this.buffer);
  }
  update(t) {
    Qt(this), Oe(t);
    const { view: n, buffer: r, blockLen: o } = this, i = t.length;
    for (let s = 0; s < i; ) {
      const a = Math.min(o - this.pos, i - s);
      if (a === o) {
        const f = ut(t);
        for (; o <= i - s; s += o)
          this.process(f, s);
        continue;
      }
      r.set(t.subarray(s, s + a), this.pos), this.pos += a, s += a, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Qt(this), vr(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: i } = this;
    let { pos: s } = this;
    n[s++] = 128, _t(this.buffer.subarray(s)), this.padOffset > o - s && (this.process(r, 0), s = 0);
    for (let p = s; p < o; p++)
      n[p] = 0;
    r.setBigUint64(o - 8, BigInt(this.length * 8), i), this.process(r, 0);
    const a = ut(t), f = this.outputLen;
    if (f % 4)
      throw new Error("_sha2: outputLen must be aligned to 32bit");
    const u = f / 4, l = this.get();
    if (u > l.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let p = 0; p < u; p++)
      a.setUint32(4 * p, l[p], i);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t ||= new this.constructor(), t.set(...this.get());
    const { blockLen: n, buffer: r, length: o, finished: i, destroyed: s, pos: a } = this;
    return t.destroyed = s, t.finished = i, t.length = o, t.pos = a, o % n && t.buffer.set(r), t;
  }
  clone() {
    return this._cloneInto();
  }
}
const be = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Tr = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), ve = /* @__PURE__ */ new Uint32Array(64);
class Br extends Ar {
  constructor(t) {
    super(64, t, 8, !1);
  }
  get() {
    const { A: t, B: n, C: r, D: o, E: i, F: s, G: a, H: f } = this;
    return [t, n, r, o, i, s, a, f];
  }
  // prettier-ignore
  set(t, n, r, o, i, s, a, f) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = o | 0, this.E = i | 0, this.F = s | 0, this.G = a | 0, this.H = f | 0;
  }
  process(t, n) {
    for (let p = 0; p < 16; p++, n += 4)
      ve[p] = t.getUint32(n, !1);
    for (let p = 16; p < 64; p++) {
      const y = ve[p - 15], d = ve[p - 2], b = de(y, 7) ^ de(y, 18) ^ y >>> 3, T = de(d, 17) ^ de(d, 19) ^ d >>> 10;
      ve[p] = T + ve[p - 7] + b + ve[p - 16] | 0;
    }
    let { A: r, B: o, C: i, D: s, E: a, F: f, G: u, H: l } = this;
    for (let p = 0; p < 64; p++) {
      const y = de(a, 6) ^ de(a, 11) ^ de(a, 25), d = l + y + Sr(a, f, u) + Tr[p] + ve[p] | 0, T = (de(r, 2) ^ de(r, 13) ^ de(r, 22)) + Rr(r, o, i) | 0;
      l = u, u = f, f = a, a = s + d | 0, s = i, i = o, o = r, r = d + T | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, i = i + this.C | 0, s = s + this.D | 0, a = a + this.E | 0, f = f + this.F | 0, u = u + this.G | 0, l = l + this.H | 0, this.set(r, o, i, s, a, f, u, l);
  }
  roundClean() {
    _t(ve);
  }
  destroy() {
    this.destroyed = !0, this.set(0, 0, 0, 0, 0, 0, 0, 0), _t(this.buffer);
  }
}
class Fr extends Br {
  // We cannot use array here since array allows indexing by variable
  // which means optimizer/compiler cannot use registers.
  A = be[0] | 0;
  B = be[1] | 0;
  C = be[2] | 0;
  D = be[3] | 0;
  E = be[4] | 0;
  F = be[5] | 0;
  G = be[6] | 0;
  H = be[7] | 0;
  constructor() {
    super(32);
  }
}
const tn = /* @__PURE__ */ kr(
  () => new Fr(),
  /* @__PURE__ */ xr(1)
);
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ae = (e, t, n) => Oe(e, t, n), Fn = Tt, Or = Bt, Ye = (...e) => Er(...e), Lr = (e) => Tn(e), Ge = /* @__PURE__ */ BigInt(0), Et = /* @__PURE__ */ BigInt(1);
function kt(e, t = "") {
  if (typeof e != "boolean") {
    const n = t && `"${t}" `;
    throw new TypeError(n + "expected boolean, got type=" + typeof e);
  }
  return e;
}
function Ft(e) {
  if (typeof e == "bigint") {
    if (!He(e))
      throw new RangeError("positive bigint expected, got " + e);
  } else
    Fn(e);
  return e;
}
function xt(e, t = "") {
  if (typeof e != "number") {
    const n = t && `"${t}" `;
    throw new TypeError(n + "expected number, got type=" + typeof e);
  }
  if (!Number.isSafeInteger(e)) {
    const n = t && `"${t}" `;
    throw new RangeError(n + "expected safe integer, got " + e);
  }
}
function qe(e) {
  const t = Ft(e).toString(16);
  return t.length & 1 ? "0" + t : t;
}
function On(e) {
  if (typeof e != "string")
    throw new TypeError("hex string expected, got " + typeof e);
  return e === "" ? Ge : BigInt("0x" + e);
}
function et(e) {
  return On(Bt(e));
}
function Ln(e) {
  return On(Bt(Cr(Oe(e)).reverse()));
}
function Ot(e, t) {
  if (Tt(t), t === 0)
    throw new RangeError("zero length");
  e = Ft(e);
  const n = e.toString(16);
  if (n.length > t * 2)
    throw new RangeError("number too large");
  return Tn(n.padStart(t * 2, "0"));
}
function Cn(e, t) {
  return Ot(e, t).reverse();
}
function Cr(e) {
  return Uint8Array.from(ae(e));
}
function Nr(e) {
  if (typeof e != "string")
    throw new TypeError("ascii string expected, got " + typeof e);
  return Uint8Array.from(e, (t, n) => {
    const r = t.charCodeAt(0);
    if (t.length !== 1 || r > 127)
      throw new RangeError(`string contains non-ASCII character "${e[n]}" with code ${r} at position ${n}`);
    return r;
  });
}
const He = (e) => typeof e == "bigint" && Ge <= e;
function Dr(e, t, n) {
  return He(e) && He(t) && He(n) && t <= e && e < n;
}
function Ir(e, t, n, r) {
  if (!Dr(t, n, r))
    throw new RangeError("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function Lt(e) {
  if (e < Ge)
    throw new Error("expected non-negative bigint, got " + e);
  let t;
  for (t = 0; e > Ge; e >>= Et, t += 1)
    ;
  return t;
}
const Nn = (e) => (Et << BigInt(e)) - Et;
function Dn(e, t = {}, n = {}) {
  if (Object.prototype.toString.call(e) !== "[object Object]")
    throw new TypeError("expected valid options object");
  function r(i, s, a) {
    if (!a && s !== "function" && !Object.hasOwn(e, i))
      throw new TypeError(`param "${i}" is invalid: expected own property`);
    const f = e[i];
    if (a && f === void 0)
      return;
    const u = typeof f;
    if (u !== s || f === null)
      throw new TypeError(`param "${i}" is invalid: expected ${s}, got ${u}`);
  }
  const o = (i, s) => Object.entries(i).forEach(([a, f]) => r(a, f, s));
  o(t, !1), o(n, !0);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const G = /* @__PURE__ */ BigInt(0), Z = /* @__PURE__ */ BigInt(1), Ae = /* @__PURE__ */ BigInt(2), In = /* @__PURE__ */ BigInt(3), Un = /* @__PURE__ */ BigInt(4), Mn = /* @__PURE__ */ BigInt(5), Ur = /* @__PURE__ */ BigInt(7), Pn = /* @__PURE__ */ BigInt(8), Mr = /* @__PURE__ */ BigInt(9), qn = /* @__PURE__ */ BigInt(16);
function fe(e, t) {
  if (t <= G)
    throw new Error("mod: expected positive modulus, got " + t);
  const n = e % t;
  return n >= G ? n : t + n;
}
function se(e, t, n) {
  if (t < G)
    throw new Error("pow2: expected non-negative exponent, got " + t);
  let r = e;
  for (; t-- > G; )
    r *= r, r %= n;
  return r;
}
function nn(e, t) {
  if (e === G)
    throw new Error("invert: expected non-zero number");
  if (t <= G)
    throw new Error("invert: expected positive modulus, got " + t);
  let n = fe(e, t), r = t, o = G, i = Z;
  for (; n !== G; ) {
    const a = r / n, f = r - n * a, u = o - i * a;
    r = n, n = f, o = i, i = u;
  }
  if (r !== Z)
    throw new Error("invert: does not exist");
  return fe(o, t);
}
function Ct(e, t, n) {
  const r = e;
  if (!r.eql(r.sqr(t), n))
    throw new Error("Cannot find square root");
}
function $n(e, t) {
  const n = e, r = (n.ORDER + Z) / Un, o = n.pow(t, r);
  return Ct(n, o, t), o;
}
function Pr(e, t) {
  const n = e, r = (n.ORDER - Mn) / Pn, o = n.mul(t, Ae), i = n.pow(o, r), s = n.mul(t, i), a = n.mul(n.mul(s, Ae), i), f = n.mul(s, n.sub(a, n.ONE));
  return Ct(n, f, t), f;
}
function qr(e) {
  const t = tt(e), n = Wn(e), r = n(t, t.neg(t.ONE)), o = n(t, r), i = n(t, t.neg(r)), s = (e + Ur) / qn;
  return ((a, f) => {
    const u = a;
    let l = u.pow(f, s), p = u.mul(l, r);
    const y = u.mul(l, o), d = u.mul(l, i), b = u.eql(u.sqr(p), f), T = u.eql(u.sqr(y), f);
    l = u.cmov(l, p, b), p = u.cmov(d, y, T);
    const R = u.eql(u.sqr(p), f), F = u.cmov(l, p, R);
    return Ct(u, F, f), F;
  });
}
function Wn(e) {
  if (e < In)
    throw new Error("sqrt is not defined for small field");
  let t = e - Z, n = 0;
  for (; t % Ae === G; )
    t /= Ae, n++;
  let r = Ae;
  const o = tt(e);
  for (; rn(o, r) === 1; )
    if (r++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (n === 1)
    return $n;
  let i = o.pow(r, t);
  const s = (t + Z) / Ae;
  return function(f, u) {
    const l = f;
    if (l.is0(u))
      return u;
    if (rn(l, u) !== 1)
      throw new Error("Cannot find square root");
    let p = n, y = l.mul(l.ONE, i), d = l.pow(u, t), b = l.pow(u, s);
    for (; !l.eql(d, l.ONE); ) {
      if (l.is0(d))
        return l.ZERO;
      let T = 1, R = l.sqr(d);
      for (; !l.eql(R, l.ONE); )
        if (T++, R = l.sqr(R), T === p)
          throw new Error("Cannot find square root");
      const F = Z << BigInt(p - T - 1), V = l.pow(y, F);
      p = T, y = l.sqr(V), d = l.mul(d, y), b = l.mul(b, V);
    }
    return b;
  };
}
function $r(e) {
  return e % Un === In ? $n : e % Pn === Mn ? Pr : e % qn === Mr ? qr(e) : Wn(e);
}
const Wr = [
  "create",
  "isValid",
  "is0",
  "neg",
  "inv",
  "sqrt",
  "sqr",
  "eql",
  "add",
  "sub",
  "mul",
  "pow",
  "div",
  "addN",
  "subN",
  "mulN",
  "sqrN"
];
function Vr(e) {
  const t = {
    ORDER: "bigint",
    BYTES: "number",
    BITS: "number"
  }, n = Wr.reduce((r, o) => (r[o] = "function", r), t);
  if (Dn(e, n), xt(e.BYTES, "BYTES"), xt(e.BITS, "BITS"), e.BYTES < 1 || e.BITS < 1)
    throw new Error("invalid field: expected BYTES/BITS > 0");
  if (e.ORDER <= Z)
    throw new Error("invalid field: expected ORDER > 1, got " + e.ORDER);
  return e;
}
function zr(e, t, n) {
  const r = e;
  if (n < G)
    throw new Error("invalid exponent, negatives unsupported");
  if (n === G)
    return r.ONE;
  if (n === Z)
    return t;
  let o = r.ONE, i = t;
  for (; n > G; )
    n & Z && (o = r.mul(o, i)), i = r.sqr(i), n >>= Z;
  return o;
}
function Vn(e, t, n = !1) {
  const r = e, o = new Array(t.length).fill(n ? r.ZERO : void 0), i = t.reduce((a, f, u) => r.is0(f) ? a : (o[u] = a, r.mul(a, f)), r.ONE), s = r.inv(i);
  return t.reduceRight((a, f, u) => r.is0(f) ? a : (o[u] = r.mul(a, o[u]), r.mul(a, f)), s), o;
}
function rn(e, t) {
  const n = e, r = (n.ORDER - Z) / Ae, o = n.pow(t, r), i = n.eql(o, n.ONE), s = n.eql(o, n.ZERO), a = n.eql(o, n.neg(n.ONE));
  if (!i && !s && !a)
    throw new Error("invalid Legendre symbol result");
  return i ? 1 : s ? 0 : -1;
}
function Hr(e, t) {
  if (t !== void 0 && Fn(t), e <= G)
    throw new Error("invalid n length: expected positive n, got " + e);
  if (t !== void 0 && t < 1)
    throw new Error("invalid n length: expected positive bit length, got " + t);
  const n = Lt(e);
  if (t !== void 0 && t < n)
    throw new Error(`invalid n length: expected bit length (${n}) >= n.length (${t})`);
  const r = t !== void 0 ? t : n, o = Math.ceil(r / 8);
  return { nBitLength: r, nByteLength: o };
}
const on = /* @__PURE__ */ new WeakMap();
class zn {
  ORDER;
  BITS;
  BYTES;
  isLE;
  ZERO = G;
  ONE = Z;
  _lengths;
  _mod;
  constructor(t, n = {}) {
    if (t <= Z)
      throw new Error("invalid field: expected ORDER > 1, got " + t);
    let r;
    this.isLE = !1, n != null && typeof n == "object" && (typeof n.BITS == "number" && (r = n.BITS), typeof n.sqrt == "function" && Object.defineProperty(this, "sqrt", { value: n.sqrt, enumerable: !0 }), typeof n.isLE == "boolean" && (this.isLE = n.isLE), n.allowedLengths && (this._lengths = Object.freeze(n.allowedLengths.slice())), typeof n.modFromBytes == "boolean" && (this._mod = n.modFromBytes));
    const { nBitLength: o, nByteLength: i } = Hr(t, r);
    if (i > 2048)
      throw new Error("invalid field: expected ORDER of <= 2048 bytes");
    this.ORDER = t, this.BITS = o, this.BYTES = i, Object.freeze(this);
  }
  create(t) {
    return fe(t, this.ORDER);
  }
  isValid(t) {
    if (typeof t != "bigint")
      throw new TypeError("invalid field element: expected bigint, got " + typeof t);
    return G <= t && t < this.ORDER;
  }
  is0(t) {
    return t === G;
  }
  // is valid and invertible
  isValidNot0(t) {
    return !this.is0(t) && this.isValid(t);
  }
  isOdd(t) {
    return (t & Z) === Z;
  }
  neg(t) {
    return fe(-t, this.ORDER);
  }
  eql(t, n) {
    return t === n;
  }
  sqr(t) {
    return fe(t * t, this.ORDER);
  }
  add(t, n) {
    return fe(t + n, this.ORDER);
  }
  sub(t, n) {
    return fe(t - n, this.ORDER);
  }
  mul(t, n) {
    return fe(t * n, this.ORDER);
  }
  pow(t, n) {
    return zr(this, t, n);
  }
  div(t, n) {
    return fe(t * nn(n, this.ORDER), this.ORDER);
  }
  // Same as above, but doesn't normalize
  sqrN(t) {
    return t * t;
  }
  addN(t, n) {
    return t + n;
  }
  subN(t, n) {
    return t - n;
  }
  mulN(t, n) {
    return t * n;
  }
  inv(t) {
    return nn(t, this.ORDER);
  }
  sqrt(t) {
    let n = on.get(this);
    return n || on.set(this, n = $r(this.ORDER)), n(this, t);
  }
  toBytes(t) {
    return this.isLE ? Cn(t, this.BYTES) : Ot(t, this.BYTES);
  }
  fromBytes(t, n = !1) {
    ae(t);
    const { _lengths: r, BYTES: o, isLE: i, ORDER: s, _mod: a } = this;
    if (r) {
      if (t.length < 1 || !r.includes(t.length) || t.length > o)
        throw new Error("Field.fromBytes: expected " + r + " bytes, got " + t.length);
      const u = new Uint8Array(o);
      u.set(t, i ? 0 : u.length - t.length), t = u;
    }
    if (t.length !== o)
      throw new Error("Field.fromBytes: expected " + o + " bytes, got " + t.length);
    let f = i ? Ln(t) : et(t);
    if (a && (f = fe(f, s)), !n && !this.isValid(f))
      throw new Error("invalid field element: outside of range 0..ORDER");
    return f;
  }
  // TODO: we don't need it here, move out to separate fn
  invertBatch(t) {
    return Vn(this, t);
  }
  // We can't move this out because Fp6, Fp12 implement it
  // and it's unclear what to return in there.
  cmov(t, n, r) {
    return kt(r, "condition"), r ? n : t;
  }
}
Object.freeze(zn.prototype);
function tt(e, t = {}) {
  return new zn(e, t);
}
function Hn(e) {
  if (typeof e != "bigint")
    throw new Error("field order must be bigint");
  if (e <= Z)
    throw new Error("field order must be greater than 1");
  const t = Lt(e - Z);
  return Math.ceil(t / 8);
}
function jr(e) {
  const t = Hn(e);
  return t + Math.ceil(t / 2);
}
function Zr(e, t, n = !1) {
  ae(e);
  const r = e.length, o = Hn(t), i = Math.max(jr(t), 16);
  if (r < i || r > 1024)
    throw new Error("expected " + i + "-1024 bytes of input, got " + r);
  const s = n ? Ln(e) : et(e), a = fe(s, t - Z) + Z;
  return n ? Cn(a, o) : Ot(a, o);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Fe = /* @__PURE__ */ BigInt(0), Te = /* @__PURE__ */ BigInt(1);
function Xe(e, t) {
  const n = t.negate();
  return e ? n : t;
}
function sn(e, t) {
  const n = Vn(e.Fp, t.map((r) => r.Z));
  return t.map((r, o) => e.fromAffine(r.toAffine(n[o])));
}
function jn(e, t) {
  if (!Number.isSafeInteger(e) || e <= 0 || e > t)
    throw new Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function dt(e, t) {
  jn(e, t);
  const n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), o = 2 ** e, i = Nn(e), s = BigInt(e);
  return { windows: n, windowSize: r, mask: i, maxNumber: o, shiftBy: s };
}
function an(e, t, n) {
  const { windowSize: r, mask: o, maxNumber: i, shiftBy: s } = n;
  let a = Number(e & o), f = e >> s;
  a > r && (a -= i, f += Te);
  const u = t * r, l = u + Math.abs(a) - 1, p = a === 0, y = a < 0, d = t % 2 !== 0;
  return { nextN: f, offset: l, isZero: p, isNeg: y, isNegF: d, offsetF: u };
}
const pt = /* @__PURE__ */ new WeakMap(), Zn = /* @__PURE__ */ new WeakMap();
function wt(e) {
  return Zn.get(e) || 1;
}
function cn(e) {
  if (e !== Fe)
    throw new Error("invalid wNAF");
}
class Kr {
  BASE;
  ZERO;
  Fn;
  bits;
  // Parametrized with a given Point class (not individual point)
  constructor(t, n) {
    this.BASE = t.BASE, this.ZERO = t.ZERO, this.Fn = t.Fn, this.bits = n;
  }
  // non-const time multiplication ladder
  _unsafeLadder(t, n, r = this.ZERO) {
    let o = t;
    for (; n > Fe; )
      n & Te && (r = r.add(o)), o = o.double(), n >>= Te;
    return r;
  }
  /**
   * Creates a wNAF precomputation window. Used for caching.
   * Default window size is set by `utils.precompute()` and is equal to 8.
   * Number of precomputed points depends on the curve size:
   * 2^(𝑊−1) * (Math.ceil(𝑛 / 𝑊) + 1), where:
   * - 𝑊 is the window size
   * - 𝑛 is the bitlength of the curve order.
   * For a 256-bit curve and window size 8, the number of precomputed points is 128 * 33 = 4224.
   * @param point - Point instance
   * @param W - window size
   * @returns precomputed point tables flattened to a single array
   */
  precomputeWindow(t, n) {
    const { windows: r, windowSize: o } = dt(n, this.bits), i = [];
    let s = t, a = s;
    for (let f = 0; f < r; f++) {
      a = s, i.push(a);
      for (let u = 1; u < o; u++)
        a = a.add(s), i.push(a);
      s = a.double();
    }
    return i;
  }
  /**
   * Implements ec multiplication using precomputed tables and w-ary non-adjacent form.
   * More compact implementation:
   * https://github.com/paulmillr/noble-secp256k1/blob/47cb1669b6e506ad66b35fe7d76132ae97465da2/index.ts#L502-L541
   * @returns real and fake (for const-time) points
   */
  wNAF(t, n, r) {
    if (!this.Fn.isValid(r))
      throw new Error("invalid scalar");
    let o = this.ZERO, i = this.BASE;
    const s = dt(t, this.bits);
    for (let a = 0; a < s.windows; a++) {
      const { nextN: f, offset: u, isZero: l, isNeg: p, isNegF: y, offsetF: d } = an(r, a, s);
      r = f, l ? i = i.add(Xe(y, n[d])) : o = o.add(Xe(p, n[u]));
    }
    return cn(r), { p: o, f: i };
  }
  /**
   * Implements unsafe EC multiplication using precomputed tables
   * and w-ary non-adjacent form.
   * @param acc - accumulator point to add result of multiplication
   * @returns point
   */
  wNAFUnsafe(t, n, r, o = this.ZERO) {
    const i = dt(t, this.bits);
    for (let s = 0; s < i.windows && r !== Fe; s++) {
      const { nextN: a, offset: f, isZero: u, isNeg: l } = an(r, s, i);
      if (r = a, !u) {
        const p = n[f];
        o = o.add(l ? p.negate() : p);
      }
    }
    return cn(r), o;
  }
  getPrecomputes(t, n, r) {
    let o = pt.get(n);
    return o || (o = this.precomputeWindow(n, t), t !== 1 && (typeof r == "function" && (o = r(o)), pt.set(n, o))), o;
  }
  cached(t, n, r) {
    const o = wt(t);
    return this.wNAF(o, this.getPrecomputes(o, t, r), n);
  }
  unsafe(t, n, r, o) {
    const i = wt(t);
    return i === 1 ? this._unsafeLadder(t, n, o) : this.wNAFUnsafe(i, this.getPrecomputes(i, t, r), n, o);
  }
  // We calculate precomputes for elliptic curve point multiplication
  // using windowed method. This specifies window size and
  // stores precomputed values. Usually only base point would be precomputed.
  createCache(t, n) {
    jn(n, this.bits), Zn.set(t, n), pt.delete(t);
  }
  hasCache(t) {
    return wt(t) !== 1;
  }
}
function Yr(e, t, n, r) {
  let o = t, i = e.ZERO, s = e.ZERO;
  for (; n > Fe || r > Fe; )
    n & Te && (i = i.add(o)), r & Te && (s = s.add(o)), o = o.double(), n >>= Te, r >>= Te;
  return { p1: i, p2: s };
}
function ln(e, t, n) {
  if (t) {
    if (t.ORDER !== e)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return Vr(t), t;
  } else
    return tt(e, { isLE: n });
}
function Gr(e, t, n = {}, r) {
  if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object")
    throw new Error(`expected valid ${e} CURVE object`);
  for (const f of ["p", "n", "h"]) {
    const u = t[f];
    if (!(typeof u == "bigint" && u > Fe))
      throw new Error(`CURVE.${f} must be positive bigint`);
  }
  const o = ln(t.p, n.Fp, r), i = ln(t.n, n.Fn, r), a = ["Gx", "Gy", "a", "b"];
  for (const f of a)
    if (!o.isValid(t[f]))
      throw new Error(`CURVE.${f} must be valid field element of CURVE.Fp`);
  return t = Object.freeze(Object.assign({}, t)), { CURVE: t, Fp: o, Fn: i };
}
function Xr(e, t) {
  return function(r) {
    const o = e(r);
    return { secretKey: o, publicKey: t(o) };
  };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const fn = (e, t) => (e + (e >= 0 ? t : -t) / eo) / t;
function Jr(e, t, n) {
  Ir("scalar", e, xe, n);
  const [[r, o], [i, s]] = t, a = fn(s * e, n), f = fn(-o * e, n);
  let u = e - a * r - f * i, l = -a * o - f * s;
  const p = u < xe, y = l < xe;
  p && (u = -u), y && (l = -l);
  const d = Nn(Math.ceil(Lt(n) / 2)) + Ne;
  if (u < xe || u >= d || l < xe || l >= d)
    throw new Error("splitScalar (endomorphism): failed for k");
  return { k1neg: p, k1: u, k2neg: y, k2: l };
}
class Qr extends Error {
  constructor(t = "") {
    super(t);
  }
}
const he = {
  // asn.1 DER encoding utils
  Err: Qr,
  // Basic building block is TLV (Tag-Length-Value)
  _tlv: {
    encode: (e, t) => {
      const { Err: n } = he;
      if (xt(e, "tag"), e < 0 || e > 255)
        throw new n("tlv.encode: wrong tag");
      if (typeof t != "string")
        throw new TypeError('"data" expected string, got type=' + typeof t);
      if (t.length & 1)
        throw new n("tlv.encode: unpadded data");
      const r = t.length / 2, o = qe(r);
      if (o.length / 2 & 128)
        throw new n("tlv.encode: long form length too big");
      const i = r > 127 ? qe(o.length / 2 | 128) : "";
      return qe(e) + i + o + t;
    },
    // v - value, l - left bytes (unparsed)
    decode(e, t) {
      const { Err: n } = he;
      t = ae(t, void 0, "DER data");
      let r = 0;
      if (e < 0 || e > 255)
        throw new n("tlv.encode: wrong tag");
      if (t.length < 2 || t[r++] !== e)
        throw new n("tlv.decode: wrong tlv");
      const o = t[r++], i = !!(o & 128);
      let s = 0;
      if (!i)
        s = o;
      else {
        const f = o & 127;
        if (!f)
          throw new n("tlv.decode(long): indefinite length not supported");
        if (f > 4)
          throw new n("tlv.decode(long): byte length is too big");
        const u = t.subarray(r, r + f);
        if (u.length !== f)
          throw new n("tlv.decode: length bytes not complete");
        if (u[0] === 0)
          throw new n("tlv.decode(long): zero leftmost byte");
        for (const l of u)
          s = s << 8 | l;
        if (r += f, s < 128)
          throw new n("tlv.decode(long): not minimal encoding");
      }
      const a = t.subarray(r, r + s);
      if (a.length !== s)
        throw new n("tlv.decode: wrong value length");
      return { v: a, l: t.subarray(r + s) };
    }
  },
  // https://crypto.stackexchange.com/a/57734 Leftmost bit of first byte is 'negative' flag,
  // since we always use positive integers here. It must always be empty:
  // - add zero byte if exists
  // - if next byte doesn't have a flag, leading zero is not allowed (minimal encoding)
  _int: {
    encode(e) {
      const { Err: t } = he;
      if (Ft(e), e < xe)
        throw new t("integer: negative integers are not allowed");
      let n = qe(e);
      if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1)
        throw new t("unexpected DER parsing assertion: unpadded hex");
      return n;
    },
    decode(e) {
      const { Err: t } = he;
      if (e.length < 1)
        throw new t("invalid signature integer: empty");
      if (e[0] & 128)
        throw new t("invalid signature integer: negative");
      if (e.length > 1 && e[0] === 0 && !(e[1] & 128))
        throw new t("invalid signature integer: unnecessary leading zero");
      return et(e);
    }
  },
  toSig(e) {
    const { Err: t, _int: n, _tlv: r } = he, o = ae(e, void 0, "signature"), { v: i, l: s } = r.decode(48, o);
    if (s.length)
      throw new t("invalid signature: left bytes after parsing");
    const { v: a, l: f } = r.decode(2, i), { v: u, l } = r.decode(2, f);
    if (l.length)
      throw new t("invalid signature: left bytes after parsing");
    return { r: n.decode(a), s: n.decode(u) };
  },
  hexFromSig(e) {
    const { _tlv: t, _int: n } = he, r = t.encode(2, n.encode(e.r)), o = t.encode(2, n.encode(e.s)), i = r + o;
    return t.encode(48, i);
  }
};
Object.freeze(he._tlv);
Object.freeze(he._int);
Object.freeze(he);
const xe = /* @__PURE__ */ BigInt(0), Ne = /* @__PURE__ */ BigInt(1), eo = /* @__PURE__ */ BigInt(2), $e = /* @__PURE__ */ BigInt(3), to = /* @__PURE__ */ BigInt(4);
function no(e, t = {}) {
  const n = Gr("weierstrass", e, t), r = n.Fp, o = n.Fn;
  let i = n.CURVE;
  const { h: s, n: a } = i;
  Dn(t, {}, {
    allowInfinityPoint: "boolean",
    clearCofactor: "function",
    isTorsionFree: "function",
    fromBytes: "function",
    toBytes: "function",
    endo: "object"
  });
  const { endo: f, allowInfinityPoint: u } = t;
  if (f && (!r.is0(i.a) || typeof f.beta != "bigint" || !Array.isArray(f.basises)))
    throw new Error('invalid endo: expected "beta": bigint and "basises": array');
  const l = oo(r, o);
  function p() {
    if (!r.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function y(H, m, k) {
    if (u && m.is0())
      return Uint8Array.of(0);
    const { x: _, y: O } = m.toAffine(), $ = r.toBytes(_);
    if (kt(k, "isCompressed"), k) {
      p();
      const I = !r.isOdd(O);
      return Ye(ro(I), $);
    } else
      return Ye(Uint8Array.of(4), $, r.toBytes(O));
  }
  function d(H) {
    ae(H, void 0, "Point");
    const { publicKey: m, publicKeyUncompressed: k } = l, _ = H.length, O = H[0], $ = H.subarray(1);
    if (u && _ === 1 && O === 0)
      return { x: r.ZERO, y: r.ZERO };
    if (_ === m && (O === 2 || O === 3)) {
      const I = r.fromBytes($);
      if (!r.isValid(I))
        throw new Error("bad point: is not on curve, wrong x");
      const C = R(I);
      let A;
      try {
        A = r.sqrt(C);
      } catch (J) {
        const j = J instanceof Error ? ": " + J.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + j);
      }
      p();
      const U = r.isOdd(A);
      return (O & 1) === 1 !== U && (A = r.neg(A)), { x: I, y: A };
    } else if (_ === k && O === 4) {
      const I = r.BYTES, C = r.fromBytes($.subarray(0, I)), A = r.fromBytes($.subarray(I, I * 2));
      if (!F(C, A))
        throw new Error("bad point: is not on curve");
      return { x: C, y: A };
    } else
      throw new Error(`bad point: got length ${_}, expected compressed=${m} or uncompressed=${k}`);
  }
  const b = t.toBytes === void 0 ? y : t.toBytes, T = t.fromBytes === void 0 ? d : t.fromBytes;
  function R(H) {
    const m = r.sqr(H), k = r.mul(m, H);
    return r.add(r.add(k, r.mul(H, i.a)), i.b);
  }
  function F(H, m) {
    const k = r.sqr(m), _ = R(H);
    return r.eql(k, _);
  }
  if (!F(i.Gx, i.Gy))
    throw new Error("bad curve params: generator point");
  const V = r.mul(r.pow(i.a, $e), to), D = r.mul(r.sqr(i.b), BigInt(27));
  if (r.is0(r.add(V, D)))
    throw new Error("bad curve params: a or b");
  function q(H, m, k = !1) {
    if (!r.isValid(m) || k && r.is0(m))
      throw new Error(`bad point coordinate ${H}`);
    return m;
  }
  function E(H) {
    if (!(H instanceof x))
      throw new Error("Weierstrass Point expected");
  }
  function v(H) {
    if (!f || !f.basises)
      throw new Error("no endo");
    return Jr(H, f.basises, o.ORDER);
  }
  function L(H, m, k, _, O) {
    return k = new x(r.mul(k.X, H), k.Y, k.Z), m = Xe(_, m), k = Xe(O, k), m.add(k);
  }
  class x {
    // base / generator point
    static BASE = new x(i.Gx, i.Gy, r.ONE);
    // zero / infinity / identity point
    static ZERO = new x(r.ZERO, r.ONE, r.ZERO);
    // 0, 1, 0
    // math field
    static Fp = r;
    // scalar field
    static Fn = o;
    X;
    Y;
    Z;
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(m, k, _) {
      this.X = q("x", m), this.Y = q("y", k, !0), this.Z = q("z", _), Object.freeze(this);
    }
    static CURVE() {
      return i;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(m) {
      const { x: k, y: _ } = m || {};
      if (!m || !r.isValid(k) || !r.isValid(_))
        throw new Error("invalid affine point");
      if (m instanceof x)
        throw new Error("projective point not allowed");
      return r.is0(k) && r.is0(_) ? x.ZERO : new x(k, _, r.ONE);
    }
    static fromBytes(m) {
      const k = x.fromAffine(T(ae(m, void 0, "point")));
      return k.assertValidity(), k;
    }
    static fromHex(m) {
      return x.fromBytes(Lr(m));
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    /**
     *
     * @param windowSize
     * @param isLazy - true will defer table computation until the first multiplication
     * @returns
     */
    precompute(m = 8, k = !0) {
      return le.createCache(this, m), k || this.multiply($e), this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      const m = this;
      if (m.is0()) {
        if (t.allowInfinityPoint && r.is0(m.X) && r.eql(m.Y, r.ONE) && r.is0(m.Z))
          return;
        throw new Error("bad point: ZERO");
      }
      const { x: k, y: _ } = m.toAffine();
      if (!r.isValid(k) || !r.isValid(_))
        throw new Error("bad point: x or y not field elements");
      if (!F(k, _))
        throw new Error("bad point: equation left != right");
      if (!m.isTorsionFree())
        throw new Error("bad point: not in prime-order subgroup");
    }
    hasEvenY() {
      const { y: m } = this.toAffine();
      if (!r.isOdd)
        throw new Error("Field doesn't support isOdd");
      return !r.isOdd(m);
    }
    /** Compare one point to another. */
    equals(m) {
      E(m);
      const { X: k, Y: _, Z: O } = this, { X: $, Y: I, Z: C } = m, A = r.eql(r.mul(k, C), r.mul($, O)), U = r.eql(r.mul(_, C), r.mul(I, O));
      return A && U;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new x(this.X, r.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { a: m, b: k } = i, _ = r.mul(k, $e), { X: O, Y: $, Z: I } = this;
      let C = r.ZERO, A = r.ZERO, U = r.ZERO, N = r.mul(O, O), J = r.mul($, $), j = r.mul(I, I), W = r.mul(O, $);
      return W = r.add(W, W), U = r.mul(O, I), U = r.add(U, U), C = r.mul(m, U), A = r.mul(_, j), A = r.add(C, A), C = r.sub(J, A), A = r.add(J, A), A = r.mul(C, A), C = r.mul(W, C), U = r.mul(_, U), j = r.mul(m, j), W = r.sub(N, j), W = r.mul(m, W), W = r.add(W, U), U = r.add(N, N), N = r.add(U, N), N = r.add(N, j), N = r.mul(N, W), A = r.add(A, N), j = r.mul($, I), j = r.add(j, j), N = r.mul(j, W), C = r.sub(C, N), U = r.mul(j, J), U = r.add(U, U), U = r.add(U, U), new x(C, A, U);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(m) {
      E(m);
      const { X: k, Y: _, Z: O } = this, { X: $, Y: I, Z: C } = m;
      let A = r.ZERO, U = r.ZERO, N = r.ZERO;
      const J = i.a, j = r.mul(i.b, $e);
      let W = r.mul(k, $), te = r.mul(_, I), ne = r.mul(O, C), re = r.add(k, _), K = r.add($, I);
      re = r.mul(re, K), K = r.add(W, te), re = r.sub(re, K), K = r.add(k, O);
      let oe = r.add($, C);
      return K = r.mul(K, oe), oe = r.add(W, ne), K = r.sub(K, oe), oe = r.add(_, O), A = r.add(I, C), oe = r.mul(oe, A), A = r.add(te, ne), oe = r.sub(oe, A), N = r.mul(J, K), A = r.mul(j, ne), N = r.add(A, N), A = r.sub(te, N), N = r.add(te, N), U = r.mul(A, N), te = r.add(W, W), te = r.add(te, W), ne = r.mul(J, ne), K = r.mul(j, K), te = r.add(te, ne), ne = r.sub(W, ne), ne = r.mul(J, ne), K = r.add(K, ne), W = r.mul(te, K), U = r.add(U, W), W = r.mul(oe, K), A = r.mul(re, A), A = r.sub(A, W), W = r.mul(re, te), N = r.mul(oe, N), N = r.add(N, W), new x(A, U, N);
    }
    subtract(m) {
      return E(m), this.add(m.negate());
    }
    is0() {
      return this.equals(x.ZERO);
    }
    /**
     * Constant time multiplication.
     * Uses wNAF method. Windowed method may be 10% faster,
     * but takes 2x longer to generate and consumes 2x memory.
     * Uses precomputes when available.
     * Uses endomorphism for Koblitz curves.
     * @param scalar - by which the point would be multiplied
     * @returns New point
     */
    multiply(m) {
      const { endo: k } = t;
      if (!o.isValidNot0(m))
        throw new RangeError("invalid scalar: out of range");
      let _, O;
      const $ = (I) => le.cached(this, I, (C) => sn(x, C));
      if (k) {
        const { k1neg: I, k1: C, k2neg: A, k2: U } = v(m), { p: N, f: J } = $(C), { p: j, f: W } = $(U);
        O = J.add(W), _ = L(k.beta, N, j, I, A);
      } else {
        const { p: I, f: C } = $(m);
        _ = I, O = C;
      }
      return sn(x, [_, O])[0];
    }
    /**
     * Non-constant-time multiplication. Uses double-and-add algorithm.
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(m) {
      const { endo: k } = t, _ = this, O = m;
      if (!o.isValid(O))
        throw new RangeError("invalid scalar: out of range");
      if (O === xe || _.is0())
        return x.ZERO;
      if (O === Ne)
        return _;
      if (le.hasCache(this))
        return this.multiply(O);
      if (k) {
        const { k1neg: $, k1: I, k2neg: C, k2: A } = v(O), { p1: U, p2: N } = Yr(x, _, I, A);
        return L(k.beta, U, N, $, C);
      } else
        return le.unsafe(_, O);
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * (X, Y, Z) ∋ (x=X/Z, y=Y/Z).
     * @param invertedZ - Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(m) {
      const k = this;
      let _ = m;
      const { X: O, Y: $, Z: I } = k;
      if (r.eql(I, r.ONE))
        return { x: O, y: $ };
      const C = k.is0();
      _ == null && (_ = C ? r.ONE : r.inv(I));
      const A = r.mul(O, _), U = r.mul($, _), N = r.mul(I, _);
      if (C)
        return { x: r.ZERO, y: r.ZERO };
      if (!r.eql(N, r.ONE))
        throw new Error("invZ was invalid");
      return { x: A, y: U };
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      const { isTorsionFree: m } = t;
      return s === Ne ? !0 : m ? m(x, this) : le.unsafe(this, a).is0();
    }
    clearCofactor() {
      const { clearCofactor: m } = t;
      return s === Ne ? this : m ? m(x, this) : this.multiplyUnsafe(s);
    }
    isSmallOrder() {
      return s === Ne ? this.is0() : this.clearCofactor().is0();
    }
    toBytes(m = !0) {
      return kt(m, "isCompressed"), this.assertValidity(), b(x, this, m);
    }
    toHex(m = !0) {
      return Or(this.toBytes(m));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const ce = o.BITS, le = new Kr(x, t.endo ? Math.ceil(ce / 2) : ce);
  return ce >= 8 && x.BASE.precompute(8), Object.freeze(x.prototype), Object.freeze(x), x;
}
function ro(e) {
  return Uint8Array.of(e ? 2 : 3);
}
function oo(e, t) {
  return {
    secretKey: t.BYTES,
    publicKey: 1 + e.BYTES,
    publicKeyUncompressed: 1 + 2 * e.BYTES,
    publicKeyHasPrefix: !0,
    // Raw compact `(r || s)` signature width; DER and recovered signatures use
    // different lengths outside this helper.
    signature: 2 * t.BYTES
  };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const nt = {
  p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: BigInt(1),
  a: BigInt(0),
  b: BigInt(7),
  Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
  Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, io = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
    [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
  ]
}, so = /* @__PURE__ */ BigInt(0), St = /* @__PURE__ */ BigInt(2);
function ao(e) {
  const t = nt.p, n = BigInt(3), r = BigInt(6), o = BigInt(11), i = BigInt(22), s = BigInt(23), a = BigInt(44), f = BigInt(88), u = e * e * e % t, l = u * u * e % t, p = se(l, n, t) * l % t, y = se(p, n, t) * l % t, d = se(y, St, t) * u % t, b = se(d, o, t) * d % t, T = se(b, i, t) * b % t, R = se(T, a, t) * T % t, F = se(R, f, t) * R % t, V = se(F, a, t) * T % t, D = se(V, n, t) * l % t, q = se(D, s, t) * b % t, E = se(q, r, t) * u % t, v = se(E, St, t);
  if (!Je.eql(Je.sqr(v), e))
    throw new Error("Cannot find square root");
  return v;
}
const Je = tt(nt.p, { sqrt: ao }), Le = /* @__PURE__ */ no(nt, {
  Fp: Je,
  endo: io
}), un = {};
function Qe(e, ...t) {
  let n = un[e];
  if (n === void 0) {
    const r = tn(Nr(e));
    n = Ye(r, r), un[e] = n;
  }
  return tn(Ye(n, ...t));
}
const rt = (e) => e.toBytes(!0).slice(1), ot = (e) => e % St === so;
function Kn(e) {
  const { Fn: t, BASE: n } = Le, r = t.fromBytes(e), o = n.multiply(r);
  return { scalar: ot(o.y) ? r : t.neg(r), bytes: rt(o) };
}
function Yn(e) {
  const t = Je;
  if (!t.isValidNot0(e))
    throw new Error("invalid x: Fail if x ≥ p");
  const n = t.create(e * e), r = t.create(n * e + BigInt(7));
  let o = t.sqrt(r);
  ot(o) || (o = t.neg(o));
  const i = Le.fromAffine({ x: e, y: o });
  return i.assertValidity(), i;
}
const Be = et;
function Gn(...e) {
  return Le.Fn.create(Be(Qe("BIP0340/challenge", ...e)));
}
function dn(e) {
  return Kn(e).bytes;
}
function co(e, t, n = Bn(32)) {
  const { Fn: r, BASE: o } = Le, i = ae(e, void 0, "message"), { bytes: s, scalar: a } = Kn(t), f = ae(n, 32, "auxRand"), u = r.toBytes(a ^ Be(Qe("BIP0340/aux", f))), l = Qe("BIP0340/nonce", u, s, i), p = r.create(Be(l));
  if (p === 0n)
    throw new Error("sign failed: k is zero");
  const y = o.multiply(p), d = ot(y.y) ? p : r.neg(p), b = rt(y), T = Gn(b, s, i), R = new Uint8Array(64);
  if (R.set(b, 0), R.set(r.toBytes(r.create(d + T * a)), 32), !Xn(R, i, s))
    throw new Error("sign: Invalid signature produced");
  return R;
}
function Xn(e, t, n) {
  const { Fp: r, Fn: o, BASE: i } = Le, s = ae(e, 64, "signature"), a = ae(t, void 0, "message"), f = ae(n, 32, "publicKey");
  try {
    const u = Yn(Be(f)), l = Be(s.subarray(0, 32));
    if (!r.isValidNot0(l))
      return !1;
    const p = Be(s.subarray(32, 64));
    if (!o.isValidNot0(p))
      return !1;
    const y = Gn(o.toBytes(l), rt(u), a), d = i.multiplyUnsafe(p).add(u.multiplyUnsafe(o.neg(y))), { x: b, y: T } = d.toAffine();
    return !(d.is0() || !ot(T) || b !== l);
  } catch {
    return !1;
  }
}
const We = /* @__PURE__ */ (() => {
  const n = (r) => (r = r === void 0 ? Bn(48) : r, Zr(r, nt.n));
  return Object.freeze({
    keygen: Xr(n, dn),
    getPublicKey: dn,
    sign: co,
    verify: Xn,
    Point: Le,
    utils: Object.freeze({
      randomSecretKey: n,
      taggedHash: Qe,
      lift_x: Yn,
      pointToBytes: rt
    }),
    lengths: Object.freeze({
      secretKey: 32,
      publicKey: 32,
      publicKeyHasPrefix: !1,
      signature: 64,
      seed: 48
    })
  });
})(), ht = 1077, mt = 21077, pn = 120, lo = 65536;
function Ce(e) {
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function wn(e, t) {
  if (typeof e != "string" || e.length !== t * 2 || !/^[a-f0-9]+$/.test(e))
    throw new Error("Invalid Nostr event key or signature.");
  return Uint8Array.from(e.match(/../g), (n) => parseInt(n, 16));
}
function hn({ pubkey: e, created_at: t, kind: n, tags: r, content: o }) {
  return At(JSON.stringify([0, e, t, n, r, o]));
}
async function fo({ mesh: e, relay: t, deviceId: n, signal: r, onMessage: o, onClose: i, discoveryOnly: s = !1 }) {
  const a = Ce(await At("myownmesh-cloud-mesh-v1:" + e));
  r.throwIfAborted();
  const f = We.utils.randomSecretKey(), u = Ce(We.getPublicKey(f)), l = new WebSocket(t), p = /* @__PURE__ */ new Set();
  let y = Promise.resolve(), d = Promise.resolve(), b = !1;
  function T(R, F, V = {}) {
    return d = d.then(async () => {
      if (r.aborted || l.readyState !== WebSocket.OPEN) return;
      const D = R === "announce", q = [["r", a]];
      F && q.push(["p", F]);
      const E = {
        pubkey: u,
        created_at: Math.floor(Date.now() / 1e3),
        kind: D ? ht : mt,
        tags: q,
        content: JSON.stringify({ from: n, to: F, peer_id: n, kind: R, ...V })
      }, v = await hn(E);
      !r.aborted && l.readyState === WebSocket.OPEN && (Ze(e, D, "sent"), l.send(JSON.stringify(["EVENT", {
        ...E,
        id: Ce(v),
        sig: Ce(We.sign(v, f))
      }])));
    }).catch(() => i("Couldn't send to the venue.")), d;
  }
  return l.addEventListener("message", (R) => {
    typeof R.data != "string" || R.data.length > lo || (y = y.then(async () => {
      if (r.aborted) return;
      const [F, V, D] = JSON.parse(R.data), q = V === "presence" && D?.kind === ht, E = V === "negotiation" && D?.kind === mt;
      if (F !== "EVENT" || !q && !E || D.pubkey === u || p.has(D.id) || !Array.isArray(D.tags) || !D.tags.some((x) => x[0] === "r" && x[1] === a) || !Number.isInteger(D.created_at) || Math.abs(Date.now() / 1e3 - D.created_at) > pn) return;
      const v = JSON.parse(D.content);
      if (v.peer_id !== v.from || v.from === n || (q ? v.kind !== "announce" || v.to != null : !["offer", "answer", "candidate"].includes(v.kind) || v.to !== n)) return;
      const L = await hn(D);
      D.id !== Ce(L) || !We.verify(wn(D.sig, 64), L, wn(D.pubkey, 32)) || (p.add(D.id), p.size > 256 && p.delete(p.values().next().value), r.aborted || (Ze(e, q, "received"), o(v)));
    }).catch(() => {
    }));
  }), r.addEventListener("abort", () => l.close(), { once: !0 }), await new Promise((R, F) => {
    const V = setTimeout(() => {
      F(new Error("The venue did not respond within 10 seconds.")), l.close();
    }, 1e4);
    l.addEventListener("open", () => {
      if (clearTimeout(V), r.aborted) {
        F(r.reason);
        return;
      }
      const D = Math.floor(Date.now() / 1e3) - pn;
      l.send(JSON.stringify(["REQ", "presence", {
        kinds: [ht],
        "#r": [a],
        since: D,
        limit: s ? 512 : 32
      }])), s || l.send(JSON.stringify(["REQ", "negotiation", {
        kinds: [mt],
        "#r": [a],
        "#p": [n],
        since: D
      }])), b = !0, R();
    }, { once: !0 }), l.addEventListener("close", () => {
      f.fill(0), clearTimeout(V), b ? r.aborted || i("The venue disconnected.") : F(new Error("Couldn't open the venue. Check its address and TLS certificate."));
    }, { once: !0 });
  }), {
    announce: () => T("announce", null, { caps: ["ptag"] }),
    direct: (R, F, V) => T(F, R, V)
  };
}
const mn = En, uo = [
  { urls: kn },
  { urls: xn, username: Sn, credential: Rn }
], po = 12, wo = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function Ql(e, t) {
  const n = e.trim().toLowerCase();
  if (n === Ve) throw new Error("Use Find local devices to join the Local mesh.");
  if (!/^[a-z0-9_-]{3,64}$/.test(n))
    throw new Error("Use 3 to 64 letters, numbers, hyphens, or underscores for the mesh name.");
  let r;
  try {
    r = new URL(t.trim() || mn);
  } catch {
    throw new Error("Enter a valid venue WebSocket URL.");
  }
  const o = ["localhost", "127.0.0.1", "[::1]"].includes(r.hostname);
  if (r.protocol !== "wss:" && !(o && r.protocol === "ws:") || r.username || r.password || r.search || r.hash)
    throw new Error("Use a wss:// venue URL. Local test venues can use ws://.");
  const i = r.href === mn + "/" ? uo : [];
  return { mesh: n, relay: r.href, iceServers: i };
}
function ef(e, t, { onStatus: n, onDevices: r, onChannel: o, onMeshFrame: i }, { targetPeer: s, mode: a, allowPeer: f, denial: u, local: l, directPeers: p } = {}) {
  const y = new AbortController(), d = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), T = { ...t };
  let R, F, V;
  function D(E = "Disconnected") {
    if (!y.signal.aborted) {
      y.abort(), clearInterval(F), clearTimeout(V);
      for (const v of d.values()) v.close(!0);
      n("idle", E), r([]);
    }
  }
  function q(E) {
    const v = E.from;
    if (a === "announce" || a === "answer" && E.kind === "announce" || s && v !== s || f && !f(v)) return;
    let L = d.get(v);
    if (L?.supersededBy(E) && (L.close(), L = void 0), !L) {
      if (d.size >= po || !["announce", "offer", "candidate"].includes(E.kind)) return;
      try {
        Re(v, 32);
      } catch {
        return;
      }
      L = yr({
        mesh: e.mesh,
        identity: T,
        boot: wo,
        peerId: v,
        iceServers: e.iceServers,
        initiate: !!(s || p?.includes(v)),
        governance: !!i,
        denial: u,
        direct: (x, ce) => R.direct(v, x, ce),
        onDevice: (x) => {
          if (y.signal.aborted) return;
          const ce = b.get(v);
          b.set(v, { ...x, roundTripMs: x.roundTripMs ?? ce?.roundTripMs }), r(Array.from(b.values()));
        },
        onChannel: o,
        onMeshFrame: i,
        onClose: () => {
          d.delete(v), b.delete(v) && (r(Array.from(b.values())), i && !y.signal.aborted && (!f || f(v)) && !V && (V = setTimeout(() => {
            V = void 0, R?.announce();
          }, 2e3)));
        }
      }), d.set(v, L);
    }
    L.handle(E);
  }
  return n("connecting", "Opening the venue…"), _n().then(() => {
    if (!y.signal.aborted)
      return l ? gr({
        identity: t,
        nearby: l === "nearby",
        signal: y.signal,
        onMessage: q,
        onClose: D
      }) : fo({
        ...e,
        deviceId: t.id,
        signal: y.signal,
        onMessage: q,
        onClose: D,
        discoveryOnly: a === "announce"
      });
  }).then((E) => {
    if (!(!E || y.signal.aborted))
      if (R = E, n("joined", "Joined " + e.mesh), p) {
        const v = () => {
          for (const L of p) d.has(L) || q({ kind: "announce", from: L });
        };
        v(), p.length && (F = setInterval(v, 3e4));
      } else s || (R.announce(), F = setInterval(() => void R.announce(), 3e4));
  }).catch((E) => D(E.message)), {
    close: D,
    rename(E) {
      if (!(y.signal.aborted || E === T.name)) {
        T.name = E;
        for (const v of d.values()) v.publishPresence();
      }
    },
    setProfile(E) {
      if (!(y.signal.aborted || Object.keys(E).every((v) => T[v] === E[v]))) {
        Object.assign(T, E);
        for (const v of d.values()) v.publishPresence();
      }
    },
    prunePeers(E) {
      for (const [v, L] of d)
        E(v) || L.close(!0);
    },
    sendMeshFrame(E, v) {
      return d.get(E)?.sendMeshFrame(v) ?? !1;
    },
    publishPresence(E, v) {
      d.get(E)?.publishPresence(v);
    },
    hasPeer(E) {
      return !y.signal.aborted && b.has(E);
    },
    isBrowser(E) {
      return b.get(E)?.runtime === "browser";
    },
    callSender(E, v) {
      return d.get(E)?.callSender(v);
    },
    receiver(E, v, L) {
      return d.get(E.split("-")[0])?.receiver(v, L);
    },
    canSendMedia(E) {
      return d.get(E)?.canSendMedia() ?? !1;
    },
    sendChannel(E, v, L) {
      return d.get(E.split("-")[0])?.sendChannel(v, L) ?? !1;
    },
    reconnectPeer(E) {
      const v = d.get(E);
      return !v || !R || y.signal.aborted ? !1 : (v.close(!0), p ? p.includes(E) && q({ kind: "announce", from: E }) : R.announce(), !0);
    },
    probe(E) {
      return d.get(E)?.ping() ?? Promise.reject(new Error("The device is offline."));
    }
  };
}
const Ie = "mesh-history", ho = 128;
function _e({ mesh: e, relay: t }) {
  return JSON.stringify([t, e]);
}
async function Rt() {
  const e = await pe("readonly", (n) => n.get(Ie));
  if (e) return { ...e, enabled: Nt(e) };
  const t = await pe("readonly", (n) => n.get("last-mesh"));
  return { active: null, enabled: [], last: t, meshes: t ? [t] : [] };
}
function Nt(e) {
  return e.enabled ?? (e.active ? [e.active] : []);
}
async function tf({ mesh: e, relay: t, iceServers: n, relays: r }, o) {
  const i = { mesh: e, relay: t, iceServers: n, relays: r }, s = await Rt();
  let a;
  return await pe("readwrite", (f) => {
    const u = f.get(Ie);
    return u.onsuccess = () => {
      const l = u.result ?? s, p = _e(i), y = Nt(l).filter((d) => _e(d) !== p);
      o && y.unshift(i), a = {
        enabled: y,
        active: y[0] ?? null,
        last: i,
        meshes: [i, ...l.meshes.filter((d) => _e(d) !== p)]
      }, f.put(a, Ie);
    }, u;
  }), a;
}
async function nf(e) {
  const t = await Rt(), n = _e(e);
  return await pe("readwrite", (r) => {
    const o = r.get(Ie);
    return o.onsuccess = () => {
      const i = o.result ?? t, s = i.meshes.filter((l) => _e(l) !== n), a = Nt(i).filter((l) => _e(l) !== n), f = a[0] ?? null, u = i.last && _e(i.last) !== n ? i.last : s[0];
      r.put({ enabled: a, active: f, last: u, meshes: s }, Ie), r.delete(it(e));
    }, o;
  }), Rt();
}
function it(e) {
  return ["mesh-roster", _e(e)];
}
async function rf(e) {
  return await pe("readonly", (t) => t.get(it(e))) ?? [];
}
function mo(e, t) {
  const n = [];
  for (const r of t)
    JSON.stringify(e.get(r.id)) !== JSON.stringify(r) && (e.delete(r.id), e.set(r.id, r), n.push(r));
  for (const r of e.keys()) {
    if (e.size <= ho) break;
    e.delete(r);
  }
  return n;
}
function of(e, t) {
  const n = it(e);
  return pe("readwrite", (r) => {
    const o = r.get(n);
    return o.onsuccess = () => {
      const i = new Map((o.result ?? []).map((s) => [s.id, s]));
      mo(i, t), r.put(Array.from(i.values()), n);
    }, o;
  });
}
function sf(e, t) {
  const n = it(e);
  return pe("readwrite", (r) => {
    const o = r.get(n);
    return o.onsuccess = () => r.put((o.result ?? []).filter((i) => i.id !== t), n), o;
  });
}
export {
  pl as $,
  Oc as A,
  Fo as B,
  Bo as C,
  La as D,
  Ba as E,
  Fa as F,
  Oa as G,
  Ta as H,
  Aa as I,
  Xa as J,
  tc as K,
  Ve as L,
  En as M,
  jc as N,
  Vo as O,
  rc as P,
  ac as Q,
  ca as R,
  ea as S,
  ta as T,
  ra as U,
  ia as V,
  sa as W,
  aa as X,
  na as Y,
  wl as Z,
  Wc as _,
  Re as a,
  So as a$,
  Zl as a0,
  Kl as a1,
  dl as a2,
  oa as a3,
  Ya as a4,
  Ga as a5,
  Ja as a6,
  Cc as a7,
  Ea as a8,
  Es as a9,
  As as aA,
  Fs as aB,
  Ts as aC,
  Zi as aD,
  Lc as aE,
  ba as aF,
  Ns as aG,
  $s as aH,
  Vs as aI,
  is as aJ,
  rs as aK,
  os as aL,
  Ki as aM,
  Yi as aN,
  Qi as aO,
  Ji as aP,
  Zs as aQ,
  ts as aR,
  ns as aS,
  Ao as aT,
  ga as aU,
  Nc as aV,
  Dc as aW,
  Pc as aX,
  Ic as aY,
  Uc as aZ,
  Mc as a_,
  ks as aa,
  xs as ab,
  jl as ac,
  Vl as ad,
  yn as ae,
  Ui as af,
  Xi as ag,
  vo as ah,
  _o as ai,
  Oo as aj,
  Lo as ak,
  Eo as al,
  ko as am,
  qo as an,
  To as ao,
  es as ap,
  ha as aq,
  qi as ar,
  ji as as,
  dc as at,
  Co as au,
  Ss as av,
  Rs as aw,
  Ii as ax,
  $i as ay,
  Vi as az,
  Ql as b,
  Zc as b$,
  xo as b0,
  Ro as b1,
  Ma as b2,
  Wo as b3,
  $o as b4,
  gs as b5,
  bs as b6,
  vs as b7,
  _s as b8,
  Ra as b9,
  $l as bA,
  ws as bB,
  Wl as bC,
  Ul as bD,
  zl as bE,
  Hl as bF,
  ec as bG,
  Qa as bH,
  hc as bI,
  Ha as bJ,
  $a as bK,
  ja as bL,
  qa as bM,
  Pa as bN,
  Za as bO,
  Ka as bP,
  Wa as bQ,
  Va as bR,
  za as bS,
  _a as bT,
  ka as bU,
  ds as bV,
  xa as bW,
  Sa as bX,
  Vc as bY,
  zc as bZ,
  Uo as b_,
  qc as ba,
  $c as bb,
  ss as bc,
  ms as bd,
  ys as be,
  hs as bf,
  nc as bg,
  oc as bh,
  sc as bi,
  da as bj,
  pa as bk,
  wa as bl,
  la as bm,
  ua as bn,
  Qs as bo,
  Xs as bp,
  Ys as bq,
  fa as br,
  hl as bs,
  yl as bt,
  ml as bu,
  Il as bv,
  Gl as bw,
  Ml as bx,
  Pl as by,
  ql as bz,
  Bt as c,
  Oi as c$,
  Kc as c0,
  Yc as c1,
  Gc as c2,
  Jc as c3,
  Qc as c4,
  el as c5,
  tl as c6,
  nl as c7,
  rl as c8,
  ol as c9,
  kc as cA,
  gc as cB,
  bc as cC,
  Gs as cD,
  No as cE,
  Mo as cF,
  Io as cG,
  Do as cH,
  lc as cI,
  Os as cJ,
  fc as cK,
  cc as cL,
  ma as cM,
  va as cN,
  Di as cO,
  Da as cP,
  Ia as cQ,
  Ni as cR,
  Ca as cS,
  Na as cT,
  Ai as cU,
  ki as cV,
  xi as cW,
  wi as cX,
  Ri as cY,
  Si as cZ,
  Fi as c_,
  il as ca,
  sl as cb,
  al as cc,
  fl as cd,
  ul as ce,
  Xc as cf,
  fs as cg,
  us as ch,
  ps as ci,
  ls as cj,
  as as ck,
  cs as cl,
  Hc as cm,
  z as cn,
  Fc as co,
  xl as cp,
  Rl as cq,
  Sl as cr,
  _l as cs,
  kl as ct,
  El as cu,
  Cl as cv,
  Nl as cw,
  bl as cx,
  gl as cy,
  vl as cz,
  gn as d,
  Bl as d$,
  ll as d0,
  cl as d1,
  Wi as d2,
  uc as d3,
  Bs as d4,
  Hi as d5,
  Ls as d6,
  zi as d7,
  Mi as d8,
  pc as d9,
  Xo as dA,
  fi as dB,
  Yo as dC,
  bi as dD,
  jo as dE,
  Zo as dF,
  si as dG,
  ai as dH,
  ri as dI,
  oi as dJ,
  Li as dK,
  Ti as dL,
  Ko as dM,
  ni as dN,
  ei as dO,
  ci as dP,
  Hs as dQ,
  Qo as dR,
  Jo as dS,
  li as dT,
  vi as dU,
  ti as dV,
  Ei as dW,
  ui as dX,
  _i as dY,
  Js as dZ,
  Go as d_,
  Ua as da,
  wc as db,
  Rc as dc,
  Tc as dd,
  Cs as de,
  Ac as df,
  mc as dg,
  yc as dh,
  Ec as di,
  _c as dj,
  Sc as dk,
  xc as dl,
  vc as dm,
  zo as dn,
  Gi as dp,
  hi as dq,
  mi as dr,
  gi as ds,
  yi as dt,
  Ci as du,
  Ho as dv,
  Bi as dw,
  ii as dx,
  di as dy,
  pi as dz,
  _e as e,
  Tl as e0,
  Al as e1,
  Fl as e2,
  Ol as e3,
  Ll as e4,
  Ps as e5,
  Ws as e6,
  qs as e7,
  Ms as e8,
  Us as e9,
  ya as ea,
  Is as eb,
  Dl as ec,
  _n as ed,
  Rt as ee,
  Jl as ef,
  bo as eg,
  nf as eh,
  yo as ei,
  wr as ej,
  Xl as ek,
  Po as el,
  tf as em,
  Pi as en,
  Ks as eo,
  sr as ep,
  go as eq,
  Ht as er,
  sf as f,
  Rn as g,
  Sn as h,
  xn as i,
  ef as j,
  kn as k,
  rf as l,
  mo as m,
  Yl as n,
  fo as o,
  c as p,
  ar as q,
  of as r,
  tn as s,
  Ds as t,
  pe as u,
  zs as v,
  js as w,
  ic as x,
  fr as y,
  Bc as z
};

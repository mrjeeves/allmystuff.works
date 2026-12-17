const bn = "allmystuff", _o = "terminal", Eo = "files", ko = "camera", xo = "sites", So = "kvm", Ro = "kvm_host_power", Ao = "device-support-v1";
function Bo(e) {
  return e.scheme === "http" || e.scheme === "https";
}
function To(e) {
  return Number.parseInt(e.slice(e.lastIndexOf(":") + 1), 10) || 0;
}
function Fo(e) {
  return e.kind === "this" || e.app === !0;
}
const We = "allmystuff-local-claim-v1";
function Oo(e) {
  return e.label?.trim() || e.network_id?.trim() || e.config_id || "";
}
const Lo = "rooms", Co = "chat-v2";
function No(e) {
  const t = e.hostname?.trim();
  return t && t !== e.label ? `${e.label} (${t})` : e.label;
}
const vn = {
  audio: { label: "Audio", color: "var(--m-audio)", icon: "🎙" },
  video: { label: "Video", color: "var(--m-video)", icon: "🎬" },
  display: { label: "Screen", color: "var(--m-display)", icon: "🖥" },
  input: { label: "Controls", color: "var(--m-input)", icon: "⌨️" },
  storage: { label: "Files", color: "var(--m-storage)", icon: "🗂" },
  clipboard: { label: "Clipboard", color: "var(--m-clipboard)", icon: "📋" },
  generic: { label: "Data", color: "var(--m-data)", icon: "📦" }
};
function Do(e) {
  return vn[e].color;
}
function Io(e, t) {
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
  }[e] ?? vn[t].icon;
}
function Uo(e) {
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
function rr(e, t) {
  const n = (i) => {
    const s = i.indexOf("-"), a = (s >= 0 ? i.slice(0, s) : i).split(".").slice(0, 3).map((f) => Number.parseInt(f, 10) || 0);
    for (; a.length < 3; ) a.push(0);
    return { core: a, pre: s >= 0 ? i.slice(s + 1) : "" };
  }, r = n(e), o = n(t);
  for (let i = 0; i < 3; i += 1)
    if (r.core[i] !== o.core[i]) return r.core[i] < o.core[i] ? -1 : 1;
  return r.pre === o.pre ? 0 : r.pre === "" ? 1 : o.pre === "" || r.pre < o.pre ? -1 : 1;
}
function Po(e, t) {
  return !e || !t ? !1 : rr(e, t) < 0;
}
function Mo(e) {
  if (!e) return "0 B";
  const t = ["B", "KB", "MB", "GB", "TB", "PB"];
  let n = e, r = 0;
  for (; n >= 1024 && r < t.length - 1; )
    n /= 1024, r += 1;
  return `${n >= 100 || r === 0 ? Math.round(n) : n.toFixed(1)} ${t[r]}`;
}
const _n = "allmystuff/presence/v1", or = {
  tags: [bn],
  extra: { runtime: "browser" }
}, Ve = /* @__PURE__ */ new Map(), En = new EventTarget();
function qo(e, t) {
  JSON.stringify(Ve.get(e)) !== JSON.stringify(t ?? void 0) && (t ? Ve.set(e, { icon: t.icon, color: t.color, trim: t.trim }) : Ve.delete(e), En.dispatchEvent(new Event(e)));
}
function ir(e, t, n) {
  En.addEventListener(e, t, { signal: n });
}
let Pe, kn;
function xn() {
  return Pe || (Pe = import(new URL(
    /* @vite-ignore */
    "./ams-browser-core.js",
    import.meta.url
  ).href).then(async (t) => (await t.default(), kn = t.browser_profile, t)).catch((t) => {
    throw Pe = void 0, t;
  })), Pe;
}
function sr(e, t) {
  const n = kn?.(e.displayId, e.name, t, Date.now(), JSON.stringify({
    capabilities: e.capabilities ?? [],
    claimable: e.claimable ?? !1,
    owner: e.owner,
    fleet_id: e.fleetId,
    fleet_name: e.fleetName
  }));
  if (!n) throw new Error("Could not generate the browser device profile.");
  const r = JSON.parse(n);
  return r.art = Ve.get(e.displayId), e.chatFleet && (r.chat_fleet = e.chatFleet), { kind: "channel", channel: _n, payload: r };
}
const ar = "allmystuff-browser", bt = "identity", je = "current", vt = "abcdefghijklmnopqrstuvwxyz234567", Tt = async (e) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e)));
function Se(e) {
  let t = 0, n = 0, r = "";
  for (const o of e)
    for (n = n << 8 | o, t += 8; t >= 5; )
      t -= 5, r += vt[n >>> t & 31];
  return t && (r += vt[n << 5 - t & 31]), r;
}
function cr() {
  return new Promise((e, t) => {
    const n = indexedDB.open(ar, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(bt), n.onerror = () => t(n.error), n.onsuccess = () => e(n.result);
  });
}
async function de(e, t) {
  const n = await cr();
  try {
    return await new Promise((r, o) => {
      const i = n.transaction(bt, e), s = t(i.objectStore(bt));
      i.oncomplete = () => r(s.result), i.onabort = () => o(s.error ?? i.error);
    });
  } finally {
    n.close();
  }
}
function Zt() {
  return de("readonly", (e) => e.get(je));
}
async function $o(e) {
  const t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey)), n = Se(t), r = await Tt(n), o = Array.from(r.subarray(0, 3), (i) => i.toString(16).padStart(2, "0")).join("").slice(0, 5).toUpperCase();
  return { name: e.name, id: n, displayId: n + "-" + o };
}
function Wo(e, { keepSuggested: t = !1 } = {}) {
  const n = e.trim();
  if (!n || n.length > 64) throw new Error("Enter a device name of up to 64 characters.");
  return de("readwrite", (r) => {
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
async function Vo(e, { suggested: t = !1 } = {}) {
  const n = await Zt();
  if (n) return n;
  const { publicKey: r, privateKey: o } = await crypto.subtle.generateKey("Ed25519", !0, ["sign", "verify"]), i = { name: e, publicKey: r, privateKey: o, suggested: t };
  try {
    return await de("readwrite", (s) => s.add(i, je)), i;
  } catch (s) {
    if (s?.name !== "ConstraintError") throw s;
    const a = await Zt();
    if (!a) throw s;
    return a;
  }
}
function Re(e, t) {
  if (typeof e != "string" || e.length !== Math.ceil(t * 8 / 5))
    throw new Error("Invalid MyOwnMesh key.");
  const n = new Uint8Array(t);
  let r = 0, o = 0, i = 0;
  for (const s of e) {
    const a = vt.indexOf(s);
    if (a === -1) throw new Error("Invalid MyOwnMesh key.");
    o = o << 5 | a, r += 5, r >= 8 && (r -= 8, n[i++] = o >>> r & 255);
  }
  if (Se(n) !== e) throw new Error("Invalid MyOwnMesh key.");
  return n;
}
function lr(e) {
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
function zo(e) {
  ze = e;
}
function W(e) {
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
const fr = "0.5.8";
async function Ho(e) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((r) => r.c), n = W("sharing_connection");
  return n ? await n({ payload: e }) : t("sharing_connection", { payload: e });
}
function jo(e) {
  return h("sharing_connection", { payload: { action: "device_style", ...e } });
}
async function Zo() {
  return await x("host_wifi_scan", {}) ?? { supported: !1, current: null, networks: [], note: null };
}
async function Ko(e, t, n) {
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
function Yo() {
  if (typeof navigator > "u") return !1;
  const e = navigator.userAgent;
  return /Android|iPhone|iPad|iPod/i.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 2;
}
function Go() {
  return c() ? h("local_file_mapped_drives") : Promise.resolve([]);
}
async function h(e, t = {}) {
  const n = W(e);
  if (n) return await n(t);
  if (!c()) throw new Error("this action needs the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return r(e, t);
}
function Xo() {
  return c() || W("local_file_locations") ? h("local_file_locations") : Promise.resolve([
    { id: "home", label: "Home", path: "/Users/you", kind: "favorite" },
    { id: "desktop", label: "Desktop", path: "/Users/you/Desktop", kind: "favorite" },
    { id: "documents", label: "Documents", path: "/Users/you/Documents", kind: "favorite" },
    { id: "downloads", label: "Downloads", path: "/Users/you/Downloads", kind: "favorite" }
  ]);
}
function Jo() {
  return h("fleetfiles_local_desktop");
}
function Qo(e, t) {
  if (!c() && !W("local_file_list")) {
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
async function ei(e, t) {
  if (!c()) return () => {
  };
  const [{ listen: n }, { invoke: r }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./core-BGGCaPHL.js").then((p) => p.c)
  ]);
  let o = null, i = 0, s = null, a = !1;
  const f = me(await n(
    "allmystuff://local-directory-changed",
    ({ payload: p }) => {
      p.token === o && t(p);
    }
  )), u = () => {
    s !== null && window.clearTimeout(s), s = null;
  }, l = (p) => {
    p !== null && r("local_directory_unwatch", { token: p }).catch(() => {
    });
  }, d = async () => {
    const p = o, B = await r("local_directory_watch", { path: e });
    if (a) {
      l(B.token);
      return;
    }
    o = B.token, i = Date.now() + B.leaseMs, l(p), y(B.leaseMs * 0.8);
  }, y = (p) => {
    u(), !(a || document.visibilityState !== "visible") && (s = window.setTimeout(() => {
      s = null, d().catch((B) => {
        console.info("Local directory watcher lease renewal failed:", B);
      });
    }, Math.max(1e3, p)));
  }, m = () => {
    if (document.visibilityState !== "visible") {
      u();
      return;
    }
    const p = i - Date.now();
    p <= 0 ? d().catch((B) => {
      console.info("Local directory watcher could not resume:", B);
    }) : y(p * 0.8);
  };
  document.addEventListener("visibilitychange", m);
  try {
    await d();
  } catch (p) {
    throw a = !0, document.removeEventListener("visibilitychange", m), f(), p;
  }
  return () => {
    a || (a = !0, u(), document.removeEventListener("visibilitychange", m), f(), l(o), o = null);
  };
}
function ti(e) {
  return c() || W("local_file_preview") ? h("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function ni(e) {
  return c() ? h("local_file_icon", { path: e }) : Promise.resolve(null);
}
function ri(e, t = !1, n) {
  return h("local_file_open", { path: e, reveal: t, application: n });
}
function oi(e) {
  return h("local_file_context_menu", { path: e });
}
function ii(e, t, n = !1) {
  return h("local_file_mkdir", { parent: e, name: t, unique: n });
}
function si(e, t) {
  return h("local_file_rename", { path: e, name: t });
}
function ai(e) {
  return h("local_file_trash", { paths: e });
}
function ci(e, t, n, r = []) {
  return h("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function li() {
  return h("local_file_operation_undo");
}
function fi() {
  return h("local_file_operation_redo");
}
function ui() {
  return h("local_file_operation_state");
}
function di(e) {
  return h("local_file_clipboard_set", { paths: e });
}
function pi() {
  return h("local_file_clipboard_get");
}
function wi(e, t) {
  return h("local_file_transfer_scan", { id: e, paths: t });
}
function hi(e, t, n, r, o, i) {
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
function mi(e) {
  return h("local_file_transfer_cancel", { id: e });
}
function yi(e) {
  return h("local_file_operation_dismiss", { id: e });
}
async function gi() {
  try {
    return await h("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function bi(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return me(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function vi() {
  return c() ? h("fleet_storage_local_volumes") : Promise.resolve([]);
}
function _i(e, t, n = 256) {
  return h("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function Ei(e, t, n = 256) {
  return h("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function ki(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return me(await t("allmystuff://fleetfiles-changed", e));
}
function xi(e, t, n = 128) {
  return h("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function Si(e) {
  return h("fleetfiles_activity", { paths: e });
}
function Ri(e, t) {
  return h("fleetfiles_storage_action", { paths: e, action: t });
}
function Ai(e) {
  return h("fleetfiles_materialize", { path: e });
}
function Bi(e, t) {
  return h("fleetfiles_restore_version", { path: e, version: t });
}
function Ti() {
  return h("fleet_storage_status");
}
function Fi(e) {
  return h("fleet_storage_set_policy", { policy: e });
}
function Oi(e, t, n, r) {
  return h("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function Li(e, t) {
  return h("fleet_storage_set_device_role", { device: e, role: t });
}
async function Ci(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://fleet-storage",
    (n) => e(n.payload.plan)
  );
}
function Ni(e, t) {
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
function Di() {
  return c() || W("files_canvas_snapshot") ? h("files_canvas_snapshot") : Promise.resolve([]);
}
function Ii() {
  return c() ? h("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function Ui() {
  return c() ? h("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function Pi(e) {
  return c() || W("files_canvas_apply") ? h("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function Mi(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return me(await t(
    "allmystuff://files-canvas",
    (n) => e(n.payload.records)
  ));
}
async function qi() {
  if (!c()) return fr;
  try {
    const { getVersion: e } = await import("./app-b81A3SEq.js");
    return await e();
  } catch (e) {
    return console.warn("app version unavailable:", e), null;
  }
}
async function $i(e) {
  if (c())
    try {
      const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
      await t().setTitle(e), window.dispatchEvent(new CustomEvent("allmystuff:window-title", { detail: e }));
    } catch (t) {
      console.warn("set window title failed:", t);
    }
}
async function x(e, t) {
  const n = W(e);
  if (n) return await n(t ?? {});
  if (!c()) return null;
  try {
    const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
    return await r(e, t);
  } catch (r) {
    return console.warn(`backend command ${e} failed:`, r), null;
  }
}
function Wi(e) {
  console.info(e), x("client_log", { line: e });
}
function Vi() {
  return x("scan_self");
}
let I;
function zi(e) {
  return !!I && !I.hasVideoTrack(e);
}
function Hi(e) {
  I = e;
}
function ji(e, t, n, r, o, i) {
  return I ? Promise.resolve(I.connect(e, t, n, o ?? void 0, r, i ?? void 0)) : x("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: o ?? null,
    room: i ?? null
  });
}
function Zi(e, t) {
  return I ? (I.tune(e, t), Promise.resolve(null)) : x("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function Ki(e) {
  return x("route_dials", { routeId: e });
}
function Yi(e, t) {
  return x("labs_set", { on: e, feature: null });
}
function Gi(e) {
  return I ? (I.refresh(e), Promise.resolve(null)) : x("video_refresh", { routeId: e });
}
function Xi(e, t, n, r) {
  return I ? (I.feedback(e, t, n, r), Promise.resolve(null)) : x("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function Ji(e, t = !1) {
  return I ? (I.disconnect(e, t), Promise.resolve(null)) : x("disconnect_route", { routeId: e, closeApplication: t });
}
function Qi(e) {
  return x("retain_route", { routeId: e });
}
async function es(e, t, n, r) {
  if (!c()) return null;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  return o("drive_map", { target: e, root: t, label: n, mount: r });
}
async function ts(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("drive_map_from", { source: e, root: t, label: n, mount: r });
}
async function ns() {
  if (!c()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return e("native_drives");
}
async function rs() {
  if (!c()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return (await e("drive_mappings")).mappings ?? [];
}
async function os(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("drive_refresh", { mapping: e });
}
async function is(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("drive_unmap", { mapping: e, source: t, target: n });
}
async function ss(e, t, n) {
  if (!c()) return null;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await r("folder_share_from", { source: e, path: t, label: n });
}
async function as(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("folder_open", { source: e, folder: t, mount: n });
}
async function cs(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("folder_open_on", { target: e, source: t, folder: n, mount: r });
}
async function ls(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("kvm_media_stage", { source: e, kvm: t, path: n, label: r });
}
async function fs(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("kvm_media_unmount", { kvm: e });
}
async function us() {
  if (!c()) return null;
  const { open: e } = await import("./index-CkROt015.js"), t = await e({
    multiple: !1,
    directory: !1,
    filters: [{ name: "Bootable disk images", extensions: ["iso", "img"] }]
  });
  return typeof t == "string" ? t : null;
}
async function ds(e, t = !1) {
  if (W("claim_node")) return h("claim_node", { node: e, publicOnce: t });
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("claim_node", { node: e, publicOnce: t });
}
async function ps(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("share_grant", { person: e, node: t, grant: n });
}
async function ws(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("share_revoke", { person: e, grantId: t });
}
async function hs(e) {
  if (W("share_stop")) return h("share_stop", { person: e });
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function ms(e) {
  !c() && !W("upgrade_node") || await h("upgrade_node", { node: e });
}
async function ys(e) {
  !c() && !W("restart_node") || await h("restart_node", { node: e });
}
async function gs() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function bs(e) {
  !c() && !W("restart_device") || await h("restart_device", { node: e });
}
async function vs(e) {
  !c() && !W("refresh_node") || await h("refresh_node", e ? { node: e } : {});
}
function _s(e, t) {
  return c() || W("set_claimable") ? h("set_claimable", { claimable: e, publicMeshes: t }) : Promise.resolve(null);
}
function Es(e) {
  return c() || W("set_public_claims") ? h("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function ks(e, t = !1) {
  if (W("claim_via_code")) return h("claim_via_code", { code: e, publicOnce: t });
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function xs(e, t) {
  !c() && !W("kvm_attach") || await h("kvm_attach", { node: e, target: t });
}
async function Ss(e) {
  !c() && !W("kvm_detach") || await h("kvm_detach", { node: e });
}
async function Rs(e, t) {
  !c() && !W("kvm_mesh_add") || await h("kvm_mesh_add", { node: e, networkId: t });
}
async function As(e, t) {
  !c() && !W("kvm_mesh_remove") || await h("kvm_mesh_remove", { node: e, networkId: t });
}
async function Bs(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function Ts(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function Fs() {
  return x("session_snapshot");
}
async function Os(e, t, n = !1) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function ur() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function Ls(e, t) {
  return I ? (I.input(e, t), Promise.resolve(null)) : x("send_input", { routeId: e, action: t });
}
async function Cs(e) {
  if (I) return h("clipboard_paste", { routeId: e });
  if (!c()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function Ns(e, t) {
  if (I) return h("clipboard_drop", { routeId: e, files: t });
  if (!c()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function Ds(e) {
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
function Is(e) {
  return I ? h("clipboard_pull", { routeId: e }) : x("clipboard_pull", { routeId: e });
}
function dr(e, t, n) {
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
async function Us(e, t, n) {
  if (I) return I.watchVideo(e, t);
  if (!c()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((l) => l.c), { listen: o } = await import("./event-BZd9QWXi.js"), i = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let s = !1;
  const a = lr(async () => {
    const l = await r("video_poll", { routeId: e });
    if (s || !(l instanceof ArrayBuffer)) return;
    const d = new DataView(l);
    let y = 0;
    for (; y + 4 <= l.byteLength; ) {
      const m = d.getUint32(y, !0);
      if (y += 4, m === 0 || y + m > l.byteLength) break;
      const p = dr(l, y, m);
      y += m, p && t(p);
    }
  }), f = await o("allmystuff://video-ready", (l) => {
    l.payload === e && a.request();
  }), u = setInterval(a.request, 16);
  return () => {
    s = !0, a.stop(), clearInterval(u), f(), r("video_unwatch", { routeId: e, token: i }).catch(() => {
    });
  };
}
async function Ps(e, t) {
  if (I) return I.watchStatus(e, t);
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
async function Ms(e, t) {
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
async function qs(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function $s() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function Ws() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function Vs(e, t) {
  if (I) return I.sendTerminal(e, t);
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function zs(e, t) {
  if (I) return I.watchTerminal(e, t);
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
        const d = new DataView(l);
        let y = 0;
        for (; y + 4 <= l.byteLength; ) {
          const m = d.getUint32(y, !0);
          if (y += 4, y + m > l.byteLength) break;
          m > 0 && t(new Uint8Array(l.slice(y, y + m))), y += m;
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
async function Hs(e) {
  if (I) return I.onTermExit(e);
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function js(e) {
  if (I) return I.onTermResize(e);
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function Zs(e) {
  return I ? (I.requestTerminalSessions(e), null) : x("terminal_sessions", { node: e });
}
async function Ks(e) {
  if (I) return I.onTerminalSessions(e);
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function Ys(e) {
  c() && await x("open_files_window", { node: e });
}
function Gs() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
async function Xs(e, t) {
  if (!c()) return;
  const n = typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  await h("open_files_workspace_window", { target: e, title: t, instance: n });
}
function Js() {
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
function Qs(e, t) {
  if (I) {
    const n = I.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return h("connect_route", { from: e, to: t, media: "generic" });
}
let De;
function ea(e) {
  De = e;
}
async function ta(e, t) {
  if (De) return De.sendEvent(e, t);
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function na(e, t) {
  if (De) return De.watch(e, t);
  if (!c()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((d) => d.c), { listen: r } = await import("./event-BZd9QWXi.js"), o = await n("file_watch", { routeId: e }), i = new TextDecoder();
  let s = !1, a = !1;
  const f = async () => {
    if (!(s || a)) {
      a = !0;
      try {
        const d = await n("file_poll", { routeId: e });
        if (s || !(d instanceof ArrayBuffer)) return;
        const y = new DataView(d);
        let m = 0;
        for (; m + 4 <= d.byteLength; ) {
          const p = y.getUint32(m, !0);
          if (m += 4, p === 0 || m + p > d.byteLength) break;
          try {
            t(
              JSON.parse(
                i.decode(new Uint8Array(d, m, p))
              )
            );
          } catch {
          }
          m += p;
        }
      } catch {
      } finally {
        a = !1;
      }
    }
  }, u = await r("allmystuff://file-ready", (d) => {
    d.payload === e && f();
  }), l = setInterval(() => void f(), 100);
  return f(), me(() => {
    s = !0, clearInterval(l);
    const d = u();
    return n("file_unwatch", { routeId: e, token: o }).catch(() => {
    }), d;
  });
}
async function ra(e, t, n) {
  if (!c()) throw new Error("Downloads need the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await r("file_download", { routeId: e, req: t, name: n });
}
async function oa(e, t, n, r, o) {
  if (!c()) throw new Error("Opening a fleet file needs the desktop app");
  return h("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: o
  });
}
async function ia(e, t) {
  return c() ? h("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function sa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return me(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function aa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function ca(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function la(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function fa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function ua(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function da(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function pa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function wa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function ha(e, t) {
  return await x("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function ma(e, t) {
  return x("room_set_share_peers", { tokens: e, members: t });
}
function ya(e) {
  return x("room_unshare", { tokens: e });
}
function ga(e, t) {
  return x("room_scope_set", { room: e, members: t });
}
function ba(e) {
  return x("room_scope_leave", { room: e });
}
async function va(e = "Share files with the room") {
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
async function _a(e = "Choose a drive or folder to map") {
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
async function Ea(e) {
  if (c()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function ka() {
  if (c()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function xa(e) {
  if (c()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function Sa() {
  if (!c()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function Ra(e) {
  if (!c()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function Aa() {
  return x("owned_roster");
}
async function Ba(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function Ta() {
  if (W("fleet_leave")) return h("fleet_leave");
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function Fa() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function Oa() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function La(e, t) {
  if (W("fleet_kick")) return h("fleet_kick", { device: e });
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function Ca(e) {
  return h("fleet_start", { name: e });
}
async function Na(e) {
  if (W("fleet_set_name")) return h("fleet_set_name", { name: e });
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
function Da(e) {
  return h("fleet_management", { input: e });
}
async function Ia(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function Ua(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function Pa(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("fleet_set_hubs", {
    hubs: e,
    redundancy: t ?? null,
    code: n ?? null
  });
}
async function Ma() {
  if (!c()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
async function qa() {
  if (!c()) throw new Error("desktop app only");
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_enroll");
}
async function $a(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function Wa() {
  return h("agent_skill_integrations");
}
function Va(e) {
  return h("agent_skill_install", { harness: e });
}
function za() {
  return x("machine_specs");
}
function Ha(e, t = "status", n, r) {
  return h("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function ja(e, t) {
  if (!c()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function Za(e, t) {
  if (!c()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function Ka() {
  const e = await x("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function Ya(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function Ga(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function Xa(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function Ja() {
  const e = await x("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function Qa() {
  const e = await x("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function ec() {
  await x("cec_cancel_dial");
}
async function tc(e) {
  !c() && !W("forget_node") || await h("forget_node", { node: e });
}
async function nc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function rc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function oc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function ic(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function sc(e, t) {
  return x("cec_chat_send", { peer: e, text: t });
}
async function ac(e) {
  const t = await x("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function cc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function lc(e, t) {
  return await x("room_send", { members: e, message: t }) ?? 0;
}
async function fc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function uc(e) {
  c() && await x("open_room_window", { room: e });
}
function dc() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function pc(e) {
  if (!c()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function wc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function hc() {
  if (c())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function mc(e, t) {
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
async function yc() {
  if (!c()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (ur() || wr()?.startsWith("cap:")) && x("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function pr() {
  if (!c()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function gc(e) {
  let t = !1, n = 0;
  const r = () => {
    const o = ++n;
    pr().then(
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
async function bc(e, t, n = "automatic", r) {
  return await x("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function vc(e) {
  return await x("saved_console_popouts", { node: e }) ?? [];
}
function wr() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function _c() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function Ec(e, t = !1) {
  return h("open_toolbox_window", { peer: e, support: t });
}
async function kc(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return me(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const xc = (e) => h("toolbox", { node: e, operation: { kind: "catalog" } }), Sc = (e) => h("toolbox", { node: e, operation: { kind: "health" } }), Rc = () => h("toolbox", { node: "local", operation: { kind: "cached_health" } }), Ac = (e) => h("toolbox", { node: e, operation: { kind: "fix_all" } }), Bc = (e) => h("toolbox", { node: e, operation: { kind: "fix_all_status" } }), Tc = (e) => h("toolbox", { node: e, operation: { kind: "recent_events" } });
async function Fc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const Oc = (e, t) => h("toolbox", { node: e, operation: { kind: "start", tool: t } }), Lc = (e, t) => h("toolbox", { node: e, operation: { kind: "status", run: t } });
async function Cc(e) {
  await h("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const Nc = (e, t, n, r, o) => h("toolbox", {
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
async function Dc(e) {
  if (!c()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function Ic() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
async function Uc(e) {
  c() && await x("open_chat_window", { peer: e });
}
function Pc() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function Mc(e) {
  if (!c()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function qc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function $c() {
  const e = await x("site_scan");
  return Array.isArray(e) ? e : null;
}
async function Wc() {
  const e = await x("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function Vc(e) {
  if (!c()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function zc(e, t, n = !0, r = n) {
  return x("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function Hc(e, t, n = !0) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function jc() {
  const e = await x("site_mappings");
  return Array.isArray(e) ? e : [];
}
function Zc(e) {
  return x("site_remote_list", { node: e });
}
function Kc(e, t) {
  return x("site_remote_set_exposed", { node: e, exposed: t });
}
async function Yc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function Gc() {
  return x("update_status");
}
function Xc() {
  return x("component_status");
}
async function Jc(e) {
  if (!c()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function Qc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function el() {
  return x("update_check");
}
function tl() {
  return x("update_apply");
}
async function nl() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function rl(e) {
  return x("update_set_prefs", { prefs: e });
}
function ol() {
  return x("update_latest_version");
}
function il() {
  return x("service_status");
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
function sl() {
  return Ue("service_install");
}
function al() {
  return Ue("service_start");
}
function cl() {
  return Ue("service_stop");
}
function ll() {
  return Ue("service_restart");
}
function fl() {
  return Ue("service_uninstall");
}
function ul() {
  return x("debug_logging_get");
}
async function dl(e) {
  if (!c()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function pl() {
  return x("window_behavior_get");
}
function wl(e) {
  return x("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function hl(e, t) {
  return h("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function ml(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return me(await t("allmystuff://auto-hide-mouse-changed", e));
}
function yl() {
  return x("autostart_get");
}
async function gl(e) {
  if (!c()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function bl(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function vl(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function _l(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return me(await t("allmystuff://backend-ready", () => e()));
}
async function Q(e, t) {
  return h(e, t);
}
const El = () => Q("mesh_identity"), kl = (e) => Q("mesh_identity_set_label", { label: e });
async function xl() {
  const e = await Q("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const Sl = (e, t) => h("set_performance_foreground", { foreground: e, observedAt: t }), Rl = () => h("performance_history"), Al = (e = !1) => h("performance_temperatures", { refreshCpu: e }), Bl = () => h("performance_settings"), Tl = (e) => h("set_performance_settings", { settings: e }), Fl = (e) => h("performance_sampling", { patch: e });
async function Ol(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function Ll(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function Cl(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Nl = (e = !1) => h("performance_pawnio", { install: e }), Dl = (e) => h("traffic_capture", { action: e });
async function Il(e) {
  if (W("on_traffic_capture")) return h("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const Ul = () => h("open_performance_window"), Pl = (e) => h("resize_performance_window", { compact: e }), Ml = (e) => h("open_performance_destination", { destination: e });
async function ql(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function $l(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function Wl(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Vl = (e) => Q("mesh_network_add", { config: e }), zl = (e) => Q("mesh_network_update", { config: e }), Hl = (e) => Q("mesh_network_remove", { network: e });
async function jl() {
  const e = await Q("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const Zl = (e, t) => Q("network_set_enabled", { network: e, enabled: t }), Kl = (e = {}) => Q("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function Yl() {
  const e = await Q(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function Gl(e) {
  const t = await Q("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const Xl = (e, t, n) => Q("mesh_roster_approve", { network: e, deviceId: t, label: n }), Jl = (e, t) => Q("mesh_roster_remove", { network: e, deviceId: t });
async function Ql(e) {
  const t = await Q("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function ef() {
  if (!c()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function tf(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://event",
    (n) => e(n.payload)
  );
}
const Sn = "wss://myownmesh.com", Rn = "stun:stun.myownmesh.com:3478", An = "turn:turn.myownmesh.com:3478", Bn = "guest", Tn = "theguestpassword";
function hr() {
  return `net_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function nf(e) {
  const t = e.signaling ?? [Sn], n = e.stun ?? [Rn], r = e.turn ?? [
    {
      url: An,
      username: Bn,
      credential: Tn
    }
  ];
  return {
    id: hr(),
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
async function rf(e, t) {
  if (W("mesh_network_export_file"))
    return Q("mesh_network_export_file", { path: e, config: t });
  if (!c()) return null;
  const { save: n } = await import("./index-CkROt015.js"), r = await n({
    defaultPath: e,
    filters: [{ name: "AllMyStuff network settings", extensions: ["json"] }]
  });
  return r ? (await Q("mesh_network_export_file", {
    path: r,
    config: t
  }), r) : null;
}
function mr(e) {
  const { type: t, sdp: n } = e;
  if (!n?.includes("msid:myownmesh video-0")) return e;
  const r = n.split(/(?=^m=)/m).map((o) => {
    if (!o.startsWith("m=video ") || !/^a=msid:myownmesh video-0\s*$/m.test(o)) return o;
    const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
    for (const u of o.split(/\r?\n/)) {
      const l = /^a=rtpmap:(\d+) H264\/90000\s*$/i.exec(u);
      l && i.add(l[1]);
      const d = /^a=fmtp:(\d+) (.+)/.exec(u);
      d && /(?:^|;)\s*packetization-mode=1\s*(?:;|$)/.test(d[2]) && s.add(d[1]);
    }
    const a = (u) => i.has(u) && s.has(u);
    if (![...i].some(a)) return o;
    const f = o.replace(/^a=extmap:\d+(?:\/\w+)? http:\/\/www\.ietf\.org\/id\/draft-holmer-rmcat-transport-wide-cc-extensions-01[ \t]*\r?\n/gm, "");
    return t !== "offer" ? f : f.replace(/^(m=video \S+ \S+ )(.+)/, (u, l, d) => {
      const y = d.trim().split(/\s+/);
      return l + [...y.filter(a), ...y.filter((m) => !a(m))].join(" ");
    });
  }).join("");
  return { ...e, sdp: r };
}
const ge = () => ({ received: 0, sent: 0 }), ke = /* @__PURE__ */ new Map(), _t = /* @__PURE__ */ new Set(), Kt = 12e4;
let fe = { status: "idle" }, dt = 0, Yt;
function Et(e) {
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
  if (i || (ke.size >= 128 && ke.delete(ke.keys().next().value), i = Et(o), ke.set(o, i)), i.totals[t][n] += r, fe.status === "running" && Date.now() < fe.endsAt) {
    let s = fe.meshes.find((a) => a.config_id === o);
    s || (s = Et(o), fe.meshes.push(s)), s.totals[t][n] += r;
  }
}
function Ze(e, t, n) {
  Ee(e, t ? "presence" : "negotiation", n, 1);
}
function Gt(e, t, n, r) {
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
function yr() {
  const e = structuredClone(fe);
  for (const t of _t) t(e);
  return e;
}
function gr(e) {
  return e === "start" && fe.status !== "running" && (dt = Date.now(), fe = { status: "running", partial: !1, endsAt: dt + Kt, meshes: [] }, Yt = setInterval(() => gr(), 3e3)), fe.status === "running" && (e === "stop" || Date.now() >= fe.endsAt) && (clearInterval(Yt), fe = { status: "complete", partial: !1, elapsedMs: Math.min(Kt, Date.now() - dt), meshes: fe.meshes }), yr();
}
function of(e) {
  return _t.add(e), () => {
    _t.delete(e);
  };
}
function sf(e, t) {
  const n = new Map(e.map((s) => [s.network_id, s])), r = /* @__PURE__ */ new Set([...n.keys(), ...ke.keys()]), o = Array.from(r, (s) => {
    const a = ke.get(s) ?? Et(s), f = {};
    for (const l of ["app", "control", "keepalive", "gossip", "other"])
      f[`${l}_rx`] = { bytes: a.totals[l].received }, f[`${l}_tx`] = { bytes: a.totals[l].sent };
    const u = n.get(s);
    return { config_id: s, network_id: s, label: u?.label ?? a.label, traffic: f };
  }), i = Date.now();
  return { time: i, sampledAt: i, intervalMs: t, networks: o, sample: null };
}
const Ke = new TextEncoder(), br = new TextDecoder("utf-8", { fatal: !0 }), Xt = "myownmesh", vr = 3e4;
function Jt(e, t, n, r) {
  const o = r?.sdp?.match(/^a=fingerprint:(.+)$/m)?.[1].trim().toLowerCase();
  if (!o) throw new Error("The peer channel has no DTLS fingerprint.");
  return Ke.encode("myownmesh-mesh-auth-v1:" + [e, t, n, o].join("|"));
}
function Qt(e) {
  const t = Ke.encode("myownmesh-hybrid-tls-v1:"), n = new Uint8Array(t.length + e.length);
  return n.set(t), n.set(e, t.length), n;
}
function ie(e) {
  return typeof e == "string" ? e.trim().slice(0, 96) : "";
}
function en(e) {
  if (!(typeof e?.os != "string" || typeof e.cpu != "string" || !Number.isSafeInteger(e.ram_bytes) || e.ram_bytes < 0 || !Number.isSafeInteger(e.device_count) || e.device_count < 0))
    return {
      os: ie(e.os),
      cpu: ie(e.cpu),
      ram_bytes: e.ram_bytes,
      device_count: e.device_count,
      product: ie(e.product)
    };
}
function _r({ mesh: e, identity: t, boot: n, peerId: r, iceServers: o, direct: i, onDevice: s, onLatency: a, onChannel: f, onMeshFrame: u, onClose: l, initiate: d = !1, governance: y = !1, denial: m }) {
  const p = new RTCPeerConnection({ iceServers: o }), B = /* @__PURE__ */ new Map();
  function S(w, b) {
    const O = w === "video" ? "video/h264" : "audio/opus", N = globalThis.RTCRtpReceiver?.getCapabilities?.(w)?.codecs?.filter((X) => X.mimeType.toLowerCase() === O && (w !== "video" || /packetization-mode=1/.test(X.sdpFmtpLine ?? "")));
    if (!(!N?.length || !p.addTransceiver))
      try {
        const X = b ?? p.addTransceiver(w, { direction: "sendrecv" });
        b && (X.direction = "sendrecv"), X.setCodecPreferences?.(N), B.set(w, X);
      } catch {
      }
  }
  function F(w, b) {
    const O = b === void 0 || b === 0 ? B.get(w) : p.getTransceivers().filter((te) => te.receiver.track.kind === w)[b];
    if (!k || z || D === "browser" && b === void 0 || !O?.currentDirection?.includes("recv")) return;
    const N = O.receiver, X = w === "video" ? "video/h264" : "audio/opus";
    if (N.track.readyState === "live" && N.getParameters?.()?.codecs?.some((te) => te.mimeType.toLowerCase() === X)) return N;
  }
  const $ = Se(crypto.getRandomValues(new Uint8Array(32))), U = Se(crypto.getRandomValues(new Uint8Array(4))).slice(0, 6), j = [];
  let V, v, R = 0, _, z = !1, ce = !1, H = !1, g = !1, E, T = !1, k = !1, M = "", P = "", L = "", A = "", C = !1, D, G, K, q, ne, re = [], pe = [], Z, oe, st = 0, Ut = Promise.resolve(), Pt = Promise.resolve();
  const Mt = setTimeout(ee, 45e3);
  function ee(w = !1) {
    if (!z) {
      if (z = !0, E?.free(), E = void 0, clearTimeout(Mt), clearTimeout(v), clearInterval(oe), lt(new Error("The device disconnected.")), w === !0 && _?.readyState === "open") {
        const b = setTimeout(() => p.close(), 1e3);
        _.addEventListener("close", () => {
          clearTimeout(b), p.close();
        }, { once: !0 }), _.close();
      } else p.close();
      l();
    }
  }
  function ye(w) {
    if (_?.readyState !== "open") throw new Error("The peer channel is closed.");
    const b = Ke.encode(JSON.stringify(w));
    E ? at(E.seal(b)) : _.send(b), e && Gt(e, w, "sent", b.byteLength);
  }
  function at(w) {
    if (!w) return;
    const b = 65535, O = 8;
    _.send(w.subarray(0, b));
    for (let N = b; N < w.length; N += b - O) {
      const X = w.subarray(N, N + b - O), te = new Uint8Array(O + X.length);
      te.set(w.subarray(0, O)), te.set(X, O), _.send(te);
    }
  }
  function qt() {
    H = !0;
    const w = m?.(r);
    if (w) {
      ye(w), ee(!0);
      return;
    }
    ye({ kind: "approve" }), Vt();
  }
  let $t;
  function ct() {
    s({ id: r, dataProtection: E ? "hybrid_tls" : "classical", name: M, hostname: P, appVersion: L, os: A, app: C, runtime: D, presence: $t, summary: G, owner: K, fleetName: q, fleetOwner: ne, capabilities: re, features: pe });
  }
  function lt(w) {
    if (!Z) return;
    const { start: b, timer: O, resolve: N, reject: X } = Z;
    if (clearTimeout(O), Z = void 0, w) {
      X(w);
      return;
    }
    const te = Math.max(1, Math.round(performance.now() - b));
    a?.(r, te), N(te);
  }
  function ft() {
    if (!k || z) return Promise.reject(new Error("The device is offline."));
    if (Z) return Z.result;
    const w = Date.now(), b = {
      t: w,
      start: performance.now(),
      timer: setTimeout(() => lt(new Error("No reply from the device.")), 5e3)
    };
    b.result = new Promise((O, N) => Object.assign(b, { resolve: O, reject: N })), Z = b;
    try {
      ye({ kind: "ping", t: w });
    } catch {
      ee();
    }
    return b.result;
  }
  let Wt = t.capabilities;
  function ut(w = Wt) {
    if (Wt = w, !k || z) return;
    const b = t.screenFor?.(r), O = b ? [...w ?? [], b] : w;
    try {
      const N = sr({ ...t, capabilities: O }, n);
      F("audio", 0) && N.payload.features.push("room-opus-v1"), ye(N);
    } catch {
      ee();
    }
  }
  function Vt() {
    k || !H || !T || (k = !0, clearTimeout(Mt), st = performance.now(), oe = setInterval(() => {
      performance.now() - st > 75e3 ? ee() : ft().catch(() => {
      });
    }, vr), ct(), ut(), ft().catch(() => {
    }));
  }
  function zt(w) {
    Array.isArray(w?.tags) && w.tags.includes(bn) && (C = !0, D = w.extra?.runtime === "browser" ? "browser" : void 0, L = ie(w.app_version), G = en(w.extra?.summary) ?? G, A = ie(w.extra?.summary?.os) || A);
  }
  async function tr(w) {
    if (z || typeof w != "string" && !(w instanceof ArrayBuffer)) return;
    if ((w.byteLength ?? w.length) > 65535) throw new Error("Oversize mesh packet.");
    if (E) {
      if (typeof w == "string") throw new Error("Unprotected mesh frame.");
      if (w = E.open(new Uint8Array(w)), at(E.flight()), !H && E.ready() && qt(), !w || z) return;
    }
    const b = JSON.parse(typeof w == "string" ? w : br.decode(w));
    switch (e && b && Gt(e, b, "received", typeof w == "string" ? Ke.encode(w).byteLength : w.byteLength), k && (st = performance.now()), b.kind) {
      case "hello": {
        if (ce || b.protocol !== 1 || b.device_id !== r) throw new Error("Unexpected hello.");
        Re(b.nonce, 32), ce = !0, g = Array.isArray(b.features) && b.features.includes("hybrid_tls_v1"), M = ie(b.label), zt(b.capabilities);
        const O = Jt(b.nonce, t.id, r, p.localDescription), [N, X] = await Promise.all([O, Qt(O)].map(
          (te) => crypto.subtle.sign("Ed25519", t.privateKey, te)
        ));
        z || ye({
          kind: "auth_response",
          signature: Se(new Uint8Array(N)),
          hybrid_signature: Se(new Uint8Array(X))
        });
        break;
      }
      case "auth_response": {
        if (!ce || H || E) throw new Error("Unexpected authentication response.");
        const O = await crypto.subtle.importKey("raw", Re(r, 32), "Ed25519", !1, ["verify"]), N = Jt($, r, t.id, p.remoteDescription);
        if (!await crypto.subtle.verify("Ed25519", O, Re(b.signature, 64), N) || z) {
          ee();
          return;
        }
        if (b.hybrid_signature == null && !g) {
          qt();
          break;
        }
        if (typeof b.hybrid_signature != "string" || !await crypto.subtle.verify("Ed25519", O, Re(b.hybrid_signature, 64), Qt(N)))
          throw new Error("Missing or invalid hybrid proof.");
        if (z) return;
        T = !1;
        const { BrowserTls: X } = await xn(), te = new Uint8Array(await crypto.subtle.exportKey("pkcs8", t.privateKey));
        try {
          if (z) return;
          E = new X(te, r, p.localDescription.type === "offer");
        } finally {
          te.fill(0);
        }
        at(E.flight());
        break;
      }
      case "approve":
        T = !0, Vt();
        break;
      case "deny":
        H && u?.(r, b), ee();
        break;
      case "ping":
        k && Number.isSafeInteger(b.t) && ye({ kind: "pong", t: b.t });
        break;
      case "pong":
        k && Z?.t === b.t && lt();
        break;
      case "capabilities_update":
        k && (zt(b.capabilities), ct());
        break;
      case "channel": {
        const O = b.payload;
        k && b.channel === _n && typeof O?.node == "string" && O.node.split("-")[0] === r ? ($t = O, M = ie(O.label) || M, P = ie(O.hostname), A = ie(O.summary?.os) || A, C = !0, L = ie(O.version) || L, G = en(O.summary) ?? G, K = ie(O.owner) || void 0, q = ie(O.fleet_name) || void 0, ne = ie(O.fleet_owner) || void 0, re = (Array.isArray(O.capabilities) ? O.capabilities : []).filter((N) => typeof N?.id == "string" && typeof N.node == "string" && typeof N.label == "string" && typeof N.origin == "string" && N.node.split("-")[0] === r && N.id.split(":")[0].split("-")[0] === r && ["display", "input", "video", "audio"].includes(N.media) && ["source", "sink", "duplex"].includes(N.flow)), pe = (Array.isArray(O.features) ? O.features : []).filter((N) => typeof N == "string"), ct()) : k && b.channel === "allmystuff/control/v1" && O?.t === "profile_request" ? ut() : k && typeof b.channel == "string" && f?.(r, b.channel, b.payload);
        break;
      }
      default:
        k && u?.(r, b);
    }
  }
  function Ht(w) {
    if (_ || w.label !== Xt) {
      w.close();
      return;
    }
    _ = w, _.binaryType = "arraybuffer", _.addEventListener("open", () => {
      try {
        ye({
          kind: "hello",
          protocol: 1,
          device_id: t.id,
          nonce: $,
          label: t.name,
          verification_code: U,
          features: ["hybrid_tls_v1", "typed_channels", "capabilities_update", ...y ? ["network_state_v1"] : []],
          capabilities: or
        });
      } catch {
        ee();
      }
    }), _.addEventListener("message", (b) => {
      Ut = Ut.then(() => tr(b.data)).catch(ee);
    }), _.addEventListener("close", ee), _.addEventListener("error", ee);
  }
  async function jt(w) {
    await p.setRemoteDescription(mr(w));
    for (const b of j.splice(0)) await p.addIceCandidate(b).catch(() => {
    });
  }
  async function nr(w) {
    if (!z)
      switch (w.kind) {
        case "announce":
          if (V) {
            p.signalingState === "have-local-offer" && !v && R < 2 && (v = setTimeout(() => {
              v = void 0, !(z || p.signalingState !== "have-local-offer") && (R++, i("offer", { offer_id: V, sdp: p.localDescription.sdp }));
            }, 200));
            break;
          }
          if (!d && t.id >= r) break;
          V = crypto.randomUUID(), S("video"), S("audio"), Ht(p.createDataChannel(Xt)), await p.setLocalDescription(await p.createOffer()), await i("offer", { offer_id: V, sdp: p.localDescription.sdp });
          break;
        case "offer":
          if (V || typeof w.offer_id != "string") break;
          V = w.offer_id, await jt({ type: "offer", sdp: w.sdp });
          for (const b of p.getTransceivers?.() ?? []) {
            const O = b.receiver.track.kind;
            B.has(O) || S(O, b);
          }
          await p.setLocalDescription(await p.createAnswer()), await i("answer", { offer_id: V, sdp: p.localDescription.sdp });
          break;
        case "answer":
          V === w.offer_id && p.signalingState === "have-local-offer" && await jt({ type: "answer", sdp: w.sdp });
          break;
        case "candidate": {
          if (typeof w.candidate != "string") break;
          const b = {
            candidate: w.candidate,
            sdpMid: w.sdp_mid,
            sdpMLineIndex: w.sdp_mline_index,
            usernameFragment: w.username_fragment
          };
          p.remoteDescription ? await p.addIceCandidate(b).catch(() => {
          }) : j.length < 32 && j.push(b);
          break;
        }
      }
  }
  return p.addEventListener("datachannel", (w) => Ht(w.channel)), p.addEventListener("icecandidate", ({ candidate: w }) => {
    !z && w && i("candidate", {
      candidate: w.candidate,
      sdp_mid: w.sdpMid,
      sdp_mline_index: w.sdpMLineIndex,
      username_fragment: w.usernameFragment
    });
  }), p.addEventListener("connectionstatechange", () => {
    p.connectionState === "failed" && ee();
  }), {
    // A reload can send a new offer while our answer to the old tab is
    // still waiting for ICE. Reuse retries of the same offer, and never
    // replace an outgoing offer or an established transport via signaling.
    supersededBy(w) {
      return w.kind === "offer" && typeof w.offer_id == "string" && !!w.offer_id && w.offer_id !== V && typeof w.sdp == "string" && p.remoteDescription?.type === "offer" && !_ && (p.connectionState === "new" || p.connectionState === "connecting");
    },
    handle(w) {
      Pt = Pt.then(() => nr(w)).catch(ee);
    },
    close: ee,
    ping: ft,
    publishPresence: ut,
    receiver: F,
    callSender(w) {
      const b = B.get(w);
      if (!k || z || !b?.currentDirection?.includes("send")) return;
      const O = w === "video" ? "video/h264" : "audio/opus", N = b.sender.getParameters?.()?.codecs?.[0];
      if (N?.mimeType.toLowerCase() === O && (w !== "video" || /packetization-mode=1/.test(N.sdpFmtpLine ?? ""))) return b.sender;
    },
    canSendMedia() {
      return k && !z && _.readyState === "open" && _.bufferedAmount <= 65536;
    },
    sendChannel(w, b) {
      return this.sendMeshFrame({ kind: "channel", channel: w, payload: b });
    },
    sendMeshFrame(w) {
      if (!k || z) return !1;
      try {
        return ye(w), !0;
      } catch {
        return ee(), !1;
      }
    }
  };
}
function Er({ identity: e, nearby: t, signal: n, onMessage: r, onClose: o }) {
  const i = t ? "allmystuff.local" : "127.0.0.1", s = new WebSocket("ws://" + i + ":47837/ams/local/v1");
  return new Promise((a, f) => {
    let u = !1, l = !1, d = !1;
    function y(S) {
      d || (d = !0, clearTimeout(B), s.close(), l ? o(S) : f(new Error(S)));
    }
    function m(S) {
      s.readyState !== WebSocket.OPEN || d || (s.send(JSON.stringify(S)), Ze(We, S.kind === "announce", "sent"));
    }
    const p = "Couldn't reach AMS on " + i + ". Check the discovery command and the site's local network permission.", B = setTimeout(() => y(p), 2e4);
    n.addEventListener("abort", () => y("Local discovery stopped."), { once: !0 }), s.addEventListener("close", () => y(l ? "Local discovery disconnected." : p)), s.addEventListener("error", () => y(p)), s.addEventListener("message", async (S) => {
      if (!(d || typeof S.data != "string" || S.data.length > 65536))
        try {
          const F = JSON.parse(S.data);
          if (u)
            if (l) {
              if (F.from === e.id || !["announce", "offer", "answer", "candidate"].includes(F.kind) || F.kind !== "announce" && F.peer_id !== F.from) return;
              try {
                Re(F.from, 32);
              } catch {
                return;
              }
              Ze(We, F.kind === "announce", "received"), r(F);
            } else {
              if (F.ready !== We) throw new Error();
              clearTimeout(B), l = !0, a({
                announce: () => m({ kind: "announce" }),
                direct: ($, U, j) => m({ ...j, to: $, kind: U })
              });
            }
          else {
            Re(F.challenge, 32), u = !0;
            const $ = new TextEncoder().encode("allmystuff/local-discovery/v1|" + F.challenge + "|" + e.id), U = new Uint8Array(await crypto.subtle.sign("Ed25519", e.privateKey, $));
            d || s.send(JSON.stringify({ device: e.id, signature: Se(U) }));
          }
        } catch {
          l || y("AMS could not verify the local discovery connection.");
        }
    });
  });
}
function kr(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
function Ft(e, t = "") {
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
  const r = kr(e), o = e?.length, i = t !== void 0;
  if (!r || i && o !== t) {
    const s = n && `"${n}" `, a = i ? ` of length ${t}` : "", f = r ? `length=${o}` : `type=${typeof e}`, u = s + "expected Uint8Array" + a + ", got " + f;
    throw r ? new RangeError(u) : new TypeError(u);
  }
  return e;
}
function tn(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function xr(e, t) {
  Oe(e, void 0, "digestInto() output");
  const n = t.outputLen;
  if (e.length < n)
    throw new RangeError('"digestInto() output" expected to be of length >=' + n);
}
function kt(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function pt(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function ue(e, t) {
  return e << 32 - t | e >>> t;
}
const Fn = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", Sr = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Ot(e) {
  if (Oe(e), Fn)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += Sr[e[n]];
  return t;
}
const we = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
function nn(e) {
  if (e >= we._0 && e <= we._9)
    return e - we._0;
  if (e >= we.A && e <= we.F)
    return e - (we.A - 10);
  if (e >= we.a && e <= we.f)
    return e - (we.a - 10);
}
function On(e) {
  if (typeof e != "string")
    throw new TypeError("hex string expected, got " + typeof e);
  if (Fn)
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
    const s = nn(e.charCodeAt(i)), a = nn(e.charCodeAt(i + 1));
    if (s === void 0 || a === void 0) {
      const f = e[i] + e[i + 1];
      throw new RangeError('hex string expected, got non-hex character "' + f + '" at index ' + i);
    }
    r[o] = s * 16 + a;
  }
  return r;
}
function Rr(...e) {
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
function Ar(e, t = {}) {
  const n = (o, i) => e(i).update(o).digest(), r = e(void 0);
  return n.outputLen = r.outputLen, n.blockLen = r.blockLen, n.canXOF = r.canXOF, n.create = (o) => e(o), Object.assign(n, t), Object.freeze(n);
}
function Ln(e = 32) {
  Ft(e, "bytesLength");
  const t = typeof globalThis == "object" ? globalThis.crypto : null;
  if (typeof t?.getRandomValues != "function")
    throw new Error("crypto.getRandomValues must be defined");
  if (e > 65536)
    throw new RangeError(`"bytesLength" expected <= 65536, got ${e}`);
  return t.getRandomValues(new Uint8Array(e));
}
const Br = (e) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, e])
});
function Tr(e, t, n) {
  return e & t ^ ~e & n;
}
function Fr(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class Or {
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
    this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = o, this.buffer = new Uint8Array(t), this.view = pt(this.buffer);
  }
  update(t) {
    tn(this), Oe(t);
    const { view: n, buffer: r, blockLen: o } = this, i = t.length;
    for (let s = 0; s < i; ) {
      const a = Math.min(o - this.pos, i - s);
      if (a === o) {
        const f = pt(t);
        for (; o <= i - s; s += o)
          this.process(f, s);
        continue;
      }
      r.set(t.subarray(s, s + a), this.pos), this.pos += a, s += a, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    tn(this), xr(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: i } = this;
    let { pos: s } = this;
    n[s++] = 128, kt(this.buffer.subarray(s)), this.padOffset > o - s && (this.process(r, 0), s = 0);
    for (let d = s; d < o; d++)
      n[d] = 0;
    r.setBigUint64(o - 8, BigInt(this.length * 8), i), this.process(r, 0);
    const a = pt(t), f = this.outputLen;
    if (f % 4)
      throw new Error("_sha2: outputLen must be aligned to 32bit");
    const u = f / 4, l = this.get();
    if (u > l.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      a.setUint32(4 * d, l[d], i);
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
]), Lr = /* @__PURE__ */ Uint32Array.from([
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
class Cr extends Or {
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
    for (let d = 0; d < 16; d++, n += 4)
      ve[d] = t.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const y = ve[d - 15], m = ve[d - 2], p = ue(y, 7) ^ ue(y, 18) ^ y >>> 3, B = ue(m, 17) ^ ue(m, 19) ^ m >>> 10;
      ve[d] = B + ve[d - 7] + p + ve[d - 16] | 0;
    }
    let { A: r, B: o, C: i, D: s, E: a, F: f, G: u, H: l } = this;
    for (let d = 0; d < 64; d++) {
      const y = ue(a, 6) ^ ue(a, 11) ^ ue(a, 25), m = l + y + Tr(a, f, u) + Lr[d] + ve[d] | 0, B = (ue(r, 2) ^ ue(r, 13) ^ ue(r, 22)) + Fr(r, o, i) | 0;
      l = u, u = f, f = a, a = s + m | 0, s = i, i = o, o = r, r = m + B | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, i = i + this.C | 0, s = s + this.D | 0, a = a + this.E | 0, f = f + this.F | 0, u = u + this.G | 0, l = l + this.H | 0, this.set(r, o, i, s, a, f, u, l);
  }
  roundClean() {
    kt(ve);
  }
  destroy() {
    this.destroyed = !0, this.set(0, 0, 0, 0, 0, 0, 0, 0), kt(this.buffer);
  }
}
class Nr extends Cr {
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
const rn = /* @__PURE__ */ Ar(
  () => new Nr(),
  /* @__PURE__ */ Br(1)
);
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ae = (e, t, n) => Oe(e, t, n), Cn = Ft, Dr = Ot, Ye = (...e) => Rr(...e), Ir = (e) => On(e), Ge = /* @__PURE__ */ BigInt(0), xt = /* @__PURE__ */ BigInt(1);
function St(e, t = "") {
  if (typeof e != "boolean") {
    const n = t && `"${t}" `;
    throw new TypeError(n + "expected boolean, got type=" + typeof e);
  }
  return e;
}
function Lt(e) {
  if (typeof e == "bigint") {
    if (!He(e))
      throw new RangeError("positive bigint expected, got " + e);
  } else
    Cn(e);
  return e;
}
function Rt(e, t = "") {
  if (typeof e != "number") {
    const n = t && `"${t}" `;
    throw new TypeError(n + "expected number, got type=" + typeof e);
  }
  if (!Number.isSafeInteger(e)) {
    const n = t && `"${t}" `;
    throw new RangeError(n + "expected safe integer, got " + e);
  }
}
function Me(e) {
  const t = Lt(e).toString(16);
  return t.length & 1 ? "0" + t : t;
}
function Nn(e) {
  if (typeof e != "string")
    throw new TypeError("hex string expected, got " + typeof e);
  return e === "" ? Ge : BigInt("0x" + e);
}
function et(e) {
  return Nn(Ot(e));
}
function Dn(e) {
  return Nn(Ot(Ur(Oe(e)).reverse()));
}
function Ct(e, t) {
  if (Ft(t), t === 0)
    throw new RangeError("zero length");
  e = Lt(e);
  const n = e.toString(16);
  if (n.length > t * 2)
    throw new RangeError("number too large");
  return On(n.padStart(t * 2, "0"));
}
function In(e, t) {
  return Ct(e, t).reverse();
}
function Ur(e) {
  return Uint8Array.from(ae(e));
}
function Pr(e) {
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
function Mr(e, t, n) {
  return He(e) && He(t) && He(n) && t <= e && e < n;
}
function qr(e, t, n, r) {
  if (!Mr(t, n, r))
    throw new RangeError("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function Nt(e) {
  if (e < Ge)
    throw new Error("expected non-negative bigint, got " + e);
  let t;
  for (t = 0; e > Ge; e >>= xt, t += 1)
    ;
  return t;
}
const Un = (e) => (xt << BigInt(e)) - xt;
function Pn(e, t = {}, n = {}) {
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
const J = /* @__PURE__ */ BigInt(0), Y = /* @__PURE__ */ BigInt(1), Ae = /* @__PURE__ */ BigInt(2), Mn = /* @__PURE__ */ BigInt(3), qn = /* @__PURE__ */ BigInt(4), $n = /* @__PURE__ */ BigInt(5), $r = /* @__PURE__ */ BigInt(7), Wn = /* @__PURE__ */ BigInt(8), Wr = /* @__PURE__ */ BigInt(9), Vn = /* @__PURE__ */ BigInt(16);
function le(e, t) {
  if (t <= J)
    throw new Error("mod: expected positive modulus, got " + t);
  const n = e % t;
  return n >= J ? n : t + n;
}
function se(e, t, n) {
  if (t < J)
    throw new Error("pow2: expected non-negative exponent, got " + t);
  let r = e;
  for (; t-- > J; )
    r *= r, r %= n;
  return r;
}
function on(e, t) {
  if (e === J)
    throw new Error("invert: expected non-zero number");
  if (t <= J)
    throw new Error("invert: expected positive modulus, got " + t);
  let n = le(e, t), r = t, o = J, i = Y;
  for (; n !== J; ) {
    const a = r / n, f = r - n * a, u = o - i * a;
    r = n, n = f, o = i, i = u;
  }
  if (r !== Y)
    throw new Error("invert: does not exist");
  return le(o, t);
}
function Dt(e, t, n) {
  const r = e;
  if (!r.eql(r.sqr(t), n))
    throw new Error("Cannot find square root");
}
function zn(e, t) {
  const n = e, r = (n.ORDER + Y) / qn, o = n.pow(t, r);
  return Dt(n, o, t), o;
}
function Vr(e, t) {
  const n = e, r = (n.ORDER - $n) / Wn, o = n.mul(t, Ae), i = n.pow(o, r), s = n.mul(t, i), a = n.mul(n.mul(s, Ae), i), f = n.mul(s, n.sub(a, n.ONE));
  return Dt(n, f, t), f;
}
function zr(e) {
  const t = tt(e), n = Hn(e), r = n(t, t.neg(t.ONE)), o = n(t, r), i = n(t, t.neg(r)), s = (e + $r) / Vn;
  return ((a, f) => {
    const u = a;
    let l = u.pow(f, s), d = u.mul(l, r);
    const y = u.mul(l, o), m = u.mul(l, i), p = u.eql(u.sqr(d), f), B = u.eql(u.sqr(y), f);
    l = u.cmov(l, d, p), d = u.cmov(m, y, B);
    const S = u.eql(u.sqr(d), f), F = u.cmov(l, d, S);
    return Dt(u, F, f), F;
  });
}
function Hn(e) {
  if (e < Mn)
    throw new Error("sqrt is not defined for small field");
  let t = e - Y, n = 0;
  for (; t % Ae === J; )
    t /= Ae, n++;
  let r = Ae;
  const o = tt(e);
  for (; sn(o, r) === 1; )
    if (r++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (n === 1)
    return zn;
  let i = o.pow(r, t);
  const s = (t + Y) / Ae;
  return function(f, u) {
    const l = f;
    if (l.is0(u))
      return u;
    if (sn(l, u) !== 1)
      throw new Error("Cannot find square root");
    let d = n, y = l.mul(l.ONE, i), m = l.pow(u, t), p = l.pow(u, s);
    for (; !l.eql(m, l.ONE); ) {
      if (l.is0(m))
        return l.ZERO;
      let B = 1, S = l.sqr(m);
      for (; !l.eql(S, l.ONE); )
        if (B++, S = l.sqr(S), B === d)
          throw new Error("Cannot find square root");
      const F = Y << BigInt(d - B - 1), $ = l.pow(y, F);
      d = B, y = l.sqr($), m = l.mul(m, y), p = l.mul(p, $);
    }
    return p;
  };
}
function Hr(e) {
  return e % qn === Mn ? zn : e % Wn === $n ? Vr : e % Vn === Wr ? zr(e) : Hn(e);
}
const jr = [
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
function Zr(e) {
  const t = {
    ORDER: "bigint",
    BYTES: "number",
    BITS: "number"
  }, n = jr.reduce((r, o) => (r[o] = "function", r), t);
  if (Pn(e, n), Rt(e.BYTES, "BYTES"), Rt(e.BITS, "BITS"), e.BYTES < 1 || e.BITS < 1)
    throw new Error("invalid field: expected BYTES/BITS > 0");
  if (e.ORDER <= Y)
    throw new Error("invalid field: expected ORDER > 1, got " + e.ORDER);
  return e;
}
function Kr(e, t, n) {
  const r = e;
  if (n < J)
    throw new Error("invalid exponent, negatives unsupported");
  if (n === J)
    return r.ONE;
  if (n === Y)
    return t;
  let o = r.ONE, i = t;
  for (; n > J; )
    n & Y && (o = r.mul(o, i)), i = r.sqr(i), n >>= Y;
  return o;
}
function jn(e, t, n = !1) {
  const r = e, o = new Array(t.length).fill(n ? r.ZERO : void 0), i = t.reduce((a, f, u) => r.is0(f) ? a : (o[u] = a, r.mul(a, f)), r.ONE), s = r.inv(i);
  return t.reduceRight((a, f, u) => r.is0(f) ? a : (o[u] = r.mul(a, o[u]), r.mul(a, f)), s), o;
}
function sn(e, t) {
  const n = e, r = (n.ORDER - Y) / Ae, o = n.pow(t, r), i = n.eql(o, n.ONE), s = n.eql(o, n.ZERO), a = n.eql(o, n.neg(n.ONE));
  if (!i && !s && !a)
    throw new Error("invalid Legendre symbol result");
  return i ? 1 : s ? 0 : -1;
}
function Yr(e, t) {
  if (t !== void 0 && Cn(t), e <= J)
    throw new Error("invalid n length: expected positive n, got " + e);
  if (t !== void 0 && t < 1)
    throw new Error("invalid n length: expected positive bit length, got " + t);
  const n = Nt(e);
  if (t !== void 0 && t < n)
    throw new Error(`invalid n length: expected bit length (${n}) >= n.length (${t})`);
  const r = t !== void 0 ? t : n, o = Math.ceil(r / 8);
  return { nBitLength: r, nByteLength: o };
}
const an = /* @__PURE__ */ new WeakMap();
class Zn {
  ORDER;
  BITS;
  BYTES;
  isLE;
  ZERO = J;
  ONE = Y;
  _lengths;
  _mod;
  constructor(t, n = {}) {
    if (t <= Y)
      throw new Error("invalid field: expected ORDER > 1, got " + t);
    let r;
    this.isLE = !1, n != null && typeof n == "object" && (typeof n.BITS == "number" && (r = n.BITS), typeof n.sqrt == "function" && Object.defineProperty(this, "sqrt", { value: n.sqrt, enumerable: !0 }), typeof n.isLE == "boolean" && (this.isLE = n.isLE), n.allowedLengths && (this._lengths = Object.freeze(n.allowedLengths.slice())), typeof n.modFromBytes == "boolean" && (this._mod = n.modFromBytes));
    const { nBitLength: o, nByteLength: i } = Yr(t, r);
    if (i > 2048)
      throw new Error("invalid field: expected ORDER of <= 2048 bytes");
    this.ORDER = t, this.BITS = o, this.BYTES = i, Object.freeze(this);
  }
  create(t) {
    return le(t, this.ORDER);
  }
  isValid(t) {
    if (typeof t != "bigint")
      throw new TypeError("invalid field element: expected bigint, got " + typeof t);
    return J <= t && t < this.ORDER;
  }
  is0(t) {
    return t === J;
  }
  // is valid and invertible
  isValidNot0(t) {
    return !this.is0(t) && this.isValid(t);
  }
  isOdd(t) {
    return (t & Y) === Y;
  }
  neg(t) {
    return le(-t, this.ORDER);
  }
  eql(t, n) {
    return t === n;
  }
  sqr(t) {
    return le(t * t, this.ORDER);
  }
  add(t, n) {
    return le(t + n, this.ORDER);
  }
  sub(t, n) {
    return le(t - n, this.ORDER);
  }
  mul(t, n) {
    return le(t * n, this.ORDER);
  }
  pow(t, n) {
    return Kr(this, t, n);
  }
  div(t, n) {
    return le(t * on(n, this.ORDER), this.ORDER);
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
    return on(t, this.ORDER);
  }
  sqrt(t) {
    let n = an.get(this);
    return n || an.set(this, n = Hr(this.ORDER)), n(this, t);
  }
  toBytes(t) {
    return this.isLE ? In(t, this.BYTES) : Ct(t, this.BYTES);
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
    let f = i ? Dn(t) : et(t);
    if (a && (f = le(f, s)), !n && !this.isValid(f))
      throw new Error("invalid field element: outside of range 0..ORDER");
    return f;
  }
  // TODO: we don't need it here, move out to separate fn
  invertBatch(t) {
    return jn(this, t);
  }
  // We can't move this out because Fp6, Fp12 implement it
  // and it's unclear what to return in there.
  cmov(t, n, r) {
    return St(r, "condition"), r ? n : t;
  }
}
Object.freeze(Zn.prototype);
function tt(e, t = {}) {
  return new Zn(e, t);
}
function Kn(e) {
  if (typeof e != "bigint")
    throw new Error("field order must be bigint");
  if (e <= Y)
    throw new Error("field order must be greater than 1");
  const t = Nt(e - Y);
  return Math.ceil(t / 8);
}
function Gr(e) {
  const t = Kn(e);
  return t + Math.ceil(t / 2);
}
function Xr(e, t, n = !1) {
  ae(e);
  const r = e.length, o = Kn(t), i = Math.max(Gr(t), 16);
  if (r < i || r > 1024)
    throw new Error("expected " + i + "-1024 bytes of input, got " + r);
  const s = n ? Dn(e) : et(e), a = le(s, t - Y) + Y;
  return n ? In(a, o) : Ct(a, o);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Fe = /* @__PURE__ */ BigInt(0), Be = /* @__PURE__ */ BigInt(1);
function Xe(e, t) {
  const n = t.negate();
  return e ? n : t;
}
function cn(e, t) {
  const n = jn(e.Fp, t.map((r) => r.Z));
  return t.map((r, o) => e.fromAffine(r.toAffine(n[o])));
}
function Yn(e, t) {
  if (!Number.isSafeInteger(e) || e <= 0 || e > t)
    throw new Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function wt(e, t) {
  Yn(e, t);
  const n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), o = 2 ** e, i = Un(e), s = BigInt(e);
  return { windows: n, windowSize: r, mask: i, maxNumber: o, shiftBy: s };
}
function ln(e, t, n) {
  const { windowSize: r, mask: o, maxNumber: i, shiftBy: s } = n;
  let a = Number(e & o), f = e >> s;
  a > r && (a -= i, f += Be);
  const u = t * r, l = u + Math.abs(a) - 1, d = a === 0, y = a < 0, m = t % 2 !== 0;
  return { nextN: f, offset: l, isZero: d, isNeg: y, isNegF: m, offsetF: u };
}
const ht = /* @__PURE__ */ new WeakMap(), Gn = /* @__PURE__ */ new WeakMap();
function mt(e) {
  return Gn.get(e) || 1;
}
function fn(e) {
  if (e !== Fe)
    throw new Error("invalid wNAF");
}
class Jr {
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
      n & Be && (r = r.add(o)), o = o.double(), n >>= Be;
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
    const { windows: r, windowSize: o } = wt(n, this.bits), i = [];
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
    const s = wt(t, this.bits);
    for (let a = 0; a < s.windows; a++) {
      const { nextN: f, offset: u, isZero: l, isNeg: d, isNegF: y, offsetF: m } = ln(r, a, s);
      r = f, l ? i = i.add(Xe(y, n[m])) : o = o.add(Xe(d, n[u]));
    }
    return fn(r), { p: o, f: i };
  }
  /**
   * Implements unsafe EC multiplication using precomputed tables
   * and w-ary non-adjacent form.
   * @param acc - accumulator point to add result of multiplication
   * @returns point
   */
  wNAFUnsafe(t, n, r, o = this.ZERO) {
    const i = wt(t, this.bits);
    for (let s = 0; s < i.windows && r !== Fe; s++) {
      const { nextN: a, offset: f, isZero: u, isNeg: l } = ln(r, s, i);
      if (r = a, !u) {
        const d = n[f];
        o = o.add(l ? d.negate() : d);
      }
    }
    return fn(r), o;
  }
  getPrecomputes(t, n, r) {
    let o = ht.get(n);
    return o || (o = this.precomputeWindow(n, t), t !== 1 && (typeof r == "function" && (o = r(o)), ht.set(n, o))), o;
  }
  cached(t, n, r) {
    const o = mt(t);
    return this.wNAF(o, this.getPrecomputes(o, t, r), n);
  }
  unsafe(t, n, r, o) {
    const i = mt(t);
    return i === 1 ? this._unsafeLadder(t, n, o) : this.wNAFUnsafe(i, this.getPrecomputes(i, t, r), n, o);
  }
  // We calculate precomputes for elliptic curve point multiplication
  // using windowed method. This specifies window size and
  // stores precomputed values. Usually only base point would be precomputed.
  createCache(t, n) {
    Yn(n, this.bits), Gn.set(t, n), ht.delete(t);
  }
  hasCache(t) {
    return mt(t) !== 1;
  }
}
function Qr(e, t, n, r) {
  let o = t, i = e.ZERO, s = e.ZERO;
  for (; n > Fe || r > Fe; )
    n & Be && (i = i.add(o)), r & Be && (s = s.add(o)), o = o.double(), n >>= Be, r >>= Be;
  return { p1: i, p2: s };
}
function un(e, t, n) {
  if (t) {
    if (t.ORDER !== e)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return Zr(t), t;
  } else
    return tt(e, { isLE: n });
}
function eo(e, t, n = {}, r) {
  if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object")
    throw new Error(`expected valid ${e} CURVE object`);
  for (const f of ["p", "n", "h"]) {
    const u = t[f];
    if (!(typeof u == "bigint" && u > Fe))
      throw new Error(`CURVE.${f} must be positive bigint`);
  }
  const o = un(t.p, n.Fp, r), i = un(t.n, n.Fn, r), a = ["Gx", "Gy", "a", "b"];
  for (const f of a)
    if (!o.isValid(t[f]))
      throw new Error(`CURVE.${f} must be valid field element of CURVE.Fp`);
  return t = Object.freeze(Object.assign({}, t)), { CURVE: t, Fp: o, Fn: i };
}
function to(e, t) {
  return function(r) {
    const o = e(r);
    return { secretKey: o, publicKey: t(o) };
  };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const dn = (e, t) => (e + (e >= 0 ? t : -t) / oo) / t;
function no(e, t, n) {
  qr("scalar", e, xe, n);
  const [[r, o], [i, s]] = t, a = dn(s * e, n), f = dn(-o * e, n);
  let u = e - a * r - f * i, l = -a * o - f * s;
  const d = u < xe, y = l < xe;
  d && (u = -u), y && (l = -l);
  const m = Un(Math.ceil(Nt(n) / 2)) + Ne;
  if (u < xe || u >= m || l < xe || l >= m)
    throw new Error("splitScalar (endomorphism): failed for k");
  return { k1neg: d, k1: u, k2neg: y, k2: l };
}
class ro extends Error {
  constructor(t = "") {
    super(t);
  }
}
const he = {
  // asn.1 DER encoding utils
  Err: ro,
  // Basic building block is TLV (Tag-Length-Value)
  _tlv: {
    encode: (e, t) => {
      const { Err: n } = he;
      if (Rt(e, "tag"), e < 0 || e > 255)
        throw new n("tlv.encode: wrong tag");
      if (typeof t != "string")
        throw new TypeError('"data" expected string, got type=' + typeof t);
      if (t.length & 1)
        throw new n("tlv.encode: unpadded data");
      const r = t.length / 2, o = Me(r);
      if (o.length / 2 & 128)
        throw new n("tlv.encode: long form length too big");
      const i = r > 127 ? Me(o.length / 2 | 128) : "";
      return Me(e) + i + o + t;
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
      if (Lt(e), e < xe)
        throw new t("integer: negative integers are not allowed");
      let n = Me(e);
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
const xe = /* @__PURE__ */ BigInt(0), Ne = /* @__PURE__ */ BigInt(1), oo = /* @__PURE__ */ BigInt(2), qe = /* @__PURE__ */ BigInt(3), io = /* @__PURE__ */ BigInt(4);
function so(e, t = {}) {
  const n = eo("weierstrass", e, t), r = n.Fp, o = n.Fn;
  let i = n.CURVE;
  const { h: s, n: a } = i;
  Pn(t, {}, {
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
  const l = co(r, o);
  function d() {
    if (!r.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function y(H, g, E) {
    if (u && g.is0())
      return Uint8Array.of(0);
    const { x: T, y: k } = g.toAffine(), M = r.toBytes(T);
    if (St(E, "isCompressed"), E) {
      d();
      const P = !r.isOdd(k);
      return Ye(ao(P), M);
    } else
      return Ye(Uint8Array.of(4), M, r.toBytes(k));
  }
  function m(H) {
    ae(H, void 0, "Point");
    const { publicKey: g, publicKeyUncompressed: E } = l, T = H.length, k = H[0], M = H.subarray(1);
    if (u && T === 1 && k === 0)
      return { x: r.ZERO, y: r.ZERO };
    if (T === g && (k === 2 || k === 3)) {
      const P = r.fromBytes(M);
      if (!r.isValid(P))
        throw new Error("bad point: is not on curve, wrong x");
      const L = S(P);
      let A;
      try {
        A = r.sqrt(L);
      } catch (G) {
        const K = G instanceof Error ? ": " + G.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + K);
      }
      d();
      const C = r.isOdd(A);
      return (k & 1) === 1 !== C && (A = r.neg(A)), { x: P, y: A };
    } else if (T === E && k === 4) {
      const P = r.BYTES, L = r.fromBytes(M.subarray(0, P)), A = r.fromBytes(M.subarray(P, P * 2));
      if (!F(L, A))
        throw new Error("bad point: is not on curve");
      return { x: L, y: A };
    } else
      throw new Error(`bad point: got length ${T}, expected compressed=${g} or uncompressed=${E}`);
  }
  const p = t.toBytes === void 0 ? y : t.toBytes, B = t.fromBytes === void 0 ? m : t.fromBytes;
  function S(H) {
    const g = r.sqr(H), E = r.mul(g, H);
    return r.add(r.add(E, r.mul(H, i.a)), i.b);
  }
  function F(H, g) {
    const E = r.sqr(g), T = S(H);
    return r.eql(E, T);
  }
  if (!F(i.Gx, i.Gy))
    throw new Error("bad curve params: generator point");
  const $ = r.mul(r.pow(i.a, qe), io), U = r.mul(r.sqr(i.b), BigInt(27));
  if (r.is0(r.add($, U)))
    throw new Error("bad curve params: a or b");
  function j(H, g, E = !1) {
    if (!r.isValid(g) || E && r.is0(g))
      throw new Error(`bad point coordinate ${H}`);
    return g;
  }
  function V(H) {
    if (!(H instanceof _))
      throw new Error("Weierstrass Point expected");
  }
  function v(H) {
    if (!f || !f.basises)
      throw new Error("no endo");
    return no(H, f.basises, o.ORDER);
  }
  function R(H, g, E, T, k) {
    return E = new _(r.mul(E.X, H), E.Y, E.Z), g = Xe(T, g), E = Xe(k, E), g.add(E);
  }
  class _ {
    // base / generator point
    static BASE = new _(i.Gx, i.Gy, r.ONE);
    // zero / infinity / identity point
    static ZERO = new _(r.ZERO, r.ONE, r.ZERO);
    // 0, 1, 0
    // math field
    static Fp = r;
    // scalar field
    static Fn = o;
    X;
    Y;
    Z;
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(g, E, T) {
      this.X = j("x", g), this.Y = j("y", E, !0), this.Z = j("z", T), Object.freeze(this);
    }
    static CURVE() {
      return i;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(g) {
      const { x: E, y: T } = g || {};
      if (!g || !r.isValid(E) || !r.isValid(T))
        throw new Error("invalid affine point");
      if (g instanceof _)
        throw new Error("projective point not allowed");
      return r.is0(E) && r.is0(T) ? _.ZERO : new _(E, T, r.ONE);
    }
    static fromBytes(g) {
      const E = _.fromAffine(B(ae(g, void 0, "point")));
      return E.assertValidity(), E;
    }
    static fromHex(g) {
      return _.fromBytes(Ir(g));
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
    precompute(g = 8, E = !0) {
      return ce.createCache(this, g), E || this.multiply(qe), this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      const g = this;
      if (g.is0()) {
        if (t.allowInfinityPoint && r.is0(g.X) && r.eql(g.Y, r.ONE) && r.is0(g.Z))
          return;
        throw new Error("bad point: ZERO");
      }
      const { x: E, y: T } = g.toAffine();
      if (!r.isValid(E) || !r.isValid(T))
        throw new Error("bad point: x or y not field elements");
      if (!F(E, T))
        throw new Error("bad point: equation left != right");
      if (!g.isTorsionFree())
        throw new Error("bad point: not in prime-order subgroup");
    }
    hasEvenY() {
      const { y: g } = this.toAffine();
      if (!r.isOdd)
        throw new Error("Field doesn't support isOdd");
      return !r.isOdd(g);
    }
    /** Compare one point to another. */
    equals(g) {
      V(g);
      const { X: E, Y: T, Z: k } = this, { X: M, Y: P, Z: L } = g, A = r.eql(r.mul(E, L), r.mul(M, k)), C = r.eql(r.mul(T, L), r.mul(P, k));
      return A && C;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new _(this.X, r.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { a: g, b: E } = i, T = r.mul(E, qe), { X: k, Y: M, Z: P } = this;
      let L = r.ZERO, A = r.ZERO, C = r.ZERO, D = r.mul(k, k), G = r.mul(M, M), K = r.mul(P, P), q = r.mul(k, M);
      return q = r.add(q, q), C = r.mul(k, P), C = r.add(C, C), L = r.mul(g, C), A = r.mul(T, K), A = r.add(L, A), L = r.sub(G, A), A = r.add(G, A), A = r.mul(L, A), L = r.mul(q, L), C = r.mul(T, C), K = r.mul(g, K), q = r.sub(D, K), q = r.mul(g, q), q = r.add(q, C), C = r.add(D, D), D = r.add(C, D), D = r.add(D, K), D = r.mul(D, q), A = r.add(A, D), K = r.mul(M, P), K = r.add(K, K), D = r.mul(K, q), L = r.sub(L, D), C = r.mul(K, G), C = r.add(C, C), C = r.add(C, C), new _(L, A, C);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(g) {
      V(g);
      const { X: E, Y: T, Z: k } = this, { X: M, Y: P, Z: L } = g;
      let A = r.ZERO, C = r.ZERO, D = r.ZERO;
      const G = i.a, K = r.mul(i.b, qe);
      let q = r.mul(E, M), ne = r.mul(T, P), re = r.mul(k, L), pe = r.add(E, T), Z = r.add(M, P);
      pe = r.mul(pe, Z), Z = r.add(q, ne), pe = r.sub(pe, Z), Z = r.add(E, k);
      let oe = r.add(M, L);
      return Z = r.mul(Z, oe), oe = r.add(q, re), Z = r.sub(Z, oe), oe = r.add(T, k), A = r.add(P, L), oe = r.mul(oe, A), A = r.add(ne, re), oe = r.sub(oe, A), D = r.mul(G, Z), A = r.mul(K, re), D = r.add(A, D), A = r.sub(ne, D), D = r.add(ne, D), C = r.mul(A, D), ne = r.add(q, q), ne = r.add(ne, q), re = r.mul(G, re), Z = r.mul(K, Z), ne = r.add(ne, re), re = r.sub(q, re), re = r.mul(G, re), Z = r.add(Z, re), q = r.mul(ne, Z), C = r.add(C, q), q = r.mul(oe, Z), A = r.mul(pe, A), A = r.sub(A, q), q = r.mul(pe, ne), D = r.mul(oe, D), D = r.add(D, q), new _(A, C, D);
    }
    subtract(g) {
      return V(g), this.add(g.negate());
    }
    is0() {
      return this.equals(_.ZERO);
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
    multiply(g) {
      const { endo: E } = t;
      if (!o.isValidNot0(g))
        throw new RangeError("invalid scalar: out of range");
      let T, k;
      const M = (P) => ce.cached(this, P, (L) => cn(_, L));
      if (E) {
        const { k1neg: P, k1: L, k2neg: A, k2: C } = v(g), { p: D, f: G } = M(L), { p: K, f: q } = M(C);
        k = G.add(q), T = R(E.beta, D, K, P, A);
      } else {
        const { p: P, f: L } = M(g);
        T = P, k = L;
      }
      return cn(_, [T, k])[0];
    }
    /**
     * Non-constant-time multiplication. Uses double-and-add algorithm.
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(g) {
      const { endo: E } = t, T = this, k = g;
      if (!o.isValid(k))
        throw new RangeError("invalid scalar: out of range");
      if (k === xe || T.is0())
        return _.ZERO;
      if (k === Ne)
        return T;
      if (ce.hasCache(this))
        return this.multiply(k);
      if (E) {
        const { k1neg: M, k1: P, k2neg: L, k2: A } = v(k), { p1: C, p2: D } = Qr(_, T, P, A);
        return R(E.beta, C, D, M, L);
      } else
        return ce.unsafe(T, k);
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * (X, Y, Z) ∋ (x=X/Z, y=Y/Z).
     * @param invertedZ - Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(g) {
      const E = this;
      let T = g;
      const { X: k, Y: M, Z: P } = E;
      if (r.eql(P, r.ONE))
        return { x: k, y: M };
      const L = E.is0();
      T == null && (T = L ? r.ONE : r.inv(P));
      const A = r.mul(k, T), C = r.mul(M, T), D = r.mul(P, T);
      if (L)
        return { x: r.ZERO, y: r.ZERO };
      if (!r.eql(D, r.ONE))
        throw new Error("invZ was invalid");
      return { x: A, y: C };
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      const { isTorsionFree: g } = t;
      return s === Ne ? !0 : g ? g(_, this) : ce.unsafe(this, a).is0();
    }
    clearCofactor() {
      const { clearCofactor: g } = t;
      return s === Ne ? this : g ? g(_, this) : this.multiplyUnsafe(s);
    }
    isSmallOrder() {
      return s === Ne ? this.is0() : this.clearCofactor().is0();
    }
    toBytes(g = !0) {
      return St(g, "isCompressed"), this.assertValidity(), p(_, this, g);
    }
    toHex(g = !0) {
      return Dr(this.toBytes(g));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const z = o.BITS, ce = new Jr(_, t.endo ? Math.ceil(z / 2) : z);
  return z >= 8 && _.BASE.precompute(8), Object.freeze(_.prototype), Object.freeze(_), _;
}
function ao(e) {
  return Uint8Array.of(e ? 2 : 3);
}
function co(e, t) {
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
}, lo = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
    [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
  ]
}, fo = /* @__PURE__ */ BigInt(0), At = /* @__PURE__ */ BigInt(2);
function uo(e) {
  const t = nt.p, n = BigInt(3), r = BigInt(6), o = BigInt(11), i = BigInt(22), s = BigInt(23), a = BigInt(44), f = BigInt(88), u = e * e * e % t, l = u * u * e % t, d = se(l, n, t) * l % t, y = se(d, n, t) * l % t, m = se(y, At, t) * u % t, p = se(m, o, t) * m % t, B = se(p, i, t) * p % t, S = se(B, a, t) * B % t, F = se(S, f, t) * S % t, $ = se(F, a, t) * B % t, U = se($, n, t) * l % t, j = se(U, s, t) * p % t, V = se(j, r, t) * u % t, v = se(V, At, t);
  if (!Je.eql(Je.sqr(v), e))
    throw new Error("Cannot find square root");
  return v;
}
const Je = tt(nt.p, { sqrt: uo }), Le = /* @__PURE__ */ so(nt, {
  Fp: Je,
  endo: lo
}), pn = {};
function Qe(e, ...t) {
  let n = pn[e];
  if (n === void 0) {
    const r = rn(Pr(e));
    n = Ye(r, r), pn[e] = n;
  }
  return rn(Ye(n, ...t));
}
const rt = (e) => e.toBytes(!0).slice(1), ot = (e) => e % At === fo;
function Xn(e) {
  const { Fn: t, BASE: n } = Le, r = t.fromBytes(e), o = n.multiply(r);
  return { scalar: ot(o.y) ? r : t.neg(r), bytes: rt(o) };
}
function Jn(e) {
  const t = Je;
  if (!t.isValidNot0(e))
    throw new Error("invalid x: Fail if x ≥ p");
  const n = t.create(e * e), r = t.create(n * e + BigInt(7));
  let o = t.sqrt(r);
  ot(o) || (o = t.neg(o));
  const i = Le.fromAffine({ x: e, y: o });
  return i.assertValidity(), i;
}
const Te = et;
function Qn(...e) {
  return Le.Fn.create(Te(Qe("BIP0340/challenge", ...e)));
}
function wn(e) {
  return Xn(e).bytes;
}
function po(e, t, n = Ln(32)) {
  const { Fn: r, BASE: o } = Le, i = ae(e, void 0, "message"), { bytes: s, scalar: a } = Xn(t), f = ae(n, 32, "auxRand"), u = r.toBytes(a ^ Te(Qe("BIP0340/aux", f))), l = Qe("BIP0340/nonce", u, s, i), d = r.create(Te(l));
  if (d === 0n)
    throw new Error("sign failed: k is zero");
  const y = o.multiply(d), m = ot(y.y) ? d : r.neg(d), p = rt(y), B = Qn(p, s, i), S = new Uint8Array(64);
  if (S.set(p, 0), S.set(r.toBytes(r.create(m + B * a)), 32), !er(S, i, s))
    throw new Error("sign: Invalid signature produced");
  return S;
}
function er(e, t, n) {
  const { Fp: r, Fn: o, BASE: i } = Le, s = ae(e, 64, "signature"), a = ae(t, void 0, "message"), f = ae(n, 32, "publicKey");
  try {
    const u = Jn(Te(f)), l = Te(s.subarray(0, 32));
    if (!r.isValidNot0(l))
      return !1;
    const d = Te(s.subarray(32, 64));
    if (!o.isValidNot0(d))
      return !1;
    const y = Qn(o.toBytes(l), rt(u), a), m = i.multiplyUnsafe(d).add(u.multiplyUnsafe(o.neg(y))), { x: p, y: B } = m.toAffine();
    return !(m.is0() || !ot(B) || p !== l);
  } catch {
    return !1;
  }
}
const $e = /* @__PURE__ */ (() => {
  const n = (r) => (r = r === void 0 ? Ln(48) : r, Xr(r, nt.n));
  return Object.freeze({
    keygen: to(n, wn),
    getPublicKey: wn,
    sign: po,
    verify: er,
    Point: Le,
    utils: Object.freeze({
      randomSecretKey: n,
      taggedHash: Qe,
      lift_x: Jn,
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
})(), yt = 1077, gt = 21077, hn = 120, wo = 65536;
function Ce(e) {
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function mn(e, t) {
  if (typeof e != "string" || e.length !== t * 2 || !/^[a-f0-9]+$/.test(e))
    throw new Error("Invalid Nostr event key or signature.");
  return Uint8Array.from(e.match(/../g), (n) => parseInt(n, 16));
}
function yn({ pubkey: e, created_at: t, kind: n, tags: r, content: o }) {
  return Tt(JSON.stringify([0, e, t, n, r, o]));
}
async function ho({ mesh: e, relay: t, deviceId: n, signal: r, onMessage: o, onClose: i, discoveryOnly: s = !1 }) {
  const a = Ce(await Tt("myownmesh-cloud-mesh-v1:" + e));
  r.throwIfAborted();
  const f = $e.utils.randomSecretKey(), u = Ce($e.getPublicKey(f)), l = new WebSocket(t), d = /* @__PURE__ */ new Set();
  let y = Promise.resolve(), m = Promise.resolve(), p = !1;
  function B(S, F, $ = {}) {
    return m = m.then(async () => {
      if (r.aborted || l.readyState !== WebSocket.OPEN) return;
      const U = S === "announce", j = [["r", a]];
      F && j.push(["p", F]);
      const V = {
        pubkey: u,
        created_at: Math.floor(Date.now() / 1e3),
        kind: U ? yt : gt,
        tags: j,
        content: JSON.stringify({ from: n, to: F, peer_id: n, kind: S, ...$ })
      }, v = await yn(V);
      !r.aborted && l.readyState === WebSocket.OPEN && (Ze(e, U, "sent"), l.send(JSON.stringify(["EVENT", {
        ...V,
        id: Ce(v),
        sig: Ce($e.sign(v, f))
      }])));
    }).catch(() => i("Couldn't send to the venue.")), m;
  }
  return l.addEventListener("message", (S) => {
    typeof S.data != "string" || S.data.length > wo || (y = y.then(async () => {
      if (r.aborted) return;
      const [F, $, U] = JSON.parse(S.data), j = $ === "presence" && U?.kind === yt, V = $ === "negotiation" && U?.kind === gt;
      if (F !== "EVENT" || !j && !V || U.pubkey === u || d.has(U.id) || !Array.isArray(U.tags) || !U.tags.some((_) => _[0] === "r" && _[1] === a) || !Number.isInteger(U.created_at) || Math.abs(Date.now() / 1e3 - U.created_at) > hn) return;
      const v = JSON.parse(U.content);
      if (v.peer_id !== v.from || v.from === n || (j ? v.kind !== "announce" || v.to != null : !["offer", "answer", "candidate"].includes(v.kind) || v.to !== n)) return;
      const R = await yn(U);
      U.id !== Ce(R) || !$e.verify(mn(U.sig, 64), R, mn(U.pubkey, 32)) || (d.add(U.id), d.size > 256 && d.delete(d.values().next().value), r.aborted || (Ze(e, j, "received"), o(v)));
    }).catch(() => {
    }));
  }), r.addEventListener("abort", () => l.close(), { once: !0 }), await new Promise((S, F) => {
    const $ = setTimeout(() => {
      F(new Error("The venue did not respond within 10 seconds.")), l.close();
    }, 1e4);
    l.addEventListener("open", () => {
      if (clearTimeout($), r.aborted) {
        F(r.reason);
        return;
      }
      const U = Math.floor(Date.now() / 1e3) - hn;
      l.send(JSON.stringify(["REQ", "presence", {
        kinds: [yt],
        "#r": [a],
        since: U,
        limit: s ? 512 : 32
      }])), s || l.send(JSON.stringify(["REQ", "negotiation", {
        kinds: [gt],
        "#r": [a],
        "#p": [n],
        since: U
      }])), p = !0, S();
    }, { once: !0 }), l.addEventListener("close", () => {
      f.fill(0), clearTimeout($), p ? r.aborted || i("The venue disconnected.") : F(new Error("Couldn't open the venue. Check its address and TLS certificate."));
    }, { once: !0 });
  }), {
    announce: () => B("announce", null, { caps: ["ptag"] }),
    direct: (S, F, $) => B(F, S, $)
  };
}
const gn = Sn, mo = [
  { urls: Rn },
  { urls: An, username: Bn, credential: Tn }
], yo = 12, go = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function af(e, t) {
  const n = e.trim().toLowerCase();
  if (n === We) throw new Error("Use Find local devices to join the Local mesh.");
  if (!/^[a-z0-9_-]{3,64}$/.test(n))
    throw new Error("Use 3 to 64 letters, numbers, hyphens, or underscores for the mesh name.");
  let r;
  try {
    r = new URL(t.trim() || gn);
  } catch {
    throw new Error("Enter a valid venue WebSocket URL.");
  }
  const o = ["localhost", "127.0.0.1", "[::1]"].includes(r.hostname);
  if (r.protocol !== "wss:" && !(o && r.protocol === "ws:") || r.username || r.password || r.search || r.hash)
    throw new Error("Use a wss:// venue URL. Local test venues can use ws://.");
  const i = r.href === gn + "/" ? mo : [];
  return { mesh: n, relay: r.href, iceServers: i };
}
function cf(e, t, { onStatus: n, onDevices: r, onLatency: o, onChannel: i, onMeshFrame: s }, { targetPeer: a, mode: f, allowPeer: u, denial: l, local: d, directPeers: y } = {}) {
  const m = new AbortController(), p = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new Map(), S = { ...t };
  ir(S.displayId, () => {
    for (const v of p.values()) v.publishPresence();
  }, m.signal);
  let F, $, U;
  function j(v = "Disconnected") {
    if (!m.signal.aborted) {
      m.abort(), clearInterval($), clearTimeout(U);
      for (const R of p.values()) R.close(!0);
      n("idle", v), r([]);
    }
  }
  function V(v) {
    const R = v.from;
    if (f === "announce" || f === "answer" && v.kind === "announce" || a && R !== a || u && !u(R)) return;
    let _ = p.get(R);
    if (_?.supersededBy(v) && (_.close(), _ = void 0), !_) {
      if (p.size >= yo || !["announce", "offer", "candidate"].includes(v.kind)) return;
      try {
        Re(R, 32);
      } catch {
        return;
      }
      _ = _r({
        mesh: e.mesh,
        identity: S,
        boot: go,
        peerId: R,
        iceServers: e.iceServers,
        initiate: !!(a || y?.includes(R)),
        governance: !!s,
        denial: l,
        direct: (z, ce) => F.direct(R, z, ce),
        onLatency: o,
        onDevice: (z) => {
          m.signal.aborted || (B.set(R, z), r(Array.from(B.values())));
        },
        onChannel: i,
        onMeshFrame: s,
        onClose: () => {
          p.delete(R), B.delete(R) && (r(Array.from(B.values())), s && !m.signal.aborted && (!u || u(R)) && !U && (U = setTimeout(() => {
            U = void 0, F?.announce();
          }, 2e3)));
        }
      }), p.set(R, _);
    }
    _.handle(v);
  }
  return n("connecting", "Opening the venue…"), xn().then(() => {
    if (!m.signal.aborted)
      return d ? Er({
        identity: t,
        nearby: d === "nearby",
        signal: m.signal,
        onMessage: V,
        onClose: j
      }) : ho({
        ...e,
        deviceId: t.id,
        signal: m.signal,
        onMessage: V,
        onClose: j,
        discoveryOnly: f === "announce"
      });
  }).then((v) => {
    if (!(!v || m.signal.aborted))
      if (F = v, n("joined", "Joined " + e.mesh), y) {
        const R = () => {
          for (const _ of y) p.has(_) || V({ kind: "announce", from: _ });
        };
        R(), y.length && ($ = setInterval(R, 3e4));
      } else a || (F.announce(), $ = setInterval(() => void F.announce(), 3e4));
  }).catch((v) => j(v.message)), {
    close: j,
    rename(v) {
      if (!(m.signal.aborted || v === S.name)) {
        S.name = v;
        for (const R of p.values()) R.publishPresence();
      }
    },
    setProfile(v) {
      if (!(m.signal.aborted || Object.keys(v).every((R) => S[R] === v[R]))) {
        Object.assign(S, v);
        for (const R of p.values()) R.publishPresence();
      }
    },
    prunePeers(v) {
      for (const [R, _] of p)
        v(R) || _.close(!0);
    },
    sendMeshFrame(v, R) {
      return p.get(v)?.sendMeshFrame(R) ?? !1;
    },
    publishPresence(v, R) {
      p.get(v)?.publishPresence(R);
    },
    hasPeer(v) {
      return !m.signal.aborted && B.has(v);
    },
    isBrowser(v) {
      return B.get(v)?.runtime === "browser";
    },
    callSender(v, R) {
      return p.get(v)?.callSender(R);
    },
    receiver(v, R, _) {
      return p.get(v.split("-")[0])?.receiver(R, _);
    },
    canSendMedia(v) {
      return p.get(v)?.canSendMedia() ?? !1;
    },
    sendChannel(v, R, _) {
      return p.get(v.split("-")[0])?.sendChannel(R, _) ?? !1;
    },
    reconnectPeer(v) {
      const R = p.get(v);
      return !R || !F || m.signal.aborted ? !1 : (R.close(!0), y ? y.includes(v) && V({ kind: "announce", from: v }) : F.announce(), !0);
    },
    probe(v) {
      return p.get(v)?.ping() ?? Promise.reject(new Error("The device is offline."));
    }
  };
}
const Ie = "mesh-history", bo = 128;
function _e({ mesh: e, relay: t }) {
  return JSON.stringify([t, e]);
}
async function Bt() {
  const e = await de("readonly", (n) => n.get(Ie));
  if (e) return { ...e, enabled: It(e) };
  const t = await de("readonly", (n) => n.get("last-mesh"));
  return { active: null, enabled: [], last: t, meshes: t ? [t] : [] };
}
function It(e) {
  return e.enabled ?? (e.active ? [e.active] : []);
}
async function lf({ mesh: e, relay: t, iceServers: n, relays: r }, o) {
  const i = { mesh: e, relay: t, iceServers: n, relays: r }, s = await Bt();
  let a;
  return await de("readwrite", (f) => {
    const u = f.get(Ie);
    return u.onsuccess = () => {
      const l = u.result ?? s, d = _e(i), y = It(l).filter((m) => _e(m) !== d);
      o && y.unshift(i), a = {
        enabled: y,
        active: y[0] ?? null,
        last: i,
        meshes: [i, ...l.meshes.filter((m) => _e(m) !== d)]
      }, f.put(a, Ie);
    }, u;
  }), a;
}
async function ff(e) {
  const t = await Bt(), n = _e(e);
  return await de("readwrite", (r) => {
    const o = r.get(Ie);
    return o.onsuccess = () => {
      const i = o.result ?? t, s = i.meshes.filter((l) => _e(l) !== n), a = It(i).filter((l) => _e(l) !== n), f = a[0] ?? null, u = i.last && _e(i.last) !== n ? i.last : s[0];
      r.put({ enabled: a, active: f, last: u, meshes: s }, Ie), r.delete(it(e));
    }, o;
  }), Bt();
}
function it(e) {
  return ["mesh-roster", _e(e)];
}
async function uf(e) {
  return await de("readonly", (t) => t.get(it(e))) ?? [];
}
function vo(e, t) {
  const n = [];
  for (const r of t)
    JSON.stringify(e.get(r.id)) !== JSON.stringify(r) && (e.delete(r.id), e.set(r.id, r), n.push(r));
  for (const r of e.keys()) {
    if (e.size <= bo) break;
    e.delete(r);
  }
  return n;
}
function df(e, t) {
  const n = it(e);
  return de("readwrite", (r) => {
    const o = r.get(n);
    return o.onsuccess = () => {
      const i = new Map((o.result ?? []).map((s) => [s.id, s]));
      vo(i, t), r.put(Array.from(i.values()), n);
    }, o;
  });
}
function pf(e, t) {
  const n = it(e);
  return de("readwrite", (r) => {
    const o = r.get(n);
    return o.onsuccess = () => r.put((o.result ?? []).filter((i) => i.id !== t), n), o;
  });
}
export {
  Yc as $,
  Ic as A,
  Pc as B,
  Oo as C,
  Fo as D,
  Ma as E,
  Ia as F,
  Ua as G,
  Pa as H,
  Na as I,
  Ca as J,
  oc as K,
  We as L,
  Sn as M,
  cc as N,
  Qc as O,
  Yo as P,
  fc as Q,
  wc as R,
  wa as S,
  sa as T,
  aa as U,
  la as V,
  ua as W,
  da as X,
  pa as Y,
  ca as Z,
  _l as _,
  Re as a,
  Hc as a$,
  vl as a0,
  ef as a1,
  tf as a2,
  bl as a3,
  fa as a4,
  nc as a5,
  rc as a6,
  ic as a7,
  qc as a8,
  Ba as a9,
  Yi as aA,
  Cs as aB,
  Is as aC,
  Ns as aD,
  Qi as aE,
  Mc as aF,
  Sa as aG,
  qs as aH,
  Zs as aI,
  Ys as aJ,
  us as aK,
  ls as aL,
  fs as aM,
  es as aN,
  ts as aO,
  is as aP,
  os as aQ,
  Qs as aR,
  as as aS,
  cs as aT,
  Bo as aU,
  xa as aV,
  $c as aW,
  Wc as aX,
  jc as aY,
  Vc as aZ,
  zc as a_,
  Bs as aa,
  Ts as ab,
  Fs as ac,
  Ql as ad,
  Gl as ae,
  bn as af,
  Vi as ag,
  rs as ah,
  _o as ai,
  Eo as aj,
  Lo as ak,
  Co as al,
  ko as am,
  xo as an,
  Ho as ao,
  To as ap,
  ss as aq,
  _a as ar,
  ji as as,
  Ji as at,
  bc as au,
  No as av,
  Os as aw,
  Ls as ax,
  Wi as ay,
  Zi as az,
  af as b,
  Po as b$,
  Ro as b0,
  So as b1,
  Ao as b2,
  Ha as b3,
  Ko as b4,
  Zo as b5,
  xs as b6,
  Ss as b7,
  Rs as b8,
  As as b9,
  Zl as bA,
  Kl as bB,
  vs as bC,
  Yl as bD,
  zl as bE,
  Xl as bF,
  Jl as bG,
  ac as bH,
  sc as bI,
  Ec as bJ,
  Ja as bK,
  Ka as bL,
  Qa as bM,
  Za as bN,
  ja as bO,
  ec as bP,
  tc as bQ,
  Ya as bR,
  Ga as bS,
  Xa as bT,
  Aa as bU,
  Ta as bV,
  gs as bW,
  Fa as bX,
  Oa as bY,
  Gc as bZ,
  Xc as b_,
  La as ba,
  Zc as bb,
  Kc as bc,
  ds as bd,
  Es as be,
  ks as bf,
  _s as bg,
  lc as bh,
  uc as bi,
  pc as bj,
  ga as bk,
  ba as bl,
  va as bm,
  ha as bn,
  ya as bo,
  ia as bp,
  ra as bq,
  ta as br,
  ma as bs,
  El as bt,
  xl as bu,
  kl as bv,
  Vl as bw,
  rf as bx,
  Hl as by,
  jl as bz,
  Ot as c,
  Ui as c$,
  el as c0,
  tl as c1,
  nl as c2,
  rl as c3,
  il as c4,
  sl as c5,
  al as c6,
  cl as c7,
  ll as c8,
  fl as c9,
  Al as cA,
  Da as cB,
  jo as cC,
  na as cD,
  Do as cE,
  Uo as cF,
  Mo as cG,
  Io as cH,
  mc as cI,
  Us as cJ,
  yc as cK,
  hc as cL,
  Ea as cM,
  Ra as cN,
  $i as cO,
  Wa as cP,
  Va as cQ,
  qi as cR,
  qa as cS,
  $a as cT,
  Ci as cU,
  Ti as cV,
  Fi as cW,
  vi as cX,
  Li as cY,
  Oi as cZ,
  Ii as c_,
  ul as ca,
  dl as cb,
  pl as cc,
  wl as cd,
  yl as ce,
  gl as cf,
  ol as cg,
  ms as ch,
  ys as ci,
  bs as cj,
  hs as ck,
  ps as cl,
  ws as cm,
  Jc as cn,
  W as co,
  Uc as cp,
  Ol as cq,
  Cl as cr,
  Ll as cs,
  Bl as ct,
  Fl as cu,
  Tl as cv,
  ql as cw,
  $l as cx,
  Rl as cy,
  Sl as cz,
  qo as d,
  Ai as d$,
  ml as d0,
  hl as d1,
  Ki as d2,
  gc as d3,
  Ds as d4,
  Xi as d5,
  Ps as d6,
  Gi as d7,
  zi as d8,
  vc as d9,
  ui as dA,
  gi as dB,
  bi as dC,
  ri as dD,
  mi as dE,
  ti as dF,
  Si as dG,
  Jo as dH,
  Qo as dI,
  di as dJ,
  pi as dK,
  li as dL,
  fi as dM,
  Pi as dN,
  Ni as dO,
  ei as dP,
  ci as dQ,
  si as dR,
  wi as dS,
  Xs as dT,
  ii as dU,
  oi as dV,
  hi as dW,
  Ri as dX,
  ai as dY,
  Bi as dZ,
  yi as d_,
  Fc as da,
  Sc as db,
  Rc as dc,
  za as dd,
  _c as de,
  Cc as df,
  Dc as dg,
  Ms as dh,
  Nc as di,
  kc as dj,
  xc as dk,
  Tc as dl,
  Bc as dm,
  Lc as dn,
  Oc as dp,
  Ac as dq,
  Go as dr,
  ns as ds,
  _i as dt,
  Ei as du,
  xi as dv,
  ki as dw,
  Mi as dx,
  Xo as dy,
  Di as dz,
  vn as e,
  oa as e0,
  ni as e1,
  Il as e2,
  Dl as e3,
  Nl as e4,
  Ul as e5,
  Pl as e6,
  Ml as e7,
  Hs as e8,
  Ks as e9,
  js as ea,
  zs as eb,
  Vs as ec,
  ka as ed,
  Ws as ee,
  Wl as ef,
  xn as eg,
  Bt as eh,
  sf as ei,
  Vo as ej,
  ff as ek,
  $o as el,
  gr as em,
  of as en,
  zo as eo,
  lf as ep,
  Hi as eq,
  ea as er,
  fr as es,
  Wo as et,
  Zt as eu,
  _e as f,
  pf as g,
  Tn as h,
  Bn as i,
  cf as j,
  An as k,
  uf as l,
  vo as m,
  Rn as n,
  ho as o,
  nf as p,
  c as q,
  df as r,
  rn as s,
  ur as t,
  de as u,
  $s as v,
  Gs as w,
  Js as x,
  dc as y,
  wr as z
};

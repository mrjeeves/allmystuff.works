const Yn = "0.4.7", me = () => ({ received: 0, sent: 0 }), Ee = /* @__PURE__ */ new Map(), wt = /* @__PURE__ */ new Set(), Vt = 12e4;
let ce = { status: "idle" }, at = 0, Wt;
function ht(e) {
  return {
    config_id: e,
    network_id: e,
    label: e,
    totals: {
      app: me(),
      app_frames: me(),
      control: me(),
      keepalive: me(),
      gossip: me(),
      other: me(),
      presence: me(),
      negotiation: me()
    }
  };
}
function _e(e, t, n, r) {
  const o = /^cec-/.test(e) ? "Support" : e.startsWith("amsclaim-") ? "Claiming" : e;
  let i = Ee.get(o);
  if (i || (Ee.size >= 128 && Ee.delete(Ee.keys().next().value), i = ht(o), Ee.set(o, i)), i.totals[t][n] += r, ce.status === "running" && Date.now() < ce.endsAt) {
    let s = ce.meshes.find((a) => a.config_id === o);
    s || (s = ht(o), ce.meshes.push(s)), s.totals[t][n] += r;
  }
}
function je(e, t, n) {
  _e(e, t ? "presence" : "negotiation", n, 1);
}
function $t(e, t, n, r) {
  switch (t.kind) {
    case "channel":
    case "rpc":
    case "rpc_response":
    case "ack":
      _e(e, "app", n, r), _e(e, "app_frames", n, 1);
      break;
    case "ping":
    case "pong":
      _e(e, "keepalive", n, r);
      break;
    case "roster_entries":
    case "roster_summary":
    case "roster_request":
    case "network_state":
      _e(e, "gossip", n, r);
      break;
    case "hello":
    case "approve":
    case "auth_response":
    case "capabilities_update":
      _e(e, "control", n, r);
      break;
    default:
      _e(e, "other", n, r);
  }
}
function Kn() {
  const e = structuredClone(ce);
  for (const t of wt) t(e);
  return e;
}
function Gn(e) {
  return e === "start" && ce.status !== "running" && (at = Date.now(), ce = { status: "running", partial: !1, endsAt: at + Vt, meshes: [] }, Wt = setInterval(() => Gn(), 3e3)), ce.status === "running" && (e === "stop" || Date.now() >= ce.endsAt) && (clearInterval(Wt), ce = { status: "complete", partial: !1, elapsedMs: Math.min(Vt, Date.now() - at), meshes: ce.meshes }), Kn();
}
function uo(e) {
  return wt.add(e), () => {
    wt.delete(e);
  };
}
function fo(e, t) {
  const n = new Map(e.map((s) => [s.network_id, s])), r = /* @__PURE__ */ new Set([...n.keys(), ...Ee.keys()]), o = Array.from(r, (s) => {
    const a = Ee.get(s) ?? ht(s), l = {};
    for (const u of ["app", "control", "keepalive", "gossip", "other"])
      l[`${u}_rx`] = { bytes: a.totals[u].received }, l[`${u}_tx`] = { bytes: a.totals[u].sent };
    const f = n.get(s);
    return { config_id: s, network_id: s, label: f?.label ?? a.label, traffic: l };
  }), i = Date.now();
  return { time: i, sampledAt: i, intervalMs: t, networks: o, sample: null };
}
const dn = "allmystuff", po = "terminal", wo = "files", ho = "camera", mo = "sites", yo = "kvm", go = "kvm_host_power", bo = "device-support-v1";
function vo(e) {
  return e.scheme === "http" || e.scheme === "https";
}
function _o(e) {
  return Number.parseInt(e.slice(e.lastIndexOf(":") + 1), 10) || 0;
}
function Eo(e) {
  return e.kind === "this" || e.app === !0;
}
const We = "allmystuff-local-claim-v1";
function ko(e) {
  return e.label?.trim() || e.network_id?.trim() || e.config_id || "";
}
const xo = "rooms";
function So(e) {
  const t = e.hostname?.trim();
  return t && t !== e.label ? `${e.label} (${t})` : e.label;
}
const pn = {
  audio: { label: "Audio", color: "var(--m-audio)", icon: "🎙" },
  video: { label: "Video", color: "var(--m-video)", icon: "🎬" },
  display: { label: "Screen", color: "var(--m-display)", icon: "🖥" },
  input: { label: "Controls", color: "var(--m-input)", icon: "⌨️" },
  storage: { label: "Files", color: "var(--m-storage)", icon: "🗂" },
  clipboard: { label: "Clipboard", color: "var(--m-clipboard)", icon: "📋" },
  generic: { label: "Data", color: "var(--m-data)", icon: "📦" }
};
function Ro(e) {
  return pn[e].color;
}
function Ao(e, t) {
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
  }[e] ?? pn[t].icon;
}
function To(e) {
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
function Xn(e, t) {
  const n = (i) => {
    const s = i.indexOf("-"), a = (s >= 0 ? i.slice(0, s) : i).split(".").slice(0, 3).map((l) => Number.parseInt(l, 10) || 0);
    for (; a.length < 3; ) a.push(0);
    return { core: a, pre: s >= 0 ? i.slice(s + 1) : "" };
  }, r = n(e), o = n(t);
  for (let i = 0; i < 3; i += 1)
    if (r.core[i] !== o.core[i]) return r.core[i] < o.core[i] ? -1 : 1;
  return r.pre === o.pre ? 0 : r.pre === "" ? 1 : o.pre === "" || r.pre < o.pre ? -1 : 1;
}
function Bo(e, t) {
  return !e || !t ? !1 : Xn(e, t) < 0;
}
function Fo(e) {
  if (!e) return "0 B";
  const t = ["B", "KB", "MB", "GB", "TB", "PB"];
  let n = e, r = 0;
  for (; n >= 1024 && r < t.length - 1; )
    n /= 1024, r += 1;
  return `${n >= 100 || r === 0 ? Math.round(n) : n.toFixed(1)} ${t[r]}`;
}
const Jn = "allmystuff-browser", mt = "identity", He = "current", yt = "abcdefghijklmnopqrstuvwxyz234567";
function Re(e) {
  let t = 0, n = 0, r = "";
  for (const o of e)
    for (n = n << 8 | o, t += 8; t >= 5; )
      t -= 5, r += yt[n >>> t & 31];
  return t && (r += yt[n << 5 - t & 31]), r;
}
function Ae(e, t) {
  if (typeof e != "string" || e.length !== Math.ceil(t * 8 / 5))
    throw new Error("Invalid MyOwnMesh key.");
  const n = new Uint8Array(t);
  let r = 0, o = 0, i = 0;
  for (const s of e) {
    const a = yt.indexOf(s);
    if (a < 0) throw new Error("Invalid MyOwnMesh key.");
    o = o << 5 | a, r += 5, r >= 8 && (r -= 8, n[i++] = o >>> r & 255);
  }
  if (Re(n) !== e) throw new Error("Invalid MyOwnMesh key.");
  return n;
}
async function St(e) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e)));
}
function Qn() {
  return new Promise((e, t) => {
    const n = indexedDB.open(Jn, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(mt), n.onerror = () => t(n.error), n.onsuccess = () => e(n.result);
  });
}
async function fe(e, t) {
  const n = await Qn();
  try {
    return await new Promise((r, o) => {
      const i = n.transaction(mt, e), s = t(i.objectStore(mt));
      i.oncomplete = () => r(s.result), i.onabort = () => o(s.error ?? i.error);
    });
  } finally {
    n.close();
  }
}
function zt() {
  return fe("readonly", (e) => e.get(He));
}
async function Oo(e) {
  const t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey)), n = Re(t), r = await St(n), o = Array.from(r.subarray(0, 3), (i) => i.toString(16).padStart(2, "0")).join("").slice(0, 5).toUpperCase();
  return { name: e.name, id: n, displayId: n + "-" + o };
}
function Lo(e, { keepSuggested: t = !1 } = {}) {
  const n = e.trim();
  if (!n || n.length > 64) throw new Error("Enter a device name of up to 64 characters.");
  return fe("readwrite", (r) => {
    const o = r.get(He);
    return o.addEventListener("success", () => {
      const i = o.result;
      !i || t && !i.suggested || r.put({ ...i, name: n, suggested: !1 }, He);
    }), o;
  }).then((r) => {
    if (!r) throw new Error("Create a browser device first.");
    return t && !r.suggested ? r : { ...r, name: n, suggested: !1 };
  });
}
async function Co(e, { suggested: t = !1 } = {}) {
  const n = await zt();
  if (n) return n;
  const { publicKey: r, privateKey: o } = await crypto.subtle.generateKey("Ed25519", !0, ["sign", "verify"]), i = { name: e, publicKey: r, privateKey: o, suggested: t };
  try {
    return await fe("readwrite", (s) => s.add(i, He)), i;
  } catch (s) {
    if (s?.name !== "ConstraintError") throw s;
    const a = await zt();
    if (!a) throw s;
    return a;
  }
}
let $e;
function No(e) {
  $e = e;
}
function W(e) {
  return $e && Object.hasOwn($e, e) ? $e[e] : void 0;
}
const wn = "allmystuff/presence/v1", er = {
  tags: [dn],
  extra: { runtime: "browser" }
};
let Me, hn;
function tr() {
  return Me || (Me = import(new URL(
    /* @vite-ignore */
    "./ams-browser-core.js",
    import.meta.url
  ).href).then(async (t) => (await t.default(), hn = t.browser_profile, t)).catch((t) => {
    throw Me = void 0, t;
  })), Me;
}
function nr(e, t) {
  const n = hn?.(e.displayId, e.name, t, Date.now(), JSON.stringify({
    capabilities: e.capabilities ?? [],
    claimable: e.claimable ?? !1,
    owner: e.owner,
    fleet_id: e.fleetId,
    fleet_name: e.fleetName
  }));
  if (!n) throw new Error("Could not generate the browser device profile.");
  return { kind: "channel", channel: wn, payload: JSON.parse(n) };
}
function rr(e) {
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
function we(e, t = (n) => {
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
async function Do(e) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("sharing_connection", { payload: e });
}
async function Io() {
  return await E("host_wifi_scan", {}) ?? { supported: !1, current: null, networks: [], note: null };
}
async function Po(e, t, n) {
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
function Mo() {
  if (typeof navigator > "u") return !1;
  const e = navigator.userAgent;
  return /Android|iPhone|iPad|iPod/i.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 2;
}
function Uo() {
  return c() ? w("local_file_mapped_drives") : Promise.resolve([]);
}
async function w(e, t = {}) {
  const n = W(e);
  if (n) return await n(t);
  if (!c()) throw new Error("this action needs the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return r(e, t);
}
function qo() {
  return c() || W("local_file_locations") ? w("local_file_locations") : Promise.resolve([
    { id: "home", label: "Home", path: "/Users/you", kind: "favorite" },
    { id: "desktop", label: "Desktop", path: "/Users/you/Desktop", kind: "favorite" },
    { id: "documents", label: "Documents", path: "/Users/you/Documents", kind: "favorite" },
    { id: "downloads", label: "Downloads", path: "/Users/you/Downloads", kind: "favorite" }
  ]);
}
function Vo() {
  return w("fleetfiles_local_desktop");
}
function Wo(e, t) {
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
  return w("local_file_list", { path: e, cursor: t });
}
async function $o(e, t) {
  if (!c()) return () => {
  };
  const [{ listen: n }, { invoke: r }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./core-BGGCaPHL.js").then((g) => g.c)
  ]);
  let o = null, i = 0, s = null, a = !1;
  const l = we(await n(
    "allmystuff://local-directory-changed",
    ({ payload: g }) => {
      g.token === o && t(g);
    }
  )), f = () => {
    s !== null && window.clearTimeout(s), s = null;
  }, u = (g) => {
    g !== null && r("local_directory_unwatch", { token: g }).catch(() => {
    });
  }, d = async () => {
    const g = o, S = await r("local_directory_watch", { path: e });
    if (a) {
      u(S.token);
      return;
    }
    o = S.token, i = Date.now() + S.leaseMs, u(g), m(S.leaseMs * 0.8);
  }, m = (g) => {
    f(), !(a || document.visibilityState !== "visible") && (s = window.setTimeout(() => {
      s = null, d().catch((S) => {
        console.info("Local directory watcher lease renewal failed:", S);
      });
    }, Math.max(1e3, g)));
  }, p = () => {
    if (document.visibilityState !== "visible") {
      f();
      return;
    }
    const g = i - Date.now();
    g <= 0 ? d().catch((S) => {
      console.info("Local directory watcher could not resume:", S);
    }) : m(g * 0.8);
  };
  document.addEventListener("visibilitychange", p);
  try {
    await d();
  } catch (g) {
    throw a = !0, document.removeEventListener("visibilitychange", p), l(), g;
  }
  return () => {
    a || (a = !0, f(), document.removeEventListener("visibilitychange", p), l(), u(o), o = null);
  };
}
function zo(e) {
  return c() || W("local_file_preview") ? w("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function jo(e) {
  return c() ? w("local_file_icon", { path: e }) : Promise.resolve(null);
}
function Ho(e, t = !1, n) {
  return w("local_file_open", { path: e, reveal: t, application: n });
}
function Zo(e) {
  return w("local_file_context_menu", { path: e });
}
function Yo(e, t, n = !1) {
  return w("local_file_mkdir", { parent: e, name: t, unique: n });
}
function Ko(e, t) {
  return w("local_file_rename", { path: e, name: t });
}
function Go(e) {
  return w("local_file_trash", { paths: e });
}
function Xo(e, t, n, r = []) {
  return w("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function Jo() {
  return w("local_file_operation_undo");
}
function Qo() {
  return w("local_file_operation_redo");
}
function ei() {
  return w("local_file_operation_state");
}
function ti(e) {
  return w("local_file_clipboard_set", { paths: e });
}
function ni() {
  return w("local_file_clipboard_get");
}
function ri(e, t) {
  return w("local_file_transfer_scan", { id: e, paths: t });
}
function oi(e, t, n, r, o, i) {
  return w("local_file_transfer_start", {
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
function ii(e) {
  return w("local_file_transfer_cancel", { id: e });
}
function si(e) {
  return w("local_file_operation_dismiss", { id: e });
}
async function ai() {
  try {
    return await w("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function ci(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return we(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function li() {
  return c() ? w("fleet_storage_local_volumes") : Promise.resolve([]);
}
function ui(e, t, n = 256) {
  return w("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function fi(e, t, n = 256) {
  return w("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function di(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return we(await t("allmystuff://fleetfiles-changed", e));
}
function pi(e, t, n = 128) {
  return w("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function wi(e) {
  return w("fleetfiles_materialize", { path: e });
}
function hi(e, t) {
  return w("fleetfiles_restore_version", { path: e, version: t });
}
function mi() {
  return w("fleet_storage_status");
}
function yi(e) {
  return w("fleet_storage_set_policy", { policy: e });
}
function gi(e, t, n, r) {
  return w("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function bi(e, t) {
  return w("fleet_storage_set_device_role", { device: e, role: t });
}
async function vi(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://fleet-storage",
    (n) => e(n.payload.plan)
  );
}
function _i(e, t) {
  return c() ? w("files_namespace_adopt", {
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
function Ei() {
  return c() || W("files_canvas_snapshot") ? w("files_canvas_snapshot") : Promise.resolve([]);
}
function ki() {
  return c() ? w("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function xi() {
  return c() ? w("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function Si(e) {
  return c() || W("files_canvas_apply") ? w("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function Ri(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return we(await t(
    "allmystuff://files-canvas",
    (n) => e(n.payload.records)
  ));
}
async function Ai() {
  if (!c()) return Yn;
  try {
    const { getVersion: e } = await import("./app-b81A3SEq.js");
    return await e();
  } catch (e) {
    return console.warn("app version unavailable:", e), null;
  }
}
async function Ti(e) {
  if (c())
    try {
      const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
      await t().setTitle(e), window.dispatchEvent(new CustomEvent("allmystuff:window-title", { detail: e }));
    } catch (t) {
      console.warn("set window title failed:", t);
    }
}
async function E(e, t) {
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
function Bi(e) {
  console.info(e), E("client_log", { line: e });
}
function Fi() {
  return E("scan_self");
}
let N;
function Oi(e) {
  return !!N && !N.hasVideoTrack(e);
}
function Li(e) {
  N = e;
}
function Ci(e, t, n, r, o, i) {
  return N ? Promise.resolve(N.connect(e, t, n, o ?? void 0, r)) : E("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: o ?? null,
    room: i ?? null
  });
}
function Ni(e, t) {
  return N ? (N.tune(e, t), Promise.resolve(null)) : E("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function Di(e) {
  return E("route_dials", { routeId: e });
}
function Ii(e, t) {
  return E("labs_set", { on: e, feature: null });
}
function Pi(e) {
  return N ? (N.refresh(e), Promise.resolve(null)) : E("video_refresh", { routeId: e });
}
function Mi(e, t, n, r) {
  return N ? (N.feedback(e, t, n, r), Promise.resolve(null)) : E("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function Ui(e, t = !1) {
  return N ? (N.disconnect(e, t), Promise.resolve(null)) : E("disconnect_route", { routeId: e, closeApplication: t });
}
function qi(e) {
  return E("retain_route", { routeId: e });
}
async function Vi(e, t, n, r) {
  if (!c()) return null;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  return o("drive_map", { target: e, root: t, label: n, mount: r });
}
async function Wi(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("drive_map_from", { source: e, root: t, label: n, mount: r });
}
async function $i() {
  if (!c()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return e("native_drives");
}
async function zi() {
  if (!c()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return (await e("drive_mappings")).mappings ?? [];
}
async function ji(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("drive_refresh", { mapping: e });
}
async function Hi(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("drive_unmap", { mapping: e, source: t, target: n });
}
async function Zi(e, t, n) {
  if (!c()) return null;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await r("folder_share_from", { source: e, path: t, label: n });
}
async function Yi(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("folder_open", { source: e, folder: t, mount: n });
}
async function Ki(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("folder_open_on", { target: e, source: t, folder: n, mount: r });
}
async function Gi(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("kvm_media_stage", { source: e, kvm: t, path: n, label: r });
}
async function Xi(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("kvm_media_unmount", { kvm: e });
}
async function Ji() {
  if (!c()) return null;
  const { open: e } = await import("./index-CkROt015.js"), t = await e({
    multiple: !1,
    directory: !1,
    filters: [{ name: "Bootable disk images", extensions: ["iso", "img"] }]
  });
  return typeof t == "string" ? t : null;
}
async function Qi(e, t = !1) {
  if (W("claim_node")) return w("claim_node", { node: e, publicOnce: t });
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("claim_node", { node: e, publicOnce: t });
}
async function es(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("share_grant", { person: e, node: t, grant: n });
}
async function ts(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("share_revoke", { person: e, grantId: t });
}
async function ns(e) {
  if (W("share_stop")) return w("share_stop", { person: e });
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function rs(e) {
  !c() && !W("upgrade_node") || await w("upgrade_node", { node: e });
}
async function os(e) {
  !c() && !W("restart_node") || await w("restart_node", { node: e });
}
async function is() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function ss(e) {
  !c() && !W("restart_device") || await w("restart_device", { node: e });
}
async function as(e) {
  !c() && !W("refresh_node") || await w("refresh_node", e ? { node: e } : {});
}
function cs(e, t) {
  return c() || W("set_claimable") ? w("set_claimable", { claimable: e, publicMeshes: t }) : Promise.resolve(null);
}
function ls(e) {
  return c() || W("set_public_claims") ? w("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function us(e, t = !1) {
  if (W("claim_via_code")) return w("claim_via_code", { code: e, publicOnce: t });
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function fs(e, t) {
  !c() && !W("kvm_attach") || await w("kvm_attach", { node: e, target: t });
}
async function ds(e) {
  !c() && !W("kvm_detach") || await w("kvm_detach", { node: e });
}
async function ps(e, t) {
  !c() && !W("kvm_mesh_add") || await w("kvm_mesh_add", { node: e, networkId: t });
}
async function ws(e, t) {
  !c() && !W("kvm_mesh_remove") || await w("kvm_mesh_remove", { node: e, networkId: t });
}
async function hs(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function ms(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function ys() {
  return E("session_snapshot");
}
async function gs(e, t, n = !1) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function or() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function bs(e, t) {
  return N ? (N.input(e, t), Promise.resolve(null)) : E("send_input", { routeId: e, action: t });
}
async function vs(e) {
  if (N) return w("clipboard_paste", { routeId: e });
  if (!c()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function _s(e, t) {
  if (N) return w("clipboard_drop", { routeId: e, files: t });
  if (!c()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function Es(e) {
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
function ks(e) {
  return N ? w("clipboard_pull", { routeId: e }) : E("clipboard_pull", { routeId: e });
}
function ir(e, t, n) {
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
async function xs(e, t, n) {
  if (N) return N.watchVideo(e, t);
  if (!c()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((u) => u.c), { listen: o } = await import("./event-BZd9QWXi.js"), i = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let s = !1;
  const a = rr(async () => {
    const u = await r("video_poll", { routeId: e });
    if (s || !(u instanceof ArrayBuffer)) return;
    const d = new DataView(u);
    let m = 0;
    for (; m + 4 <= u.byteLength; ) {
      const p = d.getUint32(m, !0);
      if (m += 4, p === 0 || m + p > u.byteLength) break;
      const g = ir(u, m, p);
      m += p, g && t(g);
    }
  }), l = await o("allmystuff://video-ready", (u) => {
    u.payload === e && a.request();
  }), f = setInterval(a.request, 16);
  return () => {
    s = !0, a.stop(), clearInterval(f), l(), r("video_unwatch", { routeId: e, token: i }).catch(() => {
    });
  };
}
async function Ss(e, t) {
  if (N) return N.watchStatus(e, t);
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
async function Rs(e, t) {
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
async function As(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function Ts() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function Bs() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function Fs(e, t) {
  if (N) return N.sendTerminal(e, t);
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function Os(e, t) {
  if (N) return N.watchTerminal(e, t);
  if (!c()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((u) => u.c), { listen: r } = await import("./event-BZd9QWXi.js"), o = await n("term_watch", { routeId: e });
  let i = !1, s = !1;
  const a = async () => {
    if (!(i || s)) {
      s = !0;
      try {
        const u = await n("term_poll", { routeId: e });
        if (i || !(u instanceof ArrayBuffer)) return;
        const d = new DataView(u);
        let m = 0;
        for (; m + 4 <= u.byteLength; ) {
          const p = d.getUint32(m, !0);
          if (m += 4, m + p > u.byteLength) break;
          p > 0 && t(new Uint8Array(u.slice(m, m + p))), m += p;
        }
      } catch {
      } finally {
        s = !1;
      }
    }
  }, l = await r("allmystuff://term-ready", (u) => {
    u.payload === e && a();
  }), f = setInterval(() => void a(), 50);
  return a(), () => {
    i = !0, clearInterval(f), l(), n("term_unwatch", { routeId: e, token: o }).catch(() => {
    });
  };
}
async function Ls(e) {
  if (N) return N.onTermExit(e);
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function Cs(e) {
  if (N) return N.onTermResize(e);
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function Ns(e) {
  return N ? (N.requestTerminalSessions(e), null) : E("terminal_sessions", { node: e });
}
async function Ds(e) {
  if (N) return N.onTerminalSessions(e);
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function Is(e) {
  c() && await E("open_files_window", { node: e });
}
function Ps() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
async function Ms(e, t) {
  if (!c()) return;
  const n = typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  await w("open_files_workspace_window", { target: e, title: t, instance: n });
}
function Us() {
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
function qs(e, t) {
  if (N) {
    const n = N.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return w("connect_route", { from: e, to: t, media: "generic" });
}
let Ne;
function Vs(e) {
  Ne = e;
}
async function Ws(e, t) {
  if (Ne) return Ne.sendEvent(e, t);
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function $s(e, t) {
  if (Ne) return Ne.watch(e, t);
  if (!c()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((d) => d.c), { listen: r } = await import("./event-BZd9QWXi.js"), o = await n("file_watch", { routeId: e }), i = new TextDecoder();
  let s = !1, a = !1;
  const l = async () => {
    if (!(s || a)) {
      a = !0;
      try {
        const d = await n("file_poll", { routeId: e });
        if (s || !(d instanceof ArrayBuffer)) return;
        const m = new DataView(d);
        let p = 0;
        for (; p + 4 <= d.byteLength; ) {
          const g = m.getUint32(p, !0);
          if (p += 4, g === 0 || p + g > d.byteLength) break;
          try {
            t(
              JSON.parse(
                i.decode(new Uint8Array(d, p, g))
              )
            );
          } catch {
          }
          p += g;
        }
      } catch {
      } finally {
        a = !1;
      }
    }
  }, f = await r("allmystuff://file-ready", (d) => {
    d.payload === e && l();
  }), u = setInterval(() => void l(), 100);
  return l(), we(() => {
    s = !0, clearInterval(u);
    const d = f();
    return n("file_unwatch", { routeId: e, token: o }).catch(() => {
    }), d;
  });
}
async function zs(e, t, n) {
  if (!c()) throw new Error("Downloads need the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await r("file_download", { routeId: e, req: t, name: n });
}
async function js(e, t, n, r, o) {
  if (!c()) throw new Error("Opening a fleet file needs the desktop app");
  return w("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: o
  });
}
async function Hs(e, t) {
  return c() ? w("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function Zs(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return we(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function Ys(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function Ks(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function Gs(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function Xs(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function Js(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function Qs(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function ea(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function ta(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function na(e, t) {
  return await E("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function ra(e, t) {
  return E("room_set_share_peers", { tokens: e, members: t });
}
function oa(e) {
  return E("room_unshare", { tokens: e });
}
function ia(e, t) {
  return E("room_scope_set", { room: e, members: t });
}
function sa(e) {
  return E("room_scope_leave", { room: e });
}
async function aa() {
  if (!c()) return [];
  try {
    const { open: e } = await import("./index-CkROt015.js"), t = await e({
      multiple: !0,
      directory: !1,
      title: "Share files with the room"
    });
    return t == null ? [] : Array.isArray(t) ? t : [t];
  } catch (e) {
    return console.warn("file picker failed:", e), [];
  }
}
async function ca(e = "Choose a drive or folder to map") {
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
async function la(e) {
  if (c()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function ua() {
  if (c()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function fa(e) {
  if (c()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function da() {
  if (!c()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function pa(e) {
  if (!c()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function wa() {
  return E("owned_roster");
}
async function ha(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function ma() {
  if (W("fleet_leave")) return w("fleet_leave");
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function ya() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function ga() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function ba(e, t) {
  if (W("fleet_kick")) return w("fleet_kick", { device: e });
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function va(e) {
  return w("fleet_start", { name: e });
}
async function _a(e) {
  if (W("fleet_set_name")) return w("fleet_set_name", { name: e });
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
async function Ea(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function ka(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function xa(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("fleet_set_hubs", {
    hubs: e,
    redundancy: t ?? null,
    code: n ?? null
  });
}
async function Sa() {
  if (!c()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
async function Ra() {
  if (!c()) throw new Error("desktop app only");
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_enroll");
}
async function Aa(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function Ta() {
  return w("agent_skill_integrations");
}
function Ba(e) {
  return w("agent_skill_install", { harness: e });
}
function Fa() {
  return E("machine_specs");
}
function Oa(e, t = "status", n, r) {
  return w("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function La(e, t) {
  if (!c()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function Ca(e, t) {
  if (!c()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function Na() {
  const e = await E("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function Da(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function Ia(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function Pa(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function Ma() {
  const e = await E("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function Ua() {
  const e = await E("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function qa() {
  await E("cec_cancel_dial");
}
async function Va(e) {
  !c() && !W("forget_node") || await w("forget_node", { node: e });
}
async function Wa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function $a(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function za(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function ja(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function Ha(e, t) {
  return E("cec_chat_send", { peer: e, text: t });
}
async function Za(e) {
  const t = await E("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function Ya(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function Ka(e, t) {
  return await E("room_send", { members: e, message: t }) ?? 0;
}
async function Ga(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function Xa(e) {
  c() && await E("open_room_window", { room: e });
}
function Ja() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function Qa(e) {
  if (!c()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function ec(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function tc() {
  if (c())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function nc(e, t) {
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
async function rc() {
  if (!c()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (or() || ar()?.startsWith("cap:")) && E("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function sr() {
  if (!c()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function oc(e) {
  let t = !1, n = 0;
  const r = () => {
    const o = ++n;
    sr().then(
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
async function ic(e, t, n = "automatic", r) {
  return await E("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function sc(e) {
  return await E("saved_console_popouts", { node: e }) ?? [];
}
function ar() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function ac() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function cc(e, t = !1) {
  return w("open_toolbox_window", { peer: e, support: t });
}
async function lc(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return we(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const uc = (e) => w("toolbox", { node: e, operation: { kind: "catalog" } }), fc = (e) => w("toolbox", { node: e, operation: { kind: "health" } }), dc = () => w("toolbox", { node: "local", operation: { kind: "cached_health" } }), pc = (e) => w("toolbox", { node: e, operation: { kind: "fix_all" } }), wc = (e) => w("toolbox", { node: e, operation: { kind: "fix_all_status" } }), hc = (e) => w("toolbox", { node: e, operation: { kind: "recent_events" } });
async function mc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const yc = (e, t) => w("toolbox", { node: e, operation: { kind: "start", tool: t } }), gc = (e, t) => w("toolbox", { node: e, operation: { kind: "status", run: t } });
async function bc(e) {
  await w("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const vc = (e, t, n, r, o) => w("toolbox", {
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
async function _c(e) {
  if (!c()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function Ec() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
function kc() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function xc(e) {
  if (!c()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function Sc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function Rc() {
  const e = await E("site_scan");
  return Array.isArray(e) ? e : null;
}
async function Ac() {
  const e = await E("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function Tc(e) {
  if (!c()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function Bc(e, t, n = !0, r = n) {
  return E("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function Fc(e, t, n = !0) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function Oc() {
  const e = await E("site_mappings");
  return Array.isArray(e) ? e : [];
}
function Lc(e) {
  return E("site_remote_list", { node: e });
}
function Cc(e, t) {
  return E("site_remote_set_exposed", { node: e, exposed: t });
}
async function Nc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function Dc() {
  return E("update_status");
}
function Ic() {
  return E("component_status");
}
async function Pc(e) {
  if (!c()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function Mc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function Uc() {
  return E("update_check");
}
function qc() {
  return E("update_apply");
}
async function Vc() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function Wc(e) {
  return E("update_set_prefs", { prefs: e });
}
function $c() {
  return E("update_latest_version");
}
function zc() {
  return E("service_status");
}
async function Ie(e) {
  if (!c())
    return {
      ok: !1,
      output: "The background service needs the desktop app"
    };
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t(e);
}
function jc() {
  return Ie("service_install");
}
function Hc() {
  return Ie("service_start");
}
function Zc() {
  return Ie("service_stop");
}
function Yc() {
  return Ie("service_restart");
}
function Kc() {
  return Ie("service_uninstall");
}
function Gc() {
  return E("debug_logging_get");
}
async function Xc(e) {
  if (!c()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function Jc() {
  return E("window_behavior_get");
}
function Qc(e) {
  return E("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function el(e, t) {
  return w("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function tl(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return we(await t("allmystuff://auto-hide-mouse-changed", e));
}
function nl() {
  return E("autostart_get");
}
async function rl(e) {
  if (!c()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function ol(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function il(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function sl(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return we(await t("allmystuff://backend-ready", () => e()));
}
async function X(e, t) {
  return w(e, t);
}
const al = () => X("mesh_identity"), cl = (e) => X("mesh_identity_set_label", { label: e });
async function ll() {
  const e = await X("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const ul = (e, t) => w("set_performance_foreground", { foreground: e, observedAt: t }), fl = () => w("performance_history"), dl = (e = !1) => w("performance_temperatures", { refreshCpu: e }), pl = () => w("performance_settings"), wl = (e) => w("set_performance_settings", { settings: e }), hl = (e) => w("performance_sampling", { patch: e });
async function ml(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function yl(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function gl(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const bl = (e = !1) => w("performance_pawnio", { install: e }), vl = (e) => w("traffic_capture", { action: e });
async function _l(e) {
  if (W("on_traffic_capture")) return w("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const El = () => w("open_performance_window"), kl = (e) => w("resize_performance_window", { compact: e }), xl = (e) => w("open_performance_destination", { destination: e });
async function Sl(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function Rl(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function Al(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Tl = (e) => X("mesh_network_add", { config: e }), Bl = (e) => X("mesh_network_update", { config: e }), Fl = (e) => X("mesh_network_remove", { network: e });
async function Ol() {
  const e = await X("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const Ll = (e, t) => X("network_set_enabled", { network: e, enabled: t }), Cl = (e = {}) => X("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function Nl() {
  const e = await X(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function Dl(e) {
  const t = await X("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const Il = (e, t, n) => X("mesh_roster_approve", { network: e, deviceId: t, label: n }), Pl = (e, t) => X("mesh_roster_remove", { network: e, deviceId: t });
async function Ml(e) {
  const t = await X("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function Ul() {
  if (!c()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function ql(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://event",
    (n) => e(n.payload)
  );
}
const mn = "wss://myownmesh.com", yn = "stun:stun.myownmesh.com:3478", gn = "turn:turn.myownmesh.com:3478", bn = "guest", vn = "theguestpassword";
function cr() {
  return `net_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function Vl(e) {
  const t = e.signaling ?? [mn], n = e.stun ?? [yn], r = e.turn ?? [
    {
      url: gn,
      username: bn,
      credential: vn
    }
  ];
  return {
    id: cr(),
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
async function Wl(e, t) {
  if (W("mesh_network_export_file"))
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
const gt = new TextEncoder(), lr = new TextDecoder("utf-8", { fatal: !0 }), jt = "myownmesh", ur = 3e4;
function Ht(e, t, n, r) {
  const o = r?.sdp?.match(/^a=fingerprint:(.+)$/m)?.[1].trim().toLowerCase();
  if (!o) throw new Error("The peer channel has no DTLS fingerprint.");
  return gt.encode("myownmesh-mesh-auth-v1:" + [e, t, n, o].join("|"));
}
function ne(e) {
  return typeof e == "string" ? e.trim().slice(0, 96) : "";
}
function Zt(e) {
  if (!(typeof e?.os != "string" || typeof e.cpu != "string" || !Number.isSafeInteger(e.ram_bytes) || e.ram_bytes < 0 || !Number.isSafeInteger(e.device_count) || e.device_count < 0))
    return {
      os: ne(e.os),
      cpu: ne(e.cpu),
      ram_bytes: e.ram_bytes,
      device_count: e.device_count,
      product: ne(e.product)
    };
}
function fr({ mesh: e, identity: t, boot: n, peerId: r, iceServers: o, direct: i, onDevice: s, onChannel: a, onMeshFrame: l, onClose: f, initiate: u = !1, governance: d = !1, denial: m }) {
  const p = new RTCPeerConnection({ iceServers: o }), g = /* @__PURE__ */ new Map();
  function S(y, _) {
    const P = y === "video" ? "video/h264" : "audio/opus", z = globalThis.RTCRtpReceiver?.getCapabilities?.(y)?.codecs?.filter((re) => re.mimeType.toLowerCase() === P && (y !== "video" || /packetization-mode=1/.test(re.sdpFmtpLine ?? "")));
    if (!(!z?.length || !p.addTransceiver))
      try {
        const re = _ ?? p.addTransceiver(y, { direction: "recvonly" });
        re.setCodecPreferences?.(z), g.set(y, re);
      } catch {
      }
  }
  function T(y) {
    const _ = g.get(y);
    if (!h || R || L === "browser" || !_?.currentDirection?.includes("recv")) return;
    const P = _.receiver, z = y === "video" ? "video/h264" : "audio/opus";
    if (P.track.readyState === "live" && P.getParameters?.()?.codecs?.some((re) => re.mimeType.toLowerCase() === z)) return P;
  }
  const B = Re(crypto.getRandomValues(new Uint8Array(32))), V = Re(crypto.getRandomValues(new Uint8Array(4))).slice(0, 6), D = [];
  let b, k, U = 0, $, R = !1, ve = !1, se = !1, j = !1, h = !1, v = "", A = "", F = "", M = "", O = !1, L, x, C, I, J, H = [], q = [], Z, ee, le = 0, K = Promise.resolve(), te = Promise.resolve();
  const Ct = setTimeout(Q, 45e3);
  function Q(y = !1) {
    if (!R) {
      if (R = !0, clearTimeout(Ct), clearTimeout(k), clearInterval(ee), ot(new Error("The device disconnected.")), y === !0 && $?.readyState === "open") {
        const _ = setTimeout(() => p.close(), 1e3);
        $.addEventListener("close", () => {
          clearTimeout(_), p.close();
        }, { once: !0 }), $.close();
      } else p.close();
      f();
    }
  }
  function he(y) {
    if ($?.readyState !== "open") throw new Error("The peer channel is closed.");
    const _ = gt.encode(JSON.stringify(y));
    $.send(_), e && $t(e, y, "sent", _.byteLength);
  }
  let Nt;
  function Pe(y) {
    s({ id: r, name: v, hostname: A, appVersion: F, os: M, app: O, runtime: L, presence: Nt, summary: x, owner: C, fleetName: I, fleetOwner: J, capabilities: H, features: q, roundTripMs: y });
  }
  function ot(y) {
    if (!Z) return;
    const { start: _, timer: P, resolve: z, reject: re } = Z;
    if (clearTimeout(P), Z = void 0, y) {
      re(y);
      return;
    }
    const qt = Math.max(1, Math.round(performance.now() - _));
    Pe(qt), z(qt);
  }
  function it() {
    if (!h || R) return Promise.reject(new Error("The device is offline."));
    if (Z) return Z.result;
    const y = Date.now(), _ = {
      t: y,
      start: performance.now(),
      timer: setTimeout(() => ot(new Error("No reply from the device.")), 5e3)
    };
    _.result = new Promise((P, z) => Object.assign(_, { resolve: P, reject: z })), Z = _;
    try {
      he({ kind: "ping", t: y });
    } catch {
      Q();
    }
    return _.result;
  }
  let Dt = t.capabilities;
  function st(y = Dt) {
    if (Dt = y, !h || R) return;
    const _ = t.screenFor?.(r), P = _ ? [...y ?? [], _] : y;
    try {
      he(nr({ ...t, capabilities: P }, n));
    } catch {
      Q();
    }
  }
  function It() {
    h || !se || !j || (h = !0, clearTimeout(Ct), le = performance.now(), ee = setInterval(() => {
      performance.now() - le > 75e3 ? Q() : it().catch(() => {
      });
    }, ur), Pe(), st(), it().catch(() => {
    }));
  }
  function Pt(y) {
    Array.isArray(y?.tags) && y.tags.includes(dn) && (O = !0, L = y.extra?.runtime === "browser" ? "browser" : void 0, F = ne(y.app_version), x = Zt(y.extra?.summary) ?? x, M = ne(y.extra?.summary?.os) || M);
  }
  async function Hn(y) {
    if (R || typeof y != "string" && !(y instanceof ArrayBuffer) || (y.byteLength ?? y.length) > 65536) return;
    const _ = JSON.parse(typeof y == "string" ? y : lr.decode(y));
    switch (e && _ && $t(e, _, "received", typeof y == "string" ? gt.encode(y).byteLength : y.byteLength), h && (le = performance.now()), _.kind) {
      case "hello": {
        if (ve || _.protocol !== 1 || _.device_id !== r) throw new Error("Unexpected hello.");
        Ae(_.nonce, 32), ve = !0, v = ne(_.label), Pt(_.capabilities);
        const P = Ht(_.nonce, t.id, r, p.localDescription), z = await crypto.subtle.sign("Ed25519", t.privateKey, P);
        R || he({ kind: "auth_response", signature: Re(new Uint8Array(z)) });
        break;
      }
      case "auth_response": {
        if (!ve || se) throw new Error("Unexpected authentication response.");
        const P = await crypto.subtle.importKey("raw", Ae(r, 32), "Ed25519", !1, ["verify"]), z = Ht(B, r, t.id, p.remoteDescription);
        if (se = await crypto.subtle.verify("Ed25519", P, Ae(_.signature, 64), z), !se || R) {
          Q();
          return;
        }
        const re = m?.(r);
        if (re) {
          he(re), Q(!0);
          return;
        }
        he({ kind: "approve" }), It();
        break;
      }
      case "approve":
        j = !0, It();
        break;
      case "deny":
        se && l?.(r, _), Q();
        break;
      case "ping":
        h && Number.isSafeInteger(_.t) && he({ kind: "pong", t: _.t });
        break;
      case "pong":
        h && Z?.t === _.t && ot();
        break;
      case "capabilities_update":
        h && (Pt(_.capabilities), Pe());
        break;
      case "channel": {
        const P = _.payload;
        h && _.channel === wn && typeof P?.node == "string" && P.node.split("-")[0] === r ? (Nt = P, v = ne(P.label) || v, A = ne(P.hostname), M = ne(P.summary?.os) || M, O = !0, F = ne(P.version) || F, x = Zt(P.summary) ?? x, C = ne(P.owner) || void 0, I = ne(P.fleet_name) || void 0, J = ne(P.fleet_owner) || void 0, H = (Array.isArray(P.capabilities) ? P.capabilities : []).filter((z) => typeof z?.id == "string" && typeof z.node == "string" && typeof z.label == "string" && typeof z.origin == "string" && z.node.split("-")[0] === r && z.id.split(":")[0].split("-")[0] === r && ["display", "input", "video", "audio"].includes(z.media) && ["source", "sink", "duplex"].includes(z.flow)), q = (Array.isArray(P.features) ? P.features : []).filter((z) => typeof z == "string"), Pe()) : h && _.channel === "allmystuff/control/v1" && P?.t === "profile_request" ? st() : h && typeof _.channel == "string" && a?.(r, _.channel, _.payload);
        break;
      }
      default:
        h && l?.(r, _);
    }
  }
  function Mt(y) {
    if ($ || y.label !== jt) {
      y.close();
      return;
    }
    $ = y, $.binaryType = "arraybuffer", $.addEventListener("open", () => {
      try {
        he({
          kind: "hello",
          protocol: 1,
          device_id: t.id,
          nonce: B,
          label: t.name,
          verification_code: V,
          features: ["typed_channels", "capabilities_update", ...d ? ["network_state_v1"] : []],
          capabilities: er
        });
      } catch {
        Q();
      }
    }), $.addEventListener("message", (_) => {
      K = K.then(() => Hn(_.data)).catch(Q);
    }), $.addEventListener("close", Q), $.addEventListener("error", Q);
  }
  async function Ut(y) {
    await p.setRemoteDescription(y);
    for (const _ of D.splice(0)) await p.addIceCandidate(_).catch(() => {
    });
  }
  async function Zn(y) {
    if (!R)
      switch (y.kind) {
        case "announce":
          if (b) {
            p.signalingState === "have-local-offer" && !k && U < 2 && (k = setTimeout(() => {
              k = void 0, !(R || p.signalingState !== "have-local-offer") && (U++, i("offer", { offer_id: b, sdp: p.localDescription.sdp }));
            }, 200));
            break;
          }
          if (!u && t.id >= r) break;
          b = crypto.randomUUID(), S("video"), S("audio"), Mt(p.createDataChannel(jt)), await p.setLocalDescription(await p.createOffer()), await i("offer", { offer_id: b, sdp: p.localDescription.sdp });
          break;
        case "offer":
          if (b || typeof y.offer_id != "string") break;
          b = y.offer_id, await Ut({ type: "offer", sdp: y.sdp });
          for (const _ of p.getTransceivers?.() ?? []) {
            const P = _.receiver.track.kind;
            g.has(P) || S(P, _);
          }
          await p.setLocalDescription(await p.createAnswer()), await i("answer", { offer_id: b, sdp: p.localDescription.sdp });
          break;
        case "answer":
          b === y.offer_id && p.signalingState === "have-local-offer" && await Ut({ type: "answer", sdp: y.sdp });
          break;
        case "candidate": {
          if (typeof y.candidate != "string") break;
          const _ = {
            candidate: y.candidate,
            sdpMid: y.sdp_mid,
            sdpMLineIndex: y.sdp_mline_index,
            usernameFragment: y.username_fragment
          };
          p.remoteDescription ? await p.addIceCandidate(_).catch(() => {
          }) : D.length < 32 && D.push(_);
          break;
        }
      }
  }
  return p.addEventListener("datachannel", (y) => Mt(y.channel)), p.addEventListener("icecandidate", ({ candidate: y }) => {
    !R && y && i("candidate", {
      candidate: y.candidate,
      sdp_mid: y.sdpMid,
      sdp_mline_index: y.sdpMLineIndex,
      username_fragment: y.usernameFragment
    });
  }), p.addEventListener("connectionstatechange", () => {
    p.connectionState === "failed" && Q();
  }), {
    handle(y) {
      te = te.then(() => Zn(y)).catch(Q);
    },
    close: Q,
    ping: it,
    publishPresence: st,
    receiver: T,
    canSendMedia() {
      return h && !R && $.readyState === "open" && $.bufferedAmount <= 65536;
    },
    sendChannel(y, _) {
      return this.sendMeshFrame({ kind: "channel", channel: y, payload: _ });
    },
    sendMeshFrame(y) {
      if (!h || R) return !1;
      try {
        return he(y), !0;
      } catch {
        return Q(), !1;
      }
    }
  };
}
function dr({ identity: e, nearby: t, signal: n, onMessage: r, onClose: o }) {
  const i = t ? "allmystuff.local" : "127.0.0.1", s = new WebSocket("ws://" + i + ":47837/ams/local/v1");
  return new Promise((a, l) => {
    let f = !1, u = !1, d = !1;
    function m(T) {
      d || (d = !0, clearTimeout(S), s.close(), u ? o(T) : l(new Error(T)));
    }
    function p(T) {
      s.readyState !== WebSocket.OPEN || d || (s.send(JSON.stringify(T)), je(We, T.kind === "announce", "sent"));
    }
    const g = "Couldn't reach AMS on " + i + ". Check the discovery command and the site's local network permission.", S = setTimeout(() => m(g), 2e4);
    n.addEventListener("abort", () => m("Local discovery stopped."), { once: !0 }), s.addEventListener("close", () => m(u ? "Local discovery disconnected." : g)), s.addEventListener("error", () => m(g)), s.addEventListener("message", async (T) => {
      if (!(d || typeof T.data != "string" || T.data.length > 65536))
        try {
          const B = JSON.parse(T.data);
          if (f)
            if (u) {
              if (B.from === e.id || !["announce", "offer", "answer", "candidate"].includes(B.kind) || B.kind !== "announce" && B.peer_id !== B.from) return;
              try {
                Ae(B.from, 32);
              } catch {
                return;
              }
              je(We, B.kind === "announce", "received"), r(B);
            } else {
              if (B.ready !== We) throw new Error();
              clearTimeout(S), u = !0, a({
                announce: () => p({ kind: "announce" }),
                direct: (V, D, b) => p({ ...b, to: V, kind: D })
              });
            }
          else {
            Ae(B.challenge, 32), f = !0;
            const V = new TextEncoder().encode("allmystuff/local-discovery/v1|" + B.challenge + "|" + e.id), D = new Uint8Array(await crypto.subtle.sign("Ed25519", e.privateKey, V));
            d || s.send(JSON.stringify({ device: e.id, signature: Re(D) }));
          }
        } catch {
          u || m("AMS could not verify the local discovery connection.");
        }
    });
  });
}
function pr(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
function Rt(e, t = "") {
  if (typeof e != "number") {
    const n = t && `"${t}" `;
    throw new TypeError(`${n}expected number, got ${typeof e}`);
  }
  if (!Number.isSafeInteger(e) || e < 0) {
    const n = t && `"${t}" `;
    throw new RangeError(`${n}expected integer >= 0, got ${e}`);
  }
}
function Fe(e, t, n = "") {
  const r = pr(e), o = e?.length, i = t !== void 0;
  if (!r || i && o !== t) {
    const s = n && `"${n}" `, a = i ? ` of length ${t}` : "", l = r ? `length=${o}` : `type=${typeof e}`, f = s + "expected Uint8Array" + a + ", got " + l;
    throw r ? new RangeError(f) : new TypeError(f);
  }
  return e;
}
function Yt(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function wr(e, t) {
  Fe(e, void 0, "digestInto() output");
  const n = t.outputLen;
  if (e.length < n)
    throw new RangeError('"digestInto() output" expected to be of length >=' + n);
}
function bt(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function ct(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function ue(e, t) {
  return e << 32 - t | e >>> t;
}
const _n = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", hr = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function At(e) {
  if (Fe(e), _n)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += hr[e[n]];
  return t;
}
const de = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
function Kt(e) {
  if (e >= de._0 && e <= de._9)
    return e - de._0;
  if (e >= de.A && e <= de.F)
    return e - (de.A - 10);
  if (e >= de.a && e <= de.f)
    return e - (de.a - 10);
}
function En(e) {
  if (typeof e != "string")
    throw new TypeError("hex string expected, got " + typeof e);
  if (_n)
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
    const s = Kt(e.charCodeAt(i)), a = Kt(e.charCodeAt(i + 1));
    if (s === void 0 || a === void 0) {
      const l = e[i] + e[i + 1];
      throw new RangeError('hex string expected, got non-hex character "' + l + '" at index ' + i);
    }
    r[o] = s * 16 + a;
  }
  return r;
}
function mr(...e) {
  let t = 0;
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    Fe(o), t += o.length;
  }
  const n = new Uint8Array(t);
  for (let r = 0, o = 0; r < e.length; r++) {
    const i = e[r];
    n.set(i, o), o += i.length;
  }
  return n;
}
function yr(e, t = {}) {
  const n = (o, i) => e(i).update(o).digest(), r = e(void 0);
  return n.outputLen = r.outputLen, n.blockLen = r.blockLen, n.canXOF = r.canXOF, n.create = (o) => e(o), Object.assign(n, t), Object.freeze(n);
}
function kn(e = 32) {
  Rt(e, "bytesLength");
  const t = typeof globalThis == "object" ? globalThis.crypto : null;
  if (typeof t?.getRandomValues != "function")
    throw new Error("crypto.getRandomValues must be defined");
  if (e > 65536)
    throw new RangeError(`"bytesLength" expected <= 65536, got ${e}`);
  return t.getRandomValues(new Uint8Array(e));
}
const gr = (e) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, e])
});
function br(e, t, n) {
  return e & t ^ ~e & n;
}
function vr(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class _r {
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
    this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = o, this.buffer = new Uint8Array(t), this.view = ct(this.buffer);
  }
  update(t) {
    Yt(this), Fe(t);
    const { view: n, buffer: r, blockLen: o } = this, i = t.length;
    for (let s = 0; s < i; ) {
      const a = Math.min(o - this.pos, i - s);
      if (a === o) {
        const l = ct(t);
        for (; o <= i - s; s += o)
          this.process(l, s);
        continue;
      }
      r.set(t.subarray(s, s + a), this.pos), this.pos += a, s += a, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Yt(this), wr(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: i } = this;
    let { pos: s } = this;
    n[s++] = 128, bt(this.buffer.subarray(s)), this.padOffset > o - s && (this.process(r, 0), s = 0);
    for (let d = s; d < o; d++)
      n[d] = 0;
    r.setBigUint64(o - 8, BigInt(this.length * 8), i), this.process(r, 0);
    const a = ct(t), l = this.outputLen;
    if (l % 4)
      throw new Error("_sha2: outputLen must be aligned to 32bit");
    const f = l / 4, u = this.get();
    if (f > u.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < f; d++)
      a.setUint32(4 * d, u[d], i);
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
const ye = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Er = /* @__PURE__ */ Uint32Array.from([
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
]), ge = /* @__PURE__ */ new Uint32Array(64);
class kr extends _r {
  constructor(t) {
    super(64, t, 8, !1);
  }
  get() {
    const { A: t, B: n, C: r, D: o, E: i, F: s, G: a, H: l } = this;
    return [t, n, r, o, i, s, a, l];
  }
  // prettier-ignore
  set(t, n, r, o, i, s, a, l) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = o | 0, this.E = i | 0, this.F = s | 0, this.G = a | 0, this.H = l | 0;
  }
  process(t, n) {
    for (let d = 0; d < 16; d++, n += 4)
      ge[d] = t.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const m = ge[d - 15], p = ge[d - 2], g = ue(m, 7) ^ ue(m, 18) ^ m >>> 3, S = ue(p, 17) ^ ue(p, 19) ^ p >>> 10;
      ge[d] = S + ge[d - 7] + g + ge[d - 16] | 0;
    }
    let { A: r, B: o, C: i, D: s, E: a, F: l, G: f, H: u } = this;
    for (let d = 0; d < 64; d++) {
      const m = ue(a, 6) ^ ue(a, 11) ^ ue(a, 25), p = u + m + br(a, l, f) + Er[d] + ge[d] | 0, S = (ue(r, 2) ^ ue(r, 13) ^ ue(r, 22)) + vr(r, o, i) | 0;
      u = f, f = l, l = a, a = s + p | 0, s = i, i = o, o = r, r = p + S | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, i = i + this.C | 0, s = s + this.D | 0, a = a + this.E | 0, l = l + this.F | 0, f = f + this.G | 0, u = u + this.H | 0, this.set(r, o, i, s, a, l, f, u);
  }
  roundClean() {
    bt(ge);
  }
  destroy() {
    this.destroyed = !0, this.set(0, 0, 0, 0, 0, 0, 0, 0), bt(this.buffer);
  }
}
class xr extends kr {
  // We cannot use array here since array allows indexing by variable
  // which means optimizer/compiler cannot use registers.
  A = ye[0] | 0;
  B = ye[1] | 0;
  C = ye[2] | 0;
  D = ye[3] | 0;
  E = ye[4] | 0;
  F = ye[5] | 0;
  G = ye[6] | 0;
  H = ye[7] | 0;
  constructor() {
    super(32);
  }
}
const Gt = /* @__PURE__ */ yr(
  () => new xr(),
  /* @__PURE__ */ gr(1)
);
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ie = (e, t, n) => Fe(e, t, n), xn = Rt, Sr = At, Ze = (...e) => mr(...e), Rr = (e) => En(e), Ye = /* @__PURE__ */ BigInt(0), vt = /* @__PURE__ */ BigInt(1);
function _t(e, t = "") {
  if (typeof e != "boolean") {
    const n = t && `"${t}" `;
    throw new TypeError(n + "expected boolean, got type=" + typeof e);
  }
  return e;
}
function Tt(e) {
  if (typeof e == "bigint") {
    if (!ze(e))
      throw new RangeError("positive bigint expected, got " + e);
  } else
    xn(e);
  return e;
}
function Et(e, t = "") {
  if (typeof e != "number") {
    const n = t && `"${t}" `;
    throw new TypeError(n + "expected number, got type=" + typeof e);
  }
  if (!Number.isSafeInteger(e)) {
    const n = t && `"${t}" `;
    throw new RangeError(n + "expected safe integer, got " + e);
  }
}
function Ue(e) {
  const t = Tt(e).toString(16);
  return t.length & 1 ? "0" + t : t;
}
function Sn(e) {
  if (typeof e != "string")
    throw new TypeError("hex string expected, got " + typeof e);
  return e === "" ? Ye : BigInt("0x" + e);
}
function Je(e) {
  return Sn(At(e));
}
function Rn(e) {
  return Sn(At(Ar(Fe(e)).reverse()));
}
function Bt(e, t) {
  if (Rt(t), t === 0)
    throw new RangeError("zero length");
  e = Tt(e);
  const n = e.toString(16);
  if (n.length > t * 2)
    throw new RangeError("number too large");
  return En(n.padStart(t * 2, "0"));
}
function An(e, t) {
  return Bt(e, t).reverse();
}
function Ar(e) {
  return Uint8Array.from(ie(e));
}
function Tr(e) {
  if (typeof e != "string")
    throw new TypeError("ascii string expected, got " + typeof e);
  return Uint8Array.from(e, (t, n) => {
    const r = t.charCodeAt(0);
    if (t.length !== 1 || r > 127)
      throw new RangeError(`string contains non-ASCII character "${e[n]}" with code ${r} at position ${n}`);
    return r;
  });
}
const ze = (e) => typeof e == "bigint" && Ye <= e;
function Br(e, t, n) {
  return ze(e) && ze(t) && ze(n) && t <= e && e < n;
}
function Fr(e, t, n, r) {
  if (!Br(t, n, r))
    throw new RangeError("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function Ft(e) {
  if (e < Ye)
    throw new Error("expected non-negative bigint, got " + e);
  let t;
  for (t = 0; e > Ye; e >>= vt, t += 1)
    ;
  return t;
}
const Tn = (e) => (vt << BigInt(e)) - vt;
function Bn(e, t = {}, n = {}) {
  if (Object.prototype.toString.call(e) !== "[object Object]")
    throw new TypeError("expected valid options object");
  function r(i, s, a) {
    if (!a && s !== "function" && !Object.hasOwn(e, i))
      throw new TypeError(`param "${i}" is invalid: expected own property`);
    const l = e[i];
    if (a && l === void 0)
      return;
    const f = typeof l;
    if (f !== s || l === null)
      throw new TypeError(`param "${i}" is invalid: expected ${s}, got ${f}`);
  }
  const o = (i, s) => Object.entries(i).forEach(([a, l]) => r(a, l, s));
  o(t, !1), o(n, !0);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const G = /* @__PURE__ */ BigInt(0), Y = /* @__PURE__ */ BigInt(1), xe = /* @__PURE__ */ BigInt(2), Fn = /* @__PURE__ */ BigInt(3), On = /* @__PURE__ */ BigInt(4), Ln = /* @__PURE__ */ BigInt(5), Or = /* @__PURE__ */ BigInt(7), Cn = /* @__PURE__ */ BigInt(8), Lr = /* @__PURE__ */ BigInt(9), Nn = /* @__PURE__ */ BigInt(16);
function ae(e, t) {
  if (t <= G)
    throw new Error("mod: expected positive modulus, got " + t);
  const n = e % t;
  return n >= G ? n : t + n;
}
function oe(e, t, n) {
  if (t < G)
    throw new Error("pow2: expected non-negative exponent, got " + t);
  let r = e;
  for (; t-- > G; )
    r *= r, r %= n;
  return r;
}
function Xt(e, t) {
  if (e === G)
    throw new Error("invert: expected non-zero number");
  if (t <= G)
    throw new Error("invert: expected positive modulus, got " + t);
  let n = ae(e, t), r = t, o = G, i = Y;
  for (; n !== G; ) {
    const a = r / n, l = r - n * a, f = o - i * a;
    r = n, n = l, o = i, i = f;
  }
  if (r !== Y)
    throw new Error("invert: does not exist");
  return ae(o, t);
}
function Ot(e, t, n) {
  const r = e;
  if (!r.eql(r.sqr(t), n))
    throw new Error("Cannot find square root");
}
function Dn(e, t) {
  const n = e, r = (n.ORDER + Y) / On, o = n.pow(t, r);
  return Ot(n, o, t), o;
}
function Cr(e, t) {
  const n = e, r = (n.ORDER - Ln) / Cn, o = n.mul(t, xe), i = n.pow(o, r), s = n.mul(t, i), a = n.mul(n.mul(s, xe), i), l = n.mul(s, n.sub(a, n.ONE));
  return Ot(n, l, t), l;
}
function Nr(e) {
  const t = Qe(e), n = In(e), r = n(t, t.neg(t.ONE)), o = n(t, r), i = n(t, t.neg(r)), s = (e + Or) / Nn;
  return ((a, l) => {
    const f = a;
    let u = f.pow(l, s), d = f.mul(u, r);
    const m = f.mul(u, o), p = f.mul(u, i), g = f.eql(f.sqr(d), l), S = f.eql(f.sqr(m), l);
    u = f.cmov(u, d, g), d = f.cmov(p, m, S);
    const T = f.eql(f.sqr(d), l), B = f.cmov(u, d, T);
    return Ot(f, B, l), B;
  });
}
function In(e) {
  if (e < Fn)
    throw new Error("sqrt is not defined for small field");
  let t = e - Y, n = 0;
  for (; t % xe === G; )
    t /= xe, n++;
  let r = xe;
  const o = Qe(e);
  for (; Jt(o, r) === 1; )
    if (r++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (n === 1)
    return Dn;
  let i = o.pow(r, t);
  const s = (t + Y) / xe;
  return function(l, f) {
    const u = l;
    if (u.is0(f))
      return f;
    if (Jt(u, f) !== 1)
      throw new Error("Cannot find square root");
    let d = n, m = u.mul(u.ONE, i), p = u.pow(f, t), g = u.pow(f, s);
    for (; !u.eql(p, u.ONE); ) {
      if (u.is0(p))
        return u.ZERO;
      let S = 1, T = u.sqr(p);
      for (; !u.eql(T, u.ONE); )
        if (S++, T = u.sqr(T), S === d)
          throw new Error("Cannot find square root");
      const B = Y << BigInt(d - S - 1), V = u.pow(m, B);
      d = S, m = u.sqr(V), p = u.mul(p, m), g = u.mul(g, V);
    }
    return g;
  };
}
function Dr(e) {
  return e % On === Fn ? Dn : e % Cn === Ln ? Cr : e % Nn === Lr ? Nr(e) : In(e);
}
const Ir = [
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
function Pr(e) {
  const t = {
    ORDER: "bigint",
    BYTES: "number",
    BITS: "number"
  }, n = Ir.reduce((r, o) => (r[o] = "function", r), t);
  if (Bn(e, n), Et(e.BYTES, "BYTES"), Et(e.BITS, "BITS"), e.BYTES < 1 || e.BITS < 1)
    throw new Error("invalid field: expected BYTES/BITS > 0");
  if (e.ORDER <= Y)
    throw new Error("invalid field: expected ORDER > 1, got " + e.ORDER);
  return e;
}
function Mr(e, t, n) {
  const r = e;
  if (n < G)
    throw new Error("invalid exponent, negatives unsupported");
  if (n === G)
    return r.ONE;
  if (n === Y)
    return t;
  let o = r.ONE, i = t;
  for (; n > G; )
    n & Y && (o = r.mul(o, i)), i = r.sqr(i), n >>= Y;
  return o;
}
function Pn(e, t, n = !1) {
  const r = e, o = new Array(t.length).fill(n ? r.ZERO : void 0), i = t.reduce((a, l, f) => r.is0(l) ? a : (o[f] = a, r.mul(a, l)), r.ONE), s = r.inv(i);
  return t.reduceRight((a, l, f) => r.is0(l) ? a : (o[f] = r.mul(a, o[f]), r.mul(a, l)), s), o;
}
function Jt(e, t) {
  const n = e, r = (n.ORDER - Y) / xe, o = n.pow(t, r), i = n.eql(o, n.ONE), s = n.eql(o, n.ZERO), a = n.eql(o, n.neg(n.ONE));
  if (!i && !s && !a)
    throw new Error("invalid Legendre symbol result");
  return i ? 1 : s ? 0 : -1;
}
function Ur(e, t) {
  if (t !== void 0 && xn(t), e <= G)
    throw new Error("invalid n length: expected positive n, got " + e);
  if (t !== void 0 && t < 1)
    throw new Error("invalid n length: expected positive bit length, got " + t);
  const n = Ft(e);
  if (t !== void 0 && t < n)
    throw new Error(`invalid n length: expected bit length (${n}) >= n.length (${t})`);
  const r = t !== void 0 ? t : n, o = Math.ceil(r / 8);
  return { nBitLength: r, nByteLength: o };
}
const Qt = /* @__PURE__ */ new WeakMap();
class Mn {
  ORDER;
  BITS;
  BYTES;
  isLE;
  ZERO = G;
  ONE = Y;
  _lengths;
  _mod;
  constructor(t, n = {}) {
    if (t <= Y)
      throw new Error("invalid field: expected ORDER > 1, got " + t);
    let r;
    this.isLE = !1, n != null && typeof n == "object" && (typeof n.BITS == "number" && (r = n.BITS), typeof n.sqrt == "function" && Object.defineProperty(this, "sqrt", { value: n.sqrt, enumerable: !0 }), typeof n.isLE == "boolean" && (this.isLE = n.isLE), n.allowedLengths && (this._lengths = Object.freeze(n.allowedLengths.slice())), typeof n.modFromBytes == "boolean" && (this._mod = n.modFromBytes));
    const { nBitLength: o, nByteLength: i } = Ur(t, r);
    if (i > 2048)
      throw new Error("invalid field: expected ORDER of <= 2048 bytes");
    this.ORDER = t, this.BITS = o, this.BYTES = i, Object.freeze(this);
  }
  create(t) {
    return ae(t, this.ORDER);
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
    return (t & Y) === Y;
  }
  neg(t) {
    return ae(-t, this.ORDER);
  }
  eql(t, n) {
    return t === n;
  }
  sqr(t) {
    return ae(t * t, this.ORDER);
  }
  add(t, n) {
    return ae(t + n, this.ORDER);
  }
  sub(t, n) {
    return ae(t - n, this.ORDER);
  }
  mul(t, n) {
    return ae(t * n, this.ORDER);
  }
  pow(t, n) {
    return Mr(this, t, n);
  }
  div(t, n) {
    return ae(t * Xt(n, this.ORDER), this.ORDER);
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
    return Xt(t, this.ORDER);
  }
  sqrt(t) {
    let n = Qt.get(this);
    return n || Qt.set(this, n = Dr(this.ORDER)), n(this, t);
  }
  toBytes(t) {
    return this.isLE ? An(t, this.BYTES) : Bt(t, this.BYTES);
  }
  fromBytes(t, n = !1) {
    ie(t);
    const { _lengths: r, BYTES: o, isLE: i, ORDER: s, _mod: a } = this;
    if (r) {
      if (t.length < 1 || !r.includes(t.length) || t.length > o)
        throw new Error("Field.fromBytes: expected " + r + " bytes, got " + t.length);
      const f = new Uint8Array(o);
      f.set(t, i ? 0 : f.length - t.length), t = f;
    }
    if (t.length !== o)
      throw new Error("Field.fromBytes: expected " + o + " bytes, got " + t.length);
    let l = i ? Rn(t) : Je(t);
    if (a && (l = ae(l, s)), !n && !this.isValid(l))
      throw new Error("invalid field element: outside of range 0..ORDER");
    return l;
  }
  // TODO: we don't need it here, move out to separate fn
  invertBatch(t) {
    return Pn(this, t);
  }
  // We can't move this out because Fp6, Fp12 implement it
  // and it's unclear what to return in there.
  cmov(t, n, r) {
    return _t(r, "condition"), r ? n : t;
  }
}
Object.freeze(Mn.prototype);
function Qe(e, t = {}) {
  return new Mn(e, t);
}
function Un(e) {
  if (typeof e != "bigint")
    throw new Error("field order must be bigint");
  if (e <= Y)
    throw new Error("field order must be greater than 1");
  const t = Ft(e - Y);
  return Math.ceil(t / 8);
}
function qr(e) {
  const t = Un(e);
  return t + Math.ceil(t / 2);
}
function Vr(e, t, n = !1) {
  ie(e);
  const r = e.length, o = Un(t), i = Math.max(qr(t), 16);
  if (r < i || r > 1024)
    throw new Error("expected " + i + "-1024 bytes of input, got " + r);
  const s = n ? Rn(e) : Je(e), a = ae(s, t - Y) + Y;
  return n ? An(a, o) : Bt(a, o);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Be = /* @__PURE__ */ BigInt(0), Se = /* @__PURE__ */ BigInt(1);
function Ke(e, t) {
  const n = t.negate();
  return e ? n : t;
}
function en(e, t) {
  const n = Pn(e.Fp, t.map((r) => r.Z));
  return t.map((r, o) => e.fromAffine(r.toAffine(n[o])));
}
function qn(e, t) {
  if (!Number.isSafeInteger(e) || e <= 0 || e > t)
    throw new Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function lt(e, t) {
  qn(e, t);
  const n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), o = 2 ** e, i = Tn(e), s = BigInt(e);
  return { windows: n, windowSize: r, mask: i, maxNumber: o, shiftBy: s };
}
function tn(e, t, n) {
  const { windowSize: r, mask: o, maxNumber: i, shiftBy: s } = n;
  let a = Number(e & o), l = e >> s;
  a > r && (a -= i, l += Se);
  const f = t * r, u = f + Math.abs(a) - 1, d = a === 0, m = a < 0, p = t % 2 !== 0;
  return { nextN: l, offset: u, isZero: d, isNeg: m, isNegF: p, offsetF: f };
}
const ut = /* @__PURE__ */ new WeakMap(), Vn = /* @__PURE__ */ new WeakMap();
function ft(e) {
  return Vn.get(e) || 1;
}
function nn(e) {
  if (e !== Be)
    throw new Error("invalid wNAF");
}
class Wr {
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
    for (; n > Be; )
      n & Se && (r = r.add(o)), o = o.double(), n >>= Se;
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
    const { windows: r, windowSize: o } = lt(n, this.bits), i = [];
    let s = t, a = s;
    for (let l = 0; l < r; l++) {
      a = s, i.push(a);
      for (let f = 1; f < o; f++)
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
    const s = lt(t, this.bits);
    for (let a = 0; a < s.windows; a++) {
      const { nextN: l, offset: f, isZero: u, isNeg: d, isNegF: m, offsetF: p } = tn(r, a, s);
      r = l, u ? i = i.add(Ke(m, n[p])) : o = o.add(Ke(d, n[f]));
    }
    return nn(r), { p: o, f: i };
  }
  /**
   * Implements unsafe EC multiplication using precomputed tables
   * and w-ary non-adjacent form.
   * @param acc - accumulator point to add result of multiplication
   * @returns point
   */
  wNAFUnsafe(t, n, r, o = this.ZERO) {
    const i = lt(t, this.bits);
    for (let s = 0; s < i.windows && r !== Be; s++) {
      const { nextN: a, offset: l, isZero: f, isNeg: u } = tn(r, s, i);
      if (r = a, !f) {
        const d = n[l];
        o = o.add(u ? d.negate() : d);
      }
    }
    return nn(r), o;
  }
  getPrecomputes(t, n, r) {
    let o = ut.get(n);
    return o || (o = this.precomputeWindow(n, t), t !== 1 && (typeof r == "function" && (o = r(o)), ut.set(n, o))), o;
  }
  cached(t, n, r) {
    const o = ft(t);
    return this.wNAF(o, this.getPrecomputes(o, t, r), n);
  }
  unsafe(t, n, r, o) {
    const i = ft(t);
    return i === 1 ? this._unsafeLadder(t, n, o) : this.wNAFUnsafe(i, this.getPrecomputes(i, t, r), n, o);
  }
  // We calculate precomputes for elliptic curve point multiplication
  // using windowed method. This specifies window size and
  // stores precomputed values. Usually only base point would be precomputed.
  createCache(t, n) {
    qn(n, this.bits), Vn.set(t, n), ut.delete(t);
  }
  hasCache(t) {
    return ft(t) !== 1;
  }
}
function $r(e, t, n, r) {
  let o = t, i = e.ZERO, s = e.ZERO;
  for (; n > Be || r > Be; )
    n & Se && (i = i.add(o)), r & Se && (s = s.add(o)), o = o.double(), n >>= Se, r >>= Se;
  return { p1: i, p2: s };
}
function rn(e, t, n) {
  if (t) {
    if (t.ORDER !== e)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return Pr(t), t;
  } else
    return Qe(e, { isLE: n });
}
function zr(e, t, n = {}, r) {
  if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object")
    throw new Error(`expected valid ${e} CURVE object`);
  for (const l of ["p", "n", "h"]) {
    const f = t[l];
    if (!(typeof f == "bigint" && f > Be))
      throw new Error(`CURVE.${l} must be positive bigint`);
  }
  const o = rn(t.p, n.Fp, r), i = rn(t.n, n.Fn, r), a = ["Gx", "Gy", "a", "b"];
  for (const l of a)
    if (!o.isValid(t[l]))
      throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);
  return t = Object.freeze(Object.assign({}, t)), { CURVE: t, Fp: o, Fn: i };
}
function jr(e, t) {
  return function(r) {
    const o = e(r);
    return { secretKey: o, publicKey: t(o) };
  };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const on = (e, t) => (e + (e >= 0 ? t : -t) / Yr) / t;
function Hr(e, t, n) {
  Fr("scalar", e, ke, n);
  const [[r, o], [i, s]] = t, a = on(s * e, n), l = on(-o * e, n);
  let f = e - a * r - l * i, u = -a * o - l * s;
  const d = f < ke, m = u < ke;
  d && (f = -f), m && (u = -u);
  const p = Tn(Math.ceil(Ft(n) / 2)) + Ce;
  if (f < ke || f >= p || u < ke || u >= p)
    throw new Error("splitScalar (endomorphism): failed for k");
  return { k1neg: d, k1: f, k2neg: m, k2: u };
}
class Zr extends Error {
  constructor(t = "") {
    super(t);
  }
}
const pe = {
  // asn.1 DER encoding utils
  Err: Zr,
  // Basic building block is TLV (Tag-Length-Value)
  _tlv: {
    encode: (e, t) => {
      const { Err: n } = pe;
      if (Et(e, "tag"), e < 0 || e > 255)
        throw new n("tlv.encode: wrong tag");
      if (typeof t != "string")
        throw new TypeError('"data" expected string, got type=' + typeof t);
      if (t.length & 1)
        throw new n("tlv.encode: unpadded data");
      const r = t.length / 2, o = Ue(r);
      if (o.length / 2 & 128)
        throw new n("tlv.encode: long form length too big");
      const i = r > 127 ? Ue(o.length / 2 | 128) : "";
      return Ue(e) + i + o + t;
    },
    // v - value, l - left bytes (unparsed)
    decode(e, t) {
      const { Err: n } = pe;
      t = ie(t, void 0, "DER data");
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
        const l = o & 127;
        if (!l)
          throw new n("tlv.decode(long): indefinite length not supported");
        if (l > 4)
          throw new n("tlv.decode(long): byte length is too big");
        const f = t.subarray(r, r + l);
        if (f.length !== l)
          throw new n("tlv.decode: length bytes not complete");
        if (f[0] === 0)
          throw new n("tlv.decode(long): zero leftmost byte");
        for (const u of f)
          s = s << 8 | u;
        if (r += l, s < 128)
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
      const { Err: t } = pe;
      if (Tt(e), e < ke)
        throw new t("integer: negative integers are not allowed");
      let n = Ue(e);
      if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1)
        throw new t("unexpected DER parsing assertion: unpadded hex");
      return n;
    },
    decode(e) {
      const { Err: t } = pe;
      if (e.length < 1)
        throw new t("invalid signature integer: empty");
      if (e[0] & 128)
        throw new t("invalid signature integer: negative");
      if (e.length > 1 && e[0] === 0 && !(e[1] & 128))
        throw new t("invalid signature integer: unnecessary leading zero");
      return Je(e);
    }
  },
  toSig(e) {
    const { Err: t, _int: n, _tlv: r } = pe, o = ie(e, void 0, "signature"), { v: i, l: s } = r.decode(48, o);
    if (s.length)
      throw new t("invalid signature: left bytes after parsing");
    const { v: a, l } = r.decode(2, i), { v: f, l: u } = r.decode(2, l);
    if (u.length)
      throw new t("invalid signature: left bytes after parsing");
    return { r: n.decode(a), s: n.decode(f) };
  },
  hexFromSig(e) {
    const { _tlv: t, _int: n } = pe, r = t.encode(2, n.encode(e.r)), o = t.encode(2, n.encode(e.s)), i = r + o;
    return t.encode(48, i);
  }
};
Object.freeze(pe._tlv);
Object.freeze(pe._int);
Object.freeze(pe);
const ke = /* @__PURE__ */ BigInt(0), Ce = /* @__PURE__ */ BigInt(1), Yr = /* @__PURE__ */ BigInt(2), qe = /* @__PURE__ */ BigInt(3), Kr = /* @__PURE__ */ BigInt(4);
function Gr(e, t = {}) {
  const n = zr("weierstrass", e, t), r = n.Fp, o = n.Fn;
  let i = n.CURVE;
  const { h: s, n: a } = i;
  Bn(t, {}, {
    allowInfinityPoint: "boolean",
    clearCofactor: "function",
    isTorsionFree: "function",
    fromBytes: "function",
    toBytes: "function",
    endo: "object"
  });
  const { endo: l, allowInfinityPoint: f } = t;
  if (l && (!r.is0(i.a) || typeof l.beta != "bigint" || !Array.isArray(l.basises)))
    throw new Error('invalid endo: expected "beta": bigint and "basises": array');
  const u = Jr(r, o);
  function d() {
    if (!r.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function m(j, h, v) {
    if (f && h.is0())
      return Uint8Array.of(0);
    const { x: A, y: F } = h.toAffine(), M = r.toBytes(A);
    if (_t(v, "isCompressed"), v) {
      d();
      const O = !r.isOdd(F);
      return Ze(Xr(O), M);
    } else
      return Ze(Uint8Array.of(4), M, r.toBytes(F));
  }
  function p(j) {
    ie(j, void 0, "Point");
    const { publicKey: h, publicKeyUncompressed: v } = u, A = j.length, F = j[0], M = j.subarray(1);
    if (f && A === 1 && F === 0)
      return { x: r.ZERO, y: r.ZERO };
    if (A === h && (F === 2 || F === 3)) {
      const O = r.fromBytes(M);
      if (!r.isValid(O))
        throw new Error("bad point: is not on curve, wrong x");
      const L = T(O);
      let x;
      try {
        x = r.sqrt(L);
      } catch (J) {
        const H = J instanceof Error ? ": " + J.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + H);
      }
      d();
      const C = r.isOdd(x);
      return (F & 1) === 1 !== C && (x = r.neg(x)), { x: O, y: x };
    } else if (A === v && F === 4) {
      const O = r.BYTES, L = r.fromBytes(M.subarray(0, O)), x = r.fromBytes(M.subarray(O, O * 2));
      if (!B(L, x))
        throw new Error("bad point: is not on curve");
      return { x: L, y: x };
    } else
      throw new Error(`bad point: got length ${A}, expected compressed=${h} or uncompressed=${v}`);
  }
  const g = t.toBytes === void 0 ? m : t.toBytes, S = t.fromBytes === void 0 ? p : t.fromBytes;
  function T(j) {
    const h = r.sqr(j), v = r.mul(h, j);
    return r.add(r.add(v, r.mul(j, i.a)), i.b);
  }
  function B(j, h) {
    const v = r.sqr(h), A = T(j);
    return r.eql(v, A);
  }
  if (!B(i.Gx, i.Gy))
    throw new Error("bad curve params: generator point");
  const V = r.mul(r.pow(i.a, qe), Kr), D = r.mul(r.sqr(i.b), BigInt(27));
  if (r.is0(r.add(V, D)))
    throw new Error("bad curve params: a or b");
  function b(j, h, v = !1) {
    if (!r.isValid(h) || v && r.is0(h))
      throw new Error(`bad point coordinate ${j}`);
    return h;
  }
  function k(j) {
    if (!(j instanceof R))
      throw new Error("Weierstrass Point expected");
  }
  function U(j) {
    if (!l || !l.basises)
      throw new Error("no endo");
    return Hr(j, l.basises, o.ORDER);
  }
  function $(j, h, v, A, F) {
    return v = new R(r.mul(v.X, j), v.Y, v.Z), h = Ke(A, h), v = Ke(F, v), h.add(v);
  }
  class R {
    // base / generator point
    static BASE = new R(i.Gx, i.Gy, r.ONE);
    // zero / infinity / identity point
    static ZERO = new R(r.ZERO, r.ONE, r.ZERO);
    // 0, 1, 0
    // math field
    static Fp = r;
    // scalar field
    static Fn = o;
    X;
    Y;
    Z;
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(h, v, A) {
      this.X = b("x", h), this.Y = b("y", v, !0), this.Z = b("z", A), Object.freeze(this);
    }
    static CURVE() {
      return i;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(h) {
      const { x: v, y: A } = h || {};
      if (!h || !r.isValid(v) || !r.isValid(A))
        throw new Error("invalid affine point");
      if (h instanceof R)
        throw new Error("projective point not allowed");
      return r.is0(v) && r.is0(A) ? R.ZERO : new R(v, A, r.ONE);
    }
    static fromBytes(h) {
      const v = R.fromAffine(S(ie(h, void 0, "point")));
      return v.assertValidity(), v;
    }
    static fromHex(h) {
      return R.fromBytes(Rr(h));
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
    precompute(h = 8, v = !0) {
      return se.createCache(this, h), v || this.multiply(qe), this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      const h = this;
      if (h.is0()) {
        if (t.allowInfinityPoint && r.is0(h.X) && r.eql(h.Y, r.ONE) && r.is0(h.Z))
          return;
        throw new Error("bad point: ZERO");
      }
      const { x: v, y: A } = h.toAffine();
      if (!r.isValid(v) || !r.isValid(A))
        throw new Error("bad point: x or y not field elements");
      if (!B(v, A))
        throw new Error("bad point: equation left != right");
      if (!h.isTorsionFree())
        throw new Error("bad point: not in prime-order subgroup");
    }
    hasEvenY() {
      const { y: h } = this.toAffine();
      if (!r.isOdd)
        throw new Error("Field doesn't support isOdd");
      return !r.isOdd(h);
    }
    /** Compare one point to another. */
    equals(h) {
      k(h);
      const { X: v, Y: A, Z: F } = this, { X: M, Y: O, Z: L } = h, x = r.eql(r.mul(v, L), r.mul(M, F)), C = r.eql(r.mul(A, L), r.mul(O, F));
      return x && C;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new R(this.X, r.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { a: h, b: v } = i, A = r.mul(v, qe), { X: F, Y: M, Z: O } = this;
      let L = r.ZERO, x = r.ZERO, C = r.ZERO, I = r.mul(F, F), J = r.mul(M, M), H = r.mul(O, O), q = r.mul(F, M);
      return q = r.add(q, q), C = r.mul(F, O), C = r.add(C, C), L = r.mul(h, C), x = r.mul(A, H), x = r.add(L, x), L = r.sub(J, x), x = r.add(J, x), x = r.mul(L, x), L = r.mul(q, L), C = r.mul(A, C), H = r.mul(h, H), q = r.sub(I, H), q = r.mul(h, q), q = r.add(q, C), C = r.add(I, I), I = r.add(C, I), I = r.add(I, H), I = r.mul(I, q), x = r.add(x, I), H = r.mul(M, O), H = r.add(H, H), I = r.mul(H, q), L = r.sub(L, I), C = r.mul(H, J), C = r.add(C, C), C = r.add(C, C), new R(L, x, C);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(h) {
      k(h);
      const { X: v, Y: A, Z: F } = this, { X: M, Y: O, Z: L } = h;
      let x = r.ZERO, C = r.ZERO, I = r.ZERO;
      const J = i.a, H = r.mul(i.b, qe);
      let q = r.mul(v, M), Z = r.mul(A, O), ee = r.mul(F, L), le = r.add(v, A), K = r.add(M, O);
      le = r.mul(le, K), K = r.add(q, Z), le = r.sub(le, K), K = r.add(v, F);
      let te = r.add(M, L);
      return K = r.mul(K, te), te = r.add(q, ee), K = r.sub(K, te), te = r.add(A, F), x = r.add(O, L), te = r.mul(te, x), x = r.add(Z, ee), te = r.sub(te, x), I = r.mul(J, K), x = r.mul(H, ee), I = r.add(x, I), x = r.sub(Z, I), I = r.add(Z, I), C = r.mul(x, I), Z = r.add(q, q), Z = r.add(Z, q), ee = r.mul(J, ee), K = r.mul(H, K), Z = r.add(Z, ee), ee = r.sub(q, ee), ee = r.mul(J, ee), K = r.add(K, ee), q = r.mul(Z, K), C = r.add(C, q), q = r.mul(te, K), x = r.mul(le, x), x = r.sub(x, q), q = r.mul(le, Z), I = r.mul(te, I), I = r.add(I, q), new R(x, C, I);
    }
    subtract(h) {
      return k(h), this.add(h.negate());
    }
    is0() {
      return this.equals(R.ZERO);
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
    multiply(h) {
      const { endo: v } = t;
      if (!o.isValidNot0(h))
        throw new RangeError("invalid scalar: out of range");
      let A, F;
      const M = (O) => se.cached(this, O, (L) => en(R, L));
      if (v) {
        const { k1neg: O, k1: L, k2neg: x, k2: C } = U(h), { p: I, f: J } = M(L), { p: H, f: q } = M(C);
        F = J.add(q), A = $(v.beta, I, H, O, x);
      } else {
        const { p: O, f: L } = M(h);
        A = O, F = L;
      }
      return en(R, [A, F])[0];
    }
    /**
     * Non-constant-time multiplication. Uses double-and-add algorithm.
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(h) {
      const { endo: v } = t, A = this, F = h;
      if (!o.isValid(F))
        throw new RangeError("invalid scalar: out of range");
      if (F === ke || A.is0())
        return R.ZERO;
      if (F === Ce)
        return A;
      if (se.hasCache(this))
        return this.multiply(F);
      if (v) {
        const { k1neg: M, k1: O, k2neg: L, k2: x } = U(F), { p1: C, p2: I } = $r(R, A, O, x);
        return $(v.beta, C, I, M, L);
      } else
        return se.unsafe(A, F);
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * (X, Y, Z) ∋ (x=X/Z, y=Y/Z).
     * @param invertedZ - Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(h) {
      const v = this;
      let A = h;
      const { X: F, Y: M, Z: O } = v;
      if (r.eql(O, r.ONE))
        return { x: F, y: M };
      const L = v.is0();
      A == null && (A = L ? r.ONE : r.inv(O));
      const x = r.mul(F, A), C = r.mul(M, A), I = r.mul(O, A);
      if (L)
        return { x: r.ZERO, y: r.ZERO };
      if (!r.eql(I, r.ONE))
        throw new Error("invZ was invalid");
      return { x, y: C };
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      const { isTorsionFree: h } = t;
      return s === Ce ? !0 : h ? h(R, this) : se.unsafe(this, a).is0();
    }
    clearCofactor() {
      const { clearCofactor: h } = t;
      return s === Ce ? this : h ? h(R, this) : this.multiplyUnsafe(s);
    }
    isSmallOrder() {
      return s === Ce ? this.is0() : this.clearCofactor().is0();
    }
    toBytes(h = !0) {
      return _t(h, "isCompressed"), this.assertValidity(), g(R, this, h);
    }
    toHex(h = !0) {
      return Sr(this.toBytes(h));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const ve = o.BITS, se = new Wr(R, t.endo ? Math.ceil(ve / 2) : ve);
  return ve >= 8 && R.BASE.precompute(8), Object.freeze(R.prototype), Object.freeze(R), R;
}
function Xr(e) {
  return Uint8Array.of(e ? 2 : 3);
}
function Jr(e, t) {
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
const et = {
  p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: BigInt(1),
  a: BigInt(0),
  b: BigInt(7),
  Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
  Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, Qr = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
    [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
  ]
}, eo = /* @__PURE__ */ BigInt(0), kt = /* @__PURE__ */ BigInt(2);
function to(e) {
  const t = et.p, n = BigInt(3), r = BigInt(6), o = BigInt(11), i = BigInt(22), s = BigInt(23), a = BigInt(44), l = BigInt(88), f = e * e * e % t, u = f * f * e % t, d = oe(u, n, t) * u % t, m = oe(d, n, t) * u % t, p = oe(m, kt, t) * f % t, g = oe(p, o, t) * p % t, S = oe(g, i, t) * g % t, T = oe(S, a, t) * S % t, B = oe(T, l, t) * T % t, V = oe(B, a, t) * S % t, D = oe(V, n, t) * u % t, b = oe(D, s, t) * g % t, k = oe(b, r, t) * f % t, U = oe(k, kt, t);
  if (!Ge.eql(Ge.sqr(U), e))
    throw new Error("Cannot find square root");
  return U;
}
const Ge = Qe(et.p, { sqrt: to }), Oe = /* @__PURE__ */ Gr(et, {
  Fp: Ge,
  endo: Qr
}), sn = {};
function Xe(e, ...t) {
  let n = sn[e];
  if (n === void 0) {
    const r = Gt(Tr(e));
    n = Ze(r, r), sn[e] = n;
  }
  return Gt(Ze(n, ...t));
}
const tt = (e) => e.toBytes(!0).slice(1), nt = (e) => e % kt === eo;
function Wn(e) {
  const { Fn: t, BASE: n } = Oe, r = t.fromBytes(e), o = n.multiply(r);
  return { scalar: nt(o.y) ? r : t.neg(r), bytes: tt(o) };
}
function $n(e) {
  const t = Ge;
  if (!t.isValidNot0(e))
    throw new Error("invalid x: Fail if x ≥ p");
  const n = t.create(e * e), r = t.create(n * e + BigInt(7));
  let o = t.sqrt(r);
  nt(o) || (o = t.neg(o));
  const i = Oe.fromAffine({ x: e, y: o });
  return i.assertValidity(), i;
}
const Te = Je;
function zn(...e) {
  return Oe.Fn.create(Te(Xe("BIP0340/challenge", ...e)));
}
function an(e) {
  return Wn(e).bytes;
}
function no(e, t, n = kn(32)) {
  const { Fn: r, BASE: o } = Oe, i = ie(e, void 0, "message"), { bytes: s, scalar: a } = Wn(t), l = ie(n, 32, "auxRand"), f = r.toBytes(a ^ Te(Xe("BIP0340/aux", l))), u = Xe("BIP0340/nonce", f, s, i), d = r.create(Te(u));
  if (d === 0n)
    throw new Error("sign failed: k is zero");
  const m = o.multiply(d), p = nt(m.y) ? d : r.neg(d), g = tt(m), S = zn(g, s, i), T = new Uint8Array(64);
  if (T.set(g, 0), T.set(r.toBytes(r.create(p + S * a)), 32), !jn(T, i, s))
    throw new Error("sign: Invalid signature produced");
  return T;
}
function jn(e, t, n) {
  const { Fp: r, Fn: o, BASE: i } = Oe, s = ie(e, 64, "signature"), a = ie(t, void 0, "message"), l = ie(n, 32, "publicKey");
  try {
    const f = $n(Te(l)), u = Te(s.subarray(0, 32));
    if (!r.isValidNot0(u))
      return !1;
    const d = Te(s.subarray(32, 64));
    if (!o.isValidNot0(d))
      return !1;
    const m = zn(o.toBytes(u), tt(f), a), p = i.multiplyUnsafe(d).add(f.multiplyUnsafe(o.neg(m))), { x: g, y: S } = p.toAffine();
    return !(p.is0() || !nt(S) || g !== u);
  } catch {
    return !1;
  }
}
const Ve = /* @__PURE__ */ (() => {
  const n = (r) => (r = r === void 0 ? kn(48) : r, Vr(r, et.n));
  return Object.freeze({
    keygen: jr(n, an),
    getPublicKey: an,
    sign: no,
    verify: jn,
    Point: Oe,
    utils: Object.freeze({
      randomSecretKey: n,
      taggedHash: Xe,
      lift_x: $n,
      pointToBytes: tt
    }),
    lengths: Object.freeze({
      secretKey: 32,
      publicKey: 32,
      publicKeyHasPrefix: !1,
      signature: 64,
      seed: 48
    })
  });
})(), dt = 1077, pt = 21077, cn = 120, ro = 65536;
function Le(e) {
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function ln(e, t) {
  if (typeof e != "string" || e.length !== t * 2 || !/^[a-f0-9]+$/.test(e))
    throw new Error("Invalid Nostr event key or signature.");
  return Uint8Array.from(e.match(/../g), (n) => parseInt(n, 16));
}
function un({ pubkey: e, created_at: t, kind: n, tags: r, content: o }) {
  return St(JSON.stringify([0, e, t, n, r, o]));
}
async function oo({ mesh: e, relay: t, deviceId: n, signal: r, onMessage: o, onClose: i, discoveryOnly: s = !1 }) {
  const a = Le(await St("myownmesh-cloud-mesh-v1:" + e));
  r.throwIfAborted();
  const l = Ve.utils.randomSecretKey(), f = Le(Ve.getPublicKey(l)), u = new WebSocket(t), d = /* @__PURE__ */ new Set();
  let m = Promise.resolve(), p = Promise.resolve(), g = !1;
  function S(T, B, V = {}) {
    return p = p.then(async () => {
      if (r.aborted || u.readyState !== WebSocket.OPEN) return;
      const D = T === "announce", b = [["r", a]];
      B && b.push(["p", B]);
      const k = {
        pubkey: f,
        created_at: Math.floor(Date.now() / 1e3),
        kind: D ? dt : pt,
        tags: b,
        content: JSON.stringify({ from: n, to: B, peer_id: n, kind: T, ...V })
      }, U = await un(k);
      !r.aborted && u.readyState === WebSocket.OPEN && (je(e, D, "sent"), u.send(JSON.stringify(["EVENT", {
        ...k,
        id: Le(U),
        sig: Le(Ve.sign(U, l))
      }])));
    }).catch(() => i("Couldn't send to the venue.")), p;
  }
  return u.addEventListener("message", (T) => {
    typeof T.data != "string" || T.data.length > ro || (m = m.then(async () => {
      if (r.aborted) return;
      const [B, V, D] = JSON.parse(T.data), b = V === "presence" && D?.kind === dt, k = V === "negotiation" && D?.kind === pt;
      if (B !== "EVENT" || !b && !k || D.pubkey === f || d.has(D.id) || !Array.isArray(D.tags) || !D.tags.some((R) => R[0] === "r" && R[1] === a) || !Number.isInteger(D.created_at) || Math.abs(Date.now() / 1e3 - D.created_at) > cn) return;
      const U = JSON.parse(D.content);
      if (U.peer_id !== U.from || U.from === n || (b ? U.kind !== "announce" || U.to != null : !["offer", "answer", "candidate"].includes(U.kind) || U.to !== n)) return;
      const $ = await un(D);
      D.id !== Le($) || !Ve.verify(ln(D.sig, 64), $, ln(D.pubkey, 32)) || (d.add(D.id), d.size > 256 && d.delete(d.values().next().value), r.aborted || (je(e, b, "received"), o(U)));
    }).catch(() => {
    }));
  }), r.addEventListener("abort", () => u.close(), { once: !0 }), await new Promise((T, B) => {
    const V = setTimeout(() => {
      B(new Error("The venue did not respond within 10 seconds.")), u.close();
    }, 1e4);
    u.addEventListener("open", () => {
      if (clearTimeout(V), r.aborted) {
        B(r.reason);
        return;
      }
      const D = Math.floor(Date.now() / 1e3) - cn;
      u.send(JSON.stringify(["REQ", "presence", {
        kinds: [dt],
        "#r": [a],
        since: D,
        limit: s ? 512 : 32
      }])), s || u.send(JSON.stringify(["REQ", "negotiation", {
        kinds: [pt],
        "#r": [a],
        "#p": [n],
        since: D
      }])), g = !0, T();
    }, { once: !0 }), u.addEventListener("close", () => {
      l.fill(0), clearTimeout(V), g ? r.aborted || i("The venue disconnected.") : B(new Error("Couldn't open the venue. Check its address and TLS certificate."));
    }, { once: !0 });
  }), {
    announce: () => S("announce", null, { caps: ["ptag"] }),
    direct: (T, B, V) => S(B, T, V)
  };
}
const fn = mn, io = [
  { urls: yn },
  { urls: gn, username: bn, credential: vn }
], so = 12, ao = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function $l(e, t) {
  const n = e.trim().toLowerCase();
  if (n === We) throw new Error("Use Find local devices to join the Local mesh.");
  if (!/^[a-z0-9_-]{3,64}$/.test(n))
    throw new Error("Use 3 to 64 letters, numbers, hyphens, or underscores for the mesh name.");
  let r;
  try {
    r = new URL(t.trim() || fn);
  } catch {
    throw new Error("Enter a valid venue WebSocket URL.");
  }
  const o = ["localhost", "127.0.0.1", "[::1]"].includes(r.hostname);
  if (r.protocol !== "wss:" && !(o && r.protocol === "ws:") || r.username || r.password || r.search || r.hash)
    throw new Error("Use a wss:// venue URL. Local test venues can use ws://.");
  const i = r.href === fn + "/" ? io : [];
  return { mesh: n, relay: r.href, iceServers: i };
}
function zl(e, t, { onStatus: n, onDevices: r, onChannel: o, onMeshFrame: i }, { targetPeer: s, mode: a, allowPeer: l, denial: f, local: u } = {}) {
  const d = new AbortController(), m = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), g = { ...t };
  let S, T, B;
  function V(b = "Disconnected") {
    if (!d.signal.aborted) {
      d.abort(), clearInterval(T), clearTimeout(B);
      for (const k of m.values()) k.close(!0);
      n("idle", b), r([]);
    }
  }
  function D(b) {
    const k = b.from;
    if (a === "announce" || a === "answer" && b.kind === "announce" || s && k !== s || l && !l(k)) return;
    let U = m.get(k);
    if (!U) {
      if (m.size >= so || !["announce", "offer", "candidate"].includes(b.kind)) return;
      try {
        Ae(k, 32);
      } catch {
        return;
      }
      U = fr({
        mesh: e.mesh,
        identity: g,
        boot: ao,
        peerId: k,
        iceServers: e.iceServers,
        initiate: !!s,
        governance: !!i,
        denial: f,
        direct: ($, R) => S.direct(k, $, R),
        onDevice: ($) => {
          if (d.signal.aborted) return;
          const R = p.get(k);
          p.set(k, { ...$, roundTripMs: $.roundTripMs ?? R?.roundTripMs }), r(Array.from(p.values()));
        },
        onChannel: o,
        onMeshFrame: i,
        onClose: () => {
          m.delete(k), p.delete(k) && (r(Array.from(p.values())), i && !d.signal.aborted && (!l || l(k)) && !B && (B = setTimeout(() => {
            B = void 0, S?.announce();
          }, 2e3)));
        }
      }), m.set(k, U);
    }
    U.handle(b);
  }
  return n("connecting", "Opening the venue…"), tr().then(() => {
    if (!d.signal.aborted)
      return u ? dr({
        identity: t,
        nearby: u === "nearby",
        signal: d.signal,
        onMessage: D,
        onClose: V
      }) : oo({
        ...e,
        deviceId: t.id,
        signal: d.signal,
        onMessage: D,
        onClose: V,
        discoveryOnly: a === "announce"
      });
  }).then((b) => {
    !b || d.signal.aborted || (S = b, n("joined", "Joined " + e.mesh), s || (S.announce(), T = setInterval(() => void S.announce(), 3e4)));
  }).catch((b) => V(b.message)), {
    close: V,
    rename(b) {
      if (!(d.signal.aborted || b === g.name)) {
        g.name = b;
        for (const k of m.values()) k.publishPresence();
      }
    },
    setProfile(b) {
      if (!(d.signal.aborted || Object.keys(b).every((k) => g[k] === b[k]))) {
        Object.assign(g, b);
        for (const k of m.values()) k.publishPresence();
      }
    },
    prunePeers(b) {
      for (const [k, U] of m)
        b(k) || U.close(!0);
    },
    sendMeshFrame(b, k) {
      return m.get(b)?.sendMeshFrame(k) ?? !1;
    },
    publishPresence(b, k) {
      m.get(b)?.publishPresence(k);
    },
    hasPeer(b) {
      return !d.signal.aborted && p.has(b);
    },
    receiver(b, k) {
      return m.get(b.split("-")[0])?.receiver(k);
    },
    canSendMedia(b) {
      return m.get(b)?.canSendMedia() ?? !1;
    },
    sendChannel(b, k, U) {
      return m.get(b.split("-")[0])?.sendChannel(k, U) ?? !1;
    },
    reconnectPeer(b) {
      const k = m.get(b);
      return !k || !S || d.signal.aborted ? !1 : (k.close(!0), S.announce(), !0);
    },
    probe(b) {
      return m.get(b)?.ping() ?? Promise.reject(new Error("The device is offline."));
    }
  };
}
const De = "mesh-history", co = 128;
function be({ mesh: e, relay: t }) {
  return JSON.stringify([t, e]);
}
async function xt() {
  const e = await fe("readonly", (n) => n.get(De));
  if (e) return { ...e, enabled: Lt(e) };
  const t = await fe("readonly", (n) => n.get("last-mesh"));
  return { active: null, enabled: [], last: t, meshes: t ? [t] : [] };
}
function Lt(e) {
  return e.enabled ?? (e.active ? [e.active] : []);
}
async function jl({ mesh: e, relay: t, iceServers: n, relays: r }, o) {
  const i = { mesh: e, relay: t, iceServers: n, relays: r }, s = await xt();
  let a;
  return await fe("readwrite", (l) => {
    const f = l.get(De);
    return f.onsuccess = () => {
      const u = f.result ?? s, d = be(i), m = Lt(u).filter((p) => be(p) !== d);
      o && m.unshift(i), a = {
        enabled: m,
        active: m[0] ?? null,
        last: i,
        meshes: [i, ...u.meshes.filter((p) => be(p) !== d)]
      }, l.put(a, De);
    }, f;
  }), a;
}
async function Hl(e) {
  const t = await xt(), n = be(e);
  return await fe("readwrite", (r) => {
    const o = r.get(De);
    return o.onsuccess = () => {
      const i = o.result ?? t, s = i.meshes.filter((u) => be(u) !== n), a = Lt(i).filter((u) => be(u) !== n), l = a[0] ?? null, f = i.last && be(i.last) !== n ? i.last : s[0];
      r.put({ enabled: a, active: l, last: f, meshes: s }, De), r.delete(rt(e));
    }, o;
  }), xt();
}
function rt(e) {
  return ["mesh-roster", be(e)];
}
async function Zl(e) {
  return await fe("readonly", (t) => t.get(rt(e))) ?? [];
}
function lo(e, t) {
  const n = [];
  for (const r of t)
    JSON.stringify(e.get(r.id)) !== JSON.stringify(r) && (e.delete(r.id), e.set(r.id, r), n.push(r));
  for (const r of e.keys()) {
    if (e.size <= co) break;
    e.delete(r);
  }
  return n;
}
function Yl(e, t) {
  const n = rt(e);
  return fe("readwrite", (r) => {
    const o = r.get(n);
    return o.onsuccess = () => {
      const i = new Map((o.result ?? []).map((s) => [s.id, s]));
      lo(i, t), r.put(Array.from(i.values()), n);
    }, o;
  });
}
function Kl(e, t) {
  const n = rt(e);
  return fe("readwrite", (r) => {
    const o = r.get(n);
    return o.onsuccess = () => r.put((o.result ?? []).filter((i) => i.id !== t), n), o;
  });
}
export {
  Xs as $,
  Ea as A,
  ka as B,
  xa as C,
  _a as D,
  va as E,
  za as F,
  Ya as G,
  Mc as H,
  Mo as I,
  Ga as J,
  ec as K,
  We as L,
  pn as M,
  ta as N,
  Zs as O,
  Ys as P,
  Gs as Q,
  Js as R,
  Qs as S,
  ea as T,
  Ks as U,
  sl as V,
  Nc as W,
  il as X,
  Ul as Y,
  ql as Z,
  ol as _,
  be as a,
  Io as a$,
  Wa as a0,
  $a as a1,
  ja as a2,
  Sc as a3,
  ha as a4,
  hs as a5,
  ms as a6,
  ys as a7,
  Ml as a8,
  Dl as a9,
  da as aA,
  As as aB,
  Ns as aC,
  Is as aD,
  Ji as aE,
  Gi as aF,
  Xi as aG,
  Vi as aH,
  Wi as aI,
  Hi as aJ,
  ji as aK,
  qs as aL,
  Yi as aM,
  Ki as aN,
  vo as aO,
  fa as aP,
  Rc as aQ,
  Ac as aR,
  Oc as aS,
  Tc as aT,
  Bc as aU,
  Fc as aV,
  go as aW,
  yo as aX,
  bo as aY,
  Oa as aZ,
  Po as a_,
  dn as aa,
  Fi as ab,
  zi as ac,
  po as ad,
  wo as ae,
  xo as af,
  ho as ag,
  mo as ah,
  Do as ai,
  _o as aj,
  Zi as ak,
  ca as al,
  Ci as am,
  Ui as an,
  ic as ao,
  So as ap,
  gs as aq,
  bs as ar,
  Bi as as,
  Ni as at,
  Ii as au,
  vs as av,
  ks as aw,
  _s as ax,
  qi as ay,
  xc as az,
  $l as b,
  jc as b$,
  fs as b0,
  ds as b1,
  ps as b2,
  ws as b3,
  ba as b4,
  Lc as b5,
  Cc as b6,
  Qi as b7,
  ls as b8,
  us as b9,
  Pl as bA,
  Za as bB,
  Ha as bC,
  cc as bD,
  Ma as bE,
  Na as bF,
  Ua as bG,
  Ca as bH,
  La as bI,
  qa as bJ,
  Va as bK,
  Da as bL,
  Ia as bM,
  Pa as bN,
  wa as bO,
  ma as bP,
  is as bQ,
  ya as bR,
  ga as bS,
  Dc as bT,
  Ic as bU,
  Bo as bV,
  Uc as bW,
  qc as bX,
  Vc as bY,
  Wc as bZ,
  zc as b_,
  cs as ba,
  Ka as bb,
  Xa as bc,
  Qa as bd,
  ia as be,
  sa as bf,
  aa as bg,
  na as bh,
  oa as bi,
  zs as bj,
  Ws as bk,
  Hs as bl,
  ra as bm,
  al as bn,
  ll as bo,
  cl as bp,
  Tl as bq,
  Wl as br,
  Fl as bs,
  Ol as bt,
  Ll as bu,
  Cl as bv,
  as as bw,
  Nl as bx,
  Bl as by,
  Il as bz,
  vn as c,
  Ss as c$,
  Hc as c0,
  Zc as c1,
  Yc as c2,
  Kc as c3,
  Gc as c4,
  Xc as c5,
  Jc as c6,
  Qc as c7,
  nl as c8,
  rl as c9,
  Ao as cA,
  nc as cB,
  xs as cC,
  rc as cD,
  tc as cE,
  la as cF,
  pa as cG,
  Ti as cH,
  Ta as cI,
  Ba as cJ,
  Ai as cK,
  Ra as cL,
  Aa as cM,
  vi as cN,
  mi as cO,
  li as cP,
  bi as cQ,
  gi as cR,
  yi as cS,
  ki as cT,
  xi as cU,
  tl as cV,
  el as cW,
  Di as cX,
  oc as cY,
  Es as cZ,
  Mi as c_,
  $c as ca,
  rs as cb,
  os as cc,
  ss as cd,
  ns as ce,
  es as cf,
  ts as cg,
  Pc as ch,
  ml as ci,
  gl as cj,
  yl as ck,
  pl as cl,
  hl as cm,
  wl as cn,
  Sl as co,
  Rl as cp,
  fl as cq,
  ul as cr,
  dl as cs,
  mc as ct,
  fc as cu,
  dc as cv,
  $s as cw,
  Ro as cx,
  Fo as cy,
  To as cz,
  bn as d,
  Os as d$,
  Pi as d0,
  Oi as d1,
  sc as d2,
  Fa as d3,
  ac as d4,
  bc as d5,
  _c as d6,
  Rs as d7,
  vc as d8,
  lc as d9,
  Jo as dA,
  Qo as dB,
  Si as dC,
  _i as dD,
  $o as dE,
  Xo as dF,
  Ko as dG,
  ri as dH,
  Ms as dI,
  Yo as dJ,
  Zo as dK,
  si as dL,
  oi as dM,
  pi as dN,
  hi as dO,
  wi as dP,
  jo as dQ,
  js as dR,
  _l as dS,
  vl as dT,
  bl as dU,
  El as dV,
  kl as dW,
  xl as dX,
  Ls as dY,
  Ds as dZ,
  Cs as d_,
  uc as da,
  hc as db,
  wc as dc,
  gc as dd,
  yc as de,
  pc as df,
  Uo as dg,
  $i as dh,
  fi as di,
  di as dj,
  Ri as dk,
  qo as dl,
  Ei as dm,
  ei as dn,
  ai as dp,
  ci as dq,
  Ho as dr,
  ii as ds,
  zo as dt,
  Go as du,
  ui as dv,
  Vo as dw,
  Wo as dx,
  ti as dy,
  ni as dz,
  gn as e,
  Fs as e0,
  ua as e1,
  Bs as e2,
  Al as e3,
  tr as e4,
  oo as e5,
  Ae as e6,
  xt as e7,
  fo as e8,
  Co as e9,
  Hl as ea,
  Oo as eb,
  Gn as ec,
  uo as ed,
  No as ee,
  jl as ef,
  Li as eg,
  Vs as eh,
  Yn as ei,
  Lo as ej,
  zt as ek,
  Kl as f,
  yn as g,
  mn as h,
  Vl as i,
  zl as j,
  c as k,
  Zl as l,
  lo as m,
  or as n,
  Ps as o,
  Us as p,
  Ja as q,
  Yl as r,
  Ec as s,
  Ts as t,
  fe as u,
  ar as v,
  kc as w,
  ko as x,
  Eo as y,
  Sa as z
};

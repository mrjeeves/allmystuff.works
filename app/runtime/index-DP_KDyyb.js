const jn = "0.4.6", we = () => ({ received: 0, sent: 0 }), be = /* @__PURE__ */ new Map(), dt = /* @__PURE__ */ new Set(), Pt = 12e4;
let se = { status: "idle" }, it = 0, Ut;
function pt(e) {
  return {
    config_id: e,
    network_id: e,
    label: e,
    totals: {
      app: we(),
      app_frames: we(),
      control: we(),
      keepalive: we(),
      gossip: we(),
      other: we(),
      presence: we(),
      negotiation: we()
    }
  };
}
function ge(e, t, n, r) {
  const o = /^cec-/.test(e) ? "Support" : e.startsWith("amsclaim-") ? "Claiming" : e;
  let i = be.get(o);
  if (i || (be.size >= 128 && be.delete(be.keys().next().value), i = pt(o), be.set(o, i)), i.totals[t][n] += r, se.status === "running" && Date.now() < se.endsAt) {
    let s = se.meshes.find((a) => a.config_id === o);
    s || (s = pt(o), se.meshes.push(s)), s.totals[t][n] += r;
  }
}
function Ve(e, t, n) {
  ge(e, t ? "presence" : "negotiation", n, 1);
}
function qt(e, t, n, r) {
  switch (t.kind) {
    case "channel":
    case "rpc":
    case "rpc_response":
    case "ack":
      ge(e, "app", n, r), ge(e, "app_frames", n, 1);
      break;
    case "ping":
    case "pong":
      ge(e, "keepalive", n, r);
      break;
    case "roster_entries":
    case "roster_summary":
    case "roster_request":
    case "network_state":
      ge(e, "gossip", n, r);
      break;
    case "hello":
    case "approve":
    case "auth_response":
    case "capabilities_update":
      ge(e, "control", n, r);
      break;
    default:
      ge(e, "other", n, r);
  }
}
function Hn() {
  const e = structuredClone(se);
  for (const t of dt) t(e);
  return e;
}
function Zn(e) {
  return e === "start" && se.status !== "running" && (it = Date.now(), se = { status: "running", partial: !1, endsAt: it + Pt, meshes: [] }, Ut = setInterval(() => Zn(), 3e3)), se.status === "running" && (e === "stop" || Date.now() >= se.endsAt) && (clearInterval(Ut), se = { status: "complete", partial: !1, elapsedMs: Math.min(Pt, Date.now() - it), meshes: se.meshes }), Hn();
}
function ao(e) {
  return dt.add(e), () => {
    dt.delete(e);
  };
}
function co(e, t) {
  const n = new Map(e.map((s) => [s.network_id, s])), r = /* @__PURE__ */ new Set([...n.keys(), ...be.keys()]), o = Array.from(r, (s) => {
    const a = be.get(s) ?? pt(s), l = {};
    for (const u of ["app", "control", "keepalive", "gossip", "other"])
      l[`${u}_rx`] = { bytes: a.totals[u].received }, l[`${u}_tx`] = { bytes: a.totals[u].sent };
    const f = n.get(s);
    return { config_id: s, network_id: s, label: f?.label ?? a.label, traffic: l };
  }), i = Date.now();
  return { time: i, sampledAt: i, intervalMs: t, networks: o, sample: null };
}
const ln = "allmystuff", lo = "terminal", uo = "files", fo = "camera", po = "sites", wo = "kvm", ho = "kvm_host_power", mo = "device-support-v1";
function yo(e) {
  return e.scheme === "http" || e.scheme === "https";
}
function go(e) {
  return Number.parseInt(e.slice(e.lastIndexOf(":") + 1), 10) || 0;
}
function bo(e) {
  return e.kind === "this" || e.app === !0;
}
const qe = "allmystuff-local-claim-v1";
function _o(e) {
  return e.label?.trim() || e.network_id?.trim() || e.config_id || "";
}
const vo = "rooms";
function Eo(e) {
  const t = e.hostname?.trim();
  return t && t !== e.label ? `${e.label} (${t})` : e.label;
}
const un = {
  audio: { label: "Audio", color: "var(--m-audio)", icon: "🎙" },
  video: { label: "Video", color: "var(--m-video)", icon: "🎬" },
  display: { label: "Screen", color: "var(--m-display)", icon: "🖥" },
  input: { label: "Controls", color: "var(--m-input)", icon: "⌨️" },
  storage: { label: "Files", color: "var(--m-storage)", icon: "🗂" },
  clipboard: { label: "Clipboard", color: "var(--m-clipboard)", icon: "📋" },
  generic: { label: "Data", color: "var(--m-data)", icon: "📦" }
};
function ko(e) {
  return un[e].color;
}
function xo(e, t) {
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
  }[e] ?? un[t].icon;
}
function So(e) {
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
function Yn(e, t) {
  const n = (i) => {
    const s = i.indexOf("-"), a = (s >= 0 ? i.slice(0, s) : i).split(".").slice(0, 3).map((l) => Number.parseInt(l, 10) || 0);
    for (; a.length < 3; ) a.push(0);
    return { core: a, pre: s >= 0 ? i.slice(s + 1) : "" };
  }, r = n(e), o = n(t);
  for (let i = 0; i < 3; i += 1)
    if (r.core[i] !== o.core[i]) return r.core[i] < o.core[i] ? -1 : 1;
  return r.pre === o.pre ? 0 : r.pre === "" ? 1 : o.pre === "" || r.pre < o.pre ? -1 : 1;
}
function Ro(e, t) {
  return !e || !t ? !1 : Yn(e, t) < 0;
}
function Ao(e) {
  if (!e) return "0 B";
  const t = ["B", "KB", "MB", "GB", "TB", "PB"];
  let n = e, r = 0;
  for (; n >= 1024 && r < t.length - 1; )
    n /= 1024, r += 1;
  return `${n >= 100 || r === 0 ? Math.round(n) : n.toFixed(1)} ${t[r]}`;
}
const Kn = "allmystuff-browser", wt = "identity", ze = "current", ht = "abcdefghijklmnopqrstuvwxyz234567";
function ke(e) {
  let t = 0, n = 0, r = "";
  for (const o of e)
    for (n = n << 8 | o, t += 8; t >= 5; )
      t -= 5, r += ht[n >>> t & 31];
  return t && (r += ht[n << 5 - t & 31]), r;
}
function xe(e, t) {
  if (typeof e != "string" || e.length !== Math.ceil(t * 8 / 5))
    throw new Error("Invalid MyOwnMesh key.");
  const n = new Uint8Array(t);
  let r = 0, o = 0, i = 0;
  for (const s of e) {
    const a = ht.indexOf(s);
    if (a < 0) throw new Error("Invalid MyOwnMesh key.");
    o = o << 5 | a, r += 5, r >= 8 && (r -= 8, n[i++] = o >>> r & 255);
  }
  if (ke(n) !== e) throw new Error("Invalid MyOwnMesh key.");
  return n;
}
async function kt(e) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e)));
}
function Gn() {
  return new Promise((e, t) => {
    const n = indexedDB.open(Kn, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(wt), n.onerror = () => t(n.error), n.onsuccess = () => e(n.result);
  });
}
async function le(e, t) {
  const n = await Gn();
  try {
    return await new Promise((r, o) => {
      const i = n.transaction(wt, e), s = t(i.objectStore(wt));
      i.oncomplete = () => r(s.result), i.onabort = () => o(s.error ?? i.error);
    });
  } finally {
    n.close();
  }
}
function Wt() {
  return le("readonly", (e) => e.get(ze));
}
async function Bo(e) {
  const t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey)), n = ke(t), r = await kt(n), o = Array.from(r.subarray(0, 3), (i) => i.toString(16).padStart(2, "0")).join("").slice(0, 5).toUpperCase();
  return { name: e.name, id: n, displayId: n + "-" + o };
}
function To(e, { keepSuggested: t = !1 } = {}) {
  const n = e.trim();
  if (!n || n.length > 64) throw new Error("Enter a device name of up to 64 characters.");
  return le("readwrite", (r) => {
    const o = r.get(ze);
    return o.addEventListener("success", () => {
      const i = o.result;
      !i || t && !i.suggested || r.put({ ...i, name: n, suggested: !1 }, ze);
    }), o;
  }).then((r) => {
    if (!r) throw new Error("Create a browser device first.");
    return t && !r.suggested ? r : { ...r, name: n, suggested: !1 };
  });
}
async function Fo(e, { suggested: t = !1 } = {}) {
  const n = await Wt();
  if (n) return n;
  const { publicKey: r, privateKey: o } = await crypto.subtle.generateKey("Ed25519", !0, ["sign", "verify"]), i = { name: e, publicKey: r, privateKey: o, suggested: t };
  try {
    return await le("readwrite", (s) => s.add(i, ze)), i;
  } catch (s) {
    if (s?.name !== "ConstraintError") throw s;
    const a = await Wt();
    if (!a) throw s;
    return a;
  }
}
let We;
function Oo(e) {
  We = e;
}
function V(e) {
  return We && Object.hasOwn(We, e) ? We[e] : void 0;
}
const fn = "allmystuff/presence/v1", Xn = {
  tags: [ln],
  extra: { runtime: "browser" }
};
let Ie, dn;
function Jn() {
  return Ie || (Ie = import(new URL(
    /* @vite-ignore */
    "./ams-browser-core.js",
    import.meta.url
  ).href).then(async (t) => (await t.default(), dn = t.browser_profile, t)).catch((t) => {
    throw Ie = void 0, t;
  })), Ie;
}
function Qn(e, t) {
  const n = dn?.(e.displayId, e.name, t, Date.now(), JSON.stringify({
    capabilities: e.capabilities ?? [],
    claimable: e.claimable ?? !1,
    owner: e.owner,
    fleet_id: e.fleetId,
    fleet_name: e.fleetName
  }));
  if (!n) throw new Error("Could not generate the browser device profile.");
  return { kind: "channel", channel: fn, payload: JSON.parse(n) };
}
function er(e) {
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
function pe(e, t = (n) => {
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
async function Lo(e) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("sharing_connection", { payload: e });
}
async function No() {
  return await E("host_wifi_scan", {}) ?? { supported: !1, current: null, networks: [], note: null };
}
async function Co(e, t, n) {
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
function Do() {
  if (typeof navigator > "u") return !1;
  const e = navigator.userAgent;
  return /Android|iPhone|iPad|iPod/i.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 2;
}
function Io() {
  return c() ? w("local_file_mapped_drives") : Promise.resolve([]);
}
async function w(e, t = {}) {
  const n = V(e);
  if (n) return await n(t);
  if (!c()) throw new Error("this action needs the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return r(e, t);
}
function Mo() {
  return c() || V("local_file_locations") ? w("local_file_locations") : Promise.resolve([
    { id: "home", label: "Home", path: "/Users/you", kind: "favorite" },
    { id: "desktop", label: "Desktop", path: "/Users/you/Desktop", kind: "favorite" },
    { id: "documents", label: "Documents", path: "/Users/you/Documents", kind: "favorite" },
    { id: "downloads", label: "Downloads", path: "/Users/you/Downloads", kind: "favorite" }
  ]);
}
function Po() {
  return w("fleetfiles_local_desktop");
}
function Uo(e, t) {
  if (!c() && !V("local_file_list")) {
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
async function qo(e, t) {
  if (!c()) return () => {
  };
  const [{ listen: n }, { invoke: r }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./core-BGGCaPHL.js").then((b) => b.c)
  ]);
  let o = null, i = 0, s = null, a = !1;
  const l = pe(await n(
    "allmystuff://local-directory-changed",
    ({ payload: b }) => {
      b.token === o && t(b);
    }
  )), f = () => {
    s !== null && window.clearTimeout(s), s = null;
  }, u = (b) => {
    b !== null && r("local_directory_unwatch", { token: b }).catch(() => {
    });
  }, d = async () => {
    const b = o, R = await r("local_directory_watch", { path: e });
    if (a) {
      u(R.token);
      return;
    }
    o = R.token, i = Date.now() + R.leaseMs, u(b), h(R.leaseMs * 0.8);
  }, h = (b) => {
    f(), !(a || document.visibilityState !== "visible") && (s = window.setTimeout(() => {
      s = null, d().catch((R) => {
        console.info("Local directory watcher lease renewal failed:", R);
      });
    }, Math.max(1e3, b)));
  }, p = () => {
    if (document.visibilityState !== "visible") {
      f();
      return;
    }
    const b = i - Date.now();
    b <= 0 ? d().catch((R) => {
      console.info("Local directory watcher could not resume:", R);
    }) : h(b * 0.8);
  };
  document.addEventListener("visibilitychange", p);
  try {
    await d();
  } catch (b) {
    throw a = !0, document.removeEventListener("visibilitychange", p), l(), b;
  }
  return () => {
    a || (a = !0, f(), document.removeEventListener("visibilitychange", p), l(), u(o), o = null);
  };
}
function Wo(e) {
  return c() || V("local_file_preview") ? w("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function $o(e) {
  return c() ? w("local_file_icon", { path: e }) : Promise.resolve(null);
}
function Vo(e, t = !1, n) {
  return w("local_file_open", { path: e, reveal: t, application: n });
}
function zo(e) {
  return w("local_file_context_menu", { path: e });
}
function jo(e, t, n = !1) {
  return w("local_file_mkdir", { parent: e, name: t, unique: n });
}
function Ho(e, t) {
  return w("local_file_rename", { path: e, name: t });
}
function Zo(e) {
  return w("local_file_trash", { paths: e });
}
function Yo(e, t, n, r = []) {
  return w("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function Ko() {
  return w("local_file_operation_undo");
}
function Go() {
  return w("local_file_operation_redo");
}
function Xo() {
  return w("local_file_operation_state");
}
function Jo(e) {
  return w("local_file_clipboard_set", { paths: e });
}
function Qo() {
  return w("local_file_clipboard_get");
}
function ei(e, t) {
  return w("local_file_transfer_scan", { id: e, paths: t });
}
function ti(e, t, n, r, o, i) {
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
function ni(e) {
  return w("local_file_transfer_cancel", { id: e });
}
function ri(e) {
  return w("local_file_operation_dismiss", { id: e });
}
async function oi() {
  try {
    return await w("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function ii(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return pe(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function si() {
  return c() ? w("fleet_storage_local_volumes") : Promise.resolve([]);
}
function ai(e, t, n = 256) {
  return w("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function ci(e, t, n = 256) {
  return w("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function li(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return pe(await t("allmystuff://fleetfiles-changed", e));
}
function ui(e, t, n = 128) {
  return w("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function fi(e) {
  return w("fleetfiles_materialize", { path: e });
}
function di(e, t) {
  return w("fleetfiles_restore_version", { path: e, version: t });
}
function pi() {
  return w("fleet_storage_status");
}
function wi(e) {
  return w("fleet_storage_set_policy", { policy: e });
}
function hi(e, t, n, r) {
  return w("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function mi(e, t) {
  return w("fleet_storage_set_device_role", { device: e, role: t });
}
async function yi(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://fleet-storage",
    (n) => e(n.payload.plan)
  );
}
function gi(e, t) {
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
function bi() {
  return c() || V("files_canvas_snapshot") ? w("files_canvas_snapshot") : Promise.resolve([]);
}
function _i() {
  return c() ? w("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function vi() {
  return c() ? w("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function Ei(e) {
  return c() || V("files_canvas_apply") ? w("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function ki(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return pe(await t(
    "allmystuff://files-canvas",
    (n) => e(n.payload.records)
  ));
}
async function xi() {
  if (!c()) return jn;
  try {
    const { getVersion: e } = await import("./app-b81A3SEq.js");
    return await e();
  } catch (e) {
    return console.warn("app version unavailable:", e), null;
  }
}
async function Si(e) {
  if (c())
    try {
      const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
      await t().setTitle(e), window.dispatchEvent(new CustomEvent("allmystuff:window-title", { detail: e }));
    } catch (t) {
      console.warn("set window title failed:", t);
    }
}
async function E(e, t) {
  const n = V(e);
  if (n) return await n(t ?? {});
  if (!c()) return null;
  try {
    const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
    return await r(e, t);
  } catch (r) {
    return console.warn(`backend command ${e} failed:`, r), null;
  }
}
function Ri(e) {
  console.info(e), E("client_log", { line: e });
}
function Ai() {
  return E("scan_self");
}
let M;
function Bi(e) {
  M = e;
}
function Ti(e, t, n, r, o, i) {
  return M ? Promise.resolve(M.connect(e, t, n, o ?? void 0)) : E("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: o ?? null,
    room: i ?? null
  });
}
function Fi(e, t) {
  return M ? (M.tune(e, t), Promise.resolve(null)) : E("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function Oi(e) {
  return E("route_dials", { routeId: e });
}
function Li(e, t) {
  return E("labs_set", { on: e, feature: null });
}
function Ni(e) {
  return M ? (M.refresh(e), Promise.resolve(null)) : E("video_refresh", { routeId: e });
}
function Ci(e, t, n, r) {
  return E("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function Di(e, t = !1) {
  return M ? (M.disconnect(e, t), Promise.resolve(null)) : E("disconnect_route", { routeId: e, closeApplication: t });
}
function Ii(e) {
  return E("retain_route", { routeId: e });
}
async function Mi(e, t, n, r) {
  if (!c()) return null;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  return o("drive_map", { target: e, root: t, label: n, mount: r });
}
async function Pi(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("drive_map_from", { source: e, root: t, label: n, mount: r });
}
async function Ui() {
  if (!c()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return e("native_drives");
}
async function qi() {
  if (!c()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return (await e("drive_mappings")).mappings ?? [];
}
async function Wi(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("drive_refresh", { mapping: e });
}
async function $i(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("drive_unmap", { mapping: e, source: t, target: n });
}
async function Vi(e, t, n) {
  if (!c()) return null;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await r("folder_share_from", { source: e, path: t, label: n });
}
async function zi(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("folder_open", { source: e, folder: t, mount: n });
}
async function ji(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("folder_open_on", { target: e, source: t, folder: n, mount: r });
}
async function Hi(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("kvm_media_stage", { source: e, kvm: t, path: n, label: r });
}
async function Zi(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("kvm_media_unmount", { kvm: e });
}
async function Yi() {
  if (!c()) return null;
  const { open: e } = await import("./index-CkROt015.js"), t = await e({
    multiple: !1,
    directory: !1,
    filters: [{ name: "Bootable disk images", extensions: ["iso", "img"] }]
  });
  return typeof t == "string" ? t : null;
}
async function Ki(e, t = !1) {
  if (V("claim_node")) return w("claim_node", { node: e, publicOnce: t });
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("claim_node", { node: e, publicOnce: t });
}
async function Gi(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("share_grant", { person: e, node: t, grant: n });
}
async function Xi(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("share_revoke", { person: e, grantId: t });
}
async function Ji(e) {
  if (V("share_stop")) return w("share_stop", { person: e });
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function Qi(e) {
  !c() && !V("upgrade_node") || await w("upgrade_node", { node: e });
}
async function es(e) {
  !c() && !V("restart_node") || await w("restart_node", { node: e });
}
async function ts() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function ns(e) {
  !c() && !V("restart_device") || await w("restart_device", { node: e });
}
async function rs(e) {
  !c() && !V("refresh_node") || await w("refresh_node", e ? { node: e } : {});
}
function os(e, t) {
  return c() || V("set_claimable") ? w("set_claimable", { claimable: e, publicMeshes: t }) : Promise.resolve(null);
}
function is(e) {
  return c() || V("set_public_claims") ? w("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function ss(e, t = !1) {
  if (V("claim_via_code")) return w("claim_via_code", { code: e, publicOnce: t });
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function as(e, t) {
  !c() && !V("kvm_attach") || await w("kvm_attach", { node: e, target: t });
}
async function cs(e) {
  !c() && !V("kvm_detach") || await w("kvm_detach", { node: e });
}
async function ls(e, t) {
  !c() && !V("kvm_mesh_add") || await w("kvm_mesh_add", { node: e, networkId: t });
}
async function us(e, t) {
  !c() && !V("kvm_mesh_remove") || await w("kvm_mesh_remove", { node: e, networkId: t });
}
async function fs(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function ds(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function ps() {
  return E("session_snapshot");
}
async function ws(e, t, n = !1) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function tr() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function hs(e, t) {
  return M ? (M.input(e, t), Promise.resolve(null)) : E("send_input", { routeId: e, action: t });
}
async function ms(e) {
  if (M) return w("clipboard_paste", { routeId: e });
  if (!c()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function ys(e, t) {
  if (M) return w("clipboard_drop", { routeId: e, files: t });
  if (!c()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function gs(e) {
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
function bs(e) {
  return M ? w("clipboard_pull", { routeId: e }) : E("clipboard_pull", { routeId: e });
}
function nr(e, t, n) {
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
async function _s(e, t, n) {
  if (M) return M.watchVideo(e, t);
  if (!c()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((u) => u.c), { listen: o } = await import("./event-BZd9QWXi.js"), i = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let s = !1;
  const a = er(async () => {
    const u = await r("video_poll", { routeId: e });
    if (s || !(u instanceof ArrayBuffer)) return;
    const d = new DataView(u);
    let h = 0;
    for (; h + 4 <= u.byteLength; ) {
      const p = d.getUint32(h, !0);
      if (h += 4, p === 0 || h + p > u.byteLength) break;
      const b = nr(u, h, p);
      h += p, b && t(b);
    }
  }), l = await o("allmystuff://video-ready", (u) => {
    u.payload === e && a.request();
  }), f = setInterval(a.request, 16);
  return () => {
    s = !0, a.stop(), clearInterval(f), l(), r("video_unwatch", { routeId: e, token: i }).catch(() => {
    });
  };
}
async function vs(e, t) {
  if (M) return M.watchStatus(e, t);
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
async function Es(e, t) {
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
async function ks(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function xs() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function Ss() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function Rs(e, t) {
  if (M) return M.sendTerminal(e, t);
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function As(e, t) {
  if (M) return M.watchTerminal(e, t);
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
        let h = 0;
        for (; h + 4 <= u.byteLength; ) {
          const p = d.getUint32(h, !0);
          if (h += 4, h + p > u.byteLength) break;
          p > 0 && t(new Uint8Array(u.slice(h, h + p))), h += p;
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
async function Bs(e) {
  if (M) return M.onTermExit(e);
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function Ts(e) {
  if (M) return M.onTermResize(e);
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function Fs(e) {
  return M ? (M.requestTerminalSessions(e), null) : E("terminal_sessions", { node: e });
}
async function Os(e) {
  if (M) return M.onTerminalSessions(e);
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function Ls(e) {
  c() && await E("open_files_window", { node: e });
}
function Ns() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
async function Cs(e, t) {
  if (!c()) return;
  const n = typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  await w("open_files_workspace_window", { target: e, title: t, instance: n });
}
function Ds() {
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
function Is(e, t) {
  if (M) {
    const n = M.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return w("connect_route", { from: e, to: t, media: "generic" });
}
let Oe;
function Ms(e) {
  Oe = e;
}
async function Ps(e, t) {
  if (Oe) return Oe.sendEvent(e, t);
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function Us(e, t) {
  if (Oe) return Oe.watch(e, t);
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
        const h = new DataView(d);
        let p = 0;
        for (; p + 4 <= d.byteLength; ) {
          const b = h.getUint32(p, !0);
          if (p += 4, b === 0 || p + b > d.byteLength) break;
          try {
            t(
              JSON.parse(
                i.decode(new Uint8Array(d, p, b))
              )
            );
          } catch {
          }
          p += b;
        }
      } catch {
      } finally {
        a = !1;
      }
    }
  }, f = await r("allmystuff://file-ready", (d) => {
    d.payload === e && l();
  }), u = setInterval(() => void l(), 100);
  return l(), pe(() => {
    s = !0, clearInterval(u);
    const d = f();
    return n("file_unwatch", { routeId: e, token: o }).catch(() => {
    }), d;
  });
}
async function qs(e, t, n) {
  if (!c()) throw new Error("Downloads need the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await r("file_download", { routeId: e, req: t, name: n });
}
async function Ws(e, t, n, r, o) {
  if (!c()) throw new Error("Opening a fleet file needs the desktop app");
  return w("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: o
  });
}
async function $s(e, t) {
  return c() ? w("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function Vs(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return pe(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function zs(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function js(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function Hs(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function Zs(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function Ys(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function Ks(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function Gs(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function Xs(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function Js(e, t) {
  return await E("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function Qs(e, t) {
  return E("room_set_share_peers", { tokens: e, members: t });
}
function ea(e) {
  return E("room_unshare", { tokens: e });
}
function ta(e, t) {
  return E("room_scope_set", { room: e, members: t });
}
function na(e) {
  return E("room_scope_leave", { room: e });
}
async function ra() {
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
async function oa(e = "Choose a drive or folder to map") {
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
async function ia(e) {
  if (c()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function sa() {
  if (c()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function aa(e) {
  if (c()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function ca() {
  if (!c()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function la(e) {
  if (!c()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function ua() {
  return E("owned_roster");
}
async function fa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function da() {
  if (V("fleet_leave")) return w("fleet_leave");
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function pa() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function wa() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function ha(e, t) {
  if (V("fleet_kick")) return w("fleet_kick", { device: e });
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function ma(e) {
  return w("fleet_start", { name: e });
}
async function ya(e) {
  if (V("fleet_set_name")) return w("fleet_set_name", { name: e });
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
async function ga(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function ba(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function _a(e, t, n) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("fleet_set_hubs", {
    hubs: e,
    redundancy: t ?? null,
    code: n ?? null
  });
}
async function va() {
  if (!c()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
async function Ea() {
  if (!c()) throw new Error("desktop app only");
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_enroll");
}
async function ka(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function xa() {
  return w("agent_skill_integrations");
}
function Sa(e) {
  return w("agent_skill_install", { harness: e });
}
function Ra() {
  return E("machine_specs");
}
function Aa(e, t = "status", n, r) {
  return w("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function Ba(e, t) {
  if (!c()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function Ta(e, t) {
  if (!c()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function Fa() {
  const e = await E("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function Oa(e, t, n, r) {
  if (!c()) return;
  const { invoke: o } = await import("./core-BGGCaPHL.js").then((i) => i.c);
  await o("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function La(e, t) {
  if (!c()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function Na(e) {
  if (!c()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function Ca() {
  const e = await E("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function Da() {
  const e = await E("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function Ia() {
  await E("cec_cancel_dial");
}
async function Ma(e) {
  !c() && !V("forget_node") || await w("forget_node", { node: e });
}
async function Pa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function Ua(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function qa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function Wa(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function $a(e, t) {
  return E("cec_chat_send", { peer: e, text: t });
}
async function Va(e) {
  const t = await E("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function za(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function ja(e, t) {
  return await E("room_send", { members: e, message: t }) ?? 0;
}
async function Ha(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function Za(e) {
  c() && await E("open_room_window", { room: e });
}
function Ya() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function Ka(e) {
  if (!c()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function Ga(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function Xa() {
  if (c())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function Ja(e, t) {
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
async function Qa() {
  if (!c()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (tr() || or()?.startsWith("cap:")) && E("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function rr() {
  if (!c()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function ec(e) {
  let t = !1, n = 0;
  const r = () => {
    const o = ++n;
    rr().then(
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
async function tc(e, t, n = "automatic", r) {
  return await E("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function nc(e) {
  return await E("saved_console_popouts", { node: e }) ?? [];
}
function or() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function rc() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function oc(e, t = !1) {
  return w("open_toolbox_window", { peer: e, support: t });
}
async function ic(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return pe(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const sc = (e) => w("toolbox", { node: e, operation: { kind: "catalog" } }), ac = (e) => w("toolbox", { node: e, operation: { kind: "health" } }), cc = () => w("toolbox", { node: "local", operation: { kind: "cached_health" } }), lc = (e) => w("toolbox", { node: e, operation: { kind: "fix_all" } }), uc = (e) => w("toolbox", { node: e, operation: { kind: "fix_all_status" } }), fc = (e) => w("toolbox", { node: e, operation: { kind: "recent_events" } });
async function dc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const pc = (e, t) => w("toolbox", { node: e, operation: { kind: "start", tool: t } }), wc = (e, t) => w("toolbox", { node: e, operation: { kind: "status", run: t } });
async function hc(e) {
  await w("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const mc = (e, t, n, r, o) => w("toolbox", {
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
async function yc(e) {
  if (!c()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function gc() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
function bc() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function _c(e) {
  if (!c()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function vc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function Ec() {
  const e = await E("site_scan");
  return Array.isArray(e) ? e : null;
}
async function kc() {
  const e = await E("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function xc(e) {
  if (!c()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function Sc(e, t, n = !0, r = n) {
  return E("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function Rc(e, t, n = !0) {
  if (!c()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function Ac() {
  const e = await E("site_mappings");
  return Array.isArray(e) ? e : [];
}
function Bc(e) {
  return E("site_remote_list", { node: e });
}
function Tc(e, t) {
  return E("site_remote_set_exposed", { node: e, exposed: t });
}
async function Fc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function Oc() {
  return E("update_status");
}
function Lc() {
  return E("component_status");
}
async function Nc(e) {
  if (!c()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function Cc(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function Dc() {
  return E("update_check");
}
function Ic() {
  return E("update_apply");
}
async function Mc() {
  if (!c()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function Pc(e) {
  return E("update_set_prefs", { prefs: e });
}
function Uc() {
  return E("update_latest_version");
}
function qc() {
  return E("service_status");
}
async function Ne(e) {
  if (!c())
    return {
      ok: !1,
      output: "The background service needs the desktop app"
    };
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t(e);
}
function Wc() {
  return Ne("service_install");
}
function $c() {
  return Ne("service_start");
}
function Vc() {
  return Ne("service_stop");
}
function zc() {
  return Ne("service_restart");
}
function jc() {
  return Ne("service_uninstall");
}
function Hc() {
  return E("debug_logging_get");
}
async function Zc(e) {
  if (!c()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function Yc() {
  return E("window_behavior_get");
}
function Kc(e) {
  return E("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function Gc(e, t) {
  return w("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function Xc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return pe(await t("allmystuff://auto-hide-mouse-changed", e));
}
function Jc() {
  return E("autostart_get");
}
async function Qc(e) {
  if (!c()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function el(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function tl(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function nl(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return pe(await t("allmystuff://backend-ready", () => e()));
}
async function Q(e, t) {
  return w(e, t);
}
const rl = () => Q("mesh_identity"), ol = (e) => Q("mesh_identity_set_label", { label: e });
async function il() {
  const e = await Q("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const sl = (e, t) => w("set_performance_foreground", { foreground: e, observedAt: t }), al = () => w("performance_history"), cl = (e = !1) => w("performance_temperatures", { refreshCpu: e }), ll = () => w("performance_settings"), ul = (e) => w("set_performance_settings", { settings: e }), fl = (e) => w("performance_sampling", { patch: e });
async function dl(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function pl(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function wl(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const hl = (e = !1) => w("performance_pawnio", { install: e }), ml = (e) => w("traffic_capture", { action: e });
async function yl(e) {
  if (V("on_traffic_capture")) return w("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const gl = () => w("open_performance_window"), bl = (e) => w("resize_performance_window", { compact: e }), _l = (e) => w("open_performance_destination", { destination: e });
async function vl(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function El(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function kl(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const xl = (e) => Q("mesh_network_add", { config: e }), Sl = (e) => Q("mesh_network_update", { config: e }), Rl = (e) => Q("mesh_network_remove", { network: e });
async function Al() {
  const e = await Q("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const Bl = (e, t) => Q("network_set_enabled", { network: e, enabled: t }), Tl = (e = {}) => Q("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function Fl() {
  const e = await Q(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function Ol(e) {
  const t = await Q("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const Ll = (e, t, n) => Q("mesh_roster_approve", { network: e, deviceId: t, label: n }), Nl = (e, t) => Q("mesh_roster_remove", { network: e, deviceId: t });
async function Cl(e) {
  const t = await Q("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function Dl() {
  if (!c()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function Il(e) {
  if (!c()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://event",
    (n) => e(n.payload)
  );
}
const pn = "wss://myownmesh.com", wn = "stun:stun.myownmesh.com:3478", hn = "turn:turn.myownmesh.com:3478", mn = "guest", yn = "theguestpassword";
function ir() {
  return `net_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function Ml(e) {
  const t = e.signaling ?? [pn], n = e.stun ?? [wn], r = e.turn ?? [
    {
      url: hn,
      username: mn,
      credential: yn
    }
  ];
  return {
    id: ir(),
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
async function Pl(e, t) {
  if (V("mesh_network_export_file"))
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
const mt = new TextEncoder(), sr = new TextDecoder("utf-8", { fatal: !0 }), $t = "myownmesh", ar = 3e4;
function Vt(e, t, n, r) {
  const o = r?.sdp?.match(/^a=fingerprint:(.+)$/m)?.[1].trim().toLowerCase();
  if (!o) throw new Error("The peer channel has no DTLS fingerprint.");
  return mt.encode("myownmesh-mesh-auth-v1:" + [e, t, n, o].join("|"));
}
function ne(e) {
  return typeof e == "string" ? e.trim().slice(0, 96) : "";
}
function zt(e) {
  if (!(typeof e?.os != "string" || typeof e.cpu != "string" || !Number.isSafeInteger(e.ram_bytes) || e.ram_bytes < 0 || !Number.isSafeInteger(e.device_count) || e.device_count < 0))
    return {
      os: ne(e.os),
      cpu: ne(e.cpu),
      ram_bytes: e.ram_bytes,
      device_count: e.device_count,
      product: ne(e.product)
    };
}
function cr({ mesh: e, identity: t, boot: n, peerId: r, iceServers: o, direct: i, onDevice: s, onChannel: a, onMeshFrame: l, onClose: f, initiate: u = !1, governance: d = !1, denial: h }) {
  const p = new RTCPeerConnection({ iceServers: o }), b = ke(crypto.getRandomValues(new Uint8Array(32))), R = ke(crypto.getRandomValues(new Uint8Array(4))).slice(0, 6), B = [];
  let k, U, D = 0, g, _ = !1, q = !1, X = !1, F = !1, K = !1, ae = "", z = "", m = "", v = "", x = !1, T, I, L, N, A, O = [], C = [], H, j, W = 0, ee = Promise.resolve(), te = Promise.resolve();
  const ue = setTimeout(P, 45e3);
  function P(y = !1) {
    if (!_) {
      if (_ = !0, clearTimeout(ue), clearTimeout(U), clearInterval(j), nt(new Error("The device disconnected.")), y === !0 && g?.readyState === "open") {
        const S = setTimeout(() => p.close(), 1e3);
        g.addEventListener("close", () => {
          clearTimeout(S), p.close();
        }, { once: !0 }), g.close();
      } else p.close();
      f();
    }
  }
  function Z(y) {
    if (g?.readyState !== "open") throw new Error("The peer channel is closed.");
    const S = mt.encode(JSON.stringify(y));
    g.send(S), e && qt(e, y, "sent", S.byteLength);
  }
  let Ot;
  function Ce(y) {
    s({ id: r, name: ae, hostname: z, appVersion: m, os: v, app: x, runtime: T, presence: Ot, summary: I, owner: L, fleetName: N, fleetOwner: A, capabilities: O, features: C, roundTripMs: y });
  }
  function nt(y) {
    if (!H) return;
    const { start: S, timer: $, resolve: G, reject: De } = H;
    if (clearTimeout($), H = void 0, y) {
      De(y);
      return;
    }
    const Mt = Math.max(1, Math.round(performance.now() - S));
    Ce(Mt), G(Mt);
  }
  function rt() {
    if (!K || _) return Promise.reject(new Error("The device is offline."));
    if (H) return H.result;
    const y = Date.now(), S = {
      t: y,
      start: performance.now(),
      timer: setTimeout(() => nt(new Error("No reply from the device.")), 5e3)
    };
    S.result = new Promise(($, G) => Object.assign(S, { resolve: $, reject: G })), H = S;
    try {
      Z({ kind: "ping", t: y });
    } catch {
      P();
    }
    return S.result;
  }
  let Lt = t.capabilities;
  function ot(y = Lt) {
    if (Lt = y, !K || _) return;
    const S = t.screenFor?.(r), $ = S ? [...y ?? [], S] : y;
    try {
      Z(Qn({ ...t, capabilities: $ }, n));
    } catch {
      P();
    }
  }
  function Nt() {
    K || !X || !F || (K = !0, clearTimeout(ue), W = performance.now(), j = setInterval(() => {
      performance.now() - W > 75e3 ? P() : rt().catch(() => {
      });
    }, ar), Ce(), ot(), rt().catch(() => {
    }));
  }
  function Ct(y) {
    Array.isArray(y?.tags) && y.tags.includes(ln) && (x = !0, T = y.extra?.runtime === "browser" ? "browser" : void 0, m = ne(y.app_version), I = zt(y.extra?.summary) ?? I, v = ne(y.extra?.summary?.os) || v);
  }
  async function Vn(y) {
    if (_ || typeof y != "string" && !(y instanceof ArrayBuffer) || (y.byteLength ?? y.length) > 65536) return;
    const S = JSON.parse(typeof y == "string" ? y : sr.decode(y));
    switch (e && S && qt(e, S, "received", typeof y == "string" ? mt.encode(y).byteLength : y.byteLength), K && (W = performance.now()), S.kind) {
      case "hello": {
        if (q || S.protocol !== 1 || S.device_id !== r) throw new Error("Unexpected hello.");
        xe(S.nonce, 32), q = !0, ae = ne(S.label), Ct(S.capabilities);
        const $ = Vt(S.nonce, t.id, r, p.localDescription), G = await crypto.subtle.sign("Ed25519", t.privateKey, $);
        _ || Z({ kind: "auth_response", signature: ke(new Uint8Array(G)) });
        break;
      }
      case "auth_response": {
        if (!q || X) throw new Error("Unexpected authentication response.");
        const $ = await crypto.subtle.importKey("raw", xe(r, 32), "Ed25519", !1, ["verify"]), G = Vt(b, r, t.id, p.remoteDescription);
        if (X = await crypto.subtle.verify("Ed25519", $, xe(S.signature, 64), G), !X || _) {
          P();
          return;
        }
        const De = h?.(r);
        if (De) {
          Z(De), P(!0);
          return;
        }
        Z({ kind: "approve" }), Nt();
        break;
      }
      case "approve":
        F = !0, Nt();
        break;
      case "deny":
        X && l?.(r, S), P();
        break;
      case "ping":
        K && Number.isSafeInteger(S.t) && Z({ kind: "pong", t: S.t });
        break;
      case "pong":
        K && H?.t === S.t && nt();
        break;
      case "capabilities_update":
        K && (Ct(S.capabilities), Ce());
        break;
      case "channel": {
        const $ = S.payload;
        K && S.channel === fn && typeof $?.node == "string" && $.node.split("-")[0] === r ? (Ot = $, ae = ne($.label) || ae, z = ne($.hostname), v = ne($.summary?.os) || v, x = !0, m = ne($.version) || m, I = zt($.summary) ?? I, L = ne($.owner) || void 0, N = ne($.fleet_name) || void 0, A = ne($.fleet_owner) || void 0, O = (Array.isArray($.capabilities) ? $.capabilities : []).filter((G) => typeof G?.id == "string" && typeof G.node == "string" && typeof G.label == "string" && typeof G.origin == "string" && G.node.split("-")[0] === r && G.id.split(":")[0].split("-")[0] === r && ["display", "input", "video", "audio"].includes(G.media) && ["source", "sink", "duplex"].includes(G.flow)), C = (Array.isArray($.features) ? $.features : []).filter((G) => typeof G == "string"), Ce()) : K && S.channel === "allmystuff/control/v1" && $?.t === "profile_request" ? ot() : K && typeof S.channel == "string" && a?.(r, S.channel, S.payload);
        break;
      }
      default:
        K && l?.(r, S);
    }
  }
  function Dt(y) {
    if (g || y.label !== $t) {
      y.close();
      return;
    }
    g = y, g.binaryType = "arraybuffer", g.addEventListener("open", () => {
      try {
        Z({
          kind: "hello",
          protocol: 1,
          device_id: t.id,
          nonce: b,
          label: t.name,
          verification_code: R,
          features: ["typed_channels", "capabilities_update", ...d ? ["network_state_v1"] : []],
          capabilities: Xn
        });
      } catch {
        P();
      }
    }), g.addEventListener("message", (S) => {
      ee = ee.then(() => Vn(S.data)).catch(P);
    }), g.addEventListener("close", P), g.addEventListener("error", P);
  }
  async function It(y) {
    await p.setRemoteDescription(y);
    for (const S of B.splice(0)) await p.addIceCandidate(S).catch(() => {
    });
  }
  async function zn(y) {
    if (!_)
      switch (y.kind) {
        case "announce":
          if (k) {
            p.signalingState === "have-local-offer" && !U && D < 2 && (U = setTimeout(() => {
              U = void 0, !(_ || p.signalingState !== "have-local-offer") && (D++, i("offer", { offer_id: k, sdp: p.localDescription.sdp }));
            }, 200));
            break;
          }
          if (!u && t.id >= r) break;
          k = crypto.randomUUID(), Dt(p.createDataChannel($t)), await p.setLocalDescription(await p.createOffer()), await i("offer", { offer_id: k, sdp: p.localDescription.sdp });
          break;
        case "offer":
          if (k || typeof y.offer_id != "string") break;
          k = y.offer_id, await It({ type: "offer", sdp: y.sdp }), await p.setLocalDescription(await p.createAnswer()), await i("answer", { offer_id: k, sdp: p.localDescription.sdp });
          break;
        case "answer":
          k === y.offer_id && p.signalingState === "have-local-offer" && await It({ type: "answer", sdp: y.sdp });
          break;
        case "candidate": {
          if (typeof y.candidate != "string") break;
          const S = {
            candidate: y.candidate,
            sdpMid: y.sdp_mid,
            sdpMLineIndex: y.sdp_mline_index,
            usernameFragment: y.username_fragment
          };
          p.remoteDescription ? await p.addIceCandidate(S).catch(() => {
          }) : B.length < 32 && B.push(S);
          break;
        }
      }
  }
  return p.addEventListener("datachannel", (y) => Dt(y.channel)), p.addEventListener("icecandidate", ({ candidate: y }) => {
    !_ && y && i("candidate", {
      candidate: y.candidate,
      sdp_mid: y.sdpMid,
      sdp_mline_index: y.sdpMLineIndex,
      username_fragment: y.usernameFragment
    });
  }), p.addEventListener("connectionstatechange", () => {
    p.connectionState === "failed" && P();
  }), {
    handle(y) {
      te = te.then(() => zn(y)).catch(P);
    },
    close: P,
    ping: rt,
    publishPresence: ot,
    canSendMedia() {
      return K && !_ && g.readyState === "open" && g.bufferedAmount <= 65536;
    },
    sendChannel(y, S) {
      return this.sendMeshFrame({ kind: "channel", channel: y, payload: S });
    },
    sendMeshFrame(y) {
      if (!K || _) return !1;
      try {
        return Z(y), !0;
      } catch {
        return P(), !1;
      }
    }
  };
}
function lr({ identity: e, nearby: t, signal: n, onMessage: r, onClose: o }) {
  const i = t ? "allmystuff.local" : "127.0.0.1", s = new WebSocket("ws://" + i + ":47837/ams/local/v1");
  return new Promise((a, l) => {
    let f = !1, u = !1, d = !1;
    function h(B) {
      d || (d = !0, clearTimeout(R), s.close(), u ? o(B) : l(new Error(B)));
    }
    function p(B) {
      s.readyState !== WebSocket.OPEN || d || (s.send(JSON.stringify(B)), Ve(qe, B.kind === "announce", "sent"));
    }
    const b = "Couldn't reach AMS on " + i + ". Check the discovery command and the site's local network permission.", R = setTimeout(() => h(b), 2e4);
    n.addEventListener("abort", () => h("Local discovery stopped."), { once: !0 }), s.addEventListener("close", () => h(u ? "Local discovery disconnected." : b)), s.addEventListener("error", () => h(b)), s.addEventListener("message", async (B) => {
      if (!(d || typeof B.data != "string" || B.data.length > 65536))
        try {
          const k = JSON.parse(B.data);
          if (f)
            if (u) {
              if (k.from === e.id || !["announce", "offer", "answer", "candidate"].includes(k.kind) || k.kind !== "announce" && k.peer_id !== k.from) return;
              try {
                xe(k.from, 32);
              } catch {
                return;
              }
              Ve(qe, k.kind === "announce", "received"), r(k);
            } else {
              if (k.ready !== qe) throw new Error();
              clearTimeout(R), u = !0, a({
                announce: () => p({ kind: "announce" }),
                direct: (U, D, g) => p({ ...g, to: U, kind: D })
              });
            }
          else {
            xe(k.challenge, 32), f = !0;
            const U = new TextEncoder().encode("allmystuff/local-discovery/v1|" + k.challenge + "|" + e.id), D = new Uint8Array(await crypto.subtle.sign("Ed25519", e.privateKey, U));
            d || s.send(JSON.stringify({ device: e.id, signature: ke(D) }));
          }
        } catch {
          u || h("AMS could not verify the local discovery connection.");
        }
    });
  });
}
function ur(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
function xt(e, t = "") {
  if (typeof e != "number") {
    const n = t && `"${t}" `;
    throw new TypeError(`${n}expected number, got ${typeof e}`);
  }
  if (!Number.isSafeInteger(e) || e < 0) {
    const n = t && `"${t}" `;
    throw new RangeError(`${n}expected integer >= 0, got ${e}`);
  }
}
function Ae(e, t, n = "") {
  const r = ur(e), o = e?.length, i = t !== void 0;
  if (!r || i && o !== t) {
    const s = n && `"${n}" `, a = i ? ` of length ${t}` : "", l = r ? `length=${o}` : `type=${typeof e}`, f = s + "expected Uint8Array" + a + ", got " + l;
    throw r ? new RangeError(f) : new TypeError(f);
  }
  return e;
}
function jt(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function fr(e, t) {
  Ae(e, void 0, "digestInto() output");
  const n = t.outputLen;
  if (e.length < n)
    throw new RangeError('"digestInto() output" expected to be of length >=' + n);
}
function yt(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function st(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function ce(e, t) {
  return e << 32 - t | e >>> t;
}
const gn = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", dr = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function St(e) {
  if (Ae(e), gn)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += dr[e[n]];
  return t;
}
const fe = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
function Ht(e) {
  if (e >= fe._0 && e <= fe._9)
    return e - fe._0;
  if (e >= fe.A && e <= fe.F)
    return e - (fe.A - 10);
  if (e >= fe.a && e <= fe.f)
    return e - (fe.a - 10);
}
function bn(e) {
  if (typeof e != "string")
    throw new TypeError("hex string expected, got " + typeof e);
  if (gn)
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
    const s = Ht(e.charCodeAt(i)), a = Ht(e.charCodeAt(i + 1));
    if (s === void 0 || a === void 0) {
      const l = e[i] + e[i + 1];
      throw new RangeError('hex string expected, got non-hex character "' + l + '" at index ' + i);
    }
    r[o] = s * 16 + a;
  }
  return r;
}
function pr(...e) {
  let t = 0;
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    Ae(o), t += o.length;
  }
  const n = new Uint8Array(t);
  for (let r = 0, o = 0; r < e.length; r++) {
    const i = e[r];
    n.set(i, o), o += i.length;
  }
  return n;
}
function wr(e, t = {}) {
  const n = (o, i) => e(i).update(o).digest(), r = e(void 0);
  return n.outputLen = r.outputLen, n.blockLen = r.blockLen, n.canXOF = r.canXOF, n.create = (o) => e(o), Object.assign(n, t), Object.freeze(n);
}
function _n(e = 32) {
  xt(e, "bytesLength");
  const t = typeof globalThis == "object" ? globalThis.crypto : null;
  if (typeof t?.getRandomValues != "function")
    throw new Error("crypto.getRandomValues must be defined");
  if (e > 65536)
    throw new RangeError(`"bytesLength" expected <= 65536, got ${e}`);
  return t.getRandomValues(new Uint8Array(e));
}
const hr = (e) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, e])
});
function mr(e, t, n) {
  return e & t ^ ~e & n;
}
function yr(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class gr {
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
    this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = o, this.buffer = new Uint8Array(t), this.view = st(this.buffer);
  }
  update(t) {
    jt(this), Ae(t);
    const { view: n, buffer: r, blockLen: o } = this, i = t.length;
    for (let s = 0; s < i; ) {
      const a = Math.min(o - this.pos, i - s);
      if (a === o) {
        const l = st(t);
        for (; o <= i - s; s += o)
          this.process(l, s);
        continue;
      }
      r.set(t.subarray(s, s + a), this.pos), this.pos += a, s += a, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    jt(this), fr(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: i } = this;
    let { pos: s } = this;
    n[s++] = 128, yt(this.buffer.subarray(s)), this.padOffset > o - s && (this.process(r, 0), s = 0);
    for (let d = s; d < o; d++)
      n[d] = 0;
    r.setBigUint64(o - 8, BigInt(this.length * 8), i), this.process(r, 0);
    const a = st(t), l = this.outputLen;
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
const he = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), br = /* @__PURE__ */ Uint32Array.from([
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
]), me = /* @__PURE__ */ new Uint32Array(64);
class _r extends gr {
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
      me[d] = t.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const h = me[d - 15], p = me[d - 2], b = ce(h, 7) ^ ce(h, 18) ^ h >>> 3, R = ce(p, 17) ^ ce(p, 19) ^ p >>> 10;
      me[d] = R + me[d - 7] + b + me[d - 16] | 0;
    }
    let { A: r, B: o, C: i, D: s, E: a, F: l, G: f, H: u } = this;
    for (let d = 0; d < 64; d++) {
      const h = ce(a, 6) ^ ce(a, 11) ^ ce(a, 25), p = u + h + mr(a, l, f) + br[d] + me[d] | 0, R = (ce(r, 2) ^ ce(r, 13) ^ ce(r, 22)) + yr(r, o, i) | 0;
      u = f, f = l, l = a, a = s + p | 0, s = i, i = o, o = r, r = p + R | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, i = i + this.C | 0, s = s + this.D | 0, a = a + this.E | 0, l = l + this.F | 0, f = f + this.G | 0, u = u + this.H | 0, this.set(r, o, i, s, a, l, f, u);
  }
  roundClean() {
    yt(me);
  }
  destroy() {
    this.destroyed = !0, this.set(0, 0, 0, 0, 0, 0, 0, 0), yt(this.buffer);
  }
}
class vr extends _r {
  // We cannot use array here since array allows indexing by variable
  // which means optimizer/compiler cannot use registers.
  A = he[0] | 0;
  B = he[1] | 0;
  C = he[2] | 0;
  D = he[3] | 0;
  E = he[4] | 0;
  F = he[5] | 0;
  G = he[6] | 0;
  H = he[7] | 0;
  constructor() {
    super(32);
  }
}
const Zt = /* @__PURE__ */ wr(
  () => new vr(),
  /* @__PURE__ */ hr(1)
);
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const oe = (e, t, n) => Ae(e, t, n), vn = xt, Er = St, je = (...e) => pr(...e), kr = (e) => bn(e), He = /* @__PURE__ */ BigInt(0), gt = /* @__PURE__ */ BigInt(1);
function bt(e, t = "") {
  if (typeof e != "boolean") {
    const n = t && `"${t}" `;
    throw new TypeError(n + "expected boolean, got type=" + typeof e);
  }
  return e;
}
function Rt(e) {
  if (typeof e == "bigint") {
    if (!$e(e))
      throw new RangeError("positive bigint expected, got " + e);
  } else
    vn(e);
  return e;
}
function _t(e, t = "") {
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
  const t = Rt(e).toString(16);
  return t.length & 1 ? "0" + t : t;
}
function En(e) {
  if (typeof e != "string")
    throw new TypeError("hex string expected, got " + typeof e);
  return e === "" ? He : BigInt("0x" + e);
}
function Ge(e) {
  return En(St(e));
}
function kn(e) {
  return En(St(xr(Ae(e)).reverse()));
}
function At(e, t) {
  if (xt(t), t === 0)
    throw new RangeError("zero length");
  e = Rt(e);
  const n = e.toString(16);
  if (n.length > t * 2)
    throw new RangeError("number too large");
  return bn(n.padStart(t * 2, "0"));
}
function xn(e, t) {
  return At(e, t).reverse();
}
function xr(e) {
  return Uint8Array.from(oe(e));
}
function Sr(e) {
  if (typeof e != "string")
    throw new TypeError("ascii string expected, got " + typeof e);
  return Uint8Array.from(e, (t, n) => {
    const r = t.charCodeAt(0);
    if (t.length !== 1 || r > 127)
      throw new RangeError(`string contains non-ASCII character "${e[n]}" with code ${r} at position ${n}`);
    return r;
  });
}
const $e = (e) => typeof e == "bigint" && He <= e;
function Rr(e, t, n) {
  return $e(e) && $e(t) && $e(n) && t <= e && e < n;
}
function Ar(e, t, n, r) {
  if (!Rr(t, n, r))
    throw new RangeError("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function Bt(e) {
  if (e < He)
    throw new Error("expected non-negative bigint, got " + e);
  let t;
  for (t = 0; e > He; e >>= gt, t += 1)
    ;
  return t;
}
const Sn = (e) => (gt << BigInt(e)) - gt;
function Rn(e, t = {}, n = {}) {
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
const J = /* @__PURE__ */ BigInt(0), Y = /* @__PURE__ */ BigInt(1), ve = /* @__PURE__ */ BigInt(2), An = /* @__PURE__ */ BigInt(3), Bn = /* @__PURE__ */ BigInt(4), Tn = /* @__PURE__ */ BigInt(5), Br = /* @__PURE__ */ BigInt(7), Fn = /* @__PURE__ */ BigInt(8), Tr = /* @__PURE__ */ BigInt(9), On = /* @__PURE__ */ BigInt(16);
function ie(e, t) {
  if (t <= J)
    throw new Error("mod: expected positive modulus, got " + t);
  const n = e % t;
  return n >= J ? n : t + n;
}
function re(e, t, n) {
  if (t < J)
    throw new Error("pow2: expected non-negative exponent, got " + t);
  let r = e;
  for (; t-- > J; )
    r *= r, r %= n;
  return r;
}
function Yt(e, t) {
  if (e === J)
    throw new Error("invert: expected non-zero number");
  if (t <= J)
    throw new Error("invert: expected positive modulus, got " + t);
  let n = ie(e, t), r = t, o = J, i = Y;
  for (; n !== J; ) {
    const a = r / n, l = r - n * a, f = o - i * a;
    r = n, n = l, o = i, i = f;
  }
  if (r !== Y)
    throw new Error("invert: does not exist");
  return ie(o, t);
}
function Tt(e, t, n) {
  const r = e;
  if (!r.eql(r.sqr(t), n))
    throw new Error("Cannot find square root");
}
function Ln(e, t) {
  const n = e, r = (n.ORDER + Y) / Bn, o = n.pow(t, r);
  return Tt(n, o, t), o;
}
function Fr(e, t) {
  const n = e, r = (n.ORDER - Tn) / Fn, o = n.mul(t, ve), i = n.pow(o, r), s = n.mul(t, i), a = n.mul(n.mul(s, ve), i), l = n.mul(s, n.sub(a, n.ONE));
  return Tt(n, l, t), l;
}
function Or(e) {
  const t = Xe(e), n = Nn(e), r = n(t, t.neg(t.ONE)), o = n(t, r), i = n(t, t.neg(r)), s = (e + Br) / On;
  return ((a, l) => {
    const f = a;
    let u = f.pow(l, s), d = f.mul(u, r);
    const h = f.mul(u, o), p = f.mul(u, i), b = f.eql(f.sqr(d), l), R = f.eql(f.sqr(h), l);
    u = f.cmov(u, d, b), d = f.cmov(p, h, R);
    const B = f.eql(f.sqr(d), l), k = f.cmov(u, d, B);
    return Tt(f, k, l), k;
  });
}
function Nn(e) {
  if (e < An)
    throw new Error("sqrt is not defined for small field");
  let t = e - Y, n = 0;
  for (; t % ve === J; )
    t /= ve, n++;
  let r = ve;
  const o = Xe(e);
  for (; Kt(o, r) === 1; )
    if (r++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  if (n === 1)
    return Ln;
  let i = o.pow(r, t);
  const s = (t + Y) / ve;
  return function(l, f) {
    const u = l;
    if (u.is0(f))
      return f;
    if (Kt(u, f) !== 1)
      throw new Error("Cannot find square root");
    let d = n, h = u.mul(u.ONE, i), p = u.pow(f, t), b = u.pow(f, s);
    for (; !u.eql(p, u.ONE); ) {
      if (u.is0(p))
        return u.ZERO;
      let R = 1, B = u.sqr(p);
      for (; !u.eql(B, u.ONE); )
        if (R++, B = u.sqr(B), R === d)
          throw new Error("Cannot find square root");
      const k = Y << BigInt(d - R - 1), U = u.pow(h, k);
      d = R, h = u.sqr(U), p = u.mul(p, h), b = u.mul(b, U);
    }
    return b;
  };
}
function Lr(e) {
  return e % Bn === An ? Ln : e % Fn === Tn ? Fr : e % On === Tr ? Or(e) : Nn(e);
}
const Nr = [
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
function Cr(e) {
  const t = {
    ORDER: "bigint",
    BYTES: "number",
    BITS: "number"
  }, n = Nr.reduce((r, o) => (r[o] = "function", r), t);
  if (Rn(e, n), _t(e.BYTES, "BYTES"), _t(e.BITS, "BITS"), e.BYTES < 1 || e.BITS < 1)
    throw new Error("invalid field: expected BYTES/BITS > 0");
  if (e.ORDER <= Y)
    throw new Error("invalid field: expected ORDER > 1, got " + e.ORDER);
  return e;
}
function Dr(e, t, n) {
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
function Cn(e, t, n = !1) {
  const r = e, o = new Array(t.length).fill(n ? r.ZERO : void 0), i = t.reduce((a, l, f) => r.is0(l) ? a : (o[f] = a, r.mul(a, l)), r.ONE), s = r.inv(i);
  return t.reduceRight((a, l, f) => r.is0(l) ? a : (o[f] = r.mul(a, o[f]), r.mul(a, l)), s), o;
}
function Kt(e, t) {
  const n = e, r = (n.ORDER - Y) / ve, o = n.pow(t, r), i = n.eql(o, n.ONE), s = n.eql(o, n.ZERO), a = n.eql(o, n.neg(n.ONE));
  if (!i && !s && !a)
    throw new Error("invalid Legendre symbol result");
  return i ? 1 : s ? 0 : -1;
}
function Ir(e, t) {
  if (t !== void 0 && vn(t), e <= J)
    throw new Error("invalid n length: expected positive n, got " + e);
  if (t !== void 0 && t < 1)
    throw new Error("invalid n length: expected positive bit length, got " + t);
  const n = Bt(e);
  if (t !== void 0 && t < n)
    throw new Error(`invalid n length: expected bit length (${n}) >= n.length (${t})`);
  const r = t !== void 0 ? t : n, o = Math.ceil(r / 8);
  return { nBitLength: r, nByteLength: o };
}
const Gt = /* @__PURE__ */ new WeakMap();
class Dn {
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
    const { nBitLength: o, nByteLength: i } = Ir(t, r);
    if (i > 2048)
      throw new Error("invalid field: expected ORDER of <= 2048 bytes");
    this.ORDER = t, this.BITS = o, this.BYTES = i, Object.freeze(this);
  }
  create(t) {
    return ie(t, this.ORDER);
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
    return ie(-t, this.ORDER);
  }
  eql(t, n) {
    return t === n;
  }
  sqr(t) {
    return ie(t * t, this.ORDER);
  }
  add(t, n) {
    return ie(t + n, this.ORDER);
  }
  sub(t, n) {
    return ie(t - n, this.ORDER);
  }
  mul(t, n) {
    return ie(t * n, this.ORDER);
  }
  pow(t, n) {
    return Dr(this, t, n);
  }
  div(t, n) {
    return ie(t * Yt(n, this.ORDER), this.ORDER);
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
    return Yt(t, this.ORDER);
  }
  sqrt(t) {
    let n = Gt.get(this);
    return n || Gt.set(this, n = Lr(this.ORDER)), n(this, t);
  }
  toBytes(t) {
    return this.isLE ? xn(t, this.BYTES) : At(t, this.BYTES);
  }
  fromBytes(t, n = !1) {
    oe(t);
    const { _lengths: r, BYTES: o, isLE: i, ORDER: s, _mod: a } = this;
    if (r) {
      if (t.length < 1 || !r.includes(t.length) || t.length > o)
        throw new Error("Field.fromBytes: expected " + r + " bytes, got " + t.length);
      const f = new Uint8Array(o);
      f.set(t, i ? 0 : f.length - t.length), t = f;
    }
    if (t.length !== o)
      throw new Error("Field.fromBytes: expected " + o + " bytes, got " + t.length);
    let l = i ? kn(t) : Ge(t);
    if (a && (l = ie(l, s)), !n && !this.isValid(l))
      throw new Error("invalid field element: outside of range 0..ORDER");
    return l;
  }
  // TODO: we don't need it here, move out to separate fn
  invertBatch(t) {
    return Cn(this, t);
  }
  // We can't move this out because Fp6, Fp12 implement it
  // and it's unclear what to return in there.
  cmov(t, n, r) {
    return bt(r, "condition"), r ? n : t;
  }
}
Object.freeze(Dn.prototype);
function Xe(e, t = {}) {
  return new Dn(e, t);
}
function In(e) {
  if (typeof e != "bigint")
    throw new Error("field order must be bigint");
  if (e <= Y)
    throw new Error("field order must be greater than 1");
  const t = Bt(e - Y);
  return Math.ceil(t / 8);
}
function Mr(e) {
  const t = In(e);
  return t + Math.ceil(t / 2);
}
function Pr(e, t, n = !1) {
  oe(e);
  const r = e.length, o = In(t), i = Math.max(Mr(t), 16);
  if (r < i || r > 1024)
    throw new Error("expected " + i + "-1024 bytes of input, got " + r);
  const s = n ? kn(e) : Ge(e), a = ie(s, t - Y) + Y;
  return n ? xn(a, o) : At(a, o);
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Re = /* @__PURE__ */ BigInt(0), Ee = /* @__PURE__ */ BigInt(1);
function Ze(e, t) {
  const n = t.negate();
  return e ? n : t;
}
function Xt(e, t) {
  const n = Cn(e.Fp, t.map((r) => r.Z));
  return t.map((r, o) => e.fromAffine(r.toAffine(n[o])));
}
function Mn(e, t) {
  if (!Number.isSafeInteger(e) || e <= 0 || e > t)
    throw new Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function at(e, t) {
  Mn(e, t);
  const n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), o = 2 ** e, i = Sn(e), s = BigInt(e);
  return { windows: n, windowSize: r, mask: i, maxNumber: o, shiftBy: s };
}
function Jt(e, t, n) {
  const { windowSize: r, mask: o, maxNumber: i, shiftBy: s } = n;
  let a = Number(e & o), l = e >> s;
  a > r && (a -= i, l += Ee);
  const f = t * r, u = f + Math.abs(a) - 1, d = a === 0, h = a < 0, p = t % 2 !== 0;
  return { nextN: l, offset: u, isZero: d, isNeg: h, isNegF: p, offsetF: f };
}
const ct = /* @__PURE__ */ new WeakMap(), Pn = /* @__PURE__ */ new WeakMap();
function lt(e) {
  return Pn.get(e) || 1;
}
function Qt(e) {
  if (e !== Re)
    throw new Error("invalid wNAF");
}
class Ur {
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
    for (; n > Re; )
      n & Ee && (r = r.add(o)), o = o.double(), n >>= Ee;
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
    const { windows: r, windowSize: o } = at(n, this.bits), i = [];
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
    const s = at(t, this.bits);
    for (let a = 0; a < s.windows; a++) {
      const { nextN: l, offset: f, isZero: u, isNeg: d, isNegF: h, offsetF: p } = Jt(r, a, s);
      r = l, u ? i = i.add(Ze(h, n[p])) : o = o.add(Ze(d, n[f]));
    }
    return Qt(r), { p: o, f: i };
  }
  /**
   * Implements unsafe EC multiplication using precomputed tables
   * and w-ary non-adjacent form.
   * @param acc - accumulator point to add result of multiplication
   * @returns point
   */
  wNAFUnsafe(t, n, r, o = this.ZERO) {
    const i = at(t, this.bits);
    for (let s = 0; s < i.windows && r !== Re; s++) {
      const { nextN: a, offset: l, isZero: f, isNeg: u } = Jt(r, s, i);
      if (r = a, !f) {
        const d = n[l];
        o = o.add(u ? d.negate() : d);
      }
    }
    return Qt(r), o;
  }
  getPrecomputes(t, n, r) {
    let o = ct.get(n);
    return o || (o = this.precomputeWindow(n, t), t !== 1 && (typeof r == "function" && (o = r(o)), ct.set(n, o))), o;
  }
  cached(t, n, r) {
    const o = lt(t);
    return this.wNAF(o, this.getPrecomputes(o, t, r), n);
  }
  unsafe(t, n, r, o) {
    const i = lt(t);
    return i === 1 ? this._unsafeLadder(t, n, o) : this.wNAFUnsafe(i, this.getPrecomputes(i, t, r), n, o);
  }
  // We calculate precomputes for elliptic curve point multiplication
  // using windowed method. This specifies window size and
  // stores precomputed values. Usually only base point would be precomputed.
  createCache(t, n) {
    Mn(n, this.bits), Pn.set(t, n), ct.delete(t);
  }
  hasCache(t) {
    return lt(t) !== 1;
  }
}
function qr(e, t, n, r) {
  let o = t, i = e.ZERO, s = e.ZERO;
  for (; n > Re || r > Re; )
    n & Ee && (i = i.add(o)), r & Ee && (s = s.add(o)), o = o.double(), n >>= Ee, r >>= Ee;
  return { p1: i, p2: s };
}
function en(e, t, n) {
  if (t) {
    if (t.ORDER !== e)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    return Cr(t), t;
  } else
    return Xe(e, { isLE: n });
}
function Wr(e, t, n = {}, r) {
  if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object")
    throw new Error(`expected valid ${e} CURVE object`);
  for (const l of ["p", "n", "h"]) {
    const f = t[l];
    if (!(typeof f == "bigint" && f > Re))
      throw new Error(`CURVE.${l} must be positive bigint`);
  }
  const o = en(t.p, n.Fp, r), i = en(t.n, n.Fn, r), a = ["Gx", "Gy", "a", "b"];
  for (const l of a)
    if (!o.isValid(t[l]))
      throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);
  return t = Object.freeze(Object.assign({}, t)), { CURVE: t, Fp: o, Fn: i };
}
function $r(e, t) {
  return function(r) {
    const o = e(r);
    return { secretKey: o, publicKey: t(o) };
  };
}
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const tn = (e, t) => (e + (e >= 0 ? t : -t) / jr) / t;
function Vr(e, t, n) {
  Ar("scalar", e, _e, n);
  const [[r, o], [i, s]] = t, a = tn(s * e, n), l = tn(-o * e, n);
  let f = e - a * r - l * i, u = -a * o - l * s;
  const d = f < _e, h = u < _e;
  d && (f = -f), h && (u = -u);
  const p = Sn(Math.ceil(Bt(n) / 2)) + Fe;
  if (f < _e || f >= p || u < _e || u >= p)
    throw new Error("splitScalar (endomorphism): failed for k");
  return { k1neg: d, k1: f, k2neg: h, k2: u };
}
class zr extends Error {
  constructor(t = "") {
    super(t);
  }
}
const de = {
  // asn.1 DER encoding utils
  Err: zr,
  // Basic building block is TLV (Tag-Length-Value)
  _tlv: {
    encode: (e, t) => {
      const { Err: n } = de;
      if (_t(e, "tag"), e < 0 || e > 255)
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
      const { Err: n } = de;
      t = oe(t, void 0, "DER data");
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
      const { Err: t } = de;
      if (Rt(e), e < _e)
        throw new t("integer: negative integers are not allowed");
      let n = Me(e);
      if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1)
        throw new t("unexpected DER parsing assertion: unpadded hex");
      return n;
    },
    decode(e) {
      const { Err: t } = de;
      if (e.length < 1)
        throw new t("invalid signature integer: empty");
      if (e[0] & 128)
        throw new t("invalid signature integer: negative");
      if (e.length > 1 && e[0] === 0 && !(e[1] & 128))
        throw new t("invalid signature integer: unnecessary leading zero");
      return Ge(e);
    }
  },
  toSig(e) {
    const { Err: t, _int: n, _tlv: r } = de, o = oe(e, void 0, "signature"), { v: i, l: s } = r.decode(48, o);
    if (s.length)
      throw new t("invalid signature: left bytes after parsing");
    const { v: a, l } = r.decode(2, i), { v: f, l: u } = r.decode(2, l);
    if (u.length)
      throw new t("invalid signature: left bytes after parsing");
    return { r: n.decode(a), s: n.decode(f) };
  },
  hexFromSig(e) {
    const { _tlv: t, _int: n } = de, r = t.encode(2, n.encode(e.r)), o = t.encode(2, n.encode(e.s)), i = r + o;
    return t.encode(48, i);
  }
};
Object.freeze(de._tlv);
Object.freeze(de._int);
Object.freeze(de);
const _e = /* @__PURE__ */ BigInt(0), Fe = /* @__PURE__ */ BigInt(1), jr = /* @__PURE__ */ BigInt(2), Pe = /* @__PURE__ */ BigInt(3), Hr = /* @__PURE__ */ BigInt(4);
function Zr(e, t = {}) {
  const n = Wr("weierstrass", e, t), r = n.Fp, o = n.Fn;
  let i = n.CURVE;
  const { h: s, n: a } = i;
  Rn(t, {}, {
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
  const u = Kr(r, o);
  function d() {
    if (!r.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function h(z, m, v) {
    if (f && m.is0())
      return Uint8Array.of(0);
    const { x, y: T } = m.toAffine(), I = r.toBytes(x);
    if (bt(v, "isCompressed"), v) {
      d();
      const L = !r.isOdd(T);
      return je(Yr(L), I);
    } else
      return je(Uint8Array.of(4), I, r.toBytes(T));
  }
  function p(z) {
    oe(z, void 0, "Point");
    const { publicKey: m, publicKeyUncompressed: v } = u, x = z.length, T = z[0], I = z.subarray(1);
    if (f && x === 1 && T === 0)
      return { x: r.ZERO, y: r.ZERO };
    if (x === m && (T === 2 || T === 3)) {
      const L = r.fromBytes(I);
      if (!r.isValid(L))
        throw new Error("bad point: is not on curve, wrong x");
      const N = B(L);
      let A;
      try {
        A = r.sqrt(N);
      } catch (H) {
        const j = H instanceof Error ? ": " + H.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + j);
      }
      d();
      const O = r.isOdd(A);
      return (T & 1) === 1 !== O && (A = r.neg(A)), { x: L, y: A };
    } else if (x === v && T === 4) {
      const L = r.BYTES, N = r.fromBytes(I.subarray(0, L)), A = r.fromBytes(I.subarray(L, L * 2));
      if (!k(N, A))
        throw new Error("bad point: is not on curve");
      return { x: N, y: A };
    } else
      throw new Error(`bad point: got length ${x}, expected compressed=${m} or uncompressed=${v}`);
  }
  const b = t.toBytes === void 0 ? h : t.toBytes, R = t.fromBytes === void 0 ? p : t.fromBytes;
  function B(z) {
    const m = r.sqr(z), v = r.mul(m, z);
    return r.add(r.add(v, r.mul(z, i.a)), i.b);
  }
  function k(z, m) {
    const v = r.sqr(m), x = B(z);
    return r.eql(v, x);
  }
  if (!k(i.Gx, i.Gy))
    throw new Error("bad curve params: generator point");
  const U = r.mul(r.pow(i.a, Pe), Hr), D = r.mul(r.sqr(i.b), BigInt(27));
  if (r.is0(r.add(U, D)))
    throw new Error("bad curve params: a or b");
  function g(z, m, v = !1) {
    if (!r.isValid(m) || v && r.is0(m))
      throw new Error(`bad point coordinate ${z}`);
    return m;
  }
  function _(z) {
    if (!(z instanceof F))
      throw new Error("Weierstrass Point expected");
  }
  function q(z) {
    if (!l || !l.basises)
      throw new Error("no endo");
    return Vr(z, l.basises, o.ORDER);
  }
  function X(z, m, v, x, T) {
    return v = new F(r.mul(v.X, z), v.Y, v.Z), m = Ze(x, m), v = Ze(T, v), m.add(v);
  }
  class F {
    // base / generator point
    static BASE = new F(i.Gx, i.Gy, r.ONE);
    // zero / infinity / identity point
    static ZERO = new F(r.ZERO, r.ONE, r.ZERO);
    // 0, 1, 0
    // math field
    static Fp = r;
    // scalar field
    static Fn = o;
    X;
    Y;
    Z;
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(m, v, x) {
      this.X = g("x", m), this.Y = g("y", v, !0), this.Z = g("z", x), Object.freeze(this);
    }
    static CURVE() {
      return i;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(m) {
      const { x: v, y: x } = m || {};
      if (!m || !r.isValid(v) || !r.isValid(x))
        throw new Error("invalid affine point");
      if (m instanceof F)
        throw new Error("projective point not allowed");
      return r.is0(v) && r.is0(x) ? F.ZERO : new F(v, x, r.ONE);
    }
    static fromBytes(m) {
      const v = F.fromAffine(R(oe(m, void 0, "point")));
      return v.assertValidity(), v;
    }
    static fromHex(m) {
      return F.fromBytes(kr(m));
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
    precompute(m = 8, v = !0) {
      return ae.createCache(this, m), v || this.multiply(Pe), this;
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
      const { x: v, y: x } = m.toAffine();
      if (!r.isValid(v) || !r.isValid(x))
        throw new Error("bad point: x or y not field elements");
      if (!k(v, x))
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
      _(m);
      const { X: v, Y: x, Z: T } = this, { X: I, Y: L, Z: N } = m, A = r.eql(r.mul(v, N), r.mul(I, T)), O = r.eql(r.mul(x, N), r.mul(L, T));
      return A && O;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new F(this.X, r.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { a: m, b: v } = i, x = r.mul(v, Pe), { X: T, Y: I, Z: L } = this;
      let N = r.ZERO, A = r.ZERO, O = r.ZERO, C = r.mul(T, T), H = r.mul(I, I), j = r.mul(L, L), W = r.mul(T, I);
      return W = r.add(W, W), O = r.mul(T, L), O = r.add(O, O), N = r.mul(m, O), A = r.mul(x, j), A = r.add(N, A), N = r.sub(H, A), A = r.add(H, A), A = r.mul(N, A), N = r.mul(W, N), O = r.mul(x, O), j = r.mul(m, j), W = r.sub(C, j), W = r.mul(m, W), W = r.add(W, O), O = r.add(C, C), C = r.add(O, C), C = r.add(C, j), C = r.mul(C, W), A = r.add(A, C), j = r.mul(I, L), j = r.add(j, j), C = r.mul(j, W), N = r.sub(N, C), O = r.mul(j, H), O = r.add(O, O), O = r.add(O, O), new F(N, A, O);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(m) {
      _(m);
      const { X: v, Y: x, Z: T } = this, { X: I, Y: L, Z: N } = m;
      let A = r.ZERO, O = r.ZERO, C = r.ZERO;
      const H = i.a, j = r.mul(i.b, Pe);
      let W = r.mul(v, I), ee = r.mul(x, L), te = r.mul(T, N), ue = r.add(v, x), P = r.add(I, L);
      ue = r.mul(ue, P), P = r.add(W, ee), ue = r.sub(ue, P), P = r.add(v, T);
      let Z = r.add(I, N);
      return P = r.mul(P, Z), Z = r.add(W, te), P = r.sub(P, Z), Z = r.add(x, T), A = r.add(L, N), Z = r.mul(Z, A), A = r.add(ee, te), Z = r.sub(Z, A), C = r.mul(H, P), A = r.mul(j, te), C = r.add(A, C), A = r.sub(ee, C), C = r.add(ee, C), O = r.mul(A, C), ee = r.add(W, W), ee = r.add(ee, W), te = r.mul(H, te), P = r.mul(j, P), ee = r.add(ee, te), te = r.sub(W, te), te = r.mul(H, te), P = r.add(P, te), W = r.mul(ee, P), O = r.add(O, W), W = r.mul(Z, P), A = r.mul(ue, A), A = r.sub(A, W), W = r.mul(ue, ee), C = r.mul(Z, C), C = r.add(C, W), new F(A, O, C);
    }
    subtract(m) {
      return _(m), this.add(m.negate());
    }
    is0() {
      return this.equals(F.ZERO);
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
      const { endo: v } = t;
      if (!o.isValidNot0(m))
        throw new RangeError("invalid scalar: out of range");
      let x, T;
      const I = (L) => ae.cached(this, L, (N) => Xt(F, N));
      if (v) {
        const { k1neg: L, k1: N, k2neg: A, k2: O } = q(m), { p: C, f: H } = I(N), { p: j, f: W } = I(O);
        T = H.add(W), x = X(v.beta, C, j, L, A);
      } else {
        const { p: L, f: N } = I(m);
        x = L, T = N;
      }
      return Xt(F, [x, T])[0];
    }
    /**
     * Non-constant-time multiplication. Uses double-and-add algorithm.
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(m) {
      const { endo: v } = t, x = this, T = m;
      if (!o.isValid(T))
        throw new RangeError("invalid scalar: out of range");
      if (T === _e || x.is0())
        return F.ZERO;
      if (T === Fe)
        return x;
      if (ae.hasCache(this))
        return this.multiply(T);
      if (v) {
        const { k1neg: I, k1: L, k2neg: N, k2: A } = q(T), { p1: O, p2: C } = qr(F, x, L, A);
        return X(v.beta, O, C, I, N);
      } else
        return ae.unsafe(x, T);
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * (X, Y, Z) ∋ (x=X/Z, y=Y/Z).
     * @param invertedZ - Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(m) {
      const v = this;
      let x = m;
      const { X: T, Y: I, Z: L } = v;
      if (r.eql(L, r.ONE))
        return { x: T, y: I };
      const N = v.is0();
      x == null && (x = N ? r.ONE : r.inv(L));
      const A = r.mul(T, x), O = r.mul(I, x), C = r.mul(L, x);
      if (N)
        return { x: r.ZERO, y: r.ZERO };
      if (!r.eql(C, r.ONE))
        throw new Error("invZ was invalid");
      return { x: A, y: O };
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      const { isTorsionFree: m } = t;
      return s === Fe ? !0 : m ? m(F, this) : ae.unsafe(this, a).is0();
    }
    clearCofactor() {
      const { clearCofactor: m } = t;
      return s === Fe ? this : m ? m(F, this) : this.multiplyUnsafe(s);
    }
    isSmallOrder() {
      return s === Fe ? this.is0() : this.clearCofactor().is0();
    }
    toBytes(m = !0) {
      return bt(m, "isCompressed"), this.assertValidity(), b(F, this, m);
    }
    toHex(m = !0) {
      return Er(this.toBytes(m));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const K = o.BITS, ae = new Ur(F, t.endo ? Math.ceil(K / 2) : K);
  return K >= 8 && F.BASE.precompute(8), Object.freeze(F.prototype), Object.freeze(F), F;
}
function Yr(e) {
  return Uint8Array.of(e ? 2 : 3);
}
function Kr(e, t) {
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
const Je = {
  p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: BigInt(1),
  a: BigInt(0),
  b: BigInt(7),
  Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
  Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, Gr = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
    [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
  ]
}, Xr = /* @__PURE__ */ BigInt(0), vt = /* @__PURE__ */ BigInt(2);
function Jr(e) {
  const t = Je.p, n = BigInt(3), r = BigInt(6), o = BigInt(11), i = BigInt(22), s = BigInt(23), a = BigInt(44), l = BigInt(88), f = e * e * e % t, u = f * f * e % t, d = re(u, n, t) * u % t, h = re(d, n, t) * u % t, p = re(h, vt, t) * f % t, b = re(p, o, t) * p % t, R = re(b, i, t) * b % t, B = re(R, a, t) * R % t, k = re(B, l, t) * B % t, U = re(k, a, t) * R % t, D = re(U, n, t) * u % t, g = re(D, s, t) * b % t, _ = re(g, r, t) * f % t, q = re(_, vt, t);
  if (!Ye.eql(Ye.sqr(q), e))
    throw new Error("Cannot find square root");
  return q;
}
const Ye = Xe(Je.p, { sqrt: Jr }), Be = /* @__PURE__ */ Zr(Je, {
  Fp: Ye,
  endo: Gr
}), nn = {};
function Ke(e, ...t) {
  let n = nn[e];
  if (n === void 0) {
    const r = Zt(Sr(e));
    n = je(r, r), nn[e] = n;
  }
  return Zt(je(n, ...t));
}
const Qe = (e) => e.toBytes(!0).slice(1), et = (e) => e % vt === Xr;
function Un(e) {
  const { Fn: t, BASE: n } = Be, r = t.fromBytes(e), o = n.multiply(r);
  return { scalar: et(o.y) ? r : t.neg(r), bytes: Qe(o) };
}
function qn(e) {
  const t = Ye;
  if (!t.isValidNot0(e))
    throw new Error("invalid x: Fail if x ≥ p");
  const n = t.create(e * e), r = t.create(n * e + BigInt(7));
  let o = t.sqrt(r);
  et(o) || (o = t.neg(o));
  const i = Be.fromAffine({ x: e, y: o });
  return i.assertValidity(), i;
}
const Se = Ge;
function Wn(...e) {
  return Be.Fn.create(Se(Ke("BIP0340/challenge", ...e)));
}
function rn(e) {
  return Un(e).bytes;
}
function Qr(e, t, n = _n(32)) {
  const { Fn: r, BASE: o } = Be, i = oe(e, void 0, "message"), { bytes: s, scalar: a } = Un(t), l = oe(n, 32, "auxRand"), f = r.toBytes(a ^ Se(Ke("BIP0340/aux", l))), u = Ke("BIP0340/nonce", f, s, i), d = r.create(Se(u));
  if (d === 0n)
    throw new Error("sign failed: k is zero");
  const h = o.multiply(d), p = et(h.y) ? d : r.neg(d), b = Qe(h), R = Wn(b, s, i), B = new Uint8Array(64);
  if (B.set(b, 0), B.set(r.toBytes(r.create(p + R * a)), 32), !$n(B, i, s))
    throw new Error("sign: Invalid signature produced");
  return B;
}
function $n(e, t, n) {
  const { Fp: r, Fn: o, BASE: i } = Be, s = oe(e, 64, "signature"), a = oe(t, void 0, "message"), l = oe(n, 32, "publicKey");
  try {
    const f = qn(Se(l)), u = Se(s.subarray(0, 32));
    if (!r.isValidNot0(u))
      return !1;
    const d = Se(s.subarray(32, 64));
    if (!o.isValidNot0(d))
      return !1;
    const h = Wn(o.toBytes(u), Qe(f), a), p = i.multiplyUnsafe(d).add(f.multiplyUnsafe(o.neg(h))), { x: b, y: R } = p.toAffine();
    return !(p.is0() || !et(R) || b !== u);
  } catch {
    return !1;
  }
}
const Ue = /* @__PURE__ */ (() => {
  const n = (r) => (r = r === void 0 ? _n(48) : r, Pr(r, Je.n));
  return Object.freeze({
    keygen: $r(n, rn),
    getPublicKey: rn,
    sign: Qr,
    verify: $n,
    Point: Be,
    utils: Object.freeze({
      randomSecretKey: n,
      taggedHash: Ke,
      lift_x: qn,
      pointToBytes: Qe
    }),
    lengths: Object.freeze({
      secretKey: 32,
      publicKey: 32,
      publicKeyHasPrefix: !1,
      signature: 64,
      seed: 48
    })
  });
})(), ut = 1077, ft = 21077, on = 120, eo = 65536;
function Te(e) {
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function sn(e, t) {
  if (typeof e != "string" || e.length !== t * 2 || !/^[a-f0-9]+$/.test(e))
    throw new Error("Invalid Nostr event key or signature.");
  return Uint8Array.from(e.match(/../g), (n) => parseInt(n, 16));
}
function an({ pubkey: e, created_at: t, kind: n, tags: r, content: o }) {
  return kt(JSON.stringify([0, e, t, n, r, o]));
}
async function to({ mesh: e, relay: t, deviceId: n, signal: r, onMessage: o, onClose: i, discoveryOnly: s = !1 }) {
  const a = Te(await kt("myownmesh-cloud-mesh-v1:" + e));
  r.throwIfAborted();
  const l = Ue.utils.randomSecretKey(), f = Te(Ue.getPublicKey(l)), u = new WebSocket(t), d = /* @__PURE__ */ new Set();
  let h = Promise.resolve(), p = Promise.resolve(), b = !1;
  function R(B, k, U = {}) {
    return p = p.then(async () => {
      if (r.aborted || u.readyState !== WebSocket.OPEN) return;
      const D = B === "announce", g = [["r", a]];
      k && g.push(["p", k]);
      const _ = {
        pubkey: f,
        created_at: Math.floor(Date.now() / 1e3),
        kind: D ? ut : ft,
        tags: g,
        content: JSON.stringify({ from: n, to: k, peer_id: n, kind: B, ...U })
      }, q = await an(_);
      !r.aborted && u.readyState === WebSocket.OPEN && (Ve(e, D, "sent"), u.send(JSON.stringify(["EVENT", {
        ..._,
        id: Te(q),
        sig: Te(Ue.sign(q, l))
      }])));
    }).catch(() => i("Couldn't send to the venue.")), p;
  }
  return u.addEventListener("message", (B) => {
    typeof B.data != "string" || B.data.length > eo || (h = h.then(async () => {
      if (r.aborted) return;
      const [k, U, D] = JSON.parse(B.data), g = U === "presence" && D?.kind === ut, _ = U === "negotiation" && D?.kind === ft;
      if (k !== "EVENT" || !g && !_ || D.pubkey === f || d.has(D.id) || !Array.isArray(D.tags) || !D.tags.some((F) => F[0] === "r" && F[1] === a) || !Number.isInteger(D.created_at) || Math.abs(Date.now() / 1e3 - D.created_at) > on) return;
      const q = JSON.parse(D.content);
      if (q.peer_id !== q.from || q.from === n || (g ? q.kind !== "announce" || q.to != null : !["offer", "answer", "candidate"].includes(q.kind) || q.to !== n)) return;
      const X = await an(D);
      D.id !== Te(X) || !Ue.verify(sn(D.sig, 64), X, sn(D.pubkey, 32)) || (d.add(D.id), d.size > 256 && d.delete(d.values().next().value), r.aborted || (Ve(e, g, "received"), o(q)));
    }).catch(() => {
    }));
  }), r.addEventListener("abort", () => u.close(), { once: !0 }), await new Promise((B, k) => {
    const U = setTimeout(() => {
      k(new Error("The venue did not respond within 10 seconds.")), u.close();
    }, 1e4);
    u.addEventListener("open", () => {
      if (clearTimeout(U), r.aborted) {
        k(r.reason);
        return;
      }
      const D = Math.floor(Date.now() / 1e3) - on;
      u.send(JSON.stringify(["REQ", "presence", {
        kinds: [ut],
        "#r": [a],
        since: D,
        limit: s ? 512 : 32
      }])), s || u.send(JSON.stringify(["REQ", "negotiation", {
        kinds: [ft],
        "#r": [a],
        "#p": [n],
        since: D
      }])), b = !0, B();
    }, { once: !0 }), u.addEventListener("close", () => {
      l.fill(0), clearTimeout(U), b ? r.aborted || i("The venue disconnected.") : k(new Error("Couldn't open the venue. Check its address and TLS certificate."));
    }, { once: !0 });
  }), {
    announce: () => R("announce", null, { caps: ["ptag"] }),
    direct: (B, k, U) => R(k, B, U)
  };
}
const cn = pn, no = [
  { urls: wn },
  { urls: hn, username: mn, credential: yn }
], ro = 12, oo = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function Ul(e, t) {
  const n = e.trim().toLowerCase();
  if (n === qe) throw new Error("Use Find local devices to join the Local mesh.");
  if (!/^[a-z0-9_-]{3,64}$/.test(n))
    throw new Error("Use 3 to 64 letters, numbers, hyphens, or underscores for the mesh name.");
  let r;
  try {
    r = new URL(t.trim() || cn);
  } catch {
    throw new Error("Enter a valid venue WebSocket URL.");
  }
  const o = ["localhost", "127.0.0.1", "[::1]"].includes(r.hostname);
  if (r.protocol !== "wss:" && !(o && r.protocol === "ws:") || r.username || r.password || r.search || r.hash)
    throw new Error("Use a wss:// venue URL. Local test venues can use ws://.");
  const i = r.href === cn + "/" ? no : [];
  return { mesh: n, relay: r.href, iceServers: i };
}
function ql(e, t, { onStatus: n, onDevices: r, onChannel: o, onMeshFrame: i }, { targetPeer: s, mode: a, allowPeer: l, denial: f, local: u } = {}) {
  const d = new AbortController(), h = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), b = { ...t };
  let R, B, k;
  function U(g = "Disconnected") {
    if (!d.signal.aborted) {
      d.abort(), clearInterval(B), clearTimeout(k);
      for (const _ of h.values()) _.close(!0);
      n("idle", g), r([]);
    }
  }
  function D(g) {
    const _ = g.from;
    if (a === "announce" || a === "answer" && g.kind === "announce" || s && _ !== s || l && !l(_)) return;
    let q = h.get(_);
    if (!q) {
      if (h.size >= ro || !["announce", "offer", "candidate"].includes(g.kind)) return;
      try {
        xe(_, 32);
      } catch {
        return;
      }
      q = cr({
        mesh: e.mesh,
        identity: b,
        boot: oo,
        peerId: _,
        iceServers: e.iceServers,
        initiate: !!s,
        governance: !!i,
        denial: f,
        direct: (X, F) => R.direct(_, X, F),
        onDevice: (X) => {
          if (d.signal.aborted) return;
          const F = p.get(_);
          p.set(_, { ...X, roundTripMs: X.roundTripMs ?? F?.roundTripMs }), r(Array.from(p.values()));
        },
        onChannel: o,
        onMeshFrame: i,
        onClose: () => {
          h.delete(_), p.delete(_) && (r(Array.from(p.values())), i && !d.signal.aborted && (!l || l(_)) && !k && (k = setTimeout(() => {
            k = void 0, R?.announce();
          }, 2e3)));
        }
      }), h.set(_, q);
    }
    q.handle(g);
  }
  return n("connecting", "Opening the venue…"), Jn().then(() => {
    if (!d.signal.aborted)
      return u ? lr({
        identity: t,
        nearby: u === "nearby",
        signal: d.signal,
        onMessage: D,
        onClose: U
      }) : to({
        ...e,
        deviceId: t.id,
        signal: d.signal,
        onMessage: D,
        onClose: U,
        discoveryOnly: a === "announce"
      });
  }).then((g) => {
    !g || d.signal.aborted || (R = g, n("joined", "Joined " + e.mesh), s || (R.announce(), B = setInterval(() => void R.announce(), 3e4)));
  }).catch((g) => U(g.message)), {
    close: U,
    rename(g) {
      if (!(d.signal.aborted || g === b.name)) {
        b.name = g;
        for (const _ of h.values()) _.publishPresence();
      }
    },
    setProfile(g) {
      if (!(d.signal.aborted || Object.keys(g).every((_) => b[_] === g[_]))) {
        Object.assign(b, g);
        for (const _ of h.values()) _.publishPresence();
      }
    },
    prunePeers(g) {
      for (const [_, q] of h)
        g(_) || q.close(!0);
    },
    sendMeshFrame(g, _) {
      return h.get(g)?.sendMeshFrame(_) ?? !1;
    },
    publishPresence(g, _) {
      h.get(g)?.publishPresence(_);
    },
    hasPeer(g) {
      return !d.signal.aborted && p.has(g);
    },
    canSendMedia(g) {
      return h.get(g)?.canSendMedia() ?? !1;
    },
    sendChannel(g, _, q) {
      return h.get(g.split("-")[0])?.sendChannel(_, q) ?? !1;
    },
    reconnectPeer(g) {
      const _ = h.get(g);
      return !_ || !R || d.signal.aborted ? !1 : (_.close(!0), R.announce(), !0);
    },
    probe(g) {
      return h.get(g)?.ping() ?? Promise.reject(new Error("The device is offline."));
    }
  };
}
const Le = "mesh-history", io = 128;
function ye({ mesh: e, relay: t }) {
  return JSON.stringify([t, e]);
}
async function Et() {
  const e = await le("readonly", (n) => n.get(Le));
  if (e) return { ...e, enabled: Ft(e) };
  const t = await le("readonly", (n) => n.get("last-mesh"));
  return { active: null, enabled: [], last: t, meshes: t ? [t] : [] };
}
function Ft(e) {
  return e.enabled ?? (e.active ? [e.active] : []);
}
async function Wl({ mesh: e, relay: t, iceServers: n, relays: r }, o) {
  const i = { mesh: e, relay: t, iceServers: n, relays: r }, s = await Et();
  let a;
  return await le("readwrite", (l) => {
    const f = l.get(Le);
    return f.onsuccess = () => {
      const u = f.result ?? s, d = ye(i), h = Ft(u).filter((p) => ye(p) !== d);
      o && h.unshift(i), a = {
        enabled: h,
        active: h[0] ?? null,
        last: i,
        meshes: [i, ...u.meshes.filter((p) => ye(p) !== d)]
      }, l.put(a, Le);
    }, f;
  }), a;
}
async function $l(e) {
  const t = await Et(), n = ye(e);
  return await le("readwrite", (r) => {
    const o = r.get(Le);
    return o.onsuccess = () => {
      const i = o.result ?? t, s = i.meshes.filter((u) => ye(u) !== n), a = Ft(i).filter((u) => ye(u) !== n), l = a[0] ?? null, f = i.last && ye(i.last) !== n ? i.last : s[0];
      r.put({ enabled: a, active: l, last: f, meshes: s }, Le), r.delete(tt(e));
    }, o;
  }), Et();
}
function tt(e) {
  return ["mesh-roster", ye(e)];
}
async function Vl(e) {
  return await le("readonly", (t) => t.get(tt(e))) ?? [];
}
function so(e, t) {
  const n = [];
  for (const r of t)
    JSON.stringify(e.get(r.id)) !== JSON.stringify(r) && (e.delete(r.id), e.set(r.id, r), n.push(r));
  for (const r of e.keys()) {
    if (e.size <= io) break;
    e.delete(r);
  }
  return n;
}
function zl(e, t) {
  const n = tt(e);
  return le("readwrite", (r) => {
    const o = r.get(n);
    return o.onsuccess = () => {
      const i = new Map((o.result ?? []).map((s) => [s.id, s]));
      so(i, t), r.put(Array.from(i.values()), n);
    }, o;
  });
}
function jl(e, t) {
  const n = tt(e);
  return le("readwrite", (r) => {
    const o = r.get(n);
    return o.onsuccess = () => r.put((o.result ?? []).filter((i) => i.id !== t), n), o;
  });
}
export {
  Zs as $,
  ga as A,
  ba as B,
  _a as C,
  ya as D,
  ma as E,
  qa as F,
  za as G,
  Cc as H,
  Do as I,
  Ha as J,
  Ga as K,
  qe as L,
  un as M,
  Xs as N,
  Vs as O,
  zs as P,
  Hs as Q,
  Ys as R,
  Ks as S,
  Gs as T,
  js as U,
  nl as V,
  Fc as W,
  tl as X,
  Dl as Y,
  Il as Z,
  el as _,
  ye as a,
  No as a$,
  Pa as a0,
  Ua as a1,
  Wa as a2,
  vc as a3,
  fa as a4,
  fs as a5,
  ds as a6,
  ps as a7,
  Cl as a8,
  Ol as a9,
  ca as aA,
  ks as aB,
  Fs as aC,
  Ls as aD,
  Yi as aE,
  Hi as aF,
  Zi as aG,
  Mi as aH,
  Pi as aI,
  $i as aJ,
  Wi as aK,
  Is as aL,
  zi as aM,
  ji as aN,
  yo as aO,
  aa as aP,
  Ec as aQ,
  kc as aR,
  Ac as aS,
  xc as aT,
  Sc as aU,
  Rc as aV,
  ho as aW,
  wo as aX,
  mo as aY,
  Aa as aZ,
  Co as a_,
  ln as aa,
  Ai as ab,
  qi as ac,
  lo as ad,
  uo as ae,
  vo as af,
  fo as ag,
  po as ah,
  Lo as ai,
  go as aj,
  Vi as ak,
  oa as al,
  Ti as am,
  Di as an,
  tc as ao,
  Eo as ap,
  ws as aq,
  hs as ar,
  Ri as as,
  Fi as at,
  Li as au,
  ms as av,
  bs as aw,
  ys as ax,
  Ii as ay,
  _c as az,
  Ul as b,
  Wc as b$,
  as as b0,
  cs as b1,
  ls as b2,
  us as b3,
  ha as b4,
  Bc as b5,
  Tc as b6,
  Ki as b7,
  is as b8,
  ss as b9,
  Nl as bA,
  Va as bB,
  $a as bC,
  oc as bD,
  Ca as bE,
  Fa as bF,
  Da as bG,
  Ta as bH,
  Ba as bI,
  Ia as bJ,
  Ma as bK,
  Oa as bL,
  La as bM,
  Na as bN,
  ua as bO,
  da as bP,
  ts as bQ,
  pa as bR,
  wa as bS,
  Oc as bT,
  Lc as bU,
  Ro as bV,
  Dc as bW,
  Ic as bX,
  Mc as bY,
  Pc as bZ,
  qc as b_,
  os as ba,
  ja as bb,
  Za as bc,
  Ka as bd,
  ta as be,
  na as bf,
  ra as bg,
  Js as bh,
  ea as bi,
  qs as bj,
  Ps as bk,
  $s as bl,
  Qs as bm,
  rl as bn,
  il as bo,
  ol as bp,
  xl as bq,
  Pl as br,
  Rl as bs,
  Al as bt,
  Bl as bu,
  Tl as bv,
  rs as bw,
  Fl as bx,
  Sl as by,
  Ll as bz,
  yn as c,
  vs as c$,
  $c as c0,
  Vc as c1,
  zc as c2,
  jc as c3,
  Hc as c4,
  Zc as c5,
  Yc as c6,
  Kc as c7,
  Jc as c8,
  Qc as c9,
  xo as cA,
  Ja as cB,
  _s as cC,
  Qa as cD,
  Xa as cE,
  ia as cF,
  la as cG,
  Si as cH,
  xa as cI,
  Sa as cJ,
  xi as cK,
  Ea as cL,
  ka as cM,
  yi as cN,
  pi as cO,
  si as cP,
  mi as cQ,
  hi as cR,
  wi as cS,
  _i as cT,
  vi as cU,
  Xc as cV,
  Gc as cW,
  Oi as cX,
  ec as cY,
  gs as cZ,
  Ci as c_,
  Uc as ca,
  Qi as cb,
  es as cc,
  ns as cd,
  Ji as ce,
  Gi as cf,
  Xi as cg,
  Nc as ch,
  dl as ci,
  wl as cj,
  pl as ck,
  ll as cl,
  fl as cm,
  ul as cn,
  vl as co,
  El as cp,
  al as cq,
  sl as cr,
  cl as cs,
  dc as ct,
  ac as cu,
  cc as cv,
  Us as cw,
  ko as cx,
  Ao as cy,
  So as cz,
  mn as d,
  Rs as d$,
  Ni as d0,
  nc as d1,
  Ra as d2,
  rc as d3,
  hc as d4,
  yc as d5,
  Es as d6,
  mc as d7,
  ic as d8,
  sc as d9,
  Go as dA,
  Ei as dB,
  gi as dC,
  qo as dD,
  Yo as dE,
  Ho as dF,
  ei as dG,
  Cs as dH,
  jo as dI,
  zo as dJ,
  ri as dK,
  ti as dL,
  ui as dM,
  di as dN,
  fi as dO,
  $o as dP,
  Ws as dQ,
  yl as dR,
  ml as dS,
  hl as dT,
  gl as dU,
  bl as dV,
  _l as dW,
  Bs as dX,
  Os as dY,
  Ts as dZ,
  As as d_,
  fc as da,
  uc as db,
  wc as dc,
  pc as dd,
  lc as de,
  Io as df,
  Ui as dg,
  ci as dh,
  li as di,
  ki as dj,
  Mo as dk,
  bi as dl,
  Xo as dm,
  oi as dn,
  ii as dp,
  Vo as dq,
  ni as dr,
  Wo as ds,
  Zo as dt,
  ai as du,
  Po as dv,
  Uo as dw,
  Jo as dx,
  Qo as dy,
  Ko as dz,
  hn as e,
  sa as e0,
  Ss as e1,
  kl as e2,
  Jn as e3,
  to as e4,
  xe as e5,
  Et as e6,
  co as e7,
  Fo as e8,
  $l as e9,
  Bo as ea,
  Zn as eb,
  ao as ec,
  Oo as ed,
  Wl as ee,
  Bi as ef,
  Ms as eg,
  jn as eh,
  To as ei,
  Wt as ej,
  jl as f,
  wn as g,
  pn as h,
  Ml as i,
  ql as j,
  c as k,
  Vl as l,
  so as m,
  tr as n,
  Ns as o,
  Ds as p,
  Ya as q,
  zl as r,
  gc as s,
  xs as t,
  le as u,
  or as v,
  bc as w,
  _o as x,
  bo as y,
  va as z
};

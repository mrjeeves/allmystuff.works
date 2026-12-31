const kt = "allmystuff", Ln = "terminal", Rn = "files", Mn = "camera", xn = "sites", Dn = "kvm", On = "kvm_host_power", Nn = "device-support-v1";
function Fn(e) {
  return e.scheme === "http" || e.scheme === "https";
}
function Un(e) {
  return Number.parseInt(e.slice(e.lastIndexOf(":") + 1), 10) || 0;
}
function Wn(e) {
  return e.kind === "this" || e.app === !0;
}
function Bn(e, t) {
  let n = 0;
  for (const r of e)
    (r.kind === "this" ? t : r.online) && n++;
  return { online: n, total: e.length };
}
const Re = "allmystuff-local-claim-v1";
function zn(e) {
  return e.label?.trim() || e.network_id?.trim() || e.config_id || "";
}
const Vn = "rooms", In = "chat-v2";
function jn(e) {
  const t = e.hostname?.trim();
  return t && t !== e.label ? `${e.label} (${t})` : e.label;
}
const St = {
  audio: { label: "Audio", color: "var(--m-audio)", icon: "🎙" },
  video: { label: "Video", color: "var(--m-video)", icon: "🎬" },
  display: { label: "Screen", color: "var(--m-display)", icon: "🖥" },
  input: { label: "Controls", color: "var(--m-input)", icon: "⌨️" },
  storage: { label: "Files", color: "var(--m-storage)", icon: "🗂" },
  clipboard: { label: "Clipboard", color: "var(--m-clipboard)", icon: "📋" },
  generic: { label: "Data", color: "var(--m-data)", icon: "📦" }
};
function Jn(e) {
  return St[e].color;
}
function qn(e, t) {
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
  }[e] ?? St[t].icon;
}
function Kn(e) {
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
function $n(e) {
  if (typeof e != "string") return;
  const t = e.trim().replace(/^v/i, "");
  return t && /^\d+\.\d+\.\d+(?:[-+][0-9a-z.+-]+)?$/i.test(t) ? t : void 0;
}
function jt(e, t) {
  const n = (o) => {
    const s = o.indexOf("-"), u = (s >= 0 ? o.slice(0, s) : o).split(".").slice(0, 3).map((p) => Number.parseInt(p, 10) || 0);
    for (; u.length < 3; ) u.push(0);
    return { core: u, pre: s >= 0 ? o.slice(s + 1) : "" };
  }, r = n(e), a = n(t);
  for (let o = 0; o < 3; o += 1)
    if (r.core[o] !== a.core[o]) return r.core[o] < a.core[o] ? -1 : 1;
  return r.pre === a.pre ? 0 : r.pre === "" ? 1 : a.pre === "" || r.pre < a.pre ? -1 : 1;
}
function Hn(e, t) {
  return !e || !t ? !1 : jt(e, t) < 0;
}
function Gn(e, t) {
  if (e === null) return "—";
  if (!t || t < 0) return Ve(e);
  const n = Ve(e), r = Ve(t), a = r.slice(r.indexOf(" ")), o = e / t * 100, s = o > 0 && o < 1 ? "<1" : String(Math.round(o));
  return (n.endsWith(a) ? n.slice(0, -a.length) : n) + "/" + r + " · " + s + "%";
}
function Ve(e) {
  if (!e) return "0 B";
  const t = ["B", "KB", "MB", "GB", "TB", "PB"];
  let n = e, r = 0;
  for (; n >= 1024 && r < t.length - 1; )
    n /= 1024, r += 1;
  return `${n >= 100 || r === 0 ? Math.round(n) : n.toFixed(1)} ${t[r]}`;
}
const Jt = {
  PCs: { desktop: "Desktop", wide: "Ultrawide", dual: "Dual displays", tower: "PC tower", imac: "All-in-one" },
  Laptops: { laptop: "Laptop", pro: "Notebook Pro", gaming: "Gaming laptop", tent: "Convertible", book: "Netbook" },
  Servers: { server: "Server", rack: "Rack mount", nas: "Storage array", cluster: "Cluster", cloud: "Cloud server" },
  Phones: { phone: "Phone", android: "Android", fold: "Foldable", tablet: "Tablet", flip: "Flip phone" },
  KVMs: { kvm: "KVM", go: "KVM Go", cube: "KVM Cube", kvmlcd: "KVM Pro", switcher: "KVM switch" },
  Other: { pi: "Pi", browser: "Browser", camera: "Camera", router: "Router", tv: "TV" }
}, Yn = ["#26bde5", "#9b75ef", "#ed569e", "#fe9271", "#ebbd4d", "#5ed18f", "#30cebb", "#7998ff", "#9ba7c2", "#484962"];
function Qn(e) {
  try {
    return qt(JSON.parse(e ?? "null"));
  } catch {
    return;
  }
}
function qt(e) {
  const t = e, n = t?.icon;
  if (typeof n != "string" || !Object.values(Jt).some((o) => Object.hasOwn(o, n))) return;
  const r = (o) => typeof o == "string" && /^#[0-9a-f]{6}$/i.test(o) ? o : void 0, a = r(t?.color);
  return { icon: n, color: a, trim: a && r(t?.trim) };
}
function Kt(e = globalThis.navigator) {
  if (!e) return "Browser";
  const t = e.userAgent;
  return /iPad|Tablet/i.test(t) || e.platform === "MacIntel" && e.maxTouchPoints > 1 || /Android/i.test(t) && !/Mobile/i.test(t) ? "Tablet" : /iPhone|iPod|Mobile/i.test(t) ? "Phone" : "Browser";
}
function Xn(e = "", t = "", n = "") {
  const r = /^browser\b/i.test(e);
  return /\b(iOS|iPadOS|Android|iPhone|iPad|phone|tablet)\b/i.test(e + " " + t) || r && !t && /phone|ipad|tablet/i.test(n) ? "Phones" : r ? "Browsers" : "Computers";
}
function Zn(e) {
  return [e.control && "Mouse & keyboard", e.audio && "Audio", e.clipboard && "Clipboard"].filter(Boolean).join(" · ");
}
function er(e = "") {
  return e.replace(/^windows\b/i, "Windows");
}
function tr(e, t) {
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
const Tt = [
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
  ["meshes", "Meshes"],
  ["update", "Update"],
  ["refresh", "Refresh details"],
  ["restartApp", "Restart app"],
  ["restartDevice", "Restart device"],
  ["forget", "Forget this node"]
], nr = Object.fromEntries(Tt), $t = Tt.map(([e]) => e);
function rr(e, t, n, r) {
  const a = { refresh: e };
  for (const [o, s] of Object.entries(n))
    s && (a[o] = e);
  return t && (a.media = a.power = t, r && (a.remote = t)), a;
}
function ar(e, t, n, r = !1) {
  const a = $t.filter((s) => e[s]);
  if (r) {
    const s = (u) => u === "refresh" || u === "forget";
    return { visible: a.filter((u) => !s(u)), overflow: a.filter(s) };
  }
  const o = n ? 0 : Math.max(0, Math.floor((t + 2) / 24));
  return { visible: a.slice(0, o), overflow: a.slice(o) };
}
function Ht() {
  return typeof document > "u" ? "" : document.documentElement.dataset.amsBuild ?? "";
}
function Gt(e) {
  const t = /<meta name="ams-build" content="((\d+\.\d+\.\d+(?:-[\w.-]+)?)\+[a-f0-9]{16})">/.exec(e);
  if (!t) throw new Error("Couldn’t verify the browser update. Try again later.");
  return { id: t[1], version: t[2] };
}
async function Yt(e) {
  const t = new URL("app/", document.baseURI);
  t.searchParams.set("ams-refresh", String(Date.now()));
  const n = await fetch(t, { cache: "no-store", redirect: "error", signal: e });
  if (!n.ok) throw new Error("Couldn’t reach the browser app. Check your connection.");
  return Gt(await n.text());
}
async function or(e) {
  if (await Yt(e), e?.aborted) return;
  const t = new URL(location.href);
  t.searchParams.set("ams-refresh", String(Date.now())), location.replace(t);
}
function ir(e) {
  const t = new URL(location.href);
  t.searchParams.has("ams-refresh") && (t.searchParams.delete("ams-refresh"), history.replaceState(history.state, "", t));
  let n = 0;
  const r = () => {
    document.hidden || Date.now() - n < 6e4 || (n = Date.now(), e());
  };
  document.addEventListener("visibilitychange", r), window.addEventListener("pageshow", r), window.addEventListener("online", r), setInterval(r, 60 * 6e4), r();
}
async function Qt(e) {
  const t = new URL(e.href.replace(/\.js$/, "_bg.wasm")), n = Ht();
  n && (e.search = t.search = "?build=" + n);
  const r = await import(
    /* @vite-ignore */
    e.href
  );
  return await r.default({ module_or_path: t }), r;
}
const Ge = "allmystuff/presence/v1", Et = {
  tags: [kt],
  extra: { runtime: "browser" }
}, Me = /* @__PURE__ */ new Map(), Pt = new EventTarget();
function Xt(e, t) {
  JSON.stringify(Me.get(e)) !== JSON.stringify(t ?? void 0) && (t ? Me.set(e, { icon: t.icon, color: t.color, trim: t.trim }) : Me.delete(e), Pt.dispatchEvent(new Event(e)));
}
function Ct(e, t, n) {
  Pt.addEventListener(e, t, { signal: n });
}
let Le, At;
function Ne() {
  if (!Le) {
    const e = new URL(
      /* @vite-ignore */
      "./ams-browser-core.js",
      import.meta.url
    );
    Le = Qt(e).then((t) => (At = t.browser_profile, t)).catch((t) => {
      throw Le = void 0, t;
    });
  }
  return Le;
}
function Lt(e, t) {
  const n = At?.(e.displayId, e.name, t, Date.now(), JSON.stringify({
    capabilities: e.capabilities ?? [],
    claimable: e.claimable ?? !1,
    owner: e.owner,
    fleet_id: e.fleetId,
    fleet_name: e.fleetName
  }));
  if (!n) throw new Error("Could not generate the browser device profile.");
  const r = JSON.parse(n);
  return r.summary.product = Kt(), r.art = Me.get(e.displayId), e.chatFleet && (r.chat_fleet = e.chatFleet), { kind: "channel", channel: Ge, payload: r };
}
const sr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AMS_PRESENCE_CHANNEL: Ge,
  browserCapabilities: Et,
  browserPresence: Lt,
  loadBrowserCore: Ne,
  setBrowserAppearance: Xt,
  watchBrowserAppearance: Ct
}, Symbol.toStringTag, { value: "Module" })), Zt = "allmystuff-browser", Je = "identity", De = "current", qe = "abcdefghijklmnopqrstuvwxyz234567";
function Se(e) {
  let t = 0, n = 0, r = "";
  for (const a of e)
    for (n = n << 8 | a, t += 8; t >= 5; )
      t -= 5, r += qe[n >>> t & 31];
  return t && (r += qe[n << 5 - t & 31]), r;
}
function en() {
  return new Promise((e, t) => {
    const n = indexedDB.open(Zt, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(Je), n.onerror = () => t(n.error), n.onsuccess = () => e(n.result);
  });
}
async function ie(e, t) {
  const n = await en();
  try {
    return await new Promise((r, a) => {
      const o = n.transaction(Je, e), s = t(o.objectStore(Je));
      o.oncomplete = () => r(s.result), o.onabort = () => a(s.error ?? o.error);
    });
  } finally {
    n.close();
  }
}
function ct() {
  return ie("readonly", (e) => e.get(De));
}
async function cr(e) {
  const t = new Uint8Array(await crypto.subtle.exportKey("raw", e.publicKey)), n = Se(t), r = await Ne();
  return { name: e.name, id: n, displayId: r.mesh_display_id(n) };
}
function lr(e, { keepSuggested: t = !1 } = {}) {
  const n = e.trim();
  if (!n || n.length > 64) throw new Error("Enter a device name of up to 64 characters.");
  return ie("readwrite", (r) => {
    const a = r.get(De);
    return a.addEventListener("success", () => {
      const o = a.result;
      !o || t && !o.suggested || r.put({ ...o, name: n, suggested: !1 }, De);
    }), a;
  }).then((r) => {
    if (!r) throw new Error("Create a browser device first.");
    return t && !r.suggested ? r : { ...r, name: n, suggested: !1 };
  });
}
async function ur(e, { suggested: t = !1 } = {}) {
  const n = await ct();
  if (n) return n;
  const { publicKey: r, privateKey: a } = await crypto.subtle.generateKey("Ed25519", !0, ["sign", "verify"]), o = { name: e, publicKey: r, privateKey: a, suggested: t };
  try {
    return await ie("readwrite", (s) => s.add(o, De)), o;
  } catch (s) {
    if (s?.name !== "ConstraintError") throw s;
    const u = await ct();
    if (!u) throw s;
    return u;
  }
}
function lt(e, t) {
  if (typeof e != "string" || e.length !== Math.ceil(t * 8 / 5))
    throw new Error("Invalid MyOwnMesh key.");
  const n = new Uint8Array(t);
  let r = 0, a = 0, o = 0;
  for (const s of e) {
    const u = qe.indexOf(s);
    if (u === -1) throw new Error("Invalid MyOwnMesh key.");
    a = a << 5 | u, r += 5, r >= 8 && (r -= 8, n[o++] = a >>> r & 255);
  }
  if (Se(n) !== e) throw new Error("Invalid MyOwnMesh key.");
  return n;
}
const Rt = ["wss://nos.lol/", "wss://relay.primal.net/", "wss://relay.snort.social/"], Mt = "ams.signal.last-good.v1", tn = 360 * 60 * 1e3;
function nn(e) {
  if (Rt.includes(e))
    try {
      localStorage.setItem(Mt, JSON.stringify({ url: e, at: Date.now() }));
    } catch {
    }
}
function ut(e, t) {
  const n = t.trim();
  try {
    return JSON.stringify([e, new URL(n).href]);
  } catch {
    return JSON.stringify([e, n]);
  }
}
function xt(e) {
  return e.length > 0 && e.every((t) => ut("nostr", t) === ut("nostr", "wss://myownmesh.com"));
}
function rn(e, t, n = [], r = !0) {
  const a = e.map((s) => new URL(s).href);
  if (!a.length || t === !1 || t !== !0 && !xt(a)) return [];
  const o = Rt.filter((s) => !a.includes(s) && !n.some((u) => {
    const p = u.toLowerCase().trim();
    return p === new URL(s).hostname || p.replace(/\/$/, "") === s.slice(0, -1);
  }));
  if (!r) return o;
  try {
    const s = JSON.parse(localStorage.getItem(Mt) ?? "null"), u = Date.now() - s?.at;
    if (u >= 0 && u < tn && o.includes(s.url))
      return [s.url, ...o.filter((p) => p !== s.url)];
  } catch {
  }
  return o;
}
function an(e, t, n, r) {
  const a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = performance.now();
  let u, p = !1;
  function d() {
    for (const m of o) m();
    o.clear();
  }
  function f() {
    if (p || !e.length) return;
    clearTimeout(u);
    const m = o.size > 0, _ = r ? r.next_ms(m, performance.now() - s, n) : a.size ? m ? 0 : void 0 : m ? void 0 : n ?? 2e4;
    _ !== void 0 && (_ > 0 ? u = setTimeout(r ? f : v, _) : m ? d() : v());
  }
  function v() {
    p || a.size || o.size || e.forEach((m, _) => {
      const T = setTimeout(() => {
        if (p || !o.size) return;
        const S = t(m);
        p || !o.size ? S() : o.add(S);
      }, _ * 350);
      o.add(() => clearTimeout(T));
    });
  }
  function k(m, _) {
    p || _ === a.has(m) || (_ ? a.add(m) : a.delete(m), r?.update(m, _, performance.now() - s), f());
  }
  return f(), {
    available(m) {
      k(m, !0);
    },
    lost(m) {
      k(m, !1);
    },
    stop() {
      p || (p = !0, clearTimeout(u), d(), r?.free());
    }
  };
}
function on(e) {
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
let xe;
function fr(e) {
  xe = e;
}
function O(e) {
  return xe && Object.hasOwn(xe, e) ? xe[e] : void 0;
}
function ee(e, t = (n) => {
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
const sn = "0.6.29";
function dr() {
  return l("sharing_connection", { payload: { action: "create_contact" } });
}
async function pr(e) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((r) => r.c), n = O("sharing_connection");
  return n ? await n({ payload: e }) : t("sharing_connection", { payload: e });
}
function mr(e) {
  return l("sharing_connection", { payload: { action: "device_style", ...e } });
}
async function wr() {
  return await b("host_wifi_scan", {}) ?? { supported: !1, current: null, networks: [], note: null };
}
async function hr(e, t, n) {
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
function cn() {
  if (typeof navigator > "u") return !1;
  const e = navigator.userAgent;
  return /Android|iPhone|iPad|iPod/i.test(e) || /Macintosh/.test(e) && navigator.maxTouchPoints > 2;
}
function yr() {
  return i() ? l("local_file_mapped_drives") : Promise.resolve([]);
}
async function l(e, t = {}) {
  const n = O(e);
  if (n) return await n(t);
  if (!i()) throw new Error("this action needs the desktop app");
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return r(e, t);
}
function _r() {
  return i() || O("local_file_locations") ? l("local_file_locations") : Promise.resolve([
    { id: "home", label: "Home", path: "/Users/you", kind: "favorite" },
    { id: "desktop", label: "Desktop", path: "/Users/you/Desktop", kind: "favorite" },
    { id: "documents", label: "Documents", path: "/Users/you/Documents", kind: "favorite" },
    { id: "downloads", label: "Downloads", path: "/Users/you/Downloads", kind: "favorite" }
  ]);
}
function vr() {
  return l("fleetfiles_local_desktop");
}
function gr(e, t) {
  if (!i() && !O("local_file_list")) {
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
  return l("local_file_list", { path: e, cursor: t });
}
async function br(e, t) {
  if (!i()) return () => {
  };
  const [{ listen: n }, { invoke: r }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./core-BGGCaPHL.js").then((_) => _.c)
  ]);
  let a = null, o = 0, s = null, u = !1;
  const p = ee(await n(
    "allmystuff://local-directory-changed",
    ({ payload: _ }) => {
      _.token === a && t(_);
    }
  )), d = () => {
    s !== null && window.clearTimeout(s), s = null;
  }, f = (_) => {
    _ !== null && r("local_directory_unwatch", { token: _ }).catch(() => {
    });
  }, v = async () => {
    const _ = a, T = await r("local_directory_watch", { path: e });
    if (u) {
      f(T.token);
      return;
    }
    a = T.token, o = Date.now() + T.leaseMs, f(_), k(T.leaseMs * 0.8);
  }, k = (_) => {
    d(), !(u || document.visibilityState !== "visible") && (s = window.setTimeout(() => {
      s = null, v().catch((T) => {
        console.info("Local directory watcher lease renewal failed:", T);
      });
    }, Math.max(1e3, _)));
  }, m = () => {
    if (document.visibilityState !== "visible") {
      d();
      return;
    }
    const _ = o - Date.now();
    _ <= 0 ? v().catch((T) => {
      console.info("Local directory watcher could not resume:", T);
    }) : k(_ * 0.8);
  };
  document.addEventListener("visibilitychange", m);
  try {
    await v();
  } catch (_) {
    throw u = !0, document.removeEventListener("visibilitychange", m), p(), _;
  }
  return () => {
    u || (u = !0, d(), document.removeEventListener("visibilitychange", m), p(), f(a), a = null);
  };
}
async function kr(e, t, n) {
  const { convertFileSrc: r } = await import("./core-BGGCaPHL.js").then((o) => o.c), a = await l("open_chat_video", { path: e, size: t, sha256: n });
  return {
    url: r(a, "ams-video"),
    read: async (o, s) => new Uint8Array(await l("read_chat_video", { id: a, start: o, end: s })),
    release: () => void l("close_chat_video", { id: a }).catch(() => {
    })
  };
}
async function Sr(e, t, n, r) {
  const a = await l("chat_image", { path: e, size: t, sha256: n, id: r });
  return new Blob([a]);
}
function Tr(e, t) {
  return l("chat_download_exists", { path: e, size: t });
}
function Er(e, t, n, r, a) {
  const { name: o, size: s, sha256: u } = t;
  return l("save_chat_image", { id: e, file: { name: o, size: s, sha256: u }, path: n, saveAs: r, folder: a });
}
function Pr(e) {
  return i() || O("local_file_preview") ? l("local_file_preview", { path: e }) : Promise.resolve(e.endsWith(".md") ? { kind: "text", text: `# Fleet storage plan

Keep file placement separate from the shared canvas metadata.` } : { kind: "unsupported" });
}
function Cr(e) {
  return i() ? l("local_file_icon", { path: e }) : Promise.resolve(null);
}
function Ar(e, t = !1, n) {
  return l("local_file_open", { path: e, reveal: t, application: n });
}
function Lr(e) {
  return l("local_file_context_menu", { path: e });
}
function Rr(e, t, n = !1) {
  return l("local_file_mkdir", { parent: e, name: t, unique: n });
}
function Mr(e, t) {
  return l("local_file_rename", { path: e, name: t });
}
function xr(e) {
  return l("local_file_trash", { paths: e });
}
function Dr(e, t, n, r = []) {
  return l("local_file_operation_apply", { paths: e, destination: t, kind: n, resolutions: r });
}
function Or() {
  return l("local_file_operation_undo");
}
function Nr() {
  return l("local_file_operation_redo");
}
function Fr() {
  return l("local_file_operation_state");
}
function Ur(e) {
  return l("local_file_clipboard_set", { paths: e });
}
function Wr() {
  return l("local_file_clipboard_get");
}
function Br(e, t) {
  return l("local_file_transfer_scan", { id: e, paths: t });
}
function zr(e, t, n, r, a, o) {
  return l("local_file_transfer_start", {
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
function Vr(e) {
  return l("local_file_transfer_cancel", { id: e });
}
function Ir(e) {
  return l("local_file_operation_dismiss", { id: e });
}
async function jr() {
  try {
    return await l("local_file_transfer_operations");
  } catch (e) {
    if (String(e).includes("unknown node command")) return { operations: [] };
    throw e;
  }
}
async function Jr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return ee(await t(
    "allmystuff://file-operations",
    (n) => e(n.payload.operations)
  ));
}
function qr() {
  return l("lan_bridge_status");
}
function Kr() {
  return i() ? l("fleet_service_profiles") : Promise.resolve({ profiles: [] });
}
function $r() {
  return i() ? l("fleet_storage_local_volumes") : Promise.resolve([]);
}
function Hr(e, t, n = 256) {
  return l("fleetfiles_logical_list", { parent: e, cursor: t, limit: n });
}
function Gr(e, t, n = 256) {
  return l("fleetfiles_logical_search", { query: e, cursor: t, limit: n });
}
async function Yr(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return ee(await t("allmystuff://fleetfiles-changed", e));
}
function Qr(e, t, n = 128) {
  return l("fleetfiles_version_history", { path: e, cursor: t, limit: n });
}
function Xr(e) {
  return l("fleetfiles_activity", { paths: e });
}
function Zr(e, t) {
  return l("fleetfiles_storage_action", { paths: e, action: t });
}
function ea(e) {
  return l("fleetfiles_materialize", { path: e });
}
function ta(e, t) {
  return l("fleetfiles_restore_version", { path: e, version: t });
}
function na() {
  return l("fleet_storage_status");
}
function ra(e) {
  return l("fleet_storage_set_policy", { policy: e });
}
function aa(e, t, n, r) {
  return l("fleet_storage_set_allocation", {
    device: e,
    volume: t,
    quotaBytes: n,
    enabled: r
  });
}
function oa(e, t) {
  return l("fleet_storage_set_device_role", { device: e, role: t });
}
async function ia(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://fleet-storage",
    (n) => e(n.payload.plan)
  );
}
function sa(e, t) {
  return i() ? l("files_namespace_adopt", {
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
function ca() {
  return i() || O("files_canvas_snapshot") ? l("files_canvas_snapshot") : Promise.resolve([]);
}
function la() {
  return i() ? l("files_canvas_status") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0 });
}
function ua() {
  return i() ? l("files_canvas_purge_tombstones") : Promise.resolve({ liveRecords: 0, tombstones: 0, epoch: 0, canPurge: !0, purged: 0 });
}
function fa(e) {
  return l("app_library_purge_tombstones", { scope: e });
}
function da() {
  return l("app_pin_status");
}
function pa(e, t, n) {
  return l("app_bundle_send", { scope: e, peer: t, packet: n });
}
async function ma(e) {
  if (!i()) {
    const n = (r) => e(r.detail);
    return window.addEventListener("ams-app-bundle", n), () => window.removeEventListener("ams-app-bundle", n);
  }
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return ee(await t("allmystuff://app-bundle", (n) => e(n.payload)));
}
function wa(e, t) {
  return l(t ? "app_library_apply" : "app_library_snapshot", { scope: e, mutations: t });
}
async function ha(e) {
  if (!i()) {
    const n = (r) => e(r.detail);
    return window.addEventListener("ams-apps-changed", n), () => window.removeEventListener("ams-apps-changed", n);
  }
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return ee(await t("allmystuff://apps", (n) => e(n.payload.scope)));
}
function ya(e) {
  return i() || O("files_canvas_apply") ? l("files_canvas_apply", { mutations: e }) : Promise.resolve(e.map((t, n) => ({
    ...t,
    stamp: { counter: Date.now() + n, actor: "web-preview" }
  })));
}
async function _a(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return ee(await t(
    "allmystuff://files-canvas",
    (n) => e(n.payload.records)
  ));
}
async function va() {
  if (!i()) return sn;
  try {
    const { getVersion: e } = await import("./app-b81A3SEq.js");
    return await e();
  } catch (e) {
    return console.warn("app version unavailable:", e), null;
  }
}
async function ga(e) {
  if (i())
    try {
      const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
      await t().setTitle(e), window.dispatchEvent(new CustomEvent("allmystuff:window-title", { detail: e }));
    } catch (t) {
      console.warn("set window title failed:", t);
    }
}
async function b(e, t) {
  const n = O(e);
  if (n) return await n(t ?? {});
  if (!i()) return null;
  try {
    const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
    return await r(e, t);
  } catch (r) {
    return console.warn(`backend command ${e} failed:`, r), null;
  }
}
function ba(e) {
  console.info(e), b("client_log", { line: e });
}
function ka() {
  return b("scan_self");
}
let C;
function Sa(e) {
  return !!C && !C.hasVideoTrack(e);
}
function Ta(e) {
  C = e;
}
function Ea(e, t, n, r, a, o) {
  return C ? Promise.resolve(C.connect(e, t, n, a ?? void 0, r, o ?? void 0)) : b("connect_route", {
    from: e,
    to: t,
    media: n,
    video: (n === "display" || n === "video") && r !== "mjpeg" ? ["h264"] : [],
    session: a ?? null,
    room: o ?? null
  });
}
function Pa(e, t) {
  return C ? (C.tune(e, t), Promise.resolve(null)) : b("tune_route", {
    routeId: e,
    maxEdge: t.maxEdge ?? null,
    bitrate: t.bitrate ?? null,
    fps: t.fps ?? null,
    game: t.game ?? null,
    mode: t.mode ?? null
  });
}
function Ca(e) {
  return b("route_dials", { routeId: e });
}
function Aa(e, t) {
  return b("labs_set", { on: e, feature: null });
}
function La(e) {
  return C ? (C.refresh(e), Promise.resolve(null)) : b("video_refresh", { routeId: e });
}
function Ra(e, t, n, r) {
  return C ? (C.feedback(e, t, n, r), Promise.resolve(null)) : b("video_feedback", {
    routeId: e,
    recvFps: t,
    decodeFails: n,
    queueDepth: r
  });
}
function Ma(e, t = !1) {
  return C ? (C.disconnect(e, t), Promise.resolve(null)) : b("disconnect_route", { routeId: e, closeApplication: t });
}
function xa(e) {
  return b("retain_route", { routeId: e });
}
async function Da(e, t, n, r) {
  if (!i()) return null;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return a("drive_map", { target: e, root: t, label: n, mount: r });
}
async function Oa(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("drive_map_from", { source: e, root: t, label: n, mount: r });
}
async function Na() {
  if (!i()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return e("native_drives");
}
async function Fa() {
  if (!i()) return [];
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return (await e("drive_mappings")).mappings ?? [];
}
async function Ua(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("drive_refresh", { mapping: e });
}
async function Wa(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("drive_unmap", { mapping: e, source: t, target: n });
}
async function Ba(e, t, n) {
  if (!i()) return null;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  return await r("folder_share_from", { source: e, path: t, label: n });
}
async function za(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("folder_open", { source: e, folder: t, mount: n });
}
async function Va(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("folder_open_on", { target: e, source: t, folder: n, mount: r });
}
async function Ia(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("kvm_media_stage", { source: e, kvm: t, path: n, label: r });
}
async function ja(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("kvm_media_unmount", { kvm: e });
}
async function Ja() {
  if (!i()) return null;
  const { open: e } = await import("./index-CkROt015.js"), t = await e({
    multiple: !1,
    directory: !1,
    filters: [{ name: "Bootable disk images", extensions: ["iso", "img"] }]
  });
  return typeof t == "string" ? t : null;
}
async function qa(e, t = !1) {
  if (O("claim_node")) return l("claim_node", { node: e, publicOnce: t });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("claim_node", { node: e, publicOnce: t });
}
async function Ka(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("share_grant", { person: e, node: t, grant: n });
}
async function $a(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("share_revoke", { person: e, grantId: t });
}
async function Ha(e) {
  if (O("share_stop")) return l("share_stop", { person: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("share_stop", { person: e });
}
async function Ga(e) {
  !i() && !O("upgrade_node") || await l("upgrade_node", { node: e });
}
async function Ya(e) {
  !i() && !O("restart_node") || await l("restart_node", { node: e });
}
async function Qa() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("restart_app");
}
async function Xa(e) {
  !i() && !O("restart_device") || await l("restart_device", { node: e });
}
async function Za(e) {
  !i() && !O("refresh_node") || await l("refresh_node", e ? { node: e } : {});
}
function eo(e, t, n = !1) {
  return i() || O("set_claimable") ? l("set_claimable", { claimable: e, publicMeshes: t, privateId: n }) : Promise.resolve(null);
}
function to(e) {
  return i() || O("set_public_claims") ? l("set_public_claims", { on: e }) : Promise.resolve(null);
}
async function no(e, t, n) {
  const r = (f, v) => l("phone_pairing", { action: f, code: e, peer: v }), { number: a } = await r("open");
  let o = !0, s, u;
  function p() {
    o && (o = !1, clearTimeout(s), r("cancel").catch(() => {
    }));
  }
  async function d() {
    try {
      const f = await r("poll");
      if (!o) return;
      if (u && f?.id !== u) throw Error("The phone changed or disconnected. Scan a new code.");
      f && !u && (u = f.id, t(f)), s = setTimeout(d, 800);
    } catch (f) {
      o && (p(), n(String(f)));
    }
  }
  return d(), { number: a, close: p, async approve(f) {
    if (!o || !u || f !== u) throw Error("Start pairing again.");
    o = !1, clearTimeout(s), await r("approve", f);
  } };
}
async function ro(e, t = !1) {
  if (O("claim_via_code")) return l("claim_via_code", { code: e, publicOnce: t });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("claim_via_code", { code: e, publicOnce: t });
}
async function ao(e, t) {
  !i() && !O("kvm_attach") || await l("kvm_attach", { node: e, target: t });
}
async function oo(e) {
  !i() && !O("kvm_detach") || await l("kvm_detach", { node: e });
}
async function io(e, t) {
  !i() && !O("kvm_mesh_add") || await l("kvm_mesh_add", { node: e, networkId: t });
}
async function so(e, t) {
  !i() && !O("kvm_mesh_remove") || await l("kvm_mesh_remove", { node: e, networkId: t });
}
async function co(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return ee(await t("allmystuff://meshes", (n) => e(n.payload)));
}
async function lo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://ownership",
    (n) => e(n.payload)
  );
}
async function uo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://share",
    (n) => e(n.payload)
  );
}
function fo() {
  return b("route_traffic");
}
function po() {
  return b("session_snapshot");
}
async function mo(e, t, n = !1) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("open_console_window", { node: e, source: t, viewOnly: n });
}
function wo() {
  return i() && !cn() ? new URLSearchParams(window.location.search).get("ams-app") : null;
}
function ho(e) {
  return l("local_client", e);
}
function yo(e, t, n, r = !1) {
  return l("launch_app_view", { page: e, filter: t, selected: n, inline: r });
}
function ln() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("console");
}
function _o(e, t) {
  return C ? (C.input(e, t), Promise.resolve(null)) : b("send_input", { routeId: e, action: t });
}
async function vo(e) {
  if (C) return l("clipboard_paste", { routeId: e });
  if (!i()) throw new Error("Clipboard passthrough needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("clipboard_paste", { routeId: e });
}
async function go(e, t) {
  if (C) return l("clipboard_drop", { routeId: e, files: t });
  if (!i()) throw new Error("File drops need the desktop app");
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("clipboard_drop", { routeId: e, paths: t });
}
async function bo(e) {
  if (!i()) return () => {
  };
  const [{ getCurrentWebview: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./webview-CTAqCo8d.js"),
    import("./window-BiBi3NFn.js")
  ]), r = await n().scaleFactor();
  return t().onDragDropEvent((a) => {
    const o = a.payload;
    if (o.type === "leave") {
      e({ type: "leave" });
      return;
    }
    const s = o.position.x / r, u = o.position.y / r;
    o.type === "over" ? e({ type: "over", x: s, y: u }) : e({ type: o.type, paths: o.paths, x: s, y: u });
  });
}
function ko(e) {
  return C ? l("clipboard_pull", { routeId: e }) : b("clipboard_pull", { routeId: e });
}
function un(e, t, n) {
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
async function So(e, t, n) {
  if (C) return C.watchVideo(e, t);
  if (!i()) return () => {
  };
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((f) => f.c), { listen: a } = await import("./event-BZd9QWXi.js"), o = await r("video_watch", {
    routeId: e,
    decode: n?.decode ?? !1,
    decoder: n?.decoder ?? "automatic"
  });
  let s = !1;
  const u = on(async () => {
    const f = await r("video_poll", { routeId: e });
    if (s || !(f instanceof ArrayBuffer)) return;
    const v = new DataView(f);
    let k = 0;
    for (; k + 4 <= f.byteLength; ) {
      const m = v.getUint32(k, !0);
      if (k += 4, m === 0 || k + m > f.byteLength) break;
      const _ = un(f, k, m);
      k += m, _ && t(_);
    }
  }), p = await a("allmystuff://video-ready", (f) => {
    f.payload === e && u.request();
  }), d = setInterval(u.request, 16);
  return () => {
    s = !0, u.stop(), clearInterval(d), p(), r("video_unwatch", { routeId: e, token: o }).catch(() => {
    });
  };
}
async function To(e, t) {
  if (C) return C.watchStatus(e, t);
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
async function Eo(e, t) {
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
async function Po(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("open_terminal_window", { node: e, attach: t ?? null });
}
function Co() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("terminal");
}
function Ao() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("attach");
}
async function Lo(e, t) {
  if (C) return C.sendTerminal(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("term_send", { routeId: e, event: t });
}
async function Ro(e, t) {
  if (C) return C.watchTerminal(e, t);
  if (!i()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((f) => f.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("term_watch", { routeId: e });
  let o = !1, s = !1;
  const u = async () => {
    if (!(o || s)) {
      s = !0;
      try {
        const f = await n("term_poll", { routeId: e });
        if (o || !(f instanceof ArrayBuffer)) return;
        const v = new DataView(f);
        let k = 0;
        for (; k + 4 <= f.byteLength; ) {
          const m = v.getUint32(k, !0);
          if (k += 4, k + m > f.byteLength) break;
          m > 0 && t(new Uint8Array(f.slice(k, k + m))), k += m;
        }
      } catch {
      } finally {
        s = !1;
      }
    }
  }, p = await r("allmystuff://term-ready", (f) => {
    f.payload === e && u();
  }), d = setInterval(() => void u(), 50);
  return u(), () => {
    o = !0, clearInterval(d), p(), n("term_unwatch", { routeId: e, token: a }).catch(() => {
    });
  };
}
async function Mo(e) {
  if (C) return C.onTermExit(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-exit",
    (n) => e(n.payload)
  );
}
async function xo(e) {
  if (C) return C.onTermResize(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://term-resize",
    (n) => e(n.payload)
  );
}
async function Do(e) {
  return C ? (C.requestTerminalSessions(e), null) : b("terminal_sessions", { node: e });
}
async function Oo(e) {
  if (C) return C.onTerminalSessions(e);
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://terminal-sessions",
    (n) => e(n.payload)
  );
}
async function No(e) {
  i() && await b("open_files_window", { node: e });
}
function Fo() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("files");
}
function Uo() {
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
function Wo(e, t) {
  if (C) {
    const n = C.connect(e, t, "generic");
    return n ? Promise.resolve(n) : Promise.reject(new Error("File access requires an authorized fleet device."));
  }
  return l("connect_route", { from: e, to: t, media: "generic" });
}
let Te;
function Bo(e) {
  Te = e;
}
async function zo(e, t) {
  if (Te) return Te.sendEvent(e, t);
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("file_send", { routeId: e, event: t });
}
async function Vo(e, t) {
  if (Te) return Te.watch(e, t);
  if (!i()) return () => {
  };
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((v) => v.c), { listen: r } = await import("./event-BZd9QWXi.js"), a = await n("file_watch", { routeId: e }), o = new TextDecoder();
  let s = !1, u = !1;
  const p = async () => {
    if (!(s || u)) {
      u = !0;
      try {
        const v = await n("file_poll", { routeId: e });
        if (s || !(v instanceof ArrayBuffer)) return;
        const k = new DataView(v);
        let m = 0;
        for (; m + 4 <= v.byteLength; ) {
          const _ = k.getUint32(m, !0);
          if (m += 4, _ === 0 || m + _ > v.byteLength) break;
          try {
            t(
              JSON.parse(
                o.decode(new Uint8Array(v, m, _))
              )
            );
          } catch {
          }
          m += _;
        }
      } catch {
      } finally {
        u = !1;
      }
    }
  }, d = await r("allmystuff://file-ready", (v) => {
    v.payload === e && p();
  }), f = setInterval(() => void p(), 100);
  return p(), ee(() => {
    s = !0, clearInterval(f);
    const v = d();
    return n("file_unwatch", { routeId: e, token: a }).catch(() => {
    }), v;
  });
}
function Io(e) {
  return l("chat_action", { payload: { action: "attachment_sources", id: e } });
}
function jo(e, t, n) {
  return l("chat_action", { payload: { action: "photo_cache", id: e, save: t, folder: n } });
}
async function Jo(e, t, n, r) {
  if (!i()) throw new Error("Downloads need the desktop app");
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  return await a("file_download", { routeId: e, req: t, name: n, folder: r });
}
async function qo(e, t, n, r, a) {
  if (!i()) throw new Error("Opening a fleet file needs the desktop app");
  return l("file_open_cache", {
    routeId: e,
    req: t,
    name: n,
    cacheKey: r,
    expectedSize: a
  });
}
async function Ko(e, t) {
  return i() ? l("file_download_cancel", { routeId: e, req: t }) : !1;
}
async function $o(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return ee(await t("allmystuff://file-saved", (n) => e(n.payload)));
}
async function Ho(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://control-refused",
    (n) => e(n.payload)
  );
}
async function Go(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://clock-skew",
    (n) => e(n.payload)
  );
}
async function Yo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://device-restart",
    (n) => e(n.payload)
  );
}
async function Qo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://upgrade-status", (n) => e(n.payload));
}
async function Xo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-state",
    (n) => e(n.payload.mappings ?? [])
  );
}
async function Zo(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://drive-mount",
    (n) => e(n.payload)
  );
}
async function ei(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://kvm-media",
    (n) => e(n.payload)
  );
}
async function ti(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://file-progress",
    (n) => e(n.payload)
  );
}
async function ni(e, t) {
  return await b("room_share_files", {
    members: e,
    paths: t
  }) ?? [];
}
function ri(e, t) {
  return b("room_set_share_peers", { tokens: e, members: t });
}
function ai(e) {
  return b("room_unshare", { tokens: e });
}
function oi(e, t) {
  return b("room_scope_set", { room: e, members: t });
}
function ii(e) {
  return b("room_scope_leave", { room: e });
}
async function si(e = "Share files with the call") {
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
async function ci(e = "Choose a drive or folder to map") {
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
async function li(e) {
  if (i()) {
    const { writeText: t } = await import("./index-DGaht1uw.js");
    await t(e);
    return;
  }
  await navigator.clipboard.writeText(e);
}
async function ui() {
  if (i()) {
    const { readText: e } = await import("./index-DGaht1uw.js");
    return await e() ?? "";
  }
  return navigator.clipboard.readText();
}
async function fi(e) {
  if (i()) {
    const { open: t } = await import("./index-D2kVRHeY.js");
    await t(e);
    return;
  }
  window.open(e, "_blank", "noopener");
}
async function di() {
  if (!i()) return;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  await e().destroy();
}
async function pi(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onCloseRequested((n) => {
    n.preventDefault(), e();
  });
}
function mi() {
  return b("owned_roster");
}
async function wi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://owned", (n) => e(n.payload));
}
async function hi() {
  if (O("fleet_leave")) return l("fleet_leave");
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("fleet_leave");
}
async function yi() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("reset_networking");
}
async function _i() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("factory_reset");
}
async function vi(e, t) {
  if (O("fleet_kick")) return l("fleet_kick", { device: e });
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_kick", { device: e, code: t ?? null });
}
function gi(e) {
  return l("fleet_start", { name: e });
}
async function bi(e) {
  if (O("fleet_set_name")) return l("fleet_set_name", { name: e });
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_set_name", { name: e });
}
function ki(e) {
  return l("fleet_management", { input: e });
}
async function Si(e, t, n) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("fleet_grant_role", { device: e, role: t, code: n ?? null });
}
async function Ti(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("fleet_revoke_role", { device: e, code: t ?? null });
}
async function Ei(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("fleet_set_hubs", {
    ring: e,
    hubs: t,
    redundancy: n ?? null,
    code: r ?? null
  });
}
async function Pi() {
  if (!i()) return { enrolled: !1, no_fleet: !0 };
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  return await e("fleet_mfa_status");
}
function Ci(e) {
  return l("owner_policy", { input: e });
}
function Ai(e) {
  return l("owner_answer", { answer: e });
}
async function Li(e) {
  if (!i()) {
    const n = (r) => e(r.detail.body);
    return window.addEventListener("ams-owner-request", n), () => window.removeEventListener("ams-owner-request", n);
  }
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return ee(await t("allmystuff://owner-request", (n) => e(n.payload.body)));
}
async function Ri(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("fleet_mfa_disable", { code: e });
}
function Mi() {
  return b("cec_status");
}
function xi() {
  return l("agent_skill_integrations");
}
function Di(e) {
  return l("agent_skill_install", { harness: e });
}
function Oi() {
  return b("machine_specs");
}
function Ni(e, t = "status", n, r) {
  return l("device_support", { node: e, action: t, technician: n, sessionId: r });
}
async function Fi(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial", { number: e, agentName: t });
}
async function Ui(e, t) {
  if (!i()) return null;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  return n("cec_dial_node", { node: e, agentName: t });
}
async function Wi() {
  const e = await b("cec_pending");
  return Array.isArray(e) ? e : null;
}
async function Bi(e, t, n, r) {
  if (!i()) return;
  const { invoke: a } = await import("./core-BGGCaPHL.js").then((o) => o.c);
  await a("cec_approve", { tech: e, scope: t, sessionId: n, wantControl: r });
}
async function zi(e, t) {
  if (!i()) return;
  const { invoke: n } = await import("./core-BGGCaPHL.js").then((r) => r.c);
  await n("cec_deny", { tech: e, sessionId: t });
}
async function Vi(e) {
  if (!i()) return;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  await t("cec_revoke", { tech: e });
}
async function Ii() {
  const e = await b("cec_grants");
  return Array.isArray(e) ? e : null;
}
async function ji() {
  const e = await b("cec_dialed");
  return Array.isArray(e) ? e : null;
}
async function Ji() {
  await b("cec_cancel_dial");
}
async function qi(e) {
  !i() && !O("forget_node") || await l("forget_node", { node: e });
}
async function Ki(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://request", (n) => e(n.payload));
}
async function $i(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://peer", (n) => e(n.payload));
}
async function Hi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("cec://session", (n) => e(n.payload));
}
async function Gi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://grants",
    (n) => e(n.payload.grants)
  );
}
async function Yi(e, t) {
  return b("cec_chat_send", { peer: e, text: t });
}
async function Qi(e) {
  const t = await b("cec_chat_history", {
    peer: e
  });
  return t && Array.isArray(t.messages) ? t.messages : null;
}
async function Xi(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "cec://chat",
    (n) => e(n.payload)
  );
}
async function Zi(e, t) {
  return await b("room_send", { members: e, message: t }) ?? 0;
}
async function es(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room",
    (n) => e(n.payload)
  );
}
async function ts(e) {
  i() && await l("open_room_window", { room: e });
}
function ns() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("room");
}
async function rs(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://room-local", e);
}
async function as(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://room-local",
    (n) => e(n.payload)
  );
}
async function os() {
  if (i())
    try {
      const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
      await e().setFocus();
    } catch (e) {
      console.warn("window focus failed:", e);
    }
}
async function is(e, t) {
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
async function ss() {
  if (!i()) return !1;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js"), t = e(), n = !await t.isFullscreen();
  return await t.setFullscreen(n), (ln() || dn()?.startsWith("cap:")) && b("record_console_window"), window.dispatchEvent(new Event("allmystuff:window-fullscreen")), n;
}
async function fn() {
  if (!i()) return document.fullscreenElement != null;
  const { getCurrentWindow: e } = await import("./window-BiBi3NFn.js");
  return e().isFullscreen();
}
function cs(e) {
  let t = !1, n = 0;
  const r = () => {
    const a = ++n;
    fn().then(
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
async function ls(e, t, n = "automatic", r) {
  return await b("open_video_window", { key: e, title: t, decoder: n, console: r }) === !0;
}
async function us(e) {
  return await b("saved_console_popouts", { node: e }) ?? [];
}
function dn() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("video");
}
function fs() {
  return typeof window > "u" ? "automatic" : new URLSearchParams(window.location.search).get("decoder") === "software" ? "software" : "automatic";
}
function ds(e, t = !1) {
  return l("open_toolbox_window", { peer: e, support: t });
}
async function ps(e) {
  const [{ listen: t }, { getCurrentWindow: n }] = await Promise.all([
    import("./event-BZd9QWXi.js"),
    import("./window-BiBi3NFn.js")
  ]);
  return ee(await t("allmystuff://toolbox-opened", () => e(), {
    target: n().label
  }));
}
const ms = (e) => l("toolbox", { node: e, operation: { kind: "catalog" } }), ws = (e) => l("toolbox", { node: e, operation: { kind: "health" } }), hs = () => l("toolbox", { node: "local", operation: { kind: "cached_health" } }), ys = (e) => l("toolbox", { node: e, operation: { kind: "fix_all" } }), _s = (e) => l("toolbox", { node: e, operation: { kind: "fix_all_status" } }), vs = (e) => l("toolbox", { node: e, operation: { kind: "recent_events" } });
async function gs(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://toolbox-health", () => e());
}
const bs = (e, t) => l("toolbox", { node: e, operation: { kind: "start", tool: t } }), ks = (e, t) => l("toolbox", { node: e, operation: { kind: "status", run: t } });
async function Ss(e) {
  await l("set_application_window_size", { fixed: e }), window.dispatchEvent(new Event("allmystuff:window-resizable"));
}
const Ts = (e, t, n, r, a) => l("toolbox", {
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
async function Es(e) {
  if (!i()) return () => {
  };
  const { getCurrentWindow: t } = await import("./window-BiBi3NFn.js");
  return t().onResized(e);
}
function Ps() {
  return typeof window > "u" ? !1 : new URLSearchParams(window.location.search).get("cec") === "1";
}
async function Cs(e) {
  i() && await b("open_chat_window", { peer: e });
}
function As() {
  return typeof window > "u" ? null : new URLSearchParams(window.location.search).get("chat");
}
async function Ls(e) {
  if (!i()) return;
  const { emit: t } = await import("./event-BZd9QWXi.js");
  await t("allmystuff://video-local", e);
}
async function Rs(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://video-local",
    (n) => e(n.payload)
  );
}
async function Ms() {
  const e = await b("site_scan");
  return Array.isArray(e) ? e : null;
}
async function xs() {
  const e = await b("site_exposed");
  return e && typeof e == "object" ? e : {};
}
async function Ds(e) {
  if (!i()) return e;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("site_set_exposed", { exposed: e });
}
function Os(e, t, n = !0, r = n) {
  return b("site_map", { node: e, port: t, userInitiated: n, remember: r });
}
async function Ns(e, t, n = !0) {
  if (!i()) return;
  const { invoke: r } = await import("./core-BGGCaPHL.js").then((a) => a.c);
  await r("site_unmap", { node: e, port: t, forget: n });
}
async function Fs() {
  const e = await b("site_mappings");
  return Array.isArray(e) ? e : [];
}
function Us(e) {
  return b("site_remote_list", { node: e });
}
function Ws(e, t) {
  return b("site_remote_set_exposed", { node: e, exposed: t });
}
async function Bs(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://node-sites",
    (n) => e(n.payload)
  );
}
function zs() {
  return b("update_status");
}
function Vs() {
  return b("component_status");
}
async function Is(e) {
  if (!i()) throw new Error("component repair needs the desktop app");
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return t("component_repair", { component: e });
}
async function js(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("update://checked", (n) => e(n.payload));
}
function Js() {
  return b("update_check");
}
function qs() {
  return b("update_apply");
}
async function Ks() {
  if (!i()) return;
  const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
  await e("update_relaunch");
}
function $s(e) {
  return b("update_set_prefs", { prefs: e });
}
function Hs() {
  return b("update_latest_version");
}
function Gs() {
  return b("service_status");
}
async function Pe(e) {
  if (!i())
    return {
      ok: !1,
      output: "The background service needs the desktop app"
    };
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t(e);
}
function Ys() {
  return Pe("service_install");
}
function Qs() {
  return Pe("service_start");
}
function Xs() {
  return Pe("service_stop");
}
function Zs() {
  return Pe("service_restart");
}
function ec() {
  return Pe("service_uninstall");
}
function tc() {
  return b("debug_logging_get");
}
async function nc(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("debug_logging_set", { enabled: e });
}
function rc() {
  return b("window_behavior_get");
}
function ac(e) {
  return b("window_behavior_set", {
    closeToTray: e.close_to_tray,
    minimizeToTray: e.minimize_to_tray,
    startMinimized: e.start_minimized,
    systemTitleBars: e.system_title_bars
  });
}
function oc(e, t) {
  return l("auto_hide_mouse_preference", { enabled: e, previousBrowserChoice: t });
}
async function ic(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return ee(await t("allmystuff://auto-hide-mouse-changed", e));
}
function sc() {
  return b("autostart_get");
}
async function cc(e) {
  if (!i()) return !1;
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c);
  return await t("autostart_set", { enabled: e });
}
async function lc(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://session", (n) => e(n.payload));
}
async function uc(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://subscription",
    (n) => e(n.payload)
  );
}
async function fc(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return ee(await t("allmystuff://backend-ready", () => e()));
}
async function K(e, t) {
  return l(e, t);
}
const dc = () => K("mesh_identity"), pc = (e) => K("mesh_identity_set_label", { label: e });
async function mc() {
  const e = await K("mesh_networks");
  return Array.isArray(e?.networks) ? e.networks : [];
}
const wc = (e, t) => l("set_performance_foreground", { foreground: e, observedAt: t }), hc = () => l("performance_history"), yc = (e = !1) => l("performance_temperatures", { refreshCpu: e }), _c = () => l("performance_settings"), vc = (e) => l("set_performance_settings", { settings: e }), gc = (e) => l("performance_sampling", { patch: e });
async function bc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-sampling",
    ({ payload: n }) => e(n)
  );
}
async function kc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings",
    ({ payload: n }) => e(n)
  );
}
async function Sc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-settings-saved",
    ({ payload: n }) => e(n)
  );
}
const Tc = (e = !1) => l("performance_pawnio", { install: e }), Ec = (e) => l("traffic_capture", { action: e });
async function Pc(e) {
  if (O("on_traffic_capture")) return l("on_traffic_capture", { callback: e });
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t("allmystuff://traffic-capture", ({ payload: n }) => e(n));
}
const Cc = () => l("open_performance_window"), Ac = (e) => l("resize_performance_window", { compact: e }), Lc = (e) => l("open_performance_destination", { destination: e });
async function Rc(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-observation",
    ({ payload: r }) => t(r)
  );
}
async function Mc(e, t) {
  const { listen: n } = await import("./event-BZd9QWXi.js");
  return n(
    "allmystuff://performance-thermal",
    ({ payload: r }) => t(r)
  );
}
async function xc(e) {
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://performance-destination",
    ({ payload: n }) => e(n),
    { target: "main" }
  );
}
const Dc = (e) => K("mesh_network_add", { config: e }), Oc = (e) => K("mesh_network_update", { config: e }), Nc = (e, t, n, r) => K("device_meshes", { node: e, key: t, enabled: n, edit: r }), Fc = (e) => K("mesh_network_remove", { network: e });
async function Uc() {
  const e = await K("disabled_networks");
  return Array.isArray(e) ? e : [];
}
const Wc = (e, t) => K("network_set_enabled", { network: e, enabled: t }), Bc = (e = {}) => K("network_reconnect", {
  network: e.network ?? null,
  peer: e.peer ?? null
});
async function zc() {
  const e = await K(
    "mesh_config_show"
  );
  return Array.isArray(e?.config?.networks) ? e.config.networks : [];
}
async function Vc(e) {
  const t = await K("mesh_roster_list", {
    network: e
  });
  return Array.isArray(t?.roster) ? t.roster : [];
}
const Ic = (e, t, n) => K("mesh_roster_approve", { network: e, deviceId: t, label: n }), jc = (e, t) => K("mesh_roster_remove", { network: e, deviceId: t });
async function Jc(e) {
  const t = await K("mesh_peers", { network: e });
  return Array.isArray(t?.peers) ? t.peers : [];
}
async function qc() {
  if (!i()) return null;
  try {
    const { invoke: e } = await import("./core-BGGCaPHL.js").then((t) => t.c);
    return await e("link_status");
  } catch {
    return null;
  }
}
async function Kc(e) {
  if (!i()) return () => {
  };
  const { listen: t } = await import("./event-BZd9QWXi.js");
  return t(
    "allmystuff://event",
    (n) => e(n.payload)
  );
}
const Dt = "wss://myownmesh.com", Ot = "stun:stun.myownmesh.com:3478", Nt = "turn:turn.myownmesh.com:3478", Ft = "guest", Ut = "theguestpassword";
function pn() {
  return `net_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}
function $c(e) {
  const t = e.signaling ?? [Dt], n = e.stun ?? [Ot], r = e.turn ?? [
    {
      url: Nt,
      username: Ft,
      credential: Ut
    }
  ];
  return {
    id: pn(),
    network_id: e.networkId,
    label: e.label?.trim() || void 0,
    signaling: t.length > 0 ? { servers: t, public_fallback: xt(t) } : void 0,
    stun_servers: n.length > 0 ? n.map((a) => ({ urls: [a] })) : void 0,
    turn_servers: r.length > 0 ? r.map((a) => ({
      urls: [a.url],
      username: a.username || void 0,
      credential: a.credential || void 0
    })) : void 0,
    auto_approve: e.autoApprove ?? !0
  };
}
async function Hc(e, t) {
  if (O("mesh_network_export_file"))
    return K("mesh_network_export_file", { path: e, config: t });
  if (!i()) return null;
  const { save: n } = await import("./index-CkROt015.js"), r = await n({
    defaultPath: e,
    filters: [{ name: "AllMyStuff network settings", extensions: ["json"] }]
  });
  return r ? (await K("mesh_network_export_file", {
    path: r,
    config: t
  }), r) : null;
}
function mn(e) {
  const { type: t, sdp: n } = e;
  if (!n?.includes("msid:myownmesh video-0")) return e;
  const r = n.split(/(?=^m=)/m).map((a) => {
    if (!a.startsWith("m=video ") || !/^a=msid:myownmesh video-0\s*$/m.test(a)) return a;
    const o = Wt(a);
    if (!o.size) return a;
    const s = a.replace(/^a=extmap:\d+(?:\/\w+)? http:\/\/www\.ietf\.org\/id\/draft-holmer-rmcat-transport-wide-cc-extensions-01[ \t]*\r?\n/gm, "");
    return t !== "offer" ? s : s.replace(/^(m=video \S+ \S+ )(.+)/, (u, p, d) => {
      const f = d.trim().split(/\s+/);
      return p + [...f.filter((v) => o.has(v)), ...f.filter((v) => !o.has(v))].join(" ");
    });
  }).join("");
  return { ...e, sdp: r };
}
function Wt(e) {
  const t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
  for (const r of e.split(/\r?\n/)) {
    const a = /^a=rtpmap:(\d+) H264\/90000\s*$/i.exec(r);
    a && t.add(a[1]);
    const o = /^a=fmtp:(\d+) (.+)/.exec(r);
    o && /(?:^|;)\s*packetization-mode=1\s*(?:;|$)/.test(o[2]) && n.add(o[1]);
  }
  return new Set([...t].filter((r) => n.has(r)));
}
function ft(e) {
  const t = e.sdp?.split(/(?=^m=)/m).find((r) => r.startsWith("m=video "));
  if (!t || t.startsWith("m=video 0 ") || /^a=(inactive|sendonly)\s*$/m.test(t)) return !1;
  const n = Wt(t);
  return t.split(/\r?\n/, 1)[0].split(/\s+/).slice(3).some((r) => n.has(r));
}
async function dt(e, t, n) {
  const r = () => t === "offer" ? e.createOffer() : e.createAnswer(), a = await r();
  if (n?.direction !== "sendrecv" || ft(a) || t === "answer" && !e.remoteDescription?.sdp?.includes("msid:myownmesh video-0")) return a;
  try {
    n.direction = "recvonly";
    const o = await r();
    if (ft(o)) return o;
  } catch {
  }
  return n.direction !== "sendrecv" && (n.direction = "sendrecv"), a;
}
const we = () => ({ received: 0, sent: 0 }), _e = /* @__PURE__ */ new Map(), Ke = /* @__PURE__ */ new Set(), pt = 12e4;
let re = { status: "idle" }, Ie = 0, mt;
function $e(e) {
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
function ye(e, t, n, r) {
  const a = /^cec-/.test(e) ? "Support" : e.startsWith("amsclaim-") ? "Claiming" : e;
  let o = _e.get(a);
  if (o || (_e.size >= 128 && _e.delete(_e.keys().next().value), o = $e(a), _e.set(a, o)), o.totals[t][n] += r, re.status === "running" && Date.now() < re.endsAt) {
    let s = re.meshes.find((u) => u.config_id === a);
    s || (s = $e(a), re.meshes.push(s)), s.totals[t][n] += r;
  }
}
function Oe(e, t, n) {
  ye(e, t ? "presence" : "negotiation", n, 1);
}
function wt(e, t, n, r) {
  switch (t.kind) {
    case "channel":
    case "rpc":
    case "rpc_response":
    case "ack":
      ye(e, "app", n, r), ye(e, "app_frames", n, 1);
      break;
    case "ping":
    case "pong":
      ye(e, "keepalive", n, r);
      break;
    case "roster_entries":
    case "roster_summary":
    case "roster_request":
    case "network_state":
      ye(e, "gossip", n, r);
      break;
    case "hello":
    case "approve":
    case "auth_response":
    case "capabilities_update":
      ye(e, "control", n, r);
      break;
    default:
      ye(e, "other", n, r);
  }
}
function wn() {
  const e = structuredClone(re);
  for (const t of Ke) t(e);
  return e;
}
function hn(e) {
  return e === "start" && re.status !== "running" && (Ie = Date.now(), re = { status: "running", partial: !1, endsAt: Ie + pt, meshes: [] }, mt = setInterval(() => hn(), 3e3)), re.status === "running" && (e === "stop" || Date.now() >= re.endsAt) && (clearInterval(mt), re = { status: "complete", partial: !1, elapsedMs: Math.min(pt, Date.now() - Ie), meshes: re.meshes }), wn();
}
function Gc(e) {
  return Ke.add(e), () => {
    Ke.delete(e);
  };
}
function Yc(e, t) {
  const n = new Map(e.map((s) => [s.network_id, s])), r = /* @__PURE__ */ new Set([...n.keys(), ..._e.keys()]), a = Array.from(r, (s) => {
    const u = _e.get(s) ?? $e(s), p = {};
    for (const f of ["app", "control", "keepalive", "gossip", "other"])
      p[`${f}_rx`] = { bytes: u.totals[f].received }, p[`${f}_tx`] = { bytes: u.totals[f].sent };
    const d = n.get(s);
    return { config_id: s, network_id: s, label: d?.label ?? u.label, traffic: p };
  }), o = Date.now();
  return { time: o, sampledAt: o, intervalMs: t, networks: a, sample: null };
}
const ht = new TextEncoder(), yn = new TextDecoder("utf-8", { fatal: !0 }), yt = "myownmesh";
function _t(e) {
  const t = e?.sdp?.match(/^a=fingerprint:(.+)$/m)?.[1].trim().toLowerCase();
  if (!t) throw new Error("The peer channel has no DTLS fingerprint.");
  return t;
}
function Z(e) {
  return typeof e == "string" ? e.trim().slice(0, 96) : "";
}
function vt(e) {
  if (!(typeof e?.os != "string" || typeof e.cpu != "string" || !Number.isSafeInteger(e.ram_bytes) || e.ram_bytes < 0 || !Number.isSafeInteger(e.device_count) || e.device_count < 0))
    return {
      os: Z(e.os),
      cpu: Z(e.cpu),
      ram_bytes: e.ram_bytes,
      device_count: e.device_count,
      product: Z(e.product)
    };
}
function _n({ core: e, mesh: t, identity: n, boot: r, peerId: a, iceServers: o, direct: s, onDevice: u, onLatency: p, onChannel: d, onMeshFrame: f, onClose: v, initiate: k = !1, governance: m = !1, denial: _ }) {
  const T = Se(crypto.getRandomValues(new Uint8Array(32)));
  let S = new e.BrowserHandshake(n.id, a, T), g;
  try {
    g = new RTCPeerConnection({ iceServers: o });
  } catch (c) {
    throw S.free(), c;
  }
  const P = /* @__PURE__ */ new Map();
  function I(c, y) {
    const E = c === "video" ? "video/h264" : "audio/opus", A = globalThis.RTCRtpReceiver?.getCapabilities?.(c)?.codecs?.filter((Q) => Q.mimeType.toLowerCase() === E && (c !== "video" || /packetization-mode=1/.test(Q.sdpFmtpLine ?? "")));
    if (!(!A?.length || !g.addTransceiver))
      try {
        const Q = y ?? g.addTransceiver(c, { direction: "sendrecv" });
        y && (Q.direction = "sendrecv"), P.set(c, Q), Q.setCodecPreferences?.(A);
      } catch {
      }
  }
  function W(c, y) {
    const E = y === void 0 || y === 0 ? P.get(c) : g.getTransceivers().filter((me) => me.receiver.track.kind === c)[y];
    if (!L || R || V === "browser" && y === void 0 || !E?.currentDirection?.includes("recv")) return;
    const A = E.receiver, Q = c === "video" ? "video/h264" : "audio/opus";
    if (A.track.readyState === "live" && A.getParameters?.()?.codecs?.some((me) => me.mimeType.toLowerCase() === Q)) return A;
  }
  const j = Se(crypto.getRandomValues(new Uint8Array(4))).slice(0, 6), M = [];
  let N, B, J;
  const z = /* @__PURE__ */ new Set(), ae = e.mesh_candidate_limit();
  let D, R = !1, w = !1, h, U = !1, L = !1, $ = "", F = "", H = "", te = "", x = !1, V, X, se, ue, fe, ge = [], ve = [], oe, be, de = 0, G = Promise.resolve(), Y = Promise.resolve();
  const ce = performance.now() + e.mesh_open_timeout_ms();
  let ne;
  function le() {
    if (clearTimeout(ne), R || D?.readyState === "open") return;
    const c = performance.now(), y = J !== void 0 && !g.remoteDescription ? J + e.mesh_replay_ms() : ce;
    ne = setTimeout(() => {
      if (!(R || D?.readyState === "open")) {
        if (performance.now() >= ce) return q();
        Y = Y.then(Qe).catch(() => q());
      }
    }, Math.max(1, Math.ceil(Math.min(ce, y) - c)));
  }
  async function Qe() {
    if (R || performance.now() >= ce) return q();
    J !== void 0 && g.signalingState === "have-local-offer" && e.mesh_replay_due(performance.now() - J, !!g.remoteDescription, D?.readyState === "open") && (J = performance.now(), await s("offer", { offer_id: N, sdp: g.localDescription.sdp })), le();
  }
  le();
  function q(c = !1) {
    if (!R) {
      if (R = !0, S?.free(), S = void 0, h?.free(), h = void 0, clearTimeout(ne), clearInterval(be), Ce(new Error("The device disconnected.")), c === !0 && D?.readyState === "open") {
        const y = setTimeout(() => g.close(), 1e3);
        D.addEventListener("close", () => {
          clearTimeout(y), g.close();
        }, { once: !0 }), D.close();
      } else g.close();
      v({ unanswered: !c && J !== void 0 && !g.remoteDescription });
    }
  }
  function pe(c) {
    if (D?.readyState !== "open") throw new Error("The peer channel is closed.");
    const y = ht.encode(JSON.stringify(c));
    h ? Ue(h.seal(y)) : D.send(y), t && wt(t, c, "sent", y.byteLength);
  }
  function Ue(c) {
    for (; c && (D.send(c), !(c.byteLength < 65535)); )
      c = h.flight();
  }
  function Xe() {
    w = !0;
    const c = _?.(a);
    if (c) {
      pe(c), q(!0);
      return;
    }
    pe({ kind: "approve" }), tt();
  }
  let Ze;
  function We() {
    u({ id: a, dataProtection: h ? "hybrid_tls" : "classical", name: $, hostname: F, appVersion: H, os: te, app: x, runtime: V, presence: Ze, summary: X, owner: se, fleetName: ue, fleetOwner: fe, capabilities: ge, features: ve });
  }
  function Ce(c) {
    if (!oe) return;
    const { start: y, timer: E, resolve: A, reject: Q } = oe;
    if (clearTimeout(E), oe = void 0, c) {
      Q(c);
      return;
    }
    const me = Math.max(1, Math.round(performance.now() - y));
    p?.(a, me), A(me);
  }
  function Ae() {
    if (!L || R) return Promise.reject(new Error("The device is offline."));
    if (oe) return oe.result;
    const c = Date.now(), y = {
      t: c,
      start: performance.now(),
      timer: setTimeout(() => Ce(new Error("No reply from the device.")), 5e3)
    };
    y.result = new Promise((E, A) => Object.assign(y, { resolve: E, reject: A })), oe = y;
    try {
      pe({ kind: "ping", t: c });
    } catch {
      q();
    }
    return y.result;
  }
  let et = n.capabilities;
  function Be(c = et) {
    if (et = c, !L || R) return;
    const y = n.screenFor?.(a), E = y ? [...c ?? [], y] : c;
    try {
      const A = Lt({ ...n, capabilities: E }, r);
      W("audio", 0) && A.payload.features.push("room-opus-v1"), pe(A);
    } catch {
      q();
    }
  }
  function tt() {
    if (L || !w || !U) return;
    L = !0, clearTimeout(ne), de = performance.now();
    let c = de;
    be = setInterval(() => {
      const y = performance.now(), E = e.mesh_wake_gap(y - c);
      if (c = y, !R)
        if (E) {
          Ce(new Error("The browser resumed during the probe."));
          const A = de;
          Ae().catch(() => {
            !R && de === A && e.mesh_peer_timed_out(performance.now() - A) && q();
          });
        } else e.mesh_peer_timed_out(y - de) ? q() : Ae().catch(() => {
        });
    }, e.mesh_heartbeat_ms()), We(), Be(), Ae().catch(() => {
    });
  }
  function nt(c) {
    Array.isArray(c?.tags) && c.tags.includes(kt) && (x = !0, V = c.extra?.runtime === "browser" ? "browser" : void 0, H = Z(c.app_version), X = vt(c.extra?.summary) ?? X, te = Z(c.extra?.summary?.os) || te);
  }
  async function Bt(c) {
    if (R || typeof c != "string" && !(c instanceof ArrayBuffer)) return;
    if ((c.byteLength ?? c.length) > 65535) throw new Error("Oversize mesh packet.");
    if (h) {
      if (typeof c == "string") throw new Error("Unprotected mesh frame.");
      if (c = h.open(new Uint8Array(c)), Ue(h.flight()), !w && h.ready() && Xe(), !c || R) return;
    }
    const y = JSON.parse(typeof c == "string" ? c : yn.decode(c));
    switch (t && y && wt(t, y, "received", typeof c == "string" ? ht.encode(c).byteLength : c.byteLength), L && (de = performance.now()), y.kind) {
      case "hello": {
        if (!S) throw new Error("Unexpected hello.");
        const E = new Uint8Array(await crypto.subtle.exportKey("pkcs8", n.privateKey));
        try {
          if (R) return;
          const A = S.answer(JSON.stringify(y), _t(g.localDescription), E);
          $ = Z(y.label), nt(y.capabilities), pe(JSON.parse(A));
        } finally {
          E.fill(0);
        }
        break;
      }
      case "auth_response": {
        if (!S) throw new Error("Unexpected authentication response.");
        if (h = S.verify(
          JSON.stringify(y),
          _t(g.remoteDescription),
          g.localDescription.type === "offer"
        ), S.free(), S = void 0, !h) {
          Xe();
          break;
        }
        U = !1, Ue(h.flight());
        break;
      }
      case "approve":
        U = !0, tt();
        break;
      case "deny":
        w && f?.(a, y), q();
        break;
      case "ping":
        L && Number.isSafeInteger(y.t) && pe({ kind: "pong", t: y.t });
        break;
      case "pong":
        L && oe?.t === y.t && Ce();
        break;
      case "capabilities_update":
        L && (nt(y.capabilities), We());
        break;
      case "channel": {
        const E = y.payload;
        L && y.channel === Ge && typeof E?.node == "string" && E.node.split("-")[0] === a ? (Ze = E, $ = Z(E.label) || $, F = Z(E.hostname), te = Z(E.summary?.os) || te, x = !0, H = Z(E.version) || H, X = vt(E.summary) ?? X, se = Z(E.owner) || void 0, ue = Z(E.fleet_name) || void 0, fe = Z(E.fleet_owner) || void 0, ge = (Array.isArray(E.capabilities) ? E.capabilities : []).filter((A) => typeof A?.id == "string" && typeof A.node == "string" && typeof A.label == "string" && typeof A.origin == "string" && A.node.split("-")[0] === a && A.id.split(":")[0].split("-")[0] === a && ["display", "input", "video", "audio"].includes(A.media) && ["source", "sink", "duplex"].includes(A.flow)), ve = (Array.isArray(E.features) ? E.features : []).filter((A) => typeof A == "string"), We()) : L && y.channel === "allmystuff/control/v1" && E?.t === "profile_request" ? Be() : L && typeof y.channel == "string" && d?.(a, y.channel, y.payload);
        break;
      }
      default:
        L && f?.(a, y);
    }
  }
  function rt(c) {
    if (D || c.label !== yt) {
      c.close();
      return;
    }
    D = c, D.binaryType = "arraybuffer", D.addEventListener("open", () => {
      if (!R) {
        clearTimeout(ne), ne = setTimeout(q, e.mesh_handshake_timeout_ms());
        try {
          pe(JSON.parse(S.hello(n.name ?? "", j, JSON.stringify(Et), m)));
        } catch {
          q();
        }
      }
    }), D.addEventListener("message", (y) => {
      G = G.then(() => Bt(y.data)).catch(q);
    }), D.addEventListener("close", q), D.addEventListener("error", q);
  }
  async function at(c) {
    await g.setRemoteDescription(mn(c));
    for (const y of M.splice(0)) await g.addIceCandidate(y).catch(() => {
    });
  }
  async function zt(c) {
    if (!B || c.offer_id !== N || L || g.localDescription?.type !== "answer" || g.signalingState !== "stable" || !e.mesh_same_offer_generation(B, c.sdp)) return;
    const y = c.sdp.split(/^m=/m), E = y.shift();
    for (const [A, Q] of y.entries()) {
      const me = Q.match(/^a=mid:(\S+)/m)?.[1], ot = Q.match(/^a=ice-ufrag:(\S+)/m)?.[1] ?? E.match(/^a=ice-ufrag:(\S+)/m)?.[1];
      for (const It of Q.matchAll(/^a=(candidate:[^\r\n]+)/gm)) {
        if (R || z.size >= ae) break;
        const ze = It[1], it = A + "/" + ze, st = ze.match(/\bufrag\s+(\S+)/)?.[1];
        z.has(it) || st && st !== ot || (z.add(it), await g.addIceCandidate({ candidate: ze, sdpMid: me, sdpMLineIndex: A, usernameFragment: ot }).catch(() => {
        }));
      }
    }
    !R && !L && await s("answer", { offer_id: N, sdp: g.localDescription.sdp });
  }
  async function Vt(c) {
    if (!R)
      switch (c.kind) {
        case "announce":
          if (N) {
            J !== void 0 && !g.remoteDescription && await Qe();
            break;
          }
          if (!k && n.id >= a) break;
          if (N = crypto.randomUUID(), I("video"), I("audio"), rt(g.createDataChannel(yt)), await g.setLocalDescription(await dt(g, "offer", P.get("video"))), R) return;
          J = performance.now(), le(), await s("offer", { offer_id: N, sdp: g.localDescription.sdp });
          break;
        case "offer":
          if (!c.offer_id || typeof c.offer_id != "string" || typeof c.sdp != "string") break;
          if (N) {
            await zt(c);
            break;
          }
          N = c.offer_id, await at({ type: "offer", sdp: c.sdp }), B = c.sdp;
          for (const y of g.getTransceivers?.() ?? []) {
            const E = y.receiver.track.kind;
            P.has(E) || I(E, y);
          }
          await g.setLocalDescription(await dt(g, "answer", P.get("video"))), R || await s("answer", { offer_id: N, sdp: g.localDescription.sdp });
          break;
        case "answer":
          N === c.offer_id && g.signalingState === "have-local-offer" && (await at({ type: "answer", sdp: c.sdp }), le());
          break;
        case "candidate": {
          if (typeof c.candidate != "string") break;
          const y = {
            candidate: c.candidate,
            sdpMid: c.sdp_mid,
            sdpMLineIndex: c.sdp_mline_index,
            usernameFragment: c.username_fragment
          };
          g.remoteDescription ? await g.addIceCandidate(y).catch(() => {
          }) : M.length < ae && M.push(y);
          break;
        }
      }
  }
  return g.addEventListener("datachannel", (c) => rt(c.channel)), g.addEventListener("icecandidate", ({ candidate: c }) => {
    !R && c && s("candidate", {
      candidate: c.candidate,
      sdp_mid: c.sdpMid,
      sdp_mline_index: c.sdpMLineIndex,
      username_fragment: c.usernameFragment
    });
  }), g.addEventListener("connectionstatechange", () => {
    g.connectionState === "failed" && q();
  }), {
    // The lower ID owns a crossed initial dial. Replacement is limited
    // to initial setup and must never evict a working channel.
    supersededBy(c) {
      return R || c.kind !== "offer" || typeof c.offer_id != "string" || !c.offer_id || c.offer_id === N || typeof c.sdp != "string" || !e.mesh_same_offer_generation(c.sdp, c.sdp) ? !1 : e.mesh_yield_initial(n.id, a, !!N, !!g.remoteDescription, D?.readyState === "open") || g.remoteDescription?.type === "offer" && !D && (g.connectionState === "new" || g.connectionState === "connecting");
    },
    handle(c) {
      Y = Y.then(() => Vt(c)).catch(q);
    },
    close: q,
    ping: Ae,
    publishPresence: Be,
    receiver: W,
    callSender(c) {
      const y = P.get(c);
      if (!L || R || !y?.currentDirection?.includes("send")) return;
      const E = c === "video" ? "video/h264" : "audio/opus", A = y.sender.getParameters?.()?.codecs?.[0];
      if (A?.mimeType.toLowerCase() === E && (c !== "video" || /packetization-mode=1/.test(A.sdpFmtpLine ?? ""))) return y.sender;
    },
    canSendMedia() {
      return L && !R && D.readyState === "open" && D.bufferedAmount <= 65536;
    },
    sendChannel(c, y) {
      return this.sendMeshFrame({ kind: "channel", channel: c, payload: y });
    },
    sendMeshFrame(c) {
      if (!L || R) return !1;
      try {
        return pe(c), !0;
      } catch {
        return q(), !1;
      }
    }
  };
}
function vn({ identity: e, signal: t, onMessage: n, onRetry: r, onAdmitted: a }) {
  const o = "Can't reach ams.local. Check local network permission and keep an AMS computer on this network.";
  return new Promise((s, u) => {
    let p, d, f, v = !1, k = !1, m = 0;
    function _(P) {
      !k || p?.readyState !== WebSocket.OPEN || t.aborted || (p.send(JSON.stringify(P)), Oe(Re, P.kind === "announce", "sent"));
    }
    const T = {
      announce: () => _({ kind: "announce" }),
      direct: (P, I, W) => _({ ...W, to: P, kind: I })
    };
    function S() {
      clearTimeout(d), clearTimeout(f), p?.close(), p = void 0, v || u(new Error(o));
    }
    function g() {
      if (t.aborted) return S();
      let P;
      function I() {
        if (!(t.aborted || P !== p)) {
          if (p = void 0, clearTimeout(d), P?.close(), !v && m >= 2) return S();
          k && r?.("Reconnecting to ams.local…"), k = !1, f = setTimeout(g, Math.min(1e3 * 2 ** Math.min(m++, 4), 15e3));
        }
      }
      try {
        P = p = new WebSocket("ws://ams.local:47837/ams/local/v1");
      } catch {
        return I();
      }
      d = setTimeout(I, 6500), P.onclose = P.onerror = I;
      let W = "challenge";
      P.onmessage = async (j) => {
        if (!(t.aborted || P !== p || typeof j.data != "string" || j.data.length > 65536))
          try {
            const M = JSON.parse(j.data);
            if (W === "challenge") {
              lt(M.challenge, 32), W = "signing";
              const N = new TextEncoder().encode("allmystuff/local-discovery/v1|" + M.challenge + "|" + e.id), B = new Uint8Array(await crypto.subtle.sign("Ed25519", e.privateKey, N));
              if (P !== p || t.aborted) return;
              P.send(JSON.stringify({ device: e.id, signature: Se(B) })), W = "admission";
            } else if (k) {
              if (M.from === e.id || !["announce", "offer", "answer", "candidate"].includes(M.kind) || M.kind !== "announce" && M.peer_id !== M.from) return;
              lt(M.from, 32), Oe(Re, M.kind === "announce", "received"), n(M);
            } else {
              if (W !== "admission" || M.ready !== Re) throw Error();
              clearTimeout(d), m = 0, k = !0, v ? a() : (v = !0, s(T));
            }
          } catch {
            k || I();
          }
      };
    }
    t.addEventListener("abort", S, { once: !0 }), g();
  });
}
const ke = /* @__PURE__ */ new Set();
let gn = 0;
function bn(e, t = Date.now, n = setTimeout, r = clearTimeout) {
  const a = [];
  let o, s = 0;
  function u() {
    for (o = void 0; a.length; ) {
      const p = t();
      if (p - a[0].at > 1e4) {
        a.shift();
        continue;
      }
      const d = s - 682 - p;
      if (d > 0) {
        o = n(u, d);
        return;
      }
      const { owner: f, data: v } = a.shift();
      s = Math.max(p, s) + 22, e(f, v);
    }
  }
  return {
    push(p, d) {
      return a.length >= 384 ? !1 : (a.push({ owner: p, data: d, at: t() }), o === void 0 && u(), !0);
    },
    remove(p) {
      for (let d = a.length - 1; d >= 0; d--)
        a[d].owner === p && a.splice(d, 1);
      a.length || (r(o), o = void 0);
    }
  };
}
function gt(e, t, n) {
  const r = new WebSocket(e), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = bn((p, d) => {
    if (!(!a.has(p) || r.readyState !== WebSocket.OPEN))
      try {
        r.send(d.text), p.sent(d.announce);
      } catch {
        r.close();
      }
  }), u = { url: e, device: t, ws: r, members: a, routes: o, queue: s, scoped: n ? void 0 : !1 };
  return n && ke.add(u), r.addEventListener("open", () => {
    a.values().next().value?.subscribe();
  }), r.addEventListener("close", () => {
    ke.delete(u);
    for (const p of [...a]) p.close();
  }, { once: !0 }), r.addEventListener("message", (p) => {
    if (typeof p.data != "string" || p.data.length > 65536) return;
    let d;
    try {
      d = JSON.parse(p.data);
    } catch {
      return;
    }
    if (!Array.isArray(d)) return;
    const [f, v] = d;
    if (f === "NOTICE") {
      for (const m of [...a]) m.message(d);
      return;
    }
    const k = o.get(v);
    if (!(!k || !["EVENT", "EOSE", "CLOSED"].includes(f))) {
      if (f === "EOSE" && k.name === "presence" && u.scoped === void 0) {
        u.scoped = d[2] === "mom-room-v1", u.scoped || ke.delete(u);
        for (const m of [...a])
          m !== k.member && (u.scoped ? m.subscribe() : m.isolate());
      }
      d[1] = k.name, k.member.message(d);
    }
  }), u;
}
function kn({ url: e, device: t, mesh: n, shared: r, subscriptions: a, opened: o, message: s, lost: u, sent: p }) {
  let d, f = !1, v = !1;
  const k = r ? "mom/" + ++gn + "/" : "", m = {
    mesh: n,
    message: s,
    sent: p,
    subscribe() {
      if (!v) {
        try {
          for (const _ of a()) {
            const T = JSON.parse(_), S = T[1];
            f && S !== "presence" || (T[1] = k + S, d.routes.set(T[1], { member: m, name: S }), d.ws.send(JSON.stringify(T)));
          }
        } catch {
          m.close();
          return;
        }
        f || (f = !0, o(m));
      }
    },
    isolate() {
      d.members.delete(m);
      try {
        d = gt(e, t, !1), d.members.add(m);
      } catch {
        m.close();
      }
    },
    send(_) {
      v || !f || d.ws.readyState !== WebSocket.OPEN || d.queue.push(m, _) || m.close();
    },
    close() {
      if (!v) {
        v = !0, d.members.delete(m), d.queue.remove(m);
        for (const [_, T] of d.routes)
          if (T.member === m && (d.routes.delete(_), d.scoped && d.members.size && d.ws.readyState === WebSocket.OPEN))
            try {
              d.ws.send(JSON.stringify(["CLOSE", _]));
            } catch {
              d.ws.close();
            }
        (!d.members.size || f && d.scoped === void 0) && (ke.delete(d), d.ws.close()), u(m);
      }
    }
  };
  return r && (d = [...ke].find((_) => _.url === e && _.device === t && _.members.size < 8 && _.ws.readyState <= WebSocket.OPEN && ![..._.members].some((T) => T.mesh === n))), d ??= gt(e, t, r), d.members.add(m), d.scoped && d.ws.readyState === WebSocket.OPEN && queueMicrotask(m.subscribe), m;
}
const je = () => Math.floor(Date.now() / 1e3);
async function Sn({
  mesh: e,
  relay: t,
  relays: n,
  deviceId: r,
  signal: a,
  onMessage: o,
  onClose: s,
  discoveryOnly: u = !1,
  onConfigure: p,
  onAdmitted: d,
  onRetry: f,
  onRecheck: v,
  hasPeers: k = () => !1,
  publicFallback: m,
  denylist: _
}) {
  const { BrowserVenue: T, BrowserRelayRetry: S, BrowserVenueRecovery: g } = await Ne();
  a.throwIfAborted();
  const P = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new Set(), W = new T(e, r), j = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set();
  let N, B, J = !1, z = !1;
  function ae() {
    if (!z) {
      z = !0, B?.stop();
      for (const w of M) w();
      M.clear(), j.clear(), W.free();
    }
  }
  function D(w, h, U = {}, L = j) {
    if (z || !j.size) return;
    const $ = W.publish(h, JSON.stringify({ ...U, kind: w, peer_id: r }), je());
    if ($)
      for (const F of L) F.send({ text: $, announce: w === "announce" });
  }
  const R = {
    announce: () => D("announce"),
    direct: (w, h, U) => D(h, w, U)
  };
  return new Promise((w, h) => {
    const U = /* @__PURE__ */ new Set();
    a.addEventListener("abort", () => {
      ae(), h(a.reason);
    }, { once: !0 });
    function L(F) {
      if (z) return;
      const H = new Set((F.relays?.length ? F.relays : [F.relay]).map((x) => new URL(x).href)), te = rn([...H], F.publicFallback, F.denylist);
      for (const [x, V] of P)
        H.has(x) || (V(), P.delete(x), I.delete(x), U.delete(x), B.lost(x));
      if (!N || JSON.stringify(N) !== JSON.stringify(te)) {
        B?.stop(), N = te, B = an(N, (x) => $(x, !0), f ? void 0 : 4e3, new g());
        for (const x of I) B.available(x);
      }
      for (const x of H) P.has(x) || U.add(x);
      for (const x of H) !P.has(x) && !z && P.set(x, $(x, !1));
    }
    p ? p(L) : L({ relay: t, relays: n, publicFallback: m, denylist: _ });
    function $(F, H) {
      const te = new AbortController();
      let x = !1, V, X, se, ue, fe = !1;
      const ge = new S(e, r, F), ve = () => {
        x || (x = !0, te.abort(), M.delete(ve), j.delete(V), clearTimeout(X), V?.close(), ge.free());
      };
      M.add(ve);
      function oe() {
        if (z || x) return;
        if (H || (I.delete(F), B.lost(F)), clearTimeout(X), j.delete(V), V = void 0, H || U.delete(F), !U.size && !j.size && !k()) {
          const Y = ue || (J ? "The venue disconnected." : "Couldn't open the venue. Check its address and TLS certificate.");
          if (!f && !N.length) {
            ae(), J ? s(Y) : h(new Error(Y));
            return;
          }
          if (f?.(Y), z) return;
        }
        const G = se === void 0 ? 0 : performance.now() - se;
        X = setTimeout(be, ge.retry_ms(G));
      }
      function be() {
        if (!(z || x)) {
          se = void 0, fe = !1, ue = void 0;
          try {
            V = kn({
              url: F,
              device: r,
              mesh: e,
              shared: !!f && !u,
              subscriptions: () => W.subscriptions(je(), u),
              opened(G) {
                z || V !== G || (H || U.delete(F), j.add(G), J || (J = !0, w(R)));
              },
              sent: (G) => Oe(e, G, "sent"),
              lost: oe,
              message: de
            });
          } catch {
            oe();
            return;
          }
          X = setTimeout(() => V?.close(), 1e4);
        }
      }
      function de(G) {
        if (z || x || !V) return;
        const [Y, ce] = G;
        if (Y === "EOSE" && ce === "presence" && (se === void 0 || fe)) {
          clearTimeout(X), fe = !1, se ??= performance.now(), H || (I.add(F), B.available(F));
          const ne = V;
          d?.(() => {
            j.has(ne) && D("announce", void 0, {}, [ne]);
          });
        } else if (Y === "CLOSED")
          ue = "The venue refused the mesh subscription.", V.close();
        else if (Y === "NOTICE" && ce === "too many connections from your address")
          ue = "The venue reached its connection limit for this network.";
        else if (Y === "NOTICE" && typeof ce == "string" && ce.startsWith("rate limit exceeded"))
          ue = "The venue limited signaling traffic.";
        else if (Y === "EVENT") {
          const ne = W.receive(JSON.stringify(G), je());
          if (!ne) return;
          const le = JSON.parse(ne);
          if (u && le.kind !== "announce") return;
          H && le.from !== r && nn(F), Oe(e, le.kind === "announce", "received"), o(le);
        }
      }
      if (f) {
        const G = () => {
          z || fe || document.hidden || !V || se === void 0 || (fe = !0, v?.(), clearTimeout(X), X = setTimeout(() => V?.close(), 1e4), V.subscribe());
        };
        document.addEventListener("visibilitychange", G, { signal: te.signal }), window.addEventListener("online", G, { signal: te.signal });
      }
      return be(), ve;
    }
  });
}
const bt = Dt, Tn = [
  { urls: Ot },
  { urls: Nt, username: Ft, credential: Ut }
], En = 12, Pn = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
function Qc(e, t) {
  const n = e.trim().toLowerCase();
  if (n === Re) throw new Error("Local discovery is available in the desktop app. Use a QR code or Connect Number to pair this browser.");
  if (!/^[a-z0-9_-]{3,64}$/.test(n))
    throw new Error("Use 3 to 64 letters, numbers, hyphens, or underscores for the mesh name.");
  let r;
  try {
    r = new URL(t.trim() || bt);
  } catch {
    throw new Error("Enter a valid venue WebSocket URL.");
  }
  const a = ["localhost", "127.0.0.1", "[::1]"].includes(r.hostname);
  if (r.protocol !== "wss:" && !(a && r.protocol === "ws:") || r.username || r.password || r.search || r.hash)
    throw new Error("Use a wss:// venue URL. Local test venues can use ws://.");
  const o = r.href === bt + "/" ? Tn : [];
  return { mesh: n, relay: r.href, iceServers: o };
}
function Xc(e, t, { onStatus: n, onDevices: r, onLatency: a, onChannel: o, onMeshFrame: s, onRetry: u, onReady: p }, { targetPeer: d, mode: f, allowPeer: v, denial: k, local: m, directPeers: _ } = {}) {
  const T = new AbortController(), S = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), P = /* @__PURE__ */ new Map();
  let I;
  const W = { ...t };
  Ct(W.displayId, () => {
    for (const w of S.values()) w.publishPresence();
  }, T.signal);
  let j, M, N = !1, B, J;
  function z(w = "Disconnected") {
    if (!T.signal.aborted) {
      T.abort(), clearInterval(B), clearTimeout(J);
      for (const h of S.values()) h.close(!0);
      p?.(!1), n("idle", w), r([]);
    }
  }
  function ae(w) {
    const h = w.from;
    if (f === "announce" || f === "answer" && w.kind === "announce" || d && h !== d || v && !v(h)) return;
    const U = P.get(h);
    if (U && w.kind === "announce" && performance.now() < U.until) return;
    let L = S.get(h);
    if (L?.supersededBy(w) && (L.close(!0), L = void 0), !L) {
      if (S.size >= En || !["announce", "offer", "candidate"].includes(w.kind)) return;
      try {
        L = _n({
          core: j,
          mesh: e.mesh,
          identity: W,
          boot: Pn,
          peerId: h,
          iceServers: e.iceServers,
          initiate: !!(d || _?.includes(h)),
          governance: !!s,
          denial: k,
          direct: ($, F) => M.direct(h, $, F),
          onLatency: a,
          onDevice: ($) => {
            T.signal.aborted || (P.delete(h), g.set(h, $), r(Array.from(g.values())));
          },
          onChannel: o,
          onMeshFrame: s,
          onClose: ({ unanswered: $ }) => {
            if (S.get(h) === L) {
              if (S.delete(h), $ && !T.signal.aborted) {
                const F = P.get(h)?.attempt ?? 0;
                P.delete(h), P.size >= 128 && P.delete(P.keys().next().value), P.set(h, { attempt: F + 1, until: performance.now() + j.mesh_unanswered_delay_ms(F) });
              }
              g.delete(h) && (r(Array.from(g.values())), s && !T.signal.aborted && (!v || v(h)) && !J && (J = setTimeout(() => {
                J = void 0, M?.announce();
              }, 2e3)));
            }
          }
        });
      } catch {
        return;
      }
      S.set(h, L);
    }
    L.handle(w);
  }
  function D() {
    for (const w of _) S.has(w) || ae({ kind: "announce", from: w });
  }
  function R(w) {
    p?.(!0), !(!N && (N = !0, n("joined", "Joined " + e.mesh), T.signal.aborted)) && (_ ? (D(), _.length && (B ??= setInterval(D, 3e4))) : d || (w ? w() : M.announce(), B ??= setInterval(() => void M.announce(), 3e4)));
  }
  return n("connecting", "Opening the venue…"), Ne().then((w) => {
    if (j = w, !T.signal.aborted)
      return m ? vn({
        identity: t,
        signal: T.signal,
        onMessage: ae,
        onAdmitted: R,
        onRetry(h) {
          N = !1, clearInterval(B), B = void 0, u?.(h);
        }
      }) : Sn({
        ...e,
        deviceId: t.id,
        signal: T.signal,
        onMessage: ae,
        onClose: z,
        discoveryOnly: f === "announce",
        onConfigure(h) {
          I = h, h(e);
        },
        hasPeers: () => g.size > 0,
        onAdmitted: R,
        onRecheck: () => p?.(!1),
        onRetry: u && ((h) => {
          p?.(!1), N = !1, clearInterval(B), B = void 0, u(h);
        })
      });
  }).then((w) => {
    !w || T.signal.aborted || (M = w, m && R());
  }).catch((w) => z(w.message)), {
    close: z,
    setVenues(w) {
      T.signal.aborted || w.mesh !== e.mesh || (e = w, I?.(w));
    },
    rename(w) {
      if (!(T.signal.aborted || w === W.name)) {
        W.name = w;
        for (const h of S.values()) h.publishPresence();
      }
    },
    setProfile(w) {
      if (!(T.signal.aborted || Object.keys(w).every((h) => W[h] === w[h]))) {
        Object.assign(W, w);
        for (const h of S.values()) h.publishPresence();
      }
    },
    prunePeers(w) {
      for (const [h, U] of S)
        w(h) || U.close(!0);
    },
    sendMeshFrame(w, h) {
      return S.get(w)?.sendMeshFrame(h) ?? !1;
    },
    publishPresence(w, h) {
      S.get(w)?.publishPresence(h);
    },
    hasPeer(w) {
      return !T.signal.aborted && g.has(w);
    },
    isBrowser(w) {
      return g.get(w)?.runtime === "browser";
    },
    callSender(w, h) {
      return S.get(w)?.callSender(h);
    },
    receiver(w, h, U) {
      return S.get(w.split("-")[0])?.receiver(h, U);
    },
    canSendMedia(w) {
      return S.get(w)?.canSendMedia() ?? !1;
    },
    sendChannel(w, h, U) {
      return S.get(w.split("-")[0])?.sendChannel(h, U) ?? !1;
    },
    reconnectPeer(w) {
      P.delete(w);
      const h = S.get(w);
      return !h || !M || T.signal.aborted ? !1 : (h.close(!0), _ ? _.includes(w) && ae({ kind: "announce", from: w }) : M.announce(), !0);
    },
    probe(w) {
      return S.get(w)?.ping() ?? Promise.reject(new Error("The device is offline."));
    }
  };
}
const Ee = "mesh-history", Cn = 128;
function he({ mesh: e, relay: t }) {
  return JSON.stringify([t, e]);
}
async function He() {
  const e = await ie("readonly", (n) => n.get(Ee));
  if (e) return { ...e, enabled: Ye(e) };
  const t = await ie("readonly", (n) => n.get("last-mesh"));
  return { active: null, enabled: [], last: t, meshes: t ? [t] : [] };
}
function Ye(e) {
  return e.enabled ?? (e.active ? [e.active] : []);
}
async function Zc({ mesh: e, label: t, relay: n, iceServers: r, relays: a, publicFallback: o, denylist: s }, u) {
  const p = { mesh: e, ...t ? { label: t } : {}, relay: n, iceServers: r, relays: a, publicFallback: o, denylist: s }, d = await He();
  let f;
  return await ie("readwrite", (v) => {
    const k = v.get(Ee);
    return k.onsuccess = () => {
      const m = k.result ?? d, _ = he(p), T = Ye(m).filter((S) => he(S) !== _);
      u && T.unshift(p), f = {
        enabled: T,
        active: T[0] ?? null,
        last: p,
        meshes: [p, ...m.meshes.filter((S) => he(S) !== _)]
      }, v.put(f, Ee);
    }, k;
  }), f;
}
async function el(e) {
  const t = await He(), n = he(e);
  return await ie("readwrite", (r) => {
    const a = r.get(Ee);
    return a.onsuccess = () => {
      const o = a.result ?? t, s = o.meshes.filter((f) => he(f) !== n), u = Ye(o).filter((f) => he(f) !== n), p = u[0] ?? null, d = o.last && he(o.last) !== n ? o.last : s[0];
      r.put({ enabled: u, active: p, last: d, meshes: s }, Ee), r.delete(Fe(e));
    }, a;
  }), He();
}
function Fe(e) {
  return ["mesh-roster", he(e)];
}
async function tl(e) {
  return await ie("readonly", (t) => t.get(Fe(e))) ?? [];
}
function An(e, t) {
  const n = [];
  for (const r of t)
    JSON.stringify(e.get(r.id)) !== JSON.stringify(r) && (e.delete(r.id), e.set(r.id, r), n.push(r));
  for (const r of e.keys()) {
    if (e.size <= Cn) break;
    e.delete(r);
  }
  return n;
}
function nl(e, t) {
  const n = Fe(e);
  return ie("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => {
      const o = new Map((a.result ?? []).map((s) => [s.id, s]));
      An(o, t), r.put(Array.from(o.values()), n);
    }, a;
  });
}
function rl(e, t) {
  const n = Fe(e);
  return ie("readwrite", (r) => {
    const a = r.get(n);
    return a.onsuccess = () => r.put((a.result ?? []).filter((o) => o.id !== t), n), a;
  });
}
export {
  Xo as $,
  Fo as A,
  Uo as B,
  ns as C,
  dn as D,
  Ps as E,
  As as F,
  zn as G,
  Wn as H,
  Pi as I,
  Si as J,
  Ti as K,
  Re as L,
  Dt as M,
  Ei as N,
  bi as O,
  gi as P,
  Hi as Q,
  Xi as R,
  js as S,
  cn as T,
  es as U,
  as as V,
  rs as W,
  ti as X,
  $o as Y,
  Ho as Z,
  Yo as _,
  Sn as a,
  Va as a$,
  Zo as a0,
  ei as a1,
  Go as a2,
  lc as a3,
  fc as a4,
  Bs as a5,
  uc as a6,
  qc as a7,
  Kc as a8,
  Qo as a9,
  Ea as aA,
  Ma as aB,
  ls as aC,
  jn as aD,
  mo as aE,
  _o as aF,
  ba as aG,
  Pa as aH,
  Aa as aI,
  vo as aJ,
  ko as aK,
  go as aL,
  xa as aM,
  Ls as aN,
  di as aO,
  Po as aP,
  Do as aQ,
  No as aR,
  Ja as aS,
  Ia as aT,
  ja as aU,
  Da as aV,
  Oa as aW,
  Wa as aX,
  Ua as aY,
  Wo as aZ,
  za as a_,
  Ki as aa,
  $i as ab,
  Gi as ac,
  Rs as ad,
  wi as ae,
  co as af,
  lo as ag,
  uo as ah,
  po as ai,
  Jc as aj,
  Vc as ak,
  kt as al,
  ka as am,
  Fa as an,
  Ln as ao,
  Rn as ap,
  Vn as aq,
  In as ar,
  Mn as as,
  xn as at,
  qt as au,
  Cc as av,
  yo as aw,
  Un as ax,
  Ba as ay,
  ci as az,
  Qc as b,
  zi as b$,
  Fn as b0,
  Ms as b1,
  xs as b2,
  Fs as b3,
  Ds as b4,
  Os as b5,
  Ns as b6,
  On as b7,
  Dn as b8,
  Nn as b9,
  ri as bA,
  dc as bB,
  mc as bC,
  pc as bD,
  Dc as bE,
  Hc as bF,
  Fc as bG,
  Uc as bH,
  Wc as bI,
  Bc as bJ,
  Za as bK,
  zc as bL,
  Oc as bM,
  Ic as bN,
  jc as bO,
  Qi as bP,
  Yi as bQ,
  ds as bR,
  Ii as bS,
  Wi as bT,
  ji as bU,
  Mi as bV,
  Ui as bW,
  Fi as bX,
  Ji as bY,
  qi as bZ,
  Bi as b_,
  Ni as ba,
  hr as bb,
  wr as bc,
  ao as bd,
  oo as be,
  io as bf,
  so as bg,
  vi as bh,
  Us as bi,
  Ws as bj,
  qa as bk,
  to as bl,
  ro as bm,
  eo as bn,
  Zi as bo,
  ts as bp,
  oi as bq,
  ii as br,
  si as bs,
  ni as bt,
  ai as bu,
  Ko as bv,
  jo as bw,
  Io as bx,
  Jo as by,
  zo as bz,
  lt as c,
  Kn as c$,
  Vi as c0,
  mi as c1,
  hi as c2,
  Qa as c3,
  yi as c4,
  _i as c5,
  zs as c6,
  Vs as c7,
  Hn as c8,
  Js as c9,
  pa as cA,
  Cs as cB,
  ma as cC,
  ha as cD,
  da as cE,
  Sr as cF,
  ea as cG,
  Tr as cH,
  bc as cI,
  Sc as cJ,
  kc as cK,
  _c as cL,
  gc as cM,
  vc as cN,
  Rc as cO,
  Mc as cP,
  hc as cQ,
  wc as cR,
  yc as cS,
  li as cT,
  dr as cU,
  ki as cV,
  Vo as cW,
  mr as cX,
  Kt as cY,
  tr as cZ,
  Qn as c_,
  qs as ca,
  Ks as cb,
  $s as cc,
  Gs as cd,
  Ys as ce,
  Qs as cf,
  Xs as cg,
  Zs as ch,
  ec as ci,
  tc as cj,
  nc as ck,
  rc as cl,
  ac as cm,
  sc as cn,
  cc as co,
  Hs as cp,
  $n as cq,
  sn as cr,
  Ga as cs,
  Ya as ct,
  Xa as cu,
  Ha as cv,
  Ka as cw,
  $a as cx,
  Is as cy,
  O as cz,
  Qt as d,
  Ar as d$,
  er as d0,
  Ve as d1,
  Jn as d2,
  qn as d3,
  no as d4,
  rr as d5,
  ar as d6,
  Nc as d7,
  nr as d8,
  Jt as d9,
  gs as dA,
  ws as dB,
  hs as dC,
  fs as dD,
  Ss as dE,
  Es as dF,
  Eo as dG,
  Ts as dH,
  ps as dI,
  ms as dJ,
  vs as dK,
  _s as dL,
  ks as dM,
  bs as dN,
  ys as dO,
  yr as dP,
  Na as dQ,
  Hr as dR,
  Gr as dS,
  Qr as dT,
  Yr as dU,
  _a as dV,
  _r as dW,
  ca as dX,
  Fr as dY,
  jr as dZ,
  Jr as d_,
  Yn as da,
  Bn as db,
  is as dc,
  So as dd,
  ss as de,
  os as df,
  pi as dg,
  ga as dh,
  fa as di,
  wa as dj,
  Ci as dk,
  Ai as dl,
  Li as dm,
  ic as dn,
  oc as dp,
  Ca as dq,
  cs as dr,
  La as ds,
  bo as dt,
  Ra as du,
  To as dv,
  Zn as dw,
  Sa as dx,
  us as dy,
  Oi as dz,
  St as e,
  Yc as e$,
  Vr as e0,
  Pr as e1,
  Xr as e2,
  vr as e3,
  gr as e4,
  Zr as e5,
  Ur as e6,
  Wr as e7,
  Or as e8,
  Nr as e9,
  qr as eA,
  Kr as eB,
  $r as eC,
  oa as eD,
  aa as eE,
  la as eF,
  ua as eG,
  fo as eH,
  kr as eI,
  Er as eJ,
  Pc as eK,
  Ec as eL,
  Tc as eM,
  Gn as eN,
  Ac as eO,
  Lc as eP,
  Mo as eQ,
  Oo as eR,
  xo as eS,
  Ro as eT,
  Lo as eU,
  ui as eV,
  Ao as eW,
  xc as eX,
  Ne as eY,
  He as eZ,
  Ht as e_,
  ya as ea,
  sa as eb,
  br as ec,
  Rr as ed,
  Lr as ee,
  Mr as ef,
  xr as eg,
  Dr as eh,
  qo as ei,
  Br as ej,
  zr as ek,
  Ir as el,
  ta as em,
  Cr as en,
  an as eo,
  rn as ep,
  nn as eq,
  Ri as er,
  xi as es,
  Di as et,
  ia as eu,
  na as ev,
  ra as ew,
  va as ex,
  Xn as ey,
  xt as ez,
  he as f,
  or as f0,
  Yt as f1,
  ur as f2,
  ir as f3,
  cr as f4,
  hn as f5,
  Gc as f6,
  fr as f7,
  el as f8,
  Zc as f9,
  Ta as fa,
  Bo as fb,
  lr as fc,
  ct as fd,
  sr as fe,
  rl as g,
  tl as h,
  Ut as i,
  Xc as j,
  Ft as k,
  ho as l,
  An as m,
  Nt as n,
  fi as o,
  Ot as p,
  $c as q,
  nl as r,
  Xt as s,
  i as t,
  ie as u,
  ut as v,
  pr as w,
  wo as x,
  ln as y,
  Co as z
};

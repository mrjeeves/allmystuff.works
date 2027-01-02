import { i as T, C as ue } from "./core-BGGCaPHL.js";
import { k as he, n as L, o as v, q as Oe, w as _e, x as we, y as Pe, z as j, B as Y, M as ne, C as Be, D as ze, E as Le, F as Fe, G as We, H as F, I as Je, J as Ke, K as He, L as oe, N as je, O as Ge, P as A, Q as b, R as Ve, S as Qe, T as G, U as re, b as Xe, V as Ye, W as Ze, X as me, Y as ge, Z as se, _ as ve, $ as C, a0 as $e, a1 as qe, a2 as ce, a3 as pe, a4 as et, a5 as tt, a6 as it, a7 as at, a8 as ye, a9 as nt, aa as ot, ab as rt, ac as de, ad as st, ae as ct, af as R, ag as pt, ah as N, ai as J, aj as dt, ak as Z, al as be, am as ke, an as lt, ao as Ee, ap as ie, aq as ft, ar as ut, as as ht, at as le, au as K, av as wt, aw as mt, ax as gt, ay as vt, az as yt, aA as bt, aB as kt, aC as $, aD as Et, aE as Ct, aF as Ce, aG as It, aH as St, aI as xt, aJ as Tt, aK as At, aL as Nt, aM as Rt, aN as Ut, aO as Dt } from "./browser-app.svelte-CGqSr-_J.js";
import { i as Mt, a as Ot, l as Ie } from "./index-kvNnvT6W.js";
const H = () => Mt() && !Ot(), O = (i) => i === "home" || i === "settings" ? "app:" + i : i;
function _t() {
  if (v.settingsOpen) return "builtin:settings";
  const { page: i, selected: e } = v.taskLocation;
  return i === "userApp" ? O(e) : we(i) ? "builtin:" + i : void 0;
}
async function ae() {
  return (H() ? await T("desktop_windows", { action: "list" }) : [{ label: "main", app: "home" }]).map((e) => ({
    ...e,
    id: "window:" + e.label,
    app: e.label === "main" ? "home" : O(e.app ?? void 0),
    inline: e.label === "main" ? _t() : void 0
  }));
}
async function W(i) {
  if (H())
    return (await ae()).find((e) => e.app === O(i) && e.label !== "main")?.label;
}
async function Pt(i) {
  const e = new Set((await ae()).flatMap((r) => [r.inline, r.app]));
  return i.filter((r) => r.app.page && e.has(O(r.app.id)));
}
async function Se(i, e) {
  const r = await T(
    "route_window_command",
    { label: i, request: { ...e, expires: Date.now() + 5e3 } }
  );
  if (!r.ok) throw Error(r.error || "Check the target window.");
  return r.result;
}
async function xe(i) {
  return v.refreshing ? { refreshing: !0, alreadyRunning: !0 } : (await v.restartNetwork(i), { requested: !0, allWindows: i });
}
async function Bt(i, e, r, n) {
  const l = i["dry-run"] === !0, f = i.id, u = i.action ?? (f ? "status" : "list"), m = await ae();
  if (!r()) throw Error("The active desktop changed.");
  if (u === "list" && !f) return m;
  if (!f) throw Error("Choose an ID from apps library or apps window.");
  const y = f.startsWith("window:"), s = f === "settings" ? "builtin:settings" : f.startsWith("app:") ? O(f.slice(4)) : f, g = s.startsWith("builtin:") ? s.slice(8) : "", a = we(g) ? g : void 0, t = e.find((p) => O(p.app.id) === s);
  if (!y && !a && !t && s !== "home") throw Error("Unknown app. Check apps library.");
  const o = m.find((p) => y ? p.id === f : p.app === s) ?? m.find((p) => p.inline === s), c = o?.inline === s, h = { id: s, action: u, window: o?.id, inline: c, open: !!o };
  if (i.tab && !(a === "settings" && u === "open")) throw Error("Choose a Settings tab with window builtin:settings --action open.");
  if (u === "status") return { ...h, state: o };
  if (u === "settings") {
    if (!a && !t) throw Error("Choose an app ID for its settings.");
    const p = a ? he(a) : L(t.app.id);
    return l || await v.openSettings("apps", void 0, p), { id: s, action: u, selected: p, requested: !l };
  }
  if (u === "open") {
    if (y) throw Error("Use focus for an existing window.");
    const p = i.tab === "storage" ? "files" : i.tab, d = Pe.find((w) => w === p);
    if (p && !d) throw Error("Unknown Settings tab. Check apps window --help.");
    if (l) {
      if (!o && t) return n(t.app.id);
    } else {
      if (a === "settings" && d) await v.openSettings(d);
      else if (s === "home") await v.openTask("home");
      else if (!o)
        if (a) await v.openTask(a);
        else return n(t.app.id);
      H() && o && await T("desktop_windows", { label: o.label, action: "focus" });
    }
    return { ...h, tab: i.tab, requested: !l };
  }
  if (!o) throw Error("Window is not open. Check apps window.");
  if (!["refresh", "focus", "minimize", "maximize", "fullscreen", "restore", "close"].includes(u))
    throw Error("Unknown window action.");
  if (l) return h;
  if (u === "close" && !i.yes) throw Error("Preview close with --dry-run or confirm with --yes.");
  if (u === "refresh")
    return o.label !== "main" ? { ...h, ...await Se(o.label, { op: "refresh" }) } : { ...h, ...await xe(s === "home" || !v.settingsOpen && Oe(v.taskLocation.page)) };
  if (u === "close" && c)
    return a === "settings" ? v.settingsOpen = !1 : (!t || !await _e(t)) && v.backFromApp(), { ...h, requested: !0 };
  if (!H()) throw Error("Native window controls need AMS desktop.");
  return await T("desktop_windows", { label: o.label, action: u }), { ...h, requested: !0 };
}
const P = () => Rt([]), B = (i) => gt(i, (e) => v.isMyDevice(e));
function Te() {
  return { services: vt(P()).flatMap((e) => {
    const r = yt(e);
    return r ? [{ key: r.host + ":" + r.site, label: e.title, detail: e.detail, ref: r }] : [];
  }), folders: bt() };
}
function _() {
  return kt().filter((i) => i.kind === "fleet" && i.key !== "own").map((i) => ({ key: i.key, label: i.title, verified: !!$(i), row: i }));
}
async function Ae(i) {
  if (!C.supportsChanges) throw Error("Chat search is unavailable. Check the desktop and node versions.");
  const e = await C.search("AMS app", !1, void 0, i);
  return { items: e.flatMap((n) => {
    const l = C.threads.find((f) => f.key === n.thread);
    return !l || l.inactive || C.prefs[n.thread]?.block === "1" || C.ownDevices.has(n.author) || !n.text.startsWith("AMS app · ") ? [] : [{
      key: n.seq + ":" + n.id,
      name: n.text.split(`
`, 1)[0].slice(10),
      from: l.title,
      author: n.author,
      at: n.at,
      hit: n
    }];
  }), before: e.length === 40 ? e[e.length - 1].seq : void 0 };
}
async function Ne(i) {
  const e = Number(i.split(":")[0]);
  if (!Number.isSafeInteger(e) || e <= 0) throw Error("Use a card key from apps inbox.");
  const r = (await Ae(e + 1)).items.find((f) => f.key === i), n = r && await C.originalMessage(r.hit), l = n && C.threads.find((f) => f.key === n.thread);
  if (!n || !l || l.inactive || C.prefs[l.key]?.block === "1" || C.ownDevices.has(n.author))
    throw Error("The original invitation is unavailable.");
  return { line: n, thread: l };
}
async function fe(i) {
  const { line: e, thread: r } = await Ne(i);
  if (me(e.text))
    return { entry: { ...(await Et(e)).entry, receivedFrom: e.author }, line: e };
  const n = !e.attachment && ge(e.text);
  if (!n || !ve(n, e.author, C.ownDevices, r.kind === "group"))
    throw Error("The original invitation is unavailable or addressed to another fleet.");
  return { entry: { ...n, receivedFrom: e.author }, line: e };
}
function M(i, e, r) {
  const n = i.find((f) => f.key === e);
  if (n) return n;
  const l = i.filter((f) => f.label.toLowerCase() === e.toLowerCase());
  if (l.length !== 1) throw Error((l.length ? "Ambiguous " : "Unknown ") + r + ". Use an exact key from apps " + (r === "fleet" ? "fleets" : "resources") + ".");
  return l[0];
}
function V(i, e) {
  const { service: r, folder: n, "extra-service": l, drive: f } = e;
  if (n && e["clear-folder"]) throw Error("Choose a folder or clear its shortcut.");
  if (!r && !n && !l && !f && !e["clear-folder"]) {
    if (e.op === "bind") throw Error("Specify a service, folder or setup slot.");
    return i;
  }
  if (i.source === "hosted" || i.source === "client")
    throw Error("This invitation keeps its original host and connections.");
  const u = Te(), m = (g) => M(u.services, g, "service").ref, y = (g) => M(u.folders, g, "folder").ref, s = l || f ? {
    services: l?.map(m) ?? i.attachments?.services ?? [],
    drives: f?.map(y) ?? i.attachments?.drives ?? []
  } : i.attachments;
  return ie({
    ...i,
    binding: r ? m(r) : i.binding,
    folder: e["clear-folder"] ? void 0 : n ? y(n) : i.folder,
    attachments: s
  });
}
function Q(i, e, r) {
  if (JSON.parse(i)?.format !== "ams.app/v1") throw Error("Expected an original ams.app/v1 definition.");
  const { app: n, mode: l } = F(i);
  if (!e) {
    const f = r ? {
      ...n,
      visibility: r.visibility ?? n.visibility ?? Ct,
      desktop: r.desktop ?? n.desktop
    } : n;
    return ie({ app: f, mode: l, source: "own" });
  }
  if (e.app.id !== n.id || e.source !== "own")
    throw Error("Update requires your own original with the same ID.");
  return Ee(e, n);
}
function U(i, e) {
  const r = ke(i), n = {
    launch: N.get(r, "launch", !1),
    map: N.get(r, "map", !1),
    mount: N.get(r, "mount", !1)
  }, l = P();
  return {
    record: i,
    access: St(i),
    delivery: B(i),
    setup: n,
    steps: It(i, l, e.installed),
    issues: Ce(i, l, n.map, e.installed)
  };
}
async function X(i, e, r = !1) {
  const n = U(i, e), l = J(i) ? await Ie({ subject: Z(i), action: "read" }) : void 0;
  return r && (n.issues = Ce(i, P(), !0, e.installed)), J(i) && !l && (i.app.setup?.launch ?? "client") === "client" && n.issues.push("Choose a program on this device"), { ...n, program: l };
}
async function zt(i, e, r) {
  if (!e.fleet || !["use-mine", "run-their-own", "join-me"].includes(e.mode ?? ""))
    throw Error("Choose a fleet and sharing mode.");
  const n = M(_(), e.fleet, "fleet"), l = e.mode === "join-me", f = l ? await W(i.app.id) : void 0, u = (w, S) => f ? te(f, i, w, S, r) : R(i)?.(w, S), m = l ? (await u({ action: "status" }, !0))?.link : void 0;
  if (l && (!i.app.page?.multiplayer || !m)) throw Error("Host a live app room before inviting a player.");
  const y = B(i).find((w) => w === "copy" === (l || e.mode === "run-their-own"));
  if (!y) throw Error("Sharing mode unavailable. Check the app’s origin, visibility and connections.");
  if (e.grant && (y === "copy" || !e["dry-run"] && !e.yes))
    throw Error("Only a confirmed service invitation can grant access.");
  if (l) {
    if (!f && !R(i) || !r()) throw Error("Host the game again.");
    const w = await u({ action: "invite", fleet: n.key, yes: !0 }, !!e["dry-run"]);
    return {
      id: i.app.id,
      fleet: n.key,
      recipient: n.label,
      delivery: y,
      link: m,
      packageBytes: w.packageBytes,
      resources: [],
      grants: [],
      sent: w.sent
    };
  }
  const s = ye(i, y), g = i.app.visibility === "public" ? void 0 : $(n.row);
  if (i.app.visibility !== "public" && !g) throw Error("Private apps need a verified fleet chat.");
  const { text: a, file: t } = await Tt(s, g), o = () => {
    if (!r() || !B(i).includes(y)) return !1;
    const w = M(_(), e.fleet, "fleet");
    return w.key === n.key && w.label === n.label && (!g || JSON.stringify($(w.row)) === JSON.stringify(g));
  };
  if (!o()) throw Error("The invitation changed. Review again.");
  const c = y !== "copy" ? await At() : [];
  if (!o()) throw Error("The invitation changed. Review again.");
  const h = () => Dt(i, y, M(_(), n.key, "fleet").row, c), p = e.grant ? h() : void 0;
  let d = p?.managed;
  if (!p && c.length)
    try {
      d = h().managed;
    } catch {
    }
  if (!e["dry-run"])
    try {
      await Nt(n.row, a, o, p, h, t);
    } catch (w) {
      throw p ? Error("Send incomplete. Check Sharing before retrying. Access may have been saved. " + String(w)) : w;
    }
  return {
    id: i.app.id,
    fleet: n.key,
    recipient: n.label,
    delivery: y,
    link: m,
    packageBytes: t?.blob?.size,
    resources: be(s),
    managed: d,
    grants: p?.scopes.filter((w) => !w.existing) ?? [],
    sent: !e["dry-run"]
  };
}
function q(i) {
  return i.ready && !i.error && !K.locked && i.policy === K.policy && i.securityScope === (v.fleetNetworkId ?? "");
}
function Re(i) {
  return Ut(JSON.stringify([
    Y(i, v.fleetNetworkId, v.localId),
    i.mode,
    i.app.version,
    i.app.page
  ]));
}
const ee = () => new Promise((i) => setTimeout(i, 50));
async function Ue(i, e, r, n) {
  await xt();
  for (let f = 0; f < 160 && n() && !R(i); f++) await ee();
  const l = R(i);
  if (!n() || !l) throw Error("Check the open game and its save prompts.");
  if (!r && ["show", "turns", "invite", "host", "join", "match", "nearby", "local", "browse", "offline-host", "offline-join"].includes(e.action ?? ""))
    for (let f = 0; f < 160; f++) {
      if (!n() || R(i) !== l) throw Error("Reopen the current game.");
      const u = l({ action: "status" }, !0);
      if (u.decision === "recent-room") throw Error("Choose rejoin or solo for the recent room first.");
      if (u.decision) throw Error("Resolve the " + u.decision + " prompt before starting multiplayer.");
      if (u.ready) break;
      if (f === 159) throw Error("Wait for the game to load and choose a save if needed.");
      await ee();
    }
  if (!n() || R(i) !== l) throw Error("The open game changed.");
  return l(e, r);
}
async function te(i, e, r, n, l) {
  if (!l()) throw Error("The installed game changed.");
  const f = await Se(i, { op: "room", id: e.app.id, scope: Re(e), request: r, preview: n });
  if (!l()) throw Error("The game changed. Check status before retrying.");
  return f;
}
async function Lt(i, e) {
  if (Date.now() > e.expires || K.locked) throw Error("Unlock AMS and retry.");
  if (e.op === "refresh") return xe(!1);
  if (e.op !== "room" || v.appWindow !== "userApp") throw Error("Wrong window.");
  for (let l = 0; l < 160 && !K.locked && (!i.ready || !v.taskLocation.selected); l++) await ee();
  const r = i.installed.find((l) => l.app.id === e.id), n = () => v.backendConnected && q(i) && v.taskLocation.selected === e.id && !!r && i.installed.includes(r);
  if (!n() || !r?.app.page?.multiplayer || Re(r) !== e.scope)
    throw Error("The open game or fleet changed. Check the current installation.");
  return Ue(r, e.request, e.preview, n);
}
async function Ht(i) {
  const e = new ue();
  e.onmessage = async ({ id: r, request: n }) => {
    let l;
    try {
      l = { ok: !0, result: await Lt(i, n) };
    } catch (f) {
      l = { ok: !1, error: f instanceof Error ? f.message : String(f) };
    }
    await T("finish_window_command", { id: r, reply: l }).catch(() => console.warn("Expired window request"));
  }, await T("connect_window_commands", { channel: e });
}
async function Ft(i, e) {
  if (!q(i)) throw Error("Unlock AMS and wait for the current fleet to finish loading.");
  const r = e["dry-run"] === !0, { op: n } = e, l = v.fleetNetworkId, f = v.localId, u = () => q(i) && l === v.fleetNetworkId && f === v.localId, m = (a) => i.installed.find((t) => t.app.id === a);
  if (n === "live" && e.id === void 0) {
    if (e.action || e.session || e.data) throw Error("Choose an app ID for a live action.");
    const a = await Pt(i.installed), t = await Promise.all(a.map(async (o) => {
      const { id: c, name: h, version: p } = o.app, d = () => u() && m(c) === o;
      try {
        const w = await j(Y(o, l, f), { action: "status" }, d, 850);
        return { id: c, name: h, version: p, state: w.state, permission: w.permission, actions: w.actions };
      } catch {
        return { id: c, name: h, version: p, state: "unavailable", actions: [] };
      }
    }));
    if (!u() || a.some((o) => m(o.app.id) !== o)) throw Error("The app or fleet changed.");
    return t;
  }
  if (n === "window" || n === "launch" && e.id?.startsWith("builtin:")) {
    if (e.link || e.connect) throw Error("Use apps launch with a custom app for links or connections.");
    return Bt(n === "window" ? e : { id: e.id, action: "open", "dry-run": r }, i.installed, u, async (a) => {
      const t = m(a);
      if (!t) throw Error("Choose an installed app.");
      if (r) return X(t, i, !1);
      const o = await le(
        i,
        t,
        P,
        void 0,
        { current: () => u() && m(a) === t, connect: !1 }
      );
      if (!o) throw Error("Check the app’s device requirements.");
      return { id: a, action: "open", launched: o };
    });
  }
  if (n === "storage") {
    if (e.clean && e["limit-mib"] !== void 0) throw Error("Choose either --clean or --limit-mib.");
    const a = Number(e["limit-mib"]);
    if (e["limit-mib"] !== void 0 && (!Number.isSafeInteger(a * ne) || !Number.isSafeInteger(a) || a < 1))
      throw Error("Enter a positive whole number of MiB.");
    if ((e.clean || a) && !r && !e.yes)
      throw Error("Review storage with --dry-run and confirm with --yes.");
    return a && !r && Be(a), {
      ...await ze(!!e.clean && !r),
      targetMiB: a || void 0,
      clean: !!e.clean
    };
  }
  if (e.bundleInput) {
    const { path: a, size: t } = e.bundleInput;
    await Le(t);
    const o = await Fe(a, t);
    if (!o || !u()) throw Error("Package unavailable.");
    if (await We(o, F) !== e.package || !u()) throw Error("The app changed. Review it again.");
  } else if (e.package) {
    const a = F(e.package).app.page?.bundle;
    if (a) {
      const t = (n === "edit" || n === "update") && m(e.id)?.app.page?.bundle;
      if (!t || t.sha256 !== a.sha256 || t.bytes !== a.bytes || t.unpacked !== a.unpacked || t.files !== a.files)
        throw Error("Supply the complete .amsapp file for new or changed content.");
    }
  }
  if (n === "widget" || n === "library" || n === "hide" || n === "show") {
    const a = [
      ...Je.map((d) => ({ key: d, id: "builtin:" + d, name: Ke[d], source: "builtin" })),
      ...i.installed.map((d) => ({
        key: He(d),
        id: d.app.id,
        name: d.app.name,
        source: d.source,
        version: d.app.version
      }))
    ], t = (d) => d.source === "builtin" ? he(d.key) : L(d.id), o = (d) => {
      const { key: w, ...S } = d, k = i.installed.find((x) => x.app.id === S.id), E = k && oe(k) ? wt(k) ? "on" : "off" : void 0, D = (i.widgets ?? []).filter((x) => x.pin.key === t(d)).map(({ id: x, size: I, page: z, column: De, row: Me }) => ({ id: x, size: I, page: z, column: De, row: Me, ...E ? { snapshot: E } : {} }));
      return { ...S, hidden: i.hidden.has(w), quickLaunch: i.shortcuts.includes(w), widgets: D };
    };
    if (n === "library") return a.map(o);
    const c = a.find((d) => d.id === e.id);
    if (!c) throw Error("Unknown app. Use an ID from apps library.");
    if (n === "widget") {
      const d = t(c), w = i.installed.find((I) => I.app.id === c.id);
      if (e.snapshot !== void 0) {
        if (e.snapshot !== "on" && e.snapshot !== "off") throw Error("Use --snapshot on or off.");
        if (!w || !oe(w)) throw Error("Snapshots require a web app widget.");
      }
      const S = mt.map(
        (I, z) => ({
          id: "slot-" + z,
          pin: { key: I, title: I },
          size: "small",
          page: 0,
          row: 0,
          column: z * 2
        })
      ), k = i.widgets ?? S, E = k.find((I) => I.pin.key === d), D = e.size ?? E?.size ?? "small";
      if (D !== "small" && D !== "large") throw Error("Use --size small or large.");
      const x = {
        id: E?.id ?? crypto.randomUUID(),
        size: D,
        pin: { key: d, title: c.name, pinned: !0 },
        page: E?.page ?? 0,
        row: E?.row ?? 2,
        column: E?.column ?? 0
      };
      if (!r) {
        if (await i.saveWidgets([x, ...k.filter((I) => I !== E)], S), !u() || !o(c).widgets.some((I) => I.id === x.id && I.size === D))
          throw Error("Widget changed. Check apps library before retrying.");
        if (w && e.snapshot !== void 0) {
          if (!i.installed.includes(w)) throw Error("App changed. Check apps library before retrying.");
          await je(Ge(w), e.snapshot === "on");
        }
      }
      return e.snapshot === void 0 ? x : { ...x, snapshot: e.snapshot };
    }
    const h = o(c), p = n === "hide";
    if (!r && h.hidden !== p && (await i.showOnHome(c.key, !p), !u() || o(c).hidden !== p))
      throw Error("Home changed. Check apps library.");
    return { ...o(c), targetHidden: p, clearsQuickLaunch: p && h.quickLaunch };
  }
  if (n === "list") return i.installed.map((a) => {
    const { id: t, name: o, version: c, view: h, visibility: p } = a.app;
    return {
      id: t,
      name: o,
      version: c,
      view: h,
      visibility: p ?? "private",
      tags: a.app.tags ?? [],
      source: a.source,
      delivery: B(a),
      multiplayer: !!a.app.page?.multiplayer,
      players: a.app.page?.multiplayer ? a.app.page.players ?? 8 : void 0,
      ...a.app.page?.dropIn ? { dropIn: !0 } : {}
    };
  });
  if (n === "resources") return Te();
  if (n === "fleets") return _().map(({ key: a, label: t, verified: o, row: c }) => ({ key: a, label: t, verified: o, online: c.peers.some((h) => h.online) }));
  if (n === "inbox") {
    const a = e.before === void 0 ? void 0 : Number(e.before);
    if (a !== void 0 && (!Number.isSafeInteger(a) || a <= 0)) throw Error("Invalid inbox cursor.");
    const { items: t, before: o } = await Ae(a);
    if (!u()) throw Error("The current fleet changed.");
    return { items: t.map(({ hit: c, ...h }) => h), before: o };
  }
  let y;
  if (n === "catalog") {
    const a = e.action ?? "browse";
    if (e.domain || e.request?.startsWith("domain-")) {
      const { domainCommand: t } = await import("./domain-commands-vp9zQ2Hv.js");
      return t(i, e, u);
    }
    if (a === "alerts" && e.mode !== void 0) {
      if (e.mode !== "on" && e.mode !== "off") throw Error("Choose on or off.");
      const t = e.mode === "on";
      if (!r) {
        if (!e.yes) throw Error("Confirm changing App Library notifications with --yes.");
        if (await A.set("apps", t), A.error) throw Error(A.error);
      }
      return { action: a, enabled: t };
    }
    if (a === "alerts" || a === "read") {
      const t = await A.appHistory();
      if (!u()) throw Error("The current fleet changed.");
      if (a === "read") {
        const o = t.find((c) => String(c.id) === e.request);
        if (!o) throw Error("Choose an alert ID from catalog --action alerts.");
        if (!r) {
          if (!e.yes) throw Error("Confirm marking the notification read with --yes.");
          await A.change({ action: "read", id: o.id });
        }
        return { action: a, alert: String(o.id), event: o.appEvent };
      }
      return {
        enabled: A.prefs.apps,
        banners: A.prefs.enabled,
        updates: b.updateCount,
        historyUnavailable: A.storageError,
        items: t.map((o) => ({
          alert: String(o.id),
          event: o.appEvent,
          at: o.at,
          read: !!o.read,
          title: o.title,
          body: o.body,
          request: b.requests.find((c) => c.ref === o.appRef)?.id ?? b.jobs.find((c) => c.ref === o.appRef)?.nonce
        }))
      };
    }
    if (a === "preview")
      return {
        title: Qe(v.fleetName),
        own: !0,
        apps: Ve(i.installed).map(({ icon: t, ...o }) => o)
      };
    if (a === "browse" || a === "updates") {
      b.scan();
      const t = Date.now() + 6200;
      for (; b.scanning && u() && Date.now() < t; ) await new Promise((d) => setTimeout(d, 80));
      if (!u()) throw Error("The current fleet changed.");
      const o = b.fleets.filter((d) => !e.fleet || e.fleet === d.thread).map((d) => ({
        fleet: d.thread,
        title: d.title,
        apps: d.apps.filter((w) => a === "browse" || w.availability.state === "update").map(({ item: { icon: w, ...S }, availability: k }) => ({ ...S, availability: k }))
      })).filter((d) => d.apps.length);
      if (a !== "updates" || e.fleet) return o;
      const { updates: c, pinKey: h } = await import("./browser-app.svelte-CGqSr-_J.js").then((d) => d.be), p = await c(i);
      if (!u()) throw Error("The current fleet changed.");
      return [...o, ...p.offers.map(({ page: d, item: w }) => ({
        library: h(d.pin.url),
        title: d.pin.title,
        url: d.pin.url,
        path: d.path,
        apps: [{ ...w, icon: void 0, availability: { state: "update" } }]
      }))];
    }
    if (a === "status") return {
      requests: b.requests.map((t) => ({ request: t.id, fleet: t.thread, title: t.title, id: t.record.app.id, version: t.record.app.version })),
      downloads: b.jobs.map((t) => ({
        request: t.nonce,
        fleet: t.thread,
        title: t.title,
        id: t.item.id,
        version: t.item.version,
        state: t.state,
        bytes: t.done,
        total: t.size,
        error: t.error,
        availability: t.availability
      }))
    };
    if (a === "get" || a === "request") {
      const t = b.fleets.find((c) => c.thread === e.fleet)?.apps.find((c) => c.item.id === e.id);
      if (!t || t.item.visibility === "public" != (a === "get"))
        throw Error("Browse first. Use get for public apps and request for apps that need approval.");
      if (t.availability.state !== "available" && t.availability.state !== "update")
        throw Error("No compatible update from this source. Check catalog --action updates.");
      const o = { action: a, fleet: t.thread, id: t.item.id, version: t.item.version, grants: [], availability: t.availability };
      if (r) return o;
      if (!e.yes) throw Error("Confirm the download or request with --yes.");
      return { ...o, request: b.request(t) };
    }
    if (a === "retry" || a === "dismiss") {
      const t = b.jobs.find((h) => h.nonce === e.request);
      if (!t) throw Error("Choose a download from catalog --action status.");
      const o = a === "retry" ? b.retryOffer(t.nonce) : void 0, c = { action: a, fleet: t.thread, id: t.item.id, version: t.item.version, state: t.state, visibility: t.item.visibility };
      if (r) return c;
      if (!e.yes) throw Error("Confirm the download action with --yes.");
      return o ? { ...c, request: b.request(o) } : (b.dismiss(t.nonce), { ...c, dismissed: !0 });
    }
    if (a === "approve" || a === "decline") {
      const t = b.requests.find((c) => c.id === e.request);
      if (!t) throw Error("Check the pending requests with catalog --action status.");
      const o = { action: a, fleet: t.thread, title: t.title, id: t.record.app.id, version: t.record.app.version, grants: [] };
      if (r) return o;
      if (!e.yes) throw Error("Confirm the decision with --yes.");
      return await b.decide(t, a === "approve"), { ...o, answered: !0 };
    }
    if (a !== "install") throw Error("Unknown catalog action.");
    y = b.review(e.request ?? "");
  }
  if (n === "validate" || n === "install" || n === "create" || n === "receive" || y) {
    if (!y && n !== "receive" && !e.package) throw Error("Missing package.");
    const { audience: a, link: t, ...o } = y ? { ...y, link: void 0, audience: void 0 } : n === "receive" ? (await fe(e.id ?? "")).entry : n === "create" ? { ...Q(e.package, void 0, e), link: void 0, audience: void 0 } : F(e.package);
    if (!u()) throw Error("The current fleet changed.");
    let c = V(o, e);
    const h = c.app.id, p = n === "receive" || n === "install" || y ? m(h) : void 0;
    if (n === "receive" || p || y) {
      if (p && G(p, c)) {
        if (!r && e.yes) {
          await re(p);
          const E = m(h);
          if (!u() || !E || !G(E, c))
            throw Error("Installation changed. Inspect the app before retrying.");
        }
        return { ...U(p, i), installed: !0, link: t };
      }
      if (p) {
        if (e.service || e.folder || e["extra-service"] || e.drive)
          throw Error("Update first, then use apps bind to change connections.");
        c = Xe(p, c);
      }
      if (!r && !e.yes) throw Error("Review with --dry-run, then confirm with --yes.");
    }
    if (n === "validate") return { ...U(c, i), link: t, installed: !!m(h) };
    if (new TextEncoder().encode(JSON.stringify(c)).length - Ye(c.app) > Ze)
      throw Error("This setup is too large. Include fewer companion apps.");
    const { changes: d } = i.planInstall(c, [], p), w = p ? {
      from: p.app.version,
      to: c.app.version,
      replacesEdits: !!p.customizedFrom,
      senderVerified: !!p.receivedFrom
    } : void 0;
    if (r) return { ...U(c, i), link: t, installing: d.map((E) => E.id), update: w };
    const S = await i.install(c, [], p), k = m(h);
    if (!u() || !k || k.instance !== S)
      throw Error("Installation changed. Inspect the app before retrying.");
    return y && (b.dismiss(e.request), v.toast("ok", k.app.name + (w ? " updated to v" + k.app.version : " installed"))), { ...U(k, i), installed: !0, link: t, update: w };
  }
  if (n === "room" && e.action === "decline" && e.request?.includes(":")) {
    const { line: a, thread: t } = await Ne(e.request), o = a.attachment ? me(a.text) : void 0, c = a.attachment ? void 0 : ge(a.text), h = o?.room ?? (c && se(c.app, c.link)), p = o ?? c;
    if (!u() || !p || !h || p.app.id !== e.id || t.kind !== "fleet" || t.key === "own" || !ve(p, a.author, C.ownDevices, !1)) throw Error("Choose a direct game invitation from apps inbox.");
    const d = { action: "decline", id: p.app.id, thread: t.key, author: a.author };
    if (r) return d;
    if (!e.yes) throw Error("Confirm declining the invitation with --yes.");
    return { ...d, declined: !0, notified: await $e(a, p.app.id, h) };
  }
  const s = m(e.id);
  if (!s) throw Error("Unknown app ID. Run apps list.");
  const g = () => u() && m(e.id) === s;
  if (n === "live") {
    if (!s.app.page) throw Error("Choose a self-contained app.");
    const a = Y(s, l, f), t = e.action ?? "status";
    if (r) {
      const { permission: o } = await j(a, { action: "status" }, g);
      return {
        id: e.id,
        action: t,
        permission: o,
        requiresApproval: t === "connect" && o === "ask"
      };
    }
    return j(a, {
      action: t,
      session: e.session,
      data: typeof e.data == "string" ? e.data : void 0
    }, g);
  }
  if (n === "data") {
    if (!s.app.page) throw Error("Select a self-contained app.");
    const a = i.data(s, l, f), t = String(e.action ?? "status"), o = await a.status(t === "status");
    if (t === "status") return o;
    const c = e.path;
    c !== void 0 && qe(c);
    const h = o.files.find((d) => d.path === c);
    if (["remove", "export"].includes(t) && !h) throw Error("Choose an existing path from apps data ID.");
    if (t === "import" && (!c || !Number.isSafeInteger(e.bytes) || e.bytes < 0)) throw Error("Supply a file and path.");
    if (t === "sync" && (!o.available || !["on", "off"].includes(e.mode ?? "") || e.use && (e.mode !== "on" || !o.conflicts.flat().some((d) => d.id === e.use))))
      throw Error("Review the fleet and available versions with apps data ID.");
    const p = e["limit-mib"] === "auto" ? null : Number(e["limit-mib"]);
    if (t === "quota" && p !== null && (!Number.isInteger(p) || p < 1 || p * ne < o.used))
      throw Error("Choose a positive limit above current usage, or auto.");
    if (!["quota", "sync", "cache", "import", "export", "remove"].includes(t)) throw Error("Unknown data operation.");
    if (r) return {
      ...o,
      action: t,
      path: c,
      requestedMiB: t === "quota" ? p : void 0,
      mode: e.mode,
      use: e.use,
      incoming: e.bytes,
      replacing: t === "import" && !!h
    };
    if (!g() || !e.yes) throw Error("Review with --dry-run and confirm with --yes.");
    if (t === "quota" && await a.quota(p), t === "sync" && await a.sync(e.mode === "on", e.use), t === "cache" && (await a.sync(), await a.cache(c)), t === "remove" && await a.request({ action: t, path: c, expected: h.revision }), t === "import") {
      if (!e.inputPath) throw Error("Missing input file.");
      await a.request({ action: "write", path: c, expected: h?.revision }, {
        size: e.bytes,
        part: async (d) => new Blob([await T("app_package_read", {
          path: e.inputPath,
          offset: d + 8,
          size: e.bytes + 8
        })])
      });
    }
    if (t === "export") {
      if (!e.withFile) throw Error("Supply --out FILE.");
      const d = await a.request({ action: "read", path: c, expected: h.revision });
      if (!(d instanceof Blob)) throw Error("File unavailable.");
      const { token: w } = await ce(d);
      if (!g())
        throw await pe(w), Error("App changed.");
      return { path: c, bytes: d.size, __stage: w };
    }
    if ((t === "import" || t === "remove") && await a.flush(), !g()) throw Error("App changed.");
    return a.status();
  }
  if (n === "sync") {
    if (!s.app.page) throw Error("Only self-contained apps can sync saved progress.");
    const a = i.progress(s, l, f), t = a.status();
    if (e.mode === void 0 && e.use === void 0) return t;
    if (!t.available) throw Error("Join a fleet before syncing progress.");
    if (e.mode !== "on" && e.mode !== "off") throw Error("Choose --mode on or off.");
    if (e.use !== void 0 && (e.mode !== "on" || !t.choices.some((o) => o.id === e.use)))
      throw Error("Check available saves with apps sync ID before selecting one.");
    if (r) return { ...t, requested: e.mode, use: e.use };
    if (e.yes !== !0) throw Error("Review sync with --dry-run and confirm with --yes.");
    if (await a.configure(e.mode === "on", e.use), !g()) throw Error("App changed. Check sync status again.");
    return a.status();
  }
  if (n === "cache") {
    const a = s.app.page?.bundle;
    if (!s.app.page) throw Error("Only self-contained pages use the app cache.");
    a && !r && await et(a);
    const t = a ? await tt(a) : { ready: !0, partialBytes: 0 };
    if (!g()) throw Error("The app changed.");
    return { bundle: a, inline: !a, ...t };
  }
  if (n === "inspect") return {
    ...await X(s, i),
    domain: (await import("./browser-app.svelte-CGqSr-_J.js").then((a) => a.be)).sourceOf(i, s),
    canMakeMine: at(s),
    newerOriginal: it(s, i.installed, b.fleets)
  };
  if (n === "make-mine") {
    if (!r && !e.yes) throw Error("Preview with --dry-run, then confirm with --yes.");
    const a = await i.createMine(s, e, !!r);
    if (!u()) throw Error("The current fleet changed.");
    return { ...U(a, i), installed: !r, grants: [] };
  }
  if (n === "export") {
    if (!B(s).includes("copy")) throw Error("This installation cannot be exported as a copy.");
    const a = ye(s, "copy").app;
    if (a.page?.bundle && !r) {
      if (!e.withFile) throw Error("Use --out FILE to export a complete app.");
      const { archive: t } = await nt(a.page.bundle), { token: o } = await ce(ot(JSON.stringify(a), t));
      if (!g())
        throw await pe(o), Error("App changed.");
      return { ...a, __stage: o };
    }
    return a;
  }
  if (n === "room") {
    if (!s.app.page?.multiplayer) throw Error("This app has no multiplayer room.");
    if (e = { ...e, guest: void 0, lobby: e.action === "host" }, e.action === "join" && e.request) {
      const { entry: t, line: o } = await fe(e.request), c = se(t.app, t.link);
      if (!g() || !o || !c || e.code || t.app.id !== s.app.id || !G(s, t))
        throw Error("Review and install the matching game with apps receive first.");
      if (r) return { action: "join", id: s.app.id, thread: o.thread, author: o.author, code: c };
      if (!e.yes) throw Error("Confirm joining the invitation with --yes.");
      if (await re(s), !g()) throw Error("The app changed. Review the invitation again.");
      e = { ...e, code: c, guest: o.thread === "own" ? void 0 : { thread: o.thread, author: o.author, code: c } };
    }
    if (e.action === "chats") {
      const t = rt(C.latest, C.ownDevices).cards;
      return de().map(({ key: o, title: c, kind: h }) => {
        const p = t.get(C.latest.find((w) => w.thread === o)?.id ?? ""), d = p && !p.conflict && st(s, p.move) ? {
          game: p.move.game,
          number: p.move.number,
          player: p.player,
          players: p.players,
          yourTurn: p.yourTurn,
          finished: p.move.done
        } : void 0;
        return { key: o, title: c, kind: h, latest: d };
      });
    }
    if (e.action === "invite" || e.action === "turns")
      if (e.action === "turns") {
        const t = de().find((o) => o.key === (e.group ?? e.fleet) && o.kind === (e.group ? "group" : "fleet"));
        if (!t) throw Error("Choose a conversation from apps room ID --action chats.");
        e = { ...e, fleet: t.key };
      } else {
        const t = M(_(), e.fleet ?? "", "fleet");
        if (e = { ...e, fleet: t.key }, ct(s, t.key), !r && !e.yes) throw Error("Confirm sending the invitation with --yes.");
        if (r && !R(s) && !await W(s.app.id)) return {
          action: "invite",
          id: s.app.id,
          thread: t.key,
          recipient: t.label,
          createsRoom: !0,
          included: !0,
          grants: [],
          sent: !1
        };
      }
    const a = await W(s.app.id);
    if (a) return te(a, s, e, r, g);
    if (!g()) throw Error("The app changed.");
    if (!R(s)) {
      const t = ["show", "invite", "turns", "browse", "nearby", "local", "offline-host", "offline-join"].includes(e.action ?? "") ? e.action : pt(e, void 0);
      if (t === "status" || r) return { action: t, status: "Offline", connected: 0 };
      await v.openTask(
        "userApp",
        void 0,
        s.app.id,
        N.get(L(s.app.id), "inline", s.app.desktop === "main-if-open")
      );
      const o = await W(s.app.id);
      if (o) return te(o, s, e, r, g);
    }
    return Ue(s, e, r, g);
  }
  if (n === "setup") {
    const a = J(s) && (s.app.setup?.launch ?? "client") === "client", t = !!s.binding || !!s.attachments?.services.length, o = !!s.attachments?.drives.length;
    if (!s.instance || !a && !t && !o)
      throw Error("This app has no local actions to set up.");
    if (dt(s.app) && !s.binding || (s.app.setup?.drives.length || s.app.setup?.services.length) && !s.attachments)
      throw Error("Bind the required connections before setting up launch.");
    const c = a ? await Ie({ subject: Z(s), action: "read" }) : void 0;
    if (!g()) throw Error("App changed. Inspect it again.");
    const h = [
      ...t ? ["Connect services"] : [],
      ...o ? ["Mount drives"] : [],
      ...a ? ["Launch chosen program"] : []
    ], p = { id: s.app.id, program: c, connections: be(s), actions: h, saved: !r };
    if (r) return p;
    if (!e.yes || a && !c) throw Error("Select the local program with apps program, then confirm setup with --yes.");
    if (s.app.client?.alternative && (N.set(L(s.app.id), "native", !0), N.error))
      throw Error(N.error);
    return N.setup(ke(s), t, o, a), p;
  }
  if (n === "program") {
    if (!J(s) || !s.instance) throw Error("This app has no installed desktop client.");
    if (!r && !e.yes) throw Error("Confirm the trusted program with --yes.");
    return { subject: Z(s) };
  }
  if (n === "share") return zt(s, e, g);
  if (n === "remove") {
    if (!r) {
      if (!e.yes) throw Error("Confirm fleet removal with --yes.");
      if (await i.remove(s.app.id), !u() || m(e.id)) throw Error("Removal could not be verified. Inspect the fleet.");
    }
    return { id: s.app.id, name: s.app.name, removed: !r, retained: ["data", "grants"] };
  }
  if (n === "bind" || n === "update" || n === "edit") {
    let a;
    if (n === "bind") a = V(s, e);
    else if (n === "edit") {
      const t = Q(e.package ?? "").app;
      if (t.id !== s.app.id || t.view !== s.app.view || t.client?.kind !== s.app.client?.kind || lt(t.version, s.app.version) <= 0)
        throw Error("Use the same app ID and type with a newer version.");
      if (s.source !== "own" && (s.source !== "copy" || t.visibility !== s.app.visibility))
        throw Error("Only independent copies can be edited. Keep their original visibility.");
      a = Ee(s, t), s.source === "copy" && (a = ie({ ...a, customizedFrom: s.customizedFrom ?? s.app.version }));
    } else a = Q(e.package ?? "", s);
    if (n !== "bind") {
      a = V(a, e);
      for (const { app: t } of a.app.setup?.apps ?? []) {
        if (s.source === "copy" && s.app.setup?.apps.some((c) => JSON.stringify(c.app) === JSON.stringify(t))) continue;
        const o = m(t.id);
        if (!o || !ft(o, a.app.visibility ?? "private") || ut([o], t) !== "installed")
          throw Error("Install and verify the companion first: " + t.name);
      }
    }
    if (!r && (n === "edit" ? await i.install(a, [], s) : await i.save(a), !u() || JSON.stringify(m(e.id)) !== JSON.stringify(a)))
      throw Error("App changed. Inspect it before retrying.");
    return { ...U(a, i), previous: s, saved: !r };
  }
  if (n === "launch") {
    if (e.link && !ht(e.link, s.app)) throw Error("Invalid app link.");
    if ("allow" in e) throw Error("Use apps setup for local actions and Sharing for resource access.");
    if (r) return { ...await X(s, i, !!e.connect), connect: !!e.connect };
    const a = await le(i, s, P, e.link, { current: g, connect: !!e.connect });
    if (!a) throw Error("Check the app’s device requirements.");
    return { id: s.app.id, launched: a };
  }
  throw Error("Unknown app command.");
}
async function jt(i) {
  const e = new ue();
  let r = !1;
  e.onmessage = async ({ id: n, expires: l, request: f }) => {
    let u;
    try {
      if (r || Date.now() > l || !v.backendConnected) throw Error("Desktop busy or offline. Retry shortly.");
      r = !0;
      try {
        const m = await Ft(i, f);
        u = { ok: !0, command: f.op, dryRun: f["dry-run"] === !0, result: m };
      } finally {
        r = !1;
      }
    } catch (m) {
      u = { ok: !1, error: m instanceof Error ? m.message : String(m) };
    }
    await T("finish_app_command", { id: n, reply: u }).catch(() => console.warn("App command expired"));
  }, await T("connect_app_commands", { channel: e });
}
export {
  Ft as appCommand,
  jt as connectAppCommands,
  Ht as connectWindowCommands,
  Lt as runWindowRequest
};

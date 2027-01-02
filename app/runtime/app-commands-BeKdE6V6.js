import { i as x, C as ue } from "./core-BGGCaPHL.js";
import { k as he, n as L, o as v, q as Pe, w as _e, x as we, y as Be, z as j, B as Y, M as oe, C as ze, D as Le, E as Fe, F as We, G as Je, H as F, I as Ke, J as He, K as je, L as ne, N as Ge, O as Ve, P as T, Q as b, R as Qe, S as Xe, T as G, U as re, b as Ye, V as Ze, W as $e, X as me, Y as ge, Z as se, _ as ve, $ as I, a0 as qe, a1 as et, a2 as ce, a3 as pe, a4 as tt, a5 as it, a6 as at, a7 as ot, a8 as ye, a9 as nt, aa as rt, ab as st, ac as de, ad as ct, ae as pt, af as N, ag as dt, ah as A, ai as J, aj as lt, ak as Z, al as be, am as ke, an as ft, ao as Ee, ap as ie, aq as ut, ar as ht, as as wt, at as le, au as K, av as mt, aw as gt, ax as vt, ay as yt, az as bt, aA as kt, aB as Et, aC as Ct, aD as $, aE as It, aF as St, aG as Ce, aH as xt, aI as Tt, aJ as At, aK as Nt, aL as Rt, aM as Ut, aN as Dt, aO as Mt, aP as Ot } from "./browser-app.svelte-CeA56s_3.js";
import { i as Pt, a as _t, l as Ie } from "./index--Y1QiNcF.js";
const H = () => Pt() && !_t(), O = (i) => i === "home" || i === "settings" ? "app:" + i : i;
function Bt() {
  if (v.settingsOpen) return "builtin:settings";
  const { page: i, selected: e } = v.taskLocation;
  return i === "userApp" ? O(e) : we(i) ? "builtin:" + i : void 0;
}
async function ae() {
  return (H() ? await x("desktop_windows", { action: "list" }) : [{ label: "main", app: "home" }]).map((e) => ({
    ...e,
    id: "window:" + e.label,
    app: e.label === "main" ? "home" : O(e.app ?? void 0),
    inline: e.label === "main" ? Bt() : void 0
  }));
}
async function W(i) {
  if (H())
    return (await ae()).find((e) => e.app === O(i) && e.label !== "main")?.label;
}
async function zt(i) {
  const e = new Set((await ae()).flatMap((r) => [r.inline, r.app]));
  return i.filter((r) => r.app.page && e.has(O(r.app.id)));
}
async function Se(i, e) {
  const r = await x(
    "route_window_command",
    { label: i, request: { ...e, expires: Date.now() + 5e3 } }
  );
  if (!r.ok) throw Error(r.error || "Check the target window.");
  return r.result;
}
async function xe(i) {
  return v.refreshing ? { refreshing: !0, alreadyRunning: !0 } : (await v.restartNetwork(i), { requested: !0, allWindows: i });
}
async function Lt(i, e, r, o) {
  const l = i["dry-run"] === !0, f = i.id, u = i.action ?? (f ? "status" : "list"), m = await ae();
  if (!r()) throw Error("The active desktop changed.");
  if (u === "list" && !f) return m;
  if (!f) throw Error("Choose an ID from apps library or apps window.");
  const y = f.startsWith("window:"), s = f === "settings" ? "builtin:settings" : f.startsWith("app:") ? O(f.slice(4)) : f, g = s.startsWith("builtin:") ? s.slice(8) : "", a = we(g) ? g : void 0, t = e.find((p) => O(p.app.id) === s);
  if (!y && !a && !t && s !== "home") throw Error("Unknown app. Check apps library.");
  const n = m.find((p) => y ? p.id === f : p.app === s) ?? m.find((p) => p.inline === s), c = n?.inline === s, h = { id: s, action: u, window: n?.id, inline: c, open: !!n };
  if (i.tab && !(a === "settings" && u === "open")) throw Error("Choose a Settings tab with window builtin:settings --action open.");
  if (u === "status") return { ...h, state: n };
  if (u === "settings") {
    if (!a && !t) throw Error("Choose an app ID for its settings.");
    const p = a ? he(a) : L(t.app.id);
    return l || await v.openSettings("apps", void 0, p), { id: s, action: u, selected: p, requested: !l };
  }
  if (u === "open") {
    if (y) throw Error("Use focus for an existing window.");
    const p = i.tab === "storage" ? "files" : i.tab, d = Be.find((w) => w === p);
    if (p && !d) throw Error("Unknown Settings tab. Check apps window --help.");
    if (l) {
      if (!n && t) return o(t.app.id);
    } else {
      if (a === "settings" && d) await v.openSettings(d);
      else if (s === "home") await v.openTask("home");
      else if (!n)
        if (a) await v.openTask(a);
        else return o(t.app.id);
      H() && n && await x("desktop_windows", { label: n.label, action: "focus" });
    }
    return { ...h, tab: i.tab, requested: !l };
  }
  if (!n) throw Error("Window is not open. Check apps window.");
  if (!["refresh", "focus", "minimize", "maximize", "fullscreen", "restore", "close"].includes(u))
    throw Error("Unknown window action.");
  if (l) return h;
  if (u === "close" && !i.yes) throw Error("Preview close with --dry-run or confirm with --yes.");
  if (u === "refresh")
    return n.label !== "main" ? { ...h, ...await Se(n.label, { op: "refresh" }) } : { ...h, ...await xe(s === "home" || !v.settingsOpen && Pe(v.taskLocation.page)) };
  if (u === "close" && c)
    return a === "settings" ? v.settingsOpen = !1 : (!t || !await _e(t)) && v.backFromApp(), { ...h, requested: !0 };
  if (!H()) throw Error("Native window controls need AMS desktop.");
  return await x("desktop_windows", { label: n.label, action: u }), { ...h, requested: !0 };
}
const _ = () => Dt([]), B = (i) => yt(i, (e) => v.isMyDevice(e));
function Te() {
  return { services: bt(_()).flatMap((e) => {
    const r = kt(e);
    return r ? [{ key: r.host + ":" + r.site, label: e.title, detail: e.detail, ref: r }] : [];
  }), folders: Et() };
}
function P() {
  return Ct().filter((i) => i.kind === "fleet" && i.key !== "own").map((i) => ({ key: i.key, label: i.title, verified: !!$(i), row: i }));
}
async function Ae(i) {
  if (!I.supportsChanges) throw Error("Chat search is unavailable. Check the desktop and node versions.");
  const e = await I.search("AMS app", !1, void 0, i);
  return { items: e.flatMap((o) => {
    const l = I.threads.find((f) => f.key === o.thread);
    return !l || l.inactive || I.prefs[o.thread]?.block === "1" || I.ownDevices.has(o.author) || !o.text.startsWith("AMS app · ") ? [] : [{
      key: o.seq + ":" + o.id,
      name: o.text.split(`
`, 1)[0].slice(10),
      from: l.title,
      author: o.author,
      at: o.at,
      hit: o
    }];
  }), before: e.length === 40 ? e[e.length - 1].seq : void 0 };
}
async function Ne(i) {
  const e = Number(i.split(":")[0]);
  if (!Number.isSafeInteger(e) || e <= 0) throw Error("Use a card key from apps inbox.");
  const r = (await Ae(e + 1)).items.find((f) => f.key === i), o = r && await I.originalMessage(r.hit), l = o && I.threads.find((f) => f.key === o.thread);
  if (!o || !l || l.inactive || I.prefs[l.key]?.block === "1" || I.ownDevices.has(o.author))
    throw Error("The original invitation is unavailable.");
  return { line: o, thread: l };
}
async function fe(i) {
  const { line: e, thread: r } = await Ne(i);
  if (me(e.text))
    return { entry: { ...(await It(e)).entry, receivedFrom: e.author }, line: e };
  const o = !e.attachment && ge(e.text);
  if (!o || !ve(o, e.author, I.ownDevices, r.kind === "group"))
    throw Error("The original invitation is unavailable or addressed to another fleet.");
  return { entry: { ...o, receivedFrom: e.author }, line: e };
}
function M(i, e, r) {
  const o = i.find((f) => f.key === e);
  if (o) return o;
  const l = i.filter((f) => f.label.toLowerCase() === e.toLowerCase());
  if (l.length !== 1) throw Error((l.length ? "Ambiguous " : "Unknown ") + r + ". Use an exact key from apps " + (r === "fleet" ? "fleets" : "resources") + ".");
  return l[0];
}
function V(i, e) {
  const { service: r, folder: o, "extra-service": l, drive: f } = e;
  if (o && e["clear-folder"]) throw Error("Choose a folder or clear its shortcut.");
  if (!r && !o && !l && !f && !e["clear-folder"]) {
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
    folder: e["clear-folder"] ? void 0 : o ? y(o) : i.folder,
    attachments: s
  });
}
function Q(i, e, r) {
  if (JSON.parse(i)?.format !== "ams.app/v1") throw Error("Expected an original ams.app/v1 definition.");
  const { app: o, mode: l } = F(i);
  if (!e) {
    const f = r ? {
      ...o,
      visibility: r.visibility ?? o.visibility ?? St,
      desktop: r.desktop ?? o.desktop
    } : o;
    return ie({ app: f, mode: l, source: "own" });
  }
  if (e.app.id !== o.id || e.source !== "own")
    throw Error("Update requires your own original with the same ID.");
  return Ee(e, o);
}
function U(i, e) {
  const r = ke(i), o = {
    launch: A.get(r, "launch", !1),
    map: A.get(r, "map", !1),
    mount: A.get(r, "mount", !1)
  }, l = _();
  return {
    record: i,
    access: Tt(i),
    delivery: B(i),
    setup: o,
    steps: xt(i, l, e.installed),
    issues: Ce(i, l, o.map, e.installed)
  };
}
async function X(i, e, r = !1) {
  const o = U(i, e), l = J(i) ? await Ie({ subject: Z(i), action: "read" }) : void 0;
  return r && (o.issues = Ce(i, _(), !0, e.installed)), J(i) && !l && (i.app.setup?.launch ?? "client") === "client" && o.issues.push("Choose a program on this device"), { ...o, program: l };
}
async function Ft(i, e, r) {
  if (!e.fleet || !["use-mine", "run-their-own", "join-me"].includes(e.mode ?? ""))
    throw Error("Choose a fleet and sharing mode.");
  const o = M(P(), e.fleet, "fleet"), l = e.mode === "join-me", f = l ? await W(i.app.id) : void 0, u = (w, S) => f ? te(f, i, w, S, r) : N(i)?.(w, S), m = l ? (await u({ action: "status" }, !0))?.link : void 0;
  if (l && (!i.app.page?.multiplayer || !m)) throw Error("Host a live app room before inviting a player.");
  const y = B(i).find((w) => w === "copy" === (l || e.mode === "run-their-own"));
  if (!y) throw Error("Sharing mode unavailable. Check the app’s origin, visibility and connections.");
  if (e.grant && (y === "copy" || !e["dry-run"] && !e.yes))
    throw Error("Only a confirmed service invitation can grant access.");
  if (l) {
    if (!f && !N(i) || !r()) throw Error("Host the game again.");
    const w = await u({ action: "invite", fleet: o.key, yes: !0 }, !!e["dry-run"]);
    return {
      id: i.app.id,
      fleet: o.key,
      recipient: o.label,
      delivery: y,
      link: m,
      packageBytes: w.packageBytes,
      resources: [],
      grants: [],
      sent: w.sent
    };
  }
  const s = ye(i, y), g = i.app.visibility === "public" ? void 0 : $(o.row);
  if (i.app.visibility !== "public" && !g) throw Error("Private apps need a verified fleet chat.");
  const { text: a, file: t } = await Nt(s, g), n = () => {
    if (!r() || !B(i).includes(y)) return !1;
    const w = M(P(), e.fleet, "fleet");
    return w.key === o.key && w.label === o.label && (!g || JSON.stringify($(w.row)) === JSON.stringify(g));
  };
  if (!n()) throw Error("The invitation changed. Review again.");
  const c = y !== "copy" ? await Rt() : [];
  if (!n()) throw Error("The invitation changed. Review again.");
  const h = () => Ot(i, y, M(P(), o.key, "fleet").row, c), p = e.grant ? h() : void 0;
  let d = p?.managed;
  if (!p && c.length)
    try {
      d = h().managed;
    } catch {
    }
  if (!e["dry-run"])
    try {
      await Ut(o.row, a, n, p, h, t);
    } catch (w) {
      throw p ? Error("Send incomplete. Check Sharing before retrying. Access may have been saved. " + String(w)) : w;
    }
  return {
    id: i.app.id,
    fleet: o.key,
    recipient: o.label,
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
  return Mt(JSON.stringify([
    Y(i, v.fleetNetworkId, v.localId),
    i.mode,
    i.app.version,
    i.app.page
  ]));
}
const ee = () => new Promise((i) => setTimeout(i, 50));
async function Ue(i, e, r, o) {
  await At();
  for (let f = 0; f < 160 && o() && !N(i); f++) await ee();
  const l = N(i);
  if (!o() || !l) throw Error("Check the open game and its save prompts.");
  if (!r && ["show", "turns", "invite", "host", "join", "match", "nearby", "local", "browse", "offline-host", "offline-join"].includes(e.action ?? ""))
    for (let f = 0; f < 160; f++) {
      if (!o() || N(i) !== l) throw Error("Reopen the current game.");
      const u = l({ action: "status" }, !0);
      if (u.decision === "recent-room") throw Error("Choose rejoin or solo for the recent room first.");
      if (u.decision) throw Error("Resolve the " + u.decision + " prompt before starting multiplayer.");
      if (u.ready) break;
      if (f === 159) throw Error("Wait for the game to load and choose a save if needed.");
      await ee();
    }
  if (!o() || N(i) !== l) throw Error("The open game changed.");
  return l(e, r);
}
async function te(i, e, r, o, l) {
  if (!l()) throw Error("The installed game changed.");
  const f = await Se(i, { op: "room", id: e.app.id, scope: Re(e), request: r, preview: o });
  if (!l()) throw Error("The game changed. Check status before retrying.");
  return f;
}
async function Wt(i, e) {
  if (Date.now() > e.expires || K.locked) throw Error("Unlock AMS and retry.");
  if (e.op === "refresh") return xe(!1);
  if (e.op !== "room" || v.appWindow !== "userApp") throw Error("Wrong window.");
  for (let l = 0; l < 160 && !K.locked && (!i.ready || !v.taskLocation.selected); l++) await ee();
  const r = i.installed.find((l) => l.app.id === e.id), o = () => v.backendConnected && q(i) && v.taskLocation.selected === e.id && !!r && i.installed.includes(r);
  if (!o() || !r?.app.page?.multiplayer || Re(r) !== e.scope)
    throw Error("The open game or fleet changed. Check the current installation.");
  return Ue(r, e.request, e.preview, o);
}
async function Gt(i) {
  const e = new ue();
  e.onmessage = async ({ id: r, request: o }) => {
    let l;
    try {
      l = { ok: !0, result: await Wt(i, o) };
    } catch (f) {
      l = { ok: !1, error: f instanceof Error ? f.message : String(f) };
    }
    await x("finish_window_command", { id: r, reply: l }).catch(() => console.warn("Expired window request"));
  }, await x("connect_window_commands", { channel: e });
}
async function Jt(i, e) {
  if (!q(i)) throw Error("Unlock AMS and wait for the current fleet to finish loading.");
  const r = e["dry-run"] === !0, { op: o } = e, l = v.fleetNetworkId, f = v.localId, u = () => q(i) && l === v.fleetNetworkId && f === v.localId, m = (a) => i.installed.find((t) => t.app.id === a);
  if (o === "live" && e.id === void 0) {
    if (e.action || e.session || e.data) throw Error("Choose an app ID for a live action.");
    const a = await zt(i.installed), t = await Promise.all(a.map(async (n) => {
      const { id: c, name: h, version: p } = n.app, d = () => u() && m(c) === n;
      try {
        const w = await j(Y(n, l, f), { action: "status" }, d, 850);
        return { id: c, name: h, version: p, state: w.state, permission: w.permission, actions: w.actions };
      } catch {
        return { id: c, name: h, version: p, state: "unavailable", actions: [] };
      }
    }));
    if (!u() || a.some((n) => m(n.app.id) !== n)) throw Error("The app or fleet changed.");
    return t;
  }
  if (o === "window" || o === "launch" && e.id?.startsWith("builtin:")) {
    if (e.link || e.connect) throw Error("Use apps launch with a custom app for links or connections.");
    return Lt(o === "window" ? e : { id: e.id, action: "open", "dry-run": r }, i.installed, u, async (a) => {
      const t = m(a);
      if (!t) throw Error("Choose an installed app.");
      if (r) return X(t, i, !1);
      const n = await le(
        i,
        t,
        _,
        void 0,
        { current: () => u() && m(a) === t, connect: !1 }
      );
      if (!n) throw Error("Check the app’s device requirements.");
      return { id: a, action: "open", launched: n };
    });
  }
  if (o === "storage") {
    if (e.clean && e["limit-mib"] !== void 0) throw Error("Choose either --clean or --limit-mib.");
    const a = Number(e["limit-mib"]);
    if (e["limit-mib"] !== void 0 && (!Number.isSafeInteger(a * oe) || !Number.isSafeInteger(a) || a < 1))
      throw Error("Enter a positive whole number of MiB.");
    if ((e.clean || a) && !r && !e.yes)
      throw Error("Review storage with --dry-run and confirm with --yes.");
    return a && !r && ze(a), {
      ...await Le(!!e.clean && !r),
      targetMiB: a || void 0,
      clean: !!e.clean
    };
  }
  if (e.bundleInput) {
    const { path: a, size: t } = e.bundleInput;
    await Fe(t);
    const n = await We(a, t);
    if (!n || !u()) throw Error("Package unavailable.");
    if (await Je(n, F) !== e.package || !u()) throw Error("The app changed. Review it again.");
  } else if (e.package) {
    const a = F(e.package).app.page?.bundle;
    if (a) {
      const t = (o === "edit" || o === "update") && m(e.id)?.app.page?.bundle;
      if (!t || t.sha256 !== a.sha256 || t.bytes !== a.bytes || t.unpacked !== a.unpacked || t.files !== a.files)
        throw Error("Supply the complete .amsapp file for new or changed content.");
    }
  }
  if (o === "widget" || o === "library" || o === "hide" || o === "show") {
    const a = [
      ...Ke.map((d) => ({ key: d, id: "builtin:" + d, name: He[d], source: "builtin" })),
      ...i.installed.map((d) => ({
        key: je(d),
        id: d.app.id,
        name: d.app.name,
        source: d.source,
        version: d.app.version
      }))
    ], t = (d) => d.source === "builtin" ? he(d.key) : L(d.id), n = (d) => {
      const { key: w, ...S } = d, E = i.installed.find((k) => k.app.id === S.id), C = E && ne(E) ? mt(E) ? "on" : "off" : void 0, R = E && C === "on" ? gt(E, i) : void 0, D = (i.widgets ?? []).filter((k) => k.pin.key === t(d)).map(({ id: k, size: z, page: De, column: Me, row: Oe }) => ({ id: k, size: z, page: De, column: Me, row: Oe, ...C ? { customEnabled: C } : {}, ...R ? { custom: R } : {} }));
      return { ...S, hidden: i.hidden.has(w), quickLaunch: i.shortcuts.includes(w), widgets: D };
    };
    if (o === "library") return a.map(n);
    const c = a.find((d) => d.id === e.id);
    if (!c) throw Error("Unknown app. Use an ID from apps library.");
    if (o === "widget") {
      const d = t(c), w = i.installed.find((k) => k.app.id === c.id);
      if ("snapshot" in e) throw Error("Home no longer takes screenshots. Use --custom for custom cards.");
      if (e.custom !== void 0) {
        if (e.custom !== "on" && e.custom !== "off") throw Error("Use --custom on or off.");
        if (!w || !ne(w)) throw Error("Custom cards require a self-contained app.");
      }
      const S = vt.map(
        (k, z) => ({
          id: "slot-" + z,
          pin: { key: k, title: k },
          size: "small",
          page: 0,
          row: 0,
          column: z * 2
        })
      ), E = i.widgets ?? S, C = E.find((k) => k.pin.key === d), R = e.size ?? C?.size ?? "small";
      if (R !== "small" && R !== "large") throw Error("Use --size small or large.");
      const D = {
        id: C?.id ?? crypto.randomUUID(),
        size: R,
        pin: { key: d, title: c.name, pinned: !0 },
        page: C?.page ?? 0,
        row: C?.row ?? 2,
        column: C?.column ?? 0
      };
      if (!r) {
        if (await i.saveWidgets([D, ...E.filter((k) => k !== C)], S), !u() || !n(c).widgets.some((k) => k.id === D.id && k.size === R))
          throw Error("Widget changed. Check apps library before retrying.");
        if (w && e.custom !== void 0) {
          if (!i.installed.includes(w)) throw Error("App changed. Check apps library before retrying.");
          await Ge(Ve(w), e.custom === "on");
        }
      }
      return e.custom === void 0 ? D : { ...D, customEnabled: e.custom };
    }
    const h = n(c), p = o === "hide";
    if (!r && h.hidden !== p && (await i.showOnHome(c.key, !p), !u() || n(c).hidden !== p))
      throw Error("Home changed. Check apps library.");
    return { ...n(c), targetHidden: p, clearsQuickLaunch: p && h.quickLaunch };
  }
  if (o === "list") return i.installed.map((a) => {
    const { id: t, name: n, version: c, view: h, visibility: p } = a.app;
    return {
      id: t,
      name: n,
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
  if (o === "resources") return Te();
  if (o === "fleets") return P().map(({ key: a, label: t, verified: n, row: c }) => ({ key: a, label: t, verified: n, online: c.peers.some((h) => h.online) }));
  if (o === "inbox") {
    const a = e.before === void 0 ? void 0 : Number(e.before);
    if (a !== void 0 && (!Number.isSafeInteger(a) || a <= 0)) throw Error("Invalid inbox cursor.");
    const { items: t, before: n } = await Ae(a);
    if (!u()) throw Error("The current fleet changed.");
    return { items: t.map(({ hit: c, ...h }) => h), before: n };
  }
  let y;
  if (o === "catalog") {
    const a = e.action ?? "browse";
    if (e.domain || e.request?.startsWith("domain-")) {
      const { domainCommand: t } = await import("./domain-commands-D_7Et1xC.js");
      return t(i, e, u);
    }
    if (a === "alerts" && e.mode !== void 0) {
      if (e.mode !== "on" && e.mode !== "off") throw Error("Choose on or off.");
      const t = e.mode === "on";
      if (!r) {
        if (!e.yes) throw Error("Confirm changing App Library notifications with --yes.");
        if (await T.set("apps", t), T.error) throw Error(T.error);
      }
      return { action: a, enabled: t };
    }
    if (a === "alerts" || a === "read") {
      const t = await T.appHistory();
      if (!u()) throw Error("The current fleet changed.");
      if (a === "read") {
        const n = t.find((c) => String(c.id) === e.request);
        if (!n) throw Error("Choose an alert ID from catalog --action alerts.");
        if (!r) {
          if (!e.yes) throw Error("Confirm marking the notification read with --yes.");
          await T.change({ action: "read", id: n.id });
        }
        return { action: a, alert: String(n.id), event: n.appEvent };
      }
      return {
        enabled: T.prefs.apps,
        banners: T.prefs.enabled,
        updates: b.updateCount,
        historyUnavailable: T.storageError,
        items: t.map((n) => ({
          alert: String(n.id),
          event: n.appEvent,
          at: n.at,
          read: !!n.read,
          title: n.title,
          body: n.body,
          request: b.requests.find((c) => c.ref === n.appRef)?.id ?? b.jobs.find((c) => c.ref === n.appRef)?.nonce
        }))
      };
    }
    if (a === "preview")
      return {
        title: Xe(v.fleetName),
        own: !0,
        apps: Qe(i.installed).map(({ icon: t, ...n }) => n)
      };
    if (a === "browse" || a === "updates") {
      b.scan();
      const t = Date.now() + 6200;
      for (; b.scanning && u() && Date.now() < t; ) await new Promise((d) => setTimeout(d, 80));
      if (!u()) throw Error("The current fleet changed.");
      const n = b.fleets.filter((d) => !e.fleet || e.fleet === d.thread).map((d) => ({
        fleet: d.thread,
        title: d.title,
        apps: d.apps.filter((w) => a === "browse" || w.availability.state === "update").map(({ item: { icon: w, ...S }, availability: E }) => ({ ...S, availability: E }))
      })).filter((d) => d.apps.length);
      if (a !== "updates" || e.fleet) return n;
      const { updates: c, pinKey: h } = await import("./browser-app.svelte-CeA56s_3.js").then((d) => d.bf), p = await c(i);
      if (!u()) throw Error("The current fleet changed.");
      return [...n, ...p.offers.map(({ page: d, item: w }) => ({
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
      const n = { action: a, fleet: t.thread, id: t.item.id, version: t.item.version, grants: [], availability: t.availability };
      if (r) return n;
      if (!e.yes) throw Error("Confirm the download or request with --yes.");
      return { ...n, request: b.request(t) };
    }
    if (a === "retry" || a === "dismiss") {
      const t = b.jobs.find((h) => h.nonce === e.request);
      if (!t) throw Error("Choose a download from catalog --action status.");
      const n = a === "retry" ? b.retryOffer(t.nonce) : void 0, c = { action: a, fleet: t.thread, id: t.item.id, version: t.item.version, state: t.state, visibility: t.item.visibility };
      if (r) return c;
      if (!e.yes) throw Error("Confirm the download action with --yes.");
      return n ? { ...c, request: b.request(n) } : (b.dismiss(t.nonce), { ...c, dismissed: !0 });
    }
    if (a === "approve" || a === "decline") {
      const t = b.requests.find((c) => c.id === e.request);
      if (!t) throw Error("Check the pending requests with catalog --action status.");
      const n = { action: a, fleet: t.thread, title: t.title, id: t.record.app.id, version: t.record.app.version, grants: [] };
      if (r) return n;
      if (!e.yes) throw Error("Confirm the decision with --yes.");
      return await b.decide(t, a === "approve"), { ...n, answered: !0 };
    }
    if (a !== "install") throw Error("Unknown catalog action.");
    y = b.review(e.request ?? "");
  }
  if (o === "validate" || o === "install" || o === "create" || o === "receive" || y) {
    if (!y && o !== "receive" && !e.package) throw Error("Missing package.");
    const { audience: a, link: t, ...n } = y ? { ...y, link: void 0, audience: void 0 } : o === "receive" ? (await fe(e.id ?? "")).entry : o === "create" ? { ...Q(e.package, void 0, e), link: void 0, audience: void 0 } : F(e.package);
    if (!u()) throw Error("The current fleet changed.");
    let c = V(n, e);
    const h = c.app.id, p = o === "receive" || o === "install" || y ? m(h) : void 0;
    if (o === "receive" || p || y) {
      if (p && G(p, c)) {
        if (!r && e.yes) {
          await re(p);
          const C = m(h);
          if (!u() || !C || !G(C, c))
            throw Error("Installation changed. Inspect the app before retrying.");
        }
        return { ...U(p, i), installed: !0, link: t };
      }
      if (p) {
        if (e.service || e.folder || e["extra-service"] || e.drive)
          throw Error("Update first, then use apps bind to change connections.");
        c = Ye(p, c);
      }
      if (!r && !e.yes) throw Error("Review with --dry-run, then confirm with --yes.");
    }
    if (o === "validate") return { ...U(c, i), link: t, installed: !!m(h) };
    if (new TextEncoder().encode(JSON.stringify(c)).length - Ze(c.app) > $e)
      throw Error("This setup is too large. Include fewer companion apps.");
    const { changes: d } = i.planInstall(c, [], p), w = p ? {
      from: p.app.version,
      to: c.app.version,
      replacesEdits: !!p.customizedFrom,
      senderVerified: !!p.receivedFrom
    } : void 0;
    if (r) return { ...U(c, i), link: t, installing: d.map((C) => C.id), update: w };
    const S = await i.install(c, [], p), E = m(h);
    if (!u() || !E || E.instance !== S)
      throw Error("Installation changed. Inspect the app before retrying.");
    return y && (b.dismiss(e.request), v.toast("ok", E.app.name + (w ? " updated to v" + E.app.version : " installed"))), { ...U(E, i), installed: !0, link: t, update: w };
  }
  if (o === "room" && e.action === "decline" && e.request?.includes(":")) {
    const { line: a, thread: t } = await Ne(e.request), n = a.attachment ? me(a.text) : void 0, c = a.attachment ? void 0 : ge(a.text), h = n?.room ?? (c && se(c.app, c.link)), p = n ?? c;
    if (!u() || !p || !h || p.app.id !== e.id || t.kind !== "fleet" || t.key === "own" || !ve(p, a.author, I.ownDevices, !1)) throw Error("Choose a direct game invitation from apps inbox.");
    const d = { action: "decline", id: p.app.id, thread: t.key, author: a.author };
    if (r) return d;
    if (!e.yes) throw Error("Confirm declining the invitation with --yes.");
    return { ...d, declined: !0, notified: await qe(a, p.app.id, h) };
  }
  const s = m(e.id);
  if (!s) throw Error("Unknown app ID. Run apps list.");
  const g = () => u() && m(e.id) === s;
  if (o === "live") {
    if (!s.app.page) throw Error("Choose a self-contained app.");
    const a = Y(s, l, f), t = e.action ?? "status";
    if (r) {
      const { permission: n } = await j(a, { action: "status" }, g);
      return {
        id: e.id,
        action: t,
        permission: n,
        requiresApproval: t === "connect" && n === "ask"
      };
    }
    return j(a, {
      action: t,
      session: e.session,
      data: typeof e.data == "string" ? e.data : void 0
    }, g);
  }
  if (o === "data") {
    if (!s.app.page) throw Error("Select a self-contained app.");
    const a = i.data(s, l, f), t = String(e.action ?? "status"), n = await a.status(t === "status");
    if (t === "status") return n;
    const c = e.path;
    c !== void 0 && et(c);
    const h = n.files.find((d) => d.path === c);
    if (["remove", "export"].includes(t) && !h) throw Error("Choose an existing path from apps data ID.");
    if (t === "import" && (!c || !Number.isSafeInteger(e.bytes) || e.bytes < 0)) throw Error("Supply a file and path.");
    if (t === "sync" && (!n.available || !["on", "off"].includes(e.mode ?? "") || e.use && (e.mode !== "on" || !n.conflicts.flat().some((d) => d.id === e.use))))
      throw Error("Review the fleet and available versions with apps data ID.");
    const p = e["limit-mib"] === "auto" ? null : Number(e["limit-mib"]);
    if (t === "quota" && p !== null && (!Number.isInteger(p) || p < 1 || p * oe < n.used))
      throw Error("Choose a positive limit above current usage, or auto.");
    if (!["quota", "sync", "cache", "import", "export", "remove"].includes(t)) throw Error("Unknown data operation.");
    if (r) return {
      ...n,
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
        part: async (d) => new Blob([await x("app_package_read", {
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
  if (o === "sync") {
    if (!s.app.page) throw Error("Only self-contained apps can sync saved progress.");
    const a = i.progress(s, l, f), t = a.status();
    if (e.mode === void 0 && e.use === void 0) return t;
    if (!t.available) throw Error("Join a fleet before syncing progress.");
    if (e.mode !== "on" && e.mode !== "off") throw Error("Choose --mode on or off.");
    if (e.use !== void 0 && (e.mode !== "on" || !t.choices.some((n) => n.id === e.use)))
      throw Error("Check available saves with apps sync ID before selecting one.");
    if (r) return { ...t, requested: e.mode, use: e.use };
    if (e.yes !== !0) throw Error("Review sync with --dry-run and confirm with --yes.");
    if (await a.configure(e.mode === "on", e.use), !g()) throw Error("App changed. Check sync status again.");
    return a.status();
  }
  if (o === "cache") {
    const a = s.app.page?.bundle;
    if (!s.app.page) throw Error("Only self-contained pages use the app cache.");
    a && !r && await tt(a);
    const t = a ? await it(a) : { ready: !0, partialBytes: 0 };
    if (!g()) throw Error("The app changed.");
    return { bundle: a, inline: !a, ...t };
  }
  if (o === "inspect") return {
    ...await X(s, i),
    domain: (await import("./browser-app.svelte-CeA56s_3.js").then((a) => a.bf)).sourceOf(i, s),
    canMakeMine: ot(s),
    newerOriginal: at(s, i.installed, b.fleets)
  };
  if (o === "make-mine") {
    if (!r && !e.yes) throw Error("Preview with --dry-run, then confirm with --yes.");
    const a = await i.createMine(s, e, !!r);
    if (!u()) throw Error("The current fleet changed.");
    return { ...U(a, i), installed: !r, grants: [] };
  }
  if (o === "export") {
    if (!B(s).includes("copy")) throw Error("This installation cannot be exported as a copy.");
    const a = ye(s, "copy").app;
    if (a.page?.bundle && !r) {
      if (!e.withFile) throw Error("Use --out FILE to export a complete app.");
      const { archive: t } = await nt(a.page.bundle), { token: n } = await ce(rt(JSON.stringify(a), t));
      if (!g())
        throw await pe(n), Error("App changed.");
      return { ...a, __stage: n };
    }
    return a;
  }
  if (o === "room") {
    if (!s.app.page?.multiplayer) throw Error("This app has no multiplayer room.");
    if (e = { ...e, guest: void 0, lobby: e.action === "host" }, e.action === "join" && e.request) {
      const { entry: t, line: n } = await fe(e.request), c = se(t.app, t.link);
      if (!g() || !n || !c || e.code || t.app.id !== s.app.id || !G(s, t))
        throw Error("Review and install the matching game with apps receive first.");
      if (r) return { action: "join", id: s.app.id, thread: n.thread, author: n.author, code: c };
      if (!e.yes) throw Error("Confirm joining the invitation with --yes.");
      if (await re(s), !g()) throw Error("The app changed. Review the invitation again.");
      e = { ...e, code: c, guest: n.thread === "own" ? void 0 : { thread: n.thread, author: n.author, code: c } };
    }
    if (e.action === "chats") {
      const t = st(I.latest, I.ownDevices).cards;
      return de().map(({ key: n, title: c, kind: h }) => {
        const p = t.get(I.latest.find((w) => w.thread === n)?.id ?? ""), d = p && !p.conflict && ct(s, p.move) ? {
          game: p.move.game,
          number: p.move.number,
          player: p.player,
          players: p.players,
          yourTurn: p.yourTurn,
          finished: p.move.done
        } : void 0;
        return { key: n, title: c, kind: h, latest: d };
      });
    }
    if (e.action === "invite" || e.action === "turns")
      if (e.action === "turns") {
        const t = de().find((n) => n.key === (e.group ?? e.fleet) && n.kind === (e.group ? "group" : "fleet"));
        if (!t) throw Error("Choose a conversation from apps room ID --action chats.");
        e = { ...e, fleet: t.key };
      } else {
        const t = M(P(), e.fleet ?? "", "fleet");
        if (e = { ...e, fleet: t.key }, pt(s, t.key), !r && !e.yes) throw Error("Confirm sending the invitation with --yes.");
        if (r && !N(s) && !await W(s.app.id)) return {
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
    if (!N(s)) {
      const t = ["show", "invite", "turns", "browse", "nearby", "local", "offline-host", "offline-join"].includes(e.action ?? "") ? e.action : dt(e, void 0);
      if (t === "status" || r) return { action: t, status: "Offline", connected: 0 };
      await v.openTask(
        "userApp",
        void 0,
        s.app.id,
        A.get(L(s.app.id), "inline", s.app.desktop === "main-if-open")
      );
      const n = await W(s.app.id);
      if (n) return te(n, s, e, r, g);
    }
    return Ue(s, e, r, g);
  }
  if (o === "setup") {
    const a = J(s) && (s.app.setup?.launch ?? "client") === "client", t = !!s.binding || !!s.attachments?.services.length, n = !!s.attachments?.drives.length;
    if (!s.instance || !a && !t && !n)
      throw Error("This app has no local actions to set up.");
    if (lt(s.app) && !s.binding || (s.app.setup?.drives.length || s.app.setup?.services.length) && !s.attachments)
      throw Error("Bind the required connections before setting up launch.");
    const c = a ? await Ie({ subject: Z(s), action: "read" }) : void 0;
    if (!g()) throw Error("App changed. Inspect it again.");
    const h = [
      ...t ? ["Connect services"] : [],
      ...n ? ["Mount drives"] : [],
      ...a ? ["Launch chosen program"] : []
    ], p = { id: s.app.id, program: c, connections: be(s), actions: h, saved: !r };
    if (r) return p;
    if (!e.yes || a && !c) throw Error("Select the local program with apps program, then confirm setup with --yes.");
    if (s.app.client?.alternative && (A.set(L(s.app.id), "native", !0), A.error))
      throw Error(A.error);
    return A.setup(ke(s), t, n, a), p;
  }
  if (o === "program") {
    if (!J(s) || !s.instance) throw Error("This app has no installed desktop client.");
    if (!r && !e.yes) throw Error("Confirm the trusted program with --yes.");
    return { subject: Z(s) };
  }
  if (o === "share") return Ft(s, e, g);
  if (o === "remove") {
    if (!r) {
      if (!e.yes) throw Error("Confirm fleet removal with --yes.");
      if (await i.remove(s.app.id), !u() || m(e.id)) throw Error("Removal could not be verified. Inspect the fleet.");
    }
    return { id: s.app.id, name: s.app.name, removed: !r, retained: ["data", "grants"] };
  }
  if (o === "bind" || o === "update" || o === "edit") {
    let a;
    if (o === "bind") a = V(s, e);
    else if (o === "edit") {
      const t = Q(e.package ?? "").app;
      if (t.id !== s.app.id || t.view !== s.app.view || t.client?.kind !== s.app.client?.kind || ft(t.version, s.app.version) <= 0)
        throw Error("Use the same app ID and type with a newer version.");
      if (s.source !== "own" && (s.source !== "copy" || t.visibility !== s.app.visibility))
        throw Error("Only independent copies can be edited. Keep their original visibility.");
      a = Ee(s, t), s.source === "copy" && (a = ie({ ...a, customizedFrom: s.customizedFrom ?? s.app.version }));
    } else a = Q(e.package ?? "", s);
    if (o !== "bind") {
      a = V(a, e);
      for (const { app: t } of a.app.setup?.apps ?? []) {
        if (s.source === "copy" && s.app.setup?.apps.some((c) => JSON.stringify(c.app) === JSON.stringify(t))) continue;
        const n = m(t.id);
        if (!n || !ut(n, a.app.visibility ?? "private") || ht([n], t) !== "installed")
          throw Error("Install and verify the companion first: " + t.name);
      }
    }
    if (!r && (o === "edit" ? await i.install(a, [], s) : await i.save(a), !u() || JSON.stringify(m(e.id)) !== JSON.stringify(a)))
      throw Error("App changed. Inspect it before retrying.");
    return { ...U(a, i), previous: s, saved: !r };
  }
  if (o === "launch") {
    if (e.link && !wt(e.link, s.app)) throw Error("Invalid app link.");
    if ("allow" in e) throw Error("Use apps setup for local actions and Sharing for resource access.");
    if (r) return { ...await X(s, i, !!e.connect), connect: !!e.connect };
    const a = await le(i, s, _, e.link, { current: g, connect: !!e.connect });
    if (!a) throw Error("Check the app’s device requirements.");
    return { id: s.app.id, launched: a };
  }
  throw Error("Unknown app command.");
}
async function Vt(i) {
  const e = new ue();
  let r = !1;
  e.onmessage = async ({ id: o, expires: l, request: f }) => {
    let u;
    try {
      if (r || Date.now() > l || !v.backendConnected) throw Error("Desktop busy or offline. Retry shortly.");
      r = !0;
      try {
        const m = await Jt(i, f);
        u = { ok: !0, command: f.op, dryRun: f["dry-run"] === !0, result: m };
      } finally {
        r = !1;
      }
    } catch (m) {
      u = { ok: !1, error: m instanceof Error ? m.message : String(m) };
    }
    await x("finish_app_command", { id: o, reply: u }).catch(() => console.warn("App command expired"));
  }, await x("connect_app_commands", { channel: e });
}
export {
  Jt as appCommand,
  Vt as connectAppCommands,
  Gt as connectWindowCommands,
  Wt as runWindowRequest
};

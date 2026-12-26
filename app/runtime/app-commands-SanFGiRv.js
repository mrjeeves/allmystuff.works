import { i as j, C as me } from "./core-BGGCaPHL.js";
import { a as I, M as J, s as we, b as ge, c as ve, r as ye, i as be, p as M, d as ke, e as Ee, m as Se, f as K, g as Ie, h as Ce, j as H, k as xe, l as Ne, n as Ae, o as te, q as ie, t as W, u as ae, v, w as Re, x as Te, y as G, z as Q, A as V, B as Ue, C as oe, D as De, E as Me, F as X, G as Oe, H as Pe, I as C, J as ze, K as Be, L as O, N as je, O as F, P as ne, Q as x, R as Y, S as re, T as Fe, U as se, V as _, W as Le, X as _e, Y as Je, Z as Ke, _ as Z, $ as He, a0 as We, a1 as Ge, a2 as Qe, a3 as Ve, a4 as Xe, a5 as Ye, a6 as Ze, a7 as L, a8 as $e, a9 as ce, aa as qe, ab as et, ac as tt, ad as it, ae as at, af as ot, ag as nt } from "./browser-app.svelte-ctTcnr7w.js";
import { l as pe } from "./index-Bk2HemsU.js";
const P = () => ot([]), U = (i) => Qe(i, (e) => I.isMyDevice(e));
function de() {
  return { services: Ve(P()).flatMap((e) => {
    const s = Xe(e);
    return s ? [{ key: s.host + ":" + s.site, label: e.title, detail: e.detail, ref: s }] : [];
  }), folders: Ye() };
}
function T() {
  return Ze().filter((i) => i.kind === "fleet" && i.key !== "own").map((i) => ({ key: i.key, label: i.title, verified: !!L(i), row: i }));
}
async function le(i) {
  if (!v.supportsChanges) throw Error("Chat search is unavailable. Check the desktop and node versions.");
  const e = await v.search("AMS app", !1, void 0, i);
  return { items: e.flatMap((a) => {
    const l = v.threads.find((m) => m.key === a.thread);
    return !l || l.inactive || v.prefs[a.thread]?.block === "1" || v.ownDevices.has(a.author) || !a.text.startsWith("AMS app · ") ? [] : [{
      key: a.seq + ":" + a.id,
      name: a.text.split(`
`, 1)[0].slice(10),
      from: l.title,
      author: a.author,
      at: a.at,
      hit: a
    }];
  }), before: e.length === 40 ? e[e.length - 1].seq : void 0 };
}
async function fe(i) {
  const e = Number(i.split(":")[0]);
  if (!Number.isSafeInteger(e) || e <= 0) throw Error("Use a card key from apps inbox.");
  const s = (await le(e + 1)).items.find((m) => m.key === i), a = s && await v.originalMessage(s.hit), l = a && v.threads.find((m) => m.key === a.thread);
  if (!a || !l || l.inactive || v.prefs[l.key]?.block === "1" || v.ownDevices.has(a.author))
    throw Error("The original invitation is unavailable.");
  return { line: a, thread: l };
}
async function $(i) {
  const { line: e, thread: s } = await fe(i);
  if (te(e.text))
    return { entry: { ...(await $e(e)).entry, receivedFrom: e.author }, line: e };
  const a = !e.attachment && ie(e.text);
  if (!a || !ae(a, e.author, v.ownDevices, s.kind === "group"))
    throw Error("The original invitation is unavailable or addressed to another fleet.");
  return { entry: { ...a, receivedFrom: e.author }, line: e };
}
function R(i, e, s) {
  const a = i.find((m) => m.key === e);
  if (a) return a;
  const l = i.filter((m) => m.label.toLowerCase() === e.toLowerCase());
  if (l.length !== 1) throw Error((l.length ? "Ambiguous " : "Unknown ") + s + ". Use an exact key from apps " + (s === "fleet" ? "fleets" : "resources") + ".");
  return l[0];
}
function z(i, e) {
  const { service: s, folder: a, "extra-service": l, drive: m } = e;
  if (a && e["clear-folder"]) throw Error("Choose a folder or clear its shortcut.");
  if (!s && !a && !l && !m && !e["clear-folder"]) {
    if (e.op === "bind") throw Error("Specify a service, folder or setup slot.");
    return i;
  }
  if (i.source === "hosted" || i.source === "client")
    throw Error("This invitation keeps its original host and connections.");
  const w = de(), u = (t) => R(w.services, t, "service").ref, n = (t) => R(w.folders, t, "folder").ref, g = l || m ? {
    services: l?.map(u) ?? i.attachments?.services ?? [],
    drives: m?.map(n) ?? i.attachments?.drives ?? []
  } : i.attachments;
  return _({
    ...i,
    binding: s ? u(s) : i.binding,
    folder: e["clear-folder"] ? void 0 : a ? n(a) : i.folder,
    attachments: g
  });
}
function B(i, e) {
  if (JSON.parse(i)?.format !== "ams.app/v1") throw Error("Expected an original ams.app/v1 definition.");
  const { app: s, mode: a } = M(i);
  if (!e) return _({ app: s, mode: a, source: "own" });
  if (e.app.id !== s.id || e.source !== "own")
    throw Error("Update requires your own original with the same ID.");
  return se(e, s);
}
function A(i, e) {
  const s = re(i), a = {
    launch: x.get(s, "launch", !1),
    map: x.get(s, "map", !1),
    mount: x.get(s, "mount", !1)
  }, l = P();
  return {
    record: i,
    access: et(i),
    delivery: U(i),
    setup: a,
    steps: qe(i, l, e.installed),
    issues: ce(i, l, a.map, e.installed)
  };
}
async function q(i, e, s = !1) {
  const a = A(i, e), l = O(i) ? await pe({ subject: F(i), action: "read" }) : void 0;
  return s && (a.issues = ce(i, P(), !0, e.installed)), O(i) && !l && (i.app.setup?.launch ?? "client") === "client" && a.issues.push("Choose a program on this device"), { ...a, program: l };
}
async function rt(i, e, s) {
  if (!e.fleet || !["use-mine", "run-their-own", "join-me"].includes(e.mode ?? ""))
    throw Error("Choose a fleet and sharing mode.");
  const a = R(T(), e.fleet, "fleet"), l = e.mode === "join-me", w = l ? C(i)?.({ action: "status" }, !0)?.link : void 0;
  if (l && (!i.app.page?.multiplayer || !w)) throw Error("Host a live app room before inviting a player.");
  const u = U(i).find((f) => f === "copy" === (l || e.mode === "run-their-own"));
  if (!u) throw Error("Sharing mode unavailable. Check the app’s origin, visibility and connections.");
  if (e.grant && (u === "copy" || !e["dry-run"] && !e.yes))
    throw Error("Only a confirmed service invitation can grant access.");
  if (l) {
    const f = C(i);
    if (!f || !s()) throw Error("Host the game again.");
    const k = await f({ action: "invite", fleet: a.key, yes: !0 }, !!e["dry-run"]);
    return {
      id: i.app.id,
      fleet: a.key,
      recipient: a.label,
      delivery: u,
      link: w,
      packageBytes: k.packageBytes,
      resources: [],
      grants: [],
      sent: k.sent
    };
  }
  const n = oe(i, u), g = i.app.visibility === "public" ? void 0 : L(a.row);
  if (i.app.visibility !== "public" && !g) throw Error("Private apps need a verified fleet chat.");
  const { text: t, file: o } = await tt(n, g), r = () => {
    if (!s() || !U(i).includes(u)) return !1;
    const f = R(T(), e.fleet, "fleet");
    return f.key === a.key && f.label === a.label && (!g || JSON.stringify(L(f.row)) === JSON.stringify(g));
  };
  if (!r()) throw Error("The invitation changed. Review again.");
  const c = u !== "copy" ? await it() : [];
  if (!r()) throw Error("The invitation changed. Review again.");
  const h = () => nt(i, u, R(T(), a.key, "fleet").row, c), p = e.grant ? h() : void 0;
  let d = p?.managed;
  if (!p && c.length)
    try {
      d = h().managed;
    } catch {
    }
  if (!e["dry-run"])
    try {
      await at(a.row, t, r, p, h, o);
    } catch (f) {
      throw p ? Error("Send incomplete. Check Sharing before retrying. Access may have been saved. " + String(f)) : f;
    }
  return {
    id: i.app.id,
    fleet: a.key,
    recipient: a.label,
    delivery: u,
    link: w,
    packageBytes: o?.blob?.size,
    resources: ne(n),
    managed: d,
    grants: p?.scopes.filter((f) => !f.existing) ?? [],
    sent: !e["dry-run"]
  };
}
function ee(i) {
  return i.ready && !i.error && !Z.locked && i.policy === Z.policy && i.securityScope === (I.fleetNetworkId ?? "");
}
async function st(i, e) {
  if (!ee(i)) throw Error("Unlock AMS and wait for the current fleet to finish loading.");
  const s = e["dry-run"] === !0, { op: a } = e, l = I.fleetNetworkId, m = I.localId, w = () => ee(i) && l === I.fleetNetworkId && m === I.localId, u = (t) => i.installed.find((o) => o.app.id === t);
  if (a === "storage") {
    if (e.clean && e["limit-mib"] !== void 0) throw Error("Choose either --clean or --limit-mib.");
    const t = Number(e["limit-mib"]);
    if (e["limit-mib"] !== void 0 && (!Number.isSafeInteger(t * J) || !Number.isSafeInteger(t) || t < 1))
      throw Error("Enter a positive whole number of MiB.");
    if ((e.clean || t) && !s && !e.yes)
      throw Error("Review storage with --dry-run and confirm with --yes.");
    return t && !s && we(t), {
      ...await ge(!!e.clean && !s),
      targetMiB: t || void 0,
      clean: !!e.clean
    };
  }
  if (e.bundleInput) {
    const { path: t, size: o } = e.bundleInput;
    await ve(o);
    const r = await ye(t, o);
    if (!r || !w()) throw Error("Package unavailable.");
    if (await be(r, M) !== e.package || !w()) throw Error("The app changed. Review it again.");
  } else if (e.package) {
    const t = M(e.package).app.page?.bundle;
    if (t) {
      const o = (a === "edit" || a === "update") && u(e.id)?.app.page?.bundle;
      if (!o || o.sha256 !== t.sha256 || o.bytes !== t.bytes || o.unpacked !== t.unpacked || o.files !== t.files)
        throw Error("Supply the complete .amsapp file for new or changed content.");
    }
  }
  if (a === "widget" || a === "library" || a === "hide" || a === "show") {
    const t = [
      ...ke.map((d) => ({ key: d, id: "builtin:" + d, name: Ee[d], source: "builtin" })),
      ...i.installed.map((d) => ({
        key: Se(d),
        id: d.app.id,
        name: d.app.name,
        source: d.source,
        version: d.app.version
      }))
    ], o = (d) => d.source === "builtin" ? We(d.key) : Y(d.id), r = (d) => {
      const { key: f, ...k } = d, E = i.installed.find((S) => S.app.id === k.id), b = E && K(E) ? He(E) ? "on" : "off" : void 0, N = (i.widgets ?? []).filter((S) => S.pin.key === o(d)).map(({ id: S, size: y, page: D, column: he, row: ue }) => ({ id: S, size: y, page: D, column: he, row: ue, ...b ? { snapshot: b } : {} }));
      return { ...k, hidden: i.hidden.has(f), quickLaunch: i.shortcuts.includes(f), widgets: N };
    };
    if (a === "library") return t.map(r);
    const c = t.find((d) => d.id === e.id);
    if (!c) throw Error("Unknown app. Use an ID from apps library.");
    if (a === "widget") {
      const d = o(c), f = i.installed.find((y) => y.app.id === c.id);
      if (e.snapshot !== void 0) {
        if (e.snapshot !== "on" && e.snapshot !== "off") throw Error("Use --snapshot on or off.");
        if (!f || !K(f)) throw Error("Snapshots require a web app widget.");
      }
      const k = Ge.map(
        (y, D) => ({
          id: "slot-" + D,
          pin: { key: y, title: y },
          size: "small",
          page: 0,
          row: 0,
          column: D * 2
        })
      ), E = i.widgets ?? k, b = E.find((y) => y.pin.key === d), N = e.size ?? b?.size ?? "small";
      if (N !== "small" && N !== "large") throw Error("Use --size small or large.");
      const S = {
        id: b?.id ?? crypto.randomUUID(),
        size: N,
        pin: { key: d, title: c.name, pinned: !0 },
        page: b?.page ?? 0,
        row: b?.row ?? 2,
        column: b?.column ?? 0
      };
      if (!s) {
        if (await i.saveWidgets([S, ...E.filter((y) => y !== b)], k), !w() || !r(c).widgets.some((y) => y.id === S.id && y.size === N))
          throw Error("Widget changed. Check apps library before retrying.");
        if (f && e.snapshot !== void 0) {
          if (!i.installed.includes(f)) throw Error("App changed. Check apps library before retrying.");
          await Ie(Ce(f), e.snapshot === "on");
        }
      }
      return e.snapshot === void 0 ? S : { ...S, snapshot: e.snapshot };
    }
    const h = r(c), p = a === "hide";
    if (!s && h.hidden !== p && (await i.showOnHome(c.key, !p), !w() || r(c).hidden !== p))
      throw Error("Home changed. Check apps library.");
    return { ...r(c), targetHidden: p, clearsQuickLaunch: p && h.quickLaunch };
  }
  if (a === "list") return i.installed.map((t) => {
    const { id: o, name: r, version: c, view: h, visibility: p } = t.app;
    return {
      id: o,
      name: r,
      version: c,
      view: h,
      visibility: p ?? "private",
      source: t.source,
      delivery: U(t),
      multiplayer: !!t.app.page?.multiplayer,
      players: t.app.page?.multiplayer ? t.app.page.players ?? 8 : void 0
    };
  });
  if (a === "resources") return de();
  if (a === "fleets") return T().map(({ key: t, label: o, verified: r, row: c }) => ({ key: t, label: o, verified: r, online: c.peers.some((h) => h.online) }));
  if (a === "inbox") {
    const t = e.before === void 0 ? void 0 : Number(e.before);
    if (t !== void 0 && (!Number.isSafeInteger(t) || t <= 0)) throw Error("Invalid inbox cursor.");
    const { items: o, before: r } = await le(t);
    if (!w()) throw Error("The current fleet changed.");
    return { items: o.map(({ hit: c, ...h }) => h), before: r };
  }
  if (a === "validate" || a === "install" || a === "create" || a === "receive") {
    if (a !== "receive" && !e.package) throw Error("Missing package.");
    const { audience: t, link: o, ...r } = a === "receive" ? (await $(e.id ?? "")).entry : a === "create" ? { ...B(e.package), link: void 0, audience: void 0 } : M(e.package);
    if (!w()) throw Error("The current fleet changed.");
    let c = z(r, e);
    const h = c.app.id, p = a === "receive" || a === "install" ? u(h) : void 0;
    if (a === "receive" || p) {
      if (p && H(p, c)) return { ...A(p, i), installed: !0, link: o };
      if (p) {
        if (e.service || e.folder || e["extra-service"] || e.drive)
          throw Error("Update first, then use apps bind to change connections.");
        c = xe(p, c);
      }
      if (!s && !e.yes) throw Error("Review with --dry-run, then confirm with --yes.");
    }
    if (a === "validate") return { ...A(c, i), link: o, installed: !!u(h) };
    if (new TextEncoder().encode(JSON.stringify(c)).length - Ne(c.app) > Ae)
      throw Error("This setup is too large. Include fewer companion apps.");
    const { changes: d } = i.planInstall(c, [], p), f = p ? {
      from: p.app.version,
      to: c.app.version,
      replacesEdits: !!p.customizedFrom,
      senderVerified: !!p.receivedFrom
    } : void 0;
    if (s) return { ...A(c, i), link: o, installing: d.map((b) => b.id), update: f };
    const k = await i.install(c, [], p), E = u(h);
    if (!w() || !E || E.instance !== k)
      throw Error("Installation changed. Inspect the app before retrying.");
    return { ...A(E, i), installed: !0, link: o, update: f };
  }
  if (a === "room" && e.action === "decline" && e.request?.includes(":")) {
    const { line: t, thread: o } = await fe(e.request), r = t.attachment ? te(t.text) : void 0, c = t.attachment ? void 0 : ie(t.text), h = r?.room ?? (c && W(c.app, c.link)), p = r ?? c;
    if (!w() || !p || !h || p.app.id !== e.id || o.kind !== "fleet" || o.key === "own" || !ae(p, t.author, v.ownDevices, !1)) throw Error("Choose a direct game invitation from apps inbox.");
    const d = { action: "decline", id: p.app.id, thread: o.key, author: t.author };
    if (s) return d;
    if (!e.yes) throw Error("Confirm declining the invitation with --yes.");
    return { ...d, declined: !0, notified: await Re(t, p.app.id, h) };
  }
  const n = u(e.id);
  if (!n) throw Error("Unknown app ID. Run apps list.");
  const g = () => w() && u(e.id) === n;
  if (a === "data") {
    if (!n.app.page) throw Error("Select a self-contained app.");
    const t = i.data(n, l, m), o = await t.status(), r = String(e.action ?? "status");
    if (r === "status") return o;
    const c = e.path;
    c !== void 0 && Te(c);
    const h = o.files.find((d) => d.path === c);
    if (["remove", "export"].includes(r) && !h) throw Error("Choose an existing path from apps data ID.");
    if (r === "import" && (!c || !Number.isSafeInteger(e.bytes) || e.bytes < 0)) throw Error("Supply a file and path.");
    if (r === "sync" && (!o.available || !["on", "off"].includes(e.mode ?? "") || e.use && (e.mode !== "on" || !o.conflicts.flat().some((d) => d.id === e.use))))
      throw Error("Review the fleet and available versions with apps data ID.");
    const p = e["limit-mib"] === "auto" ? null : Number(e["limit-mib"]);
    if (r === "quota" && p !== null && (!Number.isInteger(p) || p < 1 || p * J < o.used))
      throw Error("Choose a positive limit above current usage, or auto.");
    if (!["quota", "sync", "cache", "import", "export", "remove"].includes(r)) throw Error("Unknown data operation.");
    if (s) return {
      ...o,
      action: r,
      path: c,
      requestedMiB: r === "quota" ? p : void 0,
      mode: e.mode,
      use: e.use,
      incoming: e.bytes,
      replacing: r === "import" && !!h
    };
    if (!g() || !e.yes) throw Error("Review with --dry-run and confirm with --yes.");
    if (r === "quota" && await t.quota(p), r === "sync" && await t.sync(e.mode === "on", e.use), r === "cache" && (await t.sync(), await t.cache(c)), r === "remove" && await t.request({ action: r, path: c, expected: h.revision }), r === "import") {
      if (!e.inputPath) throw Error("Missing input file.");
      await t.request({ action: "write", path: c, expected: h?.revision }, {
        size: e.bytes,
        part: async (d) => new Blob([await j("app_package_read", {
          path: e.inputPath,
          offset: d + 8,
          size: e.bytes + 8
        })])
      });
    }
    if (r === "export") {
      if (!e.withFile) throw Error("Supply --out FILE.");
      const d = await t.request({ action: "read", path: c, expected: h.revision });
      if (!(d instanceof Blob)) throw Error("File unavailable.");
      const { token: f } = await G(d);
      if (!g())
        throw await Q(f), Error("App changed.");
      return { path: c, bytes: d.size, __stage: f };
    }
    if ((r === "import" || r === "remove") && await t.flush(), !g()) throw Error("App changed.");
    return t.status();
  }
  if (a === "sync") {
    if (!n.app.page) throw Error("Only self-contained apps can sync saved progress.");
    const t = i.progress(n, l, m), o = t.status();
    if (e.mode === void 0 && e.use === void 0) return o;
    if (!o.available) throw Error("Join a fleet before syncing progress.");
    if (e.mode !== "on" && e.mode !== "off") throw Error("Choose --mode on or off.");
    if (e.use !== void 0 && (e.mode !== "on" || !o.choices.some((r) => r.id === e.use)))
      throw Error("Check available saves with apps sync ID before selecting one.");
    if (s) return { ...o, requested: e.mode, use: e.use };
    if (e.yes !== !0) throw Error("Review sync with --dry-run and confirm with --yes.");
    if (await t.configure(e.mode === "on", e.use), !g()) throw Error("App changed. Check sync status again.");
    return t.status();
  }
  if (a === "cache") {
    const t = n.app.page?.bundle;
    if (!n.app.page) throw Error("Only self-contained pages use the app cache.");
    t && !s && await V(t);
    const o = t ? await Ue(t) : void 0;
    if (!g()) throw Error("The app changed.");
    return { bundle: t, inline: !t, cached: o };
  }
  if (a === "inspect") return q(n, i);
  if (a === "export") {
    if (!U(n).includes("copy")) throw Error("This installation cannot be exported as a copy.");
    const t = oe(n, "copy").app;
    if (t.page?.bundle && !s) {
      if (!e.withFile) throw Error("Use --out FILE to export a complete app.");
      const { archive: o } = await V(t.page.bundle), { token: r } = await G(De(JSON.stringify(t), o));
      if (!g())
        throw await Q(r), Error("App changed.");
      return { ...t, __stage: r };
    }
    return t;
  }
  if (a === "room") {
    if (!n.app.page?.multiplayer) throw Error("This app has no multiplayer room.");
    if (e = { ...e, guest: void 0, lobby: e.action === "host" }, e.action === "join" && e.request) {
      const { entry: o, line: r } = await $(e.request), c = W(o.app, o.link);
      if (!g() || !r || !c || e.code || o.app.id !== n.app.id || !H(n, o))
        throw Error("Review and install the matching game with apps receive first.");
      if (s) return { action: "join", id: n.app.id, thread: r.thread, author: r.author, code: c };
      if (!e.yes) throw Error("Confirm joining the invitation with --yes.");
      e = { ...e, code: c, guest: r.thread === "own" ? void 0 : { thread: r.thread, author: r.author, code: c } };
    }
    if (e.action === "chats") {
      const o = Me(v.latest, v.ownDevices).cards;
      return X().map(({ key: r, title: c, kind: h }) => {
        const p = o.get(v.latest.find((f) => f.thread === r)?.id ?? ""), d = p && !p.conflict && Oe(n, p.move) ? {
          game: p.move.game,
          number: p.move.number,
          player: p.player,
          players: p.players,
          yourTurn: p.yourTurn,
          finished: p.move.done
        } : void 0;
        return { key: r, title: c, kind: h, latest: d };
      });
    }
    if (e.action === "invite" || e.action === "turns")
      if (e.action === "turns") {
        const o = X().find((r) => r.key === (e.group ?? e.fleet) && r.kind === (e.group ? "group" : "fleet"));
        if (!o) throw Error("Choose a conversation from apps room ID --action chats.");
        e = { ...e, fleet: o.key };
      } else {
        const o = R(T(), e.fleet ?? "", "fleet");
        if (e = { ...e, fleet: o.key }, Pe(n, o.key), !s && !e.yes) throw Error("Confirm sending the invitation with --yes.");
        if (s && !C(n)) return {
          action: "invite",
          id: n.app.id,
          thread: o.key,
          recipient: o.label,
          createsRoom: !0,
          included: !0,
          grants: [],
          sent: !1
        };
      }
    let t = C(n);
    if (!t) {
      const o = ["invite", "turns", "browse", "nearby", "local", "offline-host", "offline-join"].includes(e.action ?? "") ? e.action : ze(e, void 0);
      if (o === "status" || s) return { action: o, status: "Offline", connected: 0 };
      I.showTask({ page: "userApp", selected: n.app.id }), await Be();
      for (let r = 0; r < 40 && g() && !C(n); r++) await new Promise((c) => setTimeout(c, 50));
      t = C(n);
    }
    if (!g() || !t) throw Error("Open the current app in the main AMS window.");
    if (!s && ["turns", "invite", "host", "join", "match", "nearby", "local", "browse", "offline-host", "offline-join"].includes(e.action ?? ""))
      for (let o = 0; o < 160; o++) {
        if (!g() || C(n) !== t) throw Error("Reopen the current game.");
        if (t({ action: "status" }, !0).ready) break;
        if (o === 159) throw Error("Wait for the game to load and choose a save if needed.");
        await new Promise((r) => setTimeout(r, 50));
      }
    return t(e, s);
  }
  if (a === "setup") {
    const t = O(n) && (n.app.setup?.launch ?? "client") === "client", o = !!n.binding || !!n.attachments?.services.length, r = !!n.attachments?.drives.length;
    if (!n.instance || !t && !o && !r)
      throw Error("This app has no local actions to set up.");
    if (je(n.app) && !n.binding || (n.app.setup?.drives.length || n.app.setup?.services.length) && !n.attachments)
      throw Error("Bind the required connections before setting up launch.");
    const c = t ? await pe({ subject: F(n), action: "read" }) : void 0;
    if (!g()) throw Error("App changed. Inspect it again.");
    const h = [
      ...o ? ["Connect services"] : [],
      ...r ? ["Mount drives"] : [],
      ...t ? ["Launch chosen program"] : []
    ], p = { id: n.app.id, program: c, connections: ne(n), actions: h, saved: !s };
    if (s) return p;
    if (!e.yes || t && !c) throw Error("Select the local program with apps program, then confirm setup with --yes.");
    if (n.app.client?.alternative && (x.set(Y(n.app.id), "native", !0), x.error))
      throw Error(x.error);
    return x.setup(re(n), o, r, t), p;
  }
  if (a === "program") {
    if (!O(n) || !n.instance) throw Error("This app has no installed desktop client.");
    if (!s && !e.yes) throw Error("Confirm the trusted program with --yes.");
    return { subject: F(n) };
  }
  if (a === "share") return rt(n, e, g);
  if (a === "remove") {
    if (!s) {
      if (!e.yes) throw Error("Confirm fleet removal with --yes.");
      if (await i.remove(n.app.id), !w() || u(e.id)) throw Error("Removal could not be verified. Inspect the fleet.");
    }
    return { id: n.app.id, name: n.app.name, removed: !s, retained: ["data", "grants"] };
  }
  if (a === "bind" || a === "update" || a === "edit") {
    let t;
    if (a === "bind") t = z(n, e);
    else if (a === "edit") {
      const o = B(e.package ?? "").app;
      if (o.id !== n.app.id || o.view !== n.app.view || o.client?.kind !== n.app.client?.kind || Fe(o.version, n.app.version) <= 0)
        throw Error("Use the same app ID and type with a newer version.");
      if (n.source !== "own" && (n.source !== "copy" || o.visibility !== n.app.visibility))
        throw Error("Only independent copies can be edited. Keep their original visibility.");
      t = se(n, o), n.source === "copy" && (t = _({ ...t, customizedFrom: n.customizedFrom ?? n.app.version }));
    } else t = B(e.package ?? "", n);
    if (a !== "bind") {
      t = z(t, e);
      for (const { app: o } of t.app.setup?.apps ?? []) {
        if (n.source === "copy" && n.app.setup?.apps.some((c) => JSON.stringify(c.app) === JSON.stringify(o))) continue;
        const r = u(o.id);
        if (!r || !Le(r, t.app.visibility ?? "private") || _e([r], o) !== "installed")
          throw Error("Install and verify the companion first: " + o.name);
      }
    }
    if (!s && (a === "edit" ? await i.install(t, [], n) : await i.save(t), !w() || JSON.stringify(u(e.id)) !== JSON.stringify(t)))
      throw Error("App changed. Inspect it before retrying.");
    return { ...A(t, i), previous: n, saved: !s };
  }
  if (a === "launch") {
    if (e.link && !Je(e.link, n.app)) throw Error("Invalid app link.");
    if ("allow" in e) throw Error("Use apps setup for local actions and Sharing for resource access.");
    if (s) return { ...await q(n, i, !!e.connect), connect: !!e.connect };
    const t = await Ke(i, n, P, e.link, { current: g, connect: !!e.connect });
    if (!t) throw Error("Check the app’s device requirements.");
    return { id: n.app.id, launched: t };
  }
  throw Error("Unknown app command.");
}
async function lt(i) {
  const e = new me();
  let s = !1;
  e.onmessage = async ({ id: a, expires: l, request: m }) => {
    let w;
    try {
      if (s || Date.now() > l || !I.backendConnected) throw Error("Desktop busy or offline. Retry shortly.");
      s = !0;
      try {
        const u = await st(i, m);
        w = { ok: !0, command: m.op, dryRun: m["dry-run"] === !0, result: u };
      } finally {
        s = !1;
      }
    } catch (u) {
      w = { ok: !1, error: u instanceof Error ? u.message : String(u) };
    }
    await j("finish_app_command", { id: a, reply: w }).catch(() => console.warn("App command expired"));
  }, await j("connect_app_commands", { channel: e });
}
export {
  st as appCommand,
  lt as connectAppCommands
};

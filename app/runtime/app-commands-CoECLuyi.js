import { i as J, C as ge } from "./core-BGGCaPHL.js";
import { a as I, M as W, s as ye, b as be, c as Ee, r as ke, i as Ce, p as z, d as Se, e as Ie, m as xe, f as G, g as Ne, h as Te, n as x, j as g, k as Q, l as Ae, o as Me, q as Re, t as oe, u as ne, v as V, w as re, x as b, y as Ue, z as De, A as X, B as Y, C as Z, D as Oe, E as Pe, F as ze, G as se, H as Be, I as Le, J as $, K as _e, L as Fe, N as A, O as Je, P as Ke, Q as B, R as je, S as K, T as ce, U as M, V as q, W as pe, X as He, Y as de, Z as H, _ as We, $ as Ge, a0 as Qe, a1 as Ve, a2 as ee, a3 as Xe, a4 as Ye, a5 as Ze, a6 as $e, a7 as qe, a8 as et, a9 as tt, aa as it, ab as j, ac as at, ad as le, ae as ot, af as nt, ag as rt, ah as st, ai as ct, aj as pt, ak as dt } from "./browser-app.svelte-CoyHmtwy.js";
import { l as fe } from "./index-UnBhzYD0.js";
const L = () => pt([]), O = (o) => $e(o, (e) => I.isMyDevice(e));
function he() {
  return { services: qe(L()).flatMap((e) => {
    const c = et(e);
    return c ? [{ key: c.host + ":" + c.site, label: e.title, detail: e.detail, ref: c }] : [];
  }), folders: tt() };
}
function D() {
  return it().filter((o) => o.kind === "fleet" && o.key !== "own").map((o) => ({ key: o.key, label: o.title, verified: !!j(o), row: o }));
}
async function ue(o) {
  if (!b.supportsChanges) throw Error("Chat search is unavailable. Check the desktop and node versions.");
  const e = await b.search("AMS app", !1, void 0, o);
  return { items: e.flatMap((n) => {
    const f = b.threads.find((w) => w.key === n.thread);
    return !f || f.inactive || b.prefs[n.thread]?.block === "1" || b.ownDevices.has(n.author) || !n.text.startsWith("AMS app · ") ? [] : [{
      key: n.seq + ":" + n.id,
      name: n.text.split(`
`, 1)[0].slice(10),
      from: f.title,
      author: n.author,
      at: n.at,
      hit: n
    }];
  }), before: e.length === 40 ? e[e.length - 1].seq : void 0 };
}
async function we(o) {
  const e = Number(o.split(":")[0]);
  if (!Number.isSafeInteger(e) || e <= 0) throw Error("Use a card key from apps inbox.");
  const c = (await ue(e + 1)).items.find((w) => w.key === o), n = c && await b.originalMessage(c.hit), f = n && b.threads.find((w) => w.key === n.thread);
  if (!n || !f || f.inactive || b.prefs[f.key]?.block === "1" || b.ownDevices.has(n.author))
    throw Error("The original invitation is unavailable.");
  return { line: n, thread: f };
}
async function te(o) {
  const { line: e, thread: c } = await we(o);
  if (oe(e.text))
    return { entry: { ...(await at(e)).entry, receivedFrom: e.author }, line: e };
  const n = !e.attachment && ne(e.text);
  if (!n || !re(n, e.author, b.ownDevices, c.kind === "group"))
    throw Error("The original invitation is unavailable or addressed to another fleet.");
  return { entry: { ...n, receivedFrom: e.author }, line: e };
}
function U(o, e, c) {
  const n = o.find((w) => w.key === e);
  if (n) return n;
  const f = o.filter((w) => w.label.toLowerCase() === e.toLowerCase());
  if (f.length !== 1) throw Error((f.length ? "Ambiguous " : "Unknown ") + c + ". Use an exact key from apps " + (c === "fleet" ? "fleets" : "resources") + ".");
  return f[0];
}
function _(o, e) {
  const { service: c, folder: n, "extra-service": f, drive: w } = e;
  if (n && e["clear-folder"]) throw Error("Choose a folder or clear its shortcut.");
  if (!c && !n && !f && !w && !e["clear-folder"]) {
    if (e.op === "bind") throw Error("Specify a service, folder or setup slot.");
    return o;
  }
  if (o.source === "hosted" || o.source === "client")
    throw Error("This invitation keeps its original host and connections.");
  const u = he(), h = (v) => U(u.services, v, "service").ref, y = (v) => U(u.folders, v, "folder").ref, s = f || w ? {
    services: f?.map(h) ?? o.attachments?.services ?? [],
    drives: w?.map(y) ?? o.attachments?.drives ?? []
  } : o.attachments;
  return H({
    ...o,
    binding: c ? h(c) : o.binding,
    folder: e["clear-folder"] ? void 0 : n ? y(n) : o.folder,
    attachments: s
  });
}
function F(o, e) {
  if (JSON.parse(o)?.format !== "ams.app/v1") throw Error("Expected an original ams.app/v1 definition.");
  const { app: c, mode: n } = z(o);
  if (!e) return H({ app: c, mode: n, source: "own" });
  if (e.app.id !== c.id || e.source !== "own")
    throw Error("Update requires your own original with the same ID.");
  return de(e, c);
}
function T(o, e) {
  const c = pe(o), n = {
    launch: M.get(c, "launch", !1),
    map: M.get(c, "map", !1),
    mount: M.get(c, "mount", !1)
  }, f = L();
  return {
    record: o,
    access: nt(o),
    delivery: O(o),
    setup: n,
    steps: ot(o, f, e.installed),
    issues: le(o, f, n.map, e.installed)
  };
}
async function ie(o, e, c = !1) {
  const n = T(o, e), f = B(o) ? await fe({ subject: K(o), action: "read" }) : void 0;
  return c && (n.issues = le(o, L(), !0, e.installed)), B(o) && !f && (o.app.setup?.launch ?? "client") === "client" && n.issues.push("Choose a program on this device"), { ...n, program: f };
}
async function lt(o, e, c) {
  if (!e.fleet || !["use-mine", "run-their-own", "join-me"].includes(e.mode ?? ""))
    throw Error("Choose a fleet and sharing mode.");
  const n = U(D(), e.fleet, "fleet"), f = e.mode === "join-me", u = f ? A(o)?.({ action: "status" }, !0)?.link : void 0;
  if (f && (!o.app.page?.multiplayer || !u)) throw Error("Host a live app room before inviting a player.");
  const h = O(o).find((p) => p === "copy" === (f || e.mode === "run-their-own"));
  if (!h) throw Error("Sharing mode unavailable. Check the app’s origin, visibility and connections.");
  if (e.grant && (h === "copy" || !e["dry-run"] && !e.yes))
    throw Error("Only a confirmed service invitation can grant access.");
  if (f) {
    const p = A(o);
    if (!p || !c()) throw Error("Host the game again.");
    const m = await p({ action: "invite", fleet: n.key, yes: !0 }, !!e["dry-run"]);
    return {
      id: o.app.id,
      fleet: n.key,
      recipient: n.label,
      delivery: h,
      link: u,
      packageBytes: m.packageBytes,
      resources: [],
      grants: [],
      sent: m.sent
    };
  }
  const y = se(o, h), s = o.app.visibility === "public" ? void 0 : j(n.row);
  if (o.app.visibility !== "public" && !s) throw Error("Private apps need a verified fleet chat.");
  const { text: v, file: i } = await rt(y, s), t = () => {
    if (!c() || !O(o).includes(h)) return !1;
    const p = U(D(), e.fleet, "fleet");
    return p.key === n.key && p.label === n.label && (!s || JSON.stringify(j(p.row)) === JSON.stringify(s));
  };
  if (!t()) throw Error("The invitation changed. Review again.");
  const a = h !== "copy" ? await st() : [];
  if (!t()) throw Error("The invitation changed. Review again.");
  const r = () => dt(o, h, U(D(), n.key, "fleet").row, a), l = e.grant ? r() : void 0;
  let d = l?.managed;
  if (!l && a.length)
    try {
      d = r().managed;
    } catch {
    }
  if (!e["dry-run"])
    try {
      await ct(n.row, v, t, l, r, i);
    } catch (p) {
      throw l ? Error("Send incomplete. Check Sharing before retrying. Access may have been saved. " + String(p)) : p;
    }
  return {
    id: o.app.id,
    fleet: n.key,
    recipient: n.label,
    delivery: h,
    link: u,
    packageBytes: i?.blob?.size,
    resources: ce(y),
    managed: d,
    grants: l?.scopes.filter((p) => !p.existing) ?? [],
    sent: !e["dry-run"]
  };
}
function ae(o) {
  return o.ready && !o.error && !ee.locked && o.policy === ee.policy && o.securityScope === (I.fleetNetworkId ?? "");
}
async function ft(o, e) {
  if (!ae(o)) throw Error("Unlock AMS and wait for the current fleet to finish loading.");
  const c = e["dry-run"] === !0, { op: n } = e, f = I.fleetNetworkId, w = I.localId, u = () => ae(o) && f === I.fleetNetworkId && w === I.localId, h = (i) => o.installed.find((t) => t.app.id === i);
  if (n === "storage") {
    if (e.clean && e["limit-mib"] !== void 0) throw Error("Choose either --clean or --limit-mib.");
    const i = Number(e["limit-mib"]);
    if (e["limit-mib"] !== void 0 && (!Number.isSafeInteger(i * W) || !Number.isSafeInteger(i) || i < 1))
      throw Error("Enter a positive whole number of MiB.");
    if ((e.clean || i) && !c && !e.yes)
      throw Error("Review storage with --dry-run and confirm with --yes.");
    return i && !c && ye(i), {
      ...await be(!!e.clean && !c),
      targetMiB: i || void 0,
      clean: !!e.clean
    };
  }
  if (e.bundleInput) {
    const { path: i, size: t } = e.bundleInput;
    await Ee(t);
    const a = await ke(i, t);
    if (!a || !u()) throw Error("Package unavailable.");
    if (await Ce(a, z) !== e.package || !u()) throw Error("The app changed. Review it again.");
  } else if (e.package) {
    const i = z(e.package).app.page?.bundle;
    if (i) {
      const t = (n === "edit" || n === "update") && h(e.id)?.app.page?.bundle;
      if (!t || t.sha256 !== i.sha256 || t.bytes !== i.bytes || t.unpacked !== i.unpacked || t.files !== i.files)
        throw Error("Supply the complete .amsapp file for new or changed content.");
    }
  }
  if (n === "widget" || n === "library" || n === "hide" || n === "show") {
    const i = [
      ...Se.map((p) => ({ key: p, id: "builtin:" + p, name: Ie[p], source: "builtin" })),
      ...o.installed.map((p) => ({
        key: xe(p),
        id: p.app.id,
        name: p.app.name,
        source: p.source,
        version: p.app.version
      }))
    ], t = (p) => p.source === "builtin" ? Ye(p.key) : q(p.id), a = (p) => {
      const { key: m, ...N } = p, k = o.installed.find((S) => S.app.id === N.id), C = k && G(k) ? Xe(k) ? "on" : "off" : void 0, R = (o.widgets ?? []).filter((S) => S.pin.key === t(p)).map(({ id: S, size: E, page: P, column: me, row: ve }) => ({ id: S, size: E, page: P, column: me, row: ve, ...C ? { snapshot: C } : {} }));
      return { ...N, hidden: o.hidden.has(m), quickLaunch: o.shortcuts.includes(m), widgets: R };
    };
    if (n === "library") return i.map(a);
    const r = i.find((p) => p.id === e.id);
    if (!r) throw Error("Unknown app. Use an ID from apps library.");
    if (n === "widget") {
      const p = t(r), m = o.installed.find((E) => E.app.id === r.id);
      if (e.snapshot !== void 0) {
        if (e.snapshot !== "on" && e.snapshot !== "off") throw Error("Use --snapshot on or off.");
        if (!m || !G(m)) throw Error("Snapshots require a web app widget.");
      }
      const N = Ze.map(
        (E, P) => ({
          id: "slot-" + P,
          pin: { key: E, title: E },
          size: "small",
          page: 0,
          row: 0,
          column: P * 2
        })
      ), k = o.widgets ?? N, C = k.find((E) => E.pin.key === p), R = e.size ?? C?.size ?? "small";
      if (R !== "small" && R !== "large") throw Error("Use --size small or large.");
      const S = {
        id: C?.id ?? crypto.randomUUID(),
        size: R,
        pin: { key: p, title: r.name, pinned: !0 },
        page: C?.page ?? 0,
        row: C?.row ?? 2,
        column: C?.column ?? 0
      };
      if (!c) {
        if (await o.saveWidgets([S, ...k.filter((E) => E !== C)], N), !u() || !a(r).widgets.some((E) => E.id === S.id && E.size === R))
          throw Error("Widget changed. Check apps library before retrying.");
        if (m && e.snapshot !== void 0) {
          if (!o.installed.includes(m)) throw Error("App changed. Check apps library before retrying.");
          await Ne(Te(m), e.snapshot === "on");
        }
      }
      return e.snapshot === void 0 ? S : { ...S, snapshot: e.snapshot };
    }
    const l = a(r), d = n === "hide";
    if (!c && l.hidden !== d && (await o.showOnHome(r.key, !d), !u() || a(r).hidden !== d))
      throw Error("Home changed. Check apps library.");
    return { ...a(r), targetHidden: d, clearsQuickLaunch: d && l.quickLaunch };
  }
  if (n === "list") return o.installed.map((i) => {
    const { id: t, name: a, version: r, view: l, visibility: d } = i.app;
    return {
      id: t,
      name: a,
      version: r,
      view: l,
      visibility: d ?? "private",
      tags: i.app.tags ?? [],
      source: i.source,
      delivery: O(i),
      multiplayer: !!i.app.page?.multiplayer,
      players: i.app.page?.multiplayer ? i.app.page.players ?? 8 : void 0,
      ...i.app.page?.dropIn ? { dropIn: !0 } : {}
    };
  });
  if (n === "resources") return he();
  if (n === "fleets") return D().map(({ key: i, label: t, verified: a, row: r }) => ({ key: i, label: t, verified: a, online: r.peers.some((l) => l.online) }));
  if (n === "inbox") {
    const i = e.before === void 0 ? void 0 : Number(e.before);
    if (i !== void 0 && (!Number.isSafeInteger(i) || i <= 0)) throw Error("Invalid inbox cursor.");
    const { items: t, before: a } = await ue(i);
    if (!u()) throw Error("The current fleet changed.");
    return { items: t.map(({ hit: r, ...l }) => l), before: a };
  }
  let y;
  if (n === "catalog") {
    const i = e.action ?? "browse";
    if (i === "alerts" && e.mode !== void 0) {
      if (e.mode !== "on" && e.mode !== "off") throw Error("Choose on or off.");
      const t = e.mode === "on";
      if (!c) {
        if (!e.yes) throw Error("Confirm changing App Library notifications with --yes.");
        if (await x.set("apps", t), x.error) throw Error(x.error);
      }
      return { action: i, enabled: t };
    }
    if (i === "alerts" || i === "read") {
      const t = await x.appHistory();
      if (!u()) throw Error("The current fleet changed.");
      if (i === "read") {
        const a = t.find((r) => String(r.id) === e.request);
        if (!a) throw Error("Choose an alert ID from catalog --action alerts.");
        if (!c) {
          if (!e.yes) throw Error("Confirm marking the notification read with --yes.");
          await x.change({ action: "read", id: a.id });
        }
        return { action: i, alert: String(a.id), event: a.appEvent };
      }
      return {
        enabled: x.prefs.apps,
        banners: x.prefs.enabled,
        updates: g.updateCount,
        historyUnavailable: x.storageError,
        items: t.map((a) => ({
          alert: String(a.id),
          event: a.appEvent,
          at: a.at,
          read: !!a.read,
          title: a.title,
          body: a.body,
          request: g.requests.find((r) => r.ref === a.appRef)?.id ?? g.jobs.find((r) => r.ref === a.appRef)?.nonce
        }))
      };
    }
    if (i === "browse" || i === "updates") {
      g.scan();
      const t = Date.now() + 6200;
      for (; g.scanning && u() && Date.now() < t; ) await new Promise((a) => setTimeout(a, 80));
      if (!u()) throw Error("The current fleet changed.");
      return g.fleets.filter((a) => !e.fleet || e.fleet === a.thread).map((a) => ({
        fleet: a.thread,
        title: a.title,
        apps: a.apps.filter((r) => i === "browse" || r.availability.state === "update").map(({ item: { icon: r, ...l }, availability: d }) => ({ ...l, availability: d }))
      })).filter((a) => a.apps.length);
    }
    if (i === "status") return {
      requests: g.requests.map((t) => ({ request: t.id, fleet: t.thread, title: t.title, id: t.record.app.id, version: t.record.app.version })),
      downloads: g.jobs.map((t) => ({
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
    if (i === "get" || i === "request") {
      const t = g.fleets.find((r) => r.thread === e.fleet)?.apps.find((r) => r.item.id === e.id);
      if (!t || t.item.visibility === "public" != (i === "get"))
        throw Error("Browse first. Use get for public apps and request for apps that need approval.");
      if (t.availability.state !== "available" && t.availability.state !== "update")
        throw Error("No compatible update from this source. Check catalog --action updates.");
      const a = { action: i, fleet: t.thread, id: t.item.id, version: t.item.version, grants: [], availability: t.availability };
      if (c) return a;
      if (!e.yes) throw Error("Confirm the download or request with --yes.");
      return { ...a, request: g.request(t) };
    }
    if (i === "retry" || i === "dismiss") {
      const t = g.jobs.find((l) => l.nonce === e.request);
      if (!t) throw Error("Choose a download from catalog --action status.");
      const a = i === "retry" ? g.retryOffer(t.nonce) : void 0, r = { action: i, fleet: t.thread, id: t.item.id, version: t.item.version, state: t.state, visibility: t.item.visibility };
      if (c) return r;
      if (!e.yes) throw Error("Confirm the download action with --yes.");
      return a ? { ...r, request: g.request(a) } : (g.dismiss(t.nonce), { ...r, dismissed: !0 });
    }
    if (i === "approve" || i === "decline") {
      const t = g.requests.find((r) => r.id === e.request);
      if (!t) throw Error("Check the pending requests with catalog --action status.");
      const a = { action: i, fleet: t.thread, title: t.title, id: t.record.app.id, version: t.record.app.version, grants: [] };
      if (c) return a;
      if (!e.yes) throw Error("Confirm the decision with --yes.");
      return await g.decide(t, i === "approve"), { ...a, answered: !0 };
    }
    if (i !== "install") throw Error("Unknown catalog action.");
    y = g.review(e.request ?? "");
  }
  if (n === "validate" || n === "install" || n === "create" || n === "receive" || y) {
    if (!y && n !== "receive" && !e.package) throw Error("Missing package.");
    const { audience: i, link: t, ...a } = y ? { ...y, link: void 0, audience: void 0 } : n === "receive" ? (await te(e.id ?? "")).entry : n === "create" ? { ...F(e.package), link: void 0, audience: void 0 } : z(e.package);
    if (!u()) throw Error("The current fleet changed.");
    let r = _(a, e);
    const l = r.app.id, d = n === "receive" || n === "install" || y ? h(l) : void 0;
    if (n === "receive" || d || y) {
      if (d && Q(d, r)) return { ...T(d, o), installed: !0, link: t };
      if (d) {
        if (e.service || e.folder || e["extra-service"] || e.drive)
          throw Error("Update first, then use apps bind to change connections.");
        r = Ae(d, r);
      }
      if (!c && !e.yes) throw Error("Review with --dry-run, then confirm with --yes.");
    }
    if (n === "validate") return { ...T(r, o), link: t, installed: !!h(l) };
    if (new TextEncoder().encode(JSON.stringify(r)).length - Me(r.app) > Re)
      throw Error("This setup is too large. Include fewer companion apps.");
    const { changes: p } = o.planInstall(r, [], d), m = d ? {
      from: d.app.version,
      to: r.app.version,
      replacesEdits: !!d.customizedFrom,
      senderVerified: !!d.receivedFrom
    } : void 0;
    if (c) return { ...T(r, o), link: t, installing: p.map((C) => C.id), update: m };
    const N = await o.install(r, [], d), k = h(l);
    if (!u() || !k || k.instance !== N)
      throw Error("Installation changed. Inspect the app before retrying.");
    return y && (g.dismiss(e.request), I.toast("ok", k.app.name + (m ? " updated to v" + k.app.version : " installed"))), { ...T(k, o), installed: !0, link: t, update: m };
  }
  if (n === "room" && e.action === "decline" && e.request?.includes(":")) {
    const { line: i, thread: t } = await we(e.request), a = i.attachment ? oe(i.text) : void 0, r = i.attachment ? void 0 : ne(i.text), l = a?.room ?? (r && V(r.app, r.link)), d = a ?? r;
    if (!u() || !d || !l || d.app.id !== e.id || t.kind !== "fleet" || t.key === "own" || !re(d, i.author, b.ownDevices, !1)) throw Error("Choose a direct game invitation from apps inbox.");
    const p = { action: "decline", id: d.app.id, thread: t.key, author: i.author };
    if (c) return p;
    if (!e.yes) throw Error("Confirm declining the invitation with --yes.");
    return { ...p, declined: !0, notified: await Ue(i, d.app.id, l) };
  }
  const s = h(e.id);
  if (!s) throw Error("Unknown app ID. Run apps list.");
  const v = () => u() && h(e.id) === s;
  if (n === "data") {
    if (!s.app.page) throw Error("Select a self-contained app.");
    const i = o.data(s, f, w), t = await i.status(), a = String(e.action ?? "status");
    if (a === "status") return t;
    const r = e.path;
    r !== void 0 && De(r);
    const l = t.files.find((p) => p.path === r);
    if (["remove", "export"].includes(a) && !l) throw Error("Choose an existing path from apps data ID.");
    if (a === "import" && (!r || !Number.isSafeInteger(e.bytes) || e.bytes < 0)) throw Error("Supply a file and path.");
    if (a === "sync" && (!t.available || !["on", "off"].includes(e.mode ?? "") || e.use && (e.mode !== "on" || !t.conflicts.flat().some((p) => p.id === e.use))))
      throw Error("Review the fleet and available versions with apps data ID.");
    const d = e["limit-mib"] === "auto" ? null : Number(e["limit-mib"]);
    if (a === "quota" && d !== null && (!Number.isInteger(d) || d < 1 || d * W < t.used))
      throw Error("Choose a positive limit above current usage, or auto.");
    if (!["quota", "sync", "cache", "import", "export", "remove"].includes(a)) throw Error("Unknown data operation.");
    if (c) return {
      ...t,
      action: a,
      path: r,
      requestedMiB: a === "quota" ? d : void 0,
      mode: e.mode,
      use: e.use,
      incoming: e.bytes,
      replacing: a === "import" && !!l
    };
    if (!v() || !e.yes) throw Error("Review with --dry-run and confirm with --yes.");
    if (a === "quota" && await i.quota(d), a === "sync" && await i.sync(e.mode === "on", e.use), a === "cache" && (await i.sync(), await i.cache(r)), a === "remove" && await i.request({ action: a, path: r, expected: l.revision }), a === "import") {
      if (!e.inputPath) throw Error("Missing input file.");
      await i.request({ action: "write", path: r, expected: l?.revision }, {
        size: e.bytes,
        part: async (p) => new Blob([await J("app_package_read", {
          path: e.inputPath,
          offset: p + 8,
          size: e.bytes + 8
        })])
      });
    }
    if (a === "export") {
      if (!e.withFile) throw Error("Supply --out FILE.");
      const p = await i.request({ action: "read", path: r, expected: l.revision });
      if (!(p instanceof Blob)) throw Error("File unavailable.");
      const { token: m } = await X(p);
      if (!v())
        throw await Y(m), Error("App changed.");
      return { path: r, bytes: p.size, __stage: m };
    }
    if ((a === "import" || a === "remove") && await i.flush(), !v()) throw Error("App changed.");
    return i.status();
  }
  if (n === "sync") {
    if (!s.app.page) throw Error("Only self-contained apps can sync saved progress.");
    const i = o.progress(s, f, w), t = i.status();
    if (e.mode === void 0 && e.use === void 0) return t;
    if (!t.available) throw Error("Join a fleet before syncing progress.");
    if (e.mode !== "on" && e.mode !== "off") throw Error("Choose --mode on or off.");
    if (e.use !== void 0 && (e.mode !== "on" || !t.choices.some((a) => a.id === e.use)))
      throw Error("Check available saves with apps sync ID before selecting one.");
    if (c) return { ...t, requested: e.mode, use: e.use };
    if (e.yes !== !0) throw Error("Review sync with --dry-run and confirm with --yes.");
    if (await i.configure(e.mode === "on", e.use), !v()) throw Error("App changed. Check sync status again.");
    return i.status();
  }
  if (n === "cache") {
    const i = s.app.page?.bundle;
    if (!s.app.page) throw Error("Only self-contained pages use the app cache.");
    i && !c && await Z(i);
    const t = i ? await Oe(i) : void 0;
    if (!v()) throw Error("The app changed.");
    return { bundle: i, inline: !i, cached: t };
  }
  if (n === "inspect") return {
    ...await ie(s, o),
    canMakeMine: ze(s),
    newerOriginal: Pe(s, o.installed, g.fleets)
  };
  if (n === "make-mine") {
    if (!c && !e.yes) throw Error("Preview with --dry-run, then confirm with --yes.");
    const i = await o.createMine(s, e, !!c);
    if (!u()) throw Error("The current fleet changed.");
    return { ...T(i, o), installed: !c, grants: [] };
  }
  if (n === "export") {
    if (!O(s).includes("copy")) throw Error("This installation cannot be exported as a copy.");
    const i = se(s, "copy").app;
    if (i.page?.bundle && !c) {
      if (!e.withFile) throw Error("Use --out FILE to export a complete app.");
      const { archive: t } = await Z(i.page.bundle), { token: a } = await X(Be(JSON.stringify(i), t));
      if (!v())
        throw await Y(a), Error("App changed.");
      return { ...i, __stage: a };
    }
    return i;
  }
  if (n === "room") {
    if (!s.app.page?.multiplayer) throw Error("This app has no multiplayer room.");
    if (e = { ...e, guest: void 0, lobby: e.action === "host" }, e.action === "join" && e.request) {
      const { entry: t, line: a } = await te(e.request), r = V(t.app, t.link);
      if (!v() || !a || !r || e.code || t.app.id !== s.app.id || !Q(s, t))
        throw Error("Review and install the matching game with apps receive first.");
      if (c) return { action: "join", id: s.app.id, thread: a.thread, author: a.author, code: r };
      if (!e.yes) throw Error("Confirm joining the invitation with --yes.");
      e = { ...e, code: r, guest: a.thread === "own" ? void 0 : { thread: a.thread, author: a.author, code: r } };
    }
    if (e.action === "chats") {
      const t = Le(b.latest, b.ownDevices).cards;
      return $().map(({ key: a, title: r, kind: l }) => {
        const d = t.get(b.latest.find((m) => m.thread === a)?.id ?? ""), p = d && !d.conflict && _e(s, d.move) ? {
          game: d.move.game,
          number: d.move.number,
          player: d.player,
          players: d.players,
          yourTurn: d.yourTurn,
          finished: d.move.done
        } : void 0;
        return { key: a, title: r, kind: l, latest: p };
      });
    }
    if (e.action === "invite" || e.action === "turns")
      if (e.action === "turns") {
        const t = $().find((a) => a.key === (e.group ?? e.fleet) && a.kind === (e.group ? "group" : "fleet"));
        if (!t) throw Error("Choose a conversation from apps room ID --action chats.");
        e = { ...e, fleet: t.key };
      } else {
        const t = U(D(), e.fleet ?? "", "fleet");
        if (e = { ...e, fleet: t.key }, Fe(s, t.key), !c && !e.yes) throw Error("Confirm sending the invitation with --yes.");
        if (c && !A(s)) return {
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
    let i = A(s);
    if (!i) {
      const t = ["invite", "turns", "browse", "nearby", "local", "offline-host", "offline-join"].includes(e.action ?? "") ? e.action : Je(e, void 0);
      if (t === "status" || c) return { action: t, status: "Offline", connected: 0 };
      I.showTask({ page: "userApp", selected: s.app.id }), await Ke();
      for (let a = 0; a < 40 && v() && !A(s); a++) await new Promise((r) => setTimeout(r, 50));
      i = A(s);
    }
    if (!v() || !i) throw Error("Open the current app in the main AMS window.");
    if (!c && ["turns", "invite", "host", "join", "match", "nearby", "local", "browse", "offline-host", "offline-join"].includes(e.action ?? ""))
      for (let t = 0; t < 160; t++) {
        if (!v() || A(s) !== i) throw Error("Reopen the current game.");
        if (i({ action: "status" }, !0).ready) break;
        if (t === 159) throw Error("Wait for the game to load and choose a save if needed.");
        await new Promise((a) => setTimeout(a, 50));
      }
    return i(e, c);
  }
  if (n === "setup") {
    const i = B(s) && (s.app.setup?.launch ?? "client") === "client", t = !!s.binding || !!s.attachments?.services.length, a = !!s.attachments?.drives.length;
    if (!s.instance || !i && !t && !a)
      throw Error("This app has no local actions to set up.");
    if (je(s.app) && !s.binding || (s.app.setup?.drives.length || s.app.setup?.services.length) && !s.attachments)
      throw Error("Bind the required connections before setting up launch.");
    const r = i ? await fe({ subject: K(s), action: "read" }) : void 0;
    if (!v()) throw Error("App changed. Inspect it again.");
    const l = [
      ...t ? ["Connect services"] : [],
      ...a ? ["Mount drives"] : [],
      ...i ? ["Launch chosen program"] : []
    ], d = { id: s.app.id, program: r, connections: ce(s), actions: l, saved: !c };
    if (c) return d;
    if (!e.yes || i && !r) throw Error("Select the local program with apps program, then confirm setup with --yes.");
    if (s.app.client?.alternative && (M.set(q(s.app.id), "native", !0), M.error))
      throw Error(M.error);
    return M.setup(pe(s), t, a, i), d;
  }
  if (n === "program") {
    if (!B(s) || !s.instance) throw Error("This app has no installed desktop client.");
    if (!c && !e.yes) throw Error("Confirm the trusted program with --yes.");
    return { subject: K(s) };
  }
  if (n === "share") return lt(s, e, v);
  if (n === "remove") {
    if (!c) {
      if (!e.yes) throw Error("Confirm fleet removal with --yes.");
      if (await o.remove(s.app.id), !u() || h(e.id)) throw Error("Removal could not be verified. Inspect the fleet.");
    }
    return { id: s.app.id, name: s.app.name, removed: !c, retained: ["data", "grants"] };
  }
  if (n === "bind" || n === "update" || n === "edit") {
    let i;
    if (n === "bind") i = _(s, e);
    else if (n === "edit") {
      const t = F(e.package ?? "").app;
      if (t.id !== s.app.id || t.view !== s.app.view || t.client?.kind !== s.app.client?.kind || He(t.version, s.app.version) <= 0)
        throw Error("Use the same app ID and type with a newer version.");
      if (s.source !== "own" && (s.source !== "copy" || t.visibility !== s.app.visibility))
        throw Error("Only independent copies can be edited. Keep their original visibility.");
      i = de(s, t), s.source === "copy" && (i = H({ ...i, customizedFrom: s.customizedFrom ?? s.app.version }));
    } else i = F(e.package ?? "", s);
    if (n !== "bind") {
      i = _(i, e);
      for (const { app: t } of i.app.setup?.apps ?? []) {
        if (s.source === "copy" && s.app.setup?.apps.some((r) => JSON.stringify(r.app) === JSON.stringify(t))) continue;
        const a = h(t.id);
        if (!a || !We(a, i.app.visibility ?? "private") || Ge([a], t) !== "installed")
          throw Error("Install and verify the companion first: " + t.name);
      }
    }
    if (!c && (n === "edit" ? await o.install(i, [], s) : await o.save(i), !u() || JSON.stringify(h(e.id)) !== JSON.stringify(i)))
      throw Error("App changed. Inspect it before retrying.");
    return { ...T(i, o), previous: s, saved: !c };
  }
  if (n === "launch") {
    if (e.link && !Qe(e.link, s.app)) throw Error("Invalid app link.");
    if ("allow" in e) throw Error("Use apps setup for local actions and Sharing for resource access.");
    if (c) return { ...await ie(s, o, !!e.connect), connect: !!e.connect };
    const i = await Ve(o, s, L, e.link, { current: v, connect: !!e.connect });
    if (!i) throw Error("Check the app’s device requirements.");
    return { id: s.app.id, launched: i };
  }
  throw Error("Unknown app command.");
}
async function mt(o) {
  const e = new ge();
  let c = !1;
  e.onmessage = async ({ id: n, expires: f, request: w }) => {
    let u;
    try {
      if (c || Date.now() > f || !I.backendConnected) throw Error("Desktop busy or offline. Retry shortly.");
      c = !0;
      try {
        const h = await ft(o, w);
        u = { ok: !0, command: w.op, dryRun: w["dry-run"] === !0, result: h };
      } finally {
        c = !1;
      }
    } catch (h) {
      u = { ok: !1, error: h instanceof Error ? h.message : String(h) };
    }
    await J("finish_app_command", { id: n, reply: u }).catch(() => console.warn("App command expired"));
  }, await J("connect_app_commands", { channel: e });
}
export {
  ft as appCommand,
  mt as connectAppCommands
};

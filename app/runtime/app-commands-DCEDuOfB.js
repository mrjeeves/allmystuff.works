import { i as K, C as ye } from "./core-BGGCaPHL.js";
import { a as I, M as G, s as be, b as Ee, c as ke, r as Ce, i as Se, p as B, d as Ie, e as xe, m as Te, f as V, g as Ae, h as Ne, n as T, j as g, k as Re, l as Me, o as _, q as Q, t as Ue, u as De, v as Oe, w as ne, x as re, y as X, z as se, A as k, B as Pe, C as Be, D as Y, E as ze, F as Z, G as $, H as Le, I as _e, J as Fe, K as Je, L as ce, N as Ke, O as je, P as He, Q as q, R as We, S as Ge, T as N, U as Ve, V as Qe, W as z, X as Xe, Y as j, Z as pe, _ as R, $ as ee, a0 as de, a1 as Ye, a2 as le, a3 as W, a4 as Ze, a5 as $e, a6 as qe, a7 as et, a8 as te, a9 as tt, aa as it, ab as at, ac as ot, ad as nt, ae as rt, af as st, ag as ct, ah as H, ai as pt, aj as dt, ak as fe, al as lt, am as ft, an as ht, ao as ut, ap as wt, aq as mt, ar as vt } from "./browser-app.svelte-1QY2wIvb.js";
import { l as he } from "./index-DyqM2DTp.js";
const L = () => mt([]), O = (a) => ot(a, (e) => I.isMyDevice(e));
function ue() {
  return { services: nt(L()).flatMap((e) => {
    const c = rt(e);
    return c ? [{ key: c.host + ":" + c.site, label: e.title, detail: e.detail, ref: c }] : [];
  }), folders: st() };
}
function D() {
  return ct().filter((a) => a.kind === "fleet" && a.key !== "own").map((a) => ({ key: a.key, label: a.title, verified: !!H(a), row: a }));
}
async function we(a) {
  if (!k.supportsChanges) throw Error("Chat search is unavailable. Check the desktop and node versions.");
  const e = await k.search("AMS app", !1, void 0, a);
  return { items: e.flatMap((o) => {
    const l = k.threads.find((w) => w.key === o.thread);
    return !l || l.inactive || k.prefs[o.thread]?.block === "1" || k.ownDevices.has(o.author) || !o.text.startsWith("AMS app · ") ? [] : [{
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
async function me(a) {
  const e = Number(a.split(":")[0]);
  if (!Number.isSafeInteger(e) || e <= 0) throw Error("Use a card key from apps inbox.");
  const c = (await we(e + 1)).items.find((w) => w.key === a), o = c && await k.originalMessage(c.hit), l = o && k.threads.find((w) => w.key === o.thread);
  if (!o || !l || l.inactive || k.prefs[l.key]?.block === "1" || k.ownDevices.has(o.author))
    throw Error("The original invitation is unavailable.");
  return { line: o, thread: l };
}
async function ie(a) {
  const { line: e, thread: c } = await me(a);
  if (ne(e.text))
    return { entry: { ...(await pt(e)).entry, receivedFrom: e.author }, line: e };
  const o = !e.attachment && re(e.text);
  if (!o || !se(o, e.author, k.ownDevices, c.kind === "group"))
    throw Error("The original invitation is unavailable or addressed to another fleet.");
  return { entry: { ...o, receivedFrom: e.author }, line: e };
}
function U(a, e, c) {
  const o = a.find((w) => w.key === e);
  if (o) return o;
  const l = a.filter((w) => w.label.toLowerCase() === e.toLowerCase());
  if (l.length !== 1) throw Error((l.length ? "Ambiguous " : "Unknown ") + c + ". Use an exact key from apps " + (c === "fleet" ? "fleets" : "resources") + ".");
  return l[0];
}
function F(a, e) {
  const { service: c, folder: o, "extra-service": l, drive: w } = e;
  if (o && e["clear-folder"]) throw Error("Choose a folder or clear its shortcut.");
  if (!c && !o && !l && !w && !e["clear-folder"]) {
    if (e.op === "bind") throw Error("Specify a service, folder or setup slot.");
    return a;
  }
  if (a.source === "hosted" || a.source === "client")
    throw Error("This invitation keeps its original host and connections.");
  const h = ue(), u = (v) => U(h.services, v, "service").ref, y = (v) => U(h.folders, v, "folder").ref, r = l || w ? {
    services: l?.map(u) ?? a.attachments?.services ?? [],
    drives: w?.map(y) ?? a.attachments?.drives ?? []
  } : a.attachments;
  return W({
    ...a,
    binding: c ? u(c) : a.binding,
    folder: e["clear-folder"] ? void 0 : o ? y(o) : a.folder,
    attachments: r
  });
}
function J(a, e, c) {
  if (JSON.parse(a)?.format !== "ams.app/v1") throw Error("Expected an original ams.app/v1 definition.");
  const { app: o, mode: l } = B(a);
  if (!e) {
    const w = c ? {
      ...o,
      visibility: c.visibility ?? o.visibility ?? dt,
      desktop: c.desktop ?? o.desktop
    } : o;
    return W({ app: w, mode: l, source: "own" });
  }
  if (e.app.id !== o.id || e.source !== "own")
    throw Error("Update requires your own original with the same ID.");
  return le(e, o);
}
function A(a, e) {
  const c = de(a), o = {
    launch: R.get(c, "launch", !1),
    map: R.get(c, "map", !1),
    mount: R.get(c, "mount", !1)
  }, l = L();
  return {
    record: a,
    access: ft(a),
    delivery: O(a),
    setup: o,
    steps: lt(a, l, e.installed),
    issues: fe(a, l, o.map, e.installed)
  };
}
async function ae(a, e, c = !1) {
  const o = A(a, e), l = z(a) ? await he({ subject: j(a), action: "read" }) : void 0;
  return c && (o.issues = fe(a, L(), !0, e.installed)), z(a) && !l && (a.app.setup?.launch ?? "client") === "client" && o.issues.push("Choose a program on this device"), { ...o, program: l };
}
async function gt(a, e, c) {
  if (!e.fleet || !["use-mine", "run-their-own", "join-me"].includes(e.mode ?? ""))
    throw Error("Choose a fleet and sharing mode.");
  const o = U(D(), e.fleet, "fleet"), l = e.mode === "join-me", h = l ? N(a)?.({ action: "status" }, !0)?.link : void 0;
  if (l && (!a.app.page?.multiplayer || !h)) throw Error("Host a live app room before inviting a player.");
  const u = O(a).find((p) => p === "copy" === (l || e.mode === "run-their-own"));
  if (!u) throw Error("Sharing mode unavailable. Check the app’s origin, visibility and connections.");
  if (e.grant && (u === "copy" || !e["dry-run"] && !e.yes))
    throw Error("Only a confirmed service invitation can grant access.");
  if (l) {
    const p = N(a);
    if (!p || !c()) throw Error("Host the game again.");
    const m = await p({ action: "invite", fleet: o.key, yes: !0 }, !!e["dry-run"]);
    return {
      id: a.app.id,
      fleet: o.key,
      recipient: o.label,
      delivery: u,
      link: h,
      packageBytes: m.packageBytes,
      resources: [],
      grants: [],
      sent: m.sent
    };
  }
  const y = ce(a, u), r = a.app.visibility === "public" ? void 0 : H(o.row);
  if (a.app.visibility !== "public" && !r) throw Error("Private apps need a verified fleet chat.");
  const { text: v, file: i } = await ht(y, r), t = () => {
    if (!c() || !O(a).includes(u)) return !1;
    const p = U(D(), e.fleet, "fleet");
    return p.key === o.key && p.label === o.label && (!r || JSON.stringify(H(p.row)) === JSON.stringify(r));
  };
  if (!t()) throw Error("The invitation changed. Review again.");
  const n = u !== "copy" ? await ut() : [];
  if (!t()) throw Error("The invitation changed. Review again.");
  const s = () => vt(a, u, U(D(), o.key, "fleet").row, n), f = e.grant ? s() : void 0;
  let d = f?.managed;
  if (!f && n.length)
    try {
      d = s().managed;
    } catch {
    }
  if (!e["dry-run"])
    try {
      await wt(o.row, v, t, f, s, i);
    } catch (p) {
      throw f ? Error("Send incomplete. Check Sharing before retrying. Access may have been saved. " + String(p)) : p;
    }
  return {
    id: a.app.id,
    fleet: o.key,
    recipient: o.label,
    delivery: u,
    link: h,
    packageBytes: i?.blob?.size,
    resources: pe(y),
    managed: d,
    grants: f?.scopes.filter((p) => !p.existing) ?? [],
    sent: !e["dry-run"]
  };
}
function oe(a) {
  return a.ready && !a.error && !te.locked && a.policy === te.policy && a.securityScope === (I.fleetNetworkId ?? "");
}
async function yt(a, e) {
  if (!oe(a)) throw Error("Unlock AMS and wait for the current fleet to finish loading.");
  const c = e["dry-run"] === !0, { op: o } = e, l = I.fleetNetworkId, w = I.localId, h = () => oe(a) && l === I.fleetNetworkId && w === I.localId, u = (i) => a.installed.find((t) => t.app.id === i);
  if (o === "storage") {
    if (e.clean && e["limit-mib"] !== void 0) throw Error("Choose either --clean or --limit-mib.");
    const i = Number(e["limit-mib"]);
    if (e["limit-mib"] !== void 0 && (!Number.isSafeInteger(i * G) || !Number.isSafeInteger(i) || i < 1))
      throw Error("Enter a positive whole number of MiB.");
    if ((e.clean || i) && !c && !e.yes)
      throw Error("Review storage with --dry-run and confirm with --yes.");
    return i && !c && be(i), {
      ...await Ee(!!e.clean && !c),
      targetMiB: i || void 0,
      clean: !!e.clean
    };
  }
  if (e.bundleInput) {
    const { path: i, size: t } = e.bundleInput;
    await ke(t);
    const n = await Ce(i, t);
    if (!n || !h()) throw Error("Package unavailable.");
    if (await Se(n, B) !== e.package || !h()) throw Error("The app changed. Review it again.");
  } else if (e.package) {
    const i = B(e.package).app.page?.bundle;
    if (i) {
      const t = (o === "edit" || o === "update") && u(e.id)?.app.page?.bundle;
      if (!t || t.sha256 !== i.sha256 || t.bytes !== i.bytes || t.unpacked !== i.unpacked || t.files !== i.files)
        throw Error("Supply the complete .amsapp file for new or changed content.");
    }
  }
  if (o === "widget" || o === "library" || o === "hide" || o === "show") {
    const i = [
      ...Ie.map((p) => ({ key: p, id: "builtin:" + p, name: xe[p], source: "builtin" })),
      ...a.installed.map((p) => ({
        key: Te(p),
        id: p.app.id,
        name: p.app.name,
        source: p.source,
        version: p.app.version
      }))
    ], t = (p) => p.source === "builtin" ? it(p.key) : ee(p.id), n = (p) => {
      const { key: m, ...x } = p, b = a.installed.find((S) => S.app.id === x.id), E = b && V(b) ? tt(b) ? "on" : "off" : void 0, M = (a.widgets ?? []).filter((S) => S.pin.key === t(p)).map(({ id: S, size: C, page: P, column: ve, row: ge }) => ({ id: S, size: C, page: P, column: ve, row: ge, ...E ? { snapshot: E } : {} }));
      return { ...x, hidden: a.hidden.has(m), quickLaunch: a.shortcuts.includes(m), widgets: M };
    };
    if (o === "library") return i.map(n);
    const s = i.find((p) => p.id === e.id);
    if (!s) throw Error("Unknown app. Use an ID from apps library.");
    if (o === "widget") {
      const p = t(s), m = a.installed.find((C) => C.app.id === s.id);
      if (e.snapshot !== void 0) {
        if (e.snapshot !== "on" && e.snapshot !== "off") throw Error("Use --snapshot on or off.");
        if (!m || !V(m)) throw Error("Snapshots require a web app widget.");
      }
      const x = at.map(
        (C, P) => ({
          id: "slot-" + P,
          pin: { key: C, title: C },
          size: "small",
          page: 0,
          row: 0,
          column: P * 2
        })
      ), b = a.widgets ?? x, E = b.find((C) => C.pin.key === p), M = e.size ?? E?.size ?? "small";
      if (M !== "small" && M !== "large") throw Error("Use --size small or large.");
      const S = {
        id: E?.id ?? crypto.randomUUID(),
        size: M,
        pin: { key: p, title: s.name, pinned: !0 },
        page: E?.page ?? 0,
        row: E?.row ?? 2,
        column: E?.column ?? 0
      };
      if (!c) {
        if (await a.saveWidgets([S, ...b.filter((C) => C !== E)], x), !h() || !n(s).widgets.some((C) => C.id === S.id && C.size === M))
          throw Error("Widget changed. Check apps library before retrying.");
        if (m && e.snapshot !== void 0) {
          if (!a.installed.includes(m)) throw Error("App changed. Check apps library before retrying.");
          await Ae(Ne(m), e.snapshot === "on");
        }
      }
      return e.snapshot === void 0 ? S : { ...S, snapshot: e.snapshot };
    }
    const f = n(s), d = o === "hide";
    if (!c && f.hidden !== d && (await a.showOnHome(s.key, !d), !h() || n(s).hidden !== d))
      throw Error("Home changed. Check apps library.");
    return { ...n(s), targetHidden: d, clearsQuickLaunch: d && f.quickLaunch };
  }
  if (o === "list") return a.installed.map((i) => {
    const { id: t, name: n, version: s, view: f, visibility: d } = i.app;
    return {
      id: t,
      name: n,
      version: s,
      view: f,
      visibility: d ?? "private",
      tags: i.app.tags ?? [],
      source: i.source,
      delivery: O(i),
      multiplayer: !!i.app.page?.multiplayer,
      players: i.app.page?.multiplayer ? i.app.page.players ?? 8 : void 0,
      ...i.app.page?.dropIn ? { dropIn: !0 } : {}
    };
  });
  if (o === "resources") return ue();
  if (o === "fleets") return D().map(({ key: i, label: t, verified: n, row: s }) => ({ key: i, label: t, verified: n, online: s.peers.some((f) => f.online) }));
  if (o === "inbox") {
    const i = e.before === void 0 ? void 0 : Number(e.before);
    if (i !== void 0 && (!Number.isSafeInteger(i) || i <= 0)) throw Error("Invalid inbox cursor.");
    const { items: t, before: n } = await we(i);
    if (!h()) throw Error("The current fleet changed.");
    return { items: t.map(({ hit: s, ...f }) => f), before: n };
  }
  let y;
  if (o === "catalog") {
    const i = e.action ?? "browse";
    if (e.domain || e.request?.startsWith("domain-")) {
      const { domainCommand: t } = await import("./domain-commands-X5HngGDb.js");
      return t(a, e, h);
    }
    if (i === "alerts" && e.mode !== void 0) {
      if (e.mode !== "on" && e.mode !== "off") throw Error("Choose on or off.");
      const t = e.mode === "on";
      if (!c) {
        if (!e.yes) throw Error("Confirm changing App Library notifications with --yes.");
        if (await T.set("apps", t), T.error) throw Error(T.error);
      }
      return { action: i, enabled: t };
    }
    if (i === "alerts" || i === "read") {
      const t = await T.appHistory();
      if (!h()) throw Error("The current fleet changed.");
      if (i === "read") {
        const n = t.find((s) => String(s.id) === e.request);
        if (!n) throw Error("Choose an alert ID from catalog --action alerts.");
        if (!c) {
          if (!e.yes) throw Error("Confirm marking the notification read with --yes.");
          await T.change({ action: "read", id: n.id });
        }
        return { action: i, alert: String(n.id), event: n.appEvent };
      }
      return {
        enabled: T.prefs.apps,
        banners: T.prefs.enabled,
        updates: g.updateCount,
        historyUnavailable: T.storageError,
        items: t.map((n) => ({
          alert: String(n.id),
          event: n.appEvent,
          at: n.at,
          read: !!n.read,
          title: n.title,
          body: n.body,
          request: g.requests.find((s) => s.ref === n.appRef)?.id ?? g.jobs.find((s) => s.ref === n.appRef)?.nonce
        }))
      };
    }
    if (i === "preview")
      return {
        title: Me(I.fleetName),
        own: !0,
        apps: Re(a.installed).map(({ icon: t, ...n }) => n)
      };
    if (i === "browse" || i === "updates") {
      g.scan();
      const t = Date.now() + 6200;
      for (; g.scanning && h() && Date.now() < t; ) await new Promise((p) => setTimeout(p, 80));
      if (!h()) throw Error("The current fleet changed.");
      const n = g.fleets.filter((p) => !e.fleet || e.fleet === p.thread).map((p) => ({
        fleet: p.thread,
        title: p.title,
        apps: p.apps.filter((m) => i === "browse" || m.availability.state === "update").map(({ item: { icon: m, ...x }, availability: b }) => ({ ...x, availability: b }))
      })).filter((p) => p.apps.length);
      if (i !== "updates" || e.fleet) return n;
      const { updates: s, pinKey: f } = await import("./browser-app.svelte-1QY2wIvb.js").then((p) => p.b9), d = await s(a);
      if (!h()) throw Error("The current fleet changed.");
      return [...n, ...d.offers.map(({ page: p, item: m }) => ({
        library: f(p.pin.url),
        title: p.pin.title,
        url: p.pin.url,
        path: p.path,
        apps: [{ ...m, icon: void 0, availability: { state: "update" } }]
      }))];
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
      const t = g.fleets.find((s) => s.thread === e.fleet)?.apps.find((s) => s.item.id === e.id);
      if (!t || t.item.visibility === "public" != (i === "get"))
        throw Error("Browse first. Use get for public apps and request for apps that need approval.");
      if (t.availability.state !== "available" && t.availability.state !== "update")
        throw Error("No compatible update from this source. Check catalog --action updates.");
      const n = { action: i, fleet: t.thread, id: t.item.id, version: t.item.version, grants: [], availability: t.availability };
      if (c) return n;
      if (!e.yes) throw Error("Confirm the download or request with --yes.");
      return { ...n, request: g.request(t) };
    }
    if (i === "retry" || i === "dismiss") {
      const t = g.jobs.find((f) => f.nonce === e.request);
      if (!t) throw Error("Choose a download from catalog --action status.");
      const n = i === "retry" ? g.retryOffer(t.nonce) : void 0, s = { action: i, fleet: t.thread, id: t.item.id, version: t.item.version, state: t.state, visibility: t.item.visibility };
      if (c) return s;
      if (!e.yes) throw Error("Confirm the download action with --yes.");
      return n ? { ...s, request: g.request(n) } : (g.dismiss(t.nonce), { ...s, dismissed: !0 });
    }
    if (i === "approve" || i === "decline") {
      const t = g.requests.find((s) => s.id === e.request);
      if (!t) throw Error("Check the pending requests with catalog --action status.");
      const n = { action: i, fleet: t.thread, title: t.title, id: t.record.app.id, version: t.record.app.version, grants: [] };
      if (c) return n;
      if (!e.yes) throw Error("Confirm the decision with --yes.");
      return await g.decide(t, i === "approve"), { ...n, answered: !0 };
    }
    if (i !== "install") throw Error("Unknown catalog action.");
    y = g.review(e.request ?? "");
  }
  if (o === "validate" || o === "install" || o === "create" || o === "receive" || y) {
    if (!y && o !== "receive" && !e.package) throw Error("Missing package.");
    const { audience: i, link: t, ...n } = y ? { ...y, link: void 0, audience: void 0 } : o === "receive" ? (await ie(e.id ?? "")).entry : o === "create" ? { ...J(e.package, void 0, e), link: void 0, audience: void 0 } : B(e.package);
    if (!h()) throw Error("The current fleet changed.");
    let s = F(n, e);
    const f = s.app.id, d = o === "receive" || o === "install" || y ? u(f) : void 0;
    if (o === "receive" || d || y) {
      if (d && _(d, s)) {
        if (!c && e.yes) {
          await Q(d);
          const E = u(f);
          if (!h() || !E || !_(E, s))
            throw Error("Installation changed. Inspect the app before retrying.");
        }
        return { ...A(d, a), installed: !0, link: t };
      }
      if (d) {
        if (e.service || e.folder || e["extra-service"] || e.drive)
          throw Error("Update first, then use apps bind to change connections.");
        s = Ue(d, s);
      }
      if (!c && !e.yes) throw Error("Review with --dry-run, then confirm with --yes.");
    }
    if (o === "validate") return { ...A(s, a), link: t, installed: !!u(f) };
    if (new TextEncoder().encode(JSON.stringify(s)).length - De(s.app) > Oe)
      throw Error("This setup is too large. Include fewer companion apps.");
    const { changes: p } = a.planInstall(s, [], d), m = d ? {
      from: d.app.version,
      to: s.app.version,
      replacesEdits: !!d.customizedFrom,
      senderVerified: !!d.receivedFrom
    } : void 0;
    if (c) return { ...A(s, a), link: t, installing: p.map((E) => E.id), update: m };
    const x = await a.install(s, [], d), b = u(f);
    if (!h() || !b || b.instance !== x)
      throw Error("Installation changed. Inspect the app before retrying.");
    return y && (g.dismiss(e.request), I.toast("ok", b.app.name + (m ? " updated to v" + b.app.version : " installed"))), { ...A(b, a), installed: !0, link: t, update: m };
  }
  if (o === "room" && e.action === "decline" && e.request?.includes(":")) {
    const { line: i, thread: t } = await me(e.request), n = i.attachment ? ne(i.text) : void 0, s = i.attachment ? void 0 : re(i.text), f = n?.room ?? (s && X(s.app, s.link)), d = n ?? s;
    if (!h() || !d || !f || d.app.id !== e.id || t.kind !== "fleet" || t.key === "own" || !se(d, i.author, k.ownDevices, !1)) throw Error("Choose a direct game invitation from apps inbox.");
    const p = { action: "decline", id: d.app.id, thread: t.key, author: i.author };
    if (c) return p;
    if (!e.yes) throw Error("Confirm declining the invitation with --yes.");
    return { ...p, declined: !0, notified: await Pe(i, d.app.id, f) };
  }
  const r = u(e.id);
  if (!r) throw Error("Unknown app ID. Run apps list.");
  const v = () => h() && u(e.id) === r;
  if (o === "live") {
    if (!r.app.page) throw Error("Choose a self-contained app.");
    const i = Be(r, l, w), t = e.action ?? "status";
    if (c) {
      const { permission: n } = await Y(i, { action: "status" }, v);
      return {
        id: e.id,
        action: t,
        permission: n,
        requiresApproval: t === "connect" && (n === "unset" || n === "ask")
      };
    }
    return Y(i, {
      action: t,
      session: e.session,
      data: typeof e.data == "string" ? e.data : void 0
    }, v);
  }
  if (o === "data") {
    if (!r.app.page) throw Error("Select a self-contained app.");
    const i = a.data(r, l, w), t = String(e.action ?? "status"), n = await i.status(t === "status");
    if (t === "status") return n;
    const s = e.path;
    s !== void 0 && ze(s);
    const f = n.files.find((p) => p.path === s);
    if (["remove", "export"].includes(t) && !f) throw Error("Choose an existing path from apps data ID.");
    if (t === "import" && (!s || !Number.isSafeInteger(e.bytes) || e.bytes < 0)) throw Error("Supply a file and path.");
    if (t === "sync" && (!n.available || !["on", "off"].includes(e.mode ?? "") || e.use && (e.mode !== "on" || !n.conflicts.flat().some((p) => p.id === e.use))))
      throw Error("Review the fleet and available versions with apps data ID.");
    const d = e["limit-mib"] === "auto" ? null : Number(e["limit-mib"]);
    if (t === "quota" && d !== null && (!Number.isInteger(d) || d < 1 || d * G < n.used))
      throw Error("Choose a positive limit above current usage, or auto.");
    if (!["quota", "sync", "cache", "import", "export", "remove"].includes(t)) throw Error("Unknown data operation.");
    if (c) return {
      ...n,
      action: t,
      path: s,
      requestedMiB: t === "quota" ? d : void 0,
      mode: e.mode,
      use: e.use,
      incoming: e.bytes,
      replacing: t === "import" && !!f
    };
    if (!v() || !e.yes) throw Error("Review with --dry-run and confirm with --yes.");
    if (t === "quota" && await i.quota(d), t === "sync" && await i.sync(e.mode === "on", e.use), t === "cache" && (await i.sync(), await i.cache(s)), t === "remove" && await i.request({ action: t, path: s, expected: f.revision }), t === "import") {
      if (!e.inputPath) throw Error("Missing input file.");
      await i.request({ action: "write", path: s, expected: f?.revision }, {
        size: e.bytes,
        part: async (p) => new Blob([await K("app_package_read", {
          path: e.inputPath,
          offset: p + 8,
          size: e.bytes + 8
        })])
      });
    }
    if (t === "export") {
      if (!e.withFile) throw Error("Supply --out FILE.");
      const p = await i.request({ action: "read", path: s, expected: f.revision });
      if (!(p instanceof Blob)) throw Error("File unavailable.");
      const { token: m } = await Z(p);
      if (!v())
        throw await $(m), Error("App changed.");
      return { path: s, bytes: p.size, __stage: m };
    }
    if ((t === "import" || t === "remove") && await i.flush(), !v()) throw Error("App changed.");
    return i.status();
  }
  if (o === "sync") {
    if (!r.app.page) throw Error("Only self-contained apps can sync saved progress.");
    const i = a.progress(r, l, w), t = i.status();
    if (e.mode === void 0 && e.use === void 0) return t;
    if (!t.available) throw Error("Join a fleet before syncing progress.");
    if (e.mode !== "on" && e.mode !== "off") throw Error("Choose --mode on or off.");
    if (e.use !== void 0 && (e.mode !== "on" || !t.choices.some((n) => n.id === e.use)))
      throw Error("Check available saves with apps sync ID before selecting one.");
    if (c) return { ...t, requested: e.mode, use: e.use };
    if (e.yes !== !0) throw Error("Review sync with --dry-run and confirm with --yes.");
    if (await i.configure(e.mode === "on", e.use), !v()) throw Error("App changed. Check sync status again.");
    return i.status();
  }
  if (o === "cache") {
    const i = r.app.page?.bundle;
    if (!r.app.page) throw Error("Only self-contained pages use the app cache.");
    i && !c && await Le(i);
    const t = i ? await _e(i) : { ready: !0, partialBytes: 0 };
    if (!v()) throw Error("The app changed.");
    return { bundle: i, inline: !i, ...t };
  }
  if (o === "inspect") return {
    ...await ae(r, a),
    domain: (await import("./browser-app.svelte-1QY2wIvb.js").then((i) => i.b9)).sourceOf(a, r),
    canMakeMine: Je(r),
    newerOriginal: Fe(r, a.installed, g.fleets)
  };
  if (o === "make-mine") {
    if (!c && !e.yes) throw Error("Preview with --dry-run, then confirm with --yes.");
    const i = await a.createMine(r, e, !!c);
    if (!h()) throw Error("The current fleet changed.");
    return { ...A(i, a), installed: !c, grants: [] };
  }
  if (o === "export") {
    if (!O(r).includes("copy")) throw Error("This installation cannot be exported as a copy.");
    const i = ce(r, "copy").app;
    if (i.page?.bundle && !c) {
      if (!e.withFile) throw Error("Use --out FILE to export a complete app.");
      const { archive: t } = await Ke(i.page.bundle), { token: n } = await Z(je(JSON.stringify(i), t));
      if (!v())
        throw await $(n), Error("App changed.");
      return { ...i, __stage: n };
    }
    return i;
  }
  if (o === "room") {
    if (!r.app.page?.multiplayer) throw Error("This app has no multiplayer room.");
    if (e = { ...e, guest: void 0, lobby: e.action === "host" }, e.action === "join" && e.request) {
      const { entry: t, line: n } = await ie(e.request), s = X(t.app, t.link);
      if (!v() || !n || !s || e.code || t.app.id !== r.app.id || !_(r, t))
        throw Error("Review and install the matching game with apps receive first.");
      if (c) return { action: "join", id: r.app.id, thread: n.thread, author: n.author, code: s };
      if (!e.yes) throw Error("Confirm joining the invitation with --yes.");
      if (await Q(r), !v()) throw Error("The app changed. Review the invitation again.");
      e = { ...e, code: s, guest: n.thread === "own" ? void 0 : { thread: n.thread, author: n.author, code: s } };
    }
    if (e.action === "chats") {
      const t = He(k.latest, k.ownDevices).cards;
      return q().map(({ key: n, title: s, kind: f }) => {
        const d = t.get(k.latest.find((m) => m.thread === n)?.id ?? ""), p = d && !d.conflict && We(r, d.move) ? {
          game: d.move.game,
          number: d.move.number,
          player: d.player,
          players: d.players,
          yourTurn: d.yourTurn,
          finished: d.move.done
        } : void 0;
        return { key: n, title: s, kind: f, latest: p };
      });
    }
    if (e.action === "invite" || e.action === "turns")
      if (e.action === "turns") {
        const t = q().find((n) => n.key === (e.group ?? e.fleet) && n.kind === (e.group ? "group" : "fleet"));
        if (!t) throw Error("Choose a conversation from apps room ID --action chats.");
        e = { ...e, fleet: t.key };
      } else {
        const t = U(D(), e.fleet ?? "", "fleet");
        if (e = { ...e, fleet: t.key }, Ge(r, t.key), !c && !e.yes) throw Error("Confirm sending the invitation with --yes.");
        if (c && !N(r)) return {
          action: "invite",
          id: r.app.id,
          thread: t.key,
          recipient: t.label,
          createsRoom: !0,
          included: !0,
          grants: [],
          sent: !1
        };
      }
    let i = N(r);
    if (!i) {
      const t = ["invite", "turns", "browse", "nearby", "local", "offline-host", "offline-join"].includes(e.action ?? "") ? e.action : Ve(e, void 0);
      if (t === "status" || c) return { action: t, status: "Offline", connected: 0 };
      I.showTask({ page: "userApp", selected: r.app.id }), await Qe();
      for (let n = 0; n < 40 && v() && !N(r); n++) await new Promise((s) => setTimeout(s, 50));
      i = N(r);
    }
    if (!v() || !i) throw Error("Open the current app in the main AMS window.");
    if (!c && ["turns", "invite", "host", "join", "match", "nearby", "local", "browse", "offline-host", "offline-join"].includes(e.action ?? ""))
      for (let t = 0; t < 160; t++) {
        if (!v() || N(r) !== i) throw Error("Reopen the current game.");
        if (i({ action: "status" }, !0).ready) break;
        if (t === 159) throw Error("Wait for the game to load and choose a save if needed.");
        await new Promise((n) => setTimeout(n, 50));
      }
    return i(e, c);
  }
  if (o === "setup") {
    const i = z(r) && (r.app.setup?.launch ?? "client") === "client", t = !!r.binding || !!r.attachments?.services.length, n = !!r.attachments?.drives.length;
    if (!r.instance || !i && !t && !n)
      throw Error("This app has no local actions to set up.");
    if (Xe(r.app) && !r.binding || (r.app.setup?.drives.length || r.app.setup?.services.length) && !r.attachments)
      throw Error("Bind the required connections before setting up launch.");
    const s = i ? await he({ subject: j(r), action: "read" }) : void 0;
    if (!v()) throw Error("App changed. Inspect it again.");
    const f = [
      ...t ? ["Connect services"] : [],
      ...n ? ["Mount drives"] : [],
      ...i ? ["Launch chosen program"] : []
    ], d = { id: r.app.id, program: s, connections: pe(r), actions: f, saved: !c };
    if (c) return d;
    if (!e.yes || i && !s) throw Error("Select the local program with apps program, then confirm setup with --yes.");
    if (r.app.client?.alternative && (R.set(ee(r.app.id), "native", !0), R.error))
      throw Error(R.error);
    return R.setup(de(r), t, n, i), d;
  }
  if (o === "program") {
    if (!z(r) || !r.instance) throw Error("This app has no installed desktop client.");
    if (!c && !e.yes) throw Error("Confirm the trusted program with --yes.");
    return { subject: j(r) };
  }
  if (o === "share") return gt(r, e, v);
  if (o === "remove") {
    if (!c) {
      if (!e.yes) throw Error("Confirm fleet removal with --yes.");
      if (await a.remove(r.app.id), !h() || u(e.id)) throw Error("Removal could not be verified. Inspect the fleet.");
    }
    return { id: r.app.id, name: r.app.name, removed: !c, retained: ["data", "grants"] };
  }
  if (o === "bind" || o === "update" || o === "edit") {
    let i;
    if (o === "bind") i = F(r, e);
    else if (o === "edit") {
      const t = J(e.package ?? "").app;
      if (t.id !== r.app.id || t.view !== r.app.view || t.client?.kind !== r.app.client?.kind || Ye(t.version, r.app.version) <= 0)
        throw Error("Use the same app ID and type with a newer version.");
      if (r.source !== "own" && (r.source !== "copy" || t.visibility !== r.app.visibility))
        throw Error("Only independent copies can be edited. Keep their original visibility.");
      i = le(r, t), r.source === "copy" && (i = W({ ...i, customizedFrom: r.customizedFrom ?? r.app.version }));
    } else i = J(e.package ?? "", r);
    if (o !== "bind") {
      i = F(i, e);
      for (const { app: t } of i.app.setup?.apps ?? []) {
        if (r.source === "copy" && r.app.setup?.apps.some((s) => JSON.stringify(s.app) === JSON.stringify(t))) continue;
        const n = u(t.id);
        if (!n || !Ze(n, i.app.visibility ?? "private") || $e([n], t) !== "installed")
          throw Error("Install and verify the companion first: " + t.name);
      }
    }
    if (!c && (o === "edit" ? await a.install(i, [], r) : await a.save(i), !h() || JSON.stringify(u(e.id)) !== JSON.stringify(i)))
      throw Error("App changed. Inspect it before retrying.");
    return { ...A(i, a), previous: r, saved: !c };
  }
  if (o === "launch") {
    if (e.link && !qe(e.link, r.app)) throw Error("Invalid app link.");
    if ("allow" in e) throw Error("Use apps setup for local actions and Sharing for resource access.");
    if (c) return { ...await ae(r, a, !!e.connect), connect: !!e.connect };
    const i = await et(a, r, L, e.link, { current: v, connect: !!e.connect });
    if (!i) throw Error("Check the app’s device requirements.");
    return { id: r.app.id, launched: i };
  }
  throw Error("Unknown app command.");
}
async function Ct(a) {
  const e = new ye();
  let c = !1;
  e.onmessage = async ({ id: o, expires: l, request: w }) => {
    let h;
    try {
      if (c || Date.now() > l || !I.backendConnected) throw Error("Desktop busy or offline. Retry shortly.");
      c = !0;
      try {
        const u = await yt(a, w);
        h = { ok: !0, command: w.op, dryRun: w["dry-run"] === !0, result: u };
      } finally {
        c = !1;
      }
    } catch (u) {
      h = { ok: !1, error: u instanceof Error ? u.message : String(u) };
    }
    await K("finish_app_command", { id: o, reply: h }).catch(() => console.warn("App command expired"));
  }, await K("connect_app_commands", { channel: e });
}
export {
  yt as appCommand,
  Ct as connectAppCommands
};

import { C as ie, i as J } from "./core-BGGCaPHL.js";
import { a as E, M as te, s as ae, b as ne, c as re, r as oe, i as se, p as M, d as ce, e as pe, m as de, f as le, g as fe, h as he, j as ue, k as K, l as me, n as Q, o as we, q as ge, t as ve, u as O, v as ke, w as ye, x as D, y as be, z as B, A as V, B as S, C as _, D as G, E as Ee, F as X, G as F, H as Se, I as Ie, J as xe, K as Ce, L as j, N as Ne, O as Ae, P as Ue, Q as Me, R as Oe, S as Te, T as De, U as L, V as y, W as Re, X as ze, Y as Pe, Z as Be, _ as Y, $ as Le, a0 as Fe, a1 as Je, a2 as Ke, a3 as _e, a4 as je, a5 as He } from "./browser-app.svelte-CWDV2GXt.js";
import { l as Z } from "./index-B5lkEzwQ.js";
const R = () => je([]), A = (t) => Ue(t, (e) => E.isMyDevice(e));
function $() {
  return { services: Me(R()).flatMap((e) => {
    const r = Oe(e);
    return r ? [{ key: r.host + ":" + r.site, label: e.title, detail: e.detail, ref: r }] : [];
  }), folders: Te() };
}
function T() {
  return De().filter((t) => t.kind === "fleet" && t.key !== "own").map((t) => ({ key: t.key, label: t.title, verified: !!L(t), row: t }));
}
async function q(t) {
  if (!y.supportsChanges) throw Error("Chat search is unavailable. Check the desktop and node versions.");
  const e = await y.search("AMS app", !1, void 0, t);
  return { items: e.flatMap((i) => {
    const p = y.threads.find((u) => u.key === i.thread);
    return !p || p.inactive || y.prefs[i.thread]?.block === "1" || y.ownDevices.has(i.author) || !i.text.startsWith("AMS app · ") ? [] : [{
      key: i.seq + ":" + i.id,
      name: i.text.split(`
`, 1)[0].slice(10),
      from: p.title,
      author: i.author,
      at: i.at,
      hit: i
    }];
  }), before: e.length === 40 ? e[e.length - 1].seq : void 0 };
}
async function We(t) {
  const e = Number(t.split(":")[0]);
  if (!Number.isSafeInteger(e) || e <= 0) throw Error("Use a card key from apps inbox.");
  const r = (await q(e + 1)).items.find((l) => l.key === t), i = r && await y.originalMessage(r.hit), p = i && y.threads.find((l) => l.key === i.thread);
  if (i && !y.ownDevices.has(i.author) && Re(i.text))
    return { ...(await ze(i)).entry, receivedFrom: i.author };
  const u = i && !i.attachment && Pe(i.text);
  if (!i || !p || !u || p.inactive || y.prefs[p.key]?.block === "1" || y.ownDevices.has(i.author) || !Be(u, i.author, y.ownDevices, p.kind === "group"))
    throw Error("The original invitation is unavailable or addressed to another fleet.");
  return { ...u, receivedFrom: i.author };
}
function N(t, e, r) {
  const i = t.find((u) => u.key === e);
  if (i) return i;
  const p = t.filter((u) => u.label.toLowerCase() === e.toLowerCase());
  if (p.length !== 1) throw Error((p.length ? "Ambiguous " : "Unknown ") + r + ". Use an exact key from apps " + (r === "fleet" ? "fleets" : "resources") + ".");
  return p[0];
}
function z(t, e) {
  const { service: r, folder: i, "extra-service": p, drive: u } = e;
  if (i && e["clear-folder"]) throw Error("Choose a folder or clear its shortcut.");
  if (!r && !i && !p && !u && !e["clear-folder"]) {
    if (e.op === "bind") throw Error("Specify a service, folder or setup slot.");
    return t;
  }
  if (t.source === "hosted" || t.source === "client")
    throw Error("This invitation keeps its original host and connections.");
  const l = $(), f = (a) => N(l.services, a, "service").ref, n = (a) => N(l.folders, a, "folder").ref, g = p || u ? {
    services: p?.map(f) ?? t.attachments?.services ?? [],
    drives: u?.map(n) ?? t.attachments?.drives ?? []
  } : t.attachments;
  return F({
    ...t,
    binding: r ? f(r) : t.binding,
    folder: e["clear-folder"] ? void 0 : i ? n(i) : t.folder,
    attachments: g
  });
}
function P(t, e) {
  if (JSON.parse(t)?.format !== "ams.app/v1") throw Error("Expected an original ams.app/v1 definition.");
  const { app: r, mode: i } = M(t);
  if (!e) return F({ app: r, mode: i, source: "own" });
  if (e.app.id !== r.id || e.source !== "own")
    throw Error("Update requires your own original with the same ID.");
  return X(e, r);
}
function x(t, e) {
  const r = G(t), i = {
    launch: S.get(r, "launch", !1),
    map: S.get(r, "map", !1),
    mount: S.get(r, "mount", !1)
  }, p = R();
  return {
    record: t,
    access: Fe(t),
    delivery: A(t),
    setup: i,
    steps: Le(t, p, e.installed),
    issues: Y(t, p, i.map, e.installed)
  };
}
async function H(t, e, r = !1) {
  const i = x(t, e), p = D(t) ? await Z({ subject: B(t), action: "read" }) : void 0;
  return r && (i.issues = Y(t, R(), !0, e.installed)), D(t) && !p && (t.app.setup?.launch ?? "client") === "client" && i.issues.push("Choose a program on this device"), { ...i, program: p };
}
async function Qe(t, e, r) {
  if (!e.fleet || !["use-mine", "run-their-own", "join-me"].includes(e.mode ?? ""))
    throw Error("Choose a fleet and sharing mode.");
  const i = N(T(), e.fleet, "fleet"), p = e.mode === "join-me", u = () => O(t)?.({ action: "status" }, !0)?.link, l = p ? u() : void 0;
  if (p && (!t.app.page?.multiplayer || !l)) throw Error("Host a live app room before inviting a player.");
  const f = A(t).find((m) => m === "copy" === (p || e.mode === "run-their-own"));
  if (!f) throw Error("Sharing mode unavailable. Check the app’s origin, visibility and connections.");
  if (e.grant && (f === "copy" || !e["dry-run"] && !e.yes))
    throw Error("Only a confirmed service invitation can grant access.");
  const n = Q(t, f);
  l && (n.link = l);
  const g = t.app.visibility === "public" ? void 0 : L(i.row);
  if (t.app.visibility !== "public" && !g) throw Error("Private apps need a verified fleet chat.");
  const { text: a, file: o } = await Je(n, g), s = () => {
    if (!r() || !A(t).includes(f) || p && u() !== l) return !1;
    const m = N(T(), e.fleet, "fleet");
    return m.key === i.key && m.label === i.label && (!g || JSON.stringify(L(m.row)) === JSON.stringify(g));
  };
  if (!s()) throw Error("The invitation changed. Review again.");
  const c = f !== "copy" ? await Ke() : [];
  if (!s()) throw Error("The invitation changed. Review again.");
  const w = () => He(t, f, N(T(), i.key, "fleet").row, c), d = e.grant ? w() : void 0;
  let h = d?.managed;
  if (!d && c.length)
    try {
      h = w().managed;
    } catch {
    }
  if (!e["dry-run"])
    try {
      await _e(i.row, a, s, d, w, o);
    } catch (m) {
      throw d ? Error("Send incomplete. Check Sharing before retrying. Access may have been saved. " + String(m)) : m;
    }
  return {
    id: t.app.id,
    fleet: i.key,
    recipient: i.label,
    delivery: f,
    link: l,
    packageBytes: o?.blob?.size,
    resources: V(n),
    managed: h,
    grants: d?.scopes.filter((m) => !m.existing) ?? [],
    sent: !e["dry-run"]
  };
}
function W(t) {
  return t.ready && !t.error && !j.locked && t.policy === j.policy && t.securityScope === (E.fleetNetworkId ?? "");
}
async function Ve(t, e) {
  if (!W(t)) throw Error("Unlock AMS and wait for the current fleet to finish loading.");
  const r = e["dry-run"] === !0, { op: i } = e, p = E.fleetNetworkId, u = E.localId, l = () => W(t) && p === E.fleetNetworkId && u === E.localId, f = (a) => t.installed.find((o) => o.app.id === a);
  if (i === "storage") {
    if (e.clean && e["limit-mib"] !== void 0) throw Error("Choose either --clean or --limit-mib.");
    const a = Number(e["limit-mib"]);
    if (e["limit-mib"] !== void 0 && (!Number.isSafeInteger(a * te) || !Number.isSafeInteger(a) || a < 1))
      throw Error("Enter a positive whole number of MiB.");
    if ((e.clean || a) && !r && !e.yes)
      throw Error("Review storage with --dry-run and confirm with --yes.");
    return a && !r && ae(a), {
      ...await ne(!!e.clean && !r),
      targetMiB: a || void 0,
      clean: !!e.clean
    };
  }
  if (e.bundleInput) {
    const { path: a, size: o } = e.bundleInput;
    await re(o);
    const s = await oe(a, o);
    if (!s || !l()) throw Error("Package unavailable.");
    if (await se(s, M) !== e.package || !l()) throw Error("The app changed. Review it again.");
  } else if (e.package) {
    const a = M(e.package).app.page?.bundle;
    if (a) {
      const o = (i === "edit" || i === "update") && f(e.id)?.app.page?.bundle;
      if (!o || o.sha256 !== a.sha256 || o.bytes !== a.bytes || o.unpacked !== a.unpacked || o.files !== a.files)
        throw Error("Supply the complete .amsapp file for new or changed content.");
    }
  }
  if (i === "widget" || i === "library" || i === "hide" || i === "show") {
    const a = [
      ...ce.map((h) => ({ key: h, id: "builtin:" + h, name: pe[h], source: "builtin" })),
      ...t.installed.map((h) => ({
        key: de(h),
        id: h.app.id,
        name: h.app.name,
        source: h.source,
        version: h.app.version
      }))
    ], o = (h) => h.source === "builtin" ? Ne(h.key) : _(h.id), s = (h) => {
      const { key: m, ...I } = h, v = (t.widgets ?? []).filter((b) => b.pin.key === o(h)).map(({ id: b, size: C, page: k, column: U, row: ee }) => ({ id: b, size: C, page: k, column: U, row: ee }));
      return { ...I, hidden: t.hidden.has(m), quickLaunch: t.shortcuts.includes(m), widgets: v };
    };
    if (i === "library") return a.map(s);
    const c = a.find((h) => h.id === e.id);
    if (!c) throw Error("Unknown app. Use an ID from apps library.");
    if (i === "widget") {
      const h = o(c), m = Ae.map(
        (k, U) => ({
          id: "slot-" + U,
          pin: { key: k, title: k },
          size: "small",
          page: 0,
          row: 0,
          column: U * 2
        })
      ), I = t.widgets ?? m, v = I.find((k) => k.pin.key === h), b = e.size ?? v?.size ?? "small";
      if (b !== "small" && b !== "large") throw Error("Use --size small or large.");
      const C = {
        id: v?.id ?? crypto.randomUUID(),
        size: b,
        pin: { key: h, title: c.name, pinned: !0 },
        page: v?.page ?? 0,
        row: v?.row ?? 2,
        column: v?.column ?? 0
      };
      if (!r && (await t.saveWidgets([C, ...I.filter((k) => k !== v)], m), !l() || !s(c).widgets.some((k) => k.id === C.id && k.size === b)))
        throw Error("Widget changed. Check apps library before retrying.");
      return C;
    }
    const w = s(c), d = i === "hide";
    if (!r && w.hidden !== d && (await t.showOnHome(c.key, !d), !l() || s(c).hidden !== d))
      throw Error("Home changed. Check apps library.");
    return { ...s(c), targetHidden: d, clearsQuickLaunch: d && w.quickLaunch };
  }
  if (i === "list") return t.installed.map((a) => {
    const { id: o, name: s, version: c, view: w, visibility: d } = a.app;
    return { id: o, name: s, version: c, view: w, visibility: d ?? "private", source: a.source, delivery: A(a) };
  });
  if (i === "resources") return $();
  if (i === "fleets") return T().map(({ key: a, label: o, verified: s }) => ({ key: a, label: o, verified: s }));
  if (i === "inbox") {
    const a = e.before === void 0 ? void 0 : Number(e.before);
    if (a !== void 0 && (!Number.isSafeInteger(a) || a <= 0)) throw Error("Invalid inbox cursor.");
    const { items: o, before: s } = await q(a);
    if (!l()) throw Error("The current fleet changed.");
    return { items: o.map(({ hit: c, ...w }) => w), before: s };
  }
  if (i === "validate" || i === "install" || i === "create" || i === "receive") {
    if (i !== "receive" && !e.package) throw Error("Missing package.");
    const { audience: a, link: o, ...s } = i === "receive" ? await We(e.id ?? "") : i === "create" ? { ...P(e.package), link: void 0, audience: void 0 } : M(e.package);
    if (!l()) throw Error("The current fleet changed.");
    let c = z(s, e);
    const w = c.app.id, d = i === "receive" || i === "install" ? f(w) : void 0;
    if (i === "receive" || d) {
      if (d && le(d, c)) return { ...x(d, t), installed: !0, link: o };
      if (d) {
        if (e.service || e.folder || e["extra-service"] || e.drive)
          throw Error("Update first, then use apps bind to change connections.");
        c = fe(d, c);
      }
      if (!r && !e.yes) throw Error("Review with --dry-run, then confirm with --yes.");
    }
    if (i === "validate") return { ...x(c, t), link: o, installed: !!f(w) };
    if (new TextEncoder().encode(JSON.stringify(c)).length - he(c.app) > ue)
      throw Error("This setup is too large. Include fewer companion apps.");
    const { changes: h } = t.planInstall(c, [], d), m = d ? {
      from: d.app.version,
      to: c.app.version,
      replacesEdits: !!d.customizedFrom,
      senderVerified: !!d.receivedFrom
    } : void 0;
    if (r) return { ...x(c, t), link: o, installing: h.map((b) => b.id), update: m };
    const I = await t.install(c, [], d), v = f(w);
    if (!l() || !v || v.instance !== I)
      throw Error("Installation changed. Inspect the app before retrying.");
    return { ...x(v, t), installed: !0, link: o, update: m };
  }
  const n = f(e.id);
  if (!n) throw Error("Unknown app ID. Run apps list.");
  const g = () => l() && f(e.id) === n;
  if (i === "cache") {
    const a = n.app.page?.bundle;
    if (!n.app.page) throw Error("Only self-contained pages use the app cache.");
    a && !r && await K(a);
    const o = a ? await me(a) : void 0;
    if (!g()) throw Error("The app changed.");
    return { bundle: a, inline: !a, cached: o };
  }
  if (i === "inspect") return H(n, t);
  if (i === "export") {
    if (!A(n).includes("copy")) throw Error("This installation cannot be exported as a copy.");
    const a = Q(n, "copy").app;
    if (a.page?.bundle && !r) {
      if (!e.withFile) throw Error("Use --out FILE to export a complete app.");
      const { archive: o } = await K(a.page.bundle), { token: s } = await we(ge(JSON.stringify(a), o));
      if (!g())
        throw await ve(s), Error("App changed.");
      return { ...a, __stage: s };
    }
    return a;
  }
  if (i === "room") {
    if (!n.app.page?.multiplayer) throw Error("This app has no multiplayer room.");
    let a = O(n);
    if (!a) {
      const o = ke(e, void 0);
      if (o === "status" || r) return { action: o, status: "Offline", connected: 0 };
      E.showTask({ page: "userApp", selected: n.app.id }), await ye();
      for (let s = 0; s < 40 && g() && !O(n); s++) await new Promise((c) => setTimeout(c, 50));
      a = O(n);
    }
    if (!g() || !a) throw Error("Open the current app in the main AMS window.");
    return a(e, r);
  }
  if (i === "setup") {
    const a = D(n) && (n.app.setup?.launch ?? "client") === "client", o = !!n.binding || !!n.attachments?.services.length, s = !!n.attachments?.drives.length;
    if (!n.instance || !a && !o && !s)
      throw Error("This app has no local actions to set up.");
    if (be(n.app) && !n.binding || (n.app.setup?.drives.length || n.app.setup?.services.length) && !n.attachments)
      throw Error("Bind the required connections before setting up launch.");
    const c = a ? await Z({ subject: B(n), action: "read" }) : void 0;
    if (!g()) throw Error("App changed. Inspect it again.");
    const w = [
      ...o ? ["Connect services"] : [],
      ...s ? ["Mount drives"] : [],
      ...a ? ["Launch chosen program"] : []
    ], d = { id: n.app.id, program: c, connections: V(n), actions: w, saved: !r };
    if (r) return d;
    if (!e.yes || a && !c) throw Error("Select the local program with apps program, then confirm setup with --yes.");
    if (n.app.client?.alternative && (S.set(_(n.app.id), "native", !0), S.error))
      throw Error(S.error);
    return S.setup(G(n), o, s, a), d;
  }
  if (i === "program") {
    if (!D(n) || !n.instance) throw Error("This app has no installed desktop client.");
    if (!r && !e.yes) throw Error("Confirm the trusted program with --yes.");
    return { subject: B(n) };
  }
  if (i === "share") return Qe(n, e, g);
  if (i === "remove") {
    if (!r) {
      if (!e.yes) throw Error("Confirm fleet removal with --yes.");
      if (await t.remove(n.app.id), !l() || f(e.id)) throw Error("Removal could not be verified. Inspect the fleet.");
    }
    return { id: n.app.id, name: n.app.name, removed: !r, retained: ["data", "grants"] };
  }
  if (i === "bind" || i === "update" || i === "edit") {
    let a;
    if (i === "bind") a = z(n, e);
    else if (i === "edit") {
      const o = P(e.package ?? "").app;
      if (o.id !== n.app.id || o.view !== n.app.view || o.client?.kind !== n.app.client?.kind || Ee(o.version, n.app.version) <= 0)
        throw Error("Use the same app ID and type with a newer version.");
      if (n.source !== "own" && (n.source !== "copy" || o.visibility !== n.app.visibility))
        throw Error("Only independent copies can be edited. Keep their original visibility.");
      a = X(n, o), n.source === "copy" && (a = F({ ...a, customizedFrom: n.customizedFrom ?? n.app.version }));
    } else a = P(e.package ?? "", n);
    if (i !== "bind") {
      a = z(a, e);
      for (const { app: o } of a.app.setup?.apps ?? []) {
        if (n.source === "copy" && n.app.setup?.apps.some((c) => JSON.stringify(c.app) === JSON.stringify(o))) continue;
        const s = f(o.id);
        if (!s || !Se(s, a.app.visibility ?? "private") || Ie([s], o) !== "installed")
          throw Error("Install and verify the companion first: " + o.name);
      }
    }
    if (!r && (i === "edit" ? await t.install(a, [], n) : await t.save(a), !l() || JSON.stringify(f(e.id)) !== JSON.stringify(a)))
      throw Error("App changed. Inspect it before retrying.");
    return { ...x(a, t), previous: n, saved: !r };
  }
  if (i === "launch") {
    if (e.link && !xe(e.link, n.app)) throw Error("Invalid app link.");
    if ("allow" in e) throw Error("Use apps setup for local actions and Sharing for resource access.");
    if (r) return { ...await H(n, t, !!e.connect), connect: !!e.connect };
    const a = await Ce(t, n, R, e.link, { current: g, connect: !!e.connect });
    if (!a) throw Error("Check the app’s device requirements.");
    return { id: n.app.id, launched: a };
  }
  throw Error("Unknown app command.");
}
async function Ze(t) {
  const e = new ie();
  let r = !1;
  e.onmessage = async ({ id: i, expires: p, request: u }) => {
    let l;
    try {
      if (r || Date.now() > p || !E.backendConnected) throw Error("Desktop busy or offline. Retry shortly.");
      r = !0;
      try {
        const f = await Ve(t, u);
        l = { ok: !0, command: u.op, dryRun: u["dry-run"] === !0, result: f };
      } finally {
        r = !1;
      }
    } catch (f) {
      l = { ok: !1, error: f instanceof Error ? f.message : String(f) };
    }
    await J("finish_app_command", { id: i, reply: l }).catch(() => console.warn("App command expired"));
  }, await J("connect_app_commands", { channel: e });
}
export {
  Ve as appCommand,
  Ze as connectAppCommands
};

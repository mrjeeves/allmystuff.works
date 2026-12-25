import { C as ne, i as K } from "./core-BGGCaPHL.js";
import { a as S, M as oe, s as re, b as se, c as ce, r as pe, i as de, p as O, d as le, e as fe, m as he, f as _, g as ue, h as me, j as we, k as ge, l as ve, n as ke, o as j, q as ye, t as G, u as be, v as Ee, w as Se, x as T, y as Ie, z as Ce, A as R, B as xe, C as L, D as X, E as C, F as H, G as Y, H as Ne, I as Z, J, K as Ae, L as Ue, N as Me, O as Oe, P as W, Q as Te, R as De, S as Re, T as Pe, U as ze, V as Be, W as Le, X as Fe, Y as F, Z as y, _ as Je, $ as Ke, a0 as _e, a1 as je, a2 as $, a3 as He, a4 as We, a5 as Qe, a6 as Ve, a7 as Ge, a8 as Xe, a9 as Ye } from "./browser-app.svelte-D6hM2c3L.js";
import { l as q } from "./index-BHw0Loxa.js";
const P = () => Xe([]), U = (i) => Pe(i, (e) => S.isMyDevice(e));
function ee() {
  return { services: ze(P()).flatMap((e) => {
    const o = Be(e);
    return o ? [{ key: o.host + ":" + o.site, label: e.title, detail: e.detail, ref: o }] : [];
  }), folders: Le() };
}
function D() {
  return Fe().filter((i) => i.kind === "fleet" && i.key !== "own").map((i) => ({ key: i.key, label: i.title, verified: !!F(i), row: i }));
}
async function te(i) {
  if (!y.supportsChanges) throw Error("Chat search is unavailable. Check the desktop and node versions.");
  const e = await y.search("AMS app", !1, void 0, i);
  return { items: e.flatMap((t) => {
    const p = y.threads.find((u) => u.key === t.thread);
    return !p || p.inactive || y.prefs[t.thread]?.block === "1" || y.ownDevices.has(t.author) || !t.text.startsWith("AMS app · ") ? [] : [{
      key: t.seq + ":" + t.id,
      name: t.text.split(`
`, 1)[0].slice(10),
      from: p.title,
      author: t.author,
      at: t.at,
      hit: t
    }];
  }), before: e.length === 40 ? e[e.length - 1].seq : void 0 };
}
async function Ze(i) {
  const e = Number(i.split(":")[0]);
  if (!Number.isSafeInteger(e) || e <= 0) throw Error("Use a card key from apps inbox.");
  const o = (await te(e + 1)).items.find((l) => l.key === i), t = o && await y.originalMessage(o.hit), p = t && y.threads.find((l) => l.key === t.thread);
  if (t && !y.ownDevices.has(t.author) && Je(t.text))
    return { ...(await Ke(t)).entry, receivedFrom: t.author };
  const u = t && !t.attachment && _e(t.text);
  if (!t || !p || !u || p.inactive || y.prefs[p.key]?.block === "1" || y.ownDevices.has(t.author) || !je(u, t.author, y.ownDevices, p.kind === "group"))
    throw Error("The original invitation is unavailable or addressed to another fleet.");
  return { ...u, receivedFrom: t.author };
}
function A(i, e, o) {
  const t = i.find((u) => u.key === e);
  if (t) return t;
  const p = i.filter((u) => u.label.toLowerCase() === e.toLowerCase());
  if (p.length !== 1) throw Error((p.length ? "Ambiguous " : "Unknown ") + o + ". Use an exact key from apps " + (o === "fleet" ? "fleets" : "resources") + ".");
  return p[0];
}
function z(i, e) {
  const { service: o, folder: t, "extra-service": p, drive: u } = e;
  if (t && e["clear-folder"]) throw Error("Choose a folder or clear its shortcut.");
  if (!o && !t && !p && !u && !e["clear-folder"]) {
    if (e.op === "bind") throw Error("Specify a service, folder or setup slot.");
    return i;
  }
  if (i.source === "hosted" || i.source === "client")
    throw Error("This invitation keeps its original host and connections.");
  const l = ee(), f = (a) => A(l.services, a, "service").ref, n = (a) => A(l.folders, a, "folder").ref, g = p || u ? {
    services: p?.map(f) ?? i.attachments?.services ?? [],
    drives: u?.map(n) ?? i.attachments?.drives ?? []
  } : i.attachments;
  return J({
    ...i,
    binding: o ? f(o) : i.binding,
    folder: e["clear-folder"] ? void 0 : t ? n(t) : i.folder,
    attachments: g
  });
}
function B(i, e) {
  if (JSON.parse(i)?.format !== "ams.app/v1") throw Error("Expected an original ams.app/v1 definition.");
  const { app: o, mode: t } = O(i);
  if (!e) return J({ app: o, mode: t, source: "own" });
  if (e.app.id !== o.id || e.source !== "own")
    throw Error("Update requires your own original with the same ID.");
  return Z(e, o);
}
function N(i, e) {
  const o = Y(i), t = {
    launch: C.get(o, "launch", !1),
    map: C.get(o, "map", !1),
    mount: C.get(o, "mount", !1)
  }, p = P();
  return {
    record: i,
    access: We(i),
    delivery: U(i),
    setup: t,
    steps: He(i, p, e.installed),
    issues: $(i, p, t.map, e.installed)
  };
}
async function Q(i, e, o = !1) {
  const t = N(i, e), p = R(i) ? await q({ subject: L(i), action: "read" }) : void 0;
  return o && (t.issues = $(i, P(), !0, e.installed)), R(i) && !p && (i.app.setup?.launch ?? "client") === "client" && t.issues.push("Choose a program on this device"), { ...t, program: p };
}
async function $e(i, e, o) {
  if (!e.fleet || !["use-mine", "run-their-own", "join-me"].includes(e.mode ?? ""))
    throw Error("Choose a fleet and sharing mode.");
  const t = A(D(), e.fleet, "fleet"), p = e.mode === "join-me", u = () => T(i)?.({ action: "status" }, !0)?.link, l = p ? u() : void 0;
  if (p && (!i.app.page?.multiplayer || !l)) throw Error("Host a live app room before inviting a player.");
  const f = U(i).find((m) => m === "copy" === (p || e.mode === "run-their-own"));
  if (!f) throw Error("Sharing mode unavailable. Check the app’s origin, visibility and connections.");
  if (e.grant && (f === "copy" || !e["dry-run"] && !e.yes))
    throw Error("Only a confirmed service invitation can grant access.");
  const n = G(i, f);
  l && (n.link = l);
  const g = i.app.visibility === "public" ? void 0 : F(t.row);
  if (i.app.visibility !== "public" && !g) throw Error("Private apps need a verified fleet chat.");
  const { text: a, file: r } = await Qe(n, g), c = () => {
    if (!o() || !U(i).includes(f) || p && u() !== l) return !1;
    const m = A(D(), e.fleet, "fleet");
    return m.key === t.key && m.label === t.label && (!g || JSON.stringify(F(m.row)) === JSON.stringify(g));
  };
  if (!c()) throw Error("The invitation changed. Review again.");
  const s = f !== "copy" ? await Ve() : [];
  if (!c()) throw Error("The invitation changed. Review again.");
  const w = () => Ye(i, f, A(D(), t.key, "fleet").row, s), d = e.grant ? w() : void 0;
  let h = d?.managed;
  if (!d && s.length)
    try {
      h = w().managed;
    } catch {
    }
  if (!e["dry-run"])
    try {
      await Ge(t.row, a, c, d, w, r);
    } catch (m) {
      throw d ? Error("Send incomplete. Check Sharing before retrying. Access may have been saved. " + String(m)) : m;
    }
  return {
    id: i.app.id,
    fleet: t.key,
    recipient: t.label,
    delivery: f,
    link: l,
    packageBytes: r?.blob?.size,
    resources: X(n),
    managed: h,
    grants: d?.scopes.filter((m) => !m.existing) ?? [],
    sent: !e["dry-run"]
  };
}
function V(i) {
  return i.ready && !i.error && !W.locked && i.policy === W.policy && i.securityScope === (S.fleetNetworkId ?? "");
}
async function qe(i, e) {
  if (!V(i)) throw Error("Unlock AMS and wait for the current fleet to finish loading.");
  const o = e["dry-run"] === !0, { op: t } = e, p = S.fleetNetworkId, u = S.localId, l = () => V(i) && p === S.fleetNetworkId && u === S.localId, f = (a) => i.installed.find((r) => r.app.id === a);
  if (t === "storage") {
    if (e.clean && e["limit-mib"] !== void 0) throw Error("Choose either --clean or --limit-mib.");
    const a = Number(e["limit-mib"]);
    if (e["limit-mib"] !== void 0 && (!Number.isSafeInteger(a * oe) || !Number.isSafeInteger(a) || a < 1))
      throw Error("Enter a positive whole number of MiB.");
    if ((e.clean || a) && !o && !e.yes)
      throw Error("Review storage with --dry-run and confirm with --yes.");
    return a && !o && re(a), {
      ...await se(!!e.clean && !o),
      targetMiB: a || void 0,
      clean: !!e.clean
    };
  }
  if (e.bundleInput) {
    const { path: a, size: r } = e.bundleInput;
    await ce(r);
    const c = await pe(a, r);
    if (!c || !l()) throw Error("Package unavailable.");
    if (await de(c, O) !== e.package || !l()) throw Error("The app changed. Review it again.");
  } else if (e.package) {
    const a = O(e.package).app.page?.bundle;
    if (a) {
      const r = (t === "edit" || t === "update") && f(e.id)?.app.page?.bundle;
      if (!r || r.sha256 !== a.sha256 || r.bytes !== a.bytes || r.unpacked !== a.unpacked || r.files !== a.files)
        throw Error("Supply the complete .amsapp file for new or changed content.");
    }
  }
  if (t === "widget" || t === "library" || t === "hide" || t === "show") {
    const a = [
      ...le.map((h) => ({ key: h, id: "builtin:" + h, name: fe[h], source: "builtin" })),
      ...i.installed.map((h) => ({
        key: he(h),
        id: h.app.id,
        name: h.app.name,
        source: h.source,
        version: h.app.version
      }))
    ], r = (h) => h.source === "builtin" ? De(h.key) : H(h.id), c = (h) => {
      const { key: m, ...I } = h, b = i.installed.find((E) => E.app.id === I.id), k = b && _(b) ? Te(b) ? "on" : "off" : void 0, x = (i.widgets ?? []).filter((E) => E.pin.key === r(h)).map(({ id: E, size: v, page: M, column: ie, row: ae }) => ({ id: E, size: v, page: M, column: ie, row: ae, ...k ? { snapshot: k } : {} }));
      return { ...I, hidden: i.hidden.has(m), quickLaunch: i.shortcuts.includes(m), widgets: x };
    };
    if (t === "library") return a.map(c);
    const s = a.find((h) => h.id === e.id);
    if (!s) throw Error("Unknown app. Use an ID from apps library.");
    if (t === "widget") {
      const h = r(s), m = i.installed.find((v) => v.app.id === s.id);
      if (e.snapshot !== void 0) {
        if (e.snapshot !== "on" && e.snapshot !== "off") throw Error("Use --snapshot on or off.");
        if (!m || !_(m)) throw Error("Snapshots require a web app widget.");
      }
      const I = Re.map(
        (v, M) => ({
          id: "slot-" + M,
          pin: { key: v, title: v },
          size: "small",
          page: 0,
          row: 0,
          column: M * 2
        })
      ), b = i.widgets ?? I, k = b.find((v) => v.pin.key === h), x = e.size ?? k?.size ?? "small";
      if (x !== "small" && x !== "large") throw Error("Use --size small or large.");
      const E = {
        id: k?.id ?? crypto.randomUUID(),
        size: x,
        pin: { key: h, title: s.name, pinned: !0 },
        page: k?.page ?? 0,
        row: k?.row ?? 2,
        column: k?.column ?? 0
      };
      if (!o) {
        if (await i.saveWidgets([E, ...b.filter((v) => v !== k)], I), !l() || !c(s).widgets.some((v) => v.id === E.id && v.size === x))
          throw Error("Widget changed. Check apps library before retrying.");
        if (m && e.snapshot !== void 0) {
          if (!i.installed.includes(m)) throw Error("App changed. Check apps library before retrying.");
          await ue(me(m), e.snapshot === "on");
        }
      }
      return e.snapshot === void 0 ? E : { ...E, snapshot: e.snapshot };
    }
    const w = c(s), d = t === "hide";
    if (!o && w.hidden !== d && (await i.showOnHome(s.key, !d), !l() || c(s).hidden !== d))
      throw Error("Home changed. Check apps library.");
    return { ...c(s), targetHidden: d, clearsQuickLaunch: d && w.quickLaunch };
  }
  if (t === "list") return i.installed.map((a) => {
    const { id: r, name: c, version: s, view: w, visibility: d } = a.app;
    return { id: r, name: c, version: s, view: w, visibility: d ?? "private", source: a.source, delivery: U(a) };
  });
  if (t === "resources") return ee();
  if (t === "fleets") return D().map(({ key: a, label: r, verified: c }) => ({ key: a, label: r, verified: c }));
  if (t === "inbox") {
    const a = e.before === void 0 ? void 0 : Number(e.before);
    if (a !== void 0 && (!Number.isSafeInteger(a) || a <= 0)) throw Error("Invalid inbox cursor.");
    const { items: r, before: c } = await te(a);
    if (!l()) throw Error("The current fleet changed.");
    return { items: r.map(({ hit: s, ...w }) => w), before: c };
  }
  if (t === "validate" || t === "install" || t === "create" || t === "receive") {
    if (t !== "receive" && !e.package) throw Error("Missing package.");
    const { audience: a, link: r, ...c } = t === "receive" ? await Ze(e.id ?? "") : t === "create" ? { ...B(e.package), link: void 0, audience: void 0 } : O(e.package);
    if (!l()) throw Error("The current fleet changed.");
    let s = z(c, e);
    const w = s.app.id, d = t === "receive" || t === "install" ? f(w) : void 0;
    if (t === "receive" || d) {
      if (d && we(d, s)) return { ...N(d, i), installed: !0, link: r };
      if (d) {
        if (e.service || e.folder || e["extra-service"] || e.drive)
          throw Error("Update first, then use apps bind to change connections.");
        s = ge(d, s);
      }
      if (!o && !e.yes) throw Error("Review with --dry-run, then confirm with --yes.");
    }
    if (t === "validate") return { ...N(s, i), link: r, installed: !!f(w) };
    if (new TextEncoder().encode(JSON.stringify(s)).length - ve(s.app) > ke)
      throw Error("This setup is too large. Include fewer companion apps.");
    const { changes: h } = i.planInstall(s, [], d), m = d ? {
      from: d.app.version,
      to: s.app.version,
      replacesEdits: !!d.customizedFrom,
      senderVerified: !!d.receivedFrom
    } : void 0;
    if (o) return { ...N(s, i), link: r, installing: h.map((k) => k.id), update: m };
    const I = await i.install(s, [], d), b = f(w);
    if (!l() || !b || b.instance !== I)
      throw Error("Installation changed. Inspect the app before retrying.");
    return { ...N(b, i), installed: !0, link: r, update: m };
  }
  const n = f(e.id);
  if (!n) throw Error("Unknown app ID. Run apps list.");
  const g = () => l() && f(e.id) === n;
  if (t === "cache") {
    const a = n.app.page?.bundle;
    if (!n.app.page) throw Error("Only self-contained pages use the app cache.");
    a && !o && await j(a);
    const r = a ? await ye(a) : void 0;
    if (!g()) throw Error("The app changed.");
    return { bundle: a, inline: !a, cached: r };
  }
  if (t === "inspect") return Q(n, i);
  if (t === "export") {
    if (!U(n).includes("copy")) throw Error("This installation cannot be exported as a copy.");
    const a = G(n, "copy").app;
    if (a.page?.bundle && !o) {
      if (!e.withFile) throw Error("Use --out FILE to export a complete app.");
      const { archive: r } = await j(a.page.bundle), { token: c } = await be(Ee(JSON.stringify(a), r));
      if (!g())
        throw await Se(c), Error("App changed.");
      return { ...a, __stage: c };
    }
    return a;
  }
  if (t === "room") {
    if (!n.app.page?.multiplayer) throw Error("This app has no multiplayer room.");
    let a = T(n);
    if (!a) {
      const r = Ie(e, void 0);
      if (r === "status" || o) return { action: r, status: "Offline", connected: 0 };
      S.showTask({ page: "userApp", selected: n.app.id }), await Ce();
      for (let c = 0; c < 40 && g() && !T(n); c++) await new Promise((s) => setTimeout(s, 50));
      a = T(n);
    }
    if (!g() || !a) throw Error("Open the current app in the main AMS window.");
    return a(e, o);
  }
  if (t === "setup") {
    const a = R(n) && (n.app.setup?.launch ?? "client") === "client", r = !!n.binding || !!n.attachments?.services.length, c = !!n.attachments?.drives.length;
    if (!n.instance || !a && !r && !c)
      throw Error("This app has no local actions to set up.");
    if (xe(n.app) && !n.binding || (n.app.setup?.drives.length || n.app.setup?.services.length) && !n.attachments)
      throw Error("Bind the required connections before setting up launch.");
    const s = a ? await q({ subject: L(n), action: "read" }) : void 0;
    if (!g()) throw Error("App changed. Inspect it again.");
    const w = [
      ...r ? ["Connect services"] : [],
      ...c ? ["Mount drives"] : [],
      ...a ? ["Launch chosen program"] : []
    ], d = { id: n.app.id, program: s, connections: X(n), actions: w, saved: !o };
    if (o) return d;
    if (!e.yes || a && !s) throw Error("Select the local program with apps program, then confirm setup with --yes.");
    if (n.app.client?.alternative && (C.set(H(n.app.id), "native", !0), C.error))
      throw Error(C.error);
    return C.setup(Y(n), r, c, a), d;
  }
  if (t === "program") {
    if (!R(n) || !n.instance) throw Error("This app has no installed desktop client.");
    if (!o && !e.yes) throw Error("Confirm the trusted program with --yes.");
    return { subject: L(n) };
  }
  if (t === "share") return $e(n, e, g);
  if (t === "remove") {
    if (!o) {
      if (!e.yes) throw Error("Confirm fleet removal with --yes.");
      if (await i.remove(n.app.id), !l() || f(e.id)) throw Error("Removal could not be verified. Inspect the fleet.");
    }
    return { id: n.app.id, name: n.app.name, removed: !o, retained: ["data", "grants"] };
  }
  if (t === "bind" || t === "update" || t === "edit") {
    let a;
    if (t === "bind") a = z(n, e);
    else if (t === "edit") {
      const r = B(e.package ?? "").app;
      if (r.id !== n.app.id || r.view !== n.app.view || r.client?.kind !== n.app.client?.kind || Ne(r.version, n.app.version) <= 0)
        throw Error("Use the same app ID and type with a newer version.");
      if (n.source !== "own" && (n.source !== "copy" || r.visibility !== n.app.visibility))
        throw Error("Only independent copies can be edited. Keep their original visibility.");
      a = Z(n, r), n.source === "copy" && (a = J({ ...a, customizedFrom: n.customizedFrom ?? n.app.version }));
    } else a = B(e.package ?? "", n);
    if (t !== "bind") {
      a = z(a, e);
      for (const { app: r } of a.app.setup?.apps ?? []) {
        if (n.source === "copy" && n.app.setup?.apps.some((s) => JSON.stringify(s.app) === JSON.stringify(r))) continue;
        const c = f(r.id);
        if (!c || !Ae(c, a.app.visibility ?? "private") || Ue([c], r) !== "installed")
          throw Error("Install and verify the companion first: " + r.name);
      }
    }
    if (!o && (t === "edit" ? await i.install(a, [], n) : await i.save(a), !l() || JSON.stringify(f(e.id)) !== JSON.stringify(a)))
      throw Error("App changed. Inspect it before retrying.");
    return { ...N(a, i), previous: n, saved: !o };
  }
  if (t === "launch") {
    if (e.link && !Me(e.link, n.app)) throw Error("Invalid app link.");
    if ("allow" in e) throw Error("Use apps setup for local actions and Sharing for resource access.");
    if (o) return { ...await Q(n, i, !!e.connect), connect: !!e.connect };
    const a = await Oe(i, n, P, e.link, { current: g, connect: !!e.connect });
    if (!a) throw Error("Check the app’s device requirements.");
    return { id: n.app.id, launched: a };
  }
  throw Error("Unknown app command.");
}
async function at(i) {
  const e = new ne();
  let o = !1;
  e.onmessage = async ({ id: t, expires: p, request: u }) => {
    let l;
    try {
      if (o || Date.now() > p || !S.backendConnected) throw Error("Desktop busy or offline. Retry shortly.");
      o = !0;
      try {
        const f = await qe(i, u);
        l = { ok: !0, command: u.op, dryRun: u["dry-run"] === !0, result: f };
      } finally {
        o = !1;
      }
    } catch (f) {
      l = { ok: !1, error: f instanceof Error ? f.message : String(f) };
    }
    await K("finish_app_command", { id: t, reply: l }).catch(() => console.warn("App command expired"));
  }, await K("connect_app_commands", { channel: e });
}
export {
  qe as appCommand,
  at as connectAppCommands
};

import { C as X, i as R } from "./core-BGGCaPHL.js";
import { a as g, b as Y, p as Z, m as $, c as P, s as q, d as ee, e as ie, f as te, g as j, h as I, r as ae, t as ne, o as C, u as re, i as M, j as z, k, l as oe, n as B, q as se, v as K, w as D, x as ce, y as pe, z as de, A as le, B as L, C as fe, D as he, E as ue, F as me, G as ve, H as U, I as w, J as we, K as ge, L as ke, M as ye, N as _, O as Ee, P as be, Q as Se, R as Ie, S as xe, T as Ce, U as Ae } from "./browser-app.svelte-BVDj1bfb.js";
import { l as H } from "./index-CEB4YeLT.js";
const A = () => Ce([]), S = (t) => fe(t, (i) => g.isMyDevice(i));
function Q() {
  return { services: he(A()).flatMap((i) => {
    const r = ue(i);
    return r ? [{ key: r.host + ":" + r.site, label: i.title, detail: i.detail, ref: r }] : [];
  }), folders: me() };
}
function x() {
  return ve().filter((t) => t.kind === "fleet" && t.key !== "own").map((t) => ({ key: t.key, label: t.title, verified: !!U(t), row: t }));
}
async function V(t) {
  if (!w.supportsChanges) throw Error("Chat search is unavailable. Check the desktop and node versions.");
  const i = await w.search("AMS app", !1, void 0, t);
  return { items: i.flatMap((e) => {
    const c = w.threads.find((h) => h.key === e.thread);
    return !c || c.inactive || w.prefs[e.thread]?.block === "1" || w.ownDevices.has(e.author) || !e.text.startsWith("AMS app · ") ? [] : [{
      key: e.seq + ":" + e.id,
      name: e.text.split(`
`, 1)[0].slice(10),
      from: c.title,
      author: e.author,
      at: e.at,
      hit: e
    }];
  }), before: i.length === 40 ? i[i.length - 1].seq : void 0 };
}
async function Ne(t) {
  const i = Number(t.split(":")[0]);
  if (!Number.isSafeInteger(i) || i <= 0) throw Error("Use a card key from apps inbox.");
  const r = (await V(i + 1)).items.find((f) => f.key === t), e = r && await w.originalMessage(r.hit), c = e && w.threads.find((f) => f.key === e.thread);
  if (e && !w.ownDevices.has(e.author) && we(e.text))
    return { ...(await ge(e)).entry, receivedFrom: e.author };
  const h = e && !e.attachment && ke(e.text);
  if (!e || !c || !h || c.inactive || w.prefs[c.key]?.block === "1" || w.ownDevices.has(e.author) || !ye(h, e.author, w.ownDevices, c.kind === "group"))
    throw Error("The original invitation is unavailable or addressed to another fleet.");
  return { ...h, receivedFrom: e.author };
}
function b(t, i, r) {
  const e = t.find((h) => h.key === i);
  if (e) return e;
  const c = t.filter((h) => h.label.toLowerCase() === i.toLowerCase());
  if (c.length !== 1) throw Error((c.length ? "Ambiguous " : "Unknown ") + r + ". Use an exact key from apps " + (r === "fleet" ? "fleets" : "resources") + ".");
  return c[0];
}
function O(t, i) {
  const { service: r, folder: e, "extra-service": c, drive: h } = i;
  if (e && i["clear-folder"]) throw Error("Choose a folder or clear its shortcut.");
  if (!r && !e && !c && !h && !i["clear-folder"]) {
    if (i.op === "bind") throw Error("Specify a service, folder or setup slot.");
    return t;
  }
  if (t.source === "hosted" || t.source === "client")
    throw Error("This invitation keeps its original host and connections.");
  const f = Q(), l = (n) => b(f.services, n, "service").ref, a = (n) => b(f.folders, n, "folder").ref, v = c || h ? {
    services: c?.map(l) ?? t.attachments?.services ?? [],
    drives: h?.map(a) ?? t.attachments?.drives ?? []
  } : t.attachments;
  return D({
    ...t,
    binding: r ? l(r) : t.binding,
    folder: i["clear-folder"] ? void 0 : e ? a(e) : t.folder,
    attachments: v
  });
}
function T(t, i) {
  if (JSON.parse(t)?.format !== "ams.app/v1") throw Error("Expected an original ams.app/v1 definition.");
  const { app: r, mode: e } = P(t);
  if (!i) return D({ app: r, mode: e, source: "own" });
  if (i.app.id !== r.id || i.source !== "own")
    throw Error("Update requires your own original with the same ID.");
  return K(i, r);
}
function E(t, i) {
  const r = B(t), e = {
    launch: k.get(r, "launch", !1),
    map: k.get(r, "map", !1),
    mount: k.get(r, "mount", !1)
  }, c = A();
  return {
    record: t,
    access: be(t),
    delivery: S(t),
    setup: e,
    steps: Ee(t, c, i.installed),
    issues: _(t, c, e.map, i.installed)
  };
}
async function J(t, i, r = !1) {
  const e = E(t, i), c = C(t) ? await H({ subject: M(t), action: "read" }) : void 0;
  return r && (e.issues = _(t, A(), !0, i.installed)), C(t) && !c && (t.app.setup?.launch ?? "client") === "client" && e.issues.push("Choose a program on this device"), { ...e, program: c };
}
async function Oe(t, i, r) {
  if (!i.fleet || !["use-mine", "run-their-own", "join-me"].includes(i.mode ?? ""))
    throw Error("Choose a fleet and sharing mode.");
  const e = b(x(), i.fleet, "fleet"), c = i.mode === "join-me", h = () => I(t)?.({ action: "status" }, !0)?.link, f = c ? h() : void 0;
  if (c && (!t.app.page?.multiplayer || !f)) throw Error("Host a live app room before inviting a player.");
  const l = S(t).find((m) => m === "copy" === (c || i.mode === "run-their-own"));
  if (!l) throw Error("Sharing mode unavailable. Check the app’s origin, visibility and connections.");
  if (i.grant && (l === "copy" || !i["dry-run"] && !i.yes))
    throw Error("Only a confirmed service invitation can grant access.");
  const a = j(t, l);
  f && (a.link = f);
  const v = t.app.visibility === "public" ? void 0 : U(e.row);
  if (t.app.visibility !== "public" && !v) throw Error("Private apps need a verified fleet chat.");
  const { text: n, file: o } = await Se(a, v), p = () => {
    if (!r() || !S(t).includes(l) || c && h() !== f) return !1;
    const m = b(x(), i.fleet, "fleet");
    return m.key === e.key && m.label === e.label && (!v || JSON.stringify(U(m.row)) === JSON.stringify(v));
  };
  if (!p()) throw Error("The invitation changed. Review again.");
  const d = l !== "copy" ? await Ie() : [];
  if (!p()) throw Error("The invitation changed. Review again.");
  const u = () => Ae(t, l, b(x(), e.key, "fleet").row, d), s = i.grant ? u() : void 0;
  let y = s?.managed;
  if (!s && d.length)
    try {
      y = u().managed;
    } catch {
    }
  if (!i["dry-run"])
    try {
      await xe(e.row, n, p, s, u, o);
    } catch (m) {
      throw s ? Error("Send incomplete. Check Sharing before retrying. Access may have been saved. " + String(m)) : m;
    }
  return {
    id: t.app.id,
    fleet: e.key,
    recipient: e.label,
    delivery: l,
    link: f,
    packageBytes: o?.blob?.size,
    resources: z(a),
    managed: y,
    grants: s?.scopes.filter((m) => !m.existing) ?? [],
    sent: !i["dry-run"]
  };
}
function F(t) {
  return t.ready && !t.error && !L.locked && t.policy === L.policy && t.securityScope === (g.fleetNetworkId ?? "");
}
async function Te(t, i) {
  if (!F(t)) throw Error("Unlock AMS and wait for the current fleet to finish loading.");
  const r = i["dry-run"] === !0, { op: e } = i, c = g.fleetNetworkId, h = g.localId, f = () => F(t) && c === g.fleetNetworkId && h === g.localId, l = (n) => t.installed.find((o) => o.app.id === n);
  if (e === "library" || e === "hide" || e === "show") {
    const n = [
      ...Y.map((s) => ({ key: s, id: "builtin:" + s, name: Z[s], source: "builtin" })),
      ...t.installed.map((s) => ({ key: $(s), id: s.app.id, name: s.app.name, source: s.source, version: s.app.version }))
    ], o = ({ key: s, ...y }) => ({
      ...y,
      hidden: t.hidden.has(s),
      quickLaunch: t.shortcuts.includes(s)
    });
    if (e === "library") return n.map(o);
    const p = n.find((s) => s.id === i.id);
    if (!p) throw Error("Unknown app. Use an ID from apps library.");
    const d = o(p), u = e === "hide";
    if (!r && d.hidden !== u && (await t.showOnHome(p.key, !u), !f() || o(p).hidden !== u))
      throw Error("Home changed. Check apps library.");
    return { ...o(p), targetHidden: u, clearsQuickLaunch: u && d.quickLaunch };
  }
  if (e === "list") return t.installed.map((n) => {
    const { id: o, name: p, version: d, view: u, visibility: s } = n.app;
    return { id: o, name: p, version: d, view: u, visibility: s ?? "private", source: n.source, delivery: S(n) };
  });
  if (e === "resources") return Q();
  if (e === "fleets") return x().map(({ key: n, label: o, verified: p }) => ({ key: n, label: o, verified: p }));
  if (e === "inbox") {
    const n = i.before === void 0 ? void 0 : Number(i.before);
    if (n !== void 0 && (!Number.isSafeInteger(n) || n <= 0)) throw Error("Invalid inbox cursor.");
    const { items: o, before: p } = await V(n);
    if (!f()) throw Error("The current fleet changed.");
    return { items: o.map(({ hit: d, ...u }) => u), before: p };
  }
  if (e === "validate" || e === "install" || e === "create" || e === "receive") {
    if (e !== "receive" && !i.package) throw Error("Missing package.");
    const { audience: n, link: o, ...p } = e === "receive" ? await Ne(i.id ?? "") : e === "create" ? { ...T(i.package), link: void 0, audience: void 0 } : P(i.package);
    if (!f()) throw Error("The current fleet changed.");
    let d = O(p, i);
    const u = d.app.id, s = e === "receive" || e === "install" ? l(u) : void 0;
    if (e === "receive" || s) {
      if (s && q(s, d)) return { ...E(s, t), installed: !0, link: o };
      if (s) {
        if (i.service || i.folder || i["extra-service"] || i.drive)
          throw Error("Update first, then use apps bind to change connections.");
        d = ee(s, d);
      }
      if (!r && !i.yes) throw Error("Review with --dry-run, then confirm with --yes.");
    }
    if (e === "validate") return { ...E(d, t), link: o, installed: !!l(u) };
    if (new TextEncoder().encode(JSON.stringify(d)).length - ie(d.app) > te)
      throw Error("This setup is too large. Include fewer companion apps.");
    const { changes: y } = t.planInstall(d, [], s), m = s ? {
      from: s.app.version,
      to: d.app.version,
      replacesEdits: !!s.customizedFrom,
      senderVerified: !!s.receivedFrom
    } : void 0;
    if (r) return { ...E(d, t), link: o, installing: y.map((W) => W.id), update: m };
    const G = await t.install(d, [], s), N = l(u);
    if (!f() || !N || N.instance !== G)
      throw Error("Installation changed. Inspect the app before retrying.");
    return { ...E(N, t), installed: !0, link: o, update: m };
  }
  const a = l(i.id);
  if (!a) throw Error("Unknown app ID. Run apps list.");
  const v = () => f() && l(i.id) === a;
  if (e === "inspect") return J(a, t);
  if (e === "export") {
    if (!S(a).includes("copy")) throw Error("This installation cannot be exported as a copy.");
    return j(a, "copy").app;
  }
  if (e === "room") {
    if (!a.app.page?.multiplayer) throw Error("This app has no multiplayer room.");
    let n = I(a);
    if (!n) {
      const o = ae(i, void 0);
      if (o === "status" || r) return { action: o, status: "Offline", connected: 0 };
      g.showTask({ page: "userApp", selected: a.app.id }), await ne();
      for (let p = 0; p < 40 && v() && !I(a); p++) await new Promise((d) => setTimeout(d, 50));
      n = I(a);
    }
    if (!v() || !n) throw Error("Open the current app in the main AMS window.");
    return n(i, r);
  }
  if (e === "setup") {
    const n = C(a) && (a.app.setup?.launch ?? "client") === "client", o = !!a.binding || !!a.attachments?.services.length, p = !!a.attachments?.drives.length;
    if (!a.instance || !n && !o && !p)
      throw Error("This app has no local actions to set up.");
    if (re(a.app) && !a.binding || (a.app.setup?.drives.length || a.app.setup?.services.length) && !a.attachments)
      throw Error("Bind the required connections before setting up launch.");
    const d = n ? await H({ subject: M(a), action: "read" }) : void 0;
    if (!v()) throw Error("App changed. Inspect it again.");
    const u = [
      ...o ? ["Connect services"] : [],
      ...p ? ["Mount drives"] : [],
      ...n ? ["Launch chosen program"] : []
    ], s = { id: a.app.id, program: d, connections: z(a), actions: u, saved: !r };
    if (r) return s;
    if (!i.yes || n && !d) throw Error("Select the local program with apps program, then confirm setup with --yes.");
    if (a.app.client?.alternative && (k.set(oe(a.app.id), "native", !0), k.error))
      throw Error(k.error);
    return k.setup(B(a), o, p, n), s;
  }
  if (e === "program") {
    if (!C(a) || !a.instance) throw Error("This app has no installed desktop client.");
    if (!r && !i.yes) throw Error("Confirm the trusted program with --yes.");
    return { subject: M(a) };
  }
  if (e === "share") return Oe(a, i, v);
  if (e === "remove") {
    if (!r) {
      if (!i.yes) throw Error("Confirm fleet removal with --yes.");
      if (await t.remove(a.app.id), !f() || l(i.id)) throw Error("Removal could not be verified. Inspect the fleet.");
    }
    return { id: a.app.id, name: a.app.name, removed: !r, retained: ["data", "grants"] };
  }
  if (e === "bind" || e === "update" || e === "edit") {
    let n;
    if (e === "bind") n = O(a, i);
    else if (e === "edit") {
      const o = T(i.package ?? "").app;
      if (o.id !== a.app.id || o.view !== a.app.view || o.client?.kind !== a.app.client?.kind || se(o.version, a.app.version) <= 0)
        throw Error("Use the same app ID and type with a newer version.");
      if (a.source !== "own" && (a.source !== "copy" || o.visibility !== a.app.visibility))
        throw Error("Only independent copies can be edited. Keep their original visibility.");
      n = K(a, o), a.source === "copy" && (n = D({ ...n, customizedFrom: a.customizedFrom ?? a.app.version }));
    } else n = T(i.package ?? "", a);
    if (e !== "bind") {
      n = O(n, i);
      for (const { app: o } of n.app.setup?.apps ?? []) {
        if (a.source === "copy" && a.app.setup?.apps.some((d) => JSON.stringify(d.app) === JSON.stringify(o))) continue;
        const p = l(o.id);
        if (!p || !ce(p, n.app.visibility ?? "private") || pe([p], o) !== "installed")
          throw Error("Install and verify the companion first: " + o.name);
      }
    }
    if (!r && (e === "edit" ? await t.install(n, [], a) : await t.save(n), !f() || JSON.stringify(l(i.id)) !== JSON.stringify(n)))
      throw Error("App changed. Inspect it before retrying.");
    return { ...E(n, t), previous: a, saved: !r };
  }
  if (e === "launch") {
    if (i.link && !de(i.link, a.app)) throw Error("Invalid app link.");
    if ("allow" in i) throw Error("Use apps setup for local actions and Sharing for resource access.");
    if (r) return { ...await J(a, t, !!i.connect), connect: !!i.connect };
    const n = await le(t, a, A, i.link, { current: v, connect: !!i.connect });
    if (!n) throw Error("Check the app’s device requirements.");
    return { id: a.app.id, launched: n };
  }
  throw Error("Unknown app command.");
}
async function Re(t) {
  const i = new X();
  let r = !1;
  i.onmessage = async ({ id: e, expires: c, request: h }) => {
    let f;
    try {
      if (r || Date.now() > c || !g.backendConnected) throw Error("Desktop busy or offline. Retry shortly.");
      r = !0;
      try {
        const l = await Te(t, h);
        f = { ok: !0, command: h.op, dryRun: h["dry-run"] === !0, result: l };
      } finally {
        r = !1;
      }
    } catch (l) {
      f = { ok: !1, error: l instanceof Error ? l.message : String(l) };
    }
    await R("finish_app_command", { id: e, reply: f }).catch(() => console.warn("App command expired"));
  }, await R("connect_app_commands", { channel: i });
}
export {
  Te as appCommand,
  Re as connectAppCommands
};

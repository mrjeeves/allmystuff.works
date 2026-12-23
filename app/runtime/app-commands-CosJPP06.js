import { C as T, i as C } from "./core-BGGCaPHL.js";
import { a as u, p as R, b as _, m as j, o as B, s as J, c as L, d as z, r as F, e as U, l as G, f as N, g as H, h as K, i as Q, j as V, k as W, n as b, q as S, u as X, t as Y, v as Z, w as $, x as q, y as ee, z as te, A as ne, B as ie, C as se, D as ae, E as oe } from "./browser-app.svelte-DJX3L1dZ.js";
const y = () => ie([]), E = (e) => H(e, (t) => u.isMyDevice(t));
function D() {
  return { services: K(y()).flatMap((t) => {
    const i = Q(t);
    return i ? [{ key: i.host + ":" + i.site, label: t.title, detail: t.detail, ref: i }] : [];
  }), folders: V() };
}
function k() {
  return W().filter((e) => e.kind === "fleet" && e.key !== "own").map((e) => ({ key: e.key, label: e.title, verified: !!b(e), row: e }));
}
function g(e, t, i) {
  const n = e.find((c) => c.key === t);
  if (n) return n;
  const s = e.filter((c) => c.label.toLowerCase() === t.toLowerCase());
  if (s.length !== 1) throw Error((s.length ? "Ambiguous " : "Unknown ") + i + ". Use an exact key from apps " + (i === "fleet" ? "fleets" : "resources") + ".");
  return s[0];
}
function x(e, t) {
  const { service: i, folder: n, "extra-service": s, drive: c } = t;
  if (!i && !n && !s && !c) {
    if (t.op === "bind") throw Error("Specify a service, folder or setup slot.");
    return e;
  }
  if (e.source === "hosted" || e.source === "client")
    throw Error("This invitation keeps its original host and connections.");
  const d = D(), p = (o) => g(d.services, o, "service").ref, r = (o) => g(d.folders, o, "folder").ref, w = s || c ? {
    services: s?.map(p) ?? e.attachments?.services ?? [],
    drives: c?.map(r) ?? e.attachments?.drives ?? []
  } : e.attachments;
  return S({
    ...e,
    binding: i ? p(i) : e.binding,
    folder: n ? r(n) : e.folder,
    attachments: w
  });
}
function A(e, t) {
  if (JSON.parse(e)?.format !== "ams.app/v1") throw Error("Expected an original ams.app/v1 definition.");
  const { app: i, mode: n } = R(e);
  if (!t) return S({ app: i, mode: n, source: "own" });
  if (t.app.id !== i.id || t.source !== "own")
    throw Error("Update requires your own original with the same ID.");
  const s = (c) => JSON.stringify([c.setup?.services, c.setup?.drives]);
  return S({
    ...t,
    app: i,
    mode: i.network.supported.includes(t.mode) ? t.mode : n,
    binding: X(i) ? t.binding : void 0,
    folder: i.client ? t.folder : void 0,
    attachments: s(i) === s(t.app) ? t.attachments : void 0
  });
}
function v(e, t) {
  const i = J(e, u.localId, u.fleetNetworkId), n = (s) => se(ae.preferences, e, i, s);
  return {
    record: e,
    access: Z(e),
    delivery: E(e),
    permissions: Y(e, !!u.fleetNetworkId).map((s) => ({ permission: s, state: n(s) })),
    issues: U(e, y(), (s) => n(s) === "allow", !1, t.installed)
  };
}
async function re(e, t, i) {
  if (!t.fleet || !["use-mine", "run-their-own"].includes(t.mode ?? ""))
    throw Error("Choose a fleet and sharing mode.");
  const n = g(k(), t.fleet, "fleet"), s = E(e).find((a) => a === "copy" == (t.mode === "run-their-own"));
  if (!s) throw Error("Sharing mode unavailable. Check the app’s origin, visibility and connections.");
  if (t.grant && (s === "copy" || !t["dry-run"] && !t.yes))
    throw Error("Only a confirmed service invitation can grant access.");
  const c = $(e, s), d = e.app.visibility === "public" ? void 0 : b(n.row);
  if (e.app.visibility !== "public" && !d) throw Error("Private apps need a verified fleet chat.");
  const p = q(await ee(c, d), d), r = () => {
    if (!i() || !E(e).includes(s)) return !1;
    const a = g(k(), t.fleet, "fleet");
    return a.key === n.key && a.label === n.label && (!d || JSON.stringify(b(a.row)) === JSON.stringify(d));
  };
  if (!r()) throw Error("The invitation changed. Review again.");
  const w = () => oe(e, s, g(k(), n.key, "fleet").row), o = t.grant ? w() : void 0;
  if (!t["dry-run"])
    try {
      await te(n.row, p, r, o, w);
    } catch (a) {
      throw o ? Error("Send incomplete. Check Sharing before retrying. Access may have been saved. " + String(a)) : a;
    }
  return {
    id: e.app.id,
    fleet: n.key,
    recipient: n.label,
    delivery: s,
    resources: ne(c),
    grants: o?.scopes.filter((a) => !a.existing) ?? [],
    sent: !t["dry-run"]
  };
}
function O(e) {
  return e.ready && !e.error && !N.locked && e.policy === N.policy && e.securityScope === (u.fleetNetworkId ?? "");
}
async function ce(e, t) {
  if (!O(e)) throw Error("Unlock AMS and wait for the current fleet to finish loading.");
  const i = t["dry-run"] === !0, { op: n } = t, s = u.fleetNetworkId, c = u.localId, d = () => O(e) && s === u.fleetNetworkId && c === u.localId, p = (o) => e.installed.find((a) => a.app.id === o);
  if (n === "list") return e.installed.map((o) => {
    const { id: a, name: f, version: l, view: h, visibility: m } = o.app;
    return { id: a, name: f, version: l, view: h, visibility: m ?? "private", source: o.source, delivery: E(o) };
  });
  if (n === "resources") return D();
  if (n === "fleets") return k().map(({ key: o, label: a, verified: f }) => ({ key: o, label: a, verified: f }));
  if (n === "validate" || n === "install" || n === "create") {
    if (!t.package) throw Error("Missing package.");
    const { audience: o, link: a, ...f } = n === "create" ? { ...A(t.package), link: void 0, audience: void 0 } : R(t.package), l = x(f, t), h = l.app.id;
    if (n === "validate") return { ...v(l, e), link: a, installed: !!p(h) };
    if (new TextEncoder().encode(JSON.stringify(l)).length - _(l.app) > j)
      throw Error("This setup is too large. Include fewer companion apps.");
    const { changes: m } = e.planInstall(l);
    if (i) return { ...v(l, e), installing: m.map((P) => P.id) };
    const M = await e.install(l), I = p(h);
    if (!d() || !I || I.instance !== M)
      throw Error("Installation changed. Inspect the app before retrying.");
    return { ...v(I, e), installed: !0 };
  }
  const r = p(t.id);
  if (!r) throw Error("Unknown app ID. Run apps list.");
  const w = () => d() && p(t.id) === r;
  if (n === "inspect") return v(r, e);
  if (n === "program") {
    if (!B(r) || !r.instance) throw Error("This app has no installed desktop client.");
    if (!i && !t.yes) throw Error("Confirm the trusted program with --yes.");
    return { subject: J(r, u.localId, u.fleetNetworkId) };
  }
  if (n === "share") return re(r, t, w);
  if (n === "remove") {
    if (!i) {
      if (!t.yes) throw Error("Confirm fleet removal with --yes.");
      if (await e.remove(r.app.id), !d() || p(t.id)) throw Error("Removal could not be verified. Inspect the fleet.");
    }
    return { id: r.app.id, name: r.app.name, removed: !i, retained: ["data", "grants"] };
  }
  if (n === "bind" || n === "update") {
    const o = n === "bind" ? x(r, t) : A(t.package ?? "", r);
    if (n === "update")
      for (const { app: a } of o.app.setup?.apps ?? []) {
        const f = p(a.id);
        if (!f || !L(f, o.app.visibility ?? "private") || z([f], a) !== "installed")
          throw Error("Install and verify the companion first: " + a.name);
      }
    if (!i && (await e.save(o), !d() || JSON.stringify(p(t.id)) !== JSON.stringify(o)))
      throw Error("App changed. Inspect it before retrying.");
    return { ...v(o, e), previous: r, saved: !i };
  }
  if (n === "launch") {
    if (t.link && !F(t.link, r.app)) throw Error("Invalid app link.");
    const o = v(r, e), a = {};
    for (const l of t.allow ?? []) {
      const h = o.permissions.find((m) => m.permission === l);
      if (!h || h.state === "deny") throw Error("Permission blocked or not requested: " + l);
      h.state === "ask" && (a[l] = !0);
    }
    if (i) {
      const l = (h) => !!a[h] || o.permissions.some((m) => m.permission === h && m.state === "allow");
      return {
        ...o,
        once: a,
        connect: !!t.connect,
        issues: U(r, y(), l, !!t.connect, e.installed)
      };
    }
    const f = await G(
      e,
      r,
      y,
      t.link,
      Object.keys(a).length ? a : void 0,
      { current: w, connect: !!t.connect }
    );
    if (!f) throw Error("Check the app’s device requirements.");
    return { id: r.app.id, launched: f };
  }
  throw Error("Unknown app command.");
}
async function le(e) {
  const t = new T();
  let i = !1;
  t.onmessage = async ({ id: n, expires: s, request: c }) => {
    let d;
    try {
      if (i || Date.now() > s || !u.backendConnected) throw Error("Desktop busy or offline. Retry shortly.");
      i = !0;
      try {
        const p = await ce(e, c);
        d = { ok: !0, command: c.op, dryRun: c["dry-run"] === !0, result: p };
      } finally {
        i = !1;
      }
    } catch (p) {
      d = { ok: !1, error: p instanceof Error ? p.message : String(p) };
    }
    await C("finish_app_command", { id: n, reply: d }).catch(() => console.warn("App command expired"));
  }, await C("connect_app_commands", { channel: t });
}
export {
  ce as appCommand,
  le as connectAppCommands
};

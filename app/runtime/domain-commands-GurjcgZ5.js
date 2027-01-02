import { s as A, p as f, a as W, t as B, b as H, r as R, i as J, v as Q, e as V, f as X, c as Y, l as Z, d as _, g as K, h as $, j as ee } from "./browser-app.svelte-D00U020F.js";
const k = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), P = () => Date.now() + 6e5;
async function re(t, c, I) {
  const S = t.securityScope, y = () => {
    if (!I() || S !== t.securityScope) throw Error("Unlock the same fleet and review again.");
  };
  for (const e of [k, u]) for (const [r, o] of e) (o.expires < Date.now() || S !== o.scope) && e.delete(r);
  const U = !!c["dry-run"], w = c.review ? u.get(c.review) : void 0;
  if (c.review && (!w || w.args.action !== c.action)) throw Error("Review expired. Repeat --dry-run.");
  const i = w?.args ?? c, n = i.action ?? "browse";
  function b(e) {
    if (y(), U) {
      u.size >= 128 && u.delete(u.keys().next().value);
      const r = crypto.randomUUID();
      return u.set(r, { scope: S, expires: P(), plan: JSON.stringify(e), args: i }), { ...e, review: r };
    }
    if (!c.yes || !w || w.plan !== JSON.stringify(e)) throw Error("Review the current source and version with --dry-run, then use --review TOKEN --yes.");
    u.delete(c.review);
  }
  const N = t.domains.sites;
  if (n === "domains") return {
    sites: N.map((e) => ({ ...e, library: f(e.url) })),
    copies: t.installed.flatMap((e) => {
      const r = A(t, e);
      return r ? [{ id: e.app.id, ...r, library: f(r.pin.url) }] : [];
    })
  };
  if (n === "updates") {
    const { offers: e, failures: r } = await W(t);
    return y(), { failures: r, offers: e.filter((o) => !i.library || f(o.page.pin.url) === i.library).map(({ item: o, page: s }) => ({ item: o, path: s.path, library: f(s.pin.url), url: s.pin.url })) };
  }
  if (n === "install") {
    const e = i.request ?? "", r = k.get(e);
    if (!r || !e.startsWith("domain-")) throw Error("Choose a current domain download.");
    const { offer: o, entry: s, prior: v } = r;
    B(t, o.page.pin);
    const j = v ? H(v, s) : s;
    t.planInstall(j, [], v);
    const F = {
      id: s.app.id,
      version: s.app.version,
      source: R(o),
      previous: v?.app.version,
      replacesEdits: !!v?.customizedFrom,
      app: s.app
    };
    if (U) return F;
    if (!c.yes || Date.parse(o.page.body.expires) <= Date.now()) throw Error("Review a current release before installing with --yes.");
    const G = await t.install(j, [], v, R(o));
    return k.delete(e), { ...F, instance: G, installed: !0 };
  }
  const a = t.installed.find((e) => e.app.id === (i.id ?? (i.url ? J(i.url).id : void 0))), h = a && A(t, a);
  if (n === "follow" || n === "unfollow") {
    if (!a || !h) throw Error("Choose a website installation.");
    const e = { ...h, follow: n === "follow" }, r = b({ id: a.app.id, source: e });
    return r || (await t.followSite(a, e), { source: e });
  }
  const m = N.find((e) => f(e.url) === i.library);
  if (n === "remove-library") {
    if (!m) throw Error("Choose a saved library.");
    const e = !!i["stop-checks"], r = t.installed.filter((s) => A(t, s)?.pin.url === m.url).map((s) => s.app.id), o = b({ site: m, keepInstalled: !0, keepUpdateChecks: !e, affected: r });
    return o || (await t.rememberSite(m, !0, e), { removed: m.url });
  }
  const C = i.file ? await Q(V.encode(i.file)) : void 0, D = C?.pin ?? m ?? (h && f(h.pin.url) === i.library ? h.pin : void 0);
  if (!i.url && !D) throw Error("Choose --url, --file or --library.");
  const d = J(i.url ?? D.url), l = await X(t, d.url, D);
  if (y(), l.cachedAt && n !== "browse") throw Error("Reconnect and refresh the library.");
  if (C && Y(C.pin, l.pin), n === "add") {
    if (U || w) {
      const e = b({ pin: l.pin });
      if (e) return e;
    }
    return await t.rememberSite(l.pin), { library: f(l.pin.url), pin: l.pin };
  }
  const T = i.path?.split("/") ?? (d.id || d.path.length ? d.path : h?.path ?? []), p = (await Z(l, T, d.id, I)).at(-1);
  y();
  const O = p.path, q = p.body.apps?.filter((e) => !d.id || e.id === d.id);
  if (d.id && !q?.length) throw Error("This app is no longer listed.");
  if (n === "browse") return {
    pin: p.pin,
    icon: l.body.icon,
    path: O,
    cachedAt: p.cachedAt,
    collections: p.body.categories,
    apps: q?.map((e) => ({ ...e, action: K(t, { item: e, page: p }), ..._(p.pin.url, O, e.id) }))
  };
  const g = q?.find((e) => e.id === (i.id ?? d.id));
  if (!g || !["get", "link"].includes(n)) throw Error("Choose a listed app and category.");
  if (p.cachedAt) throw Error("Reconnect and refresh the library.");
  const E = { item: g, page: p }, x = K(t, E);
  if (n === "link" ? x !== "Link" : x !== "Get" && x !== "Update") throw Error("No matching install or update from this source.");
  const z = b({ state: x, release: R(E), id: g.id, instance: a?.instance });
  if (z) return z;
  const L = await $(E);
  if (y(), n === "link" && a)
    return ee(a, L), await t.followSite(a, R(E)), { linked: g.id };
  if (k.size >= 16) throw Error("Finish a pending download or wait for it to expire.");
  const M = "domain-" + crypto.randomUUID();
  return k.set(M, { entry: L, prior: a, offer: E, scope: S, expires: P() }), { request: M, state: "Ready", item: g };
}
export {
  re as domainCommand
};

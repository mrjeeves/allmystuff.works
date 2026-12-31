import { at as A, au as l, av as B, aw as H, t as P, ax as C, ay as M, az as T, aA as W, aB as Q, aC as V, aD as X, aE as Y, aF as G, aG as Z, aH as _ } from "./browser-app.svelte-CcJ99CyT.js";
const E = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), J = () => Date.now() + 6e5;
async function ee(t, c, K) {
  const k = t.securityScope, m = () => {
    if (!K() || k !== t.securityScope) throw Error("Unlock the same fleet and review again.");
  };
  for (const e of [E, f]) for (const [r, i] of e) (i.expires < Date.now() || k !== i.scope) && e.delete(r);
  const z = !!c["dry-run"], v = c.review ? f.get(c.review) : void 0;
  if (c.review && (!v || v.args.action !== c.action)) throw Error("Review expired. Repeat --dry-run.");
  const o = v?.args ?? c, n = o.action ?? "browse";
  function x(e) {
    if (m(), z) {
      f.size >= 128 && f.delete(f.keys().next().value);
      const r = crypto.randomUUID();
      return f.set(r, { scope: k, expires: J(), plan: JSON.stringify(e), args: o }), { ...e, review: r };
    }
    if (!c.yes || !v || v.plan !== JSON.stringify(e)) throw Error("Review the current source and version with --dry-run, then use --review TOKEN --yes.");
    f.delete(c.review);
  }
  const I = t.domains.sites;
  if (n === "domains") return {
    sites: I.map((e) => ({ ...e, library: l(e.url) })),
    copies: t.installed.flatMap((e) => {
      const r = A(t, e);
      return r ? [{ id: e.app.id, ...r, library: l(r.pin.url) }] : [];
    })
  };
  if (n === "updates") {
    const { offers: e, failures: r } = await B(t);
    return m(), { failures: r, offers: e.filter((i) => !o.library || l(i.page.pin.url) === o.library).map(({ item: i, page: a }) => ({ item: i, path: a.path, library: l(a.pin.url), url: a.pin.url })) };
  }
  if (n === "install") {
    const e = o.request ?? "", r = E.get(e);
    if (!r || !e.startsWith("domain-")) throw Error("Choose a current domain download.");
    const { offer: i, entry: a, prior: h } = r;
    H(t, i.page.pin);
    const F = h ? P(h, a) : a;
    t.planInstall(F, [], h);
    const L = {
      id: a.app.id,
      version: a.app.version,
      source: C(i),
      previous: h?.app.version,
      replacesEdits: !!h?.customizedFrom,
      app: a.app
    };
    if (z) return L;
    if (!c.yes || Date.parse(i.page.body.expires) <= Date.now()) throw Error("Review a current release before installing with --yes.");
    const j = await t.install(F, [], h, C(i));
    return E.delete(e), { ...L, instance: j, installed: !0 };
  }
  const s = t.installed.find((e) => e.app.id === (o.id ?? (o.url ? M(o.url).id : void 0))), u = s && A(t, s);
  if (n === "follow" || n === "unfollow") {
    if (!s || !u) throw Error("Choose a website installation.");
    const e = { ...u, follow: n === "follow" }, r = x({ id: s.app.id, source: e });
    return r || (await t.followSite(s, e), { source: e });
  }
  const w = I.find((e) => l(e.url) === o.library);
  if (n === "remove-library") {
    if (!w) throw Error("Choose a saved library.");
    const e = !!o["stop-checks"], r = t.installed.filter((a) => A(t, a)?.pin.url === w.url).map((a) => a.app.id), i = x({ site: w, keepInstalled: !0, keepUpdateChecks: !e, affected: r });
    return i || (await t.rememberSite(w, !0, e), { removed: w.url });
  }
  const R = o.file ? await T(W.encode(o.file)) : void 0, U = R?.pin ?? w ?? (u && l(u.pin.url) === o.library ? u.pin : void 0);
  if (!o.url && !U) throw Error("Choose --url, --file or --library.");
  const S = M(o.url ?? U.url), d = await Q(t, S.url, U);
  if (m(), d.cachedAt && n !== "browse") throw Error("Reconnect and refresh the library.");
  if (R && V(R.pin, d.pin), n === "add") {
    const e = x({ pin: d.pin });
    return e || (await t.rememberSite(d.pin), { library: l(d.pin.url), pin: d.pin });
  }
  const D = o.path?.split("/") ?? (S.path.length ? S.path : u?.path ?? []), p = (await X(d, D)).at(-1);
  if (m(), n === "browse") return {
    pin: p.pin,
    icon: d.body.icon,
    path: D,
    cachedAt: p.cachedAt,
    collections: p.body.categories,
    apps: p.body.apps?.map((e) => ({ ...e, action: G(t, { item: e, page: p }), ...Y(p.pin.url, D, e.id) }))
  };
  const y = p.body.apps?.find((e) => e.id === (o.id ?? S.id));
  if (!y || !["get", "link"].includes(n)) throw Error("Choose a listed app and category.");
  if (p.cachedAt) throw Error("Reconnect and refresh the library.");
  const g = { item: y, page: p }, b = G(t, g);
  if (n === "link" ? b !== "Link" : b !== "Get" && b !== "Update") throw Error("No matching install or update from this source.");
  const N = x({ state: b, release: C(g), id: y.id, instance: s?.instance });
  if (N) return N;
  const O = await Z(g);
  if (m(), n === "link" && s)
    return _(s, O), await t.followSite(s, C(g)), { linked: y.id };
  if (E.size >= 16) throw Error("Finish a pending download or wait for it to expire.");
  const q = "domain-" + crypto.randomUUID();
  return E.set(q, { entry: O, prior: s, offer: g, scope: k, expires: J() }), { request: q, state: "Ready", item: y };
}
export {
  ee as domainCommand
};

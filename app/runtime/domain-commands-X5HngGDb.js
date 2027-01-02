import { av as A, aw as l, ax as B, ay as H, t as P, az as C, aA as L, aB as T, aC as W, aD as Q, aE as V, aF as X, aG as Y, aH as M, aI as Z, aJ as _ } from "./browser-app.svelte-1QY2wIvb.js";
const E = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), G = () => Date.now() + 6e5;
async function ee(r, c, K) {
  const k = r.securityScope, m = () => {
    if (!K() || k !== r.securityScope) throw Error("Unlock the same fleet and review again.");
  };
  for (const e of [E, f]) for (const [t, i] of e) (i.expires < Date.now() || k !== i.scope) && e.delete(t);
  const I = !!c["dry-run"], v = c.review ? f.get(c.review) : void 0;
  if (c.review && (!v || v.args.action !== c.action)) throw Error("Review expired. Repeat --dry-run.");
  const o = v?.args ?? c, n = o.action ?? "browse";
  function x(e) {
    if (m(), I) {
      f.size >= 128 && f.delete(f.keys().next().value);
      const t = crypto.randomUUID();
      return f.set(t, { scope: k, expires: G(), plan: JSON.stringify(e), args: o }), { ...e, review: t };
    }
    if (!c.yes || !v || v.plan !== JSON.stringify(e)) throw Error("Review the current source and version with --dry-run, then use --review TOKEN --yes.");
    f.delete(c.review);
  }
  const z = r.domains.sites;
  if (n === "domains") return {
    sites: z.map((e) => ({ ...e, library: l(e.url) })),
    copies: r.installed.flatMap((e) => {
      const t = A(r, e);
      return t ? [{ id: e.app.id, ...t, library: l(t.pin.url) }] : [];
    })
  };
  if (n === "updates") {
    const { offers: e, failures: t } = await B(r);
    return m(), { failures: t, offers: e.filter((i) => !o.library || l(i.page.pin.url) === o.library).map(({ item: i, page: a }) => ({ item: i, path: a.path, library: l(a.pin.url), url: a.pin.url })) };
  }
  if (n === "install") {
    const e = o.request ?? "", t = E.get(e);
    if (!t || !e.startsWith("domain-")) throw Error("Choose a current domain download.");
    const { offer: i, entry: a, prior: h } = t;
    H(r, i.page.pin);
    const F = h ? P(h, a) : a;
    r.planInstall(F, [], h);
    const J = {
      id: a.app.id,
      version: a.app.version,
      source: C(i),
      previous: h?.app.version,
      replacesEdits: !!h?.customizedFrom,
      app: a.app
    };
    if (I) return J;
    if (!c.yes || Date.parse(i.page.body.expires) <= Date.now()) throw Error("Review a current release before installing with --yes.");
    const j = await r.install(F, [], h, C(i));
    return E.delete(e), { ...J, instance: j, installed: !0 };
  }
  const s = r.installed.find((e) => e.app.id === (o.id ?? (o.url ? L(o.url).id : void 0))), u = s && A(r, s);
  if (n === "follow" || n === "unfollow") {
    if (!s || !u) throw Error("Choose a website installation.");
    const e = { ...u, follow: n === "follow" }, t = x({ id: s.app.id, source: e });
    return t || (await r.followSite(s, e), { source: e });
  }
  const w = z.find((e) => l(e.url) === o.library);
  if (n === "remove-library") {
    if (!w) throw Error("Choose a saved library.");
    const e = !!o["stop-checks"], t = r.installed.filter((a) => A(r, a)?.pin.url === w.url).map((a) => a.app.id), i = x({ site: w, keepInstalled: !0, keepUpdateChecks: !e, affected: t });
    return i || (await r.rememberSite(w, !0, e), { removed: w.url });
  }
  const R = o.file ? await T(W.encode(o.file)) : void 0, U = R?.pin ?? w ?? (u && l(u.pin.url) === o.library ? u.pin : void 0);
  if (!o.url && !U) throw Error("Choose --url, --file or --library.");
  const S = L(o.url ?? U.url), d = await Q(r, S.url, U);
  if (m(), d.cachedAt && n !== "browse") throw Error("Reconnect and refresh the library.");
  if (R && V(R.pin, d.pin), n === "add") {
    const e = x({ pin: d.pin });
    return e || (await r.rememberSite(d.pin), { library: l(d.pin.url), pin: d.pin });
  }
  const D = o.path?.split("/") ?? (S.path.length ? S.path : u?.path ?? []), p = (await X(d, D)).at(-1);
  if (m(), n === "browse") return {
    pin: p.pin,
    icon: d.body.icon,
    path: D,
    cachedAt: p.cachedAt,
    collections: p.body.categories,
    apps: p.body.apps?.map((e) => ({ ...e, action: M(r, { item: e, page: p }), ...Y(p.pin.url, D, e.id) }))
  };
  const y = p.body.apps?.find((e) => e.id === (o.id ?? S.id));
  if (!y || !["get", "link"].includes(n)) throw Error("Choose a listed app and category.");
  if (p.cachedAt) throw Error("Reconnect and refresh the library.");
  const g = { item: y, page: p }, b = M(r, g);
  if (n === "link" ? b !== "Link" : b !== "Get" && b !== "Update") throw Error("No matching install or update from this source.");
  const N = x({ state: b, release: C(g), id: y.id, instance: s?.instance });
  if (N) return N;
  const O = await Z(g);
  if (m(), n === "link" && s)
    return _(s, O), await r.followSite(s, C(g)), { linked: y.id };
  if (E.size >= 16) throw Error("Finish a pending download or wait for it to expire.");
  const q = "domain-" + crypto.randomUUID();
  return E.set(q, { entry: O, prior: s, offer: g, scope: k, expires: G() }), { request: q, state: "Ready", item: y };
}
export {
  ee as domainCommand
};

import { ah as u, ai as p, aj as h } from "./browser-app.svelte-ctTcnr7w.js";
async function f(a) {
  const t = document.createElement("div"), i = u(p, { target: t, props: { id: a, size: 64 } });
  try {
    const n = document.createElement("canvas");
    n.width = n.height = 64;
    const e = n.getContext("2d");
    if (!e) throw Error("No icon canvas.");
    e.beginPath(), e.roundRect(0, 0, 64, 64, 64 * 0.24), e.clip();
    const c = t.querySelector("img");
    if (c)
      await c.decode(), e.drawImage(c, 0, 0, 64, 64);
    else {
      const l = t.querySelector("span"), o = l.querySelector("svg"), m = l.style.backgroundImage.match(/rgb\([^)]+\)|#[a-f0-9]{6}/gi), r = e.createLinearGradient(10, 0, 54, 64);
      r.addColorStop(0, m?.[0] ?? "#6371ee"), r.addColorStop(1, m?.[1] ?? "#4736ac"), e.fillStyle = r, e.fillRect(0, 0, 64, 64);
      const d = Number(o.getAttribute("width")) || 64 * 0.74;
      o.style.color = "white", o.setAttribute("width", String(128)), o.setAttribute("height", String(128));
      const s = new Image();
      s.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(o)), await s.decode();
      const w = (64 - d) / 2;
      e.drawImage(s, w, w, d, d);
    }
    return new Uint8Array(e.getImageData(0, 0, 64, 64).data.buffer);
  } finally {
    await h(i);
  }
}
async function S(a, g) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c), i = await f(a);
  g() && await t("set_app_window_icon", i);
}
export {
  S as applyWindowIcon,
  f as windowIcon
};

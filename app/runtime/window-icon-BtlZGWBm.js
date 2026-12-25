import { aa as u, ab as p, ac as f } from "./browser-app.svelte-B3jBJZb6.js";
async function h(o) {
  const t = document.createElement("div"), i = u(p, { target: t, props: { id: o, size: 64 } });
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
      const l = t.querySelector("span"), a = l.querySelector("svg"), m = l.style.backgroundImage.match(/rgb\([^)]+\)|#[a-f0-9]{6}/gi), r = e.createLinearGradient(10, 0, 54, 64);
      r.addColorStop(0, m?.[0] ?? "#6371ee"), r.addColorStop(1, m?.[1] ?? "#4736ac"), e.fillStyle = r, e.fillRect(0, 0, 64, 64);
      const d = Number(a.getAttribute("width")) || 64 * 0.74;
      a.style.color = "white", a.setAttribute("width", String(128)), a.setAttribute("height", String(128));
      const s = new Image();
      s.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(a)), await s.decode();
      const w = (64 - d) / 2;
      e.drawImage(s, w, w, d, d);
    }
    return new Uint8Array(e.getImageData(0, 0, 64, 64).data.buffer);
  } finally {
    await f(i);
  }
}
async function S(o, g) {
  const { invoke: t } = await import("./core-BGGCaPHL.js").then((n) => n.c), i = await h(o);
  g() && await t("set_app_window_icon", i);
}
export {
  S as applyWindowIcon,
  h as windowIcon
};

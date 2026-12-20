/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
function y(r) {
  if (!r)
    throw new Error("Assertion failed.");
}
const Ja = Math.PI / 180, In = 180 / Math.PI, ur = (r) => {
  const e = (r % 360 + 360) % 360;
  if (e === 0 || e === 90 || e === 180 || e === 270)
    return e;
  throw new Error(`Invalid rotation ${r}.`);
}, Dr = [1, 0, 0, 0, 1, 0, 0, 0, 1], eo = (r, e, t) => {
  const [i, n, , a, s] = r, o = Math.abs(i) * e + Math.abs(a) * t, c = Math.abs(n) * e + Math.abs(s) * t;
  return dr(dr(Hs(-e / 2, -t / 2), r), Hs(o / 2, c / 2));
}, _r = (r) => {
  const [e, t] = r, i = Math.atan2(t, to(r) ? -e : e);
  return ur(Bn(i * In, 90));
}, to = (r) => {
  const [e, t, , i, n] = r;
  return e * n - t * i < 0;
}, ts = (r) => {
  const e = r * Ja, t = Math.round(Math.cos(e)), i = Math.round(Math.sin(e));
  return [
    t,
    i,
    0,
    -i,
    t,
    0,
    0,
    0,
    1
  ];
}, Hs = (r, e) => [
  1,
  0,
  0,
  0,
  1,
  0,
  r,
  e,
  1
], ro = (r, e) => [
  r,
  0,
  0,
  0,
  e,
  0,
  0,
  0,
  1
], dr = (r, e) => {
  const t = new Array(9);
  for (let i = 0; i < 3; i++)
    for (let n = 0; n < 3; n++)
      t[3 * i + n] = r[3 * i] * e[n] + r[3 * i + 1] * e[3 + n] + r[3 * i + 2] * e[6 + n];
  return t;
}, io = (r, e, t, i) => ({
  rotation: ur(r + (e ? -t : t)),
  flip: e !== i
}), se = (r) => r && r[r.length - 1], gt = (r) => r >= 0 && r < 2 ** 32, no = (r) => r >= -2147483648 && r < 2 ** 31, R = (r) => {
  let e = 0;
  for (; r.readBits(1) === 0 && e < 32; )
    e++;
  if (e >= 32)
    throw new Error("Invalid exponential-Golomb code.");
  return 2 ** e - 1 + r.readBits(e);
}, Yt = (r, e) => {
  const t = e + 1, i = Math.floor(Math.log2(t));
  r.writeBits(i, 0), r.writeBits(1, 1), r.writeBits(i, t - 2 ** i);
}, pt = (r) => {
  const e = R(r);
  return e % 2 === 0 ? -(e / 2) : (e + 1) / 2;
}, te = (r) => r.constructor === Uint8Array ? r : ArrayBuffer.isView(r) ? new Uint8Array(r.buffer, r.byteOffset, r.byteLength) : new Uint8Array(r), Y = (r) => r.constructor === DataView ? r : ArrayBuffer.isView(r) ? new DataView(r.buffer, r.byteOffset, r.byteLength) : new DataView(r), Jc = typeof globalThis.TextEncoder < "u" ? globalThis.TextEncoder : class {
  constructor() {
    this.encoding = "utf-8";
  }
  encode(e = "") {
    const t = new Uint8Array(3 * e.length);
    let i = 0;
    for (let n = 0; n < e.length; n++) {
      let a = e.charCodeAt(n);
      if (a < 128)
        t[i++] = a;
      else if (a < 2048)
        t[i++] = 192 | a >> 6, t[i++] = 128 | a & 63;
      else if (a < 55296 || a > 57343)
        t[i++] = 224 | a >> 12, t[i++] = 128 | a >> 6 & 63, t[i++] = 128 | a & 63;
      else {
        const s = n + 1 < e.length ? e.charCodeAt(n + 1) : 0;
        a < 56320 && s >= 56320 && s <= 57343 ? (a = 65536 + (a - 55296 << 10) + (s - 56320), n++, t[i++] = 240 | a >> 18, t[i++] = 128 | a >> 12 & 63, t[i++] = 128 | a >> 6 & 63, t[i++] = 128 | a & 63) : (t[i++] = 239, t[i++] = 191, t[i++] = 189);
      }
    }
    return t.slice(0, i);
  }
}, so = typeof globalThis.TextDecoder < "u" ? globalThis.TextDecoder : class {
  constructor(e = "utf-8") {
    const t = e.trim().toLowerCase();
    if (t === "utf-8" || t === "utf8" || t === "unicode-1-1-utf-8")
      this.encoding = "utf-8";
    else if (t === "utf-16le" || t === "utf-16")
      this.encoding = "utf-16le";
    else if (t === "utf-16be")
      this.encoding = "utf-16be";
    else
      throw new RangeError(`The encoding label provided ('${e}') is invalid.`);
  }
  decode(e) {
    const t = e ? te(e) : new Uint8Array(0), i = [];
    if (this.encoding === "utf-8") {
      let a = t.length >= 3 && t[0] === 239 && t[1] === 187 && t[2] === 191 ? 3 : 0;
      for (; a < t.length; ) {
        const s = t[a];
        if (s < 128) {
          i.push(s), a++;
          continue;
        }
        let o, c;
        if (s >= 194 && s < 224)
          o = 1, c = s & 31;
        else if (s >= 224 && s < 240)
          o = 2, c = s & 15;
        else if (s >= 240 && s < 245)
          o = 3, c = s & 7;
        else {
          i.push(65533), a++;
          continue;
        }
        let l = s === 224 ? 160 : s === 240 ? 144 : 128, u = s === 237 ? 159 : s === 244 ? 143 : 191, d = 1;
        for (; d <= o; d++) {
          const f = a + d < t.length ? t[a + d] : 0;
          if (f < l || f > u)
            break;
          c = c << 6 | f & 63, l = 128, u = 191;
        }
        a += d, d <= o ? i.push(65533) : c >= 65536 ? (c -= 65536, i.push(55296 | c >> 10, 56320 | c & 1023)) : i.push(c);
      }
    } else {
      const a = this.encoding === "utf-16le", s = a ? 255 : 254, o = a ? 254 : 255;
      let c = t.length >= 2 && t[0] === s && t[1] === o ? 2 : 0;
      for (; c + 1 < t.length; ) {
        const l = a ? t[c] | t[c + 1] << 8 : t[c] << 8 | t[c + 1];
        if (c += 2, l >= 55296 && l <= 56319) {
          const u = c + 1 < t.length ? a ? t[c] | t[c + 1] << 8 : t[c] << 8 | t[c + 1] : -1;
          u >= 56320 && u <= 57343 ? (i.push(l, u), c += 2) : (i.push(65533), c + 1 === t.length && c++);
        } else l >= 56320 && l <= 57343 ? i.push(65533) : i.push(l);
      }
      c < t.length && i.push(65533);
    }
    let n = "";
    for (let a = 0; a < i.length; a += 8192)
      n += String.fromCharCode(...i.slice(a, a + 8192));
    return n;
  }
}, Ye = /* @__PURE__ */ new so(), Pe = /* @__PURE__ */ new Jc(), rs = (r) => Object.fromEntries(Object.entries(r).map(([e, t]) => [t, e])), Ft = {
  bt709: 1,
  // ITU-R BT.709
  bt470bg: 5,
  // ITU-R BT.470BG
  smpte170m: 6,
  // ITU-R BT.601 525 - SMPTE 170M
  bt2020: 9,
  // ITU-R BT.202
  smpte432: 12
  // SMPTE EG 432-1
}, ft = /* @__PURE__ */ rs(Ft), Rt = {
  bt709: 1,
  // ITU-R BT.709
  smpte170m: 6,
  // SMPTE 170M
  linear: 8,
  // Linear transfer characteristics
  "iec61966-2-1": 13,
  // IEC 61966-2-1
  pq: 16,
  // Rec. ITU-R BT.2100-2 perceptual quantization (PQ) system
  hlg: 18
  // Rec. ITU-R BT.2100-2 hybrid loggamma (HLG) system
}, ht = /* @__PURE__ */ rs(Rt), Mt = {
  rgb: 0,
  // Identity
  bt709: 1,
  // ITU-R BT.709
  bt470bg: 5,
  // ITU-R BT.470BG
  smpte170m: 6,
  // SMPTE 170M
  "bt2020-ncl": 9
  // ITU-R BT.2020-2 (non-constant luminance)
}, mt = /* @__PURE__ */ rs(Mt), is = (r) => !!r && !!r.primaries && !!r.transfer && !!r.matrix && r.fullRange != null, ao = (r) => !r || r.primaries == null && r.transfer == null && r.matrix == null && r.fullRange == null, oo = {
  primaries: void 0,
  transfer: void 0,
  matrix: void 0,
  fullRange: void 0
}, Ai = (r) => r instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && r instanceof SharedArrayBuffer || ArrayBuffer.isView(r);
class Gr {
  constructor() {
    this.currentPromise = Promise.resolve(), this.pending = 0;
  }
  async acquire() {
    let e;
    const t = new Promise((n) => {
      let a = !1;
      e = () => {
        a || (n(), this.pending--, a = !0);
      };
    }), i = this.currentPromise;
    return this.currentPromise = t, this.pending++, await i, e;
  }
}
const el = /^[0-9a-fA-F]+$/, Or = (r) => [...r].map((e) => e.toString(16).padStart(2, "0")).join(""), tl = (r) => {
  y(r.length % 2 === 0);
  const e = new Uint8Array(r.length / 2);
  for (let t = 0; t < r.length; t += 2)
    e[t / 2] = parseInt(r.slice(t, t + 2), 16);
  return e;
}, Ls = (r) => (r = r >> 1 & 1431655765 | (r & 1431655765) << 1, r = r >> 2 & 858993459 | (r & 858993459) << 2, r = r >> 4 & 252645135 | (r & 252645135) << 4, r = r >> 8 & 16711935 | (r & 16711935) << 8, r = r >> 16 & 65535 | (r & 65535) << 16, r >>> 0), ns = (r, e, t) => {
  let i = 0, n = r.length - 1, a = -1;
  for (; i <= n; ) {
    const s = i + n >> 1, o = t(r[s]);
    o === e ? (a = s, n = s - 1) : o < e ? i = s + 1 : n = s - 1;
  }
  return a;
}, ee = (r, e, t) => {
  let i = 0, n = r.length - 1, a = -1;
  for (; i <= n; ) {
    const s = i + (n - i + 1) / 2 | 0;
    t(r[s]) <= e ? (a = s, i = s + 1) : n = s - 1;
  }
  return a;
}, qs = (r, e, t) => {
  const i = ee(r, t(e), t);
  r.splice(i + 1, 0, e);
}, ae = () => {
  let r, e;
  return { promise: new Promise((i, n) => {
    r = i, e = n;
  }), resolve: r, reject: e };
}, An = (r, e) => {
  const t = r.indexOf(e);
  t !== -1 && r.splice(t, 1);
}, co = (r, e) => {
  for (let t = r.length - 1; t >= 0; t--)
    if (e(r[t]))
      return r[t];
}, Nr = (r, e) => {
  for (let t = r.length - 1; t >= 0; t--)
    if (e(r[t]))
      return t;
  return -1;
}, rl = async function* (r) {
  Symbol.iterator in r ? yield* r[Symbol.iterator]() : yield* r[Symbol.asyncIterator]();
}, il = (r) => {
  if (!(Symbol.iterator in r) && !(Symbol.asyncIterator in r))
    throw new TypeError("Argument must be an iterable or async iterable.");
}, ye = (r) => {
  throw new Error(`Unexpected value: ${r}`);
}, Bi = (r, e, t) => {
  const i = r.getUint8(e), n = r.getUint8(e + 1), a = r.getUint8(e + 2);
  return t ? i | n << 8 | a << 16 : i << 16 | n << 8 | a;
}, nl = (r, e, t) => Bi(r, e, t) << 8 >> 8, ss = (r, e, t, i) => {
  t = t >>> 0, t = t & 16777215, i ? (r.setUint8(e, t & 255), r.setUint8(e + 1, t >>> 8 & 255), r.setUint8(e + 2, t >>> 16 & 255)) : (r.setUint8(e, t >>> 16 & 255), r.setUint8(e + 1, t >>> 8 & 255), r.setUint8(e + 2, t & 255));
}, sl = (r, e, t, i) => {
  t = me(t, -8388608, 8388607), t < 0 && (t = t + 16777216 & 16777215), ss(r, e, t, i);
}, me = (r, e, t) => Math.max(e, Math.min(t, r)), al = (r, e, t) => r + (e - r) * t, ol = (r, e) => r - Math.floor(r / e) * e, It = "und", Ur = (r) => {
  const e = Math.round(r);
  return Math.abs(r / e - 1) < 10 * Number.EPSILON ? e : r;
}, Bn = (r, e) => Math.round(r / e) * e, fr = (r, e) => Math.round(r * e) / e, Xi = (r, e) => Math.floor(r / e) * e, js = (r, e) => Math.floor(r * e) / e, cl = (r) => {
  let e = 0;
  for (; r; )
    e++, r >>= 1;
  return e;
}, Fn = (r) => {
  let e = 0;
  for (; r !== 0; )
    r &= r - 1, e++;
  return e;
}, ll = /^[a-z]{3}$/, Wr = (r) => ll.test(r), Pt = 1e6 * (1 + Number.EPSILON), ul = (r, e) => {
  const t = r < 0 ? -1 : 1;
  r = Math.abs(r);
  let i = 0, n = 1, a = 1, s = 0, o = r;
  for (; ; ) {
    const c = Math.floor(o), l = c * a + i, u = c * s + n;
    if (u > e)
      return {
        num: t * a,
        den: s
      };
    if (i = a, n = s, a = l, s = u, o = 1 / (o - c), !isFinite(o))
      break;
  }
  return {
    num: t * a,
    den: s
  };
};
class Fi {
  constructor() {
    this.currentPromise = Promise.resolve();
  }
  call(e) {
    const t = this.currentPromise.then(e);
    return this.currentPromise = t.catch(() => {
    }), t;
  }
}
let Yi = null;
const yt = () => Yi !== null ? Yi : Yi = !!(typeof navigator < "u" && // eslint-disable-next-line @typescript-eslint/no-deprecated
(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
let Zi = null;
const Vr = () => Zi !== null ? Zi : Zi = typeof navigator < "u" && navigator.userAgent?.includes("Firefox");
let Ji = null;
const Er = () => Ji !== null ? Ji : Ji = !!(typeof navigator < "u" && (navigator.vendor?.includes("Google Inc") || /Chrome/.test(navigator.userAgent)));
let en = null;
const dl = () => {
  if (en !== null)
    return en;
  if (typeof navigator > "u")
    return null;
  const r = /\bChrome\/(\d+)/.exec(navigator.userAgent);
  return r ? en = Number(r[1]) : null;
};
let tn = null;
const fl = () => tn !== null ? tn : tn = typeof navigator < "u" && /Android/.test(navigator.userAgent), Xr = (r) => typeof globalThis.isSecureContext < "u" && !globalThis.isSecureContext ? `${r} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.` : `${r} is not available in this environment.`, hl = (r) => r instanceof DOMException && r.name === "QuotaExceededError" && /reclaimed/i.test(r.message), ml = (async () => {
})().constructor, M = (r) => r instanceof ml || r instanceof Promise ? !0 : typeof r?.then == "function", Rn = (r, e, t, i) => r <= i && t <= e, as = function* (r) {
  for (const e in r) {
    const t = r[e];
    t !== void 0 && (yield { key: e, value: t });
  }
}, pl = (r) => {
  switch (r.toLowerCase()) {
    case "image/jpeg":
    case "image/jpg":
      return ".jpg";
    case "image/png":
      return ".png";
    case "image/gif":
      return ".gif";
    case "image/webp":
      return ".webp";
    case "image/bmp":
      return ".bmp";
    case "image/svg+xml":
      return ".svg";
    case "image/tiff":
      return ".tiff";
    case "image/avif":
      return ".avif";
    case "image/x-icon":
    case "image/vnd.microsoft.icon":
      return ".ico";
    default:
      return null;
  }
}, gl = (r) => {
  let e;
  try {
    e = atob(r);
  } catch {
    throw new Error("Invalid base64 string.");
  }
  const t = new Uint8Array(e.length);
  for (let i = 0; i < e.length; i++)
    t[i] = e.charCodeAt(i);
  return t;
}, lo = (r, e) => {
  if (r.length !== e.length)
    return !1;
  for (let t = 0; t < r.length; t++)
    if (r[t] !== e[t])
      return !1;
  return !0;
}, os = () => {
  Symbol.dispose ??= Symbol("Symbol.dispose");
}, wt = (r) => typeof r == "number" && !Number.isNaN(r), yl = (r, e) => {
  let t = 0;
  for (let i = 0; i < r.length; i++)
    e(r[i]) && t++;
  return t;
}, uo = (r, e) => {
  let t = -1, i = 1 / 0;
  for (let n = 0; n < r.length; n++) {
    const a = e(r[n]);
    (t === -1 || a < i) && (i = a, t = n);
  }
  return t;
}, Yr = (r) => {
  y(Number.isInteger(r.num)), y(Number.isInteger(r.den)), y(r.den !== 0);
  let e = Math.abs(r.num), t = Math.abs(r.den);
  for (; t !== 0; ) {
    const n = e % t;
    e = t, t = n;
  }
  const i = e || 1;
  return {
    num: r.num / i,
    den: r.den / i
  };
}, wl = (r, e) => {
  if (typeof r != "object" || !r)
    throw new TypeError(`${e} must be an object.`);
  if (!Number.isInteger(r.left) || r.left < 0)
    throw new TypeError(`${e}.left must be a non-negative integer.`);
  if (!Number.isInteger(r.top) || r.top < 0)
    throw new TypeError(`${e}.top must be a non-negative integer.`);
  if (!Number.isInteger(r.width) || r.width < 0)
    throw new TypeError(`${e}.width must be a non-negative integer.`);
  if (!Number.isInteger(r.height) || r.height < 0)
    throw new TypeError(`${e}.height must be a non-negative integer.`);
}, $s = /* @__PURE__ */ new Map(), fo = (r, e) => {
  const t = globalThis[Symbol.for("mediabunny:workerUrl")];
  if (t !== void 0 && typeof t != "string" && !(t instanceof URL))
    throw new TypeError("globalThis[Symbol.for('mediabunny:workerUrl')], when provided, must be a string or URL.");
  if (t !== void 0)
    return new Worker(t, { name: r });
  let i = $s.get(e);
  return i || (i = URL.createObjectURL(new Blob([`(${e.toString()})();`], { type: "text/javascript" })), $s.set(e, i)), new Worker(i, { name: r });
}, bl = (r) => new Promise((e) => setTimeout(e, r)), Ks = (r) => Array.isArray(r) ? r : [r];
class Zr {
  constructor() {
    this._listeners = /* @__PURE__ */ new Map();
  }
  /** Registers a listener for the given event. Returns a function that, when called, removes the listener again. */
  on(e, t, i) {
    this._listeners.has(e) || this._listeners.set(e, /* @__PURE__ */ new Set());
    const n = { fn: t, once: i?.once ?? !1 };
    return this._listeners.get(e).add(n), () => {
      this._listeners.get(e)?.delete(n);
    };
  }
  /** @internal */
  _emit(...e) {
    const [t, i] = e, n = this._listeners.get(t);
    if (n) {
      for (const a of [...n])
        if (n.has(a)) {
          a.once && n.delete(a);
          try {
            a.fn(i);
          } catch (s) {
            console.error(s);
          }
        }
    }
  }
}
const Zt = (r) => Math.ceil(r / 2) * 2, kl = (r) => r !== null && typeof r == "object" && Object.getPrototypeOf(r) === Object.prototype && Object.values(r).every((e) => typeof e == "string"), Tl = /^(\d{4})(?:-(\d{2})(?:-(\d{2})(?:[T ](\d{2})(?::(\d{2})(?::(\d{2})(?:\.(\d+))?)?)?)?)?)?(?:Z|([+-])(\d{2})(?::?(\d{2}))?)?$/, bi = (r) => {
  const e = Tl.exec(r);
  if (!e)
    return null;
  const [, t, i = "01", n = "01", a = "00", s = "00", o = "00", c = "", l = "+", u = "00", d = "00"] = e, f = `${t}-${i}-${n}T${a}:${s}:${o}`, m = /* @__PURE__ */ new Date(`${f}.${c.padEnd(3, "0").slice(0, 3)}Z`);
  if (Number.isNaN(m.getTime()) || !m.toISOString().startsWith(f) || Number(u) > 23 || Number(d) > 59)
    return null;
  const p = (l === "-" ? -1 : 1) * (60 * Number(u) + Number(d));
  return m.setTime(m.getTime() - 6e4 * p), m;
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
var it;
(function(r) {
  r[r.Silent = 0] = "Silent", r[r.Errors = 1] = "Errors", r[r.Warnings = 2] = "Warnings", r[r.Info = 3] = "Info";
})(it || (it = {}));
class N {
  constructor() {
  }
  /** The current log level. Defaults to {@link LogLevel.Info}. */
  static get level() {
    return N._level;
  }
  static set level(e) {
    if (e !== it.Silent && e !== it.Errors && e !== it.Warnings && e !== it.Info)
      throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
    N._level = e;
  }
  /** @internal */
  static get _emitter() {
    return N._emitterInstance ??= new Zr();
  }
  /** Registers a listener for a log event. Returns a function that, when called, removes the listener again. */
  static on(e, t, i) {
    return N._emitter.on(e, t, i);
  }
  /** @internal */
  static _error(...e) {
    N._emitter._emit("error", e), N._level >= it.Errors && console.error(...e);
  }
  /** @internal */
  static _warn(...e) {
    N._emitter._emit("warn", e), N._level >= it.Warnings && console.warn(...e);
  }
  /** @internal */
  static _info(...e) {
    N._emitter._emit("info", e), N._level >= it.Info && console.info(...e);
  }
}
N._level = it.Info;
N._emitterInstance = null;
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
class cr {
  /** Creates a new {@link RichImageData}. */
  constructor(e, t) {
    if (this.data = e, this.mimeType = t, !(e instanceof Uint8Array))
      throw new TypeError("data must be a Uint8Array.");
    if (typeof t != "string")
      throw new TypeError("mimeType must be a string.");
  }
}
class cs {
  /** Creates a new {@link AttachedFile}. */
  constructor(e, t, i, n) {
    if (this.data = e, this.mimeType = t, this.name = i, this.description = n, !(e instanceof Uint8Array))
      throw new TypeError("data must be a Uint8Array.");
    if (t !== void 0 && typeof t != "string")
      throw new TypeError("mimeType, when provided, must be a string.");
    if (i !== void 0 && typeof i != "string")
      throw new TypeError("name, when provided, must be a string.");
    if (n !== void 0 && typeof n != "string")
      throw new TypeError("description, when provided, must be a string.");
  }
}
const Mn = (r) => {
  if (!r || typeof r != "object")
    throw new TypeError("tags must be an object.");
  if (r.title !== void 0 && typeof r.title != "string")
    throw new TypeError("tags.title, when provided, must be a string.");
  if (r.description !== void 0 && typeof r.description != "string")
    throw new TypeError("tags.description, when provided, must be a string.");
  if (r.artist !== void 0 && typeof r.artist != "string")
    throw new TypeError("tags.artist, when provided, must be a string.");
  if (r.album !== void 0 && typeof r.album != "string")
    throw new TypeError("tags.album, when provided, must be a string.");
  if (r.albumArtist !== void 0 && typeof r.albumArtist != "string")
    throw new TypeError("tags.albumArtist, when provided, must be a string.");
  if (r.trackNumber !== void 0 && (!Number.isInteger(r.trackNumber) || r.trackNumber <= 0))
    throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
  if (r.tracksTotal !== void 0 && (!Number.isInteger(r.tracksTotal) || r.tracksTotal <= 0))
    throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
  if (r.discNumber !== void 0 && (!Number.isInteger(r.discNumber) || r.discNumber <= 0))
    throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
  if (r.discsTotal !== void 0 && (!Number.isInteger(r.discsTotal) || r.discsTotal <= 0))
    throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
  if (r.genre !== void 0 && typeof r.genre != "string")
    throw new TypeError("tags.genre, when provided, must be a string.");
  if (r.date !== void 0 && (!(r.date instanceof Date) || Number.isNaN(r.date.getTime())))
    throw new TypeError("tags.date, when provided, must be a valid Date.");
  if (r.creationTime !== void 0 && r.creationTime !== null && (!(r.creationTime instanceof Date) || Number.isNaN(r.creationTime.getTime())))
    throw new TypeError("tags.creationTime, when provided, must be a valid Date or null.");
  if (r.beatsPerMinute !== void 0 && (!Number.isInteger(r.beatsPerMinute) || r.beatsPerMinute <= 0))
    throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
  if (r.lyrics !== void 0 && typeof r.lyrics != "string")
    throw new TypeError("tags.lyrics, when provided, must be a string.");
  if (r.images !== void 0) {
    if (!Array.isArray(r.images))
      throw new TypeError("tags.images, when provided, must be an array.");
    for (const e of r.images) {
      if (!e || typeof e != "object")
        throw new TypeError("Each image in tags.images must be an object.");
      if (!(e.data instanceof Uint8Array))
        throw new TypeError("Each image.data must be a Uint8Array.");
      if (typeof e.mimeType != "string")
        throw new TypeError("Each image.mimeType must be a string.");
      if (!["coverFront", "coverBack", "unknown"].includes(e.kind))
        throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.");
      if (e.name !== void 0 && typeof e.name != "string")
        throw new TypeError("Each image.name, when provided, must be a string.");
      if (e.description !== void 0 && typeof e.description != "string")
        throw new TypeError("Each image.description, when provided, must be a string.");
    }
  }
  if (r.comment !== void 0 && typeof r.comment != "string")
    throw new TypeError("tags.comment, when provided, must be a string.");
  if (r.raw !== void 0) {
    if (!r.raw || typeof r.raw != "object")
      throw new TypeError("tags.raw, when provided, must be an object.");
    for (const e of Object.values(r.raw))
      if (e !== null && typeof e != "string" && !(Array.isArray(e) && e.every((t) => typeof t == "string")) && !(e instanceof Uint8Array) && !(Array.isArray(e) && e.every((t) => t instanceof Uint8Array)) && !(e instanceof cr) && !(e instanceof cs) && !kl(e))
        throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, Uint8Array array, RichImageData, AttachedFile, Record<string, string>, or null.");
  }
}, Ri = {
  default: !0,
  primary: !0,
  forced: !1,
  original: !1,
  commentary: !1,
  hearingImpaired: !1,
  visuallyImpaired: !1
}, Sl = (r) => {
  if (!r || typeof r != "object")
    throw new TypeError("disposition must be an object.");
  if (r.default !== void 0 && typeof r.default != "boolean")
    throw new TypeError("disposition.default must be a boolean.");
  if (r.primary !== void 0 && typeof r.primary != "boolean")
    throw new TypeError("disposition.primary must be a boolean.");
  if (r.forced !== void 0 && typeof r.forced != "boolean")
    throw new TypeError("disposition.forced must be a boolean.");
  if (r.original !== void 0 && typeof r.original != "boolean")
    throw new TypeError("disposition.original must be a boolean.");
  if (r.commentary !== void 0 && typeof r.commentary != "boolean")
    throw new TypeError("disposition.commentary must be a boolean.");
  if (r.hearingImpaired !== void 0 && typeof r.hearingImpaired != "boolean")
    throw new TypeError("disposition.hearingImpaired must be a boolean.");
  if (r.visuallyImpaired !== void 0 && typeof r.visuallyImpaired != "boolean")
    throw new TypeError("disposition.visuallyImpaired must be a boolean.");
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
class Q {
  constructor(e) {
    this.bytes = e, this.pos = 0;
  }
  seekToByte(e) {
    this.pos = 8 * e;
  }
  readBit() {
    const e = Math.floor(this.pos / 8), t = this.bytes[e] ?? 0, i = 7 - (this.pos & 7), n = (t & 1 << i) >> i;
    return this.pos++, n;
  }
  readBits(e) {
    if (e === 1)
      return this.readBit();
    let t = 0;
    for (let i = 0; i < e; i++)
      t = 2 * t + this.readBit();
    return t;
  }
  writeBits(e, t) {
    const i = this.pos + e;
    for (let n = this.pos; n < i; n++) {
      const a = Math.floor(n / 8);
      let s = this.bytes[a];
      const o = 7 - (n & 7), c = Math.floor(t / 2 ** (i - n - 1)) & 1;
      s &= ~(1 << o), s |= c << o, this.bytes[a] = s;
    }
    this.pos = i;
  }
  copyBits(e, t) {
    let i = 0;
    for (i; i < e - 7; i += 8)
      this.writeBits(8, t.readBits(8));
    const n = e - i;
    n > 0 && this.writeBits(n, t.readBits(n));
  }
  readAlignedByte() {
    if (this.pos % 8 !== 0)
      throw new Error("Bitstream is not byte-aligned.");
    const e = this.pos / 8, t = this.bytes[e] ?? 0;
    return this.pos += 8, t;
  }
  skipBits(e) {
    this.pos += e;
  }
  getBitsLeft() {
    return this.bytes.length * 8 - this.pos;
  }
  clone() {
    const e = new Q(this.bytes);
    return e.pos = this.pos, e;
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const kt = [
  96e3,
  88200,
  64e3,
  48e3,
  44100,
  32e3,
  24e3,
  22050,
  16e3,
  12e3,
  11025,
  8e3,
  7350
], Jr = [-1, 1, 2, 3, 4, 5, 6, 8], xl = [1, 2, 3, 4, 6, 7, 17, 19, 20, 21, 22], Gt = (r) => {
  if (!r || r.byteLength < 2)
    throw new TypeError("AAC description must be at least 2 bytes long.");
  const e = new Q(r), t = rn(e), { frequencyIndex: i, sampleRate: n } = nn(e), a = e.readBits(4);
  let s = null;
  a >= 1 && a <= 7 && (s = Jr[a]);
  let o = t, c = t === 5 || t === 29, l = !1, u = n;
  (t === 5 || t === 29) && (l = t === 29, u = nn(e).sampleRate, o = rn(e), o === 22 && e.skipBits(4));
  let d = 1024, f = null;
  if (xl.includes(o) && (d = e.readBits(1) ? 960 : 1024, a === 0 && (e.readBits(1) && e.skipBits(14), e.skipBits(1), f = po(e), s = zi(f))), t !== 5 && t !== 29)
    for (; e.getBitsLeft() > 15; ) {
      const m = e.pos;
      if (e.readBits(11) !== 695) {
        e.pos = m + 1;
        continue;
      }
      rn(e) === 5 && e.readBits(1) && (c = !0, u = nn(e).sampleRate, e.getBitsLeft() > 11 && e.readBits(11) === 1352 && (l = !!e.readBits(1)));
      break;
    }
  return s !== null && s > 1 && (l = !1), {
    objectType: t,
    coreObjectType: o,
    frequencyIndex: i,
    channelConfiguration: a,
    coreSampleRate: n,
    outputSampleRate: u,
    outputNumberOfChannels: l && s === 1 ? 2 : s,
    frameLength: d,
    sbrPresent: c,
    programConfigElement: f
  };
}, rn = (r) => {
  const e = r.readBits(5);
  return e === 31 ? 32 + r.readBits(6) : e;
}, nn = (r) => {
  const e = r.readBits(4);
  return e === 15 ? {
    frequencyIndex: e,
    sampleRate: r.readBits(24)
  } : {
    frequencyIndex: e,
    sampleRate: e < kt.length ? kt[e] : null
  };
}, Mi = (r) => {
  const e = r.objectType === 5 || r.objectType === 29, t = r.objectType === 29, i = e ? r.outputSampleRate / 2 : r.outputSampleRate, n = t ? 1 : r.outputNumberOfChannels, a = r.programConfigElement ? 0 : Jr.indexOf(n);
  if (a === -1)
    throw new TypeError(`Unsupported number of channels: ${r.outputNumberOfChannels}`);
  let s = 16;
  r.objectType >= 32 && (s += 6), zn(i) === 15 && (s += 24), e && (s += 9, zn(r.outputSampleRate) === 15 && (s += 24));
  const o = Math.ceil(s / 8) + (r.programConfigElement ? ho(r.programConfigElement) : 0), c = new Uint8Array(o), l = new Q(c);
  return Qs(l, r.objectType), Gs(l, i), l.writeBits(4, a), e && (Gs(l, r.outputSampleRate), Qs(l, 2)), l.writeBits(3, 0), r.programConfigElement && mo(l, r.programConfigElement), c.subarray(0, Math.ceil(l.pos / 8));
}, Qs = (r, e) => {
  e < 32 ? r.writeBits(5, e) : (r.writeBits(5, 31), r.writeBits(6, e - 32));
}, Gs = (r, e) => {
  const t = zn(e);
  r.writeBits(4, t), t === 15 && r.writeBits(24, e);
}, zn = (r) => {
  const e = kt.indexOf(r);
  return e === -1 ? 15 : e;
}, Cl = (r) => {
  const { coreObjectType: e, frequencyIndex: t, frameLength: i } = r;
  let { channelConfiguration: n, programConfigElement: a } = r;
  if (e < 1 || e > 4)
    throw new Error(`AAC object type ${e} can't be stored in ADTS.`);
  if (t >= kt.length)
    throw new Error(`AAC sampling frequency index ${t} can't be stored in ADTS.`);
  if (n === 11 || n === 12) {
    const l = {
      isCpe: !0,
      tagSelect: 1
    };
    a = {
      elementInstanceTag: 0,
      objectType: e - 1,
      samplingFrequencyIndex: t,
      frontElements: [
        {
          isCpe: !1,
          tagSelect: 0
        },
        {
          isCpe: !0,
          tagSelect: 0
        }
      ],
      sideElements: n === 12 ? [l] : [],
      backElements: n === 11 ? [
        l,
        {
          isCpe: !1,
          tagSelect: 1
        }
      ] : [{
        isCpe: !0,
        tagSelect: 2
      }],
      lfeElementTags: [0],
      assocDataElementTags: [],
      ccElements: [],
      monoMixdownElementNumber: null,
      stereoMixdownElementNumber: null,
      matrixMixdown: null,
      comment: new Uint8Array(0)
    }, n = 0;
  }
  if (n > 7)
    throw new Error(`AAC channel configuration ${n} can't be stored in ADTS.`);
  if (i !== 1024)
    throw new Error(`AAC frame length ${i} can't be stored in ADTS.`);
  let s = new Uint8Array(7 + (a ? ho(a) : 0));
  const o = new Q(s), c = e - 1;
  return o.writeBits(12, 4095), o.writeBits(1, 0), o.writeBits(2, 0), o.writeBits(1, 1), o.writeBits(2, c), o.writeBits(4, t), o.writeBits(1, 0), o.writeBits(3, n), o.writeBits(1, 0), o.writeBits(1, 0), o.writeBits(1, 0), o.writeBits(1, 0), o.skipBits(13), o.writeBits(11, 2047), o.writeBits(2, 0), a && (o.pos = 56, o.writeBits(3, 5), mo(o, a), s = s.subarray(0, o.pos / 8)), { header: s, bitstream: o };
}, ho = (r) => 64 + r.comment.byteLength, mo = (r, e) => {
  r.writeBits(4, e.elementInstanceTag), r.writeBits(2, e.objectType), r.writeBits(4, e.samplingFrequencyIndex), r.writeBits(4, e.frontElements.length), r.writeBits(4, e.sideElements.length), r.writeBits(4, e.backElements.length), r.writeBits(2, e.lfeElementTags.length), r.writeBits(3, e.assocDataElementTags.length), r.writeBits(4, e.ccElements.length), r.writeBits(1, +(e.monoMixdownElementNumber !== null)), e.monoMixdownElementNumber !== null && r.writeBits(4, e.monoMixdownElementNumber), r.writeBits(1, +(e.stereoMixdownElementNumber !== null)), e.stereoMixdownElementNumber !== null && r.writeBits(4, e.stereoMixdownElementNumber), r.writeBits(1, +(e.matrixMixdown !== null)), e.matrixMixdown && (r.writeBits(2, e.matrixMixdown.index), r.writeBits(1, +e.matrixMixdown.pseudoSurroundEnabled));
  for (const t of [...e.frontElements, ...e.sideElements, ...e.backElements])
    r.writeBits(1, +t.isCpe), r.writeBits(4, t.tagSelect);
  for (const t of [...e.lfeElementTags, ...e.assocDataElementTags])
    r.writeBits(4, t);
  for (const t of e.ccElements)
    r.writeBits(1, +t.isIndependentlySwitched), r.writeBits(4, t.tagSelect);
  r.pos = 8 * Math.ceil(r.pos / 8), r.writeBits(8, e.comment.byteLength), r.bytes.set(e.comment, r.pos / 8), r.pos += 8 * e.comment.byteLength;
}, Pl = (r, e) => {
  if (e >= 2 ** 13)
    throw new Error(`AAC frame too large for ADTS (${e} bytes, at most ${2 ** 13 - 1} allowed).`);
  r.pos = 30, r.writeBits(13, e);
}, Hr = (r) => {
  const e = new Q(r);
  if (e.readBits(3) !== 5)
    return null;
  const t = po(e), i = e.pos / 8;
  if (i > r.byteLength)
    throw new Error("Invalid ADTS frame: its program config element extends past the end of the frame.");
  return {
    programConfigElement: t,
    size: i
    // In bytes, within the raw data block
  };
}, po = (r) => {
  const e = r.readBits(4), t = r.readBits(2), i = r.readBits(4), n = r.readBits(4), a = r.readBits(4), s = r.readBits(4), o = r.readBits(2), c = r.readBits(3), l = r.readBits(4), u = r.readBits(1) ? r.readBits(4) : null, d = r.readBits(1) ? r.readBits(4) : null, f = r.readBits(1) ? {
    index: r.readBits(2),
    pseudoSurroundEnabled: !!r.readBits(1)
  } : null, m = (k) => Array.from({ length: k }, () => ({
    isCpe: !!r.readBits(1),
    tagSelect: r.readBits(4)
  })), p = m(n), h = m(a), g = m(s), w = Array.from({ length: o }, () => r.readBits(4)), S = Array.from({ length: c }, () => r.readBits(4)), x = Array.from({ length: l }, () => ({
    isIndependentlySwitched: !!r.readBits(1),
    tagSelect: r.readBits(4)
  }));
  r.pos = 8 * Math.ceil(r.pos / 8);
  const C = r.readBits(8), b = r.bytes.slice(r.pos / 8, r.pos / 8 + C);
  return r.pos += 8 * C, {
    elementInstanceTag: e,
    objectType: t,
    samplingFrequencyIndex: i,
    frontElements: p,
    sideElements: h,
    backElements: g,
    lfeElementTags: w,
    assocDataElementTags: S,
    ccElements: x,
    monoMixdownElementNumber: u,
    stereoMixdownElementNumber: d,
    matrixMixdown: f,
    comment: b
  };
}, zi = (r) => [...r.frontElements, ...r.sideElements, ...r.backElements].reduce((t, i) => t + (i.isCpe ? 2 : 1), r.lfeElementTags.length);
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const Ar = 4, _l = [44100, 48e3, 32e3], El = [
  // lowSamplingFrequency === 0
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  // layer = 0
  -1,
  32,
  40,
  48,
  56,
  64,
  80,
  96,
  112,
  128,
  160,
  192,
  224,
  256,
  320,
  -1,
  // layer 1
  -1,
  32,
  48,
  56,
  64,
  80,
  96,
  112,
  128,
  160,
  192,
  224,
  256,
  320,
  384,
  -1,
  // layer = 2
  -1,
  32,
  64,
  96,
  128,
  160,
  192,
  224,
  256,
  288,
  320,
  352,
  384,
  416,
  448,
  -1,
  // layer = 3
  // lowSamplingFrequency === 1
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  // layer = 0
  -1,
  8,
  16,
  24,
  32,
  40,
  48,
  56,
  64,
  80,
  96,
  112,
  128,
  144,
  160,
  -1,
  // layer = 1
  -1,
  8,
  16,
  24,
  32,
  40,
  48,
  56,
  64,
  80,
  96,
  112,
  128,
  144,
  160,
  -1,
  // layer = 2
  -1,
  32,
  48,
  56,
  64,
  80,
  96,
  112,
  128,
  144,
  160,
  176,
  192,
  224,
  256,
  -1
  // layer = 3
], vl = (r, e, t, i, n) => e === 0 ? 0 : e === 1 ? Math.floor(144 * t / (i << r)) + n : e === 2 ? Math.floor(144 * t / i) + n : (Math.floor(12 * t / i) + n) * 4, ls = (r, e) => {
  const t = r >>> 24, i = r >>> 16 & 255, n = r >>> 8 & 255, a = r & 255;
  if (t !== 255 && i !== 255 && n !== 255 && a !== 255)
    return {
      header: null,
      bytesAdvanced: 4
    };
  if (t !== 255)
    return { header: null, bytesAdvanced: 1 };
  if ((i & 224) !== 224)
    return { header: null, bytesAdvanced: 1 };
  let s = 0, o = 0;
  i & 16 ? s = i & 8 ? 0 : 1 : (s = 1, o = 1);
  const c = i >> 3 & 3, l = i >> 1 & 3, u = n >> 4 & 15, d = n >> 2 & 3;
  if (c === 1 || d === 3)
    return { header: null, bytesAdvanced: 1 };
  const f = n >> 1 & 1, m = a >> 6 & 3, p = a >> 4 & 3, h = a >> 3 & 1, g = a >> 2 & 1, w = a & 3, S = El[s * 16 * 4 + l * 16 + u];
  if (S === -1)
    return { header: null, bytesAdvanced: 1 };
  const x = S * 1e3, C = _l[d] >> s + o, b = vl(s, l, x, C, f);
  if (e !== null && e < b)
    return { header: null, bytesAdvanced: 1 };
  let k;
  return c === 3 ? k = l === 3 ? 384 : 1152 : l === 3 ? k = 384 : l === 2 ? k = 1152 : k = 576, {
    header: {
      totalSize: b,
      mpegVersionId: c,
      lowSamplingFrequency: s,
      layer: l,
      bitrate: x,
      frequencyIndex: d,
      sampleRate: C,
      channel: m,
      modeExtension: p,
      copyright: h,
      original: g,
      emphasis: w,
      audioSamplesInFrame: k
    },
    bytesAdvanced: 1
  };
};
var Xs;
(function(r) {
  r[r.FrameCount = 1] = "FrameCount", r[r.FileSize = 2] = "FileSize", r[r.Toc = 4] = "Toc", r[r.Quality = 8] = "Quality";
})(Xs || (Xs = {}));
const Il = (r) => r === 3 ? 1 : 2;
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const hr = [48e3, 44100, 32e3], us = [24e3, 22050, 16e3];
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const Al = 4168249274;
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const Bl = "1.66.8", Br = `Mediabunny v${Bl}`;
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
class Di {
  constructor(e) {
    this.input = e;
  }
  dispose() {
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const at = /* @__PURE__ */ new Uint8Array(0);
class de {
  /** Creates a new {@link EncodedPacket} from raw bytes and timing information. */
  constructor(e, t, i, n, a = -1, s, o) {
    if (this.data = e, this.type = t, this.timestamp = i, this.duration = n, this.sequenceNumber = a, e === at && s === void 0)
      throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
    if (s === void 0 && (s = e.byteLength), !(e instanceof Uint8Array))
      throw new TypeError("data must be a Uint8Array.");
    if (t !== "key" && t !== "delta")
      throw new TypeError('type must be either "key" or "delta".');
    if (!Number.isFinite(i))
      throw new TypeError("timestamp must be a number.");
    if (!Number.isFinite(n) || n < 0)
      throw new TypeError("duration must be a non-negative number.");
    if (!Number.isFinite(a))
      throw new TypeError("sequenceNumber must be a number.");
    if (!Number.isInteger(s) || s < 0)
      throw new TypeError("byteLength must be a non-negative integer.");
    if (o !== void 0 && (typeof o != "object" || !o))
      throw new TypeError("sideData, when provided, must be an object.");
    if (o?.alpha !== void 0 && !(o.alpha instanceof Uint8Array))
      throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
    if (o?.alphaByteLength !== void 0 && (!Number.isInteger(o.alphaByteLength) || o.alphaByteLength < 0))
      throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
    this.byteLength = s, this.sideData = o ?? {}, this.sideData.alpha && this.sideData.alphaByteLength === void 0 && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength);
  }
  /**
   * If this packet is a metadata-only packet. Metadata-only packets don't contain their packet data. They are the
   * result of retrieving packets with {@link PacketRetrievalOptions.metadataOnly} set to `true`.
   */
  get isMetadataOnly() {
    return this.data === at;
  }
  /** The timestamp of this packet in microseconds. */
  get microsecondTimestamp() {
    return Math.trunc(Pt * this.timestamp);
  }
  /** The duration of this packet in microseconds. */
  get microsecondDuration() {
    return Math.trunc(Pt * this.duration);
  }
  /** Converts this packet to an
   * [`EncodedVideoChunk`](https://developer.mozilla.org/en-US/docs/Web/API/EncodedVideoChunk) for use with the
   * WebCodecs API. */
  toEncodedVideoChunk() {
    if (this.isMetadataOnly)
      throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
    if (typeof EncodedVideoChunk > "u")
      throw new Error("EncodedVideoChunk is not available in this environment.");
    return new EncodedVideoChunk({
      data: this.data,
      type: this.type,
      timestamp: this.microsecondTimestamp,
      duration: this.microsecondDuration
    });
  }
  /**
   * Converts this packet to an
   * [`EncodedVideoChunk`](https://developer.mozilla.org/en-US/docs/Web/API/EncodedVideoChunk) for use with the
   * WebCodecs API, using the alpha side data instead of the color data. Throws if no alpha side data is defined.
   */
  alphaToEncodedVideoChunk(e = this.type) {
    if (!this.sideData.alpha)
      throw new TypeError("This packet does not contain alpha side data.");
    if (this.isMetadataOnly)
      throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
    if (typeof EncodedVideoChunk > "u")
      throw new Error("EncodedVideoChunk is not available in this environment.");
    return new EncodedVideoChunk({
      data: this.sideData.alpha,
      type: e,
      timestamp: this.microsecondTimestamp,
      duration: this.microsecondDuration
    });
  }
  /** Converts this packet to an
   * [`EncodedAudioChunk`](https://developer.mozilla.org/en-US/docs/Web/API/EncodedAudioChunk) for use with the
   * WebCodecs API. */
  toEncodedAudioChunk() {
    if (this.isMetadataOnly)
      throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");
    if (typeof EncodedAudioChunk > "u")
      throw new Error("EncodedAudioChunk is not available in this environment.");
    return new EncodedAudioChunk({
      data: this.data,
      type: this.type,
      timestamp: this.microsecondTimestamp,
      duration: this.microsecondDuration
    });
  }
  /**
   * Creates an {@link EncodedPacket} from an
   * [`EncodedVideoChunk`](https://developer.mozilla.org/en-US/docs/Web/API/EncodedVideoChunk) or
   * [`EncodedAudioChunk`](https://developer.mozilla.org/en-US/docs/Web/API/EncodedAudioChunk). This method is useful
   * for converting chunks from the WebCodecs API to `EncodedPacket` instances.
   */
  static fromEncodedChunk(e, t) {
    if (!(e instanceof EncodedVideoChunk || e instanceof EncodedAudioChunk))
      throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
    const i = new Uint8Array(e.byteLength);
    return e.copyTo(i), new de(i, e.type, e.timestamp / 1e6, (e.duration ?? 0) / 1e6, void 0, void 0, t);
  }
  /** Clones this packet while optionally modifying the new packet's data. */
  clone(e) {
    if (e !== void 0 && (typeof e != "object" || e === null))
      throw new TypeError("options, when provided, must be an object.");
    if (e?.data !== void 0 && !(e.data instanceof Uint8Array))
      throw new TypeError("options.data, when provided, must be a Uint8Array.");
    if (e?.type !== void 0 && e.type !== "key" && e.type !== "delta")
      throw new TypeError('options.type, when provided, must be either "key" or "delta".');
    if (e?.timestamp !== void 0 && !Number.isFinite(e.timestamp))
      throw new TypeError("options.timestamp, when provided, must be a number.");
    if (e?.duration !== void 0 && !Number.isFinite(e.duration))
      throw new TypeError("options.duration, when provided, must be a number.");
    if (e?.sequenceNumber !== void 0 && !Number.isFinite(e.sequenceNumber))
      throw new TypeError("options.sequenceNumber, when provided, must be a number.");
    if (e?.sideData !== void 0 && (typeof e.sideData != "object" || e.sideData === null))
      throw new TypeError("options.sideData, when provided, must be an object.");
    return new de(e?.data ?? this.data, e?.type ?? this.type, e?.timestamp ?? this.timestamp, e?.duration ?? this.duration, e?.sequenceNumber ?? this.sequenceNumber, e?.data?.byteLength ?? this.byteLength, e?.sideData ?? this.sideData);
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const go = 2082844800, yo = (r) => {
  let t = (r.hasVideo ? "video/" : r.hasAudio ? "audio/" : "application/") + (r.isQuickTime ? "quicktime" : "mp4");
  if (r.codecStrings.length > 0) {
    const i = [...new Set(r.codecStrings)];
    t += `; codecs="${i.join(", ")}"`;
  }
  return t;
}, Fl = (r) => {
  if (r.length < 24)
    throw new Error("Invalid pssh box: too small.");
  const e = Y(r);
  let t = 0;
  const i = e.getUint8(t);
  t += 1, t += 3;
  const n = Or(r.subarray(t, t + 16));
  t += 16;
  let a = null;
  if (i > 0) {
    const o = e.getUint32(t);
    if (t += 4, t + 16 * o + 4 > r.length)
      throw new Error("Invalid pssh box: key ID count exceeds box size.");
    if (o > 0) {
      a = [];
      for (let c = 0; c < o; c++)
        a.push(Or(r.subarray(t, t + 16))), t += 16;
    }
  }
  const s = e.getUint32(t);
  return t += 4, {
    systemId: n,
    keyIds: a,
    data: r.slice(t, t + s)
  };
}, Rl = (r, e) => {
  if (r.systemId !== e.systemId || !lo(r.data, e.data))
    return !1;
  const t = r.keyIds, i = e.keyIds;
  return !t || !i ? t === i : t.length === i.length && t.every((n, a) => n === i[a]);
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const st = 8, _t = 16, xt = (r) => {
  let e = F(r);
  const t = Ke(r, 4);
  let i = 8;
  e === 1 && (e = Ae(r), i = 16);
  const a = e - i;
  return a < 0 ? null : { name: t, totalSize: e, headerSize: i, contentSize: a };
}, Nt = (r) => qt(r) / 65536, sn = (r) => qt(r) / 1073741824, an = (r) => {
  let e = 0;
  for (let t = 0; t < 4; t++) {
    e <<= 7;
    const i = W(r);
    if (e |= i & 127, (i & 128) === 0)
      break;
  }
  return e;
}, wo = (r) => {
  if (W(r) !== 3)
    throw new Error("Invalid esds: expected ES_Descriptor.");
  an(r), r.skip(2);
  const t = W(r), i = (t & 128) !== 0, n = (t & 64) !== 0, a = (t & 32) !== 0;
  if (i && r.skip(2), n) {
    const d = W(r);
    r.skip(d);
  }
  if (a && r.skip(2), W(r) !== 4)
    throw new Error("Invalid esds: expected DecoderConfigDescriptor.");
  const o = an(r), c = r.filePos, l = W(r);
  r.skip(12);
  let u = null;
  if (o > r.filePos - c) {
    if (W(r) !== 5)
      throw new Error("Invalid esds: expected DecoderSpecificInfo.");
    const f = an(r);
    u = K(r, f);
  }
  return {
    objectTypeIndication: l,
    decoderSpecificInfo: u
  };
}, Ne = (r) => {
  let e = he(r);
  return r.skip(2), e = Math.min(e, r.remainingLength), Ye.decode(K(r, e));
}, Ys = (r) => {
  const e = xt(r);
  if (!e || e.name !== "data" || e.contentSize < 8 || r.remainingLength < 8)
    return null;
  const t = F(r);
  r.skip(4);
  const i = K(r, e.contentSize - 8);
  switch (t) {
    case 1:
      return Ye.decode(i);
    // UTF-8
    case 2:
      return new so("utf-16be").decode(i);
    // UTF-16-BE
    case 13:
      return new cr(i, "image/jpeg");
    case 14:
      return new cr(i, "image/png");
    case 27:
      return new cr(i, "image/bmp");
    default:
      return i;
  }
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const on = 16, ot = new Uint32Array(256), tr = new Uint32Array(256), rr = new Uint32Array(256), ir = new Uint32Array(256), nr = new Uint32Array(256), Se = new Uint32Array(256), bo = new Uint32Array(10);
let ko = !1;
const Ml = () => {
  const r = new Uint8Array(256), e = new Uint8Array(256), t = new Uint8Array(256);
  for (let a = 0, s = 1; a < 256; a++)
    t[a] = s, e[s] = a, s = s ^ s << 1 ^ (s & 128 ? 283 : 0);
  const i = (a, s) => a && s ? t[(e[a] + e[s]) % 255] : 0;
  r[0] = 99;
  for (let a = 1; a < 256; a++) {
    const s = t[255 - e[a]];
    let o = s ^ s << 1 ^ s << 2 ^ s << 3 ^ s << 4;
    o = o >>> 8 ^ o & 255 ^ 99, r[a] = o;
  }
  for (let a = 0; a < 256; a++) {
    const s = r[a], o = r.indexOf(a);
    ot[a] = s << 24 | s << 16 | s << 8 | s, Se[a] = o << 24 | o << 16 | o << 8 | o;
    const c = i(o, 14), l = i(o, 9), u = i(o, 13), d = i(o, 11), f = c << 24 | l << 16 | u << 8 | d;
    tr[a] = f, rr[a] = f >>> 8 | f << 24, ir[a] = f >>> 16 | f << 16, nr[a] = f >>> 24 | f << 8;
  }
  let n = 1;
  for (let a = 0; a < 10; a++)
    bo[a] = n << 24, n = n << 1 ^ (n & 128 ? 283 : 0);
  ko = !0;
};
class zl {
  constructor() {
    this.roundkey = new Uint32Array(44), this.iv = new Uint32Array(on / Uint32Array.BYTES_PER_ELEMENT), this.in = new Uint8Array(on), this.out = new Uint8Array(on), this.inView = new DataView(this.in.buffer), this.outView = new DataView(this.out.buffer);
  }
  init({ key: e, iv: t }) {
    y(e.byteLength === 16), y(t.byteLength === 16), ko || Ml();
    const i = new DataView(e.buffer, e.byteOffset, e.byteLength), n = new DataView(t.buffer, t.byteOffset, t.byteLength);
    this.roundkey[0] = i.getUint32(0, !1), this.roundkey[1] = i.getUint32(4, !1), this.roundkey[2] = i.getUint32(8, !1), this.roundkey[3] = i.getUint32(12, !1), this.iv[0] = n.getUint32(0, !1), this.iv[1] = n.getUint32(4, !1), this.iv[2] = n.getUint32(8, !1), this.iv[3] = n.getUint32(12, !1);
    for (let a = 4; a < 44; a += 4) {
      const s = this.roundkey[a - 1];
      this.roundkey[a] = this.roundkey[a - 4] ^ ot[s >>> 16 & 255] & 4278190080 ^ ot[s >>> 8 & 255] & 16711680 ^ ot[s >>> 0 & 255] & 65280 ^ ot[s >>> 24 & 255] & 255 ^ bo[a / 4 - 1], this.roundkey[a + 1] = this.roundkey[a - 3] ^ this.roundkey[a], this.roundkey[a + 2] = this.roundkey[a - 2] ^ this.roundkey[a + 1], this.roundkey[a + 3] = this.roundkey[a - 1] ^ this.roundkey[a + 2];
    }
    for (let a = 0, s = 40; a < s; a += 4, s -= 4)
      for (let o = 0; o < 4; o++) {
        const c = this.roundkey[a + o];
        this.roundkey[a + o] = this.roundkey[s + o], this.roundkey[s + o] = c;
      }
    for (let a = 4; a < 40; a += 4)
      for (let s = 0; s < 4; s++) {
        const o = this.roundkey[a + s];
        this.roundkey[a + s] = tr[ot[o >>> 24 & 255] & 255] ^ rr[ot[o >>> 16 & 255] & 255] ^ ir[ot[o >>> 8 & 255] & 255] ^ nr[ot[o >>> 0 & 255] & 255];
      }
  }
  decrypt() {
    let e = this.inView.getUint32(0, !1) ^ this.roundkey[0], t = this.inView.getUint32(4, !1) ^ this.roundkey[1], i = this.inView.getUint32(8, !1) ^ this.roundkey[2], n = this.inView.getUint32(12, !1) ^ this.roundkey[3];
    const a = this.inView.getUint32(0, !1), s = this.inView.getUint32(4, !1), o = this.inView.getUint32(8, !1), c = this.inView.getUint32(12, !1);
    let l, u, d, f;
    for (let w = 1; w < 10; w++) {
      const S = w * 4;
      l = tr[e >>> 24] ^ rr[n >>> 16 & 255] ^ ir[i >>> 8 & 255] ^ nr[t & 255] ^ this.roundkey[S], u = tr[t >>> 24] ^ rr[e >>> 16 & 255] ^ ir[n >>> 8 & 255] ^ nr[i & 255] ^ this.roundkey[S + 1], d = tr[i >>> 24] ^ rr[t >>> 16 & 255] ^ ir[e >>> 8 & 255] ^ nr[n & 255] ^ this.roundkey[S + 2], f = tr[n >>> 24] ^ rr[i >>> 16 & 255] ^ ir[t >>> 8 & 255] ^ nr[e & 255] ^ this.roundkey[S + 3], e = l, t = u, i = d, n = f;
    }
    const m = Se[e >>> 24 & 255] & 4278190080 ^ Se[n >>> 16 & 255] & 16711680 ^ Se[i >>> 8 & 255] & 65280 ^ Se[t >>> 0 & 255] & 255 ^ this.roundkey[40], p = Se[t >>> 24 & 255] & 4278190080 ^ Se[e >>> 16 & 255] & 16711680 ^ Se[n >>> 8 & 255] & 65280 ^ Se[i >>> 0 & 255] & 255 ^ this.roundkey[41], h = Se[i >>> 24 & 255] & 4278190080 ^ Se[t >>> 16 & 255] & 16711680 ^ Se[e >>> 8 & 255] & 65280 ^ Se[n >>> 0 & 255] & 255 ^ this.roundkey[42], g = Se[n >>> 24 & 255] & 4278190080 ^ Se[i >>> 16 & 255] & 16711680 ^ Se[t >>> 8 & 255] & 65280 ^ Se[e >>> 0 & 255] & 255 ^ this.roundkey[43];
    this.outView.setUint32(0, m ^ this.iv[0], !1), this.outView.setUint32(4, p ^ this.iv[1], !1), this.outView.setUint32(8, h ^ this.iv[2], !1), this.outView.setUint32(12, g ^ this.iv[3], !1), this.iv[0] = a, this.iv[1] = s, this.iv[2] = o, this.iv[3] = c;
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const Zs = [2, 1, 1, 2, 2, 2, 2, 1, 1, 2, 2, 1, 1], Dl = 64;
class ds extends Di {
  constructor(e) {
    super(e), this.moovSlice = null, this.currentTrack = null, this.tracks = [], this.idToTrack = /* @__PURE__ */ new Map(), this.metadataPromise = null, this.movieTimescale = -1, this.movieDurationInTimescale = -1, this.movieMatrix = Dr, this.isQuickTime = !1, this.metadataTags = {}, this.currentMetadataKeys = null, this.isFragmented = !1, this.fragmentTrackDefaults = /* @__PURE__ */ new Map(), this.psshBoxes = [], this.currentFragment = null, this.isReadingTraf = !1, this.currentFragmentTrackState = null, this.lastReadFragment = null, this.fragmentSummaries = /* @__PURE__ */ new Map(), this.decryptionKeyCache = /* @__PURE__ */ new Map(), this.boxNestingDepth = 0, this.reader = e._reader;
  }
  async getTrackBackings() {
    return await this.readMetadata(), this.tracks.map((e) => e.trackBacking);
  }
  async getMimeType() {
    await this.readMetadata();
    const e = await this.getTrackBackings(), t = await Promise.all(e.map((i) => i.getDecoderConfig().then((n) => n?.codec ?? null)));
    return yo({
      isQuickTime: this.isQuickTime,
      hasVideo: this.tracks.some((i) => i.info?.type === "video"),
      hasAudio: this.tracks.some((i) => i.info?.type === "audio"),
      codecStrings: t.filter(Boolean)
    });
  }
  async getMetadataTags() {
    return await this.readMetadata(), this.metadataTags;
  }
  readMetadata() {
    return this.metadataPromise ??= (async () => {
      let e = 0, t = !1, i = !1;
      for (; ; ) {
        let n = this.reader.requestSliceRange(e, st, _t);
        if (M(n) && (n = await n), !n)
          break;
        const a = e, s = xt(n);
        if (!s)
          break;
        if ((s.name === "ftyp" || s.name === "styp") && n.remainingLength >= 4) {
          const o = Ke(n, 4);
          this.isQuickTime = o === "qt  ";
        } else if (s.name === "moov") {
          let o = this.reader.requestSlice(n.filePos, s.contentSize);
          if (M(o) && (o = await o), !o)
            break;
          if (this.moovSlice = o, this.readContiguousBoxes(this.moovSlice), this.movieTimescale === -1)
            throw new Error("Invalid moov box: missing mvhd box.");
          const c = this.metadataTags.raw?.iTunSMPB;
          for (const l of this.tracks) {
            if (typeof c == "string" && l.info?.type === "audio" && l.info.codec === "aac" && l.timestampOffset === 0) {
              const d = Number.parseInt(c.trim().split(/\s+/)[1] ?? "", 16);
              if (d > 0) {
                const f = d / l.info.sampleRate;
                l.timestampOffset = Math.round(f * l.timescale);
              }
            }
            const u = l.editListPreviousSegmentDurations / this.movieTimescale;
            l.timestampOffset -= Math.round(u * l.timescale);
          }
          t = this.isFragmented && this.reader.fileSize !== null && this.reader.fileSize > a + s.totalSize, i = !0;
          break;
        } else if (s.name === "moof") {
          if (!this.input._initInput)
            throw new Error('"moof" box encountered with no "moov" box present; this file is likely a Segment as described in ISO/IEC 14496-12 Section 8.16. A separate init file that contains a "moov" box is required to read this file, please provide it using InputOptions.initInput.');
          await this.copyMetadataFromInitInput(this.input._initInput), t = !1, i = !0;
          break;
        }
        e = a + s.totalSize;
      }
      if (!i) {
        if (!this.input._initInput)
          throw new Error('No "moov" box found; the file is invalid or incomplete.');
        await this.copyMetadataFromInitInput(this.input._initInput);
      }
      if (t) {
        y(this.reader.fileSize !== null);
        let n = this.reader.requestSlice(this.reader.fileSize - 4, 4);
        M(n) && (n = await n), y(n);
        const a = F(n), s = this.reader.fileSize - a;
        if (s >= 0 && s <= this.reader.fileSize - _t) {
          let o = this.reader.requestSliceRange(s, st, _t);
          if (M(o) && (o = await o), o) {
            const c = xt(o);
            if (c && c.name === "mfra") {
              let l = this.reader.requestSlice(o.filePos, c.contentSize);
              M(l) && (l = await l), l && this.readContiguousBoxes(l);
            }
          }
        }
      }
      for (const n of this.tracks) {
        const a = n.fragmentLookupTable;
        a.sort((o, c) => o.timestamp - c.timestamp);
        let s = 0;
        for (const o of a)
          (s === 0 || o.timestamp !== a[s - 1].timestamp) && (a[s++] = o);
        a.length = s;
      }
    })();
  }
  async copyMetadataFromInitInput(e) {
    const t = await e._getDemuxer();
    if (t.constructor !== ds)
      throw new Error("Init input must match the input's format.");
    await t.readMetadata(), this.movieTimescale = t.movieTimescale, this.movieDurationInTimescale = t.movieDurationInTimescale, this.movieMatrix = t.movieMatrix, this.metadataTags = t.metadataTags, this.isFragmented = !0, this.fragmentTrackDefaults = t.fragmentTrackDefaults, this.psshBoxes = t.psshBoxes;
    for (const i of t.tracks) {
      const n = {
        id: i.id,
        demuxer: this,
        trackBacking: null,
        disposition: i.disposition,
        timescale: i.timescale,
        durationInMediaTimescale: i.durationInMediaTimescale,
        durationInMovieTimescale: i.durationInMovieTimescale,
        matrix: i.matrix,
        internalCodecId: i.internalCodecId,
        name: i.name,
        languageCode: i.languageCode,
        sampleTableByteOffset: null,
        sampleTable: null,
        fragmentLookupTable: [],
        fragmentPositionCache: [],
        editListPreviousSegmentDurations: i.editListPreviousSegmentDurations,
        timestampOffset: i.timestampOffset,
        encryptionInfo: i.encryptionInfo,
        encryptionAuxInfo: null,
        frmaCodecString: null,
        maxBitrate: i.maxBitrate,
        avgBitrate: i.avgBitrate,
        info: i.info
      };
      if (i.trackBacking) {
        if (y(n.info), n.info.type === "video" && n.info.width !== -1) {
          const a = n;
          n.trackBacking = new Js(a), this.tracks.push(n), this.idToTrack.set(n.id, n);
        } else if (n.info.type === "audio" && n.info.numberOfChannels !== -1) {
          const a = n;
          n.trackBacking = new ea(a), this.tracks.push(n), this.idToTrack.set(n.id, n);
        }
      }
    }
  }
  getSampleTableForTrack(e) {
    if (e.sampleTable)
      return e.sampleTable;
    const t = {
      sampleTimingEntries: [],
      sampleCompositionTimeOffsets: [],
      sampleSizes: [],
      sampleCount: 0,
      cumulativeSampleSizes: null,
      keySampleIndices: null,
      chunkOffsets: [],
      sampleToChunk: [],
      sortedCompositionTimeOffsets: null
    };
    if (e.sampleTable = t, e.sampleTableByteOffset === null)
      return t;
    y(this.moovSlice);
    const i = this.moovSlice.slice(e.sampleTableByteOffset);
    this.currentTrack = e;
    try {
      this.traverseBox(i);
    } catch (c) {
      throw e.sampleTable = null, c;
    } finally {
      this.currentTrack = null;
    }
    const n = se(t.sampleTimingEntries), a = ee(t.sampleToChunk, t.chunkOffsets.length - 1, (c) => c.startChunkIndex), s = t.sampleToChunk[a];
    if (t.sampleCount = Math.min(t.sampleCount, n ? n.startIndex + n.count : 0, s ? s.startSampleIndex + (t.chunkOffsets.length - s.startChunkIndex) * s.samplesPerChunk : 0), ia(t.sampleTimingEntries, t.sampleCount), ia(t.sampleCompositionTimeOffsets, t.sampleCount), e.info?.type === "audio" && e.info.codec && Te.includes(e.info.codec) && t.sampleCompositionTimeOffsets.length === 0 && t.sampleTimingEntries.length > 0) {
      y(e.info?.type === "audio");
      const c = Le(e.info.codec), l = [], u = [];
      for (let d = 0; d < t.sampleToChunk.length; d++) {
        const f = t.sampleToChunk[d], m = t.sampleToChunk[d + 1], p = Math.min(m ? m.startChunkIndex : 1 / 0, t.chunkOffsets.length) - f.startChunkIndex, h = u.length;
        for (let g = 0; g < p; g++) {
          const w = f.startSampleIndex + g * f.samplesPerChunk, S = w + f.samplesPerChunk, x = ee(t.sampleTimingEntries, w, (z) => z.startIndex), C = t.sampleTimingEntries[x], b = ee(t.sampleTimingEntries, S, (z) => z.startIndex), k = t.sampleTimingEntries[b], P = C.startDecodeTimestamp + (w - C.startIndex) * C.delta, E = k.startDecodeTimestamp + (S - k.startIndex) * k.delta - P, v = se(l);
          v && v.delta === E ? v.count++ : l.push({
            startIndex: u.length,
            startDecodeTimestamp: P,
            count: 1,
            delta: E
          });
          const B = Math.round(E * e.info.sampleRate / e.timescale) * c.sampleSize * e.info.numberOfChannels;
          u.push(B);
        }
        f.startSampleIndex = h, f.samplesPerChunk = 1;
      }
      t.sampleTimingEntries = l, t.sampleSizes = u, t.sampleCount = u.length;
    }
    if (t.sampleCompositionTimeOffsets.length > 0) {
      const c = t.sampleCompositionTimeOffsets, l = se(c), u = l.startIndex + l.count;
      u < t.sampleCount && c.push({
        startIndex: u,
        count: t.sampleCount - u,
        offset: 0,
        startTimestamp: -1,
        lastTimestamp: -1,
        maxLastTimestamp: -1
      });
      const d = c.filter((g) => g.count > 0), f = t.sampleTimingEntries;
      let m = 0;
      const p = (g) => {
        for (; m + 1 < f.length && f[m + 1].startIndex <= g; )
          m++;
        const w = f[m];
        return w.startDecodeTimestamp + (g - w.startIndex) * w.delta;
      };
      for (const g of d) {
        const w = g.startIndex + g.count - 1;
        g.startTimestamp = p(g.startIndex) + g.offset, g.lastTimestamp = p(w) + g.offset;
      }
      d.sort((g, w) => g.startTimestamp - w.startTimestamp || g.startIndex - w.startIndex);
      let h = -1 / 0;
      for (const g of d)
        h = Math.max(h, g.lastTimestamp), g.maxLastTimestamp = h;
      t.sortedCompositionTimeOffsets = d;
    }
    if (t.sampleSizes.length > 1) {
      t.cumulativeSampleSizes = [0];
      for (let c = 0; c < t.sampleSizes.length; c++)
        t.cumulativeSampleSizes.push(t.cumulativeSampleSizes[c] + t.sampleSizes[c]);
    }
    return t;
  }
  readFragment(e) {
    if (this.lastReadFragment?.moofOffset === e)
      return this.lastReadFragment.promise;
    const t = (async () => {
      let i = this.reader.requestSliceRange(e, st, _t);
      M(i) && (i = await i), y(i);
      const n = xt(i);
      y(n?.name === "moof");
      let a = this.reader.requestSlice(e, n.totalSize);
      if (M(a) && (a = await a), !a)
        return null;
      this.traverseBox(a);
      const s = this.currentFragment;
      y(s && s.moofOffset === e), this.currentFragment = null, this.fragmentSummaries.set(e, {
        moofSize: s.moofSize,
        trackIds: new Set(s.trackData.keys())
      });
      for (const [, o] of s.trackData) {
        const c = o.track, { fragmentPositionCache: l } = c;
        if (!o.startTimestampIsFinal) {
          const m = ns(c.fragmentLookupTable, s.moofOffset, (g) => g.moofOffset), p = c.fragmentLookupTable[m];
          if (p && o.trunSampleCounts.length >= p.trunNumber && o.trunSampleCounts[p.trunNumber - 1] >= p.sampleNumber) {
            let g = 0;
            for (let x = 1; x < p.trunNumber; x++)
              g += o.trunSampleCounts[x - 1];
            g += p.sampleNumber - 1;
            const w = o.samples[g];
            y(w);
            const S = p.timestamp - w.presentationTimestamp;
            oi(o, S);
          } else {
            const g = ee(l, s.moofOffset - 1, (w) => w.moofOffset);
            if (g !== -1) {
              const w = l[g];
              oi(o, w.endDecodeTimestamp);
            } else {
              const w = se(this.getSampleTableForTrack(c).sampleTimingEntries);
              if (w) {
                const { startDecodeTimestamp: S, count: x, delta: C } = w;
                oi(o, S + x * C);
              }
            }
          }
          o.startTimestampIsFinal = !0;
        }
        const u = ee(l, o.startTimestamp, (m) => m.startTimestamp), d = l[u], f = l[u + 1];
        if ((!d || d.moofOffset < s.moofOffset) && (!f || f.moofOffset > s.moofOffset) && l.splice(u + 1, 0, {
          moofOffset: s.moofOffset,
          startTimestamp: o.startTimestamp,
          endDecodeTimestamp: o.endDecodeTimestamp,
          hasKeyFrame: o.firstKeyFrameTimestamp !== null
        }), o.encryptionAuxInfo && c.encryptionInfo) {
          const m = await Po(this.reader, c.encryptionInfo, o.encryptionAuxInfo);
          for (let p = 0; p < Math.min(o.samples.length, m.length); p++) {
            const h = m[p];
            o.samples[p].encryption = h;
          }
        }
      }
      return s;
    })();
    return this.lastReadFragment = {
      moofOffset: e,
      promise: t
    }, t.catch(() => {
      this.lastReadFragment?.promise === t && (this.lastReadFragment = null);
    }), t;
  }
  readContiguousBoxes(e) {
    if (this.boxNestingDepth === Dl)
      throw new Error("Invalid file: boxes are nested too deeply.");
    const t = e.filePos;
    this.boxNestingDepth++;
    try {
      for (; e.filePos - t <= e.length - st && this.traverseBox(e); )
        ;
    } finally {
      this.boxNestingDepth--;
    }
  }
  // eslint-disable-next-line @stylistic/generator-star-spacing
  *iterateContiguousBoxes(e) {
    const t = e.filePos;
    for (; e.filePos - t <= e.length - st; ) {
      const i = e.filePos, n = xt(e);
      if (!n)
        break;
      yield { boxInfo: n, slice: e }, e.filePos = i + n.totalSize;
    }
  }
  traverseBox(e) {
    const t = e.filePos, i = xt(e);
    if (!i)
      return !1;
    const n = e.filePos, a = t + i.totalSize;
    switch (i.name) {
      case "mdia":
      case "minf":
      case "dinf":
      case "mfra":
      case "edts":
      case "sinf":
      case "schi":
        this.readContiguousBoxes(e.slice(n, i.contentSize));
        break;
      case "mvhd":
        {
          const s = W(e);
          e.skip(3);
          let o;
          if (s === 1 ? (o = Ae(e), e.skip(8), this.movieTimescale = F(e), this.movieDurationInTimescale = Ae(e)) : (o = F(e), e.skip(4), this.movieTimescale = F(e), this.movieDurationInTimescale = F(e)), o !== 0 && (this.metadataTags.creationTime = new Date(1e3 * (o - go))), this.movieTimescale === 0)
            throw new Error("Invalid mvhd box: timescale must not be 0.");
          e.skip(16), this.movieMatrix = ta(e);
        }
        break;
      case "trak":
        {
          if (this.currentFragment || this.currentTrack)
            break;
          const s = {
            id: -1,
            demuxer: this,
            trackBacking: null,
            disposition: {
              ...Ri,
              primary: !1
            },
            info: null,
            timescale: -1,
            durationInMovieTimescale: -1,
            durationInMediaTimescale: -1,
            matrix: Dr,
            internalCodecId: null,
            name: null,
            languageCode: It,
            sampleTableByteOffset: -1,
            sampleTable: null,
            fragmentLookupTable: [],
            fragmentPositionCache: [],
            editListPreviousSegmentDurations: 0,
            timestampOffset: 0,
            encryptionInfo: null,
            encryptionAuxInfo: null,
            frmaCodecString: null,
            maxBitrate: null,
            avgBitrate: null
          };
          if (this.currentTrack = s, this.readContiguousBoxes(e.slice(n, i.contentSize)), s.id !== -1 && s.timescale !== -1 && s.info !== null && s.sampleTableByteOffset !== -1) {
            if (s.info.type === "video" && s.info.width !== -1) {
              const o = s;
              s.trackBacking = new Js(o), this.tracks.push(s), this.idToTrack.set(s.id, s);
            } else if (s.info.type === "audio" && s.info.numberOfChannels !== -1) {
              const o = s;
              s.trackBacking = new ea(o), this.tracks.push(s), this.idToTrack.set(s.id, s);
            }
          }
          this.currentTrack = null;
        }
        break;
      case "tkhd":
        {
          const s = this.currentTrack;
          if (!s || this.currentFragment)
            break;
          const o = W(e), l = !!(Tt(e) & 1);
          if (s.disposition.default = l, o === 0)
            e.skip(8), s.id = F(e), e.skip(4), s.durationInMovieTimescale = F(e);
          else if (o === 1)
            e.skip(16), s.id = F(e), e.skip(4), s.durationInMovieTimescale = Ae(e);
          else
            throw new Error(`Incorrect track header version ${o}.`);
          e.skip(16);
          const u = ta(e);
          s.matrix = dr(u, this.movieMatrix);
        }
        break;
      case "elst":
        {
          const s = this.currentTrack;
          if (!s)
            break;
          const o = W(e);
          e.skip(3);
          let c = !1, l = 0;
          const u = F(e);
          for (let d = 0; d < u; d++) {
            const f = o === 1 ? Ae(e) : F(e), m = o === 1 ? pd(e) : qt(e), p = Nt(e);
            if (c) {
              N._warn("Unsupported edit list: multiple edits are not currently supported. Only using first edit.");
              break;
            }
            if (m === -1) {
              l += f;
              continue;
            }
            if (p !== 1) {
              N._warn("Unsupported edit list entry: media rate must be 1.");
              break;
            }
            s.editListPreviousSegmentDurations = l, s.timestampOffset = m, c = !0;
          }
        }
        break;
      case "mdhd":
        {
          const s = this.currentTrack;
          if (!s)
            break;
          const o = W(e);
          if (e.skip(3), o === 0 ? (e.skip(8), s.timescale = F(e), s.durationInMediaTimescale = F(e)) : o === 1 && (e.skip(16), s.timescale = F(e), s.durationInMediaTimescale = Ae(e)), s.durationInMediaTimescale === 2 ** (o === 1 ? 64 : 32) - 1 && (s.durationInMediaTimescale = -1), s.timescale === 0)
            throw new Error("Invalid mdhd box: timescale must not be 0.");
          let c = he(e);
          if (c > 0) {
            s.languageCode = "";
            for (let l = 0; l < 3; l++)
              s.languageCode = String.fromCharCode(96 + (c & 31)) + s.languageCode, c >>= 5;
            Wr(s.languageCode) || (s.languageCode = It);
          }
        }
        break;
      case "hdlr":
        {
          const s = this.currentTrack;
          if (!s)
            break;
          e.skip(8);
          const o = Ke(e, 4);
          o === "vide" ? s.info = {
            type: "video",
            width: -1,
            height: -1,
            squarePixelWidth: -1,
            squarePixelHeight: -1,
            codec: null,
            codecDescription: null,
            colorSpace: { ...oo },
            avcType: null,
            avcCodecInfo: null,
            hevcType: null,
            hevcCodecInfo: null,
            vp9CodecInfo: null,
            av1CodecInfo: null,
            proresCodecInfo: null,
            proresFormat: null
          } : o === "soun" && (s.info = {
            type: "audio",
            numberOfChannels: -1,
            sampleRate: -1,
            codec: null,
            codecDescription: null,
            aacCodecInfo: null,
            dtsFormat: null,
            pcmLittleEndian: !1,
            pcmSampleSize: null
          });
        }
        break;
      case "stbl":
        {
          const s = this.currentTrack;
          if (!s)
            break;
          s.sampleTableByteOffset = t, this.readContiguousBoxes(e.slice(n, i.contentSize));
        }
        break;
      case "stsd":
        {
          const s = this.currentTrack;
          if (!s || s.info === null || s.sampleTable)
            break;
          const o = W(e);
          e.skip(3);
          const c = F(e);
          for (let l = 0; l < c; l++) {
            const u = e.filePos, d = xt(e);
            if (!d)
              break;
            s.internalCodecId = d.name;
            const f = d.name.toLowerCase();
            if (s.info.type === "video") {
              e.skip(24), s.info.width = he(e), s.info.height = he(e), s.info.squarePixelWidth = s.info.width, s.info.squarePixelHeight = s.info.height, e.skip(50), s.frmaCodecString = null, this.readContiguousBoxes(e.slice(e.filePos, u + d.totalSize - e.filePos));
              const m = f === "encv" ? s.frmaCodecString : f;
              s.frmaCodecString = null, m === "avc1" || m === "avc3" || m === "aivx" || m === "xalg" || m === "avlg" ? (s.info.codec = "avc", s.info.avcType = m === "avc3" || m === "aivx" ? 3 : 1) : m === "hvc1" || m === "hev1" ? (s.info.codec = "hevc", s.info.hevcType = m) : m === "vp08" ? s.info.codec = "vp8" : m === "vp09" ? s.info.codec = "vp9" : m === "av01" ? s.info.codec = "av1" : Qt.includes(f) ? (s.info.codec = "prores", s.info.proresFormat = f) : m === null ? N._warn("Unknown encrypted video codec due to missing frma box.") : N._warn(`Unsupported video codec (sample entry type '${d.name}').`);
            } else {
              e.skip(8);
              const m = he(e);
              e.skip(6);
              let p = he(e), h = he(e);
              e.skip(4);
              let g = F(e) / 65536, w = null;
              o === 0 && m > 0 && (m === 1 ? (e.skip(4), h = 8 * F(e), e.skip(8)) : m === 2 && (e.skip(4), g = lc(e), p = F(e), e.skip(4), h = F(e), w = F(e), e.skip(8))), s.info.numberOfChannels = p, s.info.sampleRate = g || s.timescale, s.frmaCodecString = null, this.readContiguousBoxes(e.slice(e.filePos, u + d.totalSize - e.filePos));
              const S = f === "enca" ? s.frmaCodecString : f;
              if (s.frmaCodecString = null, S !== "mp4a") if (S === ".mp3")
                s.info.codec = "mp3";
              else if (S === "opus")
                s.info.codec = "opus", s.info.sampleRate = zt;
              else if (S === "flac")
                s.info.codec = "flac";
              else if (S === "ulaw")
                s.info.codec = "ulaw";
              else if (S === "alaw")
                s.info.codec = "alaw";
              else if (S === "ac-3")
                s.info.codec = "ac3";
              else if (S === "ec-3")
                s.info.codec = "eac3";
              else if (Ii.includes(S))
                s.info.codec = "dts", s.info.dtsFormat = S;
              else if (S === "mlpa")
                s.info.codec = "truehd";
              else if (S === "twos")
                h === 8 ? s.info.codec = "pcm-s8" : h === 16 ? s.info.codec = s.info.pcmLittleEndian ? "pcm-s16" : "pcm-s16be" : (N._warn(`Unsupported sample size ${h} for codec 'twos'.`), s.info.codec = null);
              else if (S === "sowt")
                h === 8 ? s.info.codec = "pcm-s8" : h === 16 ? s.info.codec = "pcm-s16" : (N._warn(`Unsupported sample size ${h} for codec 'sowt'.`), s.info.codec = null);
              else if (S === "raw ")
                s.info.codec = "pcm-u8";
              else if (S === "in24")
                s.info.codec = s.info.pcmLittleEndian ? "pcm-s24" : "pcm-s24be";
              else if (S === "in32")
                s.info.codec = s.info.pcmLittleEndian ? "pcm-s32" : "pcm-s32be";
              else if (S === "fl32")
                s.info.codec = s.info.pcmLittleEndian ? "pcm-f32" : "pcm-f32be";
              else if (S === "fl64")
                s.info.codec = s.info.pcmLittleEndian ? "pcm-f64" : "pcm-f64be";
              else if (S === "ipcm") {
                const x = s.info.pcmSampleSize;
                s.info.pcmLittleEndian ? x === 16 ? s.info.codec = "pcm-s16" : x === 24 ? s.info.codec = "pcm-s24" : x === 32 ? s.info.codec = "pcm-s32" : (N._warn(`Invalid ipcm sample size ${x}.`), s.info.codec = null) : x === 16 ? s.info.codec = "pcm-s16be" : x === 24 ? s.info.codec = "pcm-s24be" : x === 32 ? s.info.codec = "pcm-s32be" : (N._warn(`Invalid ipcm sample size ${x}.`), s.info.codec = null);
              } else if (S === "fpcm") {
                const x = s.info.pcmSampleSize;
                s.info.pcmLittleEndian ? x === 32 ? s.info.codec = "pcm-f32" : x === 64 ? s.info.codec = "pcm-f64" : (N._warn(`Invalid fpcm sample size ${x}.`), s.info.codec = null) : x === 32 ? s.info.codec = "pcm-f32be" : x === 64 ? s.info.codec = "pcm-f64be" : (N._warn(`Invalid fpcm sample size ${x}.`), s.info.codec = null);
              } else if (S === "lpcm" && w !== null) {
                const x = h + 7 >> 3, C = !!(w & 1), b = !!(w & 2), k = w & 4 ? -1 : 0;
                h > 0 && h <= 64 && (C ? h === 32 ? s.info.codec = b ? "pcm-f32be" : "pcm-f32" : h === 64 && (s.info.codec = b ? "pcm-f64be" : "pcm-f64") : k & 1 << x - 1 ? x === 1 ? s.info.codec = "pcm-s8" : x === 2 ? s.info.codec = b ? "pcm-s16be" : "pcm-s16" : x === 3 ? s.info.codec = b ? "pcm-s24be" : "pcm-s24" : x === 4 && (s.info.codec = b ? "pcm-s32be" : "pcm-s32") : x === 1 && (s.info.codec = "pcm-u8")), s.info.codec === null && N._warn("Unsupported PCM format.");
              } else S === null ? N._warn("Unknown encrypted audio codec due to missing frma box.") : N._warn(`Unsupported audio codec (sample entry type '${d.name}').`);
            }
            e.filePos = u + d.totalSize;
          }
        }
        break;
      case "frma":
        {
          const s = this.currentTrack;
          if (!s)
            break;
          const c = Ke(e, 4).toLowerCase();
          s.frmaCodecString = c;
        }
        break;
      case "schm":
        {
          const s = this.currentTrack;
          if (!s)
            break;
          e.skip(4);
          const o = Ke(e, 4);
          o === "cenc" || o === "cens" || o === "cbcs" ? s.encryptionInfo = {
            scheme: o,
            defaultKid: null,
            defaultIsProtected: null,
            defaultPerSampleIvSize: null,
            defaultConstantIv: null,
            defaultCryptByteBlock: null,
            defaultSkipByteBlock: null
          } : N._warn(`Unsupported encryption scheme '${o}'.`);
        }
        break;
      case "tenc":
        {
          const s = this.currentTrack;
          if (!s || !s.encryptionInfo)
            break;
          const o = W(e);
          e.skip(3), e.skip(1);
          const c = W(e);
          if (o > 0 ? (s.encryptionInfo.defaultCryptByteBlock = c >> 4, s.encryptionInfo.defaultSkipByteBlock = c & 15) : (s.encryptionInfo.defaultCryptByteBlock = 0, s.encryptionInfo.defaultSkipByteBlock = 0), s.encryptionInfo.defaultIsProtected = W(e) !== 0, s.encryptionInfo.defaultPerSampleIvSize = W(e), s.encryptionInfo.defaultKid = Or(K(e, 16)), s.encryptionInfo.defaultPerSampleIvSize > 16)
            throw new Error("Invalid tenc box: IV size must not exceed 16 bytes.");
          if (s.encryptionInfo.defaultIsProtected && s.encryptionInfo.defaultPerSampleIvSize === 0) {
            const l = W(e);
            if (l > 16)
              throw new Error("Invalid tenc box: IV size must not exceed 16 bytes.");
            const u = new Uint8Array(16);
            u.set(K(e, l), 0), s.encryptionInfo.defaultConstantIv = u;
          }
        }
        break;
      case "avcC":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "video" || i.contentSize === 0)
            break;
          s.info.codecDescription = K(e, i.contentSize);
          const o = Wi(s.info.codecDescription)?.sequenceParameterSets[0], c = o && $t(o);
          c && ra(s, c.pixelAspectRatio);
        }
        break;
      case "hvcC":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "video" || i.contentSize === 0)
            break;
          s.info.codecDescription = K(e, i.contentSize);
          const o = mc(s.info.codecDescription)?.arrays.find((l) => l.nalUnitType === oe.SPS_NUT)?.nalUnits[0], c = o && Vi(o);
          c && ra(s, c.pixelAspectRatio);
        }
        break;
      case "vpcC":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "video")
            break;
          e.skip(4);
          const o = W(e), c = W(e), l = W(e), u = l >> 4, d = l >> 1 & 7, f = l & 1, m = W(e), p = W(e), h = W(e);
          s.info.vp9CodecInfo = {
            profile: o,
            level: c,
            bitDepth: u,
            chromaSubsampling: d,
            videoFullRangeFlag: f,
            colourPrimaries: m,
            transferCharacteristics: p,
            matrixCoefficients: h
          };
        }
        break;
      case "av1C":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "video")
            break;
          e.skip(1);
          const o = W(e), c = o >> 5, l = o & 31, u = W(e), d = u >> 7, f = u >> 6 & 1, m = u >> 5 & 1, p = u >> 4 & 1, h = u >> 3 & 1, g = u >> 2 & 1, w = u & 3, S = c === 2 && f ? m ? 12 : 10 : f ? 10 : 8;
          e.skip(1);
          const x = K(e, i.contentSize - 4), C = Kr(x);
          s.info.av1CodecInfo = {
            profile: c,
            level: l,
            tier: d,
            bitDepth: S,
            monochrome: p,
            chromaSubsamplingX: h,
            chromaSubsamplingY: g,
            chromaSamplePosition: w,
            videoFullRangeFlag: C?.videoFullRangeFlag ?? 0,
            colourPrimaries: C?.colourPrimaries ?? 2,
            transferCharacteristics: C?.transferCharacteristics ?? 2,
            matrixCoefficients: C?.matrixCoefficients ?? 2
          };
        }
        break;
      case "colr":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "video")
            break;
          const o = Ke(e, 4);
          if (o !== "nclx" && o !== "nclc")
            break;
          const c = he(e), l = he(e), u = he(e);
          let d;
          o === "nclx" && (d = !!(W(e) & 128)), s.info.colorSpace = {
            primaries: ft[c],
            transfer: ht[l],
            matrix: mt[u],
            fullRange: d
          };
        }
        break;
      case "pasp":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "video")
            break;
          const o = F(e), c = F(e);
          o > 0 && c > 0 && (s.info.squarePixelWidth = s.info.width, s.info.squarePixelHeight = s.info.height, o > c ? s.info.squarePixelWidth = Math.round(s.info.width * o / c) : s.info.squarePixelHeight = Math.round(s.info.height * c / o));
        }
        break;
      case "btrt":
        {
          const s = this.currentTrack;
          if (!s)
            break;
          e.skip(4);
          const o = F(e), c = F(e);
          s.maxBitrate = o > 0 ? o : null, s.avgBitrate = c > 0 ? c : null;
        }
        break;
      case "wave":
        this.readContiguousBoxes(e.slice(n, i.contentSize));
        break;
      case "esds":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "audio")
            break;
          e.skip(4);
          const { objectTypeIndication: o, decoderSpecificInfo: c } = wo(e);
          if (o === 64 || o === 103 ? (s.info.codec = "aac", s.info.aacCodecInfo = {
            isMpeg2: o === 103,
            objectType: null
          }) : o === 105 || o === 107 ? s.info.codec = "mp3" : o === 221 ? s.info.codec = "vorbis" : o === 169 ? s.info.codec = "dts" : N._warn(`Unsupported audio codec (objectTypeIndication ${o}) - discarding track.`), c && (s.info.codecDescription = c, s.info.codec === "aac")) {
            const l = Gt(s.info.codecDescription);
            l.outputNumberOfChannels !== null && (s.info.numberOfChannels = l.outputNumberOfChannels), l.outputSampleRate !== null && (s.info.sampleRate = l.outputSampleRate);
          }
        }
        break;
      case "enda":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "audio")
            break;
          s.info.pcmLittleEndian = !!(he(e) & 255);
        }
        break;
      case "pcmC":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "audio")
            break;
          e.skip(4);
          const o = W(e);
          s.info.pcmLittleEndian = !!(o & 1), s.info.pcmSampleSize = W(e);
        }
        break;
      case "srat":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "audio")
            break;
          e.skip(4), s.info.sampleRate = F(e);
        }
        break;
      case "dOps":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "audio")
            break;
          e.skip(1);
          const o = W(e), c = he(e), l = F(e), u = $n(e), d = W(e), f = d !== 0 ? K(e, i.contentSize - 11) : new Uint8Array(0), m = new Uint8Array(19 + f.byteLength), p = new DataView(m.buffer);
          p.setUint32(0, 1332770163, !1), p.setUint32(4, 1214603620, !1), p.setUint8(8, 1), p.setUint8(9, o), p.setUint16(10, c, !0), p.setUint32(12, l, !0), p.setInt16(16, u, !0), p.setUint8(18, d), m.set(f, 19), s.info.codecDescription = m, s.info.numberOfChannels = o;
        }
        break;
      case "dfLa":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "audio")
            break;
          e.skip(4);
          const o = 127, c = 128, l = e.filePos;
          for (; e.filePos < a; ) {
            const p = W(e), h = Tt(e);
            if ((p & o) === Kn.STREAMINFO) {
              e.skip(10);
              const w = F(e), S = w >>> 12, x = (w >> 9 & 7) + 1;
              s.info.sampleRate = S, s.info.numberOfChannels = x, e.skip(20);
            } else
              e.skip(h);
            if (p & c)
              break;
          }
          const u = e.filePos;
          e.filePos = l;
          const d = K(e, u - l), f = new Uint8Array(4 + d.byteLength);
          new DataView(f.buffer).setUint32(0, 1716281667, !1), f.set(d, 4), s.info.codecDescription = f;
        }
        break;
      case "dac3":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "audio")
            break;
          const o = K(e, 3), c = new Q(o), l = c.readBits(2);
          c.skipBits(8);
          const u = c.readBits(3), d = c.readBits(1);
          l < 3 && (s.info.sampleRate = hr[l]), s.info.numberOfChannels = _s[u] + d;
        }
        break;
      case "dec3":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "audio")
            break;
          const o = K(e, i.contentSize), c = Md(o);
          if (!c) {
            N._warn("Invalid dec3 box contents, ignoring.");
            break;
          }
          const l = Sc(c);
          l !== null && (s.info.sampleRate = l), s.info.numberOfChannels = xc(c);
        }
        break;
      case "ddts":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "audio")
            break;
          const o = K(e, Math.min(i.contentSize, Is)), c = $d(o);
          if (!c) {
            N._warn("Invalid ddts box contents, ignoring.");
            break;
          }
          s.info.sampleRate = c.sampleRate, c.numberOfChannels !== null && (s.info.numberOfChannels = c.numberOfChannels);
        }
        break;
      case "dmlp":
        {
          const s = this.currentTrack;
          if (!s || s.info?.type !== "audio")
            break;
          const o = F(e), c = o >>> 28;
          if (c === 15) {
            N._warn("Invalid dmlp box contents, ignoring.");
            break;
          }
          s.info.sampleRate = (c & 8 ? 44100 : 48e3) << (c & 7);
          const l = o >>> 15 & 31, d = o & 8191 || l;
          let f = 0;
          for (let m = 0; m < Zs.length; m++)
            d & 1 << m && (f += Zs[m]);
          s.info.numberOfChannels = f;
        }
        break;
      case "stts":
        {
          const s = this.currentTrack;
          if (!s || !s.sampleTable)
            break;
          e.skip(4);
          const o = F(e);
          let c = 0, l = 0;
          for (let u = 0; u < o; u++) {
            const d = F(e), f = F(e);
            s.sampleTable.sampleTimingEntries.push({
              startIndex: c,
              startDecodeTimestamp: l,
              count: d,
              delta: f
            }), c += d, l += d * f;
          }
        }
        break;
      case "ctts":
        {
          const s = this.currentTrack;
          if (!s || !s.sampleTable)
            break;
          e.skip(4);
          const o = F(e);
          let c = 0;
          for (let l = 0; l < o; l++) {
            const u = F(e), d = qt(e);
            s.sampleTable.sampleCompositionTimeOffsets.push({
              startIndex: c,
              count: u,
              offset: d,
              startTimestamp: -1,
              lastTimestamp: -1,
              maxLastTimestamp: -1
            }), c += u;
          }
        }
        break;
      case "stsz":
        {
          const s = this.currentTrack;
          if (!s || !s.sampleTable)
            break;
          e.skip(4);
          const o = F(e), c = F(e);
          if (o === 0)
            for (let l = 0; l < c; l++) {
              const u = F(e);
              s.sampleTable.sampleSizes.push(u);
            }
          else
            s.sampleTable.sampleSizes.push(o);
          s.sampleTable.sampleCount = c;
        }
        break;
      case "stz2":
        {
          const s = this.currentTrack;
          if (!s || !s.sampleTable)
            break;
          e.skip(4), e.skip(3);
          const o = W(e), c = F(e);
          if (o !== 4 && o !== 8 && o !== 16)
            throw new Error(`Invalid stz2 box: unsupported field size ${o}.`);
          const l = K(e, Math.ceil(c * o / 8)), u = new Q(l);
          for (let d = 0; d < c; d++) {
            const f = u.readBits(o);
            s.sampleTable.sampleSizes.push(f);
          }
          s.sampleTable.sampleCount = c;
        }
        break;
      case "stss":
        {
          const s = this.currentTrack;
          if (!s || !s.sampleTable)
            break;
          e.skip(4), s.sampleTable.keySampleIndices = [];
          const o = F(e);
          for (let c = 0; c < o; c++) {
            const l = F(e) - 1;
            s.sampleTable.keySampleIndices.push(l);
          }
          s.sampleTable.keySampleIndices.sort((c, l) => c - l), s.sampleTable.keySampleIndices[0] !== 0 && s.sampleTable.keySampleIndices.unshift(0);
        }
        break;
      case "stsc":
        {
          const s = this.currentTrack;
          if (!s || !s.sampleTable)
            break;
          e.skip(4);
          const o = F(e);
          let c = 0;
          for (let u = 0; u < o; u++) {
            const d = F(e) - 1, f = F(e), m = F(e), p = se(s.sampleTable.sampleToChunk);
            if (p && d <= p.startChunkIndex) {
              c++;
              continue;
            }
            s.sampleTable.sampleToChunk.push({
              startSampleIndex: -1,
              startChunkIndex: d,
              samplesPerChunk: f,
              sampleDescriptionIndex: m
            });
          }
          c > 0 && N._warn(`Skipped ${c} invalid stsc entries whose chunk indices weren't strictly increasing.`);
          let l = 0;
          for (let u = 0; u < s.sampleTable.sampleToChunk.length; u++)
            if (s.sampleTable.sampleToChunk[u].startSampleIndex = l, u < s.sampleTable.sampleToChunk.length - 1) {
              const f = s.sampleTable.sampleToChunk[u + 1].startChunkIndex - s.sampleTable.sampleToChunk[u].startChunkIndex;
              l += f * s.sampleTable.sampleToChunk[u].samplesPerChunk;
            }
        }
        break;
      case "stco":
        {
          const s = this.currentTrack;
          if (!s || !s.sampleTable)
            break;
          e.skip(4);
          const o = F(e);
          for (let c = 0; c < o; c++) {
            const l = F(e);
            s.sampleTable.chunkOffsets.push(l);
          }
        }
        break;
      case "co64":
        {
          const s = this.currentTrack;
          if (!s || !s.sampleTable)
            break;
          e.skip(4);
          const o = F(e);
          for (let c = 0; c < o; c++) {
            const l = Ae(e);
            s.sampleTable.chunkOffsets.push(l);
          }
        }
        break;
      case "mvex":
        this.isFragmented = !0, this.readContiguousBoxes(e.slice(n, i.contentSize));
        break;
      case "mehd":
        {
          const s = W(e);
          e.skip(3);
          const o = s === 1 ? Ae(e) : F(e);
          this.movieDurationInTimescale = o;
        }
        break;
      case "trex":
        {
          e.skip(4);
          const s = F(e), o = F(e), c = F(e), l = F(e), u = F(e);
          this.fragmentTrackDefaults.set(s, {
            trackId: s,
            defaultSampleDescriptionIndex: o,
            defaultSampleDuration: c,
            defaultSampleSize: l,
            defaultSampleFlags: u
          });
        }
        break;
      case "tfra":
        {
          const s = W(e);
          e.skip(3);
          const o = F(e), c = this.idToTrack.get(o);
          if (!c)
            break;
          const l = F(e), u = (l & 48) >> 4, d = (l & 12) >> 2, f = l & 3, m = [W, he, Tt, F], p = m[u], h = m[d], g = m[f], w = F(e);
          for (let S = 0; S < w; S++) {
            const x = s === 1 ? Ae(e) : F(e), C = s === 1 ? Ae(e) : F(e);
            p(e);
            const b = h(e), k = g(e);
            b >= 1 && k >= 1 && c.fragmentLookupTable.push({
              timestamp: x,
              moofOffset: C,
              trunNumber: b,
              sampleNumber: k
            });
          }
        }
        break;
      case "moof":
        {
          if (this.currentFragment)
            break;
          this.currentFragment = {
            moofOffset: t,
            moofSize: i.totalSize,
            implicitBaseDataOffset: t,
            trackData: /* @__PURE__ */ new Map(),
            psshBoxes: [],
            sampleCount: 0
          };
          try {
            this.readContiguousBoxes(e.slice(n, i.contentSize));
          } catch (s) {
            throw this.currentFragment = null, s;
          } finally {
            this.currentTrack = null, this.currentFragmentTrackState = null;
          }
        }
        break;
      case "traf":
        {
          if (!this.currentFragment || this.isReadingTraf)
            break;
          this.isReadingTraf = !0;
          try {
            this.readContiguousBoxes(e.slice(n, i.contentSize));
          } finally {
            this.isReadingTraf = !1;
          }
          const s = this.currentFragmentTrackState;
          if (this.currentFragmentTrackState = null, this.currentTrack) {
            y(s);
            const o = this.currentFragment.trackData.get(this.currentTrack.id);
            e: if (o) {
              if (o.samples.length === 0) {
                this.currentFragment.trackData.delete(this.currentTrack.id);
                break e;
              }
              o.presentationTimestamps = o.samples.map((u, d) => ({ presentationTimestamp: u.presentationTimestamp, sampleIndex: d })).sort((u, d) => u.presentationTimestamp - d.presentationTimestamp);
              for (let u = 0; u < o.presentationTimestamps.length; u++) {
                const d = o.presentationTimestamps[u], f = o.samples[d.sampleIndex];
                if (o.firstKeyFrameTimestamp === null && f.isKeyFrame && (o.firstKeyFrameTimestamp = f.presentationTimestamp), u < o.presentationTimestamps.length - 1) {
                  const p = o.presentationTimestamps[u + 1].presentationTimestamp - d.presentationTimestamp;
                  f.duration = p;
                }
              }
              const c = o.samples[o.presentationTimestamps[0].sampleIndex], l = o.samples[se(o.presentationTimestamps).sampleIndex];
              o.startTimestamp = c.presentationTimestamp, o.endTimestamp = l.presentationTimestamp + l.duration, o.endDecodeTimestamp = s.currentTimestamp, s.startTimestamp !== null && (oi(o, s.startTimestamp), o.startTimestampIsFinal = !0), s.encryptionAuxInfo && !o.samples[0].encryption && (o.encryptionAuxInfo = s.encryptionAuxInfo);
            }
            this.currentTrack = null;
          }
        }
        break;
      case "pssh":
        {
          if (this.input._formatOptions.isobmff?._suppressPsshParsing)
            break;
          const s = Fl(K(e, i.contentSize));
          this.currentFragment ? this.currentFragment.psshBoxes.push(s) : this.currentTrack || this.psshBoxes.push(s);
        }
        break;
      case "tfhd":
        {
          if (!this.currentFragment || !this.isReadingTraf || this.currentFragmentTrackState)
            break;
          e.skip(1);
          const s = Tt(e), o = !!(s & 1), c = !!(s & 2), l = !!(s & 8), u = !!(s & 16), d = !!(s & 32), f = !!(s & 65536), m = !!(s & 131072), p = F(e), h = this.fragmentTrackDefaults.get(p), g = {
            baseDataOffset: this.currentFragment.implicitBaseDataOffset,
            sampleDescriptionIndex: h?.defaultSampleDescriptionIndex ?? null,
            defaultSampleDuration: h?.defaultSampleDuration ?? null,
            defaultSampleSize: h?.defaultSampleSize ?? null,
            defaultSampleFlags: h?.defaultSampleFlags ?? null,
            startTimestamp: null,
            encryptionAuxInfo: null,
            currentOffset: null,
            currentTimestamp: 0
          };
          this.currentFragmentTrackState = g, o ? g.baseDataOffset = Ae(e) : m && (g.baseDataOffset = this.currentFragment.moofOffset), c && (g.sampleDescriptionIndex = F(e)), l && (g.defaultSampleDuration = F(e)), u && (g.defaultSampleSize = F(e)), d && (g.defaultSampleFlags = F(e)), f && (g.defaultSampleDuration = 0);
          const w = this.idToTrack.get(p);
          if (!w)
            break;
          if (this.currentFragment.trackData.has(p)) {
            N._warn(`Multiple traf boxes for track ${p} in the same moof box; ignoring the samples of all but the first.`);
            break;
          }
          this.currentTrack = w;
        }
        break;
      case "tfdt":
        {
          if (!this.currentFragmentTrackState)
            break;
          const s = W(e);
          e.skip(3);
          const o = s === 0 ? F(e) : Ae(e);
          this.currentFragmentTrackState.startTimestamp = o;
        }
        break;
      case "trun":
        {
          const s = this.currentFragmentTrackState;
          if (!s || !this.currentFragment)
            break;
          const o = this.currentTrack;
          e.skip(1);
          const c = Tt(e), l = !!(c & 1), u = !!(c & 4), d = !!(c & 256), f = !!(c & 512), m = !!(c & 1024), p = !!(c & 2048), h = F(e), { defaultSampleDuration: g, defaultSampleSize: w, defaultSampleFlags: S } = s;
          if (h > 0 && (!d && g === null || !f && w === null || !m && S === null))
            throw new Error("Invalid trun box: sample values are missing and there are no defaults.");
          if (this.currentFragment.sampleCount += h, this.currentFragment.sampleCount > 2 ** 20)
            throw new Error("Too many (> 2^20) samples in fragment.");
          let x = null;
          l && (x = qt(e));
          let C = null;
          u && (C = F(e));
          let b = x !== null ? s.baseDataOffset + x : s.currentOffset ?? s.baseDataOffset, k = null;
          o && (k = this.currentFragment.trackData.get(o.id) ?? null, k || (k = {
            track: o,
            startTimestamp: 0,
            endTimestamp: 0,
            endDecodeTimestamp: 0,
            firstKeyFrameTimestamp: null,
            samples: [],
            presentationTimestamps: [],
            startTimestampIsFinal: !1,
            trunSampleCounts: [],
            encryptionAuxInfo: null
          }, this.currentFragment.trackData.set(o.id, k)), k.trunSampleCounts.push(h));
          for (let P = 0; P < h; P++) {
            let _;
            d ? _ = F(e) : _ = g;
            let E;
            f ? E = F(e) : E = w;
            let v;
            m ? v = F(e) : v = S, P === 0 && C !== null && (v = C);
            let A = 0;
            p && (A = qt(e)), k?.samples.push({
              presentationTimestamp: s.currentTimestamp + A,
              duration: _,
              byteOffset: b,
              byteSize: E,
              isKeyFrame: !(v & 65536),
              encryption: null
            }), b += E, s.currentTimestamp += _;
          }
          s.currentOffset = b, this.currentFragment.implicitBaseDataOffset = b;
        }
        break;
      case "saiz":
        {
          const s = this.currentTrack;
          if (!s || !s.encryptionInfo)
            break;
          if (e.skip(1), Tt(e) & 1) {
            const f = Ke(e, 4), m = F(e);
            if (f !== s.encryptionInfo.scheme || m !== 0)
              break;
          }
          const c = W(e), l = F(e);
          let u = null;
          c === 0 && l > 0 && (u = K(e, l));
          const d = na(s, this.currentFragmentTrackState);
          d.defaultSampleInfoSize = c, d.sampleSizes = u, d.sampleCount = l;
        }
        break;
      case "saio":
        {
          const s = this.currentTrack;
          if (!s || !s.encryptionInfo)
            break;
          const o = W(e);
          if (Tt(e) & 1) {
            const f = Ke(e, 4), m = F(e);
            if (f !== s.encryptionInfo.scheme || m !== 0)
              break;
          }
          const l = F(e);
          if (l === 0)
            break;
          l > 1 && N._warn("Multiple saio entries are not supported; using the first offset only.");
          let u = o === 0 ? F(e) : Number(Ae(e));
          this.currentFragment && (y(this.currentFragmentTrackState), u += this.currentFragmentTrackState.baseDataOffset);
          const d = na(s, this.currentFragmentTrackState);
          d.offset = u;
        }
        break;
      case "senc":
        {
          const s = this.currentTrack;
          if (!s || !s.encryptionInfo)
            break;
          const o = this.currentFragment?.trackData.get(s.id);
          if (!o)
            break;
          e.skip(1);
          const l = !!(Tt(e) & 2), u = F(e), d = s.encryptionInfo.defaultPerSampleIvSize;
          if (d === null)
            throw new Error("Invalid file: encrypted track is missing its tenc box.");
          for (let f = 0; f < Math.min(u, o.samples.length); f++) {
            const m = new Uint8Array(16);
            if (d > 0)
              m.set(K(e, d), 0);
            else if (s.encryptionInfo.defaultConstantIv)
              m.set(s.encryptionInfo.defaultConstantIv, 0);
            else
              throw new Error("Invalid file: encrypted sample has no IV.");
            let p = null;
            if (l) {
              const g = he(e);
              p = [];
              for (let w = 0; w < g; w++) {
                const S = he(e), x = F(e);
                p.push({ clearLen: S, protectedLen: x });
              }
            }
            const h = o.samples[f];
            h.encryption = { iv: m, subsamples: p };
          }
        }
        break;
      // Metadata section
      // https://exiftool.org/TagNames/QuickTime.html
      // https://mp4workshop.com/about
      case "udta":
        {
          const s = this.iterateContiguousBoxes(e.slice(n, i.contentSize));
          for (const { boxInfo: o, slice: c } of s) {
            if (o.name !== "meta" && !this.currentTrack) {
              const l = c.filePos;
              this.metadataTags.raw ??= {}, o.name[0] === "©" ? this.metadataTags.raw[o.name] ??= Ne(c) : this.metadataTags.raw[o.name] ??= K(c, o.contentSize), c.filePos = l;
            }
            switch (o.name) {
              case "meta":
                c.skip(-o.headerSize), this.traverseBox(c);
                break;
              case "©nam":
                this.currentTrack ? this.currentTrack.name = Ne(c) : this.metadataTags.title ??= Ne(c);
                break;
              case "name":
                this.currentTrack ? this.currentTrack.name = Ye.decode(K(c, o.contentSize)) : this.metadataTags.title ??= Ne(c);
                break;
              case "©des":
                this.currentTrack || (this.metadataTags.description ??= Ne(c));
                break;
              case "©ART":
                this.currentTrack || (this.metadataTags.artist ??= Ne(c));
                break;
              case "©alb":
                this.currentTrack || (this.metadataTags.album ??= Ne(c));
                break;
              case "albr":
                this.currentTrack || (this.metadataTags.albumArtist ??= Ne(c));
                break;
              case "©gen":
                this.currentTrack || (this.metadataTags.genre ??= Ne(c));
                break;
              case "©day":
                if (!this.currentTrack) {
                  const l = bi(Ne(c));
                  l && (this.metadataTags.date ??= l);
                }
                break;
              case "©cmt":
                this.currentTrack || (this.metadataTags.comment ??= Ne(c));
                break;
              case "©lyr":
                this.currentTrack || (this.metadataTags.lyrics ??= Ne(c));
                break;
            }
          }
        }
        break;
      case "meta":
        {
          if (this.currentTrack)
            break;
          const o = F(e) !== 0;
          this.currentMetadataKeys = /* @__PURE__ */ new Map(), o ? this.readContiguousBoxes(e.slice(n, i.contentSize)) : this.readContiguousBoxes(e.slice(n + 4, i.contentSize - 4)), this.currentMetadataKeys = null;
        }
        break;
      case "keys":
        {
          if (!this.currentMetadataKeys)
            break;
          e.skip(4);
          const s = F(e);
          for (let o = 0; o < s; o++) {
            const c = F(e);
            if (c < 8)
              throw new Error("Invalid keys box: key size must be at least 8.");
            e.skip(4);
            const l = Ye.decode(K(e, c - 8));
            this.currentMetadataKeys.set(o + 1, l);
          }
        }
        break;
      case "ilst":
        {
          if (!this.currentMetadataKeys)
            break;
          const s = this.iterateContiguousBoxes(e.slice(n, i.contentSize));
          for (const { boxInfo: o, slice: c } of s) {
            let l = o.name;
            const u = (l.charCodeAt(0) << 24) + (l.charCodeAt(1) << 16) + (l.charCodeAt(2) << 8) + l.charCodeAt(3);
            this.currentMetadataKeys.has(u) && (l = this.currentMetadataKeys.get(u));
            let d = null;
            if (l === "----") {
              let f = null;
              const m = c.slice(c.filePos, o.contentSize), p = this.iterateContiguousBoxes(m);
              for (const { boxInfo: h, slice: g } of p)
                if (h.name === "name" && f === null) {
                  if (h.contentSize < 4)
                    throw new Error("Invalid 'name' box: too small.");
                  g.skip(4), f = Ye.decode(K(g, h.contentSize - 4));
                } else h.name === "data" && d === null && (g.filePos -= h.headerSize, d = Ys(g));
              if (f === null)
                continue;
              l = f;
            } else
              d = Ys(c);
            switch (this.metadataTags.raw ??= {}, this.metadataTags.raw[l] ??= d, l) {
              case "©nam":
              case "titl":
              case "com.apple.quicktime.title":
              case "title":
                typeof d == "string" && (this.metadataTags.title ??= d);
                break;
              case "©des":
              case "desc":
              case "dscp":
              case "com.apple.quicktime.description":
              case "description":
                typeof d == "string" && (this.metadataTags.description ??= d);
                break;
              case "©ART":
              case "com.apple.quicktime.artist":
              case "artist":
                typeof d == "string" && (this.metadataTags.artist ??= d);
                break;
              case "©alb":
              case "albm":
              case "com.apple.quicktime.album":
              case "album":
                typeof d == "string" && (this.metadataTags.album ??= d);
                break;
              case "aART":
              case "album_artist":
                typeof d == "string" && (this.metadataTags.albumArtist ??= d);
                break;
              case "©cmt":
              case "com.apple.quicktime.comment":
              case "comment":
                typeof d == "string" && (this.metadataTags.comment ??= d);
                break;
              case "©gen":
              case "gnre":
              case "com.apple.quicktime.genre":
              case "genre":
                typeof d == "string" && (this.metadataTags.genre ??= d);
                break;
              case "©lyr":
              case "lyrics":
                typeof d == "string" && (this.metadataTags.lyrics ??= d);
                break;
              case "©day":
              case "rldt":
              case "com.apple.quicktime.creationdate":
              case "date":
                if (typeof d == "string") {
                  const f = bi(d);
                  f && (this.metadataTags.date ??= f);
                }
                break;
              case "tmpo":
                if (d instanceof Uint8Array && d.length >= 2) {
                  const f = Y(d).getInt16(0, !1);
                  f > 0 && (this.metadataTags.beatsPerMinute ??= f);
                }
                break;
              case "covr":
              case "com.apple.quicktime.artwork":
                d instanceof cr ? (this.metadataTags.images ??= [], this.metadataTags.images.push({
                  data: d.data,
                  kind: "coverFront",
                  mimeType: d.mimeType
                })) : d instanceof Uint8Array && (this.metadataTags.images ??= [], this.metadataTags.images.push({
                  data: d,
                  kind: "coverFront",
                  mimeType: "image/*"
                }));
                break;
              case "track":
                if (typeof d == "string") {
                  const f = d.split("/"), m = Number.parseInt(f[0], 10), p = f[1] && Number.parseInt(f[1], 10);
                  Number.isInteger(m) && m > 0 && (this.metadataTags.trackNumber ??= m), p && Number.isInteger(p) && p > 0 && (this.metadataTags.tracksTotal ??= p);
                }
                break;
              case "trkn":
                if (d instanceof Uint8Array && d.length >= 6) {
                  const f = Y(d), m = f.getUint16(2, !1), p = f.getUint16(4, !1);
                  m > 0 && (this.metadataTags.trackNumber ??= m), p > 0 && (this.metadataTags.tracksTotal ??= p);
                }
                break;
              case "disc":
              case "disk":
                if (d instanceof Uint8Array && d.length >= 6) {
                  const f = Y(d), m = f.getUint16(2, !1), p = f.getUint16(4, !1);
                  m > 0 && (this.metadataTags.discNumber ??= m), p > 0 && (this.metadataTags.discsTotal ??= p);
                }
                break;
            }
          }
        }
        break;
    }
    return e.filePos = a, !0;
  }
}
class To {
  constructor(e) {
    this.internalTrack = e, this.packetToSampleIndex = /* @__PURE__ */ new WeakMap(), this.packetToFragmentLocation = /* @__PURE__ */ new WeakMap(), this.nextEac3Frames = /* @__PURE__ */ new WeakMap(), this.inFileSampleCount = null;
  }
  getNumber() {
    const e = this.internalTrack.demuxer, t = this.internalTrack.trackBacking.getType();
    let i = 0;
    for (const n of e.tracks)
      if (n.trackBacking.getType() === t && i++, n === this.internalTrack)
        break;
    return i;
  }
  getCodec() {
    throw new Error("Not implemented on base class.");
  }
  getInternalCodecId() {
    return this.internalTrack.internalCodecId;
  }
  getName() {
    return this.internalTrack.name;
  }
  getLanguageCode() {
    return this.internalTrack.languageCode;
  }
  getTimeResolution() {
    return this.internalTrack.timescale;
  }
  isRelativeToUnixEpoch() {
    return !1;
  }
  getUnixTimeForTimestamp() {
    return null;
  }
  getDisposition() {
    return this.internalTrack.disposition;
  }
  getPairingMask() {
    return 1n;
  }
  getBitrate() {
    return this.internalTrack.maxBitrate;
  }
  getAverageBitrate() {
    return this.internalTrack.avgBitrate;
  }
  async getDurationFromMetadata() {
    const e = this.internalTrack;
    return e.durationInMediaTimescale <= 0 || e.demuxer.isFragmented && e.demuxer.getSampleTableForTrack(e).sampleCount > 0 ? null : (y(e.trackBacking), ((await e.trackBacking.getFirstPacket({ metadataOnly: !0 }))?.timestamp ?? 0) + e.durationInMediaTimescale / e.timescale);
  }
  async getLiveRefreshInterval() {
    return null;
  }
  async getFirstPacket(e) {
    const t = await this.fetchPacketForSampleIndex(0, e);
    return t || !this.internalTrack.demuxer.isFragmented ? t : this.fetchFirstFragmentedPacket(!1, e);
  }
  mapTimestampIntoTimescale(e) {
    return Ur(e * this.internalTrack.timescale) + this.internalTrack.timestampOffset;
  }
  async getPacket(e, t) {
    const i = this.mapTimestampIntoTimescale(e), n = await this.fetchPacketForTimestamp(i, t, Dn);
    if (!this.internalTrack.demuxer.isFragmented)
      return n;
    const a = this.internalTrack.demuxer.reader.fileSize !== null, s = () => this.performFragmentedLookup(null, (c) => {
      const l = c.trackData.get(this.internalTrack.id);
      if (!l)
        return { sampleIndex: -1, correctSampleFound: !1 };
      let u = ee(l.presentationTimestamps, i, (m) => m.presentationTimestamp);
      for (; u !== -1; ) {
        const m = l.samples[l.presentationTimestamps[u].sampleIndex];
        if (this.isFragmentSampleInFile(m))
          break;
        u--;
      }
      const d = u !== -1 ? l.presentationTimestamps[u].sampleIndex : -1, f = u !== -1 && i < l.endTimestamp;
      return { sampleIndex: d, correctSampleFound: f };
    }, i, i, t);
    let o = await s();
    return !o && !a && this.internalTrack.demuxer.reader.fileSize !== null && (o = await s()), !n || !o ? n ?? o : n.timestamp > o.timestamp ? n : o;
  }
  async getNextPacket(e, t) {
    const i = this.nextEac3Frames.get(e);
    if (i)
      return i;
    const n = this.packetToSampleIndex.get(e);
    if (n !== void 0) {
      const s = await this.fetchPacketForSampleIndex(n + 1, t);
      return s || !this.internalTrack.demuxer.isFragmented ? s : this.fetchFirstFragmentedPacket(!1, t);
    }
    const a = this.packetToFragmentLocation.get(e);
    if (a === void 0)
      throw new Error("Packet was not created from this track.");
    return this.performFragmentedLookup(
      a.fragment,
      (s) => {
        if (s === a.fragment) {
          const o = s.trackData.get(this.internalTrack.id);
          if (a.sampleIndex + 1 < o.samples.length)
            return {
              sampleIndex: a.sampleIndex + 1,
              correctSampleFound: !0
            };
        } else if (s.trackData.get(this.internalTrack.id))
          return {
            sampleIndex: 0,
            correctSampleFound: !0
          };
        return {
          sampleIndex: -1,
          correctSampleFound: !1
        };
      },
      -1 / 0,
      // Use -Infinity as a search timestamp to avoid using the lookup entries
      1 / 0,
      t
    );
  }
  async getKeyPacket(e, t) {
    const i = this.mapTimestampIntoTimescale(e), n = await this.fetchPacketForTimestamp(i, t, Ol);
    if (!this.internalTrack.demuxer.isFragmented)
      return n;
    const a = this.internalTrack.demuxer.reader.fileSize !== null, s = () => this.performFragmentedLookup(null, (c) => {
      const l = c.trackData.get(this.internalTrack.id);
      if (!l)
        return { sampleIndex: -1, correctSampleFound: !1 };
      const u = Nr(l.presentationTimestamps, (m) => {
        const p = l.samples[m.sampleIndex];
        return p.isKeyFrame && m.presentationTimestamp <= i && this.isFragmentSampleInFile(p);
      }), d = u !== -1 ? l.presentationTimestamps[u].sampleIndex : -1, f = u !== -1 && i < l.endTimestamp;
      return { sampleIndex: d, correctSampleFound: f };
    }, i, i, t, !0);
    let o = await s();
    return !o && !a && this.internalTrack.demuxer.reader.fileSize !== null && (o = await s()), !n || !o ? n ?? o : n.timestamp > o.timestamp ? n : o;
  }
  async getNextKeyPacket(e, t) {
    const i = this.nextEac3Frames.get(e);
    if (i)
      return i;
    const n = this.packetToSampleIndex.get(e);
    if (n !== void 0) {
      const s = this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack), o = Wl(s, n), c = await this.fetchPacketForSampleIndex(o, t);
      return c || !this.internalTrack.demuxer.isFragmented ? c : this.fetchFirstFragmentedPacket(!0, t);
    }
    const a = this.packetToFragmentLocation.get(e);
    if (a === void 0)
      throw new Error("Packet was not created from this track.");
    return this.performFragmentedLookup(
      a.fragment,
      (s) => {
        if (s === a.fragment) {
          const o = s.trackData.get(this.internalTrack.id);
          for (let c = a.sampleIndex + 1; c < o.samples.length; c++)
            if (o.samples[c].isKeyFrame)
              return {
                sampleIndex: c,
                correctSampleFound: !0
              };
        } else {
          const o = s.trackData.get(this.internalTrack.id);
          if (o && o.firstKeyFrameTimestamp !== null) {
            const c = o.samples.findIndex((l) => l.isKeyFrame);
            return y(c !== -1), {
              sampleIndex: c,
              correctSampleFound: !0
            };
          }
        }
        return {
          sampleIndex: -1,
          correctSampleFound: !1
        };
      },
      -1 / 0,
      // Use -Infinity as a search timestamp to avoid using the lookup entries
      1 / 0,
      t
    );
  }
  fetchFirstFragmentedPacket(e, t) {
    return this.performFragmentedLookup(
      null,
      (i) => {
        const a = i.trackData.get(this.internalTrack.id)?.samples.findIndex((s) => !e || s.isKeyFrame) ?? -1;
        return {
          sampleIndex: a,
          correctSampleFound: a !== -1
        };
      },
      -1 / 0,
      // Use -Infinity as a search timestamp to avoid using the lookup entries
      1 / 0,
      t
    );
  }
  async fetchPacketForTimestamp(e, t, i) {
    const n = this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack), a = i(n, e, n.sampleCount), s = await this.fetchPacketForSampleIndex(a, t, e), o = this.internalTrack.demuxer.reader.fileSize;
    return s || a === -1 || o === null ? s : (this.inFileSampleCount ??= Nl(n, o), this.fetchPacketForSampleIndex(i(n, e, this.inFileSampleCount), t, e));
  }
  async fetchPacketForSampleIndex(e, t, i = -1 / 0) {
    if (e === -1)
      return null;
    const n = this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack), a = So(n, e);
    if (!a)
      return null;
    const s = this.internalTrack.demuxer.reader.fileSize;
    if (s !== null && a.sampleOffset + a.sampleSize > s)
      return null;
    let o;
    if (t.metadataOnly && this.internalTrack.info?.codec !== "eac3")
      o = at;
    else {
      let d = this.internalTrack.demuxer.reader.requestSlice(a.sampleOffset, a.sampleSize);
      if (M(d) && (d = await d), !d)
        return null;
      if (o = K(d, a.sampleSize), this.internalTrack.encryptionInfo) {
        let f = null;
        if (this.internalTrack.encryptionAuxInfo) {
          const m = await Po(this.internalTrack.demuxer.reader, this.internalTrack.encryptionInfo, this.internalTrack.encryptionAuxInfo);
          e < m.length && (f = m[e]);
        }
        f ??= sa(this.internalTrack.encryptionInfo), f && (o = await aa(this.internalTrack, f, o, null));
      }
    }
    const c = (a.presentationTimestamp - this.internalTrack.timestampOffset) / this.internalTrack.timescale, l = a.duration / this.internalTrack.timescale, u = new de(o, a.isKeyFrame ? "key" : "delta", c, l, e, a.sampleSize);
    return this.internalTrack.info?.codec === "eac3" ? this.splitEac3Sample(u, t, i, this.packetToSampleIndex, e) : (this.packetToSampleIndex.set(u, e), u);
  }
  async fetchPacketInFragment(e, t, i, n) {
    if (t === -1)
      return null;
    const s = e.trackData.get(this.internalTrack.id).samples[t];
    if (y(s), !this.isFragmentSampleInFile(s))
      return null;
    let o;
    if (i.metadataOnly && this.internalTrack.info?.codec !== "eac3")
      o = at;
    else {
      let d = this.internalTrack.demuxer.reader.requestSlice(s.byteOffset, s.byteSize);
      if (M(d) && (d = await d), !d)
        return null;
      if (o = K(d, s.byteSize), this.internalTrack.encryptionInfo) {
        const f = s.encryption ?? sa(this.internalTrack.encryptionInfo);
        f && (o = await aa(this.internalTrack, f, o, e));
      }
    }
    const c = (s.presentationTimestamp - this.internalTrack.timestampOffset) / this.internalTrack.timescale, l = s.duration / this.internalTrack.timescale, u = new de(o, s.isKeyFrame ? "key" : "delta", c, l, e.moofOffset + t, s.byteSize);
    return this.internalTrack.info?.codec === "eac3" ? this.splitEac3Sample(u, i, n, this.packetToFragmentLocation, {
      fragment: e,
      sampleIndex: t
    }) : (this.packetToFragmentLocation.set(u, { fragment: e, sampleIndex: t }), u);
  }
  isFragmentSampleInFile(e) {
    const t = this.internalTrack.demuxer.reader.fileSize;
    return t === null || e.byteOffset + e.byteSize <= t;
  }
  /** Looks for a packet in the fragments while trying to load as few fragments as possible to retrieve it. */
  async performFragmentedLookup(e, t, i, n, a, s = !1) {
    const { demuxer: o, fragmentLookupTable: c, fragmentPositionCache: l } = this.internalTrack;
    let u = null, d = -1;
    if (e) {
      const { sampleIndex: h, correctSampleFound: g } = t(e);
      if (g)
        return this.fetchPacketInFragment(e, h, a, i);
      h !== -1 && (u = e, d = h);
    }
    let f = ee(c, i, (h) => h.timestamp), m = ee(l, i, (h) => h.startTimestamp), p = 1 / 0;
    for (; ; ) {
      for (; f !== -1 && c[f].moofOffset >= p; )
        f--;
      for (; m !== -1 && (l[m].moofOffset >= p || s && !l[m].hasKeyFrame); )
        m--;
      const h = Math.max(c[f]?.moofOffset ?? 0, l[m]?.moofOffset ?? 0) || null;
      let g, w = null;
      e ? h === null || e.moofOffset >= h ? (g = e.moofOffset + e.moofSize, w = e) : g = h : g = h ?? 0;
      const S = w ? w.moofOffset : g;
      for (; g < p; ) {
        if (w) {
          const P = w.trackData.get(this.internalTrack.id);
          if (P && P.startTimestamp > n)
            break;
          w = null;
        }
        const x = o.fragmentSummaries.get(g);
        if (x && !x.trackIds.has(this.internalTrack.id)) {
          g += x.moofSize;
          continue;
        }
        let C = o.reader.requestSliceRange(g, st, _t);
        if (M(C) && (C = await C), !C)
          break;
        const b = g, k = xt(C);
        if (!k)
          break;
        if (k.name === "moof") {
          if (w = await o.readFragment(b), !w)
            break;
          const { sampleIndex: P, correctSampleFound: _ } = t(w);
          if (_)
            return this.fetchPacketInFragment(w, P, a, i);
          P !== -1 && (u = w, d = P);
        }
        g = b + k.totalSize;
      }
      if (h === null || u && u.moofOffset >= h)
        break;
      p = S, e = null;
    }
    return u ? this.fetchPacketInFragment(u, d, a, i) : null;
  }
  splitEac3Sample(e, t, i, n, a) {
    const s = this.internalTrack.info;
    y(s?.type === "audio");
    const o = vs(e.data) ?? [{
      offset: 0,
      size: e.data.byteLength,
      blockCount: 6
    }], c = (i - this.internalTrack.timestampOffset) / this.internalTrack.timescale;
    let l = null, u = null, d = 0;
    for (let f = 0; f < o.length; f++) {
      const m = o[f], p = e.timestamp + 256 * d / s.sampleRate, h = o.length === 1 ? e.duration : 256 * m.blockCount / s.sampleRate, g = new de(t.metadataOnly ? at : e.data.subarray(m.offset, m.offset + m.size), "key", p, h, 8 * e.sequenceNumber + f, m.size);
      n.set(g, a), u && this.nextEac3Frames.set(u, g), (f === 0 || p <= c) && (l = g), u = g, d += m.blockCount;
    }
    return y(l), l;
  }
}
class Js extends To {
  constructor(e) {
    super(e), this.decoderConfigPromise = null;
  }
  getType() {
    return "video";
  }
  getCodec() {
    return this.internalTrack.info.codec;
  }
  getCodedWidth() {
    return this.internalTrack.info.width;
  }
  getCodedHeight() {
    return this.internalTrack.info.height;
  }
  getSquarePixelWidth() {
    return this.internalTrack.info.squarePixelWidth;
  }
  getSquarePixelHeight() {
    return this.internalTrack.info.squarePixelHeight;
  }
  getTransformationMatrix() {
    return [...this.internalTrack.matrix];
  }
  async getColorSpace() {
    const e = await this.getDecoderConfig();
    return e ? {
      primaries: e.colorSpace?.primaries,
      transfer: e.colorSpace?.transfer,
      matrix: e.colorSpace?.matrix,
      fullRange: e.colorSpace?.fullRange
    } : this.internalTrack.info.colorSpace;
  }
  async canBeTransparent() {
    return this.internalTrack.info.codec === "prores" && (this.internalTrack.info.proresFormat === "ap4h" || this.internalTrack.info.proresFormat === "ap4x");
  }
  async getDecoderConfig() {
    return this.internalTrack.info.codec ? this.decoderConfigPromise ??= (async () => {
      if (this.internalTrack.info.codec === "avc" && !this.internalTrack.info.codecDescription) {
        const t = await this.getFirstPacket({});
        this.internalTrack.info.avcCodecInfo = t && ii(t.data);
      } else if (this.internalTrack.info.codec === "hevc" && !this.internalTrack.info.codecDescription) {
        const t = await this.getFirstPacket({});
        this.internalTrack.info.hevcCodecInfo = t && si(t.data);
      } else if (this.internalTrack.info.codec === "vp9" && (!this.internalTrack.info.vp9CodecInfo || !Ad(this.internalTrack.info.vp9CodecInfo))) {
        const t = await this.getFirstPacket({}), i = t && xs(t.data);
        i && (this.internalTrack.info.vp9CodecInfo = {
          ...this.internalTrack.info.vp9CodecInfo ?? i,
          videoFullRangeFlag: i.videoFullRangeFlag,
          colourPrimaries: i.colourPrimaries,
          transferCharacteristics: i.transferCharacteristics,
          matrixCoefficients: i.matrixCoefficients
        });
      } else if (this.internalTrack.info.codec === "av1" && (!this.internalTrack.info.av1CodecInfo || !gc(this.internalTrack.info.av1CodecInfo))) {
        const t = await this.getFirstPacket({}), i = t && Kr(t.data);
        i && (this.internalTrack.info.av1CodecInfo = i);
      } else if (this.internalTrack.info.codec === "prores" && !this.internalTrack.info.proresCodecInfo) {
        const t = await this.getFirstPacket({});
        this.internalTrack.info.proresCodecInfo = t && yc(t.data);
      }
      if (!is(this.internalTrack.info.colorSpace)) {
        const t = Rc(this.internalTrack.info);
        this.internalTrack.info.colorSpace.primaries ??= t.primaries, this.internalTrack.info.colorSpace.transfer ??= t.transfer, this.internalTrack.info.colorSpace.matrix ??= t.matrix, this.internalTrack.info.colorSpace.fullRange ??= t.fullRange;
      }
      const e = {
        codec: ji(this.internalTrack.info),
        codedWidth: this.internalTrack.info.width,
        codedHeight: this.internalTrack.info.height,
        description: this.internalTrack.info.codecDescription ?? void 0,
        colorSpace: this.internalTrack.info.colorSpace
      };
      return (this.internalTrack.info.width !== this.internalTrack.info.squarePixelWidth || this.internalTrack.info.height !== this.internalTrack.info.squarePixelHeight) && (e.displayAspectWidth = this.internalTrack.info.squarePixelWidth, e.displayAspectHeight = this.internalTrack.info.squarePixelHeight), e;
    })() : null;
  }
}
class ea extends To {
  constructor(e) {
    super(e), this.decoderConfigPromise = null;
  }
  getType() {
    return "audio";
  }
  getCodec() {
    return this.internalTrack.info.codec;
  }
  getNumberOfChannels() {
    return this.internalTrack.info.numberOfChannels;
  }
  getSampleRate() {
    return this.internalTrack.info.sampleRate;
  }
  async getDecoderConfig() {
    return this.internalTrack.info.codec ? this.decoderConfigPromise ??= (async () => {
      if (this.internalTrack.info.codec === "dts" && !this.internalTrack.info.dtsFormat) {
        const e = await this.getFirstPacket({});
        this.internalTrack.info.dtsFormat = e && _c(e.data);
      }
      return {
        codec: $i(this.internalTrack.info),
        numberOfChannels: this.internalTrack.info.numberOfChannels,
        sampleRate: this.internalTrack.info.sampleRate,
        description: this.internalTrack.info.codecDescription ?? void 0
      };
    })() : null;
  }
}
const Dn = (r, e, t) => {
  if (r.sortedCompositionTimeOffsets)
    return xo(r, e, !1, t);
  {
    const i = ee(r.sampleTimingEntries, e, (s) => s.startDecodeTimestamp);
    if (i === -1)
      return -1;
    const n = r.sampleTimingEntries[i], a = n.delta === 0 ? n.startIndex + n.count - 1 : n.startIndex + Math.min(Math.floor((e - n.startDecodeTimestamp) / n.delta), n.count - 1);
    return Math.min(a, t - 1);
  }
}, Ol = (r, e, t) => {
  if (!r.keySampleIndices)
    return Dn(r, e, t);
  if (r.sortedCompositionTimeOffsets)
    return xo(r, e, !0, t);
  {
    const i = Dn(r, e, t), n = ee(r.keySampleIndices, i, (a) => a);
    return r.keySampleIndices[n] ?? -1;
  }
}, Nl = (r, e) => {
  let t = 0, i = r.sampleCount;
  for (; t < i; ) {
    const n = Math.floor((t + i) / 2), a = So(r, n);
    y(a), a.sampleOffset + a.sampleSize <= e ? t = n + 1 : i = n;
  }
  return t;
}, So = (r, e) => {
  if (e >= r.sampleCount)
    return null;
  const t = ee(r.sampleTimingEntries, e, (g) => g.startIndex), i = r.sampleTimingEntries[t];
  let a = i.startDecodeTimestamp + (e - i.startIndex) * i.delta;
  const s = ee(r.sampleCompositionTimeOffsets, e, (g) => g.startIndex), o = r.sampleCompositionTimeOffsets[s];
  o && e - o.startIndex < o.count && (a += o.offset);
  const c = r.sampleSizes[Math.min(e, r.sampleSizes.length - 1)], l = ee(r.sampleToChunk, e, (g) => g.startSampleIndex), u = r.sampleToChunk[l], d = u.startChunkIndex + Math.floor((e - u.startSampleIndex) / u.samplesPerChunk), f = r.chunkOffsets[d], m = u.startSampleIndex + (d - u.startChunkIndex) * u.samplesPerChunk;
  let p = f;
  r.sampleSizes.length === 1 ? p += c * (e - m) : p += r.cumulativeSampleSizes[e] - r.cumulativeSampleSizes[m];
  let h = i.delta;
  if (r.sortedCompositionTimeOffsets) {
    const g = Ul(r, e, a);
    g !== null && (h = g - a);
  }
  return {
    presentationTimestamp: a,
    duration: h,
    sampleOffset: p,
    sampleSize: c,
    chunkOffset: f,
    isKeyFrame: r.keySampleIndices ? ns(r.keySampleIndices, e, (g) => g) !== -1 : !0
  };
}, xo = (r, e, t, i) => {
  const n = r.sortedCompositionTimeOffsets;
  let a = -1, s = -1 / 0;
  const o = ee(n, e, (c) => c.startTimestamp);
  for (let c = o; c >= 0; c--) {
    const l = n[c];
    if (l.maxLastTimestamp < s)
      break;
    let u = Math.min(l.lastTimestamp <= e ? l.startIndex + l.count - 1 : Co(r, l, (f, m) => m > e) - 1, i - 1);
    if (t) {
      const f = ee(r.keySampleIndices, u, (m) => m);
      u = r.keySampleIndices[f] ?? -1;
    }
    if (u < l.startIndex)
      continue;
    const d = fs(r, u) + l.offset;
    (d > s || d === s && u > a) && (a = u, s = d);
  }
  return a;
}, Ul = (r, e, t) => {
  const i = r.sortedCompositionTimeOffsets, n = ee(i, t, (s) => s.startTimestamp);
  let a = i[n + 1]?.startTimestamp ?? null;
  for (let s = n; s >= 0; s--) {
    const o = i[s];
    if (o.maxLastTimestamp < t)
      break;
    const c = Co(r, o, (u, d) => d > t || d === t && u > e);
    if (c === o.startIndex + o.count)
      continue;
    const l = fs(r, c) + o.offset;
    (a === null || l < a) && (a = l);
  }
  return a;
}, Co = (r, e, t) => {
  let i = e.startIndex, n = e.startIndex + e.count;
  for (; i < n; ) {
    const a = Math.floor((i + n) / 2);
    t(a, fs(r, a) + e.offset) ? n = a : i = a + 1;
  }
  return i;
}, fs = (r, e) => {
  const t = ee(r.sampleTimingEntries, e, (n) => n.startIndex), i = r.sampleTimingEntries[t];
  return i.startDecodeTimestamp + (e - i.startIndex) * i.delta;
}, Wl = (r, e) => {
  if (!r.keySampleIndices)
    return e + 1;
  const t = ee(r.keySampleIndices, e, (i) => i);
  return r.keySampleIndices[t + 1] ?? -1;
}, oi = (r, e) => {
  r.startTimestamp += e, r.endTimestamp += e, r.endDecodeTimestamp += e;
  for (const t of r.samples)
    t.presentationTimestamp += e;
  for (const t of r.presentationTimestamps)
    t.presentationTimestamp += e;
}, ta = (r) => [
  Nt(r),
  Nt(r),
  sn(r),
  Nt(r),
  Nt(r),
  sn(r),
  Nt(r),
  Nt(r),
  sn(r)
], ra = (r, e) => {
  const t = r.info;
  if (t.type !== "video")
    return;
  const { num: i, den: n } = e;
  !(i > 0 && n > 0) || i === n || (i > n ? (t.squarePixelWidth = Math.round(t.width * i / n), t.squarePixelHeight = t.height) : (t.squarePixelWidth = t.width, t.squarePixelHeight = Math.round(t.height * n / i)));
}, ia = (r, e) => {
  for (; r.length > 0 && se(r).startIndex >= e; )
    r.pop();
  const t = se(r);
  t && (t.count = Math.min(t.count, e - t.startIndex));
}, na = (r, e) => e ? e.encryptionAuxInfo ??= {
  defaultSampleInfoSize: 0,
  sampleSizes: null,
  sampleCount: 0,
  offset: null,
  resolved: null
} : r.encryptionAuxInfo ??= {
  defaultSampleInfoSize: 0,
  sampleSizes: null,
  sampleCount: 0,
  offset: null,
  resolved: null
}, Po = async (r, e, t) => {
  if (t.resolved)
    return t.resolved;
  if (t.offset === null || t.sampleCount === 0)
    throw new Error("Incomplete saiz/saio info; cannot resolve encryption data.");
  let i = 0;
  if (t.defaultSampleInfoSize > 0)
    i = t.defaultSampleInfoSize * t.sampleCount;
  else {
    y(t.sampleSizes);
    for (let o = 0; o < t.sampleCount; o++)
      i += t.sampleSizes[o];
  }
  let n = r.requestSlice(t.offset, i);
  if (M(n) && (n = await n), !n)
    throw new Error("Failed to read auxiliary encryption info.");
  const a = e.defaultPerSampleIvSize;
  if (a === null)
    throw new Error("Invalid file: encrypted track is missing its tenc box.");
  const s = [];
  for (let o = 0; o < t.sampleCount; o++) {
    const c = t.defaultSampleInfoSize > 0 ? t.defaultSampleInfoSize : t.sampleSizes[o], l = new Uint8Array(16);
    if (a > 0)
      l.set(K(n, a), 0);
    else if (e.defaultConstantIv)
      l.set(e.defaultConstantIv, 0);
    else
      throw new Error("Invalid file: encrypted sample has no IV.");
    let u = null;
    if (c > a) {
      const d = he(n);
      u = [];
      for (let f = 0; f < d; f++) {
        const m = he(n), p = F(n);
        u.push({ clearLen: m, protectedLen: p });
      }
    }
    s.push({ iv: l, subsamples: u });
  }
  return t.resolved = s, s;
}, sa = (r) => r.defaultConstantIv ? {
  iv: r.defaultConstantIv,
  subsamples: null
} : null, aa = async (r, e, t, i) => {
  y(r.encryptionInfo);
  const n = r.encryptionInfo;
  if (n.defaultKid === null)
    throw new Error("Invalid file: encrypted track is missing its tenc box.");
  const a = n.defaultKid;
  let s;
  const o = r.demuxer.decryptionKeyCache.get(a);
  if (o)
    s = await o;
  else {
    if (!r.demuxer.input._formatOptions.isobmff?.resolveKeyId)
      throw new Error("Encrypted media samples encountered. To decrypt them, please provide a callback for InputOptions.formatOptions.isobmff.resolveKeyId.");
    const c = (async () => {
      let l = r.demuxer.psshBoxes;
      if (i) {
        l = [
          ...l,
          ...i.psshBoxes
        ].filter((d) => d.keyIds === null || d.keyIds.includes(a));
        for (let d = 0; d < l.length - 1; d++)
          for (let f = d + 1; f < l.length; f++)
            Rl(l[d], l[f]) && (l.splice(f, 1), f--);
      }
      const u = await r.demuxer.input._formatOptions.isobmff.resolveKeyId({ keyId: a, psshBoxes: l });
      if (!(typeof u == "string" && u.length === 32 && el.test(u) || u instanceof Uint8Array && u.byteLength === 16))
        throw new TypeError("resolveKeyId must return a 32-character hex string or a 16-byte Uint8Array containing the decryption key.");
      return u instanceof Uint8Array ? u : tl(u);
    })();
    r.demuxer.decryptionKeyCache.set(a, c), s = await c;
  }
  return n.scheme === "cenc" || n.scheme === "cens" ? Vl(s, n, e, t) : Hl(s, n, e, t);
}, Vl = async (r, e, t, i) => {
  const n = new Uint8Array(16);
  n.set(t.iv, 0);
  const a = await crypto.subtle.importKey("raw", r, { name: "AES-CTR" }, !1, ["decrypt"]), s = async (p) => {
    const h = await crypto.subtle.decrypt({ name: "AES-CTR", counter: n, length: 64 }, a, p);
    return new Uint8Array(h);
  };
  if (!t.subsamples)
    return s(i);
  y(e.defaultCryptByteBlock !== null && e.defaultSkipByteBlock !== null);
  const o = _o(t.subsamples, e.defaultCryptByteBlock, e.defaultSkipByteBlock, i.length);
  let c = 0;
  for (const p of o)
    for (const h of p.perSubsample)
      c += h.length;
  const l = new Uint8Array(c);
  let u = 0;
  for (const p of o)
    for (const h of p.perSubsample)
      l.set(i.subarray(h.offset, h.offset + h.length), u), u += h.length;
  const d = await s(l), f = new Uint8Array(i);
  let m = 0;
  for (const p of o)
    for (const h of p.perSubsample)
      f.set(d.subarray(m, m + h.length), h.offset), m += h.length;
  return f;
}, Hl = (r, e, t, i) => {
  const n = new zl();
  n.init({ key: r, iv: t.iv });
  const a = e.defaultCryptByteBlock, s = e.defaultSkipByteBlock;
  if (y(a !== null && s !== null), !t.subsamples) {
    const u = new Uint8Array(i), d = Math.floor(i.length / 16);
    for (let f = 0; f < d; f++) {
      const m = f * 16;
      n.in.set(i.subarray(m, m + 16)), n.decrypt(), u.set(n.out, m);
    }
    return u;
  }
  if (a === 0 && s === 0)
    throw new Error("cbcs with subsamples requires pattern encryption.");
  const o = new Uint8Array(i), c = _o(t.subsamples, a, s, i.length), l = new DataView(t.iv.buffer, t.iv.byteOffset, 16);
  for (const u of c) {
    n.iv[0] = l.getUint32(0, !1), n.iv[1] = l.getUint32(4, !1), n.iv[2] = l.getUint32(8, !1), n.iv[3] = l.getUint32(12, !1);
    for (const d of u.perSubsample) {
      const f = d.length / 16;
      for (let m = 0; m < f; m++) {
        const p = d.offset + m * 16;
        n.in.set(i.subarray(p, p + 16)), n.decrypt(), o.set(n.out, p);
      }
    }
  }
  return o;
}, _o = (r, e, t, i) => {
  const n = [], a = e !== 0 || t !== 0;
  let s = 0;
  for (const o of r) {
    if (s + o.clearLen + o.protectedLen > i)
      throw new Error("Invalid encryption info: subsamples exceed the sample size.");
    s += o.clearLen;
    const c = [];
    if (!a)
      o.protectedLen > 0 && c.push({ offset: s, length: o.protectedLen }), s += o.protectedLen;
    else {
      let l = o.protectedLen, u = s;
      for (; l > 0 && !(l < 16 * e); ) {
        const d = 16 * e;
        c.push({ offset: u, length: d }), u += d, l -= d;
        const f = Math.min(16 * t, l);
        u += f, l -= f;
      }
      s += o.protectedLen;
    }
    n.push({ perSubsample: c });
  }
  return n;
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
class Wt {
  constructor(e) {
    this.value = e;
  }
}
class ki {
  constructor(e) {
    this.value = e;
  }
}
class hs {
  constructor(e) {
    this.value = e;
  }
}
class lt {
  constructor(e) {
    this.value = e;
  }
}
var T;
(function(r) {
  r[r.EBML = 440786851] = "EBML", r[r.EBMLVersion = 17030] = "EBMLVersion", r[r.EBMLReadVersion = 17143] = "EBMLReadVersion", r[r.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", r[r.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", r[r.DocType = 17026] = "DocType", r[r.DocTypeVersion = 17031] = "DocTypeVersion", r[r.DocTypeReadVersion = 17029] = "DocTypeReadVersion", r[r.Void = 236] = "Void", r[r.Segment = 408125543] = "Segment", r[r.SeekHead = 290298740] = "SeekHead", r[r.Seek = 19899] = "Seek", r[r.SeekID = 21419] = "SeekID", r[r.SeekPosition = 21420] = "SeekPosition", r[r.Duration = 17545] = "Duration", r[r.Info = 357149030] = "Info", r[r.TimestampScale = 2807729] = "TimestampScale", r[r.DateUTC = 17505] = "DateUTC", r[r.Title = 31657] = "Title", r[r.MuxingApp = 19840] = "MuxingApp", r[r.WritingApp = 22337] = "WritingApp", r[r.Tracks = 374648427] = "Tracks", r[r.TrackEntry = 174] = "TrackEntry", r[r.TrackNumber = 215] = "TrackNumber", r[r.TrackUID = 29637] = "TrackUID", r[r.TrackType = 131] = "TrackType", r[r.FlagEnabled = 185] = "FlagEnabled", r[r.FlagDefault = 136] = "FlagDefault", r[r.FlagForced = 21930] = "FlagForced", r[r.FlagOriginal = 21934] = "FlagOriginal", r[r.FlagHearingImpaired = 21931] = "FlagHearingImpaired", r[r.FlagVisualImpaired = 21932] = "FlagVisualImpaired", r[r.FlagCommentary = 21935] = "FlagCommentary", r[r.FlagLacing = 156] = "FlagLacing", r[r.MaxBlockAdditionID = 21998] = "MaxBlockAdditionID", r[r.Name = 21358] = "Name", r[r.Language = 2274716] = "Language", r[r.LanguageBCP47 = 2274717] = "LanguageBCP47", r[r.CodecID = 134] = "CodecID", r[r.CodecPrivate = 25506] = "CodecPrivate", r[r.CodecDelay = 22186] = "CodecDelay", r[r.SeekPreRoll = 22203] = "SeekPreRoll", r[r.DefaultDuration = 2352003] = "DefaultDuration", r[r.Video = 224] = "Video", r[r.PixelWidth = 176] = "PixelWidth", r[r.PixelHeight = 186] = "PixelHeight", r[r.DisplayWidth = 21680] = "DisplayWidth", r[r.DisplayHeight = 21690] = "DisplayHeight", r[r.DisplayUnit = 21682] = "DisplayUnit", r[r.StereoMode = 21432] = "StereoMode", r[r.AlphaMode = 21440] = "AlphaMode", r[r.Audio = 225] = "Audio", r[r.SamplingFrequency = 181] = "SamplingFrequency", r[r.OutputSamplingFrequency = 30901] = "OutputSamplingFrequency", r[r.Channels = 159] = "Channels", r[r.BitDepth = 25188] = "BitDepth", r[r.SimpleBlock = 163] = "SimpleBlock", r[r.BlockGroup = 160] = "BlockGroup", r[r.Block = 161] = "Block", r[r.BlockAdditions = 30113] = "BlockAdditions", r[r.BlockMore = 166] = "BlockMore", r[r.BlockAdditional = 165] = "BlockAdditional", r[r.BlockAddID = 238] = "BlockAddID", r[r.BlockDuration = 155] = "BlockDuration", r[r.ReferenceBlock = 251] = "ReferenceBlock", r[r.Cluster = 524531317] = "Cluster", r[r.Timestamp = 231] = "Timestamp", r[r.Cues = 475249515] = "Cues", r[r.CuePoint = 187] = "CuePoint", r[r.CueTime = 179] = "CueTime", r[r.CueTrackPositions = 183] = "CueTrackPositions", r[r.CueTrack = 247] = "CueTrack", r[r.CueClusterPosition = 241] = "CueClusterPosition", r[r.CueRelativePosition = 240] = "CueRelativePosition", r[r.Colour = 21936] = "Colour", r[r.MatrixCoefficients = 21937] = "MatrixCoefficients", r[r.TransferCharacteristics = 21946] = "TransferCharacteristics", r[r.Primaries = 21947] = "Primaries", r[r.Range = 21945] = "Range", r[r.Projection = 30320] = "Projection", r[r.ProjectionType = 30321] = "ProjectionType", r[r.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", r[r.ProjectionPosePitch = 30324] = "ProjectionPosePitch", r[r.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", r[r.Attachments = 423732329] = "Attachments", r[r.AttachedFile = 24999] = "AttachedFile", r[r.FileDescription = 18046] = "FileDescription", r[r.FileName = 18030] = "FileName", r[r.FileMediaType = 18016] = "FileMediaType", r[r.FileData = 18012] = "FileData", r[r.FileUID = 18094] = "FileUID", r[r.Chapters = 272869232] = "Chapters", r[r.Tags = 307544935] = "Tags", r[r.Tag = 29555] = "Tag", r[r.Targets = 25536] = "Targets", r[r.TargetTypeValue = 26826] = "TargetTypeValue", r[r.TargetType = 25546] = "TargetType", r[r.TagTrackUID = 25541] = "TagTrackUID", r[r.TagEditionUID = 25545] = "TagEditionUID", r[r.TagChapterUID = 25540] = "TagChapterUID", r[r.TagAttachmentUID = 25542] = "TagAttachmentUID", r[r.SimpleTag = 26568] = "SimpleTag", r[r.TagName = 17827] = "TagName", r[r.TagLanguage = 17530] = "TagLanguage", r[r.TagString = 17543] = "TagString", r[r.TagBinary = 17541] = "TagBinary", r[r.ContentEncodings = 28032] = "ContentEncodings", r[r.ContentEncoding = 25152] = "ContentEncoding", r[r.ContentEncodingOrder = 20529] = "ContentEncodingOrder", r[r.ContentEncodingScope = 20530] = "ContentEncodingScope", r[r.ContentCompression = 20532] = "ContentCompression", r[r.ContentCompAlgo = 16980] = "ContentCompAlgo", r[r.ContentCompSettings = 16981] = "ContentCompSettings", r[r.ContentEncryption = 20533] = "ContentEncryption";
})(T || (T = {}));
const Eo = [
  T.EBML,
  T.Segment
], Lr = [
  T.SeekHead,
  T.Info,
  T.Cluster,
  T.Tracks,
  T.Cues,
  T.Attachments,
  T.Chapters,
  T.Tags
], pi = [
  ...Eo,
  ...Lr
], Ti = (r) => r < 256 ? 1 : r < 65536 ? 2 : r < 1 << 24 ? 3 : r < 2 ** 32 ? 4 : r < 2 ** 40 ? 5 : 6, On = (r) => r < 1n << 8n ? 1 : r < 1n << 16n ? 2 : r < 1n << 24n ? 3 : r < 1n << 32n ? 4 : r < 1n << 40n ? 5 : r < 1n << 48n ? 6 : r < 1n << 56n ? 7 : 8, Nn = (r) => r >= -64 && r < 64 ? 1 : r >= -8192 && r < 8192 ? 2 : r >= -1048576 && r < 1 << 20 ? 3 : r >= -134217728 && r < 1 << 27 ? 4 : r >= -17179869184 && r < 2 ** 34 ? 5 : 6, St = (r) => {
  if (r < 127)
    return 1;
  if (r < 16383)
    return 2;
  if (r < (1 << 21) - 1)
    return 3;
  if (r < (1 << 28) - 1)
    return 4;
  if (r < 2 ** 35 - 1)
    return 5;
  if (r < 2 ** 42 - 1)
    return 6;
  throw new Error("EBML varint size not supported " + r);
};
class Ll {
  constructor(e) {
    this.writer = e, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = /* @__PURE__ */ new WeakMap(), this.dataOffsets = /* @__PURE__ */ new WeakMap();
  }
  writeByte(e) {
    this.helperView.setUint8(0, e), this.writer.write(this.helper.subarray(0, 1));
  }
  writeFloat32(e) {
    this.helperView.setFloat32(0, e, !1), this.writer.write(this.helper.subarray(0, 4));
  }
  writeFloat64(e) {
    this.helperView.setFloat64(0, e, !1), this.writer.write(this.helper);
  }
  writeUnsignedInt(e, t = Ti(e)) {
    let i = 0;
    switch (t) {
      case 6:
        this.helperView.setUint8(i++, e / 2 ** 40 | 0);
      // eslint-disable-next-line no-fallthrough
      case 5:
        this.helperView.setUint8(i++, e / 2 ** 32 | 0);
      // eslint-disable-next-line no-fallthrough
      case 4:
        this.helperView.setUint8(i++, e >> 24);
      // eslint-disable-next-line no-fallthrough
      case 3:
        this.helperView.setUint8(i++, e >> 16);
      // eslint-disable-next-line no-fallthrough
      case 2:
        this.helperView.setUint8(i++, e >> 8);
      // eslint-disable-next-line no-fallthrough
      case 1:
        this.helperView.setUint8(i++, e);
        break;
      default:
        throw new Error("Bad unsigned int size " + t);
    }
    this.writer.write(this.helper.subarray(0, i));
  }
  writeUnsignedBigInt(e, t = On(e)) {
    let i = 0;
    for (let n = t - 1; n >= 0; n--)
      this.helperView.setUint8(i++, Number(e >> BigInt(n * 8) & 0xffn));
    this.writer.write(this.helper.subarray(0, i));
  }
  writeSignedInt(e, t = Nn(e)) {
    e < 0 && (e += 2 ** (t * 8)), this.writeUnsignedInt(e, t);
  }
  writeVarInt(e, t = St(e)) {
    if (e >= 2 ** (7 * t) - 1)
      throw new Error(`EBML variable-size integer ${e} doesn't fit into ${t} bytes.`);
    let i = 0;
    switch (t) {
      case 1:
        this.helperView.setUint8(i++, 128 | e);
        break;
      case 2:
        this.helperView.setUint8(i++, 64 | e >> 8), this.helperView.setUint8(i++, e);
        break;
      case 3:
        this.helperView.setUint8(i++, 32 | e >> 16), this.helperView.setUint8(i++, e >> 8), this.helperView.setUint8(i++, e);
        break;
      case 4:
        this.helperView.setUint8(i++, 16 | e >> 24), this.helperView.setUint8(i++, e >> 16), this.helperView.setUint8(i++, e >> 8), this.helperView.setUint8(i++, e);
        break;
      case 5:
        this.helperView.setUint8(i++, 8 | e / 2 ** 32 & 7), this.helperView.setUint8(i++, e >> 24), this.helperView.setUint8(i++, e >> 16), this.helperView.setUint8(i++, e >> 8), this.helperView.setUint8(i++, e);
        break;
      case 6:
        this.helperView.setUint8(i++, 4 | e / 2 ** 40 & 3), this.helperView.setUint8(i++, e / 2 ** 32 | 0), this.helperView.setUint8(i++, e >> 24), this.helperView.setUint8(i++, e >> 16), this.helperView.setUint8(i++, e >> 8), this.helperView.setUint8(i++, e);
        break;
      default:
        throw new Error("Bad EBML varint size " + t);
    }
    this.writer.write(this.helper.subarray(0, i));
  }
  writeAsciiString(e) {
    this.writer.write(new Uint8Array(e.split("").map((t) => t.charCodeAt(0))));
  }
  writeEBML(e) {
    if (e !== null)
      if (e instanceof Uint8Array)
        this.writer.write(e);
      else if (Array.isArray(e))
        for (const t of e)
          this.writeEBML(t);
      else if (this.offsets.set(e, this.writer.getPos()), this.writeUnsignedInt(e.id), Array.isArray(e.data))
        if (e.size === void 0)
          this.writeVarInt(Un(e.data)), this.dataOffsets.set(e, this.writer.getPos()), this.writeEBML(e.data);
        else {
          const t = this.writer.getPos(), i = e.size === -1 ? 1 : e.size;
          e.size === -1 ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + i);
          const n = this.writer.getPos();
          if (this.dataOffsets.set(e, n), this.writeEBML(e.data), e.size !== -1) {
            const a = this.writer.getPos() - n, s = this.writer.getPos();
            this.writer.seek(t), this.writeVarInt(a, i), this.writer.seek(s);
          }
        }
      else if (typeof e.data == "number") {
        const t = e.size ?? Ti(e.data);
        this.writeVarInt(t), this.writeUnsignedInt(e.data, t);
      } else if (typeof e.data == "bigint") {
        const t = e.size ?? On(e.data);
        this.writeVarInt(t), this.writeUnsignedBigInt(e.data, t);
      } else if (typeof e.data == "string")
        this.writeVarInt(e.data.length), this.writeAsciiString(e.data);
      else if (e.data instanceof Uint8Array)
        this.writeVarInt(e.data.byteLength, e.size), this.writer.write(e.data);
      else if (e.data instanceof Wt)
        this.writeVarInt(4), this.writeFloat32(e.data.value);
      else if (e.data instanceof ki)
        this.writeVarInt(8), this.writeFloat64(e.data.value);
      else if (e.data instanceof hs) {
        const t = e.size ?? Nn(e.data.value);
        this.writeVarInt(t), this.writeSignedInt(e.data.value, t);
      } else if (e.data instanceof lt) {
        const t = Pe.encode(e.data.value);
        this.writeVarInt(t.length), this.writer.write(t);
      } else
        ye(e.data);
  }
}
const Un = (r) => {
  if (r === null)
    return 0;
  if (r instanceof Uint8Array)
    return r.byteLength;
  if (Array.isArray(r))
    return r.reduce((i, n) => i + Un(n), 0);
  let e, t;
  return Array.isArray(r.data) ? (e = Un(r.data), t = r.size === void 0 ? St(e) : r.size === -1 ? 1 : r.size) : typeof r.data == "number" ? (e = r.size ?? Ti(r.data), t = St(e)) : typeof r.data == "bigint" ? (e = r.size ?? On(r.data), t = St(e)) : typeof r.data == "string" ? (e = r.data.length, t = St(e)) : r.data instanceof Uint8Array ? (e = r.data.byteLength, t = r.size ?? St(e)) : r.data instanceof Wt ? (e = 4, t = 1) : r.data instanceof ki ? (e = 8, t = 1) : r.data instanceof hs ? (e = r.size ?? Nn(r.data.value), t = St(e)) : (y(r.data instanceof lt), e = Pe.encode(r.data.value).length, t = St(e)), Ti(r.id) + t + e;
}, vo = Date.UTC(2001, 0, 1), Io = 8, We = 2, dt = 2 * Io, Ao = (r) => {
  if (r.remainingLength < 1)
    return null;
  const e = W(r);
  if (r.skip(-1), e === 0)
    return null;
  let t = 1, i = 128;
  for (; (e & i) === 0; )
    t++, i >>= 1;
  return r.remainingLength < t ? null : t;
}, vr = (r) => {
  if (r.remainingLength < 1)
    return null;
  const e = W(r);
  if (e === 0)
    return null;
  let t = 1, i = 128;
  for (; (e & i) === 0; )
    t++, i >>= 1;
  if (r.remainingLength < t - 1)
    return null;
  let n = e & i - 1;
  for (let a = 1; a < t; a++)
    n *= 256, n += W(r);
  return n;
}, $ = (r, e) => {
  if (e > 8)
    throw new Error("Bad unsigned int size " + e);
  let t = 0;
  for (let i = 0; i < e; i++)
    t *= 256, t += W(r);
  return t;
}, Bo = (r, e) => {
  if (e > 8)
    throw new Error("Bad unsigned int size " + e);
  let t = 0n;
  for (let i = 0; i < e; i++)
    t <<= 8n, t += BigInt(W(r));
  return t;
}, ql = (r, e) => e === 0 ? 0n : BigInt.asIntN(8 * e, Bo(r, e)), Fo = (r) => {
  const e = Ao(r);
  return e === null || r.remainingLength < e ? null : $(r, e);
}, Ro = (r) => {
  const e = r.filePos, t = vr(r);
  if (t === null)
    return null;
  const i = r.filePos - e;
  if (t !== 2 ** (7 * i) - 1)
    return t;
}, nt = (r) => {
  y(r.remainingLength >= We);
  const e = Fo(r);
  if (e === null)
    return null;
  const t = Ro(r);
  return t === null ? null : { id: e, size: t };
}, sr = (r, e) => {
  const t = K(r, e);
  let i = "";
  for (let n = 0; n < e && t[n] !== 0; n++)
    i += String.fromCharCode(t[n]);
  return i;
}, Jt = (r, e) => {
  const t = K(r, e);
  let i = 0;
  for (; i < e && t[i] !== 0; )
    i += 1;
  return Ye.decode(t.subarray(0, i));
}, er = (r, e) => {
  if (e === 0)
    return 0;
  if (e !== 4 && e !== 8)
    throw new Error("Bad float size " + e);
  return e === 4 ? yd(r) : lc(r);
}, Wn = async (r, e, t, i) => {
  const n = new Set(t);
  let a = e;
  for (; i === null || a < i; ) {
    let s = r.requestSliceRange(a, We, dt);
    if (M(s) && (s = await s), !s)
      break;
    const o = nt(s);
    if (!o)
      break;
    if (n.has(o.id))
      return { pos: a, found: !0 };
    ct(o.size), a = s.filePos + o.size;
  }
  return { pos: i !== null && i > a ? i : a, found: !1 };
}, Mo = async (r, e, t, i) => {
  const a = new Set(t);
  let s = e;
  for (; s < i; ) {
    let o = r.requestSliceRange(s, 0, Math.min(65536, i - s));
    if (M(o) && (o = await o), !o || o.length === 0)
      break;
    const c = Math.max(o.length - Io, 1);
    for (let l = 0; l < c; l++) {
      o.filePos = s;
      const u = Fo(o);
      if (u !== null && a.has(u))
        return s;
      s++;
    }
  }
  return null;
}, xe = {
  avc: "V_MPEG4/ISO/AVC",
  hevc: "V_MPEGH/ISO/HEVC",
  vp8: "V_VP8",
  vp9: "V_VP9",
  av1: "V_AV1",
  prores: "V_PRORES",
  aac: "A_AAC",
  mp3: "A_MPEG/L3",
  opus: "A_OPUS",
  vorbis: "A_VORBIS",
  flac: "A_FLAC",
  ac3: "A_AC3",
  eac3: "A_EAC3",
  dts: "A_DTS",
  truehd: "A_TRUEHD",
  "pcm-u8": "A_PCM/INT/LIT",
  "pcm-s16": "A_PCM/INT/LIT",
  "pcm-s16be": "A_PCM/INT/BIG",
  "pcm-s24": "A_PCM/INT/LIT",
  "pcm-s24be": "A_PCM/INT/BIG",
  "pcm-s32": "A_PCM/INT/LIT",
  "pcm-s32be": "A_PCM/INT/BIG",
  "pcm-f32": "A_PCM/FLOAT/IEEE",
  "pcm-f64": "A_PCM/FLOAT/IEEE",
  webvtt: "S_TEXT/WEBVTT"
};
function ct(r) {
  if (r === void 0)
    throw new Error("Undefined element size is used in a place where it is not supported.");
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const zo = (r) => {
  let t = (r.hasVideo ? "video/" : r.hasAudio ? "audio/" : "application/") + (r.isWebM ? "webm" : "x-matroska");
  if (r.codecStrings.length > 0) {
    const i = [...new Set(r.codecStrings.filter(Boolean))];
    t += `; codecs="${i.join(", ")}"`;
  }
  return t;
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
var or;
(function(r) {
  r[r.None = 0] = "None", r[r.Xiph = 1] = "Xiph", r[r.FixedSize = 2] = "FixedSize", r[r.Ebml = 3] = "Ebml";
})(or || (or = {}));
var Fr;
(function(r) {
  r[r.Block = 1] = "Block", r[r.Private = 2] = "Private", r[r.Next = 4] = "Next";
})(Fr || (Fr = {}));
var Rr;
(function(r) {
  r[r.Zlib = 0] = "Zlib", r[r.Bzlib = 1] = "Bzlib", r[r.lzo1x = 2] = "lzo1x", r[r.HeaderStripping = 3] = "HeaderStripping";
})(Rr || (Rr = {}));
const cn = [
  { id: T.SeekHead, flag: "seekHeadSeen" },
  { id: T.Info, flag: "infoSeen" },
  { id: T.Tracks, flag: "tracksSeen" },
  { id: T.Cues, flag: "cuesSeen" }
], Do = 10 * 2 ** 20, jl = 64;
class $l extends Di {
  constructor(e) {
    super(e), this.readMetadataPromise = null, this.segments = [], this.currentSegment = null, this.currentTrack = null, this.currentCluster = null, this.currentBlock = null, this.currentBlockAdditional = null, this.currentCueTime = null, this.currentDecodingInstruction = null, this.currentProjection = null, this.currentTagTargetIsMovie = !0, this.currentSimpleTagName = null, this.currentAttachedFile = null, this.isWebM = !1, this.claimedSeekTargets = /* @__PURE__ */ new Set(), this.elementNestingDepth = 0, this.reader = e._reader;
  }
  async getTrackBackings() {
    return await this.readMetadata(), this.segments.flatMap((e) => e.tracks.map((t) => t.trackBacking));
  }
  async getMimeType() {
    await this.readMetadata();
    const e = await this.getTrackBackings(), t = await Promise.all(e.map((i) => i.getDecoderConfig().then((n) => n?.codec ?? null)));
    return zo({
      isWebM: this.isWebM,
      hasVideo: this.segments.some((i) => i.tracks.some((n) => n.info?.type === "video")),
      hasAudio: this.segments.some((i) => i.tracks.some((n) => n.info?.type === "audio")),
      codecStrings: t.filter(Boolean)
    });
  }
  async getMetadataTags() {
    await this.readMetadata();
    for (const t of this.segments)
      t.metadataTagsPromise || (this.reader.fileSize !== null ? t.metadataTagsPromise = this.loadSegmentMetadata(t) : t.metadataTagsPromise = Promise.resolve()), await t.metadataTagsPromise;
    let e = {};
    for (const t of this.segments)
      e = { ...e, ...t.metadataTags };
    return e;
  }
  readMetadata() {
    return this.readMetadataPromise ??= (async () => {
      let e = 0;
      for (; ; ) {
        let t = this.reader.requestSliceRange(e, We, dt);
        if (M(t) && (t = await t), !t)
          break;
        const i = nt(t);
        if (!i)
          break;
        const n = i.id;
        let a = i.size;
        const s = t.filePos;
        if (n === T.EBML) {
          ct(a);
          let o = this.reader.requestSlice(s, a);
          if (M(o) && (o = await o), !o)
            break;
          this.readContiguousElements(o);
        } else if (n === T.Segment) {
          if (await this.readSegment(s, a), a === void 0 || this.reader.fileSize === null)
            break;
        } else if (n === T.Cluster) {
          if (this.reader.fileSize === null)
            break;
          a === void 0 && (a = (await Wn(this.reader, s, pi, this.reader.fileSize)).pos - s);
          const o = se(this.segments);
          o && (o.elementEndPos = s + a);
        }
        ct(a), e = s + a;
      }
      if (this.segments.length === 0)
        throw new Error("No Segment element found; the file is invalid or incomplete.");
    })();
  }
  async readSegment(e, t) {
    this.currentSegment = {
      seekHeadSeen: !1,
      infoSeen: !1,
      tracksSeen: !1,
      cuesSeen: !1,
      tagsSeen: !1,
      attachmentsSeen: !1,
      timestampScale: -1,
      timestampFactor: -1,
      duration: -1,
      seekEntries: [],
      tracks: [],
      idToTrack: /* @__PURE__ */ new Map(),
      cuePoints: [],
      dataStartPos: e,
      elementEndPos: t === void 0 ? null : e + t,
      clusterSeekStartPos: e,
      lastReadCluster: null,
      clusterSummaries: /* @__PURE__ */ new Map(),
      metadataTags: {},
      metadataTagsPromise: null
    }, this.segments.push(this.currentSegment);
    let i = e;
    const n = /* @__PURE__ */ new Set();
    for (; this.currentSegment.elementEndPos === null || i < this.currentSegment.elementEndPos; ) {
      let o = this.reader.requestSliceRange(i, We, dt);
      if (M(o) && (o = await o), !o)
        break;
      const c = i, l = nt(o);
      if (!l || !Lr.includes(l.id) && l.id !== T.Void) {
        const p = await Mo(this.reader, c + 1, Lr, Math.min(this.currentSegment.elementEndPos ?? 1 / 0, c + Do));
        if (p) {
          i = p;
          continue;
        } else
          break;
      }
      const { id: u, size: d } = l, f = o.filePos, m = cn.findIndex((p) => p.id === u);
      if (m !== -1) {
        const p = cn[m].flag;
        this.currentSegment[p] = !0, u === T.SeekHead && n.add(c - e), ct(d);
        let h = this.reader.requestSlice(f, d);
        M(h) && (h = await h), h && this.readContiguousElements(h);
      } else if (u === T.Tags || u === T.Attachments) {
        u === T.Tags ? this.currentSegment.tagsSeen = !0 : this.currentSegment.attachmentsSeen = !0, ct(d);
        let p = this.reader.requestSlice(f, d);
        M(p) && (p = await p), p && this.readContiguousElements(p);
      } else if (u === T.Cluster) {
        this.currentSegment.clusterSeekStartPos = c;
        break;
      }
      if (d === void 0)
        break;
      i = f + d;
    }
    if (this.reader.fileSize !== null)
      for (let o = 0; o < this.currentSegment.seekEntries.length; o++) {
        const c = this.currentSegment.seekEntries[o];
        if (c.id !== T.SeekHead || n.has(c.segmentPosition) || (n.add(c.segmentPosition), !this.claimSeekTarget(e + c.segmentPosition)))
          continue;
        let l = this.reader.requestSliceRange(e + c.segmentPosition, We, dt);
        if (M(l) && (l = await l), !l)
          continue;
        const u = nt(l);
        if (!u || u.id !== T.SeekHead)
          continue;
        const { size: d } = u;
        ct(d);
        let f = this.reader.requestSlice(l.filePos, d);
        M(f) && (f = await f), f && this.readContiguousElements(f);
      }
    if (this.currentSegment.seekEntries.sort((o, c) => o.segmentPosition - c.segmentPosition), this.reader.fileSize !== null)
      for (const o of this.currentSegment.seekEntries) {
        const c = cn.find((p) => p.id === o.id);
        if (!c || this.currentSegment[c.flag] || !this.claimSeekTarget(e + o.segmentPosition))
          continue;
        let l = this.reader.requestSliceRange(e + o.segmentPosition, We, dt);
        if (M(l) && (l = await l), !l)
          continue;
        const u = nt(l);
        if (!u)
          continue;
        const { id: d, size: f } = u;
        if (d !== c.id)
          continue;
        ct(f), this.currentSegment[c.flag] = !0;
        let m = this.reader.requestSlice(l.filePos, f);
        M(m) && (m = await m), m && this.readContiguousElements(m);
      }
    this.currentSegment.timestampScale === -1 && (this.currentSegment.timestampScale = 1e6, this.currentSegment.timestampFactor = 1e9 / 1e6);
    for (const o of this.currentSegment.tracks)
      o.defaultDurationNs !== null && (o.defaultDuration = this.currentSegment.timestampFactor * o.defaultDurationNs / 1e9), o.codecDelay = Math.round(this.currentSegment.timestampFactor * o.codecDelayNs / 1e9);
    for (const o of this.currentSegment.cuePoints) {
      const c = this.currentSegment.idToTrack.get(o.trackId);
      c && c.cuePoints.push(o);
    }
    for (const o of this.currentSegment.tracks) {
      const c = o.cuePoints;
      c.sort((u, d) => u.time - d.time);
      let l = 0;
      for (const u of c)
        (l === 0 || u.time !== c[l - 1].time) && (c[l++] = u);
      c.length = l;
    }
    let a = null, s = -1 / 0;
    for (const o of this.currentSegment.tracks)
      o.cuePoints.length > s && (s = o.cuePoints.length, a = o);
    for (const o of this.currentSegment.tracks)
      o.cuePoints.length === 0 && (o.cuePoints = a.cuePoints);
    this.currentSegment = null;
  }
  async readCluster(e, t) {
    if (t.lastReadCluster?.elementStartPos === e)
      return t.lastReadCluster;
    let i = this.reader.requestSliceRange(e, We, dt);
    M(i) && (i = await i), y(i);
    const n = e, a = nt(i);
    y(a);
    const s = a.id;
    y(s === T.Cluster);
    let o = a.size;
    const c = i.filePos;
    o === void 0 && (o = (await Wn(this.reader, c, pi, t.elementEndPos)).pos - c);
    let l = this.reader.requestSliceRange(c, 0, o);
    M(l) && (l = await l);
    const u = {
      segment: t,
      elementStartPos: n,
      elementEndPos: c + o,
      dataStartPos: c,
      timestamp: -1,
      trackData: /* @__PURE__ */ new Map()
    };
    if (l) {
      this.currentCluster = u;
      try {
        const d = this.readContiguousElements(l, pi);
        u.elementEndPos = d;
      } finally {
        this.currentCluster = null, this.currentBlock = null;
      }
    }
    for (const [, d] of u.trackData) {
      const f = d.track;
      y(d.blocks.length > 0);
      const m = f.info?.type === "audio" ? f.info.codec : null, p = m !== null && (f.decodingInstructions.length === 0 || !Bc.includes(m));
      for (const C of d.blocks) {
        if (C.timestamp += u.timestamp, C.frames = this.getBlockFrames(C), p) {
          C.isKeyFrame = !1;
          for (const b of C.frames) {
            const k = C.data.subarray(b.offset, b.offset + b.size);
            b.isKeyFrame = Ps(m, k) === "key", C.isKeyFrame ||= b.isKeyFrame;
          }
        }
        d.hasKeyFrame ||= C.isKeyFrame;
      }
      d.presentationTimestamps = d.blocks.map((C, b) => ({ timestamp: C.timestamp, blockIndex: b })).sort((C, b) => C.timestamp - b.timestamp);
      for (let C = 0; C < d.presentationTimestamps.length; C++) {
        const b = d.presentationTimestamps[C], k = d.blocks[b.blockIndex];
        if (C < d.presentationTimestamps.length - 1) {
          const P = d.presentationTimestamps[C + 1];
          k.duration = P.timestamp - k.timestamp;
        } else k.duration === 0 && f.defaultDuration != null && (k.duration = Math.round(k.frames.length * f.defaultDuration));
      }
      const h = d.blocks[d.presentationTimestamps[0].blockIndex], g = d.blocks[se(d.presentationTimestamps).blockIndex];
      d.startTimestamp = h.timestamp, d.endTimestamp = g.timestamp + g.duration;
      const w = ee(f.clusterPositionCache, d.startTimestamp, (C) => C.startTimestamp), S = f.clusterPositionCache[w], x = f.clusterPositionCache[w + 1];
      (!S || S.elementStartPos < n) && (!x || x.elementStartPos > n) && f.clusterPositionCache.splice(w + 1, 0, {
        elementStartPos: u.elementStartPos,
        startTimestamp: d.startTimestamp,
        hasKeyFrame: d.hasKeyFrame
      });
    }
    return t.lastReadCluster = u, t.clusterSummaries.set(e, {
      elementEndPos: u.elementEndPos,
      trackIds: new Set(u.trackData.keys())
    }), u;
  }
  getTrackDataInCluster(e, t) {
    let i = e.trackData.get(t);
    if (!i) {
      const n = e.segment.idToTrack.get(t);
      if (!n)
        return null;
      i = {
        track: n,
        startTimestamp: 0,
        endTimestamp: 0,
        hasKeyFrame: !1,
        blocks: [],
        presentationTimestamps: [],
        lastBlockDurationResolved: !1
      }, e.trackData.set(t, i);
    }
    return i;
  }
  getBlockFrames(e) {
    if (e.lacing === or.None)
      return [{
        offset: 0,
        size: e.data.byteLength,
        filePos: e.dataFilePos,
        isKeyFrame: e.isKeyFrame
      }];
    const t = _e.tempFromBytes(e.data);
    if (t.length === 0)
      throw new Error("Invalid laced block: no data.");
    const i = [], n = W(t) + 1;
    switch (e.lacing) {
      case or.Xiph:
        {
          let o = 0;
          for (let c = 0; c < n - 1; c++) {
            let l = 0;
            for (; t.bufferPos < t.length; ) {
              const u = W(t);
              if (l += u, u < 255) {
                i.push(l), o += l;
                break;
              }
            }
          }
          i.push(t.length - (t.bufferPos + o));
        }
        break;
      case or.FixedSize:
        {
          const o = t.length - 1, c = Math.floor(o / n);
          for (let l = 0; l < n; l++)
            i.push(c);
        }
        break;
      case or.Ebml:
        {
          if (n === 1) {
            i.push(t.length - t.bufferPos);
            break;
          }
          const o = vr(t);
          if (o === null)
            throw new Error("Invalid EBML lacing: bad frame size.");
          let c = o;
          i.push(c);
          let l = c;
          for (let u = 1; u < n - 1; u++) {
            const d = t.bufferPos, f = vr(t);
            if (f === null)
              throw new Error("Invalid EBML lacing: bad frame size.");
            const m = f, h = (1 << (t.bufferPos - d) * 7 - 1) - 1, g = m - h;
            c += g, i.push(c), l += c;
          }
          i.push(t.length - (t.bufferPos + l));
        }
        break;
      default:
        y(!1);
    }
    if (i.length !== n || i.some((o) => o <= 0))
      throw new Error("Invalid block lacing: frame sizes don't match the block.");
    const a = [];
    let s = t.bufferPos;
    for (const o of i)
      a.push({
        offset: s,
        size: o,
        filePos: e.dataFilePos + s,
        isKeyFrame: e.isKeyFrame
      }), s += o;
    return a;
  }
  async loadSegmentMetadata(e) {
    for (const t of e.seekEntries) {
      if (!(t.id === T.Tags && !e.tagsSeen)) {
        if (!(t.id === T.Attachments && !e.attachmentsSeen)) continue;
      }
      if (!this.claimSeekTarget(e.dataStartPos + t.segmentPosition))
        continue;
      let i = this.reader.requestSliceRange(e.dataStartPos + t.segmentPosition, We, dt);
      if (M(i) && (i = await i), !i)
        continue;
      const n = nt(i);
      if (!n || n.id !== t.id)
        continue;
      const { size: a } = n;
      ct(a);
      let s = this.reader.requestSlice(i.filePos, a);
      if (M(s) && (s = await s), s) {
        y(!this.currentSegment), this.currentSegment = e;
        try {
          this.readContiguousElements(s);
        } finally {
          this.currentSegment = null;
        }
      }
      t.id === T.Tags ? e.tagsSeen = !0 : t.id === T.Attachments && (e.attachmentsSeen = !0);
    }
  }
  claimSeekTarget(e) {
    return this.claimedSeekTargets.has(e) ? !1 : (this.claimedSeekTargets.add(e), !0);
  }
  readContiguousElements(e, t) {
    if (this.elementNestingDepth === jl)
      throw new Error("Invalid file: elements are nested too deeply.");
    this.elementNestingDepth++;
    try {
      for (; e.remainingLength >= We; ) {
        const i = e.filePos;
        if (!this.traverseElement(e, t))
          return i;
      }
      return e.filePos;
    } finally {
      this.elementNestingDepth--;
    }
  }
  traverseElement(e, t) {
    const i = nt(e);
    if (!i || t && t.includes(i.id))
      return !1;
    const { id: n, size: a } = i, s = e.filePos;
    if (ct(a), s + a > e.end)
      return !1;
    switch (n) {
      case T.DocType:
        this.isWebM = sr(e, a) === "webm";
        break;
      case T.Seek:
        {
          if (!this.currentSegment)
            break;
          const o = { id: -1, segmentPosition: -1 };
          this.currentSegment.seekEntries.push(o), this.readContiguousElements(e.slice(s, a)), (o.id === -1 || o.segmentPosition === -1) && this.currentSegment.seekEntries.pop();
        }
        break;
      case T.SeekID:
        {
          const o = this.currentSegment?.seekEntries[this.currentSegment.seekEntries.length - 1];
          if (!o)
            break;
          o.id = $(e, a);
        }
        break;
      case T.SeekPosition:
        {
          const o = this.currentSegment?.seekEntries[this.currentSegment.seekEntries.length - 1];
          if (!o)
            break;
          o.segmentPosition = $(e, a);
        }
        break;
      case T.TimestampScale:
        {
          if (!this.currentSegment)
            break;
          const o = a === 0 ? 1e6 : $(e, a);
          if (o === 0)
            throw new Error("Invalid TimestampScale element: must not be 0.");
          this.currentSegment.timestampScale = o, this.currentSegment.timestampFactor = 1e9 / o;
        }
        break;
      case T.Duration:
        {
          if (!this.currentSegment)
            break;
          this.currentSegment.duration = er(e, a);
        }
        break;
      case T.DateUTC:
        {
          if (!this.currentSegment)
            break;
          const o = ql(e, a);
          this.currentSegment.metadataTags.creationTime = new Date(vo + Number(o / 1000000n));
        }
        break;
      case T.Title:
        {
          if (!this.currentSegment)
            break;
          this.currentSegment.metadataTags.title ??= Jt(e, a);
        }
        break;
      case T.TrackEntry:
        {
          if (!this.currentSegment || (this.currentTrack = {
            id: -1,
            segment: this.currentSegment,
            demuxer: this,
            clusterPositionCache: [],
            cuePoints: [],
            disposition: {
              ...Ri,
              primary: !1
            },
            trackBacking: null,
            codecId: null,
            codecPrivate: null,
            defaultDuration: null,
            defaultDurationNs: null,
            codecDelay: 0,
            codecDelayNs: 0,
            name: null,
            languageCode: "eng",
            // The default in Matroska
            hasLanguageBcp47: !1,
            decodingInstructions: [],
            info: null
          }, this.readContiguousElements(e.slice(s, a)), !this.currentTrack))
            break;
          if (this.currentTrack.decodingInstructions.some((o) => o.data?.type !== "decompress" || o.scope !== Fr.Block || o.data.algorithm !== Rr.HeaderStripping) && (N._warn(`Track #${this.currentTrack.id} has an unsupported content encoding; dropping.`), this.currentTrack = null), this.currentTrack && this.currentSegment.idToTrack.has(this.currentTrack.id) && (N._warn(`Track #${this.currentTrack.id} is defined more than once; dropping.`), this.currentTrack = null), this.currentTrack && this.currentTrack.id !== -1 && this.currentTrack.codecId && this.currentTrack.info) {
            const o = this.currentTrack.codecId.indexOf("/"), c = o === -1 ? this.currentTrack.codecId : this.currentTrack.codecId.slice(0, o);
            if (this.currentTrack.info.type === "video" && this.currentTrack.info.width !== -1 && this.currentTrack.info.height !== -1) {
              this.currentTrack.info.squarePixelWidth = this.currentTrack.info.width, this.currentTrack.info.squarePixelHeight = this.currentTrack.info.height;
              let l = this.currentTrack.info.displayWidth, u = this.currentTrack.info.displayHeight;
              const d = this.currentTrack.info.stereoMode;
              if (l !== null && [1, 8, 9, 11].includes(d) && (l *= 2), u !== null && [2, 3, 6, 7].includes(d) && (u *= 2), this.currentTrack.info.displayUnit === 0 && (l ??= this.currentTrack.info.width, u ??= this.currentTrack.info.height), this.currentTrack.info.displayUnit !== 4 && l !== null && u !== null) {
                const m = l * this.currentTrack.info.height, p = u * this.currentTrack.info.width;
                m > 0 && p > 0 && (m > p ? this.currentTrack.info.squarePixelWidth = Math.round(this.currentTrack.info.width * m / p) : this.currentTrack.info.squarePixelHeight = Math.round(this.currentTrack.info.height * p / m));
              }
              if (this.currentTrack.codecId === xe.avc)
                this.currentTrack.info.codec = "avc", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate;
              else if (this.currentTrack.codecId === xe.hevc)
                this.currentTrack.info.codec = "hevc", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate;
              else if (c === xe.vp8)
                this.currentTrack.info.codec = "vp8";
              else if (c === xe.vp9)
                this.currentTrack.info.codec = "vp9";
              else if (c === xe.av1)
                this.currentTrack.info.codec = "av1";
              else if (c === xe.prores) {
                const m = this.currentTrack.codecPrivate ? Ye.decode(this.currentTrack.codecPrivate) : "";
                Qt.includes(m) && (this.currentTrack.info.codec = "prores", this.currentTrack.info.proresFormat = m);
              }
              const f = this.currentTrack;
              this.currentTrack.trackBacking = new Kl(f), this.currentSegment.tracks.push(this.currentTrack), this.currentSegment.idToTrack.set(this.currentTrack.id, this.currentTrack);
            } else if (this.currentTrack.info.type === "audio") {
              if (this.currentTrack.info.outputSampleRate !== null && (this.currentTrack.info.sampleRate = this.currentTrack.info.outputSampleRate), c === xe.aac) {
                if (this.currentTrack.info.codec = "aac", this.currentTrack.info.aacCodecInfo = {
                  isMpeg2: this.currentTrack.codecId.includes("MPEG2"),
                  objectType: null
                }, this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate, !this.currentTrack.codecPrivate && this.currentTrack.codecId !== xe.aac) {
                  const u = this.currentTrack.codecId.split("/")[2] ?? "", d = ["MAIN", "LC", "SSR", "LTP"].indexOf(u) + 1;
                  if (d === 0)
                    throw new Error(`Unknown Matroska AAC codec ID '${this.currentTrack.codecId}'.`);
                  const f = this.currentTrack.codecId.endsWith("/SBR");
                  f && this.currentTrack.info.outputSampleRate === null && (this.currentTrack.info.sampleRate *= 2), this.currentTrack.info.codecDescription = Mi({
                    objectType: f ? 5 : d,
                    outputSampleRate: this.currentTrack.info.sampleRate,
                    outputNumberOfChannels: this.currentTrack.info.numberOfChannels,
                    programConfigElement: null
                  });
                }
              } else this.currentTrack.codecId === xe.mp3 ? this.currentTrack.info.codec = "mp3" : c === xe.opus ? (this.currentTrack.info.codec = "opus", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate, this.currentTrack.info.sampleRate = zt) : c === xe.vorbis ? (this.currentTrack.info.codec = "vorbis", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate) : c === xe.flac ? (this.currentTrack.info.codec = "flac", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate) : c === xe.ac3 ? (this.currentTrack.info.codec = "ac3", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate) : c === xe.eac3 ? (this.currentTrack.info.codec = "eac3", this.currentTrack.info.codecDescription = this.currentTrack.codecPrivate) : c === xe.dts ? (this.currentTrack.info.codec = "dts", this.currentTrack.codecId === "A_DTS/EXPRESS" ? this.currentTrack.info.dtsFormat = "dtse" : this.currentTrack.codecId === "A_DTS/LOSSLESS" && (this.currentTrack.info.dtsFormat = "dtsl")) : c === xe.truehd ? this.currentTrack.info.codec = "truehd" : this.currentTrack.codecId === "A_PCM/INT/LIT" ? this.currentTrack.info.bitDepth === 8 ? this.currentTrack.info.codec = "pcm-u8" : this.currentTrack.info.bitDepth === 16 ? this.currentTrack.info.codec = "pcm-s16" : this.currentTrack.info.bitDepth === 24 ? this.currentTrack.info.codec = "pcm-s24" : this.currentTrack.info.bitDepth === 32 && (this.currentTrack.info.codec = "pcm-s32") : this.currentTrack.codecId === "A_PCM/INT/BIG" ? this.currentTrack.info.bitDepth === 8 ? this.currentTrack.info.codec = "pcm-u8" : this.currentTrack.info.bitDepth === 16 ? this.currentTrack.info.codec = "pcm-s16be" : this.currentTrack.info.bitDepth === 24 ? this.currentTrack.info.codec = "pcm-s24be" : this.currentTrack.info.bitDepth === 32 && (this.currentTrack.info.codec = "pcm-s32be") : this.currentTrack.codecId === "A_PCM/FLOAT/IEEE" && (this.currentTrack.info.bitDepth === 32 ? this.currentTrack.info.codec = "pcm-f32" : this.currentTrack.info.bitDepth === 64 && (this.currentTrack.info.codec = "pcm-f64"));
              const l = this.currentTrack;
              this.currentTrack.trackBacking = new Ql(l), this.currentSegment.tracks.push(this.currentTrack), this.currentSegment.idToTrack.set(this.currentTrack.id, this.currentTrack);
            }
          }
          this.currentTrack = null;
        }
        break;
      case T.TrackNumber:
        {
          if (!this.currentTrack)
            break;
          this.currentTrack.id = $(e, a);
        }
        break;
      case T.TrackType:
        {
          if (!this.currentTrack)
            break;
          const o = $(e, a);
          o === 1 ? this.currentTrack.info = {
            type: "video",
            width: -1,
            height: -1,
            displayWidth: null,
            displayHeight: null,
            displayUnit: 0,
            // Pixels
            stereoMode: 0,
            // Mono
            squarePixelWidth: -1,
            squarePixelHeight: -1,
            horizontalScale: 1,
            verticalScale: 1,
            rotation: 0,
            codec: null,
            codecDescription: null,
            colorSpace: { ...oo },
            alphaMode: !1,
            proresFormat: null
          } : o === 2 && (this.currentTrack.info = {
            type: "audio",
            numberOfChannels: 1,
            // Default value
            sampleRate: 8e3,
            // Default value
            outputSampleRate: null,
            bitDepth: -1,
            codec: null,
            codecDescription: null,
            aacCodecInfo: null,
            dtsFormat: null
          });
        }
        break;
      case T.FlagEnabled:
        {
          if (!this.currentTrack)
            break;
          (a === 0 ? 1 : $(e, a)) || (this.currentTrack = null);
        }
        break;
      case T.FlagDefault:
        {
          if (!this.currentTrack)
            break;
          this.currentTrack.disposition.default = a === 0 || !!$(e, a);
        }
        break;
      case T.FlagForced:
        {
          if (!this.currentTrack)
            break;
          this.currentTrack.disposition.forced = !!$(e, a);
        }
        break;
      case T.FlagOriginal:
        {
          if (!this.currentTrack)
            break;
          this.currentTrack.disposition.original = !!$(e, a);
        }
        break;
      case T.FlagHearingImpaired:
        {
          if (!this.currentTrack)
            break;
          this.currentTrack.disposition.hearingImpaired = !!$(e, a);
        }
        break;
      case T.FlagVisualImpaired:
        {
          if (!this.currentTrack)
            break;
          this.currentTrack.disposition.visuallyImpaired = !!$(e, a);
        }
        break;
      case T.FlagCommentary:
        {
          if (!this.currentTrack)
            break;
          this.currentTrack.disposition.commentary = !!$(e, a);
        }
        break;
      case T.CodecID:
        {
          if (!this.currentTrack)
            break;
          this.currentTrack.codecId = sr(e, a);
        }
        break;
      case T.CodecPrivate:
        {
          if (!this.currentTrack)
            break;
          this.currentTrack.codecPrivate = K(e, a);
        }
        break;
      case T.DefaultDuration:
        {
          if (!this.currentTrack)
            break;
          this.currentTrack.defaultDurationNs = $(e, a);
        }
        break;
      case T.CodecDelay:
        {
          if (!this.currentTrack)
            break;
          this.currentTrack.codecDelayNs = $(e, a);
        }
        break;
      case T.Name:
        {
          if (!this.currentTrack)
            break;
          this.currentTrack.name = Jt(e, a);
        }
        break;
      case T.Language:
        {
          if (!this.currentTrack || this.currentTrack.hasLanguageBcp47)
            break;
          this.currentTrack.languageCode = a === 0 ? "eng" : sr(e, a), Wr(this.currentTrack.languageCode) || (this.currentTrack.languageCode = It);
        }
        break;
      case T.LanguageBCP47:
        {
          if (!this.currentTrack)
            break;
          const c = sr(e, a).split("-")[0];
          c ? this.currentTrack.languageCode = c : this.currentTrack.languageCode = It, this.currentTrack.hasLanguageBcp47 = !0;
        }
        break;
      case T.Video:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          this.readContiguousElements(e.slice(s, a));
        }
        break;
      case T.PixelWidth:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          this.currentTrack.info.width = $(e, a);
        }
        break;
      case T.PixelHeight:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          this.currentTrack.info.height = $(e, a);
        }
        break;
      case T.DisplayWidth:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          this.currentTrack.info.displayWidth = $(e, a);
        }
        break;
      case T.DisplayHeight:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          this.currentTrack.info.displayHeight = $(e, a);
        }
        break;
      case T.DisplayUnit:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          this.currentTrack.info.displayUnit = $(e, a);
        }
        break;
      case T.StereoMode:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          this.currentTrack.info.stereoMode = $(e, a);
        }
        break;
      case T.AlphaMode:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          this.currentTrack.info.alphaMode = $(e, a) === 1;
        }
        break;
      case T.Colour:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          this.readContiguousElements(e.slice(s, a));
        }
        break;
      case T.MatrixCoefficients:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          const o = a === 0 ? 2 : $(e, a), c = mt[o];
          this.currentTrack.info.colorSpace.matrix = c;
        }
        break;
      case T.Range:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          const o = $(e, a);
          this.currentTrack.info.colorSpace.fullRange = o === 1 || o === 2 ? o === 2 : void 0;
        }
        break;
      case T.TransferCharacteristics:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          const o = a === 0 ? 2 : $(e, a), c = ht[o];
          this.currentTrack.info.colorSpace.transfer = c;
        }
        break;
      case T.Primaries:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          const o = a === 0 ? 2 : $(e, a), c = ft[o];
          this.currentTrack.info.colorSpace.primaries = c;
        }
        break;
      case T.Projection:
        {
          if (this.currentTrack?.info?.type !== "video")
            break;
          const o = this.currentTrack.info, c = {
            type: 0,
            // Rectangular
            yaw: 0,
            pitch: 0,
            roll: 0
          };
          if (this.currentProjection = c, this.readContiguousElements(e.slice(s, a)), this.currentProjection = null, c.type !== 0)
            break;
          const l = (u) => {
            try {
              return Math.round(Math.cos(ur(u) * Ja));
            } catch {
              return 1;
            }
          };
          o.horizontalScale = l(c.yaw), o.verticalScale = l(c.pitch);
          try {
            o.rotation = ur(-c.roll);
          } catch {
          }
        }
        break;
      case T.ProjectionType:
        {
          if (!this.currentProjection)
            break;
          this.currentProjection.type = $(e, a);
        }
        break;
      case T.ProjectionPoseYaw:
        {
          if (!this.currentProjection)
            break;
          this.currentProjection.yaw = er(e, a);
        }
        break;
      case T.ProjectionPosePitch:
        {
          if (!this.currentProjection)
            break;
          this.currentProjection.pitch = er(e, a);
        }
        break;
      case T.ProjectionPoseRoll:
        {
          if (!this.currentProjection)
            break;
          this.currentProjection.roll = er(e, a);
        }
        break;
      case T.Audio:
        {
          if (this.currentTrack?.info?.type !== "audio")
            break;
          this.readContiguousElements(e.slice(s, a));
        }
        break;
      case T.SamplingFrequency:
        {
          if (this.currentTrack?.info?.type !== "audio")
            break;
          const o = a === 0 ? 8e3 : er(e, a);
          if (!(o > 0) || !Number.isFinite(o))
            throw new Error("Invalid SamplingFrequency element: must be a positive, finite number.");
          this.currentTrack.info.sampleRate = o;
        }
        break;
      case T.OutputSamplingFrequency:
        {
          if (this.currentTrack?.info?.type !== "audio")
            break;
          const o = er(e, a);
          if (!(o > 0) || !Number.isFinite(o))
            throw new Error("Invalid OutputSamplingFrequency element: must be a positive, finite number.");
          this.currentTrack.info.outputSampleRate = o;
        }
        break;
      case T.Channels:
        {
          if (this.currentTrack?.info?.type !== "audio")
            break;
          const o = a === 0 ? 1 : $(e, a);
          if (o === 0)
            throw new Error("Invalid Channels element: must not be 0.");
          this.currentTrack.info.numberOfChannels = o;
        }
        break;
      case T.BitDepth:
        {
          if (this.currentTrack?.info?.type !== "audio")
            break;
          this.currentTrack.info.bitDepth = $(e, a);
        }
        break;
      case T.CuePoint:
        {
          if (!this.currentSegment)
            break;
          this.readContiguousElements(e.slice(s, a)), this.currentCueTime = null;
        }
        break;
      case T.CueTime:
        this.currentCueTime = $(e, a);
        break;
      case T.CueTrackPositions:
        {
          if (this.currentCueTime === null || !this.currentSegment)
            break;
          const o = { time: this.currentCueTime, trackId: -1, clusterPosition: -1 };
          this.currentSegment.cuePoints.push(o), this.readContiguousElements(e.slice(s, a)), (o.trackId === -1 || o.clusterPosition === -1) && this.currentSegment.cuePoints.pop();
        }
        break;
      case T.CueTrack:
        {
          const o = this.currentSegment?.cuePoints[this.currentSegment.cuePoints.length - 1];
          if (!o)
            break;
          o.trackId = $(e, a);
        }
        break;
      case T.CueClusterPosition:
        {
          const o = this.currentSegment?.cuePoints[this.currentSegment.cuePoints.length - 1];
          if (!o)
            break;
          y(this.currentSegment), o.clusterPosition = this.currentSegment.dataStartPos + $(e, a);
        }
        break;
      case T.Timestamp:
        {
          if (!this.currentCluster)
            break;
          this.currentCluster.timestamp = $(e, a);
        }
        break;
      case T.SimpleBlock:
        {
          if (!this.currentCluster)
            break;
          const o = e.slice(s, a), c = vr(o);
          if (c === null || o.remainingLength < 3)
            break;
          const l = this.getTrackDataInCluster(this.currentCluster, c);
          if (!l)
            break;
          const u = $n(o), d = W(o), f = d >> 1 & 3, m = !!(d & 128), p = o.filePos, h = K(o, o.remainingLength);
          l.blocks.push({
            timestamp: u,
            // We'll add the cluster's timestamp to this later
            duration: 0,
            // Will set later
            isKeyFrame: m,
            data: h,
            dataFilePos: p,
            lacing: f,
            frames: [],
            // Will set later
            processed: !1,
            mainAdditional: null
          });
        }
        break;
      case T.BlockGroup:
        {
          if (!this.currentCluster)
            break;
          this.readContiguousElements(e.slice(s, a)), this.currentBlock = null;
        }
        break;
      case T.Block:
        {
          if (!this.currentCluster)
            break;
          const o = e.slice(s, a), c = vr(o);
          if (c === null || o.remainingLength < 3)
            break;
          const l = this.getTrackDataInCluster(this.currentCluster, c);
          if (!l)
            break;
          const u = $n(o), f = W(o) >> 1 & 3, m = o.filePos, p = K(o, o.remainingLength);
          this.currentBlock = {
            timestamp: u,
            // We'll add the cluster's timestamp to this later
            duration: 0,
            // Will set later
            isKeyFrame: !0,
            data: p,
            dataFilePos: m,
            lacing: f,
            frames: [],
            // Will set later
            processed: !1,
            mainAdditional: null
          }, l.blocks.push(this.currentBlock);
        }
        break;
      case T.BlockAdditions:
        this.readContiguousElements(e.slice(s, a));
        break;
      case T.BlockMore:
        {
          const o = this.currentBlock;
          if (!o)
            break;
          const c = {
            addId: 1,
            data: null
          };
          this.currentBlockAdditional = c, this.readContiguousElements(e.slice(s, a)), c.data && c.addId === 1 && (o.mainAdditional = c.data), this.currentBlockAdditional = null;
        }
        break;
      case T.BlockAdditional:
        {
          if (!this.currentBlockAdditional)
            break;
          this.currentBlockAdditional.data = K(e, a);
        }
        break;
      case T.BlockAddID:
        {
          if (!this.currentBlockAdditional)
            break;
          this.currentBlockAdditional.addId = a === 0 ? 1 : $(e, a);
        }
        break;
      case T.BlockDuration:
        {
          if (!this.currentBlock)
            break;
          this.currentBlock.duration = $(e, a);
        }
        break;
      case T.ReferenceBlock:
        {
          if (!this.currentBlock)
            break;
          this.currentBlock.isKeyFrame = !1;
        }
        break;
      case T.Tag:
        this.currentTagTargetIsMovie = !0, this.readContiguousElements(e.slice(s, a));
        break;
      case T.Targets:
        this.readContiguousElements(e.slice(s, a));
        break;
      case T.TargetTypeValue:
        (a === 0 ? 50 : $(e, a)) !== 50 && (this.currentTagTargetIsMovie = !1);
        break;
      case T.TagTrackUID:
      case T.TagEditionUID:
      case T.TagChapterUID:
      case T.TagAttachmentUID:
        this.currentTagTargetIsMovie = !1;
        break;
      case T.SimpleTag:
        {
          if (!this.currentTagTargetIsMovie)
            break;
          this.currentSimpleTagName = null, this.readContiguousElements(e.slice(s, a));
        }
        break;
      case T.TagName:
        this.currentSimpleTagName = Jt(e, a);
        break;
      case T.TagString:
        {
          if (!this.currentSimpleTagName)
            break;
          const o = Jt(e, a);
          this.processTagValue(this.currentSimpleTagName, o);
        }
        break;
      case T.TagBinary:
        {
          if (!this.currentSimpleTagName)
            break;
          const o = K(e, a);
          this.processTagValue(this.currentSimpleTagName, o);
        }
        break;
      case T.AttachedFile:
        {
          if (!this.currentSegment || this.currentAttachedFile)
            break;
          this.currentAttachedFile = {
            fileUid: null,
            fileName: null,
            fileMediaType: null,
            fileData: null,
            fileDescription: null
          }, this.readContiguousElements(e.slice(s, a));
          const o = this.currentSegment.metadataTags;
          if (this.currentAttachedFile.fileUid && this.currentAttachedFile.fileData && (o.raw ??= {}, o.raw[this.currentAttachedFile.fileUid.toString()] = new cs(this.currentAttachedFile.fileData, this.currentAttachedFile.fileMediaType ?? void 0, this.currentAttachedFile.fileName ?? void 0, this.currentAttachedFile.fileDescription ?? void 0)), this.currentAttachedFile.fileMediaType?.startsWith("image/") && this.currentAttachedFile.fileData) {
            const c = this.currentAttachedFile.fileName;
            let l = "unknown";
            if (c) {
              const u = c.toLowerCase();
              u.startsWith("cover.") ? l = "coverFront" : u.startsWith("back.") && (l = "coverBack");
            }
            o.images ??= [], o.images.push({
              data: this.currentAttachedFile.fileData,
              mimeType: this.currentAttachedFile.fileMediaType,
              kind: l,
              name: this.currentAttachedFile.fileName ?? void 0,
              description: this.currentAttachedFile.fileDescription ?? void 0
            });
          }
          this.currentAttachedFile = null;
        }
        break;
      case T.FileUID:
        {
          if (!this.currentAttachedFile)
            break;
          this.currentAttachedFile.fileUid = Bo(e, a);
        }
        break;
      case T.FileName:
        {
          if (!this.currentAttachedFile)
            break;
          this.currentAttachedFile.fileName = Jt(e, a);
        }
        break;
      case T.FileMediaType:
        {
          if (!this.currentAttachedFile)
            break;
          this.currentAttachedFile.fileMediaType = sr(e, a);
        }
        break;
      case T.FileData:
        {
          if (!this.currentAttachedFile)
            break;
          this.currentAttachedFile.fileData = K(e, a);
        }
        break;
      case T.FileDescription:
        {
          if (!this.currentAttachedFile)
            break;
          this.currentAttachedFile.fileDescription = Jt(e, a);
        }
        break;
      case T.ContentEncodings:
        {
          const o = this.currentTrack;
          if (!o)
            break;
          this.readContiguousElements(e.slice(s, a)), o.decodingInstructions.sort((c, l) => l.order - c.order);
        }
        break;
      case T.ContentEncoding:
        {
          const o = this.currentTrack;
          if (!o)
            break;
          const c = {
            order: 0,
            scope: Fr.Block,
            data: null
          };
          this.currentDecodingInstruction = c, this.readContiguousElements(e.slice(s, a)), c.data && o.decodingInstructions.push(c), this.currentDecodingInstruction = null;
        }
        break;
      case T.ContentEncodingOrder:
        {
          if (!this.currentDecodingInstruction)
            break;
          this.currentDecodingInstruction.order = $(e, a);
        }
        break;
      case T.ContentEncodingScope:
        {
          if (!this.currentDecodingInstruction)
            break;
          this.currentDecodingInstruction.scope = a === 0 ? Fr.Block : $(e, a);
        }
        break;
      case T.ContentCompression:
        {
          if (!this.currentDecodingInstruction)
            break;
          this.currentDecodingInstruction.data = {
            type: "decompress",
            algorithm: Rr.Zlib,
            settings: null
          }, this.readContiguousElements(e.slice(s, a));
        }
        break;
      case T.ContentCompAlgo:
        {
          if (this.currentDecodingInstruction?.data?.type !== "decompress")
            break;
          this.currentDecodingInstruction.data.algorithm = $(e, a);
        }
        break;
      case T.ContentCompSettings:
        {
          if (this.currentDecodingInstruction?.data?.type !== "decompress")
            break;
          this.currentDecodingInstruction.data.settings = K(e, a);
        }
        break;
      case T.ContentEncryption:
        {
          if (!this.currentDecodingInstruction)
            break;
          this.currentDecodingInstruction.data = {
            type: "decrypt"
          };
        }
        break;
    }
    return e.filePos = s + a, !0;
  }
  decodeBlockData(e, t) {
    y(e.decodingInstructions.length > 0);
    let i = t;
    for (const n of e.decodingInstructions)
      switch (y(n.data), n.data.type) {
        case "decompress":
          switch (n.data.algorithm) {
            case Rr.HeaderStripping:
              if (n.data.settings && n.data.settings.length > 0) {
                const a = n.data.settings, s = new Uint8Array(a.length + i.length);
                s.set(a, 0), s.set(i, a.length), i = s;
              }
              break;
          }
          break;
      }
    return i;
  }
  processTagValue(e, t) {
    if (!this.currentSegment?.metadataTags)
      return;
    const i = this.currentSegment.metadataTags;
    if (i.raw ??= {}, i.raw[e] ??= t, typeof t == "string")
      switch (e.toLowerCase()) {
        case "title":
          i.title ??= t;
          break;
        case "description":
          i.description ??= t;
          break;
        case "artist":
          i.artist ??= t;
          break;
        case "album":
          i.album ??= t;
          break;
        case "album_artist":
          i.albumArtist ??= t;
          break;
        case "genre":
          i.genre ??= t;
          break;
        case "bpm":
          {
            const n = Number.parseInt(t, 10);
            Number.isInteger(n) && n > 0 && (i.beatsPerMinute ??= n);
          }
          break;
        case "comment":
          i.comment ??= t;
          break;
        case "lyrics":
          i.lyrics ??= t;
          break;
        case "date":
          {
            const n = bi(t);
            n && (i.date ??= n);
          }
          break;
        case "track_number":
        case "part_number":
          {
            const n = t.split("/"), a = Number.parseInt(n[0], 10), s = n[1] && Number.parseInt(n[1], 10);
            Number.isInteger(a) && a > 0 && (i.trackNumber ??= a), s && Number.isInteger(s) && s > 0 && (i.tracksTotal ??= s);
          }
          break;
        case "disc_number":
        case "disc":
          {
            const n = t.split("/"), a = Number.parseInt(n[0], 10), s = n[1] && Number.parseInt(n[1], 10);
            Number.isInteger(a) && a > 0 && (i.discNumber ??= a), s && Number.isInteger(s) && s > 0 && (i.discsTotal ??= s);
          }
          break;
      }
  }
  getDurationFromMetadata(e) {
    if (e.duration <= 0)
      return null;
    const t = Math.min(...e.tracks.map((i) => i.codecDelay));
    return (e.duration - t) / e.timestampFactor;
  }
}
class Oo {
  constructor(e) {
    this.internalTrack = e, this.packetToClusterLocation = /* @__PURE__ */ new WeakMap();
  }
  getNumber() {
    const e = this.internalTrack.demuxer, t = this.internalTrack.trackBacking.getType();
    let i = 0;
    for (const n of e.segments)
      for (const a of n.tracks)
        if (a.trackBacking.getType() === t && i++, a === this.internalTrack)
          return i;
    y(!1);
  }
  getCodec() {
    throw new Error("Not implemented on base class.");
  }
  getInternalCodecId() {
    return this.internalTrack.codecId;
  }
  getName() {
    return this.internalTrack.name;
  }
  getLanguageCode() {
    return this.internalTrack.languageCode;
  }
  getTimeResolution() {
    return this.internalTrack.segment.timestampFactor;
  }
  isRelativeToUnixEpoch() {
    return !1;
  }
  getUnixTimeForTimestamp() {
    return null;
  }
  getDisposition() {
    return this.internalTrack.disposition;
  }
  getPairingMask() {
    return 1n;
  }
  getBitrate() {
    return null;
  }
  getAverageBitrate() {
    return null;
  }
  async getDurationFromMetadata() {
    return this.internalTrack.demuxer.getDurationFromMetadata(this.internalTrack.segment);
  }
  async getLiveRefreshInterval() {
    return null;
  }
  async getFirstPacket(e) {
    return this.doPacketLookup(
      null,
      (t) => t.trackData.get(this.internalTrack.id) ? {
        blockIndex: 0,
        correctBlockFound: !0
      } : {
        blockIndex: -1,
        correctBlockFound: !1
      },
      -1 / 0,
      // Use -Infinity as a search timestamp to avoid using the cues
      1 / 0,
      () => 0,
      e
    );
  }
  intoTimescale(e) {
    return Ur(e * this.internalTrack.segment.timestampFactor) + this.internalTrack.codecDelay;
  }
  async getPacket(e, t) {
    const i = this.intoTimescale(e);
    return this.doPacketLookup(null, (n) => {
      const a = n.trackData.get(this.internalTrack.id);
      if (!a)
        return { blockIndex: -1, correctBlockFound: !1 };
      const s = ee(a.presentationTimestamps, i, (l) => l.timestamp), o = s !== -1 ? a.presentationTimestamps[s].blockIndex : -1, c = s !== -1 && i < a.endTimestamp;
      return { blockIndex: o, correctBlockFound: c };
    }, i, i, (n) => {
      let a = n.frames.length - 1;
      for (; a > 0 && ci(n, a) > i; )
        a--;
      return a;
    }, t);
  }
  async getNextPacket(e, t) {
    const i = this.packetToClusterLocation.get(e);
    if (i === void 0)
      throw new Error("Packet was not created from this track.");
    const { cluster: n, blockIndex: a, frameIndex: s } = i, o = n.trackData.get(this.internalTrack.id).blocks[a];
    return s + 1 < o.frames.length ? this.fetchPacketInCluster(n, a, () => s + 1, t) : this.doPacketLookup(
      i.cluster,
      (c) => {
        if (c === i.cluster) {
          const l = c.trackData.get(this.internalTrack.id);
          if (i.blockIndex + 1 < l.blocks.length)
            return {
              blockIndex: i.blockIndex + 1,
              correctBlockFound: !0
            };
        } else if (c.trackData.get(this.internalTrack.id))
          return {
            blockIndex: 0,
            correctBlockFound: !0
          };
        return {
          blockIndex: -1,
          correctBlockFound: !1
        };
      },
      -1 / 0,
      // Use -Infinity as a search timestamp to avoid using the cues
      1 / 0,
      () => 0,
      t
    );
  }
  async getKeyPacket(e, t) {
    const i = this.intoTimescale(e);
    return this.doPacketLookup(null, (n) => {
      const a = n.trackData.get(this.internalTrack.id);
      if (!a)
        return { blockIndex: -1, correctBlockFound: !1 };
      const s = Nr(a.presentationTimestamps, (l) => a.blocks[l.blockIndex].isKeyFrame && l.timestamp <= i), o = s !== -1 ? a.presentationTimestamps[s].blockIndex : -1, c = s !== -1 && i < a.endTimestamp;
      return { blockIndex: o, correctBlockFound: c };
    }, i, i, (n) => {
      for (let a = n.frames.length - 1; a > 0; a--)
        if (n.frames[a].isKeyFrame && ci(n, a) <= i)
          return a;
      return n.frames.findIndex((a) => a.isKeyFrame);
    }, t, !0);
  }
  async getNextKeyPacket(e, t) {
    const i = this.packetToClusterLocation.get(e);
    if (i === void 0)
      throw new Error("Packet was not created from this track.");
    const { cluster: n, blockIndex: a, frameIndex: s } = i, c = n.trackData.get(this.internalTrack.id).blocks[a].frames.findIndex((l, u) => u > s && l.isKeyFrame);
    return c !== -1 ? this.fetchPacketInCluster(n, a, () => c, t) : this.doPacketLookup(
      i.cluster,
      (l) => {
        if (l === i.cluster) {
          const u = l.trackData.get(this.internalTrack.id);
          for (let d = i.blockIndex + 1; d < u.blocks.length; d++)
            if (u.blocks[d].isKeyFrame)
              return {
                blockIndex: d,
                correctBlockFound: !0
              };
        } else {
          const u = l.trackData.get(this.internalTrack.id);
          if (u && u.hasKeyFrame) {
            const d = u.blocks.findIndex((f) => f.isKeyFrame);
            return y(d !== -1), {
              blockIndex: d,
              correctBlockFound: !0
            };
          }
        }
        return {
          blockIndex: -1,
          correctBlockFound: !1
        };
      },
      -1 / 0,
      // Use -Infinity as a search timestamp to avoid using the cues
      1 / 0,
      (l) => l.frames.findIndex((u) => u.isKeyFrame),
      t
    );
  }
  async doPacketLookup(e, t, i, n, a, s, o = !1) {
    const c = await this.performClusterLookup(e, t, i, n, o);
    return c && this.fetchPacketInCluster(c.cluster, c.blockIndex, a, s);
  }
  async fetchPacketInCluster(e, t, i, n) {
    const a = e.trackData.get(this.internalTrack.id), s = a.blocks[t];
    y(s);
    const { demuxer: o, decodingInstructions: c, info: l } = this.internalTrack, u = l?.codec === "prores";
    if (!s.processed && (c.length > 0 || u)) {
      const k = s.frames.map((_) => {
        let E = s.data.subarray(_.offset, _.offset + _.size);
        if (c.length > 0 && (E = o.decodeBlockData(this.internalTrack, E)), u && !(E.length >= 8 && E[4] === 105 && E[5] === 99 && E[6] === 112 && E[7] === 102)) {
          const A = new Uint8Array(E.length + 8);
          Y(A).setUint32(0, A.length, !1), A[4] = 105, A[5] = 99, A[6] = 112, A[7] = 102, A.set(E, 8), E = A;
        }
        return E;
      });
      let P = 0;
      for (let _ = 0; _ < k.length; _++)
        s.frames[_].offset = P, s.frames[_].size = k[_].byteLength, P += k[_].byteLength;
      if (k.length === 1)
        s.data = k[0];
      else {
        s.data = new Uint8Array(P);
        for (let _ = 0; _ < k.length; _++)
          s.data.set(k[_], s.frames[_].offset);
      }
    }
    if (s.processed = !0, !a.lastBlockDurationResolved && s.duration === 0 && t === se(a.presentationTimestamps).blockIndex) {
      const k = await this.performClusterLookup(
        e,
        (P) => P !== e && P.trackData.has(this.internalTrack.id) ? {
          blockIndex: 0,
          correctBlockFound: !0
        } : {
          blockIndex: -1,
          correctBlockFound: !1
        },
        -1 / 0,
        // Use -Infinity as a search timestamp to avoid using the cues
        1 / 0
      );
      if (k) {
        const P = k.cluster.trackData.get(this.internalTrack.id).startTimestamp;
        P > s.timestamp && (s.duration = P - s.timestamp, a.endTimestamp = P);
      } else if (l?.type === "audio" && l.codec) {
        const P = {
          codec: $i(l),
          numberOfChannels: l.numberOfChannels,
          sampleRate: l.sampleRate,
          description: l.codecDescription ?? void 0
        };
        try {
          let _ = 0, E = null;
          for (const v of s.frames) {
            const A = s.data.subarray(v.offset, v.offset + v.size);
            _ += Rd(l.codec, P, A, E), E = A;
          }
          s.duration = Math.round(this.internalTrack.segment.timestampFactor * _), a.endTimestamp = s.timestamp + s.duration;
        } catch {
        }
      }
      a.lastBlockDurationResolved = !0;
    }
    const d = i(s), f = s.frames[d];
    y(f);
    const m = s.data.subarray(f.offset, f.offset + f.size), p = n.metadataOnly ? at : m, { codecDelay: h, segment: g } = this.internalTrack, w = ci(s, d), S = (w - h) / g.timestampFactor, x = (ci(s, d + 1) - w) / g.timestampFactor, C = {};
    s.mainAdditional && l?.type === "video" && l.alphaMode && (C.alpha = n.metadataOnly ? at : s.mainAdditional, C.alphaByteLength = s.mainAdditional.byteLength);
    const b = new de(
      p,
      f.isKeyFrame ? "key" : "delta",
      S,
      x,
      f.filePos,
      // Makes for a unique sequence number
      m.byteLength,
      C
    );
    return this.packetToClusterLocation.set(b, {
      cluster: e,
      blockIndex: t,
      frameIndex: d
    }), b;
  }
  /** Looks for a block in the clusters while trying to load as few clusters as possible to retrieve it. */
  async performClusterLookup(e, t, i, n, a = !1) {
    const { demuxer: s, segment: o, cuePoints: c, clusterPositionCache: l } = this.internalTrack;
    let u = null, d = -1;
    if (e) {
      const { blockIndex: h, correctBlockFound: g } = t(e);
      if (g)
        return {
          cluster: e,
          blockIndex: h
        };
      h !== -1 && (u = e, d = h);
    }
    let f = ee(c, i, (h) => h.time), m = ee(l, i, (h) => h.startTimestamp), p = 1 / 0;
    for (; ; ) {
      for (; f !== -1 && c[f].clusterPosition >= p; )
        f--;
      for (; m !== -1 && (l[m].elementStartPos >= p || a && !l[m].hasKeyFrame); )
        m--;
      const h = Math.max(c[f]?.clusterPosition ?? 0, l[m]?.elementStartPos ?? 0) || null;
      let g, w = null;
      e ? h === null || e.elementStartPos >= h ? (g = e.elementEndPos, w = e) : g = h : g = h ?? o.clusterSeekStartPos;
      const S = w ? w.elementStartPos : g;
      for (; (o.elementEndPos === null || g <= o.elementEndPos - We) && g < p; ) {
        if (w) {
          const v = w.trackData.get(this.internalTrack.id);
          if (v && v.startTimestamp > n)
            break;
          w = null;
        }
        const x = o.clusterSummaries.get(g);
        if (x && !x.trackIds.has(this.internalTrack.id)) {
          g = x.elementEndPos;
          continue;
        }
        let C = s.reader.requestSliceRange(g, We, dt);
        if (M(C) && (C = await C), !C)
          break;
        const b = g, k = nt(C);
        if (o.elementEndPos === null && k && Eo.includes(k.id)) {
          o.elementEndPos = b;
          break;
        }
        if (!k || !Lr.includes(k.id) && k.id !== T.Void) {
          const v = await Mo(s.reader, b + 1, Lr, Math.min(o.elementEndPos ?? 1 / 0, b + Do));
          if (v) {
            g = v;
            continue;
          } else
            break;
        }
        const P = k.id;
        let _ = k.size;
        const E = C.filePos;
        if (P === T.Cluster) {
          w = await s.readCluster(b, o), _ = w.elementEndPos - E;
          const { blockIndex: v, correctBlockFound: A } = t(w);
          if (A)
            return {
              cluster: w,
              blockIndex: v
            };
          v !== -1 && (u = w, d = v);
        }
        _ === void 0 && (y(P !== T.Cluster), _ = (await Wn(s.reader, E, pi, o.elementEndPos)).pos - E), g = E + _;
      }
      if (h === null || u && u.elementStartPos >= h)
        break;
      p = S, e = null;
    }
    return u ? {
      cluster: u,
      blockIndex: d
    } : null;
  }
}
const ci = (r, e) => r.timestamp + Math.floor(r.duration * e / r.frames.length);
class Kl extends Oo {
  constructor(e) {
    super(e), this.decoderConfigPromise = null;
  }
  getType() {
    return "video";
  }
  getCodec() {
    return this.internalTrack.info.codec;
  }
  getCodedWidth() {
    return this.internalTrack.info.width;
  }
  getCodedHeight() {
    return this.internalTrack.info.height;
  }
  getSquarePixelWidth() {
    return this.internalTrack.info.squarePixelWidth;
  }
  getSquarePixelHeight() {
    return this.internalTrack.info.squarePixelHeight;
  }
  getTransformationMatrix() {
    const e = this.internalTrack.info, t = dr(ro(e.horizontalScale, e.verticalScale), ts(e.rotation));
    return eo(t, e.width, e.height);
  }
  async getColorSpace() {
    const e = await this.getDecoderConfig();
    return e ? {
      primaries: e.colorSpace?.primaries,
      transfer: e.colorSpace?.transfer,
      matrix: e.colorSpace?.matrix,
      fullRange: e.colorSpace?.fullRange
    } : this.internalTrack.info.colorSpace;
  }
  async canBeTransparent() {
    return this.internalTrack.info.alphaMode || this.internalTrack.info.codec === "prores" && (this.internalTrack.info.proresFormat === "ap4h" || this.internalTrack.info.proresFormat === "ap4x");
  }
  async getDecoderConfig() {
    return this.internalTrack.info.codec ? this.decoderConfigPromise ??= (async () => {
      const e = this.internalTrack.codecPrivate;
      let t = this.internalTrack.info.codec === "av1" && e ? Kr(e.subarray(4)) : null, i = null;
      (this.internalTrack.info.codec === "vp9" || this.internalTrack.info.codec === "av1" && !t || this.internalTrack.info.codec === "prores" || this.internalTrack.info.codec === "avc" && !this.internalTrack.info.codecDescription || this.internalTrack.info.codec === "hevc" && !this.internalTrack.info.codecDescription) && (i = await this.getFirstPacket({})), this.internalTrack.info.codec === "av1" && i && (t = Kr(i.data));
      const a = {
        width: this.internalTrack.info.width,
        height: this.internalTrack.info.height,
        codec: this.internalTrack.info.codec,
        codecDescription: this.internalTrack.info.codecDescription,
        colorSpace: this.internalTrack.info.colorSpace,
        avcType: 1,
        // We don't know better (or do we?) so just assume 'avc1'
        avcCodecInfo: this.internalTrack.info.codec === "avc" && i ? ii(i.data) : null,
        hevcType: "hev1",
        // Matroska doesn't promise that parameter sets stay out of the blocks
        hevcCodecInfo: this.internalTrack.info.codec === "hevc" && i ? si(i.data) : null,
        vp9CodecInfo: this.internalTrack.info.codec === "vp9" && i ? xs(i.data) : null,
        av1CodecInfo: t,
        proresCodecInfo: this.internalTrack.info.codec === "prores" && i ? yc(i.data) : null,
        proresFormat: this.internalTrack.info.proresFormat
      };
      if (!is(this.internalTrack.info.colorSpace)) {
        const o = Rc(a);
        this.internalTrack.info.colorSpace.primaries ??= o.primaries, this.internalTrack.info.colorSpace.transfer ??= o.transfer, this.internalTrack.info.colorSpace.matrix ??= o.matrix, this.internalTrack.info.colorSpace.fullRange ??= o.fullRange;
      }
      const s = {
        codec: ji(a),
        codedWidth: this.internalTrack.info.width,
        codedHeight: this.internalTrack.info.height,
        description: this.internalTrack.info.codecDescription ?? void 0,
        colorSpace: this.internalTrack.info.colorSpace
      };
      return (this.internalTrack.info.width !== this.internalTrack.info.squarePixelWidth || this.internalTrack.info.height !== this.internalTrack.info.squarePixelHeight) && (s.displayAspectWidth = this.internalTrack.info.squarePixelWidth, s.displayAspectHeight = this.internalTrack.info.squarePixelHeight), s;
    })() : null;
  }
}
class Ql extends Oo {
  constructor(e) {
    super(e), this.decoderConfigPromise = null;
  }
  getType() {
    return "audio";
  }
  getCodec() {
    return this.internalTrack.info.codec;
  }
  getNumberOfChannels() {
    return this.internalTrack.info.numberOfChannels;
  }
  getSampleRate() {
    return this.internalTrack.info.sampleRate;
  }
  async getDecoderConfig() {
    return this.internalTrack.info.codec ? this.decoderConfigPromise ??= (async () => {
      if (this.internalTrack.info.codec === "dts" && !this.internalTrack.info.dtsFormat) {
        const e = await this.getFirstPacket({});
        this.internalTrack.info.dtsFormat = e && _c(e.data);
      }
      return {
        codec: $i({
          codec: this.internalTrack.info.codec,
          codecDescription: this.internalTrack.info.codecDescription,
          aacCodecInfo: this.internalTrack.info.aacCodecInfo,
          dtsFormat: this.internalTrack.info.dtsFormat
        }),
        numberOfChannels: this.internalTrack.info.numberOfChannels,
        sampleRate: this.internalTrack.info.sampleRate,
        description: this.internalTrack.info.codecDescription ?? void 0
      };
    })() : null;
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const No = 1399285583, Gl = 79764919, Xl = new Uint32Array(256);
for (let r = 0; r < 256; r++) {
  let e = r << 24;
  for (let t = 0; t < 8; t++)
    e = e & 2147483648 ? e << 1 ^ Gl : e << 1;
  Xl[r] = e >>> 0 & 4294967295;
}
const Si = (r, e, t) => {
  let i = 0, n = null;
  if (r.length > 0)
    if (e.codec === "vorbis") {
      y(e.vorbisInfo);
      const a = e.vorbisInfo.modeBlockflags.length, o = (1 << cl(a - 1)) - 1 << 1, c = (r[0] & o) >> 1;
      if (c >= e.vorbisInfo.modeBlockflags.length)
        throw new Error("Invalid mode number.");
      let l = t ?? e.vorbisInfo.blocksizes[0];
      const u = e.vorbisInfo.modeBlockflags[c];
      if (n = e.vorbisInfo.blocksizes[u], u === 1) {
        const d = (o | 1) + 1, f = r[0] & d ? 1 : 0;
        l = e.vorbisInfo.blocksizes[f];
      }
      i = l + n >> 2;
    } else e.codec === "opus" && (i = Cs(r).durationInSamples);
  return {
    durationInSamples: i,
    vorbisBlockSize: n
  };
}, Yl = (r) => {
  let e = "audio/ogg";
  if (r.codecStrings.length > 0) {
    const t = [...new Set(r.codecStrings)];
    e += `; codecs="${t.join(", ")}"`;
  }
  return e;
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const Ct = 27, lr = 282, Zl = lr + 65025, Mr = (r) => {
  const e = r.filePos;
  if (Lt(r) !== No)
    return null;
  r.skip(1);
  const i = W(r), n = gd(r), a = Lt(r), s = Lt(r), o = Lt(r), c = W(r);
  if (c === 0 || r.remainingLength < c)
    return null;
  const l = new Uint8Array(c);
  for (let m = 0; m < c; m++)
    l[m] = W(r);
  const u = 27 + c, d = l.reduce((m, p) => m + p, 0), f = u + d;
  return {
    headerStartPos: e,
    totalSize: f,
    dataStartPos: e + u,
    dataSize: d,
    headerType: i,
    granulePosition: n,
    serialNumber: a,
    sequenceNumber: s,
    checksum: o,
    lacingValues: l
  };
}, Jl = (r, e, t) => {
  for (; r.filePos < e - 3; ) {
    const i = Lt(r), n = i & 255, a = i >>> 8 & 255, s = i >>> 16 & 255, o = i >>> 24 & 255, c = 79;
    if (!(n !== c && a !== c && s !== c && o !== c)) {
      if (r.skip(-4), i === No) {
        if (t === void 0 || r.filePos + 18 > r.end)
          return !0;
        r.skip(14);
        const l = Lt(r);
        if (r.skip(-18), l === t)
          return !0;
      }
      r.skip(1);
    }
  }
  return !1;
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const oa = 64, eu = 30, tu = 19;
class ru extends Di {
  constructor(e) {
    super(e), this.metadataPromise = null, this.bitstreams = [], this.trackBackings = [], this.metadataTags = {}, this.reader = e._reader;
  }
  async readMetadata() {
    return this.metadataPromise ??= (async () => {
      let e = 0;
      for (; ; ) {
        let t = this.reader.requestSliceRange(e, Ct, lr);
        if (M(t) && (t = await t), !t)
          break;
        const i = Mr(t);
        if (!i || !!!(i.headerType & 2))
          break;
        if (this.bitstreams.length === oa)
          throw new Error(`Too many (> ${oa}) logical bitstreams.`);
        this.bitstreams.push({
          serialNumber: i.serialNumber,
          bosPage: i,
          description: null,
          numberOfChannels: -1,
          sampleRate: -1,
          codecInfo: {
            codec: null,
            vorbisInfo: null,
            opusInfo: null
          },
          lastMetadataPacket: null
        }), e = i.headerStartPos + i.totalSize;
      }
      for (const t of this.bitstreams) {
        const i = await this.readPacket(t.bosPage, 0);
        i && (// Check for Vorbis
        i.data.byteLength >= eu && i.data[0] === 1 && i.data[1] === 118 && i.data[2] === 111 && i.data[3] === 114 && i.data[4] === 98 && i.data[5] === 105 && i.data[6] === 115 ? await this.readVorbisMetadata(i, t) : (
          // Check for Opus
          i.data.byteLength >= tu && i.data[0] === 79 && i.data[1] === 112 && i.data[2] === 117 && i.data[3] === 115 && i.data[4] === 72 && i.data[5] === 101 && i.data[6] === 97 && i.data[7] === 100 && await this.readOpusMetadata(i, t)
        ), t.codecInfo.codec !== null && this.trackBackings.push(new iu(t, this)));
      }
    })();
  }
  async readVorbisMetadata(e, t) {
    let i = await this.findNextPacketStart(e);
    if (!i)
      return;
    const n = await this.readPacket(i.startPage, i.startSegmentIndex);
    if (!n || (i = await this.findNextPacketStart(n), !i))
      return;
    const a = await this.readPacket(i.startPage, i.startSegmentIndex);
    if (!a || n.data[0] !== 3 || a.data[0] !== 5)
      return;
    const s = Y(e.data), o = s.getUint8(11), c = s.getUint32(12, !0);
    if (o === 0 || c === 0)
      throw new Error("Invalid Vorbis identification header: channel count and sample rate must not be 0.");
    const l = [], u = (m) => {
      for (; l.push(Math.min(255, m)), !(m < 255); )
        m -= 255;
    };
    u(e.data.length), u(n.data.length);
    const d = new Uint8Array(1 + l.length + e.data.length + n.data.length + a.data.length);
    d[0] = 2, d.set(l, 1), d.set(e.data, 1 + l.length), d.set(n.data, 1 + l.length + e.data.length), d.set(a.data, 1 + l.length + e.data.length + n.data.length), t.codecInfo.codec = "vorbis", t.description = d, t.lastMetadataPacket = a, t.numberOfChannels = o, t.sampleRate = c;
    const f = s.getUint8(28);
    t.codecInfo.vorbisInfo = {
      blocksizes: [
        1 << (f & 15),
        1 << (f >> 4)
      ],
      modeBlockflags: wc(a.data).modeBlockflags
    }, za(n.data.subarray(7), this.metadataTags);
  }
  async readOpusMetadata(e, t) {
    const i = await this.findNextPacketStart(e);
    if (!i)
      return;
    const n = await this.readPacket(i.startPage, i.startSegmentIndex);
    if (!n)
      return;
    t.codecInfo.codec = "opus", t.description = e.data, t.lastMetadataPacket = n;
    const a = Hi(e.data);
    t.numberOfChannels = a.outputChannelCount, t.sampleRate = zt, t.codecInfo.opusInfo = {
      preSkip: a.preSkip
    }, za(n.data.subarray(8), this.metadataTags);
  }
  async readPacket(e, t) {
    y(t < e.lacingValues.length);
    let i = 0;
    for (let d = 0; d < t; d++)
      i += e.lacingValues[d];
    let n = e, a = i, s = t;
    const o = [];
    e: for (; ; ) {
      let d = this.reader.requestSlice(n.dataStartPos, n.dataSize);
      if (M(d) && (d = await d), !d)
        return null;
      const f = K(d, n.dataSize);
      for (; ; ) {
        if (s === n.lacingValues.length) {
          o.push(f.subarray(i, a));
          break;
        }
        const p = n.lacingValues[s];
        if (a += p, p < 255) {
          o.push(f.subarray(i, a));
          break e;
        }
        s++;
      }
      let m = n.headerStartPos + n.totalSize;
      for (; ; ) {
        let p = this.reader.requestSliceRange(m, Ct, lr);
        if (M(p) && (p = await p), !p)
          return null;
        const h = Mr(p);
        if (!h)
          return null;
        if (n = h, n.serialNumber === e.serialNumber)
          break;
        m = n.headerStartPos + n.totalSize;
      }
      i = 0, a = 0, s = 0;
    }
    const c = o.reduce((d, f) => d + f.length, 0);
    if (c === 0)
      throw new Error("Invalid Ogg stream: empty packets are only allowed at the very end of a stream.");
    const l = new Uint8Array(c);
    let u = 0;
    for (let d = 0; d < o.length; d++) {
      const f = o[d];
      l.set(f, u), u += f.length;
    }
    return {
      data: l,
      endPage: n,
      endSegmentIndex: s
    };
  }
  async findNextPacketStart(e) {
    let t = e.endPage, i = e.endSegmentIndex + 1;
    if (i === t.lacingValues.length) {
      if (!!(t.headerType & 4))
        return null;
      let s = t.headerStartPos + t.totalSize;
      for (; ; ) {
        let o = this.reader.requestSliceRange(s, Ct, lr);
        if (M(o) && (o = await o), !o)
          return null;
        const c = Mr(o);
        if (!c)
          return null;
        if (c.serialNumber === t.serialNumber) {
          t = c, i = 0;
          break;
        }
        s = c.headerStartPos + c.totalSize;
      }
    }
    return !!(t.headerType & 4) && i === t.lacingValues.length - 1 && t.lacingValues[i] === 0 ? null : {
      startPage: t,
      startSegmentIndex: i
    };
  }
  async getMimeType() {
    await this.readMetadata();
    const e = await Promise.all(this.trackBackings.map((t) => t.getDecoderConfig().then((i) => i?.codec ?? null)));
    return Yl({
      codecStrings: e.filter(Boolean)
    });
  }
  async getTrackBackings() {
    return await this.readMetadata(), this.trackBackings;
  }
  async getMetadataTags() {
    return await this.readMetadata(), this.metadataTags;
  }
}
class iu {
  constructor(e, t) {
    this.bitstream = e, this.demuxer = t, this.encodedPacketToMetadata = /* @__PURE__ */ new WeakMap(), this.sequentialScanCache = [], this.sequentialScanMutex = new Gr(), this.firstTimestampInSamplesPromise = null;
    const i = e.codecInfo.codec;
    y(i), i === "vorbis" ? this.internalSampleRate = e.sampleRate : i === "opus" ? this.internalSampleRate = zt : (ye(i), y(!1));
  }
  getType() {
    return "audio";
  }
  getNumber() {
    const e = this.demuxer.trackBackings.findIndex((t) => t.bitstream === this.bitstream);
    return y(e !== -1), e + 1;
  }
  getNumberOfChannels() {
    return this.bitstream.numberOfChannels;
  }
  getSampleRate() {
    return this.bitstream.sampleRate;
  }
  getTimeResolution() {
    return this.bitstream.sampleRate;
  }
  isRelativeToUnixEpoch() {
    return !1;
  }
  getUnixTimeForTimestamp() {
    return null;
  }
  getPairingMask() {
    return 1n;
  }
  getBitrate() {
    return null;
  }
  getAverageBitrate() {
    return null;
  }
  async getDurationFromMetadata() {
    return null;
  }
  async getLiveRefreshInterval() {
    return null;
  }
  getCodec() {
    return this.bitstream.codecInfo.codec;
  }
  getInternalCodecId() {
    return null;
  }
  async getDecoderConfig() {
    return y(this.bitstream.codecInfo.codec), {
      codec: this.bitstream.codecInfo.codec,
      numberOfChannels: this.bitstream.numberOfChannels,
      sampleRate: this.bitstream.sampleRate,
      description: this.bitstream.description ?? void 0
    };
  }
  getName() {
    return null;
  }
  getLanguageCode() {
    return It;
  }
  getDisposition() {
    return {
      ...Ri,
      primary: !1
    };
  }
  granulePositionToTimestampInSamples(e) {
    const t = this.bitstream.codecInfo.codec;
    if (y(t), t === "vorbis")
      return e;
    if (t === "opus")
      return y(this.bitstream.codecInfo.opusInfo), e - this.bitstream.codecInfo.opusInfo.preSkip;
    ye(t), y(!1);
  }
  createEncodedPacketFromOggPacket(e, t, i) {
    if (!e)
      return null;
    const { durationInSamples: n, vorbisBlockSize: a } = Si(e.data, this.bitstream.codecInfo, t.vorbisLastBlocksize), s = new de(i.metadataOnly ? at : e.data, "key", t.timestampInSamples / this.internalSampleRate, n / this.internalSampleRate, e.endPage.headerStartPos + e.endSegmentIndex, e.data.byteLength);
    return this.encodedPacketToMetadata.set(s, {
      packet: e,
      timestampInSamples: t.timestampInSamples,
      durationInSamples: n,
      vorbisLastBlockSize: t.vorbisLastBlocksize,
      vorbisBlockSize: a
    }), s;
  }
  getFirstTimestampInSamples() {
    return this.firstTimestampInSamplesPromise ??= (async () => {
      const e = this.granulePositionToTimestampInSamples(0);
      y(this.bitstream.lastMetadataPacket);
      let t = await this.demuxer.findNextPacketStart(this.bitstream.lastMetadataPacket);
      if (!t)
        return e;
      let i = null, n = 0, a = null, s = null;
      for (; t; ) {
        const u = await this.demuxer.readPacket(t.startPage, t.startSegmentIndex);
        if (!u || (i ??= u.endPage, u.endPage.headerStartPos !== i.headerStartPos))
          break;
        const { durationInSamples: d, vorbisBlockSize: f } = Si(u.data, this.bitstream.codecInfo, s);
        n += d, a ??= d, s = f, t = await this.demuxer.findNextPacketStart(u);
      }
      if (!i)
        return e;
      y(a !== null);
      const o = i.granulePosition - n;
      if (i.granulePosition !== -1 && !(i.headerType & 4))
        return e + o;
      const c = this.bitstream.codecInfo.codec;
      y(c);
      let l;
      return c === "vorbis" ? l = -a : c === "opus" ? l = 0 : (ye(c), y(!1)), e + Math.max(o, l);
    })();
  }
  async getFirstPacket(e) {
    y(this.bitstream.lastMetadataPacket);
    const t = await this.demuxer.findNextPacketStart(this.bitstream.lastMetadataPacket);
    if (!t)
      return null;
    const i = await this.getFirstTimestampInSamples(), n = await this.demuxer.readPacket(t.startPage, t.startSegmentIndex);
    return this.createEncodedPacketFromOggPacket(n, {
      timestampInSamples: i,
      vorbisLastBlocksize: null
    }, e);
  }
  async getNextPacket(e, t) {
    const i = this.encodedPacketToMetadata.get(e);
    if (!i)
      throw new Error("Packet was not created from this track.");
    const n = await this.demuxer.findNextPacketStart(i.packet);
    if (!n)
      return null;
    const a = i.timestampInSamples + i.durationInSamples, s = await this.demuxer.readPacket(n.startPage, n.startSegmentIndex);
    return this.createEncodedPacketFromOggPacket(s, {
      timestampInSamples: a,
      vorbisLastBlocksize: i.vorbisBlockSize
    }, t);
  }
  async getPacket(e, t) {
    if (this.demuxer.reader.fileSize === null)
      return this.getPacketSequential(e, t);
    const i = Ur(e * this.internalSampleRate), n = await this.getFirstTimestampInSamples();
    if (i === n)
      return this.getFirstPacket(t);
    if (i < n)
      return null;
    y(this.bitstream.lastMetadataPacket);
    const a = await this.demuxer.findNextPacketStart(this.bitstream.lastMetadataPacket);
    if (!a)
      return null;
    let s = a.startPage, o = this.demuxer.reader.fileSize;
    const c = [s];
    e: for (; s.headerStartPos + s.totalSize < o; ) {
      const x = s.headerStartPos, C = Math.floor((x + o) / 2);
      let b = C;
      for (; ; ) {
        const k = Math.min(b + Zl, o - Ct);
        let P = this.demuxer.reader.requestSlice(b, Math.max(k - b, 0));
        if (M(P) && (P = await P), !P || !Jl(P, k, this.bitstream.serialNumber)) {
          if (o <= C + Ct)
            break e;
          o = C + Ct;
          continue e;
        }
        const _ = P.filePos;
        let E = this.demuxer.reader.requestSliceRange(_, Ct, lr);
        M(E) && (E = await E);
        const v = E && Mr(E);
        if (!v || v.serialNumber !== this.bitstream.serialNumber) {
          b = _ + 4;
          continue;
        }
        if (v.granulePosition === -1) {
          b = v.headerStartPos + v.totalSize;
          continue;
        }
        this.granulePositionToTimestampInSamples(v.granulePosition) > i || v.headerStartPos + v.totalSize > this.demuxer.reader.fileSize ? o = v.headerStartPos : (s = v, c.push(v));
        continue e;
      }
    }
    let l = a.startPage;
    for (const x of c) {
      if (x.granulePosition === s.granulePosition)
        break;
      (!l || x.headerStartPos > l.headerStartPos) && (l = x);
    }
    let u = l;
    const d = [u];
    for (; !(u.serialNumber === this.bitstream.serialNumber && u.granulePosition === s.granulePosition); ) {
      const x = u.headerStartPos + u.totalSize;
      let C = this.demuxer.reader.requestSliceRange(x, Ct, lr);
      M(C) && (C = await C);
      const b = C && Mr(C);
      if (!b) {
        u = s, d.push(s);
        break;
      }
      u = b, u.serialNumber === this.bitstream.serialNumber && d.push(u);
    }
    let f = null, m, p, h = u, g = 0;
    if (u.headerStartPos === a.startPage.headerStartPos)
      m = n, p = !0, f = 0;
    else {
      y(u.granulePosition !== -1), m = 0, p = !1;
      for (let b = u.lacingValues.length - 1; b >= 0; b--)
        if (u.lacingValues[b] < 255) {
          f = b + 1;
          break;
        }
      if (f === null)
        throw new Error("Invalid page with granule position: no packets end on this page.");
      g = f - 1;
      const x = {
        data: at,
        endPage: h,
        endSegmentIndex: g
      }, C = await this.demuxer.findNextPacketStart(x);
      if (C) {
        const b = la(d, u, f);
        y(b);
        const k = ca(d, b.page, b.segmentIndex);
        k ? (u = k.page, f = k.segmentIndex) : (u = C.startPage, f = C.startSegmentIndex, m = this.granulePositionToTimestampInSamples(h.granulePosition), p = !0);
      } else
        for (; ; ) {
          const b = la(d, u, f);
          if (!b)
            break;
          const k = ca(d, b.page, b.segmentIndex);
          if (!k)
            break;
          if (u = k.page, f = k.segmentIndex, b.page.headerStartPos !== h.headerStartPos) {
            h = b.page, g = b.segmentIndex;
            break;
          }
        }
    }
    let w = null, S = null;
    for (; u !== null; ) {
      y(f !== null);
      const x = await this.demuxer.readPacket(u, f);
      if (!x)
        break;
      if (!(u.headerStartPos === a.startPage.headerStartPos && f < a.startSegmentIndex)) {
        let k = this.createEncodedPacketFromOggPacket(x, {
          timestampInSamples: m,
          vorbisLastBlocksize: S?.vorbisBlockSize ?? null
        }, t);
        y(k);
        let P = this.encodedPacketToMetadata.get(k);
        if (y(P), !p && x.endPage.headerStartPos === h.headerStartPos && x.endSegmentIndex === g ? (m = this.granulePositionToTimestampInSamples(h.granulePosition), p = !0, k = this.createEncodedPacketFromOggPacket(x, {
          timestampInSamples: m - P.durationInSamples,
          vorbisLastBlocksize: S?.vorbisBlockSize ?? null
        }, t), y(k), P = this.encodedPacketToMetadata.get(k), y(P)) : m += P.durationInSamples, w = k, S = P, p && // Next timestamp will be too late
        (m > i || P.timestampInSamples === i))
          break;
      }
      const b = await this.demuxer.findNextPacketStart(x);
      if (!b)
        break;
      u = b.startPage, f = b.startSegmentIndex;
    }
    return w;
  }
  // A slower but simpler and sequential algorithm for finding a packet in a file
  async getPacketSequential(e, t) {
    const i = await this.sequentialScanMutex.acquire();
    try {
      const n = Ur(e * this.internalSampleRate);
      e = n / this.internalSampleRate;
      const a = ee(this.sequentialScanCache, n, (c) => c.timestampInSamples);
      let s;
      if (a !== -1) {
        const c = this.sequentialScanCache[a];
        s = this.createEncodedPacketFromOggPacket(c.packet, {
          timestampInSamples: c.timestampInSamples,
          vorbisLastBlocksize: c.vorbisLastBlockSize
        }, t);
      } else if (s = await this.getFirstPacket(t), s && s.timestamp > e)
        return null;
      let o = 0;
      for (; s && s.timestamp < e; ) {
        const c = await this.getNextPacket(s, t);
        if (!c || c.timestamp > e)
          break;
        if (s = c, o++, o === 100) {
          o = 0;
          const l = this.encodedPacketToMetadata.get(s);
          y(l), this.sequentialScanCache.length > 0 && y(se(this.sequentialScanCache).timestampInSamples <= l.timestampInSamples), this.sequentialScanCache.push(l);
        }
      }
      return s;
    } finally {
      i();
    }
  }
  getKeyPacket(e, t) {
    return this.getPacket(e, t);
  }
  getNextKeyPacket(e, t) {
    return this.getNextPacket(e, t);
  }
}
const ca = (r, e, t) => {
  let i = e, n = t;
  e: for (; ; ) {
    for (n--, n; n >= 0; n--)
      if (i.lacingValues[n] < 255) {
        n++;
        break e;
      }
    if (y(n === -1), !(i.headerType & 1)) {
      n = 0;
      break;
    }
    const s = co(r, (o) => o.headerStartPos < i.headerStartPos);
    if (!s)
      return null;
    i = s, n = i.lacingValues.length;
  }
  if (y(n !== -1), n === i.lacingValues.length) {
    const a = r[r.indexOf(i) + 1];
    y(a), i = a, n = 0;
  }
  return { page: i, segmentIndex: n };
}, la = (r, e, t) => {
  if (t > 0)
    return { page: e, segmentIndex: t - 1 };
  const i = co(r, (n) => n.headerStartPos < e.headerStartPos);
  return i ? { page: i, segmentIndex: i.lacingValues.length - 1 } : null;
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const nu = 1024;
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const su = (r) => r === 0 ? null : r === 1 ? 192 : r >= 2 && r <= 5 ? 144 * 2 ** r : r === 6 ? "uncommon-u8" : r === 7 ? "uncommon-u16" : r >= 8 && r <= 15 ? 2 ** r : null, au = (r, e) => {
  switch (r) {
    case 0:
      return e;
    case 1:
      return 88200;
    case 2:
      return 176400;
    case 3:
      return 192e3;
    case 4:
      return 8e3;
    case 5:
      return 16e3;
    case 6:
      return 22050;
    case 7:
      return 24e3;
    case 8:
      return 32e3;
    case 9:
      return 44100;
    case 10:
      return 48e3;
    case 11:
      return 96e3;
    case 12:
      return "uncommon-u8";
    case 13:
      return "uncommon-u16";
    case 14:
      return "uncommon-u16-10";
    default:
      return null;
  }
}, ou = (r) => {
  let e = 0;
  const t = new Q(K(r, 1));
  for (; t.readBits(1) === 1; )
    e++;
  if (e === 0)
    return t.readBits(7);
  const i = [], n = e - 1, a = new Q(K(r, n)), s = 8 - e - 1;
  for (let c = 0; c < s; c++)
    i.unshift(t.readBits(1));
  for (let c = 0; c < n; c++)
    for (let l = 0; l < 8; l++) {
      const u = a.readBits(1);
      l < 2 || i.unshift(u);
    }
  return i.reduce((c, l, u) => c + l * 2 ** u, 0);
}, cu = (r, e) => {
  if (e === "uncommon-u16")
    return he(r) + 1;
  if (e === "uncommon-u8")
    return W(r) + 1;
  if (typeof e == "number")
    return e;
  ye(e), y(!1);
}, lu = (r, e) => e === "uncommon-u16" ? he(r) : e === "uncommon-u16-10" ? he(r) * 10 : e === "uncommon-u8" ? 1e3 * W(r) : typeof e == "number" ? e : null;
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const Ge = 9e4, Vn = 2 ** 33, zr = 188, Hn = [
  // Regular MPEG-TS
  {
    stride: zr,
    prefixSize: 0
  },
  // MPEG-TS with Forward Error Correction
  {
    stride: zr + 16,
    prefixSize: 0
  },
  // MPEG-2-TS (DVHS)
  {
    stride: zr + 4,
    prefixSize: 4
  }
], ms = Math.max(...Hn.map((r) => r.stride)), Uo = ms + 1, Wo = 3 * ms, Vo = (r) => {
  for (const { stride: e, prefixSize: t } of Hn)
    if (r[t] === 71 && r[t + e] === 71)
      return {
        packetOffset: t,
        packetStride: e,
        dataStartPos: 0
      };
  for (let e = 1; e < ms; e++)
    for (const { stride: t, prefixSize: i } of Hn)
      if (r[e] === 71 && r[e + t] === 71 && r[e + 2 * t] === 71)
        return {
          packetOffset: e,
          packetStride: t,
          dataStartPos: Math.max(e - i, 0)
        };
  return null;
}, uu = (r) => {
  let e = "video/MP2T";
  const t = [...new Set(r.filter(Boolean))];
  return t.length > 0 && (e += `; codecs="${t.join(", ")}"`), e;
}, du = (r) => {
  const e = 60 * Ge;
  return {
    reference: r >= Vn - e ? r - e - Vn : r - e
  };
}, fu = (r, e) => e.reference + ol(r - e.reference, Vn);
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const Ho = "PES packet is missing PTS where it was expected. PES packets without PTS are not currently supported. If you think this file should be supported, please report it.", ua = 5, hu = 1212435798, mu = 1212436562, pu = 1146376960, gu = /* @__PURE__ */ new Set([
  133,
  134,
  162
]), da = /* @__PURE__ */ new Set();
class ps extends Di {
  constructor(e) {
    super(e), this.metadataPromise = null, this.elementaryStreams = [], this.trackBackingEntries = [], this.packetOffset = 0, this.packetStride = -1, this.sectionEndPositions = [], this.seekChunkSize = 5 * 1024 * 1024, this.minReferencePointByteDistance = -1, this.timestampWrapInfo = null, this.reader = e._reader;
  }
  async readMetadata() {
    return this.metadataPromise ??= (async () => {
      let e = this.reader.requestSliceRange(0, Uo, Wo);
      M(e) && (e = await e), y(e);
      const t = Vo(K(e, e.length));
      y(t), this.packetOffset = t.packetOffset, this.packetStride = t.packetStride;
      const i = 256;
      this.minReferencePointByteDistance = i * this.packetStride;
      let n = this.packetOffset, a = null, s = !1, o = !1, c = null;
      for (; ; ) {
        const l = await this.readPacketHeader(n);
        if (!l)
          break;
        if (l.payloadUnitStartIndicator === 0) {
          n += this.packetStride;
          continue;
        }
        if (o && !this.elementaryStreams.some((h) => h.pid === l.pid && !h.initialized)) {
          n += this.packetStride;
          continue;
        }
        const u = this.elementaryStreams.some((h) => h.pid === l.pid), d = await this.readSection(n, !u, !o);
        if (!d)
          break;
        const f = 32;
        let m = !1;
        if (!o && d.pid !== 0 && (a === null || d.pid === a) && !(d.payload[0] === 0 && d.payload[1] === 0 && d.payload[2] === 1)) {
          const g = new Q(d.payload), w = g.readAlignedByte();
          g.skipBits(8 * w), m = g.readBits(8) === 2;
        }
        if (d.pid === 0 && !s) {
          const h = new Q(d.payload), g = h.readAlignedByte();
          h.skipBits(8 * g), h.skipBits(14);
          const w = h.readBits(10), S = h.pos + 8 * w;
          h.skipBits(40);
          let x = !1;
          for (; S - h.pos > f; ) {
            const C = h.readBits(16);
            h.skipBits(3);
            const b = h.readBits(13);
            C !== 0 && (a === null ? a = b : x = !0);
          }
          if (x && N._warn("MPEG-TS file contains multiple programs; only the first one is exposed."), a === null)
            throw new Error("Program Association Table must link to a Program Map Table.");
          s = !0;
        } else if (m) {
          const h = new Q(d.payload), g = h.readAlignedByte();
          h.skipBits(8 * g), h.skipBits(12);
          const w = h.readBits(12), S = h.pos + 8 * w;
          h.skipBits(43), h.readBits(13), h.skipBits(6);
          const x = h.readBits(10), C = h.pos + 8 * x;
          let b = !1;
          for (; h.pos < C; ) {
            const k = h.readBits(8), P = h.readBits(8), _ = h.pos + 8 * P;
            if (k === ua && P >= 4) {
              const E = h.readBits(32);
              b ||= E === hu || E === mu;
            }
            h.pos = _;
          }
          for (h.pos = C; S - h.pos > f; ) {
            const k = h.readBits(8);
            h.skipBits(3);
            const P = h.readBits(13);
            h.skipBits(6);
            const _ = h.readBits(10), E = h.pos + 8 * _;
            let v = !1, A = !1, B = !1;
            for (; h.pos < E; ) {
              const L = h.readBits(8), H = h.readBits(8), q = h.pos + 8 * H;
              if (L === 106)
                v = !0;
              else if (L === 122 || L === 204)
                A = !0;
              else if (L === 123)
                B = !0;
              else if (L === ua && H >= 4) {
                const ie = h.readBits(32);
                B ||= (ie & 4294967040) === pu;
              }
              h.pos = q;
            }
            let z = null;
            const U = b && gu.has(k) ? 130 : k;
            switch (U) {
              case 27:
              case 36:
                z = {
                  type: "video",
                  codec: k === 27 ? "avc" : "hevc",
                  decoderConfig: null,
                  avcCodecInfo: null,
                  hevcCodecInfo: null,
                  colorSpace: {
                    primaries: null,
                    transfer: null,
                    matrix: null,
                    fullRange: null
                  },
                  width: -1,
                  height: -1,
                  squarePixelWidth: -1,
                  squarePixelHeight: -1,
                  reorderSize: -1
                };
                break;
              case 3:
              case 4:
              case 15:
              case 129:
              case 135:
              case 130:
              case 138:
                {
                  let L;
                  U === 3 || U === 4 ? L = "mp3" : U === 15 ? L = "aac" : U === 129 ? L = "ac3" : U === 135 ? L = "eac3" : L = "dts", z = {
                    type: "audio",
                    codec: L,
                    decoderConfig: null,
                    aacCodecInfo: null,
                    dtsFormat: null,
                    numberOfChannels: -1,
                    sampleRate: -1
                  };
                }
                break;
              case 6:
                A ? z = {
                  type: "audio",
                  codec: "eac3",
                  decoderConfig: null,
                  aacCodecInfo: null,
                  dtsFormat: null,
                  numberOfChannels: -1,
                  sampleRate: -1
                } : v ? z = {
                  type: "audio",
                  codec: "ac3",
                  decoderConfig: null,
                  aacCodecInfo: null,
                  dtsFormat: null,
                  numberOfChannels: -1,
                  sampleRate: -1
                } : B && (z = {
                  type: "audio",
                  codec: "dts",
                  decoderConfig: null,
                  aacCodecInfo: null,
                  dtsFormat: null,
                  numberOfChannels: -1,
                  sampleRate: -1
                });
                break;
              default:
                da.has(k) || (N._warn(`Note: MPEG-TS streams with stream_type 0x${k.toString(16)} are not currently supported.`), da.add(k));
            }
            z && this.elementaryStreams.push({
              demuxer: this,
              pid: P,
              streamType: k,
              initialized: !1,
              firstSection: null,
              canBeTrustedWithKeyPackets: !1,
              info: z,
              referencePesPackets: []
            });
          }
          o = !0;
        } else {
          const h = this.elementaryStreams.find((g) => g.pid === d.pid);
          e: if (h && !h.initialized) {
            if (!ut(this, d, !0))
              throw new Error(`Couldn't read first PES packet for Elementary Stream with PID ${h.pid}`);
            h.firstSection = d, h.canBeTrustedWithKeyPackets = d.randomAccessIndicator === 1;
            const w = new Ir(h, d.startPos);
            if (h.info.type === "video") {
              let S = 0;
              for (; ; ) {
                if (S === 1 && this.input._initInput) {
                  if (!c) {
                    if (c = await this.input._initInput._getDemuxer(), c.constructor !== ps)
                      throw new Error("Init input must match the input's format.");
                    await c.readMetadata();
                  }
                  const C = c.elementaryStreams.find((b) => b.pid === d.pid && b.info.codec === h.info.codec && b.initialized);
                  if (C) {
                    h.info = C.info, h.initialized = !0;
                    break e;
                  }
                }
                S++;
                const x = w;
                if (x.suppliedPacket = null, await w.markNextPacket(), h.info.codec === "avc") {
                  if (!w.suppliedPacket)
                    throw new Error("Invalid AVC video stream; could not extract AVCDecoderConfigurationRecord from any packet.");
                  if (h.info.avcCodecInfo = ii(w.suppliedPacket.data), !h.info.avcCodecInfo)
                    continue;
                  const C = h.info.avcCodecInfo.sequenceParameterSets[0];
                  y(C);
                  const b = $t(C);
                  h.info.width = b.displayWidth, h.info.height = b.displayHeight;
                  const k = b.pixelAspectRatio.num, P = b.pixelAspectRatio.den;
                  h.info.squarePixelWidth = h.info.width, h.info.squarePixelHeight = h.info.height, k > 0 && P > 0 && (k > P ? h.info.squarePixelWidth = Math.round(h.info.width * k / P) : h.info.squarePixelHeight = Math.round(h.info.height * P / k)), h.info.colorSpace = {
                    primaries: ft[b.colourPrimaries],
                    transfer: ht[b.transferCharacteristics],
                    matrix: mt[b.matrixCoefficients],
                    fullRange: !!b.fullRangeFlag
                  }, h.info.reorderSize = b.maxDecFrameBuffering;
                  break;
                } else if (h.info.codec === "hevc") {
                  if (!w.suppliedPacket)
                    throw new Error("Invalid HEVC video stream; could not extract HVCDecoderConfigurationRecord from first packet.");
                  if (h.info.hevcCodecInfo = si(w.suppliedPacket.data), !h.info.hevcCodecInfo)
                    continue;
                  const b = h.info.hevcCodecInfo.arrays.find((E) => E.nalUnitType === oe.SPS_NUT).nalUnits[0];
                  y(b);
                  const k = Vi(b);
                  h.info.width = k.displayWidth, h.info.height = k.displayHeight;
                  const P = k.pixelAspectRatio.num, _ = k.pixelAspectRatio.den;
                  h.info.squarePixelWidth = h.info.width, h.info.squarePixelHeight = h.info.height, P > 0 && _ > 0 && (P > _ ? h.info.squarePixelWidth = Math.round(h.info.width * P / _) : h.info.squarePixelHeight = Math.round(h.info.height * _ / P)), h.info.colorSpace = {
                    primaries: ft[k.colourPrimaries],
                    transfer: ht[k.transferCharacteristics],
                    matrix: mt[k.matrixCoefficients],
                    fullRange: !!k.fullRangeFlag
                  }, h.info.reorderSize = k.maxDecFrameBuffering;
                  break;
                } else
                  throw new Error("Unhandled.");
              }
              h.info.decoderConfig = {
                codec: ji({
                  width: h.info.width,
                  height: h.info.height,
                  codec: h.info.codec,
                  codecDescription: null,
                  colorSpace: h.info.colorSpace,
                  avcType: 1,
                  avcCodecInfo: h.info.avcCodecInfo,
                  hevcType: "hev1",
                  hevcCodecInfo: h.info.hevcCodecInfo,
                  vp9CodecInfo: null,
                  av1CodecInfo: null,
                  proresFormat: null
                }),
                codedWidth: h.info.width,
                codedHeight: h.info.height,
                colorSpace: h.info.colorSpace
              }, (h.info.width !== h.info.squarePixelWidth || h.info.height !== h.info.squarePixelHeight) && (h.info.decoderConfig.displayAspectWidth = h.info.squarePixelWidth, h.info.decoderConfig.displayAspectHeight = h.info.squarePixelHeight), h.initialized = !0;
            } else {
              if (await w.markNextPacket(), !w.suppliedPacket)
                throw new Error(`Couldn't parse first media packet for Elementary Stream with PID ${h.pid}`);
              if (h.info.codec === "aac") {
                const S = _e.tempFromBytes(w.suppliedPacket.data), x = pr(S);
                if (!x)
                  throw new Error("Invalid AAC audio stream; could not read ADTS frame header from first packet.");
                if (h.info.aacCodecInfo = {
                  isMpeg2: !1,
                  objectType: x.objectType
                }, x.channelConfiguration === 0) {
                  const C = x.crcCheck === null ? At : vt, b = Hr(w.suppliedPacket.data.subarray(C, x.frameLength));
                  if (!b)
                    throw new Error("Invalid AAC audio stream; ADTS frames with channel configuration 0 must begin with a program config element.");
                  h.info.numberOfChannels = zi(b.programConfigElement);
                } else
                  h.info.numberOfChannels = Jr[x.channelConfiguration];
                h.info.sampleRate = kt[x.samplingFrequencyIndex];
              } else if (h.info.codec === "mp3") {
                const S = F(_e.tempFromBytes(w.suppliedPacket.data)), x = ls(S, w.suppliedPacket.data.byteLength);
                if (!x.header)
                  throw new Error("Invalid MP3 audio stream; could not read frame header from first packet.");
                h.info.numberOfChannels = Il(x.header.channel), h.info.sampleRate = x.header.sampleRate;
              } else if (h.info.codec === "ac3") {
                const S = bc(w.suppliedPacket.data);
                if (!S)
                  throw new Error("Invalid AC-3 audio stream; could not read sync frame from first packet.");
                if (S.fscod === 3)
                  throw new Error("Invalid AC-3 audio stream; reserved sample rate code found in first packet.");
                h.info.numberOfChannels = _s[S.acmod] + S.lfeon, h.info.sampleRate = hr[S.fscod];
              } else if (h.info.codec === "eac3") {
                const S = Tc(w.suppliedPacket.data);
                if (!S)
                  throw new Error("Invalid E-AC-3 audio stream; could not read sync frame from first packet.");
                const x = Sc(S);
                if (x === null)
                  throw new Error("Invalid E-AC-3 audio stream; reserved sample rate code found in first packet.");
                h.info.numberOfChannels = xc(S), h.info.sampleRate = x;
              } else if (h.info.codec === "dts") {
                const S = qi(w.suppliedPacket.data);
                if (!S)
                  throw new Error("Invalid DTS audio stream; could not read frame header from first packet.");
                h.info.numberOfChannels = S.numberOfChannels, h.info.sampleRate = S.sampleRate, S.core && (h.info.dtsFormat = S.hasExtensions ? "dtsh" : "dtsc");
              } else
                throw new Error("Unhandled.");
              h.info.decoderConfig = {
                codec: $i({
                  codec: h.info.codec,
                  codecDescription: null,
                  aacCodecInfo: h.info.aacCodecInfo,
                  dtsFormat: h.info.dtsFormat
                }),
                numberOfChannels: h.info.numberOfChannels,
                sampleRate: h.info.sampleRate
              }, h.initialized = !0;
            }
          }
        }
        if (o && this.elementaryStreams.every((h) => h.initialized))
          break;
        m ? n = this.packetOffset : n += this.packetStride;
      }
      if (!o)
        throw s ? new Error("No Program Map Table found in the file.") : new Error("No Program Association Table found in the file.");
      for (const l of this.elementaryStreams)
        l.initialized && (l.info.type === "video" ? this.trackBackingEntries.push(new yu(l)) : this.trackBackingEntries.push(new wu(l)));
    })();
  }
  async getTrackBackings() {
    return await this.readMetadata(), this.trackBackingEntries;
  }
  async getMetadataTags() {
    return {};
  }
  async getMimeType() {
    await this.readMetadata();
    const e = await Promise.all(this.trackBackingEntries.map((t) => t.getDecoderConfig().then((i) => i?.codec ?? null)));
    return uu(e);
  }
  async readSection(e, t, i = !1) {
    let n = e, a = e;
    const s = [];
    let o = 0, c = null, l = !0, u = 0;
    for (; ; ) {
      const f = await this.readPacket(a);
      if (a += this.packetStride, !f)
        break;
      if (!c)
        y(f.payloadUnitStartIndicator === 1), c = f;
      else {
        if (f.pid !== c.pid)
          if (i) {
            l = !1;
            break;
          } else
            continue;
        if (f.payloadUnitStartIndicator === 1)
          break;
      }
      const m = !!(f.adaptationFieldControl & 2), p = !!(f.adaptationFieldControl & 1);
      let h = 0;
      if (m && (h = 1 + f.body[0], f === c && h > 1 && (u = f.body[1] >> 6 & 1)), p && (h === 0 ? (s.push(f.body), o += f.body.byteLength) : (s.push(f.body.subarray(h)), o += f.body.byteLength - h)), n = a, !t && o >= 64) {
        l = !1;
        break;
      }
      if (ns(this.sectionEndPositions, n, (w) => w) !== -1) {
        l = !1;
        break;
      }
    }
    if (l) {
      const f = ee(this.sectionEndPositions, n, (m) => m);
      this.sectionEndPositions.splice(f + 1, 0, n);
    }
    if (!c)
      return null;
    let d;
    if (s.length === 1)
      d = s[0];
    else {
      const f = s.reduce((p, h) => p + h.length, 0);
      d = new Uint8Array(f);
      let m = 0;
      for (const p of s)
        d.set(p, m), m += p.length;
    }
    return {
      startPos: e,
      pid: c.pid,
      payload: d,
      randomAccessIndicator: u
    };
  }
  async readPacketHeader(e) {
    let t = this.reader.requestSlice(e, 4);
    if (M(t) && (t = await t), !t)
      return null;
    if (W(t) !== 71)
      throw new Error("Invalid TS packet sync byte; the file is likely corrupted.");
    const n = he(t), a = n >> 14 & 1, s = n & 8191, c = W(t) >> 4 & 3;
    return {
      payloadUnitStartIndicator: a,
      pid: s,
      adaptationFieldControl: c
    };
  }
  async readPacket(e) {
    let t = this.reader.requestSlice(e, zr);
    if (M(t) && (t = await t), !t)
      return null;
    const i = K(t, zr);
    if (i[0] !== 71)
      throw new Error("Invalid TS packet sync byte; the file is likely corrupted.");
    const a = (i[1] << 8) + i[2], s = a >> 14 & 1, o = a & 8191, l = i[3] >> 4 & 3;
    return {
      payloadUnitStartIndicator: s,
      pid: o,
      adaptationFieldControl: l,
      body: i.subarray(4)
    };
  }
  normalizeTimestamp(e) {
    return this.timestampWrapInfo ??= du(e), fu(e, this.timestampWrapInfo);
  }
}
const ut = (r, e, t) => {
  if (e.payload.byteLength < 3)
    return null;
  const i = new Q(e.payload);
  if (i.readBits(24) !== 1)
    return null;
  const a = i.readBits(8);
  if (i.skipBits(16), a === 188 || a === 190 || a === 191 || a === 240 || a === 241 || a === 255 || a === 242 || a === 248)
    return null;
  i.skipBits(8);
  const s = i.readBits(2);
  i.skipBits(14);
  let o = null;
  if (s === 2 || s === 3)
    o = 0, i.skipBits(4), o += i.readBits(3) * (1 << 30), i.skipBits(1), o += i.readBits(15) * 32768, i.skipBits(1), o += i.readBits(15), o = r.normalizeTimestamp(o);
  else if (t)
    throw new Error(Ho);
  return {
    sectionStartPos: e.startPos,
    pts: o,
    randomAccessIndicator: e.randomAccessIndicator
  };
};
class Oi {
  constructor(e) {
    this.elementaryStream = e, this.packetBuffers = /* @__PURE__ */ new WeakMap(), this.packetSectionStarts = /* @__PURE__ */ new WeakMap();
  }
  getNumber() {
    const e = this.elementaryStream.demuxer, t = this.elementaryStream.info.type;
    let i = 0;
    for (const n of e.trackBackingEntries)
      if (n.getType() === t && i++, y(n instanceof Oi), n.elementaryStream === this.elementaryStream)
        break;
    return i;
  }
  getCodec() {
    throw new Error("Not implemented on base class.");
  }
  getInternalCodecId() {
    return this.elementaryStream.streamType;
  }
  getName() {
    return null;
  }
  getLanguageCode() {
    return It;
  }
  getDisposition() {
    return {
      ...Ri,
      primary: !1
    };
  }
  getTimeResolution() {
    return Ge;
  }
  isRelativeToUnixEpoch() {
    return !1;
  }
  getUnixTimeForTimestamp() {
    return null;
  }
  getPairingMask() {
    return 1n;
  }
  getBitrate() {
    return null;
  }
  getAverageBitrate() {
    return null;
  }
  async getDurationFromMetadata() {
    return null;
  }
  async getLiveRefreshInterval() {
    return null;
  }
  createEncodedPacket(e, t, i) {
    let n;
    return this.allPacketsAreKeyPackets() ? n = "key" : n = e.randomAccessIndicator === 1 ? "key" : "delta", new de(i.metadataOnly ? at : e.data, n, e.pts / Ge, Math.max(t / Ge, 0), e.sequenceNumber, e.data.byteLength);
  }
  async getFirstPacket(e) {
    const t = this.elementaryStream.firstSection;
    y(t);
    const i = new Ir(this.elementaryStream, t.startPos), n = new ln(this, i), a = await n.readNext();
    if (!a)
      return null;
    const s = this.createEncodedPacket(a.packet, a.duration, e);
    return this.packetBuffers.set(s, n), this.packetSectionStarts.set(s, a.packet.sectionStartPos), s;
  }
  async getNextPacket(e, t) {
    let i = this.packetBuffers.get(e);
    if (i) {
      this.packetBuffers.delete(e);
      const d = await i.readNext();
      if (!d)
        return null;
      const f = this.createEncodedPacket(d.packet, d.duration, t);
      return this.packetBuffers.set(f, i), this.packetSectionStarts.set(f, d.packet.sectionStartPos), f;
    }
    const n = this.packetSectionStarts.get(e);
    if (n === void 0)
      throw new Error("Packet was not created from this track.");
    const a = this.elementaryStream.demuxer;
    let s = n, o = this.getReorderSize(), c = n - a.packetStride;
    for (; o > 0 && c >= a.packetOffset; ) {
      const d = await a.readPacketHeader(c);
      if (y(d), d.pid === this.elementaryStream.pid && d.payloadUnitStartIndicator === 1) {
        const f = await a.readSection(c, !1);
        y(f);
        const m = ut(a, f, !1);
        m && m.pts !== null && (s = c, o--);
      }
      c -= a.packetStride;
    }
    const l = new Ir(this.elementaryStream, s);
    i = new ln(this, l);
    const u = e.sequenceNumber;
    for (; ; ) {
      const d = await i.readNext();
      if (!d)
        return null;
      if (d.packet.sequenceNumber > u) {
        const f = this.createEncodedPacket(d.packet, d.duration, t);
        return this.packetBuffers.set(f, i), this.packetSectionStarts.set(f, d.packet.sectionStartPos), f;
      }
    }
  }
  async getNextKeyPacket(e, t) {
    let i = e;
    for (; ; ) {
      if (i = await this.getNextPacket(i, t), !i)
        return null;
      if (i.type === "key")
        return i;
    }
  }
  getPacket(e, t) {
    return this.doPacketLookup(e, !1, t);
  }
  getKeyPacket(e, t) {
    return this.doPacketLookup(e, !0, t);
  }
  /**
   * Searches for the packet with the largest timestamp not larger than `timestamp` in the file, using a combination
   * of chunk-based binary search and linear refinement. The reason the coarse search is done in large chunks is to
   * make it more performant for small files and over high-latency readers such as the network.
   */
  async doPacketLookup(e, t, i) {
    const n = Ur(e * Ge), a = this.elementaryStream.demuxer, { reader: s, seekChunkSize: o } = a, c = this.elementaryStream.pid, l = async (x, C) => {
      let b = x;
      for (; b < C; ) {
        const k = await a.readPacketHeader(b);
        if (!k)
          return null;
        if (k.pid === c && k.payloadUnitStartIndicator === 1) {
          const P = await a.readSection(b, !1);
          if (!P)
            return null;
          const _ = ut(a, P, !1);
          if (_ && _.pts !== null)
            return _;
        }
        b += a.packetStride;
      }
      return null;
    }, u = this.elementaryStream.firstSection;
    y(u);
    const d = ut(a, u, !0);
    y(d);
    let f;
    const m = this.elementaryStream.referencePesPackets, p = ee(m, n, (x) => x.pts), h = p !== -1 ? m[p] : null;
    if (h && n - h.pts < Ge / 2)
      f = h.sectionStartPos;
    else {
      let x = 0;
      if (s.fileSize !== null && n >= d.pts) {
        const C = Math.ceil(s.fileSize / o);
        if (C > 1) {
          let b = 0, k = C - 1;
          for (x = b; b <= k; ) {
            const P = Math.floor((b + k) / 2), _ = Xi(P * o, a.packetStride) + d.sectionStartPos, E = _ + o, v = await l(_, E);
            if (!v) {
              k = P - 1;
              continue;
            }
            v.pts <= n ? (x = P, b = P + 1) : k = P - 1;
          }
        }
      }
      f = Xi(x * o, a.packetStride) + d.sectionStartPos;
    }
    let g = await l(f, s.fileSize ?? 1 / 0);
    g || (g = d);
    const w = this.getReorderSize(), S = async (x, C) => {
      const b = new Ir(this.elementaryStream, x), k = new ln(this, b);
      for (; !((se(k.presentationOrderPackets)?.pts ?? -1 / 0) >= n || !await k.readNextPacket()); )
        ;
      const P = Nr(k.presentationOrderPackets, C);
      if (P === -1)
        return null;
      const _ = k.presentationOrderPackets[P];
      k.decodeOrderPackets.splice(0, k.decodeOrderPackets.indexOf(_));
      const E = await k.readNext();
      y(E);
      const v = this.createEncodedPacket(E.packet, E.duration, i);
      return this.packetBuffers.set(v, k), this.packetSectionStarts.set(v, E.packet.sectionStartPos), v;
    };
    if (!t || this.allPacketsAreKeyPackets()) {
      e: for (; ; ) {
        let x = g.sectionStartPos + a.packetStride;
        for (; ; ) {
          const C = await a.readPacketHeader(x);
          if (!C)
            break e;
          if (C.pid === c && C.payloadUnitStartIndicator === 1) {
            const b = await a.readSection(x, !1);
            if (b) {
              const k = ut(a, b, !1);
              if (k && k.pts !== null) {
                if (k.pts > n)
                  break e;
                g = k, Ln(this.elementaryStream, g);
                break;
              }
            }
          }
          x += a.packetStride;
        }
      }
      e: for (let x = 0; x < w + 1; x++) {
        let C = g.sectionStartPos - a.packetStride;
        for (; C >= d.sectionStartPos; ) {
          const b = await a.readPacketHeader(C);
          if (!b)
            break e;
          if (b.pid === c && b.payloadUnitStartIndicator === 1) {
            const k = await a.readSection(C, !1);
            if (k) {
              const P = ut(a, k, !1);
              if (P && P.pts !== null) {
                g = P;
                break;
              }
            }
          }
          C -= a.packetStride;
        }
        if (C < d.sectionStartPos)
          break;
      }
      return S(g.sectionStartPos, (x) => x.pts <= n);
    } else {
      let x = f, C = null;
      for (; ; ) {
        let b = null;
        const k = x <= d.sectionStartPos;
        let P;
        k ? P = d : P = await l(x, C ?? s.fileSize ?? 1 / 0);
        let _ = !1, E = 0, v = null;
        e: for (; P && !(C !== null && P.sectionStartPos >= C); ) {
          if (P.pts <= n) {
            let B;
            if (this.elementaryStream.canBeTrustedWithKeyPackets)
              B = P.randomAccessIndicator === 1;
            else {
              for (v ??= new Ir(this.elementaryStream, P.sectionStartPos); (!v.suppliedPacket || v.suppliedPacket.sectionStartPos < P.sectionStartPos) && (v.suppliedPacket = null, await v.markNextPacket(), !!v.suppliedPacket); )
                ;
              B = v.suppliedPacket?.sectionStartPos === P.sectionStartPos && v.suppliedPacket.randomAccessIndicator === 1;
            }
            B && (b = P);
          }
          if (P.pts > n && (_ = !0), _ && (E++, E > w))
            break;
          let A = P.sectionStartPos + a.packetStride;
          for (; ; ) {
            const B = await a.readPacketHeader(A);
            if (!B)
              break e;
            if (B.pid === c && B.payloadUnitStartIndicator === 1) {
              const z = await a.readSection(A, !1);
              if (z) {
                const U = ut(a, z, !1);
                if (U && U.pts !== null) {
                  P = U, Ln(this.elementaryStream, P);
                  break;
                }
              }
            }
            A += a.packetStride;
          }
        }
        if (b) {
          let A = b;
          if (E === 0)
            e: for (let z = 0; z < w + 1; z++) {
              let U = A.sectionStartPos - a.packetStride;
              for (; U >= d.sectionStartPos; ) {
                const L = await a.readPacketHeader(U);
                if (!L)
                  break e;
                if (L.pid === c && L.payloadUnitStartIndicator === 1) {
                  const H = await a.readSection(U, !1);
                  if (H) {
                    const q = ut(a, H, !1);
                    if (q && q.pts !== null) {
                      A = q;
                      break;
                    }
                  }
                }
                U -= a.packetStride;
              }
              if (U < d.sectionStartPos)
                break;
            }
          const B = await S(A.sectionStartPos, (z) => z.pts <= n && z.randomAccessIndicator === 1);
          if (B)
            return B;
        }
        if (k)
          return null;
        C = x, x = Math.max(Xi(x - d.sectionStartPos - o, a.packetStride) + d.sectionStartPos, d.sectionStartPos);
      }
    }
  }
}
class yu extends Oi {
  getType() {
    return "video";
  }
  getCodec() {
    return this.elementaryStream.info.codec;
  }
  getCodedWidth() {
    return this.elementaryStream.info.width;
  }
  getCodedHeight() {
    return this.elementaryStream.info.height;
  }
  getSquarePixelWidth() {
    return this.elementaryStream.info.squarePixelWidth;
  }
  getSquarePixelHeight() {
    return this.elementaryStream.info.squarePixelHeight;
  }
  getTransformationMatrix() {
    return [...Dr];
  }
  async getColorSpace() {
    return this.elementaryStream.info.colorSpace;
  }
  async canBeTransparent() {
    return !1;
  }
  async getDecoderConfig() {
    return y(this.elementaryStream.info.decoderConfig), this.elementaryStream.info.decoderConfig;
  }
  allPacketsAreKeyPackets() {
    return !1;
  }
  getReorderSize() {
    return this.elementaryStream.info.reorderSize;
  }
}
class wu extends Oi {
  getType() {
    return "audio";
  }
  getCodec() {
    return this.elementaryStream.info.codec;
  }
  getNumberOfChannels() {
    return this.elementaryStream.info.numberOfChannels;
  }
  getSampleRate() {
    return this.elementaryStream.info.sampleRate;
  }
  async getDecoderConfig() {
    return y(this.elementaryStream.info.decoderConfig), this.elementaryStream.info.decoderConfig;
  }
  allPacketsAreKeyPackets() {
    return !0;
  }
  getReorderSize() {
    return 0;
  }
}
const Ln = (r, e) => {
  const t = r.referencePesPackets, i = ee(t, e.sectionStartPos, (a) => a.sectionStartPos), n = r.demuxer.minReferencePointByteDistance;
  if (i >= 0) {
    const a = t[i];
    if (e.pts <= a.pts || e.sectionStartPos - a.sectionStartPos < n)
      return !1;
  }
  if (i < t.length - 1) {
    const a = t[i + 1];
    if (a.pts < e.pts || a.sectionStartPos - e.sectionStartPos < n)
      return !1;
  }
  return t.splice(i + 1, 0, {
    sectionStartPos: e.sectionStartPos,
    pts: e.pts,
    randomAccessIndicator: e.randomAccessIndicator
  }), !0;
};
class Ir {
  constructor(e, t) {
    this.reachedEnd = !1, this.isInPesPacket = !1, this.pesHeaderBytesLeft = 0, this.pesDataBytesLeft = 0, this.currentPos = 0, this.endPos = 0, this.scratch = new Uint8Array(2 ** 16), this.scratchStartPos = 0, this.pesPackets = [], this.pesPacketDataStartPositions = [], this.lastSuppliedPesPacket = null, this.nextPts = null, this.suppliedPacket = null, this.elementaryStream = e, this.pid = e.pid, this.demuxer = e.demuxer, this.nextTsPacketPos = t;
  }
  ensureBuffered(e) {
    const t = this.endPos - this.currentPos;
    return t >= e ? e : this.bufferData(e - t).then(() => Math.min(this.endPos - this.currentPos, e));
  }
  async bufferData(e) {
    const t = this.endPos + e;
    for (; this.endPos < t && !this.reachedEnd; ) {
      const i = this.nextTsPacketPos, n = await this.demuxer.readPacket(i);
      if (!n) {
        this.reachedEnd = !0;
        break;
      }
      if (this.nextTsPacketPos += this.demuxer.packetStride, n.pid !== this.pid)
        continue;
      if (n.payloadUnitStartIndicator === 1) {
        this.isInPesPacket = !1;
        const d = await this.demuxer.readSection(i, !1);
        y(d);
        const f = ut(this.demuxer, d, !1);
        if (!f)
          continue;
        const m = new Q(d.payload);
        m.skipBits(32);
        const p = m.readBits(16), h = 6;
        m.skipBits(16);
        const g = m.readBits(8);
        this.pesHeaderBytesLeft = m.pos / 8 + g, this.pesDataBytesLeft = p > 0 ? Math.max(h + p - this.pesHeaderBytesLeft, 0) : 1 / 0, this.isInPesPacket = !0, this.pesPackets.push(f), this.pesPacketDataStartPositions.push(this.endPos);
      }
      if (!this.isInPesPacket || !(n.adaptationFieldControl & 1))
        continue;
      const a = n.body;
      let s = n.adaptationFieldControl & 2 ? 1 + a[0] : 0;
      const o = Math.min(this.pesHeaderBytesLeft, Math.max(a.byteLength - s, 0));
      this.pesHeaderBytesLeft -= o, s += o;
      const c = Math.min(a.byteLength, s + this.pesDataBytesLeft);
      if (c <= s)
        continue;
      const l = c - s;
      this.pesDataBytesLeft -= l;
      const u = this.endPos - this.scratchStartPos;
      if (u + l > this.scratch.byteLength) {
        const d = new Uint8Array(2 * this.scratch.byteLength);
        d.set(this.scratch.subarray(0, u)), this.scratch = d;
      }
      this.scratch.set(a.subarray(s, c), u), this.endPos += l;
    }
  }
  readBytes(e) {
    const t = this.currentPos - this.scratchStartPos;
    return this.currentPos += e, this.scratch.subarray(t, t + e);
  }
  readU8() {
    return this.scratch[this.currentPos++ - this.scratchStartPos];
  }
  seekTo(e) {
    y(e >= this.scratchStartPos), this.currentPos = e;
  }
  skip(e) {
    this.seekTo(this.currentPos + e);
  }
  async markNextPacket() {
    y(!this.suppliedPacket);
    const e = this.elementaryStream;
    if (e.info.type === "video") {
      const t = e.info.codec, i = 1024;
      if (t !== "avc" && t !== "hevc")
        throw new Error("Unhandled.");
      const n = t === "avc" ? 1 : 2;
      let a = null, s = !1, o = 0;
      for (; ; ) {
        let c = this.ensureBuffered(i);
        if (M(c) && (c = await c), c === 0)
          break;
        const l = this.currentPos, u = this.readBytes(c), d = u.byteLength;
        let f = 0;
        for (; f < d; ) {
          const m = u.indexOf(0, f);
          if (m === -1 || m >= d)
            break;
          f = m;
          const p = l + f;
          if (f + 3 >= d) {
            this.seekTo(p);
            break;
          }
          const h = u[f + 1], g = u[f + 2], w = u[f + 3];
          let S = 0;
          if (h === 0 && g === 0 && w === 1 ? S = 4 : h === 0 && g === 1 && (S = 3), S === 0) {
            f++;
            continue;
          }
          const x = p;
          a ??= x;
          const C = f + S, b = C + n;
          if (b + 1 > d) {
            this.seekTo(p);
            break;
          }
          const k = u[C];
          let P, _, E, v;
          if (t === "avc")
            P = $r(k), _ = P === we.NON_IDR_SLICE || P === we.SLICE_DPA || P === we.IDR, E = P === we.SEI || P === we.SPS || P === we.PPS || P === we.AUD, v = P === we.AUD;
          else {
            if (P = ni(k), ((k & 1) << 5 | u[C + 1] >> 3) > 0) {
              f += S;
              continue;
            }
            _ = P <= oe.RASL_R || P >= oe.BLA_W_LP && P <= 21, E = P >= oe.VPS_NUT && P <= 35 || P === oe.PREFIX_SEI_NUT || P >= 41 && P <= 44 || P >= 48 && P <= 55, v = P === oe.AUD_NUT;
          }
          let A = !1;
          if (_) {
            let B;
            if (t === "avc") {
              const z = new Q(u.subarray(b));
              let U;
              try {
                U = R(z);
              } catch {
                U = null;
              }
              if (U === null || z.getBitsLeft() < 0) {
                this.seekTo(p);
                break;
              }
              B = !s || U <= o, o = U;
            } else
              B = u[b] >> 7 === 1;
            B && (s ? A = !0 : s = !0);
          } else E && s ? A = !0 : v && (a = x);
          if (A) {
            const B = x - a;
            return this.seekTo(a), this.supplyPacket(B, 0);
          }
          f += S;
        }
        if (c < i)
          break;
      }
      if (s) {
        y(a !== null);
        const c = this.endPos - a;
        return this.seekTo(a), this.supplyPacket(c, 0);
      }
    } else {
      const t = e.info.codec, i = 128;
      for (; ; ) {
        let n = this.ensureBuffered(i);
        M(n) && (n = await n);
        const a = this.currentPos;
        for (; this.currentPos - a < n; ) {
          const s = this.readU8();
          if (t === "aac") {
            if (s !== 255)
              continue;
            this.skip(-1);
            const o = this.currentPos;
            let c = this.ensureBuffered(vt);
            if (M(c) && (c = await c), c < vt)
              return;
            const l = this.readBytes(vt), u = pr(_e.tempFromBytes(l));
            if (u) {
              this.seekTo(o);
              let d = this.ensureBuffered(u.frameLength);
              return M(d) && (d = await d), this.supplyPacket(d, nu * Ge / e.info.sampleRate);
            } else
              this.seekTo(o + 1);
          } else if (t === "mp3") {
            if (s !== 255)
              continue;
            this.skip(-1);
            const o = this.currentPos;
            let c = this.ensureBuffered(Ar);
            if (M(c) && (c = await c), c < Ar)
              return;
            const l = this.readBytes(Ar), u = Y(l).getUint32(0), d = ls(u, null);
            if (d.header) {
              this.seekTo(o);
              let f = this.ensureBuffered(d.header.totalSize);
              M(f) && (f = await f);
              const m = d.header.audioSamplesInFrame * Ge / e.info.sampleRate;
              return this.supplyPacket(f, m);
            } else
              this.seekTo(o + 1);
          } else if (t === "ac3") {
            if (s !== 11)
              continue;
            this.skip(-1);
            const o = this.currentPos;
            let c = this.ensureBuffered(5);
            if (M(c) && (c = await c), c < 5)
              return;
            const l = this.readBytes(5);
            if (l[0] !== 11 || l[1] !== 119) {
              this.seekTo(o + 1);
              continue;
            }
            const u = l[4] >> 6, d = l[4] & 63;
            if (u === 3 || d > 37) {
              this.seekTo(o + 1);
              continue;
            }
            const f = Qn[3 * d + u];
            y(f !== void 0), this.seekTo(o), c = this.ensureBuffered(f), M(c) && (c = await c);
            const m = kc * Ge / e.info.sampleRate;
            return this.supplyPacket(c, m);
          } else if (t === "eac3") {
            if (s !== 11)
              continue;
            this.skip(-1);
            const o = this.currentPos;
            let c = this.ensureBuffered(5);
            if (M(c) && (c = await c), c < 5)
              return;
            const l = this.readBytes(5);
            if (l[0] !== 11 || l[1] !== 119) {
              this.seekTo(o + 1);
              continue;
            }
            let d = (((l[2] & 7) << 8 | l[3]) + 1) * 2;
            const m = l[4] >> 6 === 3 ? 3 : l[4] >> 4 & 3, p = Es[m];
            for (; ; ) {
              this.seekTo(o);
              const w = d + 4;
              let S = this.ensureBuffered(w);
              if (M(S) && (S = await S), S < w)
                break;
              this.seekTo(o + d);
              const x = this.readBytes(4);
              if (x[0] !== 11 || x[1] !== 119 || x[2] >> 6 !== 1)
                break;
              d += 2 * (((x[2] & 7) << 8 | x[3]) + 1);
            }
            this.seekTo(o), c = this.ensureBuffered(d), M(c) && (c = await c);
            const g = p * 256 * Ge / e.info.sampleRate;
            return this.supplyPacket(c, g);
          } else if (t === "dts") {
            if (s !== 127 && s !== 100)
              continue;
            this.skip(-1);
            const o = this.currentPos;
            let c = this.ensureBuffered(gi);
            if (M(c) && (c = await c), c < gi)
              return;
            const l = this.readBytes(gi), u = Ec(l);
            let d = u ? null : yi(l);
            if (!u && !d) {
              this.seekTo(o + 1);
              continue;
            }
            if (d && !d.asset) {
              this.seekTo(o);
              const h = Math.min(d.frameSize, Od);
              let g = this.ensureBuffered(h);
              M(g) && (g = await g), d = yi(this.readBytes(g)) ?? d;
            }
            let f = u ? u.frameSize : d.frameSize;
            if (u) {
              let h = Math.ceil(u.frameSize / 4) * 4;
              for (; ; ) {
                this.seekTo(o);
                const g = h + Gn;
                let w = this.ensureBuffered(g);
                if (M(w) && (w = await w), w < g)
                  break;
                this.seekTo(o + h);
                const S = yi(this.readBytes(Gn));
                if (!S)
                  break;
                h += S.frameSize, f = h;
              }
            }
            const m = u?.sampleCount ?? d.asset?.sampleCount;
            if (m === void 0) {
              this.seekTo(o + 1);
              continue;
            }
            this.seekTo(o), c = this.ensureBuffered(f), M(c) && (c = await c);
            const p = m * Ge / e.info.sampleRate;
            return this.supplyPacket(c, p);
          } else
            throw new Error("Unhandled.");
        }
        if (n < i)
          break;
      }
    }
  }
  /** Supplies the context with a new encoded packet, beginning at the current position. */
  supplyPacket(e, t) {
    const i = Nr(this.pesPacketDataStartPositions, (p) => p <= this.currentPos);
    y(i !== -1);
    const n = this.pesPackets[i], a = this.pesPacketDataStartPositions[i];
    let s;
    if (this.lastSuppliedPesPacket === n)
      y(this.nextPts !== null), s = this.nextPts;
    else {
      if (n.pts === null)
        throw new Error(Ho);
      s = n.pts, Ln(this.elementaryStream, n);
    }
    this.lastSuppliedPesPacket = n, this.nextPts = s + t;
    const o = n.sectionStartPos, c = o + (this.currentPos - a), l = this.readBytes(e).slice();
    let u = n.randomAccessIndicator;
    if (u === 0 && !this.elementaryStream.canBeTrustedWithKeyPackets) {
      if (this.elementaryStream.info.type === "audio")
        u = 1;
      else if (this.elementaryStream.info.decoderConfig) {
        const p = Li(this.elementaryStream.info.codec, this.elementaryStream.info.decoderConfig, l) === "key";
        u = Number(p);
      }
    }
    const d = Math.round(s);
    this.suppliedPacket = {
      pts: d,
      intrinsicDuration: Math.round(s + t) - d,
      data: l,
      sequenceNumber: c,
      sectionStartPos: o,
      randomAccessIndicator: u
    };
    const f = this.currentPos - this.scratchStartPos;
    this.scratch.copyWithin(0, f, this.endPos - this.scratchStartPos), this.scratchStartPos = this.currentPos;
    const m = Nr(this.pesPacketDataStartPositions, (p) => p <= this.currentPos);
    this.pesPackets.splice(0, m), this.pesPacketDataStartPositions.splice(0, m);
  }
}
class ln {
  constructor(e, t) {
    this.decodeOrderPackets = [], this.reorderBuffer = [], this.presentationOrderPackets = [], this.reachedEnd = !1, this.lastDuration = 0, this.backing = e, this.context = t, this.reorderSize = e.getReorderSize(), y(this.reorderSize >= 0);
  }
  async readNext() {
    if (this.decodeOrderPackets.length === 0 && !await this.readNextPacket())
      return null;
    await this.ensureCurrentPacketHasNext();
    const e = this.decodeOrderPackets[0], t = this.presentationOrderPackets.indexOf(e);
    let i;
    for (t !== -1 && t < this.presentationOrderPackets.length - 1 ? (i = this.presentationOrderPackets[t + 1].pts - e.pts, this.lastDuration = i) : e.intrinsicDuration > 0 ? i = e.intrinsicDuration : t > 0 ? i = e.pts - this.presentationOrderPackets[t - 1].pts : i = this.lastDuration, this.decodeOrderPackets.shift(); this.presentationOrderPackets.length > 0; ) {
      const n = this.presentationOrderPackets[0];
      if (this.decodeOrderPackets.includes(n))
        break;
      this.presentationOrderPackets.shift();
    }
    return { packet: e, duration: i };
  }
  async readNextPacket() {
    if (this.reachedEnd)
      return !1;
    let e;
    return this.context.suppliedPacket ? e = this.context.suppliedPacket : (await this.context.markNextPacket(), e = this.context.suppliedPacket), this.context.suppliedPacket = null, e ? (this.decodeOrderPackets.push(e), this.processPacketThroughReorderBuffer(e), !0) : (this.reachedEnd = !0, this.flushReorderBuffer(), !1);
  }
  async ensureCurrentPacketHasNext() {
    const e = this.decodeOrderPackets[0];
    for (y(e); ; ) {
      const t = this.presentationOrderPackets.indexOf(e);
      if (t !== -1 && t <= this.presentationOrderPackets.length - 2 || this.decodeOrderPackets.length > 4 * (this.reorderSize + 1) || !await this.readNextPacket())
        break;
    }
  }
  processPacketThroughReorderBuffer(e) {
    if (this.reorderBuffer.push(e), this.reorderBuffer.length > this.reorderSize) {
      let t = 0;
      for (let n = 1; n < this.reorderBuffer.length; n++)
        this.reorderBuffer[n].pts < this.reorderBuffer[t].pts && (t = n);
      const i = this.reorderBuffer[t];
      this.presentationOrderPackets.push(i), this.reorderBuffer.splice(t, 1);
    }
  }
  flushReorderBuffer() {
    this.reorderBuffer.sort((e, t) => e.pts - t.pts), this.presentationOrderPackets.push(...this.reorderBuffer), this.reorderBuffer.length = 0;
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
os();
const Lo = 0, qo = 1 / 0;
class bt extends Zr {
  constructor() {
    super(), this._disposed = !1, this._refCount = 0, this._usedForHls = !1, this._refFinalizationRegistry = null, this._sizePromise = null, this.onread = null, typeof FinalizationRegistry < "u" && (this._refFinalizationRegistry = new FinalizationRegistry((e) => {
      e._decrementRefCount();
    }));
  }
  /**
   * Resolves with the total size of the file in bytes. This function is memoized, meaning only the first call
   * will retrieve the size.
   *
   * Returns null if the source is unsized.
   */
  async getSizeOrNull() {
    if (this._disposed)
      throw new be();
    return this._sizePromise ??= (async () => {
      let e = this._getFileSize();
      return e !== void 0 || (await this._read(0, 1, Lo, qo), e = this._getFileSize(), y(e !== void 0)), e;
    })();
  }
  /**
   * Resolves with the total size of the file in bytes. This function is memoized, meaning only the first call
   * will retrieve the size.
   *
   * Throws an error if the source is unsized.
   */
  async getSize() {
    if (this._disposed)
      throw new be();
    const e = await this.getSizeOrNull();
    if (e === null)
      throw new Error("Cannot determine the size of an unsized source.");
    return e;
  }
  /**
   * Returns a new {@link RangedSource} that maps data onto this source using the given offset and length. If a length
   * is not provided, the ranged source spans until the end of this source's data.
   *
   * Useful for reading files that are embedded within larger files.
   */
  slice(e, t) {
    if (!Number.isInteger(e) || e < 0)
      throw new TypeError("offset must be a non-negative integer.");
    if (t !== void 0 && (!Number.isInteger(t) || t < 0))
      throw new TypeError("length, when provided, must be a non-negative integer.");
    return new xu(this, e, t);
  }
  /** @internal */
  _dispatchRead(e, t) {
    this.onread?.(e, t), this._emit("read", { start: e, end: t });
  }
  /**
   * Creates a new `SourceRef` pointing to this source. You are expected to call `.free()` on said `SourceRef` when
   * you're done with it.
   */
  ref() {
    return new gs(this);
  }
  /** @internal */
  _incrementRefCount() {
    this._refCount++;
  }
  /** @internal */
  _decrementRefCount() {
    this._refCount--, this._refCount === 0 && (this._dispose(), this._disposed = !0);
  }
}
class gs {
  /** @internal */
  constructor(e) {
    if (this._freed = !1, e._disposed)
      throw new Error("Cannot ref a disposed source.");
    e._incrementRefCount(), e._refFinalizationRegistry?.register(this, e, this), this._source = e;
  }
  /** The {@link Source} this ref references. Accessing this field throws an error after having freed the ref. */
  get source() {
    if (!this._source)
      throw new Error("Can't get source; ref has already been freed.");
    return this._source;
  }
  /** Whether or not this reference has been freed via {@link SourceRef.free}. */
  get freed() {
    return this._freed;
  }
  /**
   * Frees the ref, decrementing the source's internal reference count. If the source's internal reference count
   * reaches zero, it gets disposed. To catch bugs, this method throws if the ref is already freed.
   */
  free() {
    if (this._freed)
      throw new Error("Illegal operation: double free on SourceRef.");
    const e = this.source;
    y(e._refCount > 0), e._decrementRefCount(), e._refFinalizationRegistry?.unregister(this), this._freed = !0, this._source = null;
  }
  /**
   * Calls {@link SourceRef.free}.
   */
  [Symbol.dispose]() {
    this.freed || this.free();
  }
}
class bu extends bt {
  constructor(e, t) {
    if (typeof e != "string")
      throw new TypeError("rootPath must be a string.");
    if (typeof t != "function")
      throw new TypeError("requestHandler must be a function.");
    super(), this.rootPath = e, this.requestHandler = t;
  }
  /** @internal */
  _resolveRequest(e) {
    const t = this.requestHandler(e), i = (n) => {
      if (!(n instanceof bt || n instanceof gs))
        throw new TypeError("requestHandler must return or resolve to a Source or SourceRef.");
      const a = n instanceof bt ? n.ref() : n;
      return a.source._usedForHls ||= this._usedForHls, a;
    };
    return M(t) ? t.then(i) : i(t);
  }
}
const fa = (r, e) => r.path === e.path, ha = typeof FinalizationRegistry < "u" ? new FinalizationRegistry((r) => {
  r.cancel().catch(() => {
  });
}) : null;
class ku extends bt {
  /**
   * Creates a new {@link BlobSource} backed by the specified
   * [`Blob`](https://developer.mozilla.org/en-US/docs/Web/API/Blob).
   */
  constructor(e, t = {}) {
    if (!(e instanceof Blob))
      throw new TypeError("blob must be a Blob.");
    if (!t || typeof t != "object")
      throw new TypeError("options must be an object.");
    if (t.maxCacheSize !== void 0 && (!wt(t.maxCacheSize) || t.maxCacheSize < 0))
      throw new TypeError("options.maxCacheSize, when provided, must be a non-negative number.");
    if (t.useStreamReader !== void 0 && typeof t.useStreamReader != "boolean")
      throw new TypeError("options.useStreamReader, when provided, must be a boolean.");
    if (t.handleUnhandledError !== void 0 && typeof t.handleUnhandledError != "function")
      throw new TypeError("options.handleUnhandledError, when provided, must be a function.");
    super(), this._readers = /* @__PURE__ */ new WeakMap(), this._blob = e, this._options = t, this._orchestrator = new $o({
      maxCacheSize: t.maxCacheSize ?? 8 * 2 ** 20,
      maxWorkerCount: 4,
      runWorker: this._runWorker.bind(this),
      onIdleWorkerRemoved: (i) => {
        const n = this._readers.get(i);
        n && (this._readers.delete(i), ha?.unregister(i), n.cancel().catch(() => {
        }));
      },
      prefetchProfile: jo.fileSystem,
      handleUnhandledError: t.handleUnhandledError
    }), this._orchestrator.fileSize = e.size;
  }
  /** @internal */
  _getFileSize() {
    return this._orchestrator.fileSize;
  }
  /** @internal */
  _read(e, t, i, n) {
    return this._orchestrator.read(e, t, i, n);
  }
  /** @internal */
  async _runWorker(e) {
    y(e.strictTarget);
    let t = this._readers.get(e);
    for (t === void 0 && ("stream" in this._blob && !yt() && this._options.useStreamReader !== !1 ? (t = this._blob.slice(e.currentPos).stream().getReader(), ha?.register(e, t, e)) : t = null, this._readers.set(e, t)); e.currentPos < e.targetPos && !e.aborted; )
      if (t) {
        const { done: i, value: n } = await t.read();
        if (i)
          throw this._orchestrator.onWorkerFinished(e), new Error("Blob reader stopped unexpectedly before all requested data was read.");
        if (e.aborted)
          break;
        this._dispatchRead(e.currentPos, e.currentPos + n.length), this._orchestrator.supplyWorkerData(e, n);
      } else {
        const i = await this._blob.slice(e.currentPos, e.targetPos).arrayBuffer();
        if (e.aborted)
          break;
        this._dispatchRead(e.currentPos, e.currentPos + i.byteLength), this._orchestrator.supplyWorkerData(e, new Uint8Array(i));
      }
    this._orchestrator.signalWorkerStoppedRunning(e), e.aborted && await t?.cancel().catch(() => {
    });
  }
  /** @internal */
  _dispose() {
    this._orchestrator.dispose();
  }
}
const Tu = 0.5 * 2 ** 20;
typeof FinalizationRegistry < "u" && new FinalizationRegistry((r) => {
  r.close();
});
class Su extends bt {
  /** Creates a new {@link CustomSource} whose behavior is specified by `options`.  */
  constructor(e) {
    if (!e || typeof e != "object")
      throw new TypeError("options must be an object.");
    if (typeof e.getSize != "function")
      throw new TypeError("options.getSize must be a function.");
    if (typeof e.read != "function")
      throw new TypeError("options.read must be a function.");
    if (e.dispose !== void 0 && typeof e.dispose != "function")
      throw new TypeError("options.dispose, when provided, must be a function.");
    if (e.handleUnhandledError !== void 0 && typeof e.handleUnhandledError != "function")
      throw new TypeError("options.handleUnhandledError, when provided, must be a function.");
    if (e.maxCacheSize !== void 0 && (!wt(e.maxCacheSize) || e.maxCacheSize < 0))
      throw new TypeError("options.maxCacheSize, when provided, must be a non-negative number.");
    if (e.prefetchProfile && !["none", "fileSystem", "network"].includes(e.prefetchProfile))
      throw new TypeError("options.prefetchProfile, when provided, must be one of 'none', 'fileSystem' or 'network'.");
    super(), this._readers = /* @__PURE__ */ new Set(), this._pendingSize = null, this._options = e, this._orchestrator = new $o({
      maxCacheSize: e.maxCacheSize ?? 8 * 2 ** 20,
      maxWorkerCount: 2,
      // Fixed for now, *should* be fine
      prefetchProfile: jo[e.prefetchProfile ?? "none"],
      runWorker: this._runWorker.bind(this),
      handleUnhandledError: e.handleUnhandledError
    });
  }
  /** @internal */
  _getFileSize() {
    return this._orchestrator.fileSize ?? void 0;
  }
  /** @internal */
  _read(e, t, i, n) {
    if (this._orchestrator.fileSize !== null)
      return this._orchestrator.read(e, t, i, n);
    const a = this._pendingSize ?? this._options.getSize();
    if (M(a))
      return this._pendingSize = a, a.then((s) => {
        if (!Number.isInteger(s) || s < 0)
          throw new TypeError("options.getSize must return or resolve to a non-negative integer.");
        if (this._disposed)
          throw new be();
        return this._orchestrator.fileSize = s, t > s ? null : this._orchestrator.read(e, t, i, n);
      });
    if (!Number.isInteger(a) || a < 0)
      throw new TypeError("options.getSize must return or resolve to a non-negative integer.");
    return this._orchestrator.fileSize = a, t > a ? null : this._orchestrator.read(e, t, i, n);
  }
  /** @internal */
  async _runWorker(e) {
    for (; e.currentPos < e.targetPos && !e.aborted; ) {
      const t = e.currentPos, i = e.targetPos;
      let n = this._options.read(e.currentPos, i);
      if (M(n) && (n = await n), e.aborted) {
        n instanceof ReadableStream && await n.cancel().catch(() => {
        });
        break;
      }
      if (n instanceof Uint8Array) {
        if (n = te(n), n.length !== i - e.currentPos)
          throw new Error(`options.read returned a Uint8Array with unexpected length: Requested ${i - e.currentPos} bytes, but got ${n.length}.`);
        this._dispatchRead(e.currentPos, e.currentPos + n.length), this._orchestrator.supplyWorkerData(e, n);
      } else if (n instanceof ReadableStream) {
        const a = n.getReader();
        this._readers.add(a);
        try {
          for (; e.currentPos < i && !e.aborted; ) {
            const { done: s, value: o } = await a.read();
            if (s) {
              if (e.currentPos < i)
                throw new Error(`ReadableStream returned by options.read ended before supplying enough data. Requested ${i - t} bytes, but got ${e.currentPos - t}`);
              break;
            }
            if (!(o instanceof Uint8Array))
              throw new TypeError("ReadableStream returned by options.read must yield Uint8Array chunks.");
            if (e.aborted)
              break;
            const c = te(o);
            this._dispatchRead(e.currentPos, e.currentPos + c.length), this._orchestrator.supplyWorkerData(e, c);
          }
        } finally {
          this._readers.delete(a), a.cancel().catch(() => {
          }), a.releaseLock();
        }
      } else
        throw new TypeError("options.read must return or resolve to a Uint8Array or a ReadableStream.");
    }
    this._orchestrator.signalWorkerStoppedRunning(e);
  }
  /** @internal */
  _dispose() {
    this._orchestrator.dispose();
    for (const e of this._readers)
      e.cancel().catch(() => {
      });
    this._readers.clear(), this._options.dispose?.();
  }
}
const jo = {
  none: (r, e) => ({ start: r, end: e }),
  fileSystem: (r, e) => (r = Math.floor((r - 65536) / 65536) * 65536, e = Math.ceil((e + 65536) / 65536) * 65536, { start: r, end: e }),
  network: (r, e, t) => {
    r = Math.max(0, Math.floor((r - 65536) / 65536) * 65536);
    for (const n of t) {
      const s = Math.max((n.startPos + n.targetPos) / 2, n.targetPos - 8388608);
      if (Rn(r, e, s, n.targetPos)) {
        const o = n.targetPos - n.startPos, c = Math.ceil((o + 1) / 8388608) * 8388608, l = 2 ** Math.ceil(Math.log2(o + 1)), u = Math.min(l, c);
        e = Math.max(e, n.startPos + u);
      }
    }
    return e = Math.max(e, r + Tu), {
      start: r,
      end: e
    };
  }
};
class $o {
  constructor(e) {
    this.options = e, this.fileSize = null, this.nextAge = 0, this.workers = [], this.cache = [], this.currentCacheSize = 0, this.disposed = !1, this.queuedReads = [];
  }
  read(e, t, i, n) {
    y(!this.disposed);
    const a = this.options.prefetchProfile(e, t, this.workers), s = Math.max(a.start, i), o = Math.min(a.end, this.fileSize ?? 1 / 0, n);
    y(s <= e && t <= o);
    let c = null;
    const l = ee(this.cache, e, (b) => b.start), u = l !== -1 ? this.cache[l] : null;
    u && u.start <= e && t <= u.end && (u.age = this.nextAge++, c = {
      bytes: u.bytes,
      view: u.view,
      offset: u.start
    });
    const d = ee(this.cache, s, (b) => b.start), f = c ? null : new Uint8Array(t - e);
    let m = 0, p = s;
    const h = [];
    if (d !== -1) {
      for (let b = d; b < this.cache.length; b++) {
        const k = this.cache[b];
        if (k.start >= o)
          break;
        if (k.end <= s)
          continue;
        const P = Math.max(s, k.start), _ = Math.min(o, k.end);
        if (y(P <= _), p < P && h.push({ start: p, end: P }), p = _, f) {
          const E = Math.max(e, k.start), v = Math.min(t, k.end);
          if (E < v) {
            const A = E - e;
            f.set(k.bytes.subarray(E - k.start, v - k.start), A), A === m && (m = v - e);
          }
        }
        k.age = this.nextAge++;
      }
      p < o && h.push({ start: p, end: o });
    } else
      h.push({ start: s, end: o });
    if (f && m >= f.length && (c = {
      bytes: f,
      view: Y(f),
      offset: e
    }), h.length === 0)
      return y(c), c;
    const { promise: g, resolve: w, reject: S } = ae(), x = [];
    for (const b of h) {
      const k = Math.max(e, b.start), P = Math.min(t, b.end);
      k === b.start && P === b.end ? x.push(b) : k < P && x.push({ start: k, end: P });
    }
    const C = f && {
      start: e,
      bytes: f,
      holes: x,
      resolve: w,
      reject: S
    };
    e: for (const b of h) {
      for (const _ of this.workers)
        if (this.checkHoleAgainstWorker(_, b, C ? [C] : [])) {
          this.checkQueuedReadsAgainstWorker(_);
          continue e;
        }
      const k = b.end < o || this.fileSize !== null, P = this.createWorker(b.start, b.end, k);
      if (P)
        C && (P.pendingSlices = [C]), this.runWorker(P);
      else {
        let _ = ee(this.queuedReads, b.start, (v) => v.hole.start), E = _ !== -1 ? this.queuedReads[_] : null;
        for (E && b.start <= E.hole.end ? (E.hole.end = Math.max(E.hole.end, b.end), E.strictTarget &&= k, C && E.pendingSlices.push(C)) : (_++, E = {
          hole: {
            // Clone the hole because it might be mutated later
            start: b.start,
            end: b.end
          },
          strictTarget: k,
          pendingSlices: C ? [C] : [],
          age: this.nextAge++
        }, this.queuedReads.splice(_, 0, E)); _ + 1 < this.queuedReads.length; ) {
          const v = this.queuedReads[_ + 1];
          if (v.hole.start > E.hole.end)
            break;
          E.hole.end = Math.max(E.hole.end, v.hole.end), E.pendingSlices.push(...v.pendingSlices), E.strictTarget &&= v.strictTarget, E.age = Math.min(E.age, v.age), this.queuedReads.splice(_ + 1, 1);
        }
      }
    }
    return c ? g.catch((b) => {
      if (!this.disposed)
        if (this.options.handleUnhandledError)
          this.options.handleUnhandledError(b);
        else
          throw b;
    }) : (y(f), c = g.then((b) => b && {
      bytes: b,
      view: Y(b),
      offset: e
    })), c;
  }
  checkHoleAgainstWorker(e, t, i) {
    if (Rn(t.start - 131072, t.start, e.currentPos, e.targetPos)) {
      e.targetPos = Math.max(e.targetPos, t.end);
      for (let a = 0; a < i.length; a++) {
        const s = i[a];
        e.pendingSlices.includes(s) || e.pendingSlices.push(s);
      }
      return e.running || this.runWorker(e), !0;
    }
    return !1;
  }
  checkQueuedReadsAgainstWorker(e) {
    let t = !1;
    for (let i = 0; i < this.queuedReads.length; i++) {
      const n = this.queuedReads[i];
      if (this.checkHoleAgainstWorker(e, n.hole, n.pendingSlices))
        this.queuedReads.splice(i, 1), i--, t = !0;
      else if (t)
        break;
    }
  }
  createWorker(e, t, i) {
    if (this.workers.length >= this.options.maxWorkerCount) {
      let a = null, s = null;
      for (let o = 0; o < this.workers.length; o++) {
        const c = this.workers[o];
        !c.running && c.pendingSlices.length === 0 && (!a || c.age < a.age) && (s = o, a = c);
      }
      if (a)
        y(s !== null), y(a.pendingSlices.length === 0), this.workers.splice(s, 1), this.options.onIdleWorkerRemoved?.(a);
      else
        return null;
    }
    const n = {
      startPos: e,
      currentPos: e,
      targetPos: t,
      strictTarget: i,
      running: !1,
      // Due to async shenanigans, it can happen that workers are started after disposal. In this case, instead of
      // simply not creating the worker, we allow it to run but immediately label it as aborted, so it can then
      // shut itself down.
      aborted: this.disposed,
      pendingSlices: [],
      age: this.nextAge++
    };
    return this.workers.push(n), n;
  }
  runWorker(e) {
    y(!e.running), y(e.currentPos < e.targetPos), e.running = !0, e.age = this.nextAge++, this.options.runWorker(e).catch((t) => {
      if (e.running = !1, e.pendingSlices.length > 0)
        e.pendingSlices.forEach((i) => i.reject(t)), e.pendingSlices.length = 0;
      else if (!e.aborted && !this.disposed)
        if (this.options.handleUnhandledError)
          this.options.handleUnhandledError(t);
        else
          throw t;
    }).finally(() => {
      if (!e.running && this.queuedReads.length > 0) {
        let t = 0;
        for (let a = 1; a < this.queuedReads.length; a++)
          this.queuedReads[a].age < this.queuedReads[t].age && (t = a);
        const i = this.queuedReads[t], n = this.createWorker(i.hole.start, i.hole.end, i.strictTarget);
        if (!n)
          return;
        this.queuedReads.splice(t, 1), n.pendingSlices = i.pendingSlices, this.runWorker(n);
      }
    });
  }
  /** Called by a worker when it has read some data. */
  supplyWorkerData(e, t) {
    y(!e.aborted);
    const i = e.currentPos, n = i + t.length;
    this.insertIntoCache({
      start: i,
      end: n,
      bytes: t,
      view: Y(t),
      age: this.nextAge++
    }), e.currentPos += t.length, e.currentPos > e.targetPos && (e.targetPos = e.currentPos, this.checkQueuedReadsAgainstWorker(e));
    for (let a = 0; a < e.pendingSlices.length; a++) {
      const s = e.pendingSlices[a], o = Math.max(i, s.start), c = Math.min(n, s.start + s.bytes.length);
      o < c && s.bytes.set(t.subarray(o - i, c - i), o - s.start);
      for (let l = 0; l < s.holes.length; l++) {
        const u = s.holes[l];
        i <= u.start && n > u.start && (u.start = n), u.end <= u.start && (s.holes.splice(l, 1), l--);
      }
      s.holes.length === 0 && (s.resolve(s.bytes), e.pendingSlices.splice(a, 1), a--);
    }
    for (let a = 0; a < this.workers.length; a++) {
      const s = this.workers[a];
      e === s || s.running || Rn(i, n, s.currentPos, s.targetPos) && (this.workers.splice(a, 1), this.options.onIdleWorkerRemoved?.(s), a--);
    }
  }
  supplyFileSize(e) {
    y(this.fileSize === null), this.fileSize = e;
    for (const t of this.workers) {
      t.targetPos = Math.min(t.targetPos, e), t.strictTarget = !0;
      for (let i = 0; i < t.pendingSlices.length; i++) {
        const n = t.pendingSlices[i];
        for (const a of n.holes)
          if (a.end > e) {
            n.resolve(null), t.pendingSlices.splice(i, 1), i--;
            break;
          }
      }
    }
    for (let t = 0; t < this.queuedReads.length; t++) {
      const i = this.queuedReads[t];
      for (let n = 0; n < i.pendingSlices.length; n++) {
        const a = i.pendingSlices[n];
        a.start + a.bytes.length > e && (a.resolve(null), i.pendingSlices.splice(n, 1), n--);
      }
      i.hole.start >= e ? (this.queuedReads.splice(t, 1), t--) : (i.hole.end = Math.min(i.hole.end, e), i.strictTarget = !0);
    }
  }
  signalWorkerStoppedRunning(e) {
    e.running = !1, e.aborted || (e.pendingSlices.length = 0);
  }
  /** Called when a worker reaches the end of the underlying data and must be cleaned up. */
  onWorkerFinished(e) {
    const t = this.workers.indexOf(e);
    y(t !== -1), e.running = !1, this.workers.splice(t, 1), this.options.onIdleWorkerRemoved?.(e), this.fileSize === null && this.supplyFileSize(e.currentPos);
    for (const i of e.pendingSlices)
      i.start + i.bytes.length > e.currentPos && i.resolve(null);
  }
  insertIntoCache(e) {
    if (this.options.maxCacheSize === 0)
      return;
    let t = ee(this.cache, e.start, (i) => i.start) + 1;
    if (t > 0) {
      const i = this.cache[t - 1];
      if (i.end >= e.end)
        return;
      if (i.end > e.start) {
        const n = new Uint8Array(e.end - i.start);
        n.set(i.bytes, 0), n.set(e.bytes, e.start - i.start), this.currentCacheSize += e.end - i.end, i.bytes = n, i.view = Y(n), i.end = e.end, t--, e = i;
      } else
        this.cache.splice(t, 0, e), this.currentCacheSize += e.bytes.length;
    } else
      this.cache.splice(t, 0, e), this.currentCacheSize += e.bytes.length;
    for (let i = t + 1; i < this.cache.length; i++) {
      const n = this.cache[i];
      if (e.end <= n.start)
        break;
      if (e.end >= n.end) {
        this.cache.splice(i, 1), this.currentCacheSize -= n.bytes.length, i--;
        continue;
      }
      const a = new Uint8Array(n.end - e.start);
      a.set(e.bytes, 0), a.set(n.bytes, n.start - e.start), this.currentCacheSize -= e.end - n.start, e.bytes = a, e.view = Y(a), e.end = n.end, this.cache.splice(i, 1);
      break;
    }
    for (; this.currentCacheSize > this.options.maxCacheSize; ) {
      let i = 0, n = this.cache[0];
      for (let a = 1; a < this.cache.length; a++) {
        const s = this.cache[a];
        s.age < n.age && (i = a, n = s);
      }
      if (this.currentCacheSize - n.bytes.length <= this.options.maxCacheSize)
        break;
      this.cache.splice(i, 1), this.currentCacheSize -= n.bytes.length;
    }
  }
  dispose() {
    for (const e of this.workers) {
      for (const t of e.pendingSlices)
        t.reject(new be());
      e.pendingSlices.length = 0, e.aborted = !0, e.running || this.options.onIdleWorkerRemoved?.(e);
    }
    for (const e of this.queuedReads)
      for (const t of e.pendingSlices)
        t.reject(new be());
    this.workers.length = 0, this.cache.length = 0, this.queuedReads.length = 0, this.disposed = !0;
  }
}
class xu extends bt {
  /** @internal */
  constructor(e, t, i) {
    if (super(), this._ref = null, this._removeReadListener = null, e._disposed)
      throw new Error("Cannot create a slice of a disposed source.");
    this._baseSource = e, this._offset = t, this._length = i ?? null;
  }
  /** @internal */
  _getFileSize() {
    if (this._length !== null)
      return this._length;
    const e = this._baseSource._getFileSize();
    return e == null ? e : Math.max(e - this._offset, 0);
  }
  /** @internal */
  _read(e, t, i, n) {
    if (this._length !== null && t > this._length)
      return null;
    const a = this._baseSource._getFileSize(), s = typeof a == "number" && this._offset + t > a ? null : this._baseSource._read(this._offset + e, this._offset + t, this._offset + i, this._offset + Math.min(n, this._length ?? 1 / 0)), o = (c) => {
      if (!c) {
        if (this._length !== null) {
          const l = this._offset + this._length;
          throw new Error(`Underlying data too short, expected a length of at least ${l} bytes.`);
        }
        return null;
      }
      return c.offset -= this._offset, c;
    };
    return M(s) ? s.then(o) : o(s);
  }
  /** @internal */
  _dispose() {
    this._ref?.free(), this._removeReadListener?.();
  }
  ref() {
    return this._ref || (this._ref = this._baseSource.ref(), this._removeReadListener = this._baseSource.on("read", ({ start: e, end: t }) => {
      const i = Math.max(e - this._offset, 0), n = Math.min(t - this._offset, this._length ?? 1 / 0);
      i < n && this._dispatchRead(i, n);
    })), super.ref();
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
class ei {
  constructor() {
    this._isIsobmff = !1;
  }
}
class Ko extends ei {
  constructor() {
    super(...arguments), this._isIsobmff = !0;
  }
  /** @internal */
  async _findMajorBrand(e) {
    let t = 0;
    for (let i = 0; i < 10; i++) {
      let n = e._reader.requestSlice(t, 8);
      if (M(n) && (n = await n), !n)
        return null;
      let a = F(n), s = 8;
      if (a === 1) {
        let c = e._reader.requestSlice(t + 8, 8);
        if (M(c) && (c = await c), !c)
          return null;
        a = Ae(c), s = 16;
      }
      if (a < s)
        return null;
      const o = Ke(n, 4);
      if (o === "ftyp" || o === "styp") {
        let c = e._reader.requestSlice(t + s, 4);
        return M(c) && (c = await c), c ? { majorBrand: Ke(c, 4) } : null;
      } else {
        if (
          // Seen in HLS for example, or in normal files without an ftyp box
          o === "moof" || o === "sidx" || o === "moov" || o === "mdat"
        )
          return { majorBrand: null };
        if (o === "emsg" || o === "prft" || o === "free" || o === "skip" || o === "wide")
          t += a;
        else
          return null;
      }
    }
    return null;
  }
  /** @internal */
  _createDemuxer(e) {
    return new ds(e);
  }
  get supportsTimestampedMediaData() {
    return !0;
  }
}
class Cu extends Ko {
  /** @internal */
  async _getMatchPosition(e) {
    const t = await this._findMajorBrand(e);
    return t && t.majorBrand !== "qt  " ? 0 : null;
  }
  get name() {
    return "MP4";
  }
  get mimeType() {
    return "video/mp4";
  }
}
class Pu extends Ko {
  /** @internal */
  async _getMatchPosition(e) {
    return (await this._findMajorBrand(e))?.majorBrand === "qt  " ? 0 : null;
  }
  get name() {
    return "QuickTime File Format";
  }
  get mimeType() {
    return "video/quicktime";
  }
}
class Qo extends ei {
  /** @internal */
  async isSupportedEBMLOfDocType(e, t) {
    let i = e._reader.requestSlice(0, dt);
    if (M(i) && (i = await i), !i)
      return !1;
    const n = Ao(i);
    if (n === null || n < 1 || n > 8 || $(i, n) !== T.EBML)
      return !1;
    const s = Ro(i);
    if (typeof s != "number")
      return !1;
    let o = e._reader.requestSlice(i.filePos, s);
    if (M(o) && (o = await o), !o)
      return !1;
    const c = i.filePos;
    for (; o.filePos <= c + s - We; ) {
      const l = nt(o);
      if (!l)
        break;
      const { id: u, size: d } = l, f = o.filePos;
      if (d === void 0 || f + d > c + s || d > 8 && u !== T.DocType)
        return !1;
      switch (u) {
        case T.EBMLReadVersion:
          if ($(o, d) !== 1)
            return !1;
          break;
        case T.DocType:
          if (sr(o, d) !== t)
            return !1;
          break;
        case T.DocTypeReadVersion:
          if ($(o, d) > 4)
            return !1;
          break;
      }
      o.filePos = f + d;
    }
    return !0;
  }
  /** @internal */
  async _getMatchPosition(e) {
    return await this.isSupportedEBMLOfDocType(e, "matroska") ? 0 : null;
  }
  /** @internal */
  _createDemuxer(e) {
    return new $l(e);
  }
  get name() {
    return "Matroska";
  }
  get mimeType() {
    return "video/x-matroska";
  }
  get supportsTimestampedMediaData() {
    return !0;
  }
}
class _u extends Qo {
  /** @internal */
  async _getMatchPosition(e) {
    return await this.isSupportedEBMLOfDocType(e, "webm") ? 0 : null;
  }
  get name() {
    return "WebM";
  }
  get mimeType() {
    return "video/webm";
  }
}
class Eu extends ei {
  /** @internal */
  async _getMatchPosition(e) {
    let t = e._reader.requestSlice(0, 4);
    return M(t) && (t = await t), t && Ke(t, 4) === "OggS" ? 0 : null;
  }
  /** @internal */
  _createDemuxer(e) {
    return new ru(e);
  }
  get name() {
    return "Ogg";
  }
  get mimeType() {
    return "application/ogg";
  }
  get supportsTimestampedMediaData() {
    return !0;
  }
}
class vu extends ei {
  /** @internal */
  async _getMatchPosition(e) {
    let t = e._reader.requestSliceRange(0, Uo, Wo);
    if (M(t) && (t = await t), !t)
      return null;
    const i = Vo(K(t, t.length));
    return i && i.dataStartPos;
  }
  /** @internal */
  _createDemuxer(e) {
    return new ps(e);
  }
  get name() {
    return "MPEG Transport Stream";
  }
  get mimeType() {
    return "video/MP2T";
  }
  get supportsTimestampedMediaData() {
    return !0;
  }
}
const Iu = /* @__PURE__ */ new Cu(), Au = /* @__PURE__ */ new Pu(), Bu = /* @__PURE__ */ new Qo(), Fu = /* @__PURE__ */ new _u(), Ru = /* @__PURE__ */ new Eu(), Mu = /* @__PURE__ */ new vu(), zu = (r, e) => {
  if (!r || typeof r != "object")
    throw new TypeError(`${e}, when provided, must be an object.`);
  if (r.isobmff !== void 0) {
    if (!r.isobmff || typeof r.isobmff != "object")
      throw new TypeError(`${e}.isobmff, when provided, must be an object.`);
    if (r.isobmff.resolveKeyId !== void 0 && typeof r.isobmff.resolveKeyId != "function")
      throw new TypeError(`${e}.isobmff.resolveKeyId, when provided, must be a function.`);
  }
  if (r.hls !== void 0) {
    if (!r.hls || typeof r.hls != "object")
      throw new TypeError(`${e}.hls, when provided, must be an object.`);
    if (r.hls.offsetTimestampsByDateTime !== void 0 && typeof r.hls.offsetTimestampsByDateTime != "boolean")
      throw new TypeError(`${e}.hls.offsetTimestampsByDateTime, when provided, must be a boolean.`);
  }
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
var Du = function(r, e, t) {
  if (e != null) {
    if (typeof e != "object" && typeof e != "function") throw new TypeError("Object expected.");
    var i, n;
    if (t) {
      if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
      i = e[Symbol.asyncDispose];
    }
    if (i === void 0) {
      if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
      i = e[Symbol.dispose], t && (n = i);
    }
    if (typeof i != "function") throw new TypeError("Object not disposable.");
    n && (i = function() {
      try {
        n.call(this);
      } catch (a) {
        return Promise.reject(a);
      }
    }), r.stack.push({ value: e, dispose: i, async: t });
  } else t && r.stack.push({ async: !0 });
  return e;
}, Ou = /* @__PURE__ */ (function(r) {
  return function(e) {
    function t(s) {
      e.error = e.hasError ? new r(s, e.error, "An error was suppressed during disposal.") : s, e.hasError = !0;
    }
    var i, n = 0;
    function a() {
      for (; i = e.stack.pop(); )
        try {
          if (!i.async && n === 1) return n = 0, e.stack.push(i), Promise.resolve().then(a);
          if (i.dispose) {
            var s = i.dispose.call(i.value);
            if (i.async) return n |= 2, Promise.resolve(s).then(a, function(o) {
              return t(o), a();
            });
          } else n |= 1;
        } catch (o) {
          t(o);
        }
      if (n === 1) return e.hasError ? Promise.reject(e.error) : Promise.resolve();
      if (e.hasError) throw e.error;
    }
    return a();
  };
})(typeof SuppressedError == "function" ? SuppressedError : function(r, e, t) {
  var i = new Error(t);
  return i.name = "SuppressedError", i.error = r, i.suppressed = e, i;
});
os();
let ma = -1 / 0, pa = -1 / 0, qr = null;
typeof FinalizationRegistry < "u" && (qr = new FinalizationRegistry((r) => {
  const e = performance.now();
  r.type === "video" ? (e - ma >= 1e3 && (N._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), ma = e), typeof VideoFrame < "u" && r.data instanceof VideoFrame && r.data.close()) : (e - pa >= 1e3 && (N._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), pa = e), typeof AudioData < "u" && r.data instanceof AudioData && r.data.close());
}));
class Dt {
  constructor() {
    this._referenceCount = 0, this._lastAllocationBuffer = null;
  }
}
const qn = [
  // 4:2:0 Y, U, V
  "I420",
  "I420P10",
  "I420P12",
  // 4:2:0 Y, U, V, A
  "I420A",
  "I420AP10",
  "I420AP12",
  // 4:2:2 Y, U, V
  "I422",
  "I422P10",
  "I422P12",
  // 4:2:2 Y, U, V, A
  "I422A",
  "I422AP10",
  "I422AP12",
  // 4:4:4 Y, U, V
  "I444",
  "I444P10",
  "I444P12",
  // 4:4:4 Y, U, V, A
  "I444A",
  "I444AP10",
  "I444AP12",
  // 4:2:0 Y, UV
  "NV12",
  // 4:4:4 RGBA
  "RGBA",
  // 4:4:4 RGBX (opaque)
  "RGBX",
  // 4:4:4 BGRA
  "BGRA",
  // 4:4:4 BGRX (opaque)
  "BGRX"
], Nu = new Set(qn);
class ve {
  /** The width of the frame in pixels. */
  get codedWidth() {
    return this.visibleRect.width;
  }
  /** The height of the frame in pixels. */
  get codedHeight() {
    return this.visibleRect.height;
  }
  /** The display width of the frame in pixels, after aspect ratio adjustment, rotation and flip. */
  get displayWidth() {
    return this.rotation % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight;
  }
  /** The display height of the frame in pixels, after aspect ratio adjustment, rotation and flip. */
  get displayHeight() {
    return this.rotation % 180 === 0 ? this.squarePixelHeight : this.squarePixelWidth;
  }
  /** The presentation timestamp of the frame in microseconds. */
  get microsecondTimestamp() {
    return Math.trunc(Pt * this.timestamp);
  }
  /** The duration of the frame in microseconds. */
  get microsecondDuration() {
    return Math.trunc(Pt * this.duration);
  }
  /**
   * Whether this sample uses a pixel format that can hold transparency data. Note that this doesn't necessarily mean
   * that the sample is transparent.
   */
  get hasAlpha() {
    return this.format && this.format.includes("A");
  }
  constructor(e, t) {
    if (this._closed = !1, e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer || ArrayBuffer.isView(e)) {
      if (!t || typeof t != "object")
        throw new TypeError("init must be an object.");
      if (t.format === void 0 || !Nu.has(t.format))
        throw new TypeError("init.format must be one of: " + qn.join(", "));
      if (!Number.isInteger(t.codedWidth) || t.codedWidth <= 0)
        throw new TypeError("init.codedWidth must be a positive integer.");
      if (!Number.isInteger(t.codedHeight) || t.codedHeight <= 0)
        throw new TypeError("init.codedHeight must be a positive integer.");
      if (t.rotation !== void 0 && ![0, 90, 180, 270].includes(t.rotation))
        throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
      if (t.flip !== void 0 && typeof t.flip != "boolean")
        throw new TypeError("init.flip, when provided, must be a boolean.");
      if (!Number.isFinite(t.timestamp))
        throw new TypeError("init.timestamp must be a number.");
      if (t.duration !== void 0 && (!Number.isFinite(t.duration) || t.duration < 0))
        throw new TypeError("init.duration, when provided, must be a non-negative number.");
      if (t.layout !== void 0) {
        if (!Array.isArray(t.layout))
          throw new TypeError("init.layout, when provided, must be an array.");
        for (const s of t.layout) {
          if (!s || typeof s != "object" || Array.isArray(s))
            throw new TypeError("Each entry in init.layout must be an object.");
          if (!Number.isInteger(s.offset) || s.offset < 0)
            throw new TypeError("plane.offset must be a non-negative integer.");
          if (!Number.isInteger(s.stride) || s.stride < 0)
            throw new TypeError("plane.stride must be a non-negative integer.");
        }
        const a = jr(t.format).length;
        if (t.layout.length !== a)
          throw new TypeError(`init.layout must have ${a} entries for format ${t.format}.`);
      }
      if (t.visibleRect !== void 0 && dn(t.visibleRect), t.displayWidth !== void 0 && (!Number.isInteger(t.displayWidth) || t.displayWidth <= 0))
        throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
      if (t.displayHeight !== void 0 && (!Number.isInteger(t.displayHeight) || t.displayHeight <= 0))
        throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
      if (t.displayWidth !== void 0 != (t.displayHeight !== void 0))
        throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
      this.format = t.format, this.rotation = t.rotation ?? 0, this.flip = t.flip ?? !1, this.timestamp = t.timestamp, this.duration = t.duration ?? 0;
      const i = t.layout ?? Vu(t.format, t.codedWidth, t.codedHeight);
      let n = t.colorSpace ?? null;
      n === null && (this.format === "RGBA" || this.format === "RGBX" || this.format === "BGRA" || this.format === "BGRX" ? n = {
        primaries: "bt709",
        transfer: "iec61966-2-1",
        matrix: "rgb",
        fullRange: !0
      } : n = {
        primaries: "bt709",
        transfer: "bt709",
        matrix: "bt709",
        fullRange: !1
      }), this.visibleRect = {
        left: t.visibleRect?.left ?? 0,
        top: t.visibleRect?.top ?? 0,
        width: t.visibleRect?.width ?? t.codedWidth,
        height: t.visibleRect?.height ?? t.codedHeight
      }, t.displayWidth !== void 0 ? (this.squarePixelWidth = this.rotation % 180 === 0 ? t.displayWidth : t.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? t.displayHeight : t.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = t._doNotCopy ? te(e) : te(e).slice(), this._layout = i, this.colorSpace = new un(n);
    } else if (typeof VideoFrame < "u" && e instanceof VideoFrame) {
      if (e.codedWidth === 0)
        throw new TypeError("data must not be a closed VideoFrame.");
      if (t?.rotation !== void 0 && ![0, 90, 180, 270].includes(t.rotation))
        throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
      if (t?.flip !== void 0 && typeof t.flip != "boolean")
        throw new TypeError("init.flip, when provided, must be a boolean.");
      if (t?.timestamp !== void 0 && !Number.isFinite(t?.timestamp))
        throw new TypeError("init.timestamp, when provided, must be a number.");
      if (t?.duration !== void 0 && (!Number.isFinite(t.duration) || t.duration < 0))
        throw new TypeError("init.duration, when provided, must be a non-negative number.");
      t?.visibleRect !== void 0 && dn(t.visibleRect), this._data = e, this._layout = null, this.format = e.format, this.visibleRect = {
        left: e.visibleRect?.x ?? 0,
        top: e.visibleRect?.y ?? 0,
        width: e.visibleRect?.width ?? e.codedWidth,
        height: e.visibleRect?.height ?? e.codedHeight
      }, this.rotation = t?.rotation ?? 0, this.flip = t?.flip ?? !1, this.squarePixelWidth = e.displayWidth, this.squarePixelHeight = e.displayHeight, this.timestamp = t?.timestamp ?? e.timestamp / 1e6, this.duration = t?.duration ?? (e.duration ?? 0) / 1e6;
      const { primaries: i, transfer: n, matrix: a, fullRange: s } = e.colorSpace;
      this.colorSpace = new un({
        primaries: i !== null && i in Ft ? i : null,
        transfer: n !== null && n in Rt ? n : null,
        matrix: a !== null && a in Mt ? a : null,
        fullRange: s
      });
    } else if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof SVGImageElement < "u" && e instanceof SVGImageElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap || typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof OffscreenCanvas < "u" && e instanceof OffscreenCanvas) {
      if (!t || typeof t != "object")
        throw new TypeError("init must be an object.");
      if (t.rotation !== void 0 && ![0, 90, 180, 270].includes(t.rotation))
        throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
      if (t.flip !== void 0 && typeof t.flip != "boolean")
        throw new TypeError("init.flip, when provided, must be a boolean.");
      if (!Number.isFinite(t.timestamp))
        throw new TypeError("init.timestamp must be a number.");
      if (t.duration !== void 0 && (!Number.isFinite(t.duration) || t.duration < 0))
        throw new TypeError("init.duration, when provided, must be a non-negative number.");
      if (t.visibleRect !== void 0 && dn(t.visibleRect), typeof VideoFrame < "u")
        return new ve(new VideoFrame(e, {
          timestamp: Math.trunc(t.timestamp * Pt),
          // Drag 0 to undefined
          duration: Math.trunc((t.duration ?? 0) * Pt) || void 0,
          // WebCodecs wants DOMRectInit
          visibleRect: t.visibleRect && {
            x: t.visibleRect.left,
            y: t.visibleRect.top,
            width: t.visibleRect.width,
            height: t.visibleRect.height
          }
        }), t);
      let i = 0, n = 0;
      if ("naturalWidth" in e ? (i = e.naturalWidth, n = e.naturalHeight) : "videoWidth" in e ? (i = e.videoWidth, n = e.videoHeight) : "width" in e && (i = Number(e.width), n = Number(e.height)), !i || !n)
        throw new TypeError("Could not determine dimensions.");
      const a = t.visibleRect ?? { left: 0, top: 0, width: i, height: n }, s = new OffscreenCanvas(a.width, a.height), o = s.getContext("2d", {
        alpha: Vr(),
        // Firefox has VideoFrame glitches with opaque canvases
        willReadFrequently: !0
      });
      if (!o)
        throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
      o.drawImage(e, -a.left, -a.top), this._data = s, this._layout = null, this.format = "RGBX", this.visibleRect = { left: 0, top: 0, width: a.width, height: a.height }, this.squarePixelWidth = a.width, this.squarePixelHeight = a.height, this.rotation = t.rotation ?? 0, this.flip = t.flip ?? !1, this.timestamp = t.timestamp, this.duration = t.duration ?? 0, this.colorSpace = new un({
        matrix: "rgb",
        primaries: "bt709",
        transfer: "iec61966-2-1",
        fullRange: !0
      });
    } else if (e instanceof Dt) {
      if (!t || typeof t != "object")
        throw new TypeError("init must be an object.");
      if (t.rotation !== void 0 && ![0, 90, 180, 270].includes(t.rotation))
        throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
      if (t.flip !== void 0 && typeof t.flip != "boolean")
        throw new TypeError("init.flip, when provided, must be a boolean.");
      if (!Number.isFinite(t.timestamp))
        throw new TypeError("init.timestamp must be a number.");
      if (t.duration !== void 0 && (!Number.isFinite(t.duration) || t.duration < 0))
        throw new TypeError("init.duration, when provided, must be a non-negative number.");
      if (this.format = e.getFormat(), this.format !== null && !qn.includes(this.format))
        throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
      if (this.visibleRect = {
        left: 0,
        top: 0,
        width: e.getCodedWidth(),
        height: e.getCodedHeight()
      }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0)
        throw new TypeError("getCodedWidth() must return a positive integer.");
      if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0)
        throw new TypeError("getCodedHeight() must return a positive integer.");
      if (this.squarePixelWidth = e.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0)
        throw new TypeError("getSquarePixelWidth() must return a positive integer.");
      if (this.squarePixelHeight = e.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0)
        throw new TypeError("getSquarePixelHeight() must return a positive integer.");
      this.rotation = t.rotation ?? 0, this.flip = t.flip ?? !1, this.timestamp = t.timestamp, this.duration = t.duration ?? 0, this.colorSpace = e.getColorSpace(), this._data = e, e._referenceCount++;
    } else
      throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
    this.encodeOptions = t?.encodeOptions ?? {}, this.pixelAspectRatio = Yr({
      num: this.squarePixelWidth * this.codedHeight,
      den: this.squarePixelHeight * this.codedWidth
    }), qr?.register(this, { type: "video", data: this._data }, this);
  }
  /** Clones this video sample. */
  clone() {
    if (this._closed)
      throw new Error("VideoSample is closed.");
    return y(this._data !== null), this._data instanceof Dt ? new ve(this._data, {
      timestamp: this.timestamp,
      duration: this.duration,
      rotation: this.rotation,
      flip: this.flip,
      encodeOptions: this.encodeOptions
    }) : br(this._data) ? new ve(this._data.clone(), {
      timestamp: this.timestamp,
      duration: this.duration,
      rotation: this.rotation,
      flip: this.flip,
      encodeOptions: this.encodeOptions
    }) : this._data instanceof Uint8Array ? (y(this._layout), new ve(this._data, {
      format: this.format,
      layout: this._layout,
      codedWidth: this.codedWidth,
      codedHeight: this.codedHeight,
      timestamp: this.timestamp,
      duration: this.duration,
      colorSpace: this.colorSpace,
      rotation: this.rotation,
      flip: this.flip,
      visibleRect: this.visibleRect,
      displayWidth: this.displayWidth,
      displayHeight: this.displayHeight,
      encodeOptions: this.encodeOptions,
      // It's already been copied, if we copy it again we make the clone unnecessarily expensive
      _doNotCopy: !0
    })) : new ve(this._data, {
      format: this.format,
      codedWidth: this.codedWidth,
      codedHeight: this.codedHeight,
      timestamp: this.timestamp,
      duration: this.duration,
      colorSpace: this.colorSpace,
      rotation: this.rotation,
      flip: this.flip,
      visibleRect: this.visibleRect,
      displayWidth: this.displayWidth,
      displayHeight: this.displayHeight,
      encodeOptions: this.encodeOptions
    });
  }
  /**
   * Closes this video sample, releasing held resources. Video samples should be closed as soon as they are not
   * needed anymore.
   */
  close() {
    this._closed || (qr?.unregister(this), this._data instanceof Dt ? (this._data._referenceCount--, this._data._referenceCount === 0 && this._data.close()) : br(this._data) ? this._data.close() : this._data = null, this._closed = !0);
  }
  /**
   * Returns the number of bytes required to hold this video sample's pixel data.
   */
  allocationSize(e = {}) {
    if (wa(e), this._closed)
      throw new Error("VideoSample is closed.");
    if ((e.format ?? this.format) == null)
      throw new Error("Cannot get allocation size when format is null.");
    return br(this._data) ? this._data.allocationSize(e) : ba(this, e).allocationSize;
  }
  /**
   * Copies this video sample's pixel data to an ArrayBuffer or ArrayBufferView.
   * @returns The byte layout of the planes of the copied data.
   */
  async copyTo(e, t = {}) {
    if (!Ai(e))
      throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
    if (wa(t), this._closed)
      throw new Error("VideoSample is closed.");
    if ((t.format ?? this.format) == null)
      throw new Error("Cannot copy video sample data when format is null.");
    if (y(this._data !== null), br(this._data))
      return this._data.copyTo(e, t);
    if (t.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(t.format))
      if (this._data instanceof Dt) {
        const l = { stack: [], error: void 0, hasError: !1 };
        try {
          const u = Du(l, await this._data.toRgbSample({
            timestamp: this.timestamp,
            duration: this.duration,
            rotation: this.rotation,
            flip: this.flip
          }, t.colorSpace ?? "srgb"), !1);
          if (!(u instanceof ve))
            throw new TypeError("toRgbSample() must return a VideoSample.");
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(u.format))
            throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${u.format}' instead.`);
          return await u.copyTo(e, t);
        } catch (u) {
          l.error = u, l.hasError = !0;
        } finally {
          Ou(l);
        }
      } else {
        if (typeof VideoFrame > "u")
          throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
        const l = this.toVideoFrame();
        try {
          return await l.copyTo(e, t);
        } finally {
          l.close();
        }
      }
    const i = ba(this, t);
    y(this.format);
    const n = te(e);
    if (n.byteLength < i.allocationSize)
      throw new TypeError(`Destination buffer too small. Required: ${i.allocationSize}, Available: ${n.byteLength}`);
    const a = jr(this.format);
    let s;
    if (this._data instanceof Dt) {
      let l = this._data.getDataPlanes();
      if (M(l) && (l = await l), !Array.isArray(l) || l.some((u) => !(u.data instanceof Uint8Array) || !Number.isInteger(u.stride) || u.stride < 0))
        throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
      s = l;
    } else if (this._data instanceof Uint8Array)
      y(this._layout), y(this._layout.length === a.length), s = this._layout.map((l, u) => {
        const d = Math.ceil((this.visibleRect.top + this.visibleRect.height) / a[u].heightDivisor);
        return {
          data: this._data.subarray(l.offset, l.offset + l.stride * d),
          stride: l.stride
        };
      });
    else {
      const u = this._data.getContext("2d");
      y(u);
      const d = u.getImageData(0, 0, this.codedWidth, this.codedHeight);
      s = [{
        data: te(d.data),
        stride: 4 * this.codedWidth
      }];
    }
    const o = [], c = a.length;
    for (let l = 0; l < c; l++) {
      const u = i.computedLayouts[l], d = s[l].stride, f = s[l].data;
      let m = u.sourceTop * d;
      m += u.sourceLeftBytes;
      let p = u.destinationOffset;
      const h = u.sourceWidthBytes, g = {
        offset: p,
        stride: u.destinationStride
      };
      for (let w = 0; w < u.sourceHeight; w++) {
        if (m + h > f.byteLength)
          throw new Error("Source buffer OOB read.");
        if (p + h > n.byteLength)
          throw new Error("Destination buffer OOB write.");
        const S = f.subarray(m, m + h);
        n.set(S, p), m += d, p += u.destinationStride;
      }
      o.push(g);
    }
    if (t.format !== void 0) {
      const l = this.format.startsWith("RGB") !== t.format.startsWith("RGB"), u = this.format.includes("X") && t.format.includes("A");
      if (l || u) {
        const d = i.computedLayouts[0];
        for (let f = 0; f < d.sourceHeight; f++) {
          const m = d.destinationOffset + f * d.destinationStride, p = m + d.sourceWidthBytes;
          for (let h = m; h < p; h += 4) {
            if (l) {
              const g = n[h], w = n[h + 2];
              n[h] = w, n[h + 2] = g;
            }
            u && (n[h + 3] = 255);
          }
        }
      }
    }
    return o;
  }
  /**
   * Converts this video sample to a VideoFrame for use with the WebCodecs API. The VideoFrame returned by this
   * method *must* be closed separately from this video sample.
   */
  toVideoFrame() {
    if (this._closed)
      throw new Error("VideoSample is closed.");
    y(this._data !== null);
    const e = this.colorSpace.primaries !== null || this.colorSpace.transfer !== null || this.colorSpace.matrix !== null || this.colorSpace.fullRange !== null;
    if (this._data instanceof Dt) {
      if (this.format === null)
        throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
      const t = this._data.getDataPlanes();
      if (M(t))
        throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
      const i = t.reduce((o, c) => o + c.data.byteLength, 0), n = new Uint8Array(i);
      let a = 0;
      const s = [];
      for (const o of t)
        n.set(o.data, a), s.push(a), a += o.data.byteLength;
      return new VideoFrame(n, {
        format: this.format,
        layout: t.map((o, c) => ({
          offset: s[c],
          stride: o.stride
        })),
        codedWidth: this.codedWidth,
        codedHeight: this.codedHeight,
        timestamp: this.microsecondTimestamp,
        duration: this.microsecondDuration || void 0,
        // Drag 0 duration to undefined, glitches some codecs
        colorSpace: e ? this.colorSpace : void 0,
        visibleRect: this.visibleRect,
        displayWidth: this.squarePixelWidth,
        // Not display* since we're not passing rotation
        displayHeight: this.squarePixelHeight
      });
    } else return br(this._data) ? new VideoFrame(this._data, {
      timestamp: this.microsecondTimestamp,
      duration: this.microsecondDuration || void 0
      // Drag 0 duration to undefined, glitches some codecs
    }) : this._data instanceof Uint8Array ? (y(this._layout), new VideoFrame(this._data, {
      format: this.format,
      // The true coded size isn't known, but since we pass the layout (which contains the true strides), the
      // smallest size containing the visible rect is good enough
      codedWidth: this.visibleRect.left + this.visibleRect.width,
      codedHeight: this.visibleRect.top + this.visibleRect.height,
      layout: this._layout,
      timestamp: this.microsecondTimestamp,
      duration: this.microsecondDuration || void 0,
      colorSpace: e ? this.colorSpace : void 0,
      visibleRect: {
        x: this.visibleRect.left,
        y: this.visibleRect.top,
        width: this.visibleRect.width,
        height: this.visibleRect.height
      },
      displayWidth: this.squarePixelWidth,
      // Not display* since we're not passing rotation
      displayHeight: this.squarePixelHeight
    })) : new VideoFrame(this._data, {
      timestamp: this.microsecondTimestamp,
      duration: this.microsecondDuration || void 0
    });
  }
  draw(e, t, i, n, a, s, o, c, l) {
    let u = 0, d = 0, f = this.displayWidth, m = this.displayHeight, p = 0, h = 0, g = this.displayWidth, w = this.displayHeight;
    if (s !== void 0 ? (u = t, d = i, f = n, m = a, p = s, h = o, c !== void 0 ? (g = c, w = l) : (g = f, w = m)) : (p = t, h = i, n !== void 0 && (g = n, w = a)), !(typeof CanvasRenderingContext2D < "u" && e instanceof CanvasRenderingContext2D || typeof OffscreenCanvasRenderingContext2D < "u" && e instanceof OffscreenCanvasRenderingContext2D))
      throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
    if (!Number.isFinite(u))
      throw new TypeError("sx must be a number.");
    if (!Number.isFinite(d))
      throw new TypeError("sy must be a number.");
    if (!Number.isFinite(f) || f < 0)
      throw new TypeError("sWidth must be a non-negative number.");
    if (!Number.isFinite(m) || m < 0)
      throw new TypeError("sHeight must be a non-negative number.");
    if (!Number.isFinite(p))
      throw new TypeError("dx must be a number.");
    if (!Number.isFinite(h))
      throw new TypeError("dy must be a number.");
    if (!Number.isFinite(g) || g < 0)
      throw new TypeError("dWidth must be a non-negative number.");
    if (!Number.isFinite(w) || w < 0)
      throw new TypeError("dHeight must be a non-negative number.");
    if (this._closed)
      throw new Error("VideoSample is closed.");
    ({ sx: u, sy: d, sWidth: f, sHeight: m } = this._unmapSourceRegion(u, d, f, m, this.rotation, this.flip));
    const S = this.toCanvasImageSource();
    e.save();
    const x = p + g / 2, C = h + w / 2;
    e.translate(x, C), this.flip && e.scale(-1, 1), e.rotate(this.rotation * Math.PI / 180);
    const b = this.rotation % 180 === 0 ? 1 : g / w;
    e.scale(1 / b, b), e.drawImage(S, u, d, f, m, -g / 2, -w / 2, g, w), e.restore();
  }
  /**
   * Draws the sample in the middle of the canvas corresponding to the context with the specified fit behavior.
   */
  drawWithFit(e, t) {
    if (!(typeof CanvasRenderingContext2D < "u" && e instanceof CanvasRenderingContext2D || typeof OffscreenCanvasRenderingContext2D < "u" && e instanceof OffscreenCanvasRenderingContext2D))
      throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
    if (!t || typeof t != "object")
      throw new TypeError("options must be an object.");
    if (!["fill", "contain", "cover"].includes(t.fit))
      throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
    if (t.rotation !== void 0 && ![0, 90, 180, 270].includes(t.rotation))
      throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
    if (t.flip !== void 0 && typeof t.flip != "boolean")
      throw new TypeError("options.flip, when provided, must be a boolean.");
    t.crop !== void 0 && xi(t.crop, "options.");
    const i = e.canvas.width, n = e.canvas.height, a = t.rotation ?? this.rotation, s = t.flip ?? this.flip, [o, c] = a % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
    let l = t.crop;
    l && (l = jn(l, o, c));
    let u, d, f, m;
    const { sx: p, sy: h, sWidth: g, sHeight: w } = this._unmapSourceRegion(l?.left ?? 0, l?.top ?? 0, l?.width ?? o, l?.height ?? c, a, s);
    if (t.fit === "fill")
      u = 0, d = 0, f = i, m = n;
    else {
      const [C, b] = l ? [l.width, l.height] : [o, c], k = t.fit === "contain" ? Math.min(i / C, n / b) : Math.max(i / C, n / b);
      f = C * k, m = b * k, u = (i - f) / 2, d = (n - m) / 2;
    }
    const S = this.toCanvasImageSource();
    e.save();
    const x = a % 180 === 0 ? 1 : f / m;
    e.translate(i / 2, n / 2), s && e.scale(-1, 1), e.rotate(a * Math.PI / 180), e.scale(1 / x, x), e.translate(-i / 2, -n / 2), e.drawImage(S, p, h, g, w, u, d, f, m), e.restore();
  }
  /** @internal */
  _unmapSourceRegion(e, t, i, n, a, s) {
    return s && (e = (a % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - e - i), a === 90 ? [e, t, i, n] = [
      t,
      this.squarePixelHeight - e - i,
      n,
      i
    ] : a === 180 ? [e, t] = [
      this.squarePixelWidth - e - i,
      this.squarePixelHeight - t - n
    ] : a === 270 && ([e, t, i, n] = [
      this.squarePixelWidth - t - n,
      e,
      n,
      i
    ]), { sx: e, sy: t, sWidth: i, sHeight: n };
  }
  /**
   * Draws the sample onto the target canvas with fit behavior, manually mipmapping on strong downscales for quality.
   * @internal
   */
  _drawWithFitAndMipmapping(e, t, i) {
    const n = e.width, a = e.height, [s, o] = i.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth], c = i.crop ? i.crop.width : s, l = i.crop ? i.crop.height : o;
    let u = 0;
    2 * n < c && 2 * a < l && (u = Math.floor(Math.log2(Math.min(c / n, l / a))));
    const d = n * 2 ** u, f = a * 2 ** u, { canvas: m, context: p, isNew: h } = u > 0 ? ya(d, f) : { canvas: e, context: t, isNew: i.targetIsFresh };
    p.imageSmoothingQuality = "high", i.fillBlack ? (p.fillStyle = "black", p.fillRect(0, 0, d, f)) : h || p.clearRect(0, 0, d, f), this.drawWithFit(p, {
      fit: i.fit,
      rotation: i.rotation,
      flip: i.flip,
      crop: i.crop
    }), p.globalCompositeOperation = "copy";
    for (let g = u; g > 1; g--) {
      const w = n * 2 ** g, S = a * 2 ** g;
      p.drawImage(m, 0, 0, w, S, 0, 0, w / 2, S / 2);
    }
    p.globalCompositeOperation = "source-over", u > 0 && (t.imageSmoothingQuality = "high", t.globalCompositeOperation = "copy", t.drawImage(m, 0, 0, 2 * n, 2 * a, 0, 0, n, a), t.globalCompositeOperation = "source-over");
  }
  /**
   * Converts this video sample to a
   * [`CanvasImageSource`](https://udn.realityripple.com/docs/Web/API/CanvasImageSource) for drawing to a canvas.
   *
   * You must use the value returned by this method immediately, as any VideoFrame created internally may
   * automatically be closed in the next microtask.
   */
  toCanvasImageSource() {
    if (this._closed)
      throw new Error("VideoSample is closed.");
    if (y(this._data !== null), this._data instanceof Dt || this._data instanceof Uint8Array) {
      const e = this.toVideoFrame();
      return queueMicrotask(() => e.close()), e;
    } else
      return this._data;
  }
  /**
   * Transform this video sample to a new video sample given the options. Can be used to resize, rotate, flip, and
   * crop the sample.
   *
   * In non-browser environments, this method will not work by default. To make it work, register a custom
   * transformer function via {@link registerVideoSampleTransformer}.
   */
  async transform(e) {
    if (!e || typeof e != "object")
      throw new TypeError("options must be an object.");
    if (e.width !== void 0 && (!Number.isInteger(e.width) || e.width <= 0))
      throw new TypeError("options.width, when provided, must be a positive integer.");
    if (e.height !== void 0 && (!Number.isInteger(e.height) || e.height <= 0))
      throw new TypeError("options.height, when provided, must be a positive integer.");
    if (e.roundDimensionsTo !== void 0 && (!Number.isInteger(e.roundDimensionsTo) || e.roundDimensionsTo <= 0))
      throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
    if (e.fit !== void 0 && !["fill", "contain", "cover"].includes(e.fit))
      throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
    if (e.width !== void 0 && e.height !== void 0 && e.fit === void 0)
      throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
    if (e.rotate !== void 0 && ![0, 90, 180, 270].includes(e.rotate))
      throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
    if (e.flip !== void 0 && typeof e.flip != "boolean")
      throw new TypeError("options.flip, when provided, must be a boolean.");
    if (e.crop !== void 0 && xi(e.crop, "options."), e.alpha !== void 0 && !["keep", "discard"].includes(e.alpha))
      throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
    const { rotation: t, flip: i } = io(this.rotation, this.flip, e.rotate ?? 0, e.flip ?? !1), [n, a] = t % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
    let s = e.crop;
    s && (s = jn(s, n, a));
    const o = s ? s.width : n, c = s ? s.height : a, l = o / c;
    let u, d;
    e.width !== void 0 && e.height === void 0 ? (u = e.width, d = u / l) : e.width === void 0 && e.height !== void 0 ? (d = e.height, u = d * l) : e.width !== void 0 && e.height !== void 0 ? (u = e.width, d = e.height) : (u = o, d = c), u = Bn(u, e.roundDimensionsTo ?? 1), d = Bn(d, e.roundDimensionsTo ?? 1);
    const f = {
      width: u,
      height: d,
      fit: e.fit ?? "fill",
      rotation: t,
      flip: i,
      crop: s ?? {
        left: 0,
        top: 0,
        width: n,
        height: a
      },
      alpha: e.alpha ?? "keep"
    };
    for (const g of Uu) {
      let w = g(this, f);
      if (M(w) && (w = await w), w !== null)
        return w;
    }
    const { canvas: m, context: p, isNew: h } = ya(f.width, f.height);
    return this._drawWithFitAndMipmapping(m, p, {
      fit: f.fit,
      rotation: f.rotation,
      flip: f.flip,
      crop: f.crop,
      targetIsFresh: h,
      fillBlack: f.alpha === "discard"
    }), new ve(m, {
      timestamp: this.timestamp,
      duration: this.duration,
      // Any previous rotation and flip are now baked in
      rotation: 0,
      flip: !1,
      encodeOptions: this.encodeOptions
    });
  }
  /** Sets the rotation metadata of this video sample. */
  setRotation(e) {
    if (![0, 90, 180, 270].includes(e))
      throw new TypeError("newRotation must be 0, 90, 180, or 270.");
    this.rotation = e;
  }
  /** Sets the flip metadata of this video sample. */
  setFlip(e) {
    if (typeof e != "boolean")
      throw new TypeError("newFlip must be a boolean.");
    this.flip = e;
  }
  /** Sets the presentation timestamp of this video sample, in seconds. */
  setTimestamp(e) {
    if (!Number.isFinite(e))
      throw new TypeError("newTimestamp must be a number.");
    this.timestamp = e;
  }
  /** Sets the duration of this video sample, in seconds. */
  setDuration(e) {
    if (!Number.isFinite(e) || e < 0)
      throw new TypeError("newDuration must be a non-negative number.");
    this.duration = e;
  }
  /** Sets the encode options used when this sample is passed to an encoder. */
  setEncodeOptions(e) {
    if (!e || typeof e != "object")
      throw new TypeError("newEncodeOptions must be an object.");
    this.encodeOptions = e;
  }
  /** Calls `.close()`. */
  [Symbol.dispose]() {
    this.close();
  }
}
const Uu = [], Wu = 3, wr = [];
let ga = 0;
const ya = (r, e) => {
  for (const n of wr)
    if (n.canvas.width === r && n.canvas.height === e)
      return n.age = ga++, { canvas: n.canvas, context: n.context, isNew: !1 };
  let t;
  if (typeof OffscreenCanvas < "u")
    t = new OffscreenCanvas(r, e);
  else {
    if (typeof window > "u" || typeof document > "u")
      throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
    t = document.createElement("canvas"), t.width = r, t.height = e;
  }
  const i = t.getContext("2d", {
    alpha: !0,
    willReadFrequently: !1
  });
  if (!i)
    throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
  return wr.length >= Wu && wr.splice(uo(wr, (n) => n.age), 1), wr.push({
    canvas: t,
    context: i,
    age: ga++
  }), { canvas: t, context: i, isNew: !0 };
};
class un {
  /** Creates a new VideoSampleColorSpace. */
  constructor(e) {
    if (e !== void 0) {
      if (!e || typeof e != "object")
        throw new TypeError("init.colorSpace, when provided, must be an object.");
      const t = Object.keys(Ft);
      if (e.primaries != null && !t.includes(e.primaries))
        throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${t.join(", ")}.`);
      const i = Object.keys(Rt);
      if (e.transfer != null && !i.includes(e.transfer))
        throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${i.join(", ")}.`);
      const n = Object.keys(Mt);
      if (e.matrix != null && !n.includes(e.matrix))
        throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${n.join(", ")}.`);
      if (e.fullRange != null && typeof e.fullRange != "boolean")
        throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.");
    }
    this.primaries = e?.primaries ?? null, this.transfer = e?.transfer ?? null, this.matrix = e?.matrix ?? null, this.fullRange = e?.fullRange ?? null;
  }
  /** Serializes the color space to a JSON object. */
  toJSON() {
    return {
      primaries: this.primaries,
      transfer: this.transfer,
      matrix: this.matrix,
      fullRange: this.fullRange
    };
  }
}
const br = (r) => typeof VideoFrame < "u" && r instanceof VideoFrame, jn = (r, e, t) => {
  const i = Math.min(r.left, e), n = Math.min(r.top, t), a = Math.min(r.width, e - i), s = Math.min(r.height, t - n);
  return y(a >= 0), y(s >= 0), { left: i, top: n, width: a, height: s };
}, xi = (r, e) => {
  if (!r || typeof r != "object")
    throw new TypeError(e + "crop, when provided, must be an object.");
  if (!Number.isInteger(r.left) || r.left < 0)
    throw new TypeError(e + "crop.left must be a non-negative integer.");
  if (!Number.isInteger(r.top) || r.top < 0)
    throw new TypeError(e + "crop.top must be a non-negative integer.");
  if (!Number.isInteger(r.width) || r.width < 0)
    throw new TypeError(e + "crop.width must be a non-negative integer.");
  if (!Number.isInteger(r.height) || r.height < 0)
    throw new TypeError(e + "crop.height must be a non-negative integer.");
}, dn = (r) => {
  if (wl(r, "init.visibleRect"), r.width === 0 || r.height === 0)
    throw new TypeError("init.visibleRect must not be empty.");
}, wa = (r) => {
  if (!r || typeof r != "object")
    throw new TypeError("options must be an object.");
  if (r.colorSpace !== void 0 && !["display-p3", "srgb"].includes(r.colorSpace))
    throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
  if (r.format !== void 0 && typeof r.format != "string")
    throw new TypeError("options.format, when provided, must be a string.");
  if (r.layout !== void 0) {
    if (!Array.isArray(r.layout))
      throw new TypeError("options.layout, when provided, must be an array.");
    for (const e of r.layout) {
      if (!e || typeof e != "object")
        throw new TypeError("Each entry in options.layout must be an object.");
      if (!Number.isInteger(e.offset) || e.offset < 0)
        throw new TypeError("plane.offset must be a non-negative integer.");
      if (!Number.isInteger(e.stride) || e.stride < 0)
        throw new TypeError("plane.stride must be a non-negative integer.");
    }
  }
  if (r.rect !== void 0) {
    if (!r.rect || typeof r.rect != "object")
      throw new TypeError("options.rect, when provided, must be an object.");
    if (r.rect.x !== void 0 && (!Number.isInteger(r.rect.x) || r.rect.x < 0))
      throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
    if (r.rect.y !== void 0 && (!Number.isInteger(r.rect.y) || r.rect.y < 0))
      throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
    if (r.rect.width !== void 0 && (!Number.isInteger(r.rect.width) || r.rect.width < 0))
      throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
    if (r.rect.height !== void 0 && (!Number.isInteger(r.rect.height) || r.rect.height < 0))
      throw new TypeError("options.rect.height, when provided, must be a non-negative integer.");
  }
}, Vu = (r, e, t) => {
  const i = jr(r), n = [];
  let a = 0;
  for (const s of i) {
    const o = Math.ceil(e / s.widthDivisor), c = Math.ceil(t / s.heightDivisor), l = o * s.sampleBytes, u = l * c;
    n.push({
      offset: a,
      stride: l
    }), a += u;
  }
  return n;
}, jr = (r) => {
  const e = (t, i, n, a, s) => {
    const o = [
      { sampleBytes: t, widthDivisor: 1, heightDivisor: 1 },
      { sampleBytes: i, widthDivisor: n, heightDivisor: a },
      { sampleBytes: i, widthDivisor: n, heightDivisor: a }
    ];
    return s && o.push({ sampleBytes: t, widthDivisor: 1, heightDivisor: 1 }), o;
  };
  switch (r) {
    case "I420":
      return e(1, 1, 2, 2, !1);
    case "I420P10":
    case "I420P12":
      return e(2, 2, 2, 2, !1);
    case "I420A":
      return e(1, 1, 2, 2, !0);
    case "I420AP10":
    case "I420AP12":
      return e(2, 2, 2, 2, !0);
    case "I422":
      return e(1, 1, 2, 1, !1);
    case "I422P10":
    case "I422P12":
      return e(2, 2, 2, 1, !1);
    case "I422A":
      return e(1, 1, 2, 1, !0);
    case "I422AP10":
    case "I422AP12":
      return e(2, 2, 2, 1, !0);
    case "I444":
      return e(1, 1, 1, 1, !1);
    case "I444P10":
    case "I444P12":
      return e(2, 2, 1, 1, !1);
    case "I444A":
      return e(1, 1, 1, 1, !0);
    case "I444AP10":
    case "I444AP12":
      return e(2, 2, 1, 1, !0);
    case "NV12":
      return [
        { sampleBytes: 1, widthDivisor: 1, heightDivisor: 1 },
        { sampleBytes: 2, widthDivisor: 2, heightDivisor: 2 }
        // Interleaved U and V
      ];
    case "RGBA":
    case "RGBX":
    case "BGRA":
    case "BGRX":
      return [
        { sampleBytes: 4, widthDivisor: 1, heightDivisor: 1 }
      ];
    default:
      ye(r), y(!1);
  }
}, ba = (r, e) => {
  const t = {
    x: r.visibleRect.left,
    y: r.visibleRect.top,
    width: r.visibleRect.width,
    height: r.visibleRect.height
  }, i = e.rect, n = Hu(
    t,
    i,
    // The true coded size isn't known, but it's at least large enough to contain the visible rect
    r.visibleRect.left + r.visibleRect.width,
    r.visibleRect.top + r.visibleRect.height,
    r.format
  ), a = e.layout;
  let s;
  if (!e.format || e.format === r.format)
    s = r.format;
  else if (["RGBA", "RGBX", "BGRA", "BGRX"].includes(e.format))
    s = e.format;
  else
    throw new Error("NotSupportedError: Invalid destination format.");
  return qu(n, s, a);
}, Hu = (r, e, t, i, n) => {
  const a = { ...r };
  if (e !== void 0) {
    if (!e.width || !e.height)
      throw new TypeError("visibleRect dimensions cannot be zero.");
    if ((e.x || 0) + (e.width || 0) > t)
      throw new TypeError("visibleRect exceeds codedWidth.");
    if ((e.y || 0) + (e.height || 0) > i)
      throw new TypeError("visibleRect exceeds codedHeight.");
    a.x = e.x || 0, a.y = e.y || 0, a.width = e.width || 0, a.height = e.height || 0;
  }
  if (!Lu(n, a))
    throw new TypeError("visibleRect alignment is invalid for the format.");
  return a;
}, Lu = (r, e) => {
  if (r === null)
    return !0;
  const t = jr(r);
  for (let i = 0; i < t.length; i++) {
    const n = t[i], a = n.widthDivisor, s = n.heightDivisor;
    if ((e.x || 0) % a !== 0 || (e.y || 0) % s !== 0)
      return !1;
  }
  return !0;
}, qu = (r, e, t) => {
  const i = jr(e), n = i.length;
  if (t !== void 0 && t.length !== n)
    throw new TypeError(`Layout must have ${n} planes.`);
  let a = 0;
  const s = [], o = [];
  for (let c = 0; c < n; c++) {
    const l = i[c], u = l.sampleBytes, d = l.widthDivisor, f = l.heightDivisor, m = {
      destinationOffset: 0,
      destinationStride: 0,
      sourceTop: 0,
      sourceHeight: 0,
      sourceLeftBytes: 0,
      sourceWidthBytes: 0
    };
    if (m.sourceTop = Math.ceil(Math.trunc(r.y || 0) / f), m.sourceHeight = Math.ceil(Math.trunc(r.height || 0) / f), m.sourceLeftBytes = Math.floor(Math.trunc(r.x || 0) / d) * u, m.sourceWidthBytes = Math.ceil(Math.trunc(r.width || 0) / d) * u, t !== void 0) {
      const g = t[c];
      if (g.stride < m.sourceWidthBytes)
        throw new TypeError(`Stride for plane ${c} is too small.`);
      m.destinationOffset = g.offset, m.destinationStride = g.stride;
    } else
      m.destinationOffset = a, m.destinationStride = m.sourceWidthBytes;
    const h = m.destinationStride * m.sourceHeight + m.destinationOffset;
    if (h > 4294967295)
      throw new TypeError("Allocation size exceeds limit.");
    o.push(h), a = Math.max(a, h);
    for (let g = 0; g < c; g++) {
      const w = s[g];
      if (!(o[c] <= w.destinationOffset || o[g] <= m.destinationOffset))
        throw new TypeError("Planes overlap.");
    }
    s.push(m);
  }
  return {
    allocationSize: a,
    computedLayouts: s
  };
}, li = /* @__PURE__ */ new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
class kr {
  constructor() {
    this._referenceCount = 0;
  }
}
class Ce {
  /** The presentation timestamp of the sample in microseconds. */
  get microsecondTimestamp() {
    return Math.trunc(Pt * this.timestamp);
  }
  /** The duration of the sample in microseconds. */
  get microsecondDuration() {
    return Math.trunc(Pt * this.duration);
  }
  constructor(e) {
    if (this._closed = !1, Tr(e)) {
      if (e.format === null)
        throw new TypeError("AudioData with null format is not supported.");
      this._data = e, this.format = e.format, this.sampleRate = e.sampleRate, this.numberOfFrames = e.numberOfFrames, this.numberOfChannels = e.numberOfChannels, this.timestamp = e.timestamp / 1e6, this.duration = e.numberOfFrames / e.sampleRate;
    } else if (e instanceof kr) {
      if (this.format = e.getFormat(), !li.has(this.format))
        throw new TypeError("getFormat() must return an AudioSampleFormat.");
      if (this.sampleRate = e.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0)
        throw new TypeError("getSampleRate() must return a positive integer.");
      if (this.numberOfFrames = e.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0)
        throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
      if (this.numberOfChannels = e.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0)
        throw new TypeError("getNumberOfChannels() must return a positive integer.");
      if (this.timestamp = e.getTimestamp(), !Number.isFinite(this.timestamp))
        throw new TypeError("getTimestamp() must return a finite number.");
      this.duration = this.numberOfFrames / this.sampleRate, this._data = e, e._referenceCount++;
    } else {
      if (!e || typeof e != "object")
        throw new TypeError("Invalid AudioDataInit: must be an object.");
      if (!li.has(e.format))
        throw new TypeError("Invalid AudioDataInit: invalid format.");
      if (!Number.isFinite(e.sampleRate) || e.sampleRate <= 0)
        throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
      if (!Number.isInteger(e.numberOfChannels) || e.numberOfChannels <= 0)
        throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
      if (!Number.isFinite(e?.timestamp))
        throw new TypeError("init.timestamp must be a number.");
      const t = e.data.byteLength / (Qe(e.format) * e.numberOfChannels);
      if (!Number.isInteger(t))
        throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
      this.format = e.format, this.sampleRate = e.sampleRate, this.numberOfFrames = t, this.numberOfChannels = e.numberOfChannels, this.timestamp = e.timestamp, this.duration = t / e.sampleRate;
      let i;
      if (e.data instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e.data instanceof SharedArrayBuffer)
        i = new Uint8Array(e.data);
      else if (ArrayBuffer.isView(e.data))
        i = new Uint8Array(e.data.buffer, e.data.byteOffset, e.data.byteLength);
      else
        throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
      const n = this.numberOfFrames * this.numberOfChannels * Qe(this.format);
      if (i.byteLength < n)
        throw new TypeError("Invalid AudioDataInit: insufficient data size.");
      this._data = e._doNotCopy ? i : i.slice();
    }
    qr?.register(this, { type: "audio", data: this._data }, this);
  }
  /** Returns the number of bytes required to hold the audio sample's data as specified by the given options. */
  allocationSize(e) {
    if (!e || typeof e != "object")
      throw new TypeError("options must be an object.");
    if (!Number.isInteger(e.planeIndex) || e.planeIndex < 0)
      throw new TypeError("planeIndex must be a non-negative integer.");
    if (e.format !== void 0 && !li.has(e.format))
      throw new TypeError("Invalid format.");
    if (e.frameOffset !== void 0 && (!Number.isInteger(e.frameOffset) || e.frameOffset < 0))
      throw new TypeError("frameOffset must be a non-negative integer.");
    if (e.frameCount !== void 0 && (!Number.isInteger(e.frameCount) || e.frameCount < 0))
      throw new TypeError("frameCount must be a non-negative integer.");
    if (this._closed)
      throw new Error("AudioSample is closed.");
    const t = e.format ?? this.format, i = e.frameOffset ?? 0;
    if (i > 0 && i >= this.numberOfFrames)
      throw new RangeError("frameOffset out of range");
    const n = e.frameCount !== void 0 ? e.frameCount : this.numberOfFrames - i;
    if (n > this.numberOfFrames - i)
      throw new RangeError("frameCount out of range");
    const a = Qe(t), s = Vt(t);
    if (s && e.planeIndex >= this.numberOfChannels)
      throw new RangeError("planeIndex out of range");
    if (!s && e.planeIndex !== 0)
      throw new RangeError("planeIndex out of range");
    return (s ? n : n * this.numberOfChannels) * a;
  }
  /** Copies the audio sample's data to an ArrayBuffer or ArrayBufferView as specified by the given options. */
  copyTo(e, t) {
    if (!Ai(e))
      throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
    if (!t || typeof t != "object")
      throw new TypeError("options must be an object.");
    if (!Number.isInteger(t.planeIndex) || t.planeIndex < 0)
      throw new TypeError("planeIndex must be a non-negative integer.");
    if (t.format !== void 0 && !li.has(t.format))
      throw new TypeError("Invalid format.");
    if (t.frameOffset !== void 0 && (!Number.isInteger(t.frameOffset) || t.frameOffset < 0))
      throw new TypeError("frameOffset must be a non-negative integer.");
    if (t.frameCount !== void 0 && (!Number.isInteger(t.frameCount) || t.frameCount < 0))
      throw new TypeError("frameCount must be a non-negative integer.");
    if (this._closed)
      throw new Error("AudioSample is closed.");
    const { format: i, frameCount: n, frameOffset: a } = t;
    let { planeIndex: s } = t, o = this.format;
    const c = i ?? this.format;
    if (!c)
      throw new Error("Destination format not determined");
    const l = this.numberOfFrames, u = this.numberOfChannels, d = a ?? 0;
    if (d > 0 && d >= l)
      throw new RangeError("frameOffset out of range");
    const f = n !== void 0 ? n : l - d;
    if (f > l - d)
      throw new RangeError("frameCount out of range");
    const m = Qe(c), p = Vt(c);
    if (p && s >= u)
      throw new RangeError("planeIndex out of range");
    if (!p && s !== 0)
      throw new RangeError("planeIndex out of range");
    const g = (p ? f : f * u) * m;
    if (e.byteLength < g)
      throw new RangeError("Destination buffer is too small");
    const w = Y(e), S = Xo(c);
    if (Tr(this._data))
      if (yt() && u > 2 && c !== o) {
        $u(this._data, w, o, c, u, s, d, f);
        return;
      } else
        try {
          this._data.copyTo(e, {
            planeIndex: s,
            frameOffset: d,
            frameCount: f,
            format: c
          });
          return;
        } catch (_) {
          if (c === "f32-planar")
            throw _;
          o = "f32-planar";
        }
    const x = Go(o), C = Qe(o), b = Vt(o);
    let k;
    if (this._data instanceof kr) {
      const _ = (E) => {
        const v = this._data.getDataPlane(E);
        if (!(v instanceof Uint8Array))
          throw new TypeError("getDataPlane() must return a Uint8Array.");
        const A = l * C * (b ? 1 : u);
        if (v.byteLength !== A)
          throw new TypeError(`Data plane ${E} has invalid size. Expected exactly ${A} bytes, got ${v.byteLength} bytes.`);
        return v;
      };
      if (b)
        if (p)
          k = _(s), s = 0;
        else {
          k = new Uint8Array(l * C * u);
          for (let E = 0; E < u; E++) {
            const v = _(E);
            k.set(v, E * l * C);
          }
        }
      else
        k = _(0);
    } else if (this._data instanceof Uint8Array)
      k = this._data;
    else if (y(o === "f32-planar"), p)
      k = new Uint8Array(this._data.allocationSize({
        format: "f32-planar",
        planeIndex: s
      })), this._data.copyTo(k, {
        format: "f32-planar",
        planeIndex: s
      }), s = 0;
    else {
      k = new Uint8Array(this._data.allocationSize({
        format: "f32-planar",
        planeIndex: 0
      }) * u);
      for (let _ = 0; _ < u; _++)
        this._data.copyTo(k.subarray(_ * l * C, (_ + 1) * l * C), {
          format: "f32-planar",
          planeIndex: _
        });
    }
    const P = Y(k);
    for (let _ = 0; _ < f; _++)
      if (p) {
        const E = _ * m;
        let v;
        b ? v = (s * l + (_ + d)) * C : v = ((_ + d) * u + s) * C;
        const A = x(P, v);
        S(w, E, A);
      } else
        for (let E = 0; E < u; E++) {
          const A = (_ * u + E) * m;
          let B;
          b ? B = (E * l + (_ + d)) * C : B = ((_ + d) * u + E) * C;
          const z = x(P, B);
          S(w, A, z);
        }
  }
  /** Clones this audio sample. */
  clone() {
    if (this._closed)
      throw new Error("AudioSample is closed.");
    if (this._data instanceof kr) {
      const e = new Ce(this._data);
      return e.setTimestamp(this.timestamp), e;
    } else if (Tr(this._data)) {
      const e = new Ce(this._data.clone());
      return e.setTimestamp(this.timestamp), e;
    } else
      return new Ce({
        format: this.format,
        sampleRate: this.sampleRate,
        numberOfFrames: this.numberOfFrames,
        numberOfChannels: this.numberOfChannels,
        timestamp: this.timestamp,
        data: this._data,
        // It's already been copied, if we copy it again we make the clone unnecessarily expensive
        _doNotCopy: !0
      });
  }
  /**
   * Returns a new {@link AudioSample} containing only the frames in the range [startFrame, endFrame). Both bounds
   * must lie within this sample's range of frames. The returned sample's timestamp is shifted to match the start of
   * the trimmed section.
   */
  trim(e, t = this.numberOfFrames) {
    if (!Number.isInteger(e) || e < 0)
      throw new TypeError("startFrame must be a non-negative integer.");
    if (!Number.isInteger(t) || t < 0)
      throw new TypeError("endFrame must be a non-negative integer.");
    if (e > this.numberOfFrames)
      throw new RangeError("startFrame out of range.");
    if (t > this.numberOfFrames)
      throw new RangeError("endFrame out of range.");
    if (t < e)
      throw new RangeError("endFrame must not be less than startFrame.");
    if (this._closed)
      throw new Error("AudioSample is closed.");
    const i = t - e, n = Qe(this.format);
    let a;
    if (Vt(this.format)) {
      const s = i * n;
      if (a = new Uint8Array(s * this.numberOfChannels), i > 0)
        for (let o = 0; o < this.numberOfChannels; o++)
          this.copyTo(a.subarray(o * s, (o + 1) * s), {
            planeIndex: o,
            format: this.format,
            frameOffset: e,
            frameCount: i
          });
    } else
      a = new Uint8Array(i * this.numberOfChannels * n), i > 0 && this.copyTo(a, {
        planeIndex: 0,
        format: this.format,
        frameOffset: e,
        frameCount: i
      });
    return new Ce({
      data: a,
      format: this.format,
      sampleRate: this.sampleRate,
      numberOfChannels: this.numberOfChannels,
      timestamp: this.timestamp + e / this.sampleRate,
      _doNotCopy: !0
    });
  }
  /**
   * Closes this audio sample, releasing held resources. Audio samples should be closed as soon as they are not
   * needed anymore.
   */
  close() {
    this._closed || (qr?.unregister(this), this._data instanceof kr ? (this._data._referenceCount--, this._data._referenceCount === 0 && this._data.close()) : Tr(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0);
  }
  /**
   * Converts this audio sample to an AudioData for use with the WebCodecs API. The AudioData returned by this
   * method *must* be closed separately from this audio sample.
   */
  toAudioData() {
    if (this._closed)
      throw new Error("AudioSample is closed.");
    return this._data instanceof kr ? this._createAudioDataFromData() : Tr(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
      format: this.format,
      sampleRate: this.sampleRate,
      numberOfFrames: this.numberOfFrames,
      numberOfChannels: this.numberOfChannels,
      timestamp: this.microsecondTimestamp,
      data: this._data.buffer instanceof ArrayBuffer ? this._data : this._data.slice()
      // In the case of SharedArrayBuffer, convert to ArrayBuffer
    });
  }
  /** @internal */
  _createAudioDataFromData() {
    if (Vt(this.format)) {
      const e = this.allocationSize({ planeIndex: 0, format: this.format }), t = new ArrayBuffer(e * this.numberOfChannels);
      for (let i = 0; i < this.numberOfChannels; i++)
        this.copyTo(new Uint8Array(t, i * e, e), { planeIndex: i, format: this.format });
      return new AudioData({
        format: this.format,
        sampleRate: this.sampleRate,
        numberOfFrames: this.numberOfFrames,
        numberOfChannels: this.numberOfChannels,
        timestamp: this.microsecondTimestamp,
        data: t
      });
    } else {
      const e = new ArrayBuffer(this.allocationSize({ planeIndex: 0, format: this.format }));
      return this.copyTo(e, { planeIndex: 0, format: this.format }), new AudioData({
        format: this.format,
        sampleRate: this.sampleRate,
        numberOfFrames: this.numberOfFrames,
        numberOfChannels: this.numberOfChannels,
        timestamp: this.microsecondTimestamp,
        data: e
      });
    }
  }
  /** Convert this audio sample to an AudioBuffer for use with the Web Audio API. */
  toAudioBuffer() {
    if (this._closed)
      throw new Error("AudioSample is closed.");
    const e = new AudioBuffer({
      numberOfChannels: this.numberOfChannels,
      length: this.numberOfFrames,
      sampleRate: this.sampleRate
    }), t = new Float32Array(this.allocationSize({ planeIndex: 0, format: "f32-planar" }) / 4);
    for (let i = 0; i < this.numberOfChannels; i++)
      this.copyTo(t, { planeIndex: i, format: "f32-planar" }), e.copyToChannel(t, i);
    return e;
  }
  /** Sets the presentation timestamp of this audio sample, in seconds. */
  setTimestamp(e) {
    if (!Number.isFinite(e))
      throw new TypeError("newTimestamp must be a number.");
    this.timestamp = e;
  }
  /** Calls `.close()`. */
  [Symbol.dispose]() {
    this.close();
  }
  /** @internal */
  static *_fromAudioBuffer(e, t) {
    if (!(e instanceof AudioBuffer))
      throw new TypeError("audioBuffer must be an AudioBuffer.");
    const i = 48e3 * 5, n = e.numberOfChannels, a = e.sampleRate, s = e.length, o = Math.floor(i / n);
    let c = 0, l = s;
    for (; l > 0; ) {
      const u = Math.min(o, l), d = new Float32Array(n * u);
      for (let f = 0; f < n; f++)
        e.copyFromChannel(d.subarray(f * u, (f + 1) * u), f, c);
      yield new Ce({
        format: "f32-planar",
        sampleRate: a,
        numberOfFrames: u,
        numberOfChannels: n,
        timestamp: t + c / a,
        data: d,
        _doNotCopy: !0
      }), c += u, l -= u;
    }
  }
  /**
   * Creates AudioSamples from an AudioBuffer, starting at the given timestamp in seconds. Typically creates exactly
   * one sample, but may create multiple if the AudioBuffer is exceedingly large.
   */
  static fromAudioBuffer(e, t) {
    if (!(e instanceof AudioBuffer))
      throw new TypeError("audioBuffer must be an AudioBuffer.");
    const i = 48e3 * 5, n = e.numberOfChannels, a = e.sampleRate, s = e.length, o = Math.floor(i / n);
    let c = 0, l = s;
    const u = [];
    for (; l > 0; ) {
      const d = Math.min(o, l), f = new Float32Array(n * d);
      for (let p = 0; p < n; p++)
        e.copyFromChannel(f.subarray(p * d, (p + 1) * d), p, c);
      const m = new Ce({
        format: "f32-planar",
        sampleRate: a,
        numberOfFrames: d,
        numberOfChannels: n,
        timestamp: t + c / a,
        data: f,
        _doNotCopy: !0
      });
      u.push(m), c += d, l -= d;
    }
    return u;
  }
}
const Qe = (r) => {
  switch (r) {
    case "u8":
    case "u8-planar":
      return 1;
    case "s16":
    case "s16-planar":
      return 2;
    case "s32":
    case "s32-planar":
      return 4;
    case "f32":
    case "f32-planar":
      return 4;
    default:
      throw new Error("Unknown AudioSampleFormat");
  }
}, Vt = (r) => {
  switch (r) {
    case "u8-planar":
    case "s16-planar":
    case "s32-planar":
    case "f32-planar":
      return !0;
    default:
      return !1;
  }
}, Go = (r) => {
  switch (r) {
    case "u8":
    case "u8-planar":
      return (e, t) => (e.getUint8(t) - 128) / 128;
    case "s16":
    case "s16-planar":
      return (e, t) => e.getInt16(t, !0) / 32768;
    case "s32":
    case "s32-planar":
      return (e, t) => e.getInt32(t, !0) / 2147483648;
    case "f32":
    case "f32-planar":
      return (e, t) => e.getFloat32(t, !0);
  }
}, Xo = (r) => {
  switch (r) {
    case "u8":
    case "u8-planar":
      return (e, t, i) => e.setUint8(t, me(Math.round(i * 128) + 128, 0, 255));
    case "s16":
    case "s16-planar":
      return (e, t, i) => e.setInt16(t, me(Math.round(i * 32768), -32768, 32767), !0);
    case "s32":
    case "s32-planar":
      return (e, t, i) => e.setInt32(t, me(Math.round(i * 2147483648), -2147483648, 2147483647), !0);
    case "f32":
    case "f32-planar":
      return (e, t, i) => e.setFloat32(t, i, !0);
  }
}, Tr = (r) => typeof AudioData < "u" && r instanceof AudioData, ju = (r) => {
  switch (r) {
    case "u8-planar":
      return "u8";
    case "s16-planar":
      return "s16";
    case "s32-planar":
      return "s32";
    case "f32-planar":
      return "f32";
    default:
      return r;
  }
}, $u = (r, e, t, i, n, a, s, o) => {
  const c = Go(t), l = Xo(i), u = Qe(t), d = Qe(i), f = Vt(t);
  if (Vt(i))
    if (f) {
      const p = new ArrayBuffer(o * u), h = Y(p);
      r.copyTo(p, {
        planeIndex: a,
        frameOffset: s,
        frameCount: o,
        format: t
      });
      for (let g = 0; g < o; g++) {
        const w = g * u, S = g * d, x = c(h, w);
        l(e, S, x);
      }
    } else {
      const p = new ArrayBuffer(o * n * u), h = Y(p);
      r.copyTo(p, {
        planeIndex: 0,
        frameOffset: s,
        frameCount: o,
        format: t
      });
      for (let g = 0; g < o; g++) {
        const w = (g * n + a) * u, S = g * d, x = c(h, w);
        l(e, S, x);
      }
    }
  else if (f) {
    const p = o * u, h = new ArrayBuffer(p), g = Y(h);
    for (let w = 0; w < n; w++) {
      r.copyTo(h, {
        planeIndex: w,
        frameOffset: s,
        frameCount: o,
        format: t
      });
      for (let S = 0; S < o; S++) {
        const x = S * u, C = (S * n + w) * d, b = c(g, x);
        l(e, C, b);
      }
    }
  } else {
    const p = new ArrayBuffer(o * n * u), h = Y(p);
    r.copyTo(p, {
      planeIndex: 0,
      frameOffset: s,
      frameCount: o,
      format: t
    });
    for (let g = 0; g < o; g++)
      for (let w = 0; w < n; w++) {
        const S = g * n + w, x = S * u, C = S * d, b = c(h, x);
        l(e, C, b);
      }
  }
}, Ku = (r, e) => {
  const t = r.allocationSize({ format: e, planeIndex: 0 }), i = new ArrayBuffer(t);
  return r.copyTo(i, { format: e, planeIndex: 0 }), new Ce({
    data: i,
    format: e,
    numberOfChannels: r.numberOfChannels,
    sampleRate: r.sampleRate,
    timestamp: r.timestamp,
    duration: r.duration,
    _doNotCopy: !0
  });
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const ka = /* @__PURE__ */ new Map(), Ta = /* @__PURE__ */ new Map(), Qu = (r) => {
  if (!r || typeof r != "object")
    throw new TypeError("Encoding config must be an object.");
  if (!Be.includes(r.codec))
    throw new TypeError(`Invalid video codec '${r.codec}'. Must be one of: ${Be.join(", ")}.`);
  const e = r.bitrate;
  if (r.quality === void 0 && e === void 0)
    throw new TypeError("config.quality must be provided.");
  if (r.quality !== void 0 && e !== void 0)
    throw new TypeError("config.quality and config.bitrate cannot both be provided.");
  if (r.quality !== void 0 && !(r.quality instanceof ke))
    throw new TypeError("config.quality, when provided, must be a Quality.");
  if (e !== void 0 && !(e instanceof ke) && (!Number.isInteger(e) || e <= 0))
    throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
  if (r.keyFrameInterval !== void 0 && (!Number.isFinite(r.keyFrameInterval) || r.keyFrameInterval < 0))
    throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
  if (r.sizeChangeBehavior !== void 0 && !["deny", "passThrough", "fill", "contain", "cover"].includes(r.sizeChangeBehavior))
    throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
  if (r.transform !== void 0) {
    if (typeof r.transform != "object" || !r.transform)
      throw new TypeError("config.transform, when provided, must be an object.");
    if (r.transform.width !== void 0 && (!Number.isInteger(r.transform.width) || r.transform.width <= 0))
      throw new TypeError("config.transform.width, when provided, must be a positive integer.");
    if (r.transform.height !== void 0 && (!Number.isInteger(r.transform.height) || r.transform.height <= 0))
      throw new TypeError("config.transform.height, when provided, must be a positive integer.");
    if (r.transform.fit !== void 0 && !["fill", "contain", "cover"].includes(r.transform.fit))
      throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
    if (r.transform.width !== void 0 && r.transform.height !== void 0 && r.transform.fit === void 0 && !["fill", "contain", "cover"].includes(r.sizeChangeBehavior))
      throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
    if (r.transform.fit !== void 0 && ["fill", "contain", "cover"].includes(r.sizeChangeBehavior) && r.transform.fit !== r.sizeChangeBehavior)
      throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
    if (r.transform.rotate !== void 0 && ![0, 90, 180, 270].includes(r.transform.rotate))
      throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
    if (r.transform.flip !== void 0 && typeof r.transform.flip != "boolean")
      throw new TypeError("config.transform.flip, when provided, must be a boolean.");
    if (r.transform.crop !== void 0 && xi(r.transform.crop, "config.transform."), r.transform.alpha !== void 0 && !["keep", "discard"].includes(r.transform.alpha))
      throw new TypeError("config.transform.alpha, when provided, must be 'keep' or 'discard'.");
    if (r.transform.process !== void 0 && typeof r.transform.process != "function")
      throw new TypeError("config.transform.process, when provided, must be a function.");
    if (r.transform.frameRate !== void 0 && (!Number.isFinite(r.transform.frameRate) || r.transform.frameRate <= 0))
      throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
    if (r.transform.force !== void 0 && typeof r.transform.force != "boolean")
      throw new TypeError("config.transform.force, when provided, must be a boolean.");
  }
  if (r.onEncodedPacket !== void 0 && typeof r.onEncodedPacket != "function")
    throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
  if (r.onEncoderConfig !== void 0 && typeof r.onEncoderConfig != "function")
    throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
  if (r.onEncodedSample !== void 0 && typeof r.onEncodedSample != "function")
    throw new TypeError("config.onEncodedSample, when provided, must be a function.");
  Yo(r.codec, r);
}, Yo = (r, e) => {
  if (!e || typeof e != "object")
    throw new TypeError("Encoding options must be an object.");
  if (e.alpha !== void 0 && !["discard", "keep"].includes(e.alpha))
    throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
  const t = e.bitrateMode;
  if (t !== void 0 && !["constant", "variable"].includes(t))
    throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
  if (e.latencyMode !== void 0 && !["quality", "realtime"].includes(e.latencyMode))
    throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
  if (e.fullCodecString !== void 0 && typeof e.fullCodecString != "string")
    throw new TypeError("fullCodecString, when provided, must be a string.");
  if (e.fullCodecString !== void 0 && Ki(e.fullCodecString) !== r)
    throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${r}).`);
  if (e.hardwareAcceleration !== void 0 && !["no-preference", "prefer-hardware", "prefer-software"].includes(e.hardwareAcceleration))
    throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
  if (e.scalabilityMode !== void 0 && typeof e.scalabilityMode != "string")
    throw new TypeError("scalabilityMode, when provided, must be a string.");
  if (e.contentHint !== void 0 && typeof e.contentHint != "string")
    throw new TypeError("contentHint, when provided, must be a string.");
}, Zo = (r) => {
  const e = r.bitrateMode, t = r.quality._toVideoRateControl(r.codec, r.width, r.height, e), i = (a, s, o) => ({
    codec: r.fullCodecString ?? mf(r.codec, r.width, r.height, o, r.alpha === "keep"),
    width: r.width,
    height: r.height,
    displayWidth: r.squarePixelWidth,
    displayHeight: r.squarePixelHeight,
    bitrate: a,
    bitrateMode: s,
    alpha: r.alpha ?? "discard",
    framerate: r.framerate,
    latencyMode: r.latencyMode,
    hardwareAcceleration: r.hardwareAcceleration,
    scalabilityMode: r.scalabilityMode,
    contentHint: r.contentHint,
    ...wf(r.codec)
  }), n = [];
  return t.quantizer !== null && n.push({
    config: i(void 0, "quantizer", t.bitrate),
    quantizer: t.quantizer
  }), t.bitrateMode !== "quantizer" && n.push({
    config: i(t.bitrate, t.bitrateMode, t.bitrate),
    quantizer: null
  }), y(n.length > 0), n;
}, Gu = (r) => {
  if (!r || typeof r != "object")
    throw new TypeError("Encoding config must be an object.");
  if (!He.includes(r.codec))
    throw new TypeError(`Invalid audio codec '${r.codec}'. Must be one of: ${He.join(", ")}.`);
  const e = r.bitrate;
  if (r.quality === void 0 && e === void 0 && !(Te.includes(r.codec) || r.codec === "flac" || r.codec === "truehd"))
    throw new TypeError("config.quality must be provided for compressed audio codecs.");
  if (r.quality !== void 0 && e !== void 0)
    throw new TypeError("config.quality and config.bitrate cannot both be provided.");
  if (r.quality !== void 0 && !(r.quality instanceof ke))
    throw new TypeError("config.quality, when provided, must be a Quality.");
  if (e !== void 0 && !(e instanceof ke) && (!Number.isInteger(e) || e <= 0))
    throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
  if (r.transform !== void 0) {
    if (typeof r.transform != "object" || !r.transform)
      throw new TypeError("config.transform, when provided, must be an object.");
    if (r.transform.numberOfChannels !== void 0 && (!Number.isInteger(r.transform.numberOfChannels) || r.transform.numberOfChannels <= 0))
      throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
    if (r.transform.sampleRate !== void 0 && (!Number.isInteger(r.transform.sampleRate) || r.transform.sampleRate <= 0))
      throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
    if (r.transform.sampleFormat !== void 0 && !["u8", "s16", "s32", "f32"].includes(r.transform.sampleFormat))
      throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
    if (r.transform.process !== void 0 && typeof r.transform.process != "function")
      throw new TypeError("config.transform.process, when provided, must be a function.");
  }
  if (r.onEncodedPacket !== void 0 && typeof r.onEncodedPacket != "function")
    throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
  if (r.onEncoderConfig !== void 0 && typeof r.onEncoderConfig != "function")
    throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
  if (r.onEncodedSample !== void 0 && typeof r.onEncodedSample != "function")
    throw new TypeError("config.onEncodedSample, when provided, must be a function.");
  Jo(r.codec, r);
}, Jo = (r, e) => {
  if (!e || typeof e != "object")
    throw new TypeError("Encoding options must be an object.");
  const t = e.bitrateMode;
  if (t !== void 0 && !["constant", "variable"].includes(t))
    throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
  if (e.fullCodecString !== void 0 && typeof e.fullCodecString != "string")
    throw new TypeError("fullCodecString, when provided, must be a string.");
  if (e.fullCodecString !== void 0 && Ki(e.fullCodecString) !== r)
    throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${r}).`);
}, ec = (r) => {
  const e = r.bitrateMode;
  return {
    codec: r.fullCodecString ?? gf(r.codec),
    numberOfChannels: r.numberOfChannels,
    sampleRate: r.sampleRate,
    bitrate: r.quality?._toAudioBitrate(r.codec, r.numberOfChannels),
    bitrateMode: r.quality?._bitrateMode ?? e,
    ...Oc(r.codec)
  };
};
class ke {
  constructor(e) {
    if ((typeof e == "number" || typeof e == "string") && (e = { quality: e }), !e || typeof e != "object")
      throw new TypeError("options must be an object.");
    if (e.bitrateMode !== void 0 && !["constant", "variable"].includes(e.bitrateMode))
      throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
    if ("quality" in e) {
      if (typeof e.quality == "string" ? !Object.prototype.hasOwnProperty.call(Sa, e.quality) : typeof e.quality != "number" || Number.isNaN(e.quality))
        throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
      if (e.preferBitrate !== void 0 && typeof e.preferBitrate != "boolean")
        throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
      if ("bitrate" in e || "quantizer" in e)
        throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
      this._quality = typeof e.quality == "string" ? Sa[e.quality] : e.quality, this._preferBitrate = e.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0;
    } else {
      if (e.bitrate !== void 0 && (!Number.isInteger(e.bitrate) || e.bitrate <= 0))
        throw new TypeError("options.bitrate, when provided, must be a positive integer.");
      if (e.quantizer !== void 0 && (!Number.isInteger(e.quantizer) || e.quantizer < 0))
        throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
      if (e.bitrate === void 0 && e.quantizer === void 0)
        throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
      if ("preferBitrate" in e)
        throw new TypeError("options.preferBitrate can only be combined with options.quality.");
      this._quality = void 0, this._preferBitrate = !1, this._bitrate = e.bitrate, this._quantizer = e.quantizer;
    }
    this._bitrateMode = e.bitrateMode;
  }
  /**
   * Determines the rate control methods usable for the given codec.
   * @internal
   */
  _toVideoRateControl(e, t, i, n) {
    const a = Xu[e];
    let s = null, o = this._bitrateMode ?? n ?? "variable";
    if (this._quantizer !== void 0) {
      if (a)
        if (this._quantizer < a.min || this._quantizer > a.max) {
          if (this._bitrate === void 0)
            throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${e}'; must be between ${a.min} and ${a.max}.`);
        } else
          s = this._quantizer, this._bitrate === void 0 && (o = "quantizer");
      else if (this._bitrate === void 0)
        throw new Error(`Codec '${e}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`);
    } else this._bitrate === void 0 && a && !this._preferBitrate && (y(this._quality !== void 0), s = me(Math.round(al(a.worst, a.best, this._quality)), a.min, a.max));
    let c;
    if (this._bitrate !== void 0)
      c = this._bitrate;
    else {
      let l = this._quality;
      l === void 0 && (y(s !== null && a), l = me((s - a.worst) / (a.best - a.worst), 0, 1)), c = xa(e, t, i, fn(l));
    }
    return { quantizer: s, bitrate: c, bitrateMode: o };
  }
  /** @internal */
  _toVideoBitrate(e, t, i) {
    return this._bitrate !== void 0 ? this._bitrate : (y(this._quality !== void 0), xa(e, t, i, fn(this._quality)));
  }
  /** @internal */
  _toAudioBitrate(e, t) {
    if (Te.includes(e) || e === "flac" || e === "truehd")
      return;
    if (this._bitrate !== void 0)
      return this._bitrate;
    if (this._quality === void 0)
      throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
    const i = fn(this._quality), a = {
      aac: 128e3,
      // 128kbps base for AAC
      opus: 64e3,
      // 64kbps base for Opus
      mp3: 16e4,
      // 160kbps base for MP3
      vorbis: 64e3,
      // 64kbps base for Vorbis
      ac3: 384e3,
      // 384kbps base for AC-3
      eac3: 192e3,
      // 192kbps base for E-AC-3
      dts: 768e3
      // 768kbps base for DTS
    }[e];
    if (!a)
      throw new Error(`Unhandled codec: ${e}`);
    let s = a * i;
    return (e === "opus" || e === "vorbis") && (s *= t / 2), e === "aac" ? s = [96e3, 128e3, 16e4, 192e3].reduce((c, l) => Math.abs(l - s) < Math.abs(c - s) ? l : c) : e === "opus" || e === "vorbis" ? s = Math.max(6e3, s) : e === "mp3" && (s = [
      8e3,
      16e3,
      24e3,
      32e3,
      4e4,
      48e3,
      64e3,
      8e4,
      96e3,
      112e3,
      128e3,
      16e4,
      192e3,
      224e3,
      256e3,
      32e4
    ].reduce((c, l) => Math.abs(l - s) < Math.abs(c - s) ? l : c)), Math.round(s / 1e3) * 1e3;
  }
}
const Sa = {
  "very-low": 0,
  low: 0.25,
  medium: 0.5,
  high: 0.75,
  "very-high": 1
}, Xu = {
  avc: { min: 0, max: 51, worst: 41, best: 16 },
  hevc: { min: 0, max: 51, worst: 41, best: 16 },
  // Chromium used the 0-63 scale before v145, see https://github.com/Vanilagy/mediabunny/issues/566
  vp9: (dl() ?? 1 / 0) < 145 ? { min: 0, max: 63, worst: 52, best: 20 } : { min: 0, max: 255, worst: 208, best: 80 },
  av1: { min: 0, max: 255, worst: 208, best: 80 }
}, fn = (r) => 0.3 * Math.exp(2.5538 * r), xa = (r, e, t, i) => {
  const n = e * t, a = 1920 * 1080, s = 3e6, o = Math.pow(n / a, 0.95), c = s * o, l = {
    avc: 1,
    // H.264/AVC (baseline)
    hevc: 0.6,
    // H.265/HEVC (~40% more efficient than AVC)
    vp9: 0.6,
    // Similar to HEVC
    av1: 0.4,
    // ~60% more efficient than AVC
    vp8: 1.2,
    // Slightly less efficient than AVC
    prores: 22e7 / s
    // Apple ProRes white paper claims 220 Mbps for 1080p 422 HQ @30Hz
  }, d = c * l[r] * i;
  return Math.ceil(d / 1e3) * 1e3;
}, tc = (r, e) => {
  if (r === "avc")
    return { avc: { quantizer: e } };
  if (r === "hevc")
    return { hevc: { quantizer: e } };
  if (r === "vp9")
    return { vp9: { quantizer: e } };
  if (r === "av1")
    return { av1: { quantizer: e } };
  y(!1);
}, Yu = async (r, e = {}) => {
  const {
    width: t = 1280,
    height: i = 720,
    quality: n,
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    bitrate: a,
    frameRate: s,
    ...o
  } = e;
  if (!Be.includes(r))
    return !1;
  if (!Number.isInteger(t) || t <= 0)
    throw new TypeError("width must be a positive integer.");
  if (!Number.isInteger(i) || i <= 0)
    throw new TypeError("height must be a positive integer.");
  if (n !== void 0 && !(n instanceof ke))
    throw new TypeError("quality, when provided, must be a Quality.");
  if (n !== void 0 && a !== void 0)
    throw new TypeError("quality and bitrate cannot both be provided.");
  if (a !== void 0 && !(a instanceof ke) && (!Number.isInteger(a) || a <= 0))
    throw new TypeError("bitrate must be a positive integer or a quality.");
  if (s !== void 0 && (!Number.isFinite(s) || s <= 0))
    throw new TypeError("frameRate, when provided, must be a finite positive number.");
  Yo(r, o);
  const c = mr(n, a) ?? new ke("medium");
  let l;
  try {
    l = Zo({
      codec: r,
      width: t,
      height: i,
      quality: c,
      framerate: s,
      ...o,
      alpha: "discard"
      // Since we handle alpha ourselves
    });
  } catch {
    return !1;
  }
  const u = JSON.stringify(l), d = ka.get(u);
  if (d)
    return d;
  const f = (async () => {
    for (const { config: p } of l)
      if (ac.some((h) => h.supports(r, p)))
        return !0;
    if (typeof VideoEncoder > "u" || (t % 2 === 1 || i % 2 === 1) && (r === "avc" || r === "hevc"))
      return !1;
    for (const { config: p, quantizer: h } of l) {
      try {
        if (!(await VideoEncoder.isConfigSupported(p)).supported)
          continue;
      } catch {
        continue;
      }
      if (!Vr() || await new Promise(async (w) => {
        const S = new VideoEncoder({
          output: () => {
          },
          error: () => w(!1)
        });
        try {
          S.configure(p);
          const x = new Uint8Array(t * i * 4), C = new VideoFrame(x, {
            format: "RGBA",
            codedWidth: t,
            codedHeight: i,
            timestamp: 0
          });
          S.encode(C, h !== null ? tc(r, h) : void 0), C.close(), await S.flush(), w(!0);
        } catch {
          w(!1);
        } finally {
          S.state !== "closed" && S.close();
        }
      }))
        return !0;
    }
    return !1;
  })();
  return ka.set(u, f), f;
}, rc = async (r, e = {}) => {
  const {
    numberOfChannels: t = 2,
    sampleRate: i = 48e3,
    quality: n,
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    bitrate: a,
    ...s
  } = e;
  if (!He.includes(r))
    return !1;
  if (!Number.isInteger(t) || t <= 0)
    throw new TypeError("numberOfChannels must be a positive integer.");
  if (!Number.isInteger(i) || i <= 0)
    throw new TypeError("sampleRate must be a positive integer.");
  if (n !== void 0 && !(n instanceof ke))
    throw new TypeError("quality, when provided, must be a Quality.");
  if (n !== void 0 && a !== void 0)
    throw new TypeError("quality and bitrate cannot both be provided.");
  if (a !== void 0 && !(a instanceof ke) && (!Number.isInteger(a) || a <= 0))
    throw new TypeError("bitrate must be a positive integer.");
  Jo(r, s);
  const o = mr(n, a) ?? new ke("medium"), c = ec({
    codec: r,
    numberOfChannels: t,
    sampleRate: i,
    quality: o,
    ...s
  }), l = JSON.stringify(c), u = Ta.get(l);
  if (u)
    return u;
  const d = (async () => {
    if (oc.some((f) => f.supports(r, c)) || Te.includes(r))
      return !0;
    if (typeof AudioEncoder > "u")
      return !1;
    try {
      return (await AudioEncoder.isConfigSupported(c)).supported === !0;
    } catch {
      return !1;
    }
  })();
  return Ta.set(l, d), d;
}, mr = (r, e) => {
  if (r !== void 0)
    return r;
  if (e !== void 0)
    return e instanceof ke ? e : new ke({ bitrate: e });
}, Ca = async (r = He, e) => {
  const t = await Promise.all(r.map((i) => rc(i, e)));
  return r.filter((i, n) => t[n]);
}, ic = async (r, e) => {
  for (const t of r)
    if (await Yu(t, e))
      return t;
  return null;
}, Zu = async (r, e) => {
  for (const t of r)
    if (await rc(t, e))
      return t;
  return null;
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const nc = [], sc = [], ac = [], oc = [];
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const Ju = (r) => {
  let i = r >> 2, n = 4096, a = 0, s = 12, o = 0;
  for (i < 0 && (i = -i, a = 128), i += 33, i > 8191 && (i = 8191); (i & n) !== n && s >= 5; )
    n >>= 1, s--;
  return o = i >> s - 4 & 15, ~(a | s - 5 << 4 | o) & 255;
}, ed = (r) => {
  let t = 0, i = 0, n = ~r;
  n & 128 && (n &= -129, t = -1), i = ((n & 240) >> 4) + 5;
  const a = (1 << i | (n & 15) << i - 4 | 1 << i - 5) - 33;
  return (t === 0 ? a : -a) << 2;
}, td = (r) => {
  let t = 2048, i = 0, n = 11, a = 0, s = r >> 3;
  for (s < 0 ? s = -s - 1 : i = 128, s > 4095 && (s = 4095); (s & t) !== t && n >= 5; )
    t >>= 1, n--;
  return a = s >> (n === 4 ? 1 : n - 4) & 15, (i | n - 4 << 4 | a) ^ 85;
}, rd = (r) => {
  let e = 0, t = 0, i = r ^ 85;
  i & 128 && (i &= -129, e = -1), t = ((i & 240) >> 4) + 4;
  let n = 0;
  return t !== 4 ? n = 1 << t | (i & 15) << t - 4 | 1 << t - 5 : n = i << 1 | 1, (e === 0 ? -n : n) << 3;
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const Ot = (r) => {
  if (!r || typeof r != "object")
    throw new TypeError("options must be an object.");
  if (r.metadataOnly !== void 0 && typeof r.metadataOnly != "boolean")
    throw new TypeError("options.metadataOnly, when defined, must be a boolean.");
  if (r.verifyKeyPackets !== void 0 && typeof r.verifyKeyPackets != "boolean")
    throw new TypeError("options.verifyKeyPackets, when defined, must be a boolean.");
  if (r.verifyKeyPackets && r.metadataOnly)
    throw new TypeError("options.verifyKeyPackets and options.metadataOnly cannot be enabled together.");
  if (r.skipLiveWait !== void 0 && typeof r.skipLiveWait != "boolean")
    throw new TypeError("options.skipLiveWait, when defined, must be a boolean.");
}, jt = (r) => {
  if (!wt(r))
    throw new TypeError("timestamp must be a number.");
}, hn = (r, e, t) => t.verifyKeyPackets ? e.then(async (i) => {
  if (!i || i.type === "delta")
    return i;
  const n = await r.determinePacketType(i);
  return n && (i.type = n), i;
}) : e;
class Et {
  /** Creates a new {@link EncodedPacketSink} for the given {@link InputTrack}. */
  constructor(e) {
    if (!(e instanceof ti))
      throw new TypeError("track must be an InputTrack.");
    this._track = e;
  }
  /**
   * Retrieves the track's first packet (in decode order), or null if it has no packets. The first packet is very
   * likely to be a key packet, but it doesn't have to be.
   */
  async getFirstPacket(e = {}) {
    if (Ot(e), this._track.input._disposed)
      throw new be();
    return hn(this._track, this._track._backing.getFirstPacket(e), e);
  }
  /** Retrieves the track's first key packet (in decode order), or null if it has no key packets. */
  async getFirstKeyPacket(e = {}) {
    Ot(e);
    const t = await this.getFirstPacket(e);
    return t ? t.type === "key" ? t : this.getNextKeyPacket(t, e) : null;
  }
  /**
   * Retrieves the packet corresponding to the given timestamp, in seconds. More specifically, returns the last packet
   * (in presentation order) with a start timestamp less than or equal to the given timestamp. This method can be
   * used to retrieve a track's last packet using `getPacket(Infinity)`. The method returns null if the timestamp
   * is before the first packet in the track.
   *
   * @param timestamp - The timestamp used for retrieval, in seconds.
   */
  async getPacket(e, t = {}) {
    if (jt(e), Ot(t), this._track.input._disposed)
      throw new be();
    return hn(this._track, this._track._backing.getPacket(e, t), t);
  }
  /**
   * Retrieves the packet following the given packet (in decode order), or null if the given packet is the
   * last packet.
   */
  async getNextPacket(e, t = {}) {
    if (!(e instanceof de))
      throw new TypeError("packet must be an EncodedPacket.");
    if (Ot(t), this._track.input._disposed)
      throw new be();
    return hn(this._track, this._track._backing.getNextPacket(e, t), t);
  }
  /**
   * Retrieves the key packet corresponding to the given timestamp, in seconds. More specifically, returns the last
   * key packet (in presentation order) with a start timestamp less than or equal to the given timestamp. A key packet
   * is a packet that doesn't require previous packets to be decoded. This method can be used to retrieve a track's
   * last key packet using `getKeyPacket(Infinity)`. The method returns null if the timestamp is before the first
   * key packet in the track.
   *
   * To ensure that the returned packet is guaranteed to be a real key frame, enable `options.verifyKeyPackets`.
   *
   * @param timestamp - The timestamp used for retrieval, in seconds.
   */
  async getKeyPacket(e, t = {}) {
    if (jt(e), Ot(t), this._track.input._disposed)
      throw new be();
    if (!t.verifyKeyPackets)
      return this._track._backing.getKeyPacket(e, t);
    let i = await this._track._backing.getKeyPacket(e, t);
    for (; i; ) {
      if (y(i.type === "key"), await this._track.determinePacketType(i) !== "delta")
        return i;
      let a = 1 / await this._track.getTimeResolution(), s;
      for (; s = await this._track._backing.getKeyPacket(i.timestamp - a, t), !(!s || s.timestamp < i.timestamp); )
        a *= 2;
      i = s;
    }
    return null;
  }
  /**
   * Retrieves the key packet following the given packet (in decode order), or null if the given packet is the last
   * key packet.
   *
   * To ensure that the returned packet is guaranteed to be a real key frame, enable `options.verifyKeyPackets`.
   */
  async getNextKeyPacket(e, t = {}) {
    if (!(e instanceof de))
      throw new TypeError("packet must be an EncodedPacket.");
    if (Ot(t), this._track.input._disposed)
      throw new be();
    if (!t.verifyKeyPackets)
      return this._track._backing.getNextKeyPacket(e, t);
    let i = await this._track._backing.getNextKeyPacket(e, t);
    for (; i; ) {
      if (y(i.type === "key"), await this._track.determinePacketType(i) !== "delta")
        return i;
      i = await this._track._backing.getNextKeyPacket(i, t);
    }
    return null;
  }
  /**
   * Creates an async iterator that yields the packets in this track in decode order. To enable fast iteration, this
   * method will intelligently preload packets based on the speed of the consumer.
   *
   * @param startPacket - (optional) The packet from which iteration should begin. This packet will also be yielded.
   * @param endPacket - (optional) The packet at which iteration should end. This packet will _not_ be yielded.
   */
  packets(e, t, i = {}) {
    if (e !== void 0 && !(e instanceof de))
      throw new TypeError("startPacket must be an EncodedPacket.");
    if (e !== void 0 && e.isMetadataOnly && !i?.metadataOnly)
      throw new TypeError("startPacket can only be metadata-only if options.metadataOnly is enabled.");
    if (t !== void 0 && !(t instanceof de))
      throw new TypeError("endPacket must be an EncodedPacket.");
    if (Ot(i), this._track.input._disposed)
      throw new be();
    const n = [];
    let { promise: a, resolve: s } = ae(), { promise: o, resolve: c } = ae(), l = !1, u = !1, d = null, f = !1;
    const m = () => {
      if (n.length >= 128)
        return !0;
      if (n.length < 8)
        return !1;
      let h = 1 / 0, g = -1 / 0;
      for (const w of n)
        h = Math.min(h, w.timestamp), g = Math.max(g, w.timestamp);
      return g - h >= 1;
    };
    (async () => {
      let h = e ?? await this.getFirstPacket(i);
      for (; h && !u && !this._track.input._disposed && !(t && h.sequenceNumber >= t?.sequenceNumber); ) {
        if (m()) {
          ({ promise: o, resolve: c } = ae()), await o;
          continue;
        }
        n.push(h), s(), { promise: a, resolve: s } = ae(), h = await this.getNextPacket(h, i);
      }
      l = !0, s();
    })().catch((h) => {
      f || (d = h, f = !0, s());
    });
    const p = this._track;
    return {
      async next() {
        for (; ; ) {
          if (p.input._disposed)
            throw new be();
          if (u)
            return { value: void 0, done: !0 };
          if (f)
            throw d;
          if (n.length > 0) {
            const h = n.shift();
            return c(), { value: h, done: !1 };
          } else {
            if (l)
              return { value: void 0, done: !0 };
            await a;
          }
        }
      },
      async return() {
        return u = !0, c(), s(), { value: void 0, done: !0 };
      },
      async throw(h) {
        throw h;
      },
      [Symbol.asyncIterator]() {
        return this;
      }
    };
  }
}
const Pa = 4;
class ys {
  constructor(e, t) {
    this.onSample = e, this.onError = t, this.onDequeue = null;
  }
}
class cc {
  /** @internal */
  mediaSamplesInRange(e = -1 / 0, t = 1 / 0, i) {
    jt(e), jt(t);
    const n = [];
    let a = !1, s = null, { promise: o, resolve: c } = ae(), { promise: l, resolve: u } = ae(), d = !1, f = !1, m = !1, p = null, h = null, g = !1;
    const w = {
      ...i,
      verifyKeyPackets: !0,
      metadataOnly: !1
    }, S = this._track, x = () => {
      s?.close(), s = null;
      for (const b of n)
        b.close();
      n.length = 0;
    }, C = () => {
      m = !0, f = !0, u(), c();
    };
    return S.input._disposed || S.input._disposeCallbacks.add(C), (async () => {
      p = await this._createDecoder((B) => {
        if (u(), B.timestamp >= t && (f = !0), f) {
          B.close();
          return;
        }
        s && (B.timestamp > e ? (n.push(s), a = !0) : s.close()), B.timestamp >= e && (n.push(B), a = !0), s = a ? null : B, n.length > 0 && (c(), { promise: o, resolve: c } = ae());
      }, (B) => {
        m || (h = B, g = !0, C(), x());
      }), p.onDequeue = () => u();
      const b = this._createPacketSink(), k = await this._getPreRollDuration(), { keyPacket: P } = await _a(b, e, k, w), _ = P ?? await b.getFirstKeyPacket(w);
      let E = _;
      const A = b.packets(_ ?? void 0, void 0, w);
      for (await A.next(); E && !f && !this._track.input._disposed; ) {
        if (n.length + p.getDecodeQueueSize() >= Pa) {
          ({ promise: l, resolve: u } = ae()), await l;
          continue;
        }
        p.decode(E);
        const B = await A.next();
        if (B.done)
          break;
        E = B.value;
      }
      await A.return(), !m && !this._track.input._disposed && await p.flush(), !a && s && (n.push(s), s = null), d = !0, c();
    })().catch((b) => {
      m || (h = b, g = !0, C(), x());
    }).finally(() => {
      S.input._disposeCallbacks.delete(C), p?.close(), S.input._disposed && x();
    }), {
      async next() {
        for (; ; ) {
          if (S.input._disposed)
            throw C(), x(), new be();
          if (g)
            throw g = !1, h;
          if (m)
            return { value: void 0, done: !0 };
          if (n.length > 0) {
            const b = n.shift();
            return u(), { value: b, done: !1 };
          } else if (!d)
            await o;
          else
            return { value: void 0, done: !0 };
        }
      },
      async return() {
        return C(), x(), { value: void 0, done: !0 };
      },
      async throw(b) {
        throw await this.return(), b;
      },
      [Symbol.asyncIterator]() {
        return this;
      }
    };
  }
  /** @internal */
  mediaSamplesAtTimestamps(e, t) {
    il(e);
    const i = rl(e), n = [], a = [];
    let { promise: s, resolve: o } = ae(), { promise: c, resolve: l } = ae(), u = !1, d = !1, { promise: f, resolve: m } = ae(), p = null, h = null, g = !1;
    const w = (_) => {
      a.push(_), o(), { promise: s, resolve: o } = ae();
    };
    let S = null;
    const x = (_) => {
      for (let E = 0; E < _; E++)
        w(S && (E < _ - 1 ? S.clone() : S));
      _ === 0 && S?.close(), S = null;
    }, C = {
      ...t,
      verifyKeyPackets: !0,
      metadataOnly: !1
    }, b = this._track, k = () => {
      S?.close(), S = null;
      for (const _ of a)
        _?.close();
      a.length = 0;
    }, P = () => {
      d = !0, m(), l(), o();
    };
    return b.input._disposed || b.input._disposeCallbacks.add(P), (async () => {
      p = await this._createDecoder((q) => {
        if (l(), d) {
          q.close();
          return;
        }
        let ie = 0;
        for (; n.length > 0 && q.timestamp - n[0] > 1e-10; )
          ie++, n.shift();
        x(ie), S = q;
      }, (q) => {
        d || (h = q, g = !0, P(), k());
      }), p.onDequeue = () => l();
      const _ = this._createPacketSink(), E = await this._getPreRollDuration();
      let v = null, A = -1 / 0, B = null, z = null, U = -1;
      const L = async () => {
        y(B), y(p);
        let q = z;
        for (; !q || q.sequenceNumber < U; ) {
          for (; a.length + p.getDecodeQueueSize() >= Pa && !d; )
            ({ promise: c, resolve: l } = ae()), await c;
          if (d)
            break;
          const ie = q ? await _.getNextPacket(q, C) : B;
          if (!ie)
            throw new Error("Internal error: couldn't get next packet when one was expected.");
          p.decode(ie), q = ie;
        }
        z = q;
      }, H = async () => {
        y(p), await p.flush(), x(n.length), n.length = 0;
      };
      try {
        for (; ; ) {
          const q = i.next();
          q.catch(() => {
          });
          const ie = await Promise.race([q, f]);
          if ({ promise: f, resolve: m } = ae(), !ie || ie.done)
            break;
          const ce = ie.value;
          if (jt(ce), d || this._track.input._disposed)
            break;
          const X = await _a(_, ce, E, C), j = X.targetPacket;
          let J = X.keyPacket;
          if (j && !J) {
            const Z = await _.getFirstKeyPacket(C);
            Z && Z.timestamp <= j.timestamp && (J = Z);
          }
          if (!j || !J) {
            v && await H(), w(null), v = null;
            continue;
          }
          (!v || J.sequenceNumber > U + 1 || ce < A) && (v && await H(), B = J, z = null, U = -1), n.push(ce), U = Math.max(j.sequenceNumber, U), v = j, A = ce, await L();
        }
      } finally {
        i.return().catch(() => {
        });
      }
      !d && !this._track.input._disposed && await H(), u = !0, o();
    })().catch((_) => {
      d || (h = _, g = !0, P(), k());
    }).finally(() => {
      b.input._disposeCallbacks.delete(P), p?.close(), b.input._disposed && k();
    }), {
      async next() {
        for (; ; ) {
          if (b.input._disposed)
            throw P(), k(), new be();
          if (g)
            throw g = !1, h;
          if (d)
            return { value: void 0, done: !0 };
          if (a.length > 0) {
            const _ = a.shift();
            return y(_ !== void 0), l(), { value: _, done: !1 };
          } else if (!u)
            await s;
          else
            return { value: void 0, done: !0 };
        }
      },
      async return() {
        return P(), k(), { value: void 0, done: !0 };
      },
      async throw(_) {
        throw await this.return(), _;
      },
      [Symbol.asyncIterator]() {
        return this;
      }
    };
  }
}
const _a = async (r, e, t, i) => {
  const [n, a] = await Promise.all([
    r.getPacket(e, i),
    r.getKeyPacket(e - t, i)
  ]);
  return n && a && a.timestamp > n.timestamp - t ? {
    targetPacket: n,
    keyPacket: await r.getKeyPacket(n.timestamp - t, i)
  } : {
    targetPacket: n,
    keyPacket: a
  };
};
class id extends ys {
  constructor(e, t, i, n, a, s, o) {
    super(e, t), this.codec = i, this.decoderConfig = n, this.rotation = a, this.flip = s, this.timeResolution = o, this.decoder = null, this.customDecoder = null, this.customDecoderCallSerializer = new Fi(), this.customDecoderQueueSize = 0, this.inputTimestamps = [], this.sampleQueue = [], this.currentPacketIndex = 0, this.raslSkipped = !1, this.alphaDecoder = null, this.alphaHadKeyframe = !1, this.colorQueue = [], this.alphaQueue = [], this.merger = null, this.decodedAlphaChunkCount = 0, this.alphaDecoderQueueSize = 0, this.nullAlphaFrameQueue = [], this.currentAlphaPacketIndex = 0, this.alphaRaslSkipped = !1, this.finalSamples = [], this.mergeAlphaPromises = [], this.flushing = !1, this.frameCopyContext = null;
    const c = nc.find((l) => l.supports(i, n));
    if (c)
      this.customDecoder = new c(), this.customDecoder.codec = i, this.customDecoder.config = n, this.customDecoder.onSample = (l) => {
        if (!(l instanceof ve))
          throw new TypeError("The argument passed to onSample must be a VideoSample.");
        this.finalizeAndEmitSample(l);
      }, this.customDecoder.onError = (l) => {
        t(l);
      }, this.customDecoderCallSerializer.call(() => this.customDecoder.init()).catch((l) => t(l));
    else {
      const l = (d) => {
        if (this.alphaQueue.length > 0) {
          const f = this.alphaQueue.shift();
          y(f !== void 0), this.mergeAlpha(d, f);
        } else
          this.colorQueue.push(d);
      };
      if (Er()) {
        if (i === "avc" && this.decoderConfig.description) {
          const d = Wi(te(this.decoderConfig.description));
          if (d && d.sequenceParameterSets.length > 0) {
            const f = $t(d.sequenceParameterSets[0]);
            f && f.frameMbsOnlyFlag === 0 && (this.decoderConfig = {
              ...this.decoderConfig,
              hardwareAcceleration: "prefer-software"
            });
            let m = !1;
            for (let p = 0; p < d.sequenceParameterSets.length; p++) {
              const h = $t(d.sequenceParameterSets[p]);
              h && h.maxDecFrameBuffering !== 0 && h.bitstreamRestrictionFlag !== 1 && (d.sequenceParameterSets[p] = Ra(h), m = !0);
            }
            m && (this.decoderConfig = {
              ...this.decoderConfig,
              description: Ts(d)
            });
          }
        }
        is(this.decoderConfig.colorSpace) || (this.decoderConfig = {
          ...this.decoderConfig,
          colorSpace: {
            primaries: this.decoderConfig.colorSpace?.primaries ?? "bt709",
            matrix: this.decoderConfig.colorSpace?.matrix ?? "bt709",
            transfer: this.decoderConfig.colorSpace?.transfer ?? "bt709",
            fullRange: this.decoderConfig.colorSpace?.fullRange ?? !1
          }
        });
      }
      const u = new Error("Decoding error").stack;
      this.decoder = new VideoDecoder({
        output: (d) => {
          try {
            l(this.copyFrameIfNeeded(d));
          } catch (f) {
            this.onError(f);
          }
        },
        error: (d) => {
          d.stack = u, this.onError(d);
        }
      }), this.decoder.addEventListener("dequeue", () => {
        this.onDequeue?.();
      }), this.decoder.configure(this.decoderConfig);
    }
  }
  getDecodeQueueSize() {
    return this.customDecoder ? this.customDecoderQueueSize : (y(this.decoder), Math.max(this.decoder.decodeQueueSize, this.alphaDecoder?.decodeQueueSize ?? 0) + this.finalSamples.length);
  }
  decode(e) {
    if (this.codec === "hevc" && this.currentPacketIndex > 0 && !this.raslSkipped) {
      if (this.hasHevcRaslPicture(e.data))
        return;
      this.raslSkipped = !0;
    }
    if (this.customDecoder)
      this.customDecoderQueueSize++, this.customDecoderCallSerializer.call(() => this.customDecoder.decode(e)).catch((t) => this.onError(t)).finally(() => {
        this.customDecoderQueueSize--, this.onDequeue?.();
      });
    else {
      if (y(this.decoder), !yt()) {
        const t = Fd(this.codec, e.data);
        for (let i = 0; i < t; i++)
          qs(this.inputTimestamps, e.timestamp, (n) => n);
      }
      if (Er() && this.currentPacketIndex === 0) {
        const t = this.fixFirstPacketDataForChromium(e.data);
        t && (e = e.clone({ data: t }));
      }
      this.decoder.decode(e.toEncodedVideoChunk()), this.decodeAlphaData(e);
    }
    this.currentPacketIndex++;
  }
  decodeAlphaData(e) {
    if (!e.sideData.alpha) {
      this.pushNullAlphaFrame();
      return;
    }
    if (this.merger || (this.merger = new nd()), !this.alphaDecoder) {
      const i = (a) => {
        if (this.colorQueue.length > 0) {
          const s = this.colorQueue.shift();
          y(s !== void 0), this.mergeAlpha(s, a);
        } else
          this.alphaQueue.push(a);
        for (this.decodedAlphaChunkCount++; this.nullAlphaFrameQueue.length > 0 && this.nullAlphaFrameQueue[0] === this.decodedAlphaChunkCount; )
          if (this.nullAlphaFrameQueue.shift(), this.colorQueue.length > 0) {
            const s = this.colorQueue.shift();
            y(s !== void 0), this.mergeAlpha(s, null);
          } else
            this.alphaQueue.push(null);
        this.alphaDecoderQueueSize--;
      }, n = new Error("Decoding error").stack;
      this.alphaDecoder = new VideoDecoder({
        output: (a) => {
          try {
            i(this.copyFrameIfNeeded(a));
          } catch (s) {
            this.onError(s);
          }
        },
        error: (a) => {
          a.stack = n, this.onError(a);
        }
      }), this.alphaDecoder.addEventListener("dequeue", () => {
        this.onDequeue?.();
      }), this.alphaDecoder.configure({
        ...this.decoderConfig,
        // Alpha is always full range, regardless of what the color track says. The decoder only honors the
        // override if all fields are set tho.
        colorSpace: {
          fullRange: !0,
          // These fields are irrelevant:
          matrix: "bt709",
          primaries: "bt709",
          transfer: "bt709"
        }
      });
    }
    const t = Li(this.codec, this.decoderConfig, e.sideData.alpha);
    if (this.alphaHadKeyframe || (this.alphaHadKeyframe = t === "key"), this.alphaHadKeyframe) {
      if (this.codec === "hevc" && this.currentAlphaPacketIndex > 0 && !this.alphaRaslSkipped) {
        if (this.hasHevcRaslPicture(e.sideData.alpha)) {
          this.pushNullAlphaFrame();
          return;
        }
        this.alphaRaslSkipped = !0;
      }
      if (Er() && this.currentAlphaPacketIndex === 0) {
        const i = this.fixFirstPacketDataForChromium(e.sideData.alpha);
        i && (e = e.clone({
          sideData: {
            ...e.sideData,
            alpha: i
          }
        }));
      }
      this.currentAlphaPacketIndex++, this.alphaDecoder.decode(e.alphaToEncodedVideoChunk(t ?? e.type)), this.alphaDecoderQueueSize++;
    } else
      this.pushNullAlphaFrame();
  }
  fixFirstPacketDataForChromium(e) {
    if (this.codec === "avc") {
      const t = [];
      let i = !1;
      for (const n of dc(e, this.decoderConfig)) {
        const a = $r(e[n.offset]);
        if (i ||= a >= 1 && a <= 5, a === we.AUD) {
          if (i)
            break;
          t.length = 0;
        }
        a >= 20 && a <= 31 || t.push(e.subarray(n.offset, n.offset + n.length));
      }
      if (!this.decoderConfig.description)
        for (let n = 0; n < t.length; n++) {
          const a = t[n];
          if ($r(a[0]) !== we.SPS)
            continue;
          const s = $t(a);
          s && s.maxDecFrameBuffering !== 0 && s.bitstreamRestrictionFlag !== 1 && (t[n] = Ra(s));
        }
      return bd(t, this.decoderConfig);
    } else return this.codec === "hevc" ? vd(e, this.decoderConfig) : null;
  }
  pushNullAlphaFrame() {
    this.alphaDecoderQueueSize === 0 ? this.alphaQueue.push(null) : this.nullAlphaFrameQueue.push(this.decodedAlphaChunkCount + this.alphaDecoderQueueSize);
  }
  /**
   * If we're using HEVC, we need to make sure to skip any RASL slices that follow a non-IDR key frame such as
   * CRA_NUT. This is because RASL slices cannot be decoded without data before the CRA_NUT. Browsers behave
   * differently here: Chromium drops the packets, Safari throws a decoder error. Either way, it's not good
   * and causes bugs upstream. So, let's take the dropping into our own hands.
   */
  hasHevcRaslPicture(e) {
    for (const t of Ci(e, this.decoderConfig)) {
      const i = ni(e[t.offset]);
      if (i === oe.RASL_N || i === oe.RASL_R)
        return !0;
    }
    return !1;
  }
  /** Handler for the WebCodecs VideoDecoder for ironing out browser differences. */
  sampleHandler(e) {
    if (yt()) {
      if (this.sampleQueue.length > 0 && e.timestamp >= se(this.sampleQueue).timestamp) {
        for (const t of this.sampleQueue)
          this.finalizeAndEmitSample(t);
        this.sampleQueue.length = 0;
      }
      qs(this.sampleQueue, e, (t) => t.timestamp);
    } else {
      const t = this.inputTimestamps.shift();
      y(t !== void 0), e.setTimestamp(t), this.finalizeAndEmitSample(e);
    }
  }
  finalizeAndEmitSample(e) {
    e.setTimestamp(Math.round(e.timestamp * this.timeResolution) / this.timeResolution), e.setDuration(Math.round(e.duration * this.timeResolution) / this.timeResolution), e.setRotation(this.rotation), e.setFlip(this.flip), this.onSample(e);
  }
  async mergeAlpha(e, t) {
    const i = ae();
    this.mergeAlphaPromises.push(i.promise);
    const n = { sample: null };
    this.finalSamples.push(n);
    try {
      if (!t)
        n.sample = new ve(e);
      else {
        y(this.merger);
        const a = await this.merger.merge(e, t);
        n.sample = new ve(a);
      }
      for (; this.finalSamples.length > 0 && this.finalSamples[0].sample !== null; ) {
        const a = this.finalSamples.shift();
        this.sampleHandler(a.sample);
      }
    } catch (a) {
      for (An(this.finalSamples, n); this.finalSamples.length > 0 && this.finalSamples[0].sample !== null; )
        this.finalSamples.shift().sample.close();
      this.onError(a);
    } finally {
      An(this.mergeAlphaPromises, i.promise), i.resolve();
    }
  }
  /**
   * This is a workaround for https://issues.chromium.org/issues/579043455. It circumvents the problem by instantly
   * drawing a frame to a new region of GPU memory (a canvas), which we know for certain won't get fucked up by
   * other draws.
   * Also see: https://github.com/Vanilagy/mediabunny/issues/573
   */
  copyFrameIfNeeded(e) {
    if (!Er() || !fl())
      return e;
    const t = e.visibleRect, i = t.width, n = t.height;
    if (!this.frameCopyContext) {
      let o;
      if (typeof OffscreenCanvas < "u" ? o = new OffscreenCanvas(i, n).getContext("2d", { alpha: !1 }) : o = document.createElement("canvas").getContext("2d", { alpha: !1 }), !o)
        throw new Error("The '2d' canvas context is required to decode video on Chromium for Android.");
      this.frameCopyContext = o;
    }
    const a = this.frameCopyContext.canvas;
    (a.width !== i || a.height !== n) && (a.width = i, a.height = n), this.frameCopyContext.drawImage(e, 0, 0, i, n), this.flushing && this.frameCopyContext.getImageData(0, 0, 1, 1);
    const s = new VideoFrame(a, {
      timestamp: e.timestamp,
      duration: e.duration ?? void 0,
      displayWidth: e.displayWidth,
      displayHeight: e.displayHeight
    });
    return e.close(), s;
  }
  async flush() {
    if (this.customDecoder ? await this.customDecoderCallSerializer.call(() => this.customDecoder.flush()) : (y(this.decoder), this.flushing = !0, await Promise.all([
      this.decoder.flush(),
      this.alphaDecoder?.flush()
    ]), this.flushing = !1, await Promise.all(this.mergeAlphaPromises), this.inputTimestamps.length = 0, this.colorQueue.forEach((e) => e.close()), this.colorQueue.length = 0, this.alphaQueue.forEach((e) => e?.close()), this.alphaQueue.length = 0, this.alphaHadKeyframe = !1, this.decodedAlphaChunkCount = 0, this.alphaDecoderQueueSize = 0, this.nullAlphaFrameQueue.length = 0, this.currentAlphaPacketIndex = 0, this.alphaRaslSkipped = !1), yt()) {
      for (const e of this.sampleQueue)
        this.finalizeAndEmitSample(e);
      this.sampleQueue.length = 0;
    }
    this.currentPacketIndex = 0, this.raslSkipped = !1;
  }
  close() {
    this.customDecoder ? this.customDecoderCallSerializer.call(() => this.customDecoder.close()).catch((e) => this.onError(e)) : (y(this.decoder), this.decoder.state !== "closed" && this.decoder.close(), this.alphaDecoder && this.alphaDecoder.state !== "closed" && this.alphaDecoder.close(), this.colorQueue.forEach((e) => e.close()), this.colorQueue.length = 0, this.alphaQueue.forEach((e) => e?.close()), this.alphaQueue.length = 0, this.merger?.close());
    for (const e of this.sampleQueue)
      e.close();
    this.sampleQueue.length = 0;
  }
}
class nd {
  constructor() {
    this.workers = [], this.nextWorkerIndex = 0, this.pendingRequests = /* @__PURE__ */ new Map(), this.nextRequestId = 0;
  }
  merge(e, t) {
    if (this.workers.length === 0) {
      const s = me(navigator.hardwareConcurrency, 1, 4);
      for (let o = 0; o < s; o++) {
        const c = fo("color-alpha-merger", sd);
        c.addEventListener("message", (l) => {
          const u = l.data, d = this.pendingRequests.get(u.id);
          if (!d) {
            "frame" in u && u.frame.close();
            return;
          }
          this.pendingRequests.delete(u.id), "error" in u ? d.reject(new Error(u.error)) : d.resolve(u.frame);
        }), c.addEventListener("error", (l) => {
          const u = new Error(l.message || "Color/alpha merge worker error.");
          for (const d of this.pendingRequests.values())
            d.reject(u);
          this.pendingRequests.clear();
        }), this.workers.push(c);
      }
    }
    const i = this.nextRequestId++, n = ae();
    this.pendingRequests.set(i, n);
    const a = this.workers[this.nextWorkerIndex];
    return this.nextWorkerIndex = (this.nextWorkerIndex + 1) % this.workers.length, a.postMessage({ id: i, color: e, alpha: t }, { transfer: [e, t] }), n.promise;
  }
  close() {
    for (const t of this.workers)
      t.terminate();
    this.workers.length = 0;
    const e = new Error("Color/alpha merger closed.");
    for (const t of this.pendingRequests.values())
      t.reject(e);
    this.pendingRequests.clear();
  }
}
const sd = () => {
  let r = null, e = null, t = Promise.resolve();
  self.addEventListener("message", (c) => {
    const { id: l, color: u, alpha: d } = c.data;
    t = t.then(async () => {
      try {
        const f = await i(u, d);
        self.postMessage({ id: l, frame: f }, { transfer: [f] });
      } catch (f) {
        self.postMessage({ id: l, error: f.message });
      } finally {
        u.close(), d.close();
      }
    });
  });
  const i = async (c, l) => {
    const u = c.format, d = l.format;
    if (!u || !d)
      throw new Error("CPU color/alpha merging requires a known VideoFrame format.");
    const f = u.includes("P10"), m = u.includes("P12"), p = d.includes("P10"), h = d.includes("P12");
    if (p !== f || h !== m)
      throw new Error(`CPU color/alpha merging requires the alpha frame to have the same bit depth as the color frame (color: '${u}', alpha: '${d}').`);
    if (u === "RGBX" || u === "RGBA" || u === "BGRX" || u === "BGRA")
      return await n(c, l, u);
    if (u === "I420" || u === "I420P10" || u === "I420P12" || u === "I422" || u === "I422P10" || u === "I422P12" || u === "I444" || u === "I444P10" || u === "I444P12")
      return await a(c, l, u);
    if (u === "NV12")
      return await s(c, l);
    throw new Error(`CPU color/alpha merging does not support format '${u}'.`);
  }, n = async (c, l, u) => {
    const d = c.visibleRect?.width ?? c.codedWidth, f = c.visibleRect?.height ?? c.codedHeight, m = d * f, p = new Uint8Array(m * 4);
    await c.copyTo(p);
    const h = await o(l, d, f, 1);
    for (let S = 0, x = 3; S < m; S++, x += 4)
      p[x] = h[S];
    const w = {
      format: u === "RGBX" || u === "RGBA" ? "RGBA" : "BGRA",
      codedWidth: d,
      codedHeight: f,
      displayWidth: c.displayWidth,
      displayHeight: c.displayHeight,
      colorSpace: c.colorSpace.toJSON(),
      timestamp: c.timestamp,
      duration: c.duration ?? void 0,
      transfer: [p.buffer]
    };
    return new VideoFrame(p, w);
  }, a = async (c, l, u) => {
    const d = c.visibleRect?.width ?? c.codedWidth, f = c.visibleRect?.height ?? c.codedHeight, m = u.includes("P10"), p = u.includes("P12"), h = m || p ? 2 : 1;
    let g, w;
    u.startsWith("I420") ? (g = Math.ceil(d / 2), w = Math.ceil(f / 2)) : u.startsWith("I422") ? (g = Math.ceil(d / 2), w = f) : (g = d, w = f);
    const S = d * f, x = g * w, C = S * h, b = x * h, k = S * h, P = C + 2 * b + k, _ = new Uint8Array(P);
    await c.copyTo(_);
    const E = await o(l, d, f, h), v = C + 2 * b;
    _.set(E, v);
    const B = {
      format: u.slice(0, 4) + "A" + u.slice(4),
      codedWidth: d,
      codedHeight: f,
      displayWidth: c.displayWidth,
      displayHeight: c.displayHeight,
      colorSpace: c.colorSpace.toJSON(),
      timestamp: c.timestamp,
      duration: c.duration ?? void 0,
      transfer: [_.buffer]
    };
    return new VideoFrame(_, B);
  }, s = async (c, l) => {
    const u = c.visibleRect?.width ?? c.codedWidth, d = c.visibleRect?.height ?? c.codedHeight, f = u * d, m = Math.ceil(u / 2), p = Math.ceil(d / 2), h = m * p, g = c.allocationSize();
    (!e || e.byteLength !== g) && (e = new Uint8Array(g)), await c.copyTo(e);
    const w = new Uint8Array(f + 2 * h + f);
    w.set(e.subarray(0, f), 0);
    const S = f, x = f + h, C = f;
    for (let P = 0; P < h; P++)
      w[S + P] = e[C + P * 2], w[x + P] = e[C + P * 2 + 1];
    const b = await o(l, u, d, 1);
    w.set(b, f + 2 * h);
    const k = {
      format: "I420A",
      codedWidth: u,
      codedHeight: d,
      displayWidth: c.displayWidth,
      displayHeight: c.displayHeight,
      colorSpace: c.colorSpace.toJSON(),
      timestamp: c.timestamp,
      duration: c.duration ?? void 0,
      transfer: [w.buffer]
    };
    return new VideoFrame(w, k);
  }, o = async (c, l, u, d) => {
    const f = c.allocationSize();
    (!r || r.byteLength !== f) && (r = new Uint8Array(f)), await c.copyTo(r);
    const m = c.format;
    if (m === "RGBA" || m === "BGRA" || m === "RGBX" || m === "BGRX") {
      const p = m === "RGBA" || m === "RGBX" ? 0 : 2, h = l * u;
      for (let g = 0; g < h; g++)
        r[g] = r[g * 4 + p];
      return r.subarray(0, h);
    } else {
      const p = r.subarray(0, l * u * d);
      if (c.colorSpace.fullRange === !1) {
        const h = m.includes("P12") ? 12 : m.includes("P10") ? 10 : 8, g = 16 << h - 8, w = 235 << h - 8, S = (1 << h) - 1, x = d === 2 ? new Uint16Array(p.buffer, 0, l * u) : p;
        for (let C = 0; C < x.length; C++) {
          const b = Math.round((x[C] - g) * S / (w - g));
          x[C] = Math.min(Math.max(b, 0), S);
        }
      }
      return p;
    }
  };
}, ad = (r) => {
  if (!r || typeof r != "object")
    throw new TypeError("decoderOptions must be an object.");
  if (r.hardwareAcceleration !== void 0 && !["no-preference", "prefer-hardware", "prefer-software"].includes(r.hardwareAcceleration))
    throw new TypeError("decoderOptions.hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
  if (r.optimizeForLatency !== void 0 && typeof r.optimizeForLatency != "boolean")
    throw new TypeError("decoderOptions.optimizeForLatency, when provided, must be a boolean.");
};
class Ea extends cc {
  /** Creates a new {@link VideoSampleSink} for the given {@link InputVideoTrack}. */
  constructor(e, t = {}) {
    if (!(e instanceof ws))
      throw new TypeError("videoTrack must be an InputVideoTrack.");
    ad(t), super(), this._track = e, this._decoderOptions = t;
  }
  /** @internal */
  async _createDecoder(e, t) {
    if (!await this._track.canDecode())
      throw typeof VideoDecoder > "u" ? new Error(Xr("VideoDecoder")) : new Error("This video track cannot be decoded in this environment. Make sure to check decodability before using a track.");
    const i = await this._track.getCodec(), n = await this._track.getRotation(), a = await this._track.getFlip();
    let s = await this._track.getDecoderConfig();
    const o = await this._track.getTimeResolution();
    return y(i && s), s = {
      ...s,
      hardwareAcceleration: this._decoderOptions.hardwareAcceleration,
      optimizeForLatency: this._decoderOptions.optimizeForLatency
    }, new id(e, t, i, s, n, a, o);
  }
  /** @internal */
  _createPacketSink() {
    return new Et(this._track);
  }
  /** @internal */
  async _getPreRollDuration() {
    return 0;
  }
  /**
   * Retrieves the video sample (frame) corresponding to the given timestamp, in seconds. More specifically, returns
   * the last video sample (in presentation order) with a start timestamp less than or equal to the given timestamp.
   * Returns null if the timestamp is before the track's first timestamp.
   *
   * @param timestamp - The timestamp used for retrieval, in seconds.
   * @param options - Options used for the underlying packet retrieval.
   */
  async getSample(e, t = {}) {
    jt(e);
    for await (const i of this.mediaSamplesAtTimestamps([e], t))
      return i;
    throw new Error("Internal error: Iterator returned nothing.");
  }
  /**
   * Creates an async iterator that yields the video samples (frames) of this track in presentation order. This method
   * will intelligently pre-decode a few frames ahead to enable fast iteration.
   *
   * @param startTimestamp - The timestamp in seconds at which to start yielding samples (inclusive).
   * @param endTimestamp - The timestamp in seconds at which to stop yielding samples (exclusive).
   * @param options - Options used for the underlying packet retrieval.
   */
  samples(e, t, i = {}) {
    return this.mediaSamplesInRange(e, t, i);
  }
  /**
   * Creates an async iterator that yields a video sample (frame) for each timestamp in the argument. This method
   * uses an optimized decoding pipeline if these timestamps are monotonically sorted, decoding each packet at most
   * once, and is therefore more efficient than manually getting the sample for every timestamp. The iterator may
   * yield null if no frame is available for a given timestamp.
   *
   * This method is good for sparse access of media data. If you want primarily sequential media access, prefer
   * {@link VideoSampleSink.samples} instead.
   *
   * @param timestamps - An iterable or async iterable of timestamps in seconds.
   * @param options - Options used for the underlying packet retrieval.
   */
  samplesAtTimestamps(e, t = {}) {
    return this.mediaSamplesAtTimestamps(e, t);
  }
}
class od extends ys {
  constructor(e, t, i, n) {
    super(e, t), this.decoder = null, this.customDecoder = null, this.customDecoderCallSerializer = new Fi(), this.customDecoderQueueSize = 0, this.currentTimestamp = null, this.expectedFirstTimestamp = null, this.timestampOffset = 0, this.packetsSinceFlush = 0, this.inputTimestampShift = 0, this.referencePacketIndex = i === "vorbis" ? 1 : 0;
    const a = i === "opus" && n.description ? Hi(te(n.description)).preSkip / zt : 0, s = (c) => {
      if (c.numberOfFrames === 0) {
        c.close();
        return;
      }
      let l = c.timestamp;
      this.expectedFirstTimestamp !== null && this.currentTimestamp === null && (this.timestampOffset = this.expectedFirstTimestamp + a - l), l += this.timestampOffset, (this.currentTimestamp === null || Math.abs(l - this.currentTimestamp) >= c.duration) && (this.currentTimestamp = l);
      const u = this.currentTimestamp;
      this.currentTimestamp += c.duration;
      const d = n.sampleRate;
      c.setTimestamp(Math.round(u * d) / d), e(c);
    }, o = sc.find((c) => c.supports(i, n));
    if (o)
      this.customDecoder = new o(), this.customDecoder.codec = i, this.customDecoder.config = n, this.customDecoder.onSample = (c) => {
        if (!(c instanceof Ce))
          throw new TypeError("The argument passed to onSample must be an AudioSample.");
        s(c);
      }, this.customDecoder.onError = (c) => {
        t(c);
      }, this.customDecoderCallSerializer.call(() => this.customDecoder.init()).catch((c) => t(c));
    else {
      const c = new Error("Decoding error").stack;
      this.decoder = new AudioDecoder({
        output: (l) => {
          try {
            s(new Ce(l));
          } catch (u) {
            this.onError(u);
          }
        },
        error: (l) => {
          l.stack = c, this.onError(l);
        }
      }), this.decoder.addEventListener("dequeue", () => {
        this.onDequeue?.();
      }), this.decoder.configure(n);
    }
  }
  getDecodeQueueSize() {
    return this.customDecoder ? this.customDecoderQueueSize : (y(this.decoder), this.decoder.decodeQueueSize);
  }
  decode(e) {
    if (this.customDecoder)
      this.customDecoderQueueSize++, this.customDecoderCallSerializer.call(() => this.customDecoder.decode(e)).catch((t) => this.onError(t)).finally(() => {
        this.customDecoderQueueSize--, this.onDequeue?.();
      });
    else {
      y(this.decoder), this.packetsSinceFlush === 0 && (this.inputTimestampShift = -e.timestamp), this.packetsSinceFlush === this.referencePacketIndex && (this.expectedFirstTimestamp = e.timestamp), this.packetsSinceFlush++;
      const t = e.clone({ timestamp: e.timestamp + this.inputTimestampShift });
      this.decoder.decode(t.toEncodedAudioChunk());
    }
  }
  async flush() {
    this.customDecoder ? await this.customDecoderCallSerializer.call(() => this.customDecoder.flush()) : (y(this.decoder), await this.decoder.flush()), this.currentTimestamp = null, this.expectedFirstTimestamp = null, this.packetsSinceFlush = 0, this.inputTimestampShift = 0, this.timestampOffset = 0;
  }
  close() {
    this.customDecoder ? this.customDecoderCallSerializer.call(() => this.customDecoder.close()).catch((e) => this.onError(e)) : (y(this.decoder), this.decoder.state !== "closed" && this.decoder.close());
  }
}
class cd extends ys {
  constructor(e, t, i) {
    super(e, t), this.decoderConfig = i, this.currentTimestamp = null, y(Te.includes(i.codec)), this.codec = i.codec;
    const { dataType: n, sampleSize: a, littleEndian: s } = Le(this.codec);
    switch (this.inputSampleSize = a, a) {
      case 1:
        n === "unsigned" ? this.readInputValue = (o, c) => o.getUint8(c) - 2 ** 7 : n === "signed" ? this.readInputValue = (o, c) => o.getInt8(c) : n === "ulaw" ? this.readInputValue = (o, c) => ed(o.getUint8(c)) : n === "alaw" ? this.readInputValue = (o, c) => rd(o.getUint8(c)) : y(!1);
        break;
      case 2:
        n === "unsigned" ? this.readInputValue = (o, c) => o.getUint16(c, s) - 2 ** 15 : n === "signed" ? this.readInputValue = (o, c) => o.getInt16(c, s) : y(!1);
        break;
      case 3:
        n === "unsigned" ? this.readInputValue = (o, c) => Bi(o, c, s) - 2 ** 23 : n === "signed" ? this.readInputValue = (o, c) => nl(o, c, s) : y(!1);
        break;
      case 4:
        n === "unsigned" ? this.readInputValue = (o, c) => o.getUint32(c, s) - 2 ** 31 : n === "signed" ? this.readInputValue = (o, c) => o.getInt32(c, s) : n === "float" ? this.readInputValue = (o, c) => o.getFloat32(c, s) : y(!1);
        break;
      case 8:
        n === "float" ? this.readInputValue = (o, c) => o.getFloat64(c, s) : y(!1);
        break;
      default:
        ye(a), y(!1);
    }
    switch (a) {
      case 1:
        n === "ulaw" || n === "alaw" ? (this.outputSampleSize = 2, this.outputFormat = "s16", this.writeOutputValue = (o, c, l) => o.setInt16(c, l, !0)) : (this.outputSampleSize = 1, this.outputFormat = "u8", this.writeOutputValue = (o, c, l) => o.setUint8(c, l + 2 ** 7));
        break;
      case 2:
        this.outputSampleSize = 2, this.outputFormat = "s16", this.writeOutputValue = (o, c, l) => o.setInt16(c, l, !0);
        break;
      case 3:
        this.outputSampleSize = 4, this.outputFormat = "s32", this.writeOutputValue = (o, c, l) => o.setInt32(c, l << 8, !0);
        break;
      case 4:
        this.outputSampleSize = 4, n === "float" ? (this.outputFormat = "f32", this.writeOutputValue = (o, c, l) => o.setFloat32(c, l, !0)) : (this.outputFormat = "s32", this.writeOutputValue = (o, c, l) => o.setInt32(c, l, !0));
        break;
      case 8:
        this.outputSampleSize = 4, this.outputFormat = "f32", this.writeOutputValue = (o, c, l) => o.setFloat32(c, l, !0);
        break;
      default:
        ye(a), y(!1);
    }
  }
  getDecodeQueueSize() {
    return 0;
  }
  decode(e) {
    const t = Y(e.data), i = Math.floor(e.byteLength / this.decoderConfig.numberOfChannels / this.inputSampleSize);
    if (i === 0)
      return;
    const n = i * this.decoderConfig.numberOfChannels * this.outputSampleSize, a = new ArrayBuffer(n), s = new DataView(a);
    for (let d = 0; d < i * this.decoderConfig.numberOfChannels; d++) {
      const f = d * this.inputSampleSize, m = d * this.outputSampleSize, p = this.readInputValue(t, f);
      this.writeOutputValue(s, m, p);
    }
    const o = i / this.decoderConfig.sampleRate;
    (this.currentTimestamp === null || Math.abs(e.timestamp - this.currentTimestamp) >= o) && (this.currentTimestamp = e.timestamp);
    const c = this.currentTimestamp;
    this.currentTimestamp += o;
    const l = this.decoderConfig.sampleRate, u = new Ce({
      format: this.outputFormat,
      data: a,
      numberOfChannels: this.decoderConfig.numberOfChannels,
      sampleRate: l,
      numberOfFrames: i,
      timestamp: fr(c, l),
      _doNotCopy: !0
    });
    this.onSample(u);
  }
  async flush() {
    this.currentTimestamp = null;
  }
  close() {
  }
}
class ld extends cc {
  /** Creates a new {@link AudioSampleSink} for the given {@link InputAudioTrack}. */
  constructor(e) {
    if (!(e instanceof bs))
      throw new TypeError("audioTrack must be an InputAudioTrack.");
    super(), this._track = e;
  }
  /** @internal */
  async _createDecoder(e, t) {
    if (!await this._track.canDecode())
      throw typeof AudioDecoder > "u" ? new Error(Xr("AudioDecoder")) : new Error("This audio track cannot be decoded in this environment. Make sure to check decodability before using a track.");
    const i = await this._track.getCodec(), n = await this._track.getDecoderConfig();
    return y(i && n), Te.includes(n.codec) ? new cd(e, t, n) : new od(e, t, i, n);
  }
  /** @internal */
  _createPacketSink() {
    return new Et(this._track);
  }
  /** @internal */
  async _getPreRollDuration() {
    const e = await this._track.getPreRollDuration();
    return y(e !== null), e;
  }
  /**
   * Retrieves the audio sample corresponding to the given timestamp, in seconds. More specifically, returns
   * the last audio sample (in presentation order) with a start timestamp less than or equal to the given timestamp.
   * Returns null if the timestamp is before the track's first timestamp.
   *
   * @param timestamp - The timestamp used for retrieval, in seconds.
   * @param options - Options used for the underlying packet retrieval.
   */
  async getSample(e, t = {}) {
    jt(e);
    for await (const i of this.mediaSamplesAtTimestamps([e], t))
      return i;
    throw new Error("Internal error: Iterator returned nothing.");
  }
  /**
   * Creates an async iterator that yields the audio samples of this track in presentation order. This method
   * will intelligently pre-decode a few samples ahead to enable fast iteration.
   *
   * @param startTimestamp - The timestamp in seconds at which to start yielding samples (inclusive).
   * @param endTimestamp - The timestamp in seconds at which to stop yielding samples (exclusive).
   * @param options - Options used for the underlying packet retrieval.
   */
  samples(e, t, i = {}) {
    return this.mediaSamplesInRange(e, t, i);
  }
  /**
   * Creates an async iterator that yields an audio sample for each timestamp in the argument. This method
   * uses an optimized decoding pipeline if these timestamps are monotonically sorted, decoding each packet at most
   * once, and is therefore more efficient than manually getting the sample for every timestamp. The iterator may
   * yield null if no sample is available for a given timestamp.
   *
   * This method is good for sparse access of media data. If you want primarily sequential media access, prefer
   * {@link AudioSampleSink.samples} instead.
   *
   * @param timestamps - An iterable or async iterable of timestamps in seconds.
   * @param options - Options used for the underlying packet retrieval.
   */
  samplesAtTimestamps(e, t = {}) {
    return this.mediaSamplesAtTimestamps(e, t);
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
class ti {
  /** @internal */
  constructor(e, t) {
    this.input = e, this._backing = t;
  }
  /** Returns true if and only if this track is a video track. */
  isVideoTrack() {
    return this instanceof ws;
  }
  /** Returns true if and only if this track is an audio track. */
  isAudioTrack() {
    return this instanceof bs;
  }
  /**
   * The unique ID of this track in the input file, which is its 1-based index in the list of tracks returned by
   * {@link Input.getTracks}.
   */
  get id() {
    const e = this.input._trackBackingsCache;
    y(e);
    const t = e.indexOf(this._backing);
    return y(t !== -1), t + 1;
  }
  /**
   * The 1-based index of this track among all tracks of the same type in the input file. For example, the first
   * video track has number 1, the second video track has number 2, and so on. The index refers to the order in
   * which the tracks are returned by {@link Input.getTracks}.
   */
  get number() {
    return this._backing.getNumber();
  }
  /**
   * Returns the identifier of the codec used internally by the container. It is not homogenized by Mediabunny
   * and depends entirely on the container format.
   *
   * This method can be used to determine the codec of a track in case Mediabunny doesn't know that codec.
   *
   * - For ISOBMFF files, this resolves to the name of the Sample Description Box (e.g. `'avc1'`).
   * - For Matroska files, this resolves to the value of the `CodecID` element.
   * - For WAVE files, this resolves to the value of the format tag in the `'fmt '` chunk.
   * - For ADTS files, this resolves to the `MPEG-4 Audio Object Type`.
   * - For MPEG-TS files, this resolves to the `streamType` value from the Program Map Table.
   * - In all other cases, this resolves to `null`.
   */
  async getInternalCodecId() {
    return this._backing.getInternalCodecId();
  }
  /**
   * See {@link InputTrack.getInternalCodecId}.
   * @deprecated Use {@link InputTrack.getInternalCodecId} instead.
   */
  get internalCodecId() {
    return le(this._backing.getInternalCodecId(), "internalCodecId", "getInternalCodecId");
  }
  /**
   * Returns the ISO 639-2/T language code for this track. If the language is unknown, this resolves to `'und'`
   * (undetermined).
   */
  async getLanguageCode() {
    return this._backing.getLanguageCode();
  }
  /**
   * The ISO 639-2/T language code for this track. If the language is unknown, this field is `'und'` (undetermined).
   * @deprecated Use {@link InputTrack.getLanguageCode} instead.
   */
  get languageCode() {
    return le(this._backing.getLanguageCode(), "languageCode", "getLanguageCode");
  }
  /** Returns the user-defined name for this track. */
  async getName() {
    return this._backing.getName();
  }
  /**
   * A user-defined name for this track.
   * @deprecated Use {@link InputTrack.getName} instead.
   */
  get name() {
    return le(this._backing.getName(), "name", "getName");
  }
  /**
   * Returns a positive number x such that all timestamps and durations of all packets of this track are
   * integer multiples of 1/x.
   */
  async getTimeResolution() {
    return this._backing.getTimeResolution();
  }
  /**
   * A positive number x such that all timestamps and durations of all packets of this track are
   * integer multiples of 1/x.
   * @deprecated Use {@link InputTrack.getTimeResolution} instead.
   */
  get timeResolution() {
    return le(this._backing.getTimeResolution(), "timeResolution", "getTimeResolution");
  }
  /**
   * Returns whether the timestamps of this track are relative to the Unix epoch (January 1, 1970 00:00:00 UTC).
   * When `true`, each timestamp maps to a definitive point in time.
   */
  async isRelativeToUnixEpoch() {
    return this._backing.isRelativeToUnixEpoch();
  }
  /**
   * Returns the Unix time (in seconds since January 1, 1970 00:00:00 UTC) that the given track timestamp (in seconds)
   * maps to, or `null` if there is no such mapping. This provides a piecewise-continuous mapping from this track's
   * timestamp space into wall-clock time. Such mapping exists, for example, for HLS playlists with
   * `#EXT-X-PROGRAM-DATE-TIME` tags present.
   *
   * This mapping can be available even when {@link InputTrack.isRelativeToUnixEpoch} is `false`, for example for HLS
   * streams with program date time information but with {@link HlsInputFormatOptions.offsetTimestampsByDateTime}
   * set to `false`.
   */
  async getUnixTimeForTimestamp(e) {
    return this._backing.getUnixTimeForTimestamp(e);
  }
  /**
   * Whether the track's timestamps can be mapped to Unix wall clock time via
   * {@link InputTrack.getUnixTimeForTimestamp}.
   */
  async hasUnixTimeMapping() {
    return await this._backing.getUnixTimeForTimestamp(await this.getFirstTimestamp()) !== null;
  }
  /** Returns the track's disposition, i.e. information about its intended usage. */
  async getDisposition() {
    return this._backing.getDisposition();
  }
  /**
   * The track's disposition, i.e. information about its intended usage.
   * @deprecated Use {@link InputTrack.getDisposition} instead.
   */
  get disposition() {
    return le(this._backing.getDisposition(), "disposition", "getDisposition");
  }
  /**
   * Returns the peak bitrate of the track in bits per second, as specified in the track's metadata. This might not
   * match the actual media data's bitrate.
   */
  async getBitrate() {
    return this._backing.getBitrate();
  }
  /**
   * Returns the average bitrate of the track in bits per second, as specified in the track's metadata. This might
   * not match the actual media data's bitrate.
   */
  async getAverageBitrate() {
    return this._backing.getAverageBitrate();
  }
  /**
   * Returns the start timestamp of the first packet of this track, in seconds. While often near zero, this value
   * may be positive or even negative. A negative starting timestamp means the track's timing has been offset. Samples
   * with a negative timestamp should not be presented.
   *
   * Returns 0 if the track has no packets. Use {@link InputTrack.getFirstTimestampOrNull} to have it
   * return `null` instead.
   */
  async getFirstTimestamp() {
    return await this.getFirstTimestampOrNull() ?? 0;
  }
  /**
   * Like {@link InputTrack.getFirstTimestamp}, but returns `null` when the track has no packets.
   */
  async getFirstTimestampOrNull() {
    return (await this._backing.getFirstPacket({ metadataOnly: !0 }))?.timestamp ?? null;
  }
  /**
   * Returns the end timestamp of the last packet of this track, in seconds.
   *
   * By default, when the underlying media is live, this method will only resolve once the live stream ends. If you
   * want to query the current end timestamp of the stream, set {@link PacketRetrievalOptions.skipLiveWait} to `true`
   * in the options.
   *
   * Returns 0 if the track has no packets. Use {@link InputTrack.computeDurationOrNull} to have it
   * return `null` instead.
   */
  async computeDuration(e) {
    return await this.computeDurationOrNull(e) ?? 0;
  }
  /**
   * Like {@link InputTrack.computeDuration}, but returns `null` when the track has no packets.
   */
  async computeDurationOrNull(e) {
    const t = await this._backing.getPacket(1 / 0, { metadataOnly: !0, ...e });
    return t ? fr(t.timestamp + t.duration, await this.getTimeResolution()) : null;
  }
  /**
   * Gets the duration (end timestamp) in seconds of this track from metadata stored in the file. This value may be
   * approximate or diverge from the actual, precise duration returned by `.computeDuration()`, but compared to that
   * method, this method is cheaper. When the duration cannot be determined from the file metadata, `null`
   * is returned.
   *
   * By default, when the underlying media is live, this method will only resolve once the live stream
   * ends. If you want to query the current duration of the media, set
   * {@link DurationMetadataRequestOptions.skipLiveWait} to `true` in the options.
   */
  async getDurationFromMetadata(e = {}) {
    return this._backing.getDurationFromMetadata(e);
  }
  /**
   * Computes aggregate packet statistics for this track, such as average packet rate or bitrate.
   *
   * @param targetPacketCount - This optional parameter sets a target for how many packets this method must have
   * looked at before it can return early; this means, you can use it to aggregate only a subset (prefix) of all
   * packets. This is very useful for getting a great estimate of video frame rate without having to scan through the
   * entire file.
   *
   * By default, when the underlying media is live and `targetPacketCount` is not set, this method will only resolve
   * once the live stream ends. If you want to query the current packet statistics of the stream, set
   * {@link PacketRetrievalOptions.skipLiveWait} to `true` in the options.
   */
  async computePacketStats(e = 1 / 0, t) {
    const i = new Et(this);
    let n = 1 / 0, a = -1 / 0, s = 0, o = 0;
    for await (const l of i.packets(void 0, void 0, { metadataOnly: !0, ...t })) {
      if (s >= e && l.timestamp >= a && a > n)
        break;
      n = Math.min(n, l.timestamp), a = Math.max(a, l.timestamp + l.duration), s++, o += l.byteLength;
    }
    const c = a - n;
    return {
      packetCount: s,
      averagePacketRate: s > 0 ? Number((s / c).toPrecision(16)) : 0,
      averageBitrate: o > 0 ? Number((8 * o / c).toPrecision(16)) : 0
    };
  }
  /**
   * Whether or not this track is currently live, meaning the media's end is still unknown.
   *
   * The value returned by this method may change over time as the track stops being live. To keep track of the
   * track's live status, poll this method at the track's refresh interval
   * via {@link InputTrack.getLiveRefreshInterval}.
   */
  async isLive() {
    return await this._backing.getLiveRefreshInterval() !== null;
  }
  /**
   * Returns the track's live refresh interval in seconds, or `null` if the track is not live. This interval describes
   * the time it takes, on average, for new live media data to become available.
   */
  async getLiveRefreshInterval() {
    return this._backing.getLiveRefreshInterval();
  }
  /**
   * Returns `true` if this track can be paired with the given track. Two tracks being pairable means they can be
   * presented (displayed) together.
   *
   * Returns `false` if `other` equals `this`.
   */
  canBePairedWith(e) {
    if (!(e instanceof ti))
      throw new TypeError("other must be an InputTrack.");
    return this.input !== e.input || this === e ? !1 : (this._backing.getPairingMask() & e._backing.getPairingMask()) !== 0n;
  }
  /**
   * Gets the list of other tracks that can be paired with this track. An optional query can be provided to narrow
   * down the results.
   */
  async getPairableTracks(e) {
    return this.input.getTracks(Ht({
      filter: (t) => t.canBePairedWith(this)
    }, e));
  }
  /**
   * Gets the list of other video tracks that can be paired with this track. An optional query can be provided to
   * narrow down the results.
   */
  async getPairableVideoTracks(e) {
    return this.input.getVideoTracks(Ht({
      filter: (t) => t.canBePairedWith(this)
    }, e));
  }
  /**
   * Gets the list of other audio tracks that can be paired with this track. An optional query can be provided to
   * narrow down the results.
   */
  async getPairableAudioTracks(e) {
    return this.input.getAudioTracks(Ht({
      filter: (t) => t.canBePairedWith(this)
    }, e));
  }
  /** Returns the primary track that can be paired with this track, optionally steered by the provided query. */
  async getPrimaryPairableVideoTrack(e) {
    return this.input.getPrimaryVideoTrack(Ht({
      filter: (t) => t.canBePairedWith(this)
    }, e));
  }
  /** Returns the primary track that can be paired with this track, optionally steered by the provided query. */
  async getPrimaryPairableAudioTrack(e) {
    return this.input.getPrimaryAudioTrack(Ht({
      filter: (t) => t.canBePairedWith(this)
    }, e));
  }
  /** Returns `true` if there is another track that can be paired with this track. */
  async hasPairableTrack(e) {
    e &&= mn(e);
    const t = await this.input.getTracks();
    for (const i of t)
      if (this.canBePairedWith(i) && (!e || await e(i)))
        return !0;
    return !1;
  }
  /** Returns `true` if there is a video track that can be paired with this track. */
  hasPairableVideoTrack(e) {
    return e &&= mn(e), this.hasPairableTrack(async (t) => t.isVideoTrack() && (!e || await e(t)));
  }
  /** Returns `true` if there is an audio track that can be paired with this track. */
  hasPairableAudioTrack(e) {
    return e &&= mn(e), this.hasPairableTrack(async (t) => t.isAudioTrack() && (!e || await e(t)));
  }
}
const le = (r, e, t) => {
  if (M(r))
    throw new Error(`'${e}' is deprecated and not available synchronously for this track. Use the preferred '${t}()' instead.`);
  return r;
}, mn = (r) => {
  if (r !== void 0 && typeof r != "function")
    throw new TypeError("predicate, when provided, must be a function.");
  return r ? (e) => {
    const t = (n) => {
      if (typeof n != "boolean")
        throw new TypeError("predicate must return or resolve to a boolean value.");
      return n;
    }, i = r(e);
    return M(i) ? i.then(t) : t(i);
  } : void 0;
};
class ws extends ti {
  /** @internal */
  constructor(e, t) {
    super(e, t), this._pixelAspectRatioCache = null;
  }
  get type() {
    return "video";
  }
  /** The codec of the track's packets. */
  async getCodec() {
    return this._backing.getCodec();
  }
  /**
   * The codec of the track's packets.
   * @deprecated Use {@link InputVideoTrack.getCodec} instead.
   */
  get codec() {
    return le(this._backing.getCodec(), "codec", "getCodec");
  }
  async hasOnlyKeyPackets() {
    return await this._backing.getHasOnlyKeyPackets?.() ?? await this._backing.getCodec() === "prores";
  }
  /** Returns the width in pixels of the track's coded samples, before any transformations or rotations. */
  async getCodedWidth() {
    return this._backing.getCodedWidth();
  }
  /**
   * The width in pixels of the track's coded samples, before any transformations or rotations.
   * @deprecated Use {@link InputVideoTrack.getCodedWidth} instead.
   */
  get codedWidth() {
    return le(this._backing.getCodedWidth(), "codedWidth", "getCodedWidth");
  }
  /** Returns the height in pixels of the track's coded samples, before any transformations or rotations. */
  async getCodedHeight() {
    return this._backing.getCodedHeight();
  }
  /**
   * The height in pixels of the track's coded samples, before any transformations or rotations.
   * @deprecated Use {@link InputVideoTrack.getCodedHeight} instead.
   */
  get codedHeight() {
    return le(this._backing.getCodedHeight(), "codedHeight", "getCodedHeight");
  }
  /**
   * Returns the row-major 3x3 affine transformation matrix that is used to transform the raw video frames before they
   * are displayed. The raw frames are assumed to be placed with their top-left corner at the origin (0,0).
   *
   * Usually, this matrix models a rotation and a flip. Depending on the file, it may also contain a translation
   * component. When displaying video, you should typically ignore the translation component and display the center of
   * the transformed frame in the center of the viewport.
   */
  async getTransformationMatrix() {
    return this._backing.getTransformationMatrix();
  }
  /**
   * Returns the angle in degrees by which the track's frames should be rotated (clockwise). The rotation is
   * applied before flipping.
   */
  async getRotation() {
    return _r(await this._backing.getTransformationMatrix());
  }
  /**
   * The angle in degrees by which the track's frames should be rotated (clockwise).
   * @deprecated Use {@link InputVideoTrack.getRotation} instead.
   */
  get rotation() {
    return _r(le(this._backing.getTransformationMatrix(), "rotation", "getRotation"));
  }
  /**
   * Returns whether the track's frames should be flipped horizontally (about the vertical axis), after rotation.
   */
  async getFlip() {
    return to(await this._backing.getTransformationMatrix());
  }
  /**
   * Returns the width of the track's frames in square pixels, adjusted for pixel aspect ratio but before rotation.
   */
  async getSquarePixelWidth() {
    return this._backing.getSquarePixelWidth();
  }
  /**
   * The width of the track's frames in square pixels, adjusted for pixel aspect ratio but before rotation.
   * @deprecated Use {@link InputVideoTrack.getSquarePixelWidth} instead.
   */
  get squarePixelWidth() {
    return le(this._backing.getSquarePixelWidth(), "squarePixelWidth", "getSquarePixelWidth");
  }
  /**
   * Returns the height of the track's frames in square pixels, adjusted for pixel aspect ratio but before rotation.
   */
  async getSquarePixelHeight() {
    return this._backing.getSquarePixelHeight();
  }
  /**
   * The height of the track's frames in square pixels, adjusted for pixel aspect ratio but before rotation.
   * @deprecated Use {@link InputVideoTrack.getSquarePixelHeight} instead.
   */
  get squarePixelHeight() {
    return le(this._backing.getSquarePixelHeight(), "squarePixelHeight", "getSquarePixelHeight");
  }
  /**
   * Returns the pixel aspect ratio of the track's frames as a rational number in its reduced form. Most videos use
   * square pixels (1:1).
   */
  async getPixelAspectRatio() {
    return this._pixelAspectRatioCache ??= va(await this.getSquarePixelWidth() * await this.getCodedHeight(), await this.getSquarePixelHeight() * await this.getCodedWidth());
  }
  /**
   * The pixel aspect ratio of the track's frames, as a rational number in its reduced form. Most videos use
   * square pixels (1:1).
   * @deprecated Use {@link InputVideoTrack.getPixelAspectRatio} instead.
   */
  get pixelAspectRatio() {
    return this._pixelAspectRatioCache ??= va(le(this._backing.getSquarePixelWidth(), "pixelAspectRatio", "getPixelAspectRatio") * le(this._backing.getCodedHeight(), "pixelAspectRatio", "getPixelAspectRatio"), le(this._backing.getSquarePixelHeight(), "pixelAspectRatio", "getPixelAspectRatio") * le(this._backing.getCodedWidth(), "pixelAspectRatio", "getPixelAspectRatio"));
  }
  /** Returns the display width of the track's frames in pixels, after aspect ratio adjustment and rotation. */
  async getDisplayWidth() {
    const e = await this._backing.getMetadataDisplayWidth?.();
    return e ?? (await this.getRotation() % 180 === 0 ? this.getSquarePixelWidth() : this.getSquarePixelHeight());
  }
  /**
   * The display width of the track's frames in pixels, after aspect ratio adjustment and rotation.
   * @deprecated Use {@link InputVideoTrack.getDisplayWidth} instead.
   */
  get displayWidth() {
    const e = this._backing.getMetadataDisplayWidth?.();
    if (e !== void 0) {
      const n = le(e, "displayWidth", "getDisplayWidth");
      if (n !== null)
        return n;
    }
    const i = _r(le(this._backing.getTransformationMatrix(), "displayWidth", "getDisplayWidth")) % 180 === 0 ? this._backing.getSquarePixelWidth() : this._backing.getSquarePixelHeight();
    return le(i, "displayWidth", "getDisplayWidth");
  }
  /** Returns the display height of the track's frames in pixels, after aspect ratio adjustment and rotation. */
  async getDisplayHeight() {
    const e = await this._backing.getMetadataDisplayHeight?.();
    return e ?? (await this.getRotation() % 180 === 0 ? this.getSquarePixelHeight() : this.getSquarePixelWidth());
  }
  /**
   * The display height of the track's frames in pixels, after aspect ratio adjustment and rotation.
   * @deprecated Use {@link InputVideoTrack.getDisplayHeight} instead.
   */
  get displayHeight() {
    const e = this._backing.getMetadataDisplayHeight?.();
    if (e !== void 0) {
      const n = le(e, "displayHeight", "getDisplayHeight");
      if (n !== null)
        return n;
    }
    const i = _r(le(this._backing.getTransformationMatrix(), "displayHeight", "getDisplayHeight")) % 180 === 0 ? this._backing.getSquarePixelHeight() : this._backing.getSquarePixelWidth();
    return le(i, "displayHeight", "getDisplayHeight");
  }
  /** Returns the color space of the track's samples. */
  async getColorSpace() {
    return this._backing.getColorSpace();
  }
  /** If this method returns true, the track's samples use a high dynamic range (HDR). */
  async hasHighDynamicRange() {
    const e = await this._backing.getColorSpace();
    return e.transfer === "pq" || e.transfer === "hlg";
  }
  /** Checks if this track may contain transparent samples with alpha data. */
  async canBeTransparent() {
    return this._backing.canBeTransparent();
  }
  /**
   * Returns the [decoder configuration](https://www.w3.org/TR/webcodecs/#video-decoder-config) for decoding the
   * track's packets using a [`VideoDecoder`](https://developer.mozilla.org/en-US/docs/Web/API/VideoDecoder). Returns
   * null if the track's codec is unknown.
   */
  async getDecoderConfig() {
    return this._backing.getDecoderConfig();
  }
  async getCodecParameterString() {
    const e = await this._backing.getMetadataCodecParameterString?.();
    return e ?? (await this._backing.getDecoderConfig())?.codec ?? null;
  }
  async canDecode() {
    try {
      const e = await this._backing.getDecoderConfig();
      if (!e)
        return !1;
      const t = await this._backing.getCodec();
      return y(t !== null), nc.some((n) => n.supports(t, e)) ? !0 : typeof VideoDecoder > "u" ? !1 : (await VideoDecoder.isConfigSupported(e)).supported === !0;
    } catch (e) {
      return N._error("Error during decodability check:", e), !1;
    }
  }
  async determinePacketType(e) {
    if (!(e instanceof de))
      throw new TypeError("packet must be an EncodedPacket.");
    if (e.isMetadataOnly)
      throw new TypeError("packet must not be metadata-only to determine its type.");
    const t = await this.getCodec();
    if (t === null)
      return null;
    const i = await this.getDecoderConfig();
    return y(i), Li(t, i, e.data);
  }
  /**
   * Computes frame rate metrics for this video track, i.e. estimates the video's frame rate. Frame rate is never
   * determined from file metadata (which is unreliable) but is always deduced directly from the actual frame
   * timestamps.
   */
  async computeFrameRateMetrics(e = {}) {
    if (!e || typeof e != "object")
      throw new TypeError("options must be an object.");
    if (e.targetPacketCount !== void 0 && (!wt(e.targetPacketCount) || e.targetPacketCount < 0))
      throw new TypeError("options.targetPacketCount must be a non-negative number.");
    const t = await this.getTimeResolution(), i = e.targetPacketCount ?? 256, n = new Et(this), a = [];
    let s = -1 / 0, o = 0;
    for await (const v of n.packets(void 0, void 0, { metadataOnly: !0 })) {
      if (a.length >= i && v.timestamp >= s)
        break;
      a.push(v.timestamp), s = Math.max(s, v.timestamp), o++;
    }
    const c = new Float64Array(a.length);
    for (let v = 0; v < a.length; v++)
      c[v] = Math.round(a[v] * t);
    c.sort();
    let l = 1;
    for (let v = 1; v < c.length; v++)
      c[v] !== c[l - 1] && (c[l++] = c[v]);
    if (l < 2)
      return {
        underlyingFrameRate: null,
        bestGuessFrameRate: t,
        minFrameRate: t,
        maxFrameRate: t,
        averageFrameRate: t,
        medianFrameRate: t,
        frameRateIsConstant: !0,
        probedPacketCount: o
      };
    const u = c.subarray(0, l), d = ud(u, t), f = d ?? t, m = d !== null ? t / d : null, p = /* @__PURE__ */ new Map();
    let h = 1 / 0, g = -1 / 0, w = 0;
    for (let v = 1; v < l; v++) {
      const A = u[v] - u[v - 1], B = m !== null ? Math.max(1, Math.round(A / m)) : A;
      p.set(B, (p.get(B) ?? 0) + 1), h = Math.min(h, B), g = Math.max(g, B), w += B;
    }
    const S = l - 1, x = [...p.keys()].sort((v, A) => v - A), C = S - 1 >> 1, b = S >> 1;
    let k = 0, P = 0, _ = 0;
    for (const v of x)
      if (_ += p.get(v), k === 0 && _ > C && (k = v), _ > b) {
        P = v;
        break;
      }
    const E = (f / k + f / P) / 2;
    return {
      underlyingFrameRate: d,
      bestGuessFrameRate: d !== null ? d : dd(E),
      minFrameRate: f / g,
      maxFrameRate: f / h,
      averageFrameRate: f * S / w,
      medianFrameRate: E,
      frameRateIsConstant: d !== null && h === 1 && g === 1,
      probedPacketCount: o
    };
  }
}
const va = (r, e) => r === 0 || e === 0 ? { num: 1, den: 1 } : Yr({ num: r, den: e });
class bs extends ti {
  /** @internal */
  constructor(e, t) {
    super(e, t);
  }
  get type() {
    return "audio";
  }
  /** The codec of the track's packets. */
  async getCodec() {
    return this._backing.getCodec();
  }
  /**
   * The codec of the track's packets.
   * @deprecated Use {@link InputAudioTrack.getCodec} instead.
   */
  get codec() {
    return le(this._backing.getCodec(), "codec", "getCodec");
  }
  async hasOnlyKeyPackets() {
    const e = await this._backing.getCodec();
    return await this._backing.getHasOnlyKeyPackets?.() ?? (e === null || !Bc.includes(e));
  }
  /** Returns the number of audio channels in the track. */
  async getNumberOfChannels() {
    return this._backing.getNumberOfChannels();
  }
  /**
   * The number of audio channels in the track.
   * @deprecated Use {@link InputAudioTrack.getNumberOfChannels} instead.
   */
  get numberOfChannels() {
    return le(this._backing.getNumberOfChannels(), "numberOfChannels", "getNumberOfChannels");
  }
  /** Returns the track's audio sample rate in hertz. */
  async getSampleRate() {
    return this._backing.getSampleRate();
  }
  /**
   * The track's audio sample rate in hertz.
   * @deprecated Use {@link InputAudioTrack.getSampleRate} instead.
   */
  get sampleRate() {
    return le(this._backing.getSampleRate(), "sampleRate", "getSampleRate");
  }
  /**
   * Returns the [decoder configuration](https://www.w3.org/TR/webcodecs/#audio-decoder-config) for decoding the
   * track's packets using an [`AudioDecoder`](https://developer.mozilla.org/en-US/docs/Web/API/AudioDecoder). Returns
   * null if the track's codec is unknown.
   */
  async getDecoderConfig() {
    return this._backing.getDecoderConfig();
  }
  async getCodecParameterString() {
    const e = await this._backing.getMetadataCodecParameterString?.();
    return e ?? (await this._backing.getDecoderConfig())?.codec ?? null;
  }
  /**
   * Returns the decoder pre-roll duration for this track. It specifies how far ahead of any given timestamp,
   * in seconds, decoding must start so that the audio at that timestamp comes out correctly and the codec state has
   * properly converged. Returns `null` if the track's codec is unknown.
   */
  async getPreRollDuration() {
    const e = await this._backing.getCodec();
    if (e === null)
      return null;
    const t = await this._backing.getDecoderConfig();
    return y(t), Mc(e, t);
  }
  async canDecode() {
    try {
      const e = await this._backing.getDecoderConfig();
      if (!e)
        return !1;
      const t = await this._backing.getCodec();
      return y(t !== null), sc.some((i) => i.supports(t, e)) || Te.includes(e.codec) ? !0 : typeof AudioDecoder > "u" ? !1 : (await AudioDecoder.isConfigSupported(e)).supported === !0;
    } catch (e) {
      return N._error("Error during decodability check:", e), !1;
    }
  }
  async determinePacketType(e) {
    if (!(e instanceof de))
      throw new TypeError("packet must be an EncodedPacket.");
    if (e.isMetadataOnly)
      throw new TypeError("packet must not be metadata-only to determine its type.");
    const t = await this.getCodec();
    return t === null ? null : Ps(t, e.data);
  }
}
const Ia = (r) => -(r ?? -1 / 0), Sr = (r) => -r, xr = (r) => {
  if (typeof r != "object" || !r)
    throw new TypeError("query must be an object.");
  if (r.filter !== void 0 && typeof r.filter != "function")
    throw new TypeError("query.filter, when provided, must be a function.");
  if (r.sortBy !== void 0 && typeof r.sortBy != "function")
    throw new TypeError("query.sortBy, when provided, must be a function.");
  return {
    filter: r.filter ? (e) => {
      const t = (n) => {
        if (typeof n != "boolean")
          throw new TypeError("query.filter must return or resolve to a boolean.");
        return n;
      }, i = r.filter(e);
      return M(i) ? i.then(t) : t(i);
    } : void 0,
    sortBy: r.sortBy ? (e) => {
      const t = (n) => {
        if (typeof n != "number" && (!Array.isArray(n) || !n.every((a) => typeof a == "number")))
          throw new TypeError("query.sortBy must return or resolve to a number or an array of numbers.");
        return n;
      }, i = r.sortBy(e);
      return M(i) ? i.then(t) : t(i);
    } : void 0
  };
}, Ht = (r, e) => ({
  filter: r?.filter || e?.filter ? (t) => {
    const i = r?.filter?.(t) ?? !0, n = (a) => a === !1 ? !1 : e?.filter?.(t) ?? !0;
    return M(i) ? i.then(n) : n(i);
  } : void 0,
  sortBy: r?.sortBy || e?.sortBy ? (t) => {
    const i = r?.sortBy?.(t) ?? [], n = e?.sortBy?.(t) ?? [], a = (s, o) => [
      ...Array.isArray(s) ? s : [s],
      ...Array.isArray(o) ? o : [o]
    ];
    return M(i) || M(n) ? Promise.all([i, n]).then(([s, o]) => a(s, o)) : a(i, n);
  } : void 0
}), pn = async (r, e) => {
  let t = r;
  if (e?.filter) {
    const s = r.map((c) => e.filter(c));
    if (s.some((c) => M(c))) {
      const c = await Promise.all(s);
      t = r.filter((l, u) => c[u]);
    } else
      t = r.filter((c, l) => s[l]);
  }
  if (!e?.sortBy)
    return t;
  const i = t.map((s) => e.sortBy(s)), a = i.some((s) => M(s)) ? await Promise.all(i) : i;
  return t.map((s, o) => ({ track: s, sortValue: a[o] })).sort((s, o) => {
    const c = Array.isArray(s.sortValue) ? s.sortValue : [s.sortValue], l = Array.isArray(o.sortValue) ? o.sortValue : [o.sortValue], u = Math.max(c.length, l.length);
    for (let d = 0; d < u; d++) {
      const f = c[d] ?? 0, m = l[d] ?? 0;
      if (f !== m)
        return f - m;
    }
    return 0;
  }).map((s) => s.track);
}, ud = (r, e) => {
  const n = 1.000000001, a = 1e3, s = [
    12,
    15,
    20,
    24e3 / 1001,
    24,
    25,
    3e4 / 1001,
    30,
    48,
    50,
    6e4 / 1001,
    60,
    100,
    12e4 / 1001,
    120,
    144,
    240
  ];
  if (r.length < 2)
    return null;
  const o = new Float64Array(r.length - 1);
  for (let _ = 1; _ < r.length; _++) {
    const E = r[_] - r[_ - 1];
    if (!(E > 0))
      return null;
    o[_ - 1] = E;
  }
  const c = o.slice();
  c.sort();
  let l = c[Math.floor(c.length * 0.05)], u = 1;
  for (let _ = 0; _ < 6; _++) {
    let E = 0, v = 0;
    for (const B of o) {
      const z = Math.max(1, Math.round(B / l));
      Math.abs(B - z * l) >= n + z * u || (E += B, v += z);
    }
    if (v === 0)
      return null;
    const A = E / v;
    if (u = 1 / Math.min(v, a), Math.abs(A - l) <= 1e-12 * Math.max(1, l)) {
      l = A;
      break;
    }
    l = A;
  }
  let d = 0, f = 0, m = 0;
  for (const _ of o) {
    const E = Math.max(1, Math.round(_ / l));
    Math.abs(_ - E * l) >= n + E * u || (d++, f += _, m += E);
  }
  if (d / o.length < 0.98)
    return null;
  l = f / m;
  const p = 1 / Math.min(m, a), h = Math.max(Number.EPSILON, l - p), g = l + p, w = e / g, S = e / h, x = e / l;
  let C = null, b = 1 / 0;
  for (const _ of s) {
    if (_ < w || _ > S)
      continue;
    const E = Math.abs(_ / x - 1);
    E < b && (C = _, b = E);
  }
  if (C === null) {
    const _ = Aa(h, g, 1e6), E = Aa(w, S, 1e6);
    if (E && (!_ || E.den < _.den || E.den === _.den && E.num <= _.num))
      C = E.num / E.den;
    else if (_)
      C = e * _.den / _.num;
    else
      return null;
  }
  const k = e / C;
  let P = 0;
  for (const _ of o) {
    const E = Math.max(1, Math.round(_ / k));
    Math.abs(_ - E * k) < n && P++;
  }
  return P / o.length < 0.98 ? null : C;
}, Aa = (r, e, t) => {
  for (let i = 1; i <= t; i++) {
    const n = Math.floor(r * i) + 1;
    if (n / i < e)
      return Yr({ num: n, den: i });
  }
  return null;
}, dd = (r) => {
  const e = [
    23.976023976023978,
    29.970029970029973,
    59.940059940059946,
    119.88011988011989
  ], t = [
    12,
    15,
    20,
    24,
    25,
    30,
    48,
    50,
    60,
    100,
    120,
    144,
    240
  ], i = 5e-4, n = 0.025;
  for (const o of e)
    if (Math.abs(o / r - 1) <= i)
      return o;
  let a = r, s = 1 / 0;
  for (const o of t) {
    const c = Math.abs(o / r - 1);
    c <= n && c < s && (a = o, s = c);
  }
  return a;
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
os();
const fd = 1;
class Ni extends Zr {
  /** True if the input has been disposed. */
  get disposed() {
    return this._disposed;
  }
  /**
   * Creates a new input file from the specified options. No reading operations will be performed until methods are
   * called on this instance.
   */
  constructor(e) {
    if (super(), this._demuxerPromise = null, this._format = null, this._trackBackingsCache = null, this._backingToTrack = /* @__PURE__ */ new Map(), this._disposed = !1, this._disposeCallbacks = /* @__PURE__ */ new Set(), this._nextSourceCacheAge = 0, this._sourceRefs = [], this._sourceCache = [], this._sourceCachePromises = [], this._onFormatDetermined = null, !e || typeof e != "object")
      throw new TypeError("options must be an object.");
    if (!Array.isArray(e.formats) || e.formats.some((t) => !(t instanceof ei)))
      throw new TypeError("options.formats must be an array of InputFormat.");
    if (!(e.source instanceof bt || e.source instanceof gs))
      throw new TypeError("options.source must be a Source or SourceRef.");
    if (e.source instanceof bt && e.source._disposed)
      throw new TypeError("options.source must not be a disposed Source.");
    if (e.initInput !== void 0 && !(e.initInput instanceof Ni))
      throw new TypeError("options.initInput, when provided, must be an Input.");
    e.formatOptions !== void 0 && zu(e.formatOptions, "formatOptions"), this._formats = e.formats, this._initInput = e.initInput ?? null, this._formatOptions = e.formatOptions ?? {}, e.source instanceof bt ? this._rootRef = e.source.ref() : this._rootRef = e.source, this._sourceRefs.push(this._rootRef);
  }
  /** @internal */
  get _rootSource() {
    if (this._disposed)
      throw new be();
    return this._rootRef.source;
  }
  /** @internal */
  async _getSourceUncached(e) {
    y(this._rootSource instanceof bu);
    const t = await this._rootSource._resolveRequest(e);
    return this._emit("source", { source: t.source, request: e, isRoot: e.isRoot }), t;
  }
  /** @internal */
  _getSourceCached(e, t = fd) {
    const i = this._sourceCache.find((s) => s.cacheGroup === t && fa(s.request, e));
    if (i)
      return i.age = this._nextSourceCacheAge++, Promise.resolve(i.sourceRef.source.ref());
    const n = this._sourceCachePromises.find((s) => s.cacheGroup === t && fa(s.request, e));
    if (n)
      return n.promise.then((s) => s.sourceRef.source.ref());
    const a = (async () => {
      let s;
      try {
        s = await this._getSourceUncached(e);
      } finally {
        const u = this._sourceCachePromises.findIndex((d) => d.request === e);
        y(u !== -1), this._sourceCachePromises.splice(u, 1);
      }
      if (this._disposed)
        throw s.free(), new be();
      if (yl(this._sourceCache, (u) => u.cacheGroup === t && u.sourceRef.source._refCount === 1) >= 4) {
        const u = uo(this._sourceCache, (f) => f.cacheGroup === t && f.sourceRef.source._refCount === 1 ? f.age : 1 / 0);
        y(u !== -1);
        const d = this._sourceCache[u];
        this._sourceCache.splice(u, 1), d.sourceRef.free(), An(this._sourceRefs, d.sourceRef);
      }
      return this._sourceRefs.push(s), {
        request: e,
        sourceRef: s,
        age: this._nextSourceCacheAge++,
        cacheGroup: t
      };
    })();
    return this._sourceCachePromises.push({
      request: e,
      cacheGroup: t,
      promise: a
    }), a.then((s) => {
      const o = s.sourceRef.source.ref();
      return this._sourceCache.push(s), o;
    });
  }
  /** @internal */
  _getDemuxer() {
    return this._demuxerPromise ??= (async () => {
      this._reader = new hd(this._rootSource), this._emit("source", { source: this._rootSource, request: null, isRoot: !0 });
      let e = null, t = 1 / 0;
      for (const i of this._formats) {
        const n = await i._getMatchPosition(this);
        if (n !== null && n < t && (e = i, t = n, n === 0))
          break;
      }
      if (!e)
        throw new Ba();
      return this._format = e, this._onFormatDetermined?.(e), e._createDemuxer(this);
    })();
  }
  /**
   * Returns the source from which this input file reads data for the root path.
   */
  get source() {
    return this._rootSource;
  }
  /**
   * Returns the format of the input file. You can compare this result directly to the {@link InputFormat} singletons
   * or use `instanceof` checks for subset-aware logic (for example, `format instanceof MatroskaInputFormat` is true
   * for both MKV and WebM).
   */
  async getFormat() {
    return await this._getDemuxer(), y(this._format), this._format;
  }
  /** Returns `true` if the format of the input file is known and the file can be read, `false` otherwise. */
  async canRead() {
    try {
      return await this._getDemuxer(), !0;
    } catch (e) {
      if (e instanceof Ba)
        return !1;
      throw e;
    }
  }
  /**
   * Returns the timestamp at which the input file starts. More precisely, returns the smallest starting timestamp
   * among all tracks.
   *
   * Optionally, you can pass in the list of tracks for which you want to compute the starting timestamp.
   *
   * Note that this method is potentially expensive for inputs with many tracks (such as HLS manifests), since it
   * probes every track.
   */
  async getFirstTimestamp(e) {
    e ??= await this.getTracks();
    const t = e.filter((a) => a !== null);
    if (t.length === 0)
      return 0;
    const i = await Promise.all(t.map((a) => a.getFirstTimestampOrNull())), n = Math.min(...i.map((a) => a ?? 1 / 0));
    return n === 1 / 0 ? 0 : n;
  }
  /**
   * Computes the duration of the input file, in seconds. More precisely, returns the largest end timestamp among
   * all tracks.
   *
   * Optionally, you can pass in the list of tracks for which you want to compute the duration.
   *
   * This method can be potentially expensive depending on the underlying file format, because it returns the most
   * accurate duration possible and must check all tracks. Use {@link Input.getDurationFromMetadata} for a faster but
   * less accurate estimate of duration.
   *
   * By default, when any track in the underlying media is live, this method will only resolve once the live stream
   * ends. If you want to query the current duration of the media, set {@link PacketRetrievalOptions.skipLiveWait}
   * to `true` in the options.
   */
  async computeDuration(e, t) {
    e ??= await this.getTracks();
    const i = e.filter((s) => s !== null);
    if (i.length === 0)
      return 0;
    const n = await Promise.all(i.map((s) => s.computeDurationOrNull(t))), a = Math.max(...n.map((s) => s ?? -1 / 0));
    return a === -1 / 0 ? 0 : a;
  }
  /**
   * Gets the duration (end timestamp) in seconds of the input file from metadata stored in the file. This value may
   * be approximate or diverge from the actual, precise duration returned by `.computeDuration()`, but compared to
   * that method, this method is cheaper. When the duration cannot be determined from the file metadata, `null`
   * is returned.
   *
   * Optionally, you can pass in the list of tracks for which you want to get the duration from metadata.
   *
   * By default, when the underlying media is live, this method will only resolve once the live stream
   * ends. If you want to query the current duration of the media, set
   * {@link DurationMetadataRequestOptions.skipLiveWait} to `true` in the options.
   */
  async getDurationFromMetadata(e, t) {
    e ??= await this.getTracks();
    const i = e.filter((s) => s !== null), a = (await Promise.all(i.map((s) => s.getDurationFromMetadata(t)))).filter((s) => s !== null);
    return a.length === 0 ? null : Math.max(...a);
  }
  /**
   * Returns the list of all tracks of this input file in the order in which they appear in the file. An optional
   * query can be provided.
   */
  async getTracks(e) {
    e &&= xr(e);
    const i = (await this._getTrackBackings()).map((n) => this._wrapBackingAsTrack(n));
    return pn(i, e);
  }
  /** Returns the list of all video tracks of this input file. An optional query can be provided. */
  async getVideoTracks(e) {
    e &&= xr(e);
    const i = (await this.getTracks()).filter((n) => n.isVideoTrack());
    return pn(i, e);
  }
  /** Returns the list of all audio tracks of this input file. An optional query can be provided. */
  async getAudioTracks(e) {
    e &&= xr(e);
    const i = (await this.getTracks()).filter((n) => n.isAudioTrack());
    return pn(i, e);
  }
  /**
   * Returns the primary video track of this input file, or null if there are no video tracks.
   *
   * Multiple factors determine which track is considered primary, including its position in the file, disposition,
   * bitrate (higher bitrate is preferred), and if it can be paired with an audio track.
   */
  async getPrimaryVideoTrack(e) {
    e &&= xr(e);
    const t = Ht(e, {
      sortBy: async (n) => [
        Sr((await n.getDisposition()).default),
        Sr(await n.hasPairableAudioTrack()),
        Sr(!await n.hasOnlyKeyPackets()),
        Ia(await n.getBitrate())
      ]
    });
    return (await this.getVideoTracks(t))[0] ?? null;
  }
  /**
   * Returns the primary audio track of this input file, or null if there are no audio tracks.
   *
   * Multiple factors determine which track is considered primary, including its position in the file, disposition,
   * bitrate (higher bitrate is preferred), and if it can be paired with the primary video track.
   */
  async getPrimaryAudioTrack(e) {
    e &&= xr(e);
    const t = await this.getPrimaryVideoTrack(), i = Ht(e, {
      sortBy: async (a) => [
        Sr(!t || a.canBePairedWith(t)),
        Sr((await a.getDisposition()).default),
        Ia(await a.getBitrate())
      ]
    });
    return (await this.getAudioTracks(i))[0] ?? null;
  }
  /** @internal */
  async _getTrackBackings() {
    const e = await this._getDemuxer();
    return this._trackBackingsCache ??= await e.getTrackBackings();
  }
  /** @internal */
  _wrapBackingAsTrack(e) {
    const t = this._backingToTrack.get(e);
    if (t)
      return t;
    const n = e.getType() === "video" ? new ws(this, e) : new bs(this, e);
    return this._backingToTrack.set(e, n), n;
  }
  /** Returns the full MIME type of this input file, including track codecs. */
  async getMimeType() {
    return (await this._getDemuxer()).getMimeType();
  }
  /**
   * Returns descriptive metadata tags about the media file, such as title, author, date, cover art, or other
   * attached files.
   */
  async getMetadataTags() {
    return (await this._getDemuxer()).getMetadataTags();
  }
  /**
   * Disposes this input and frees connected resources. When an input is disposed, ongoing read operations will be
   * canceled, all future read operations will fail, any open decoders will be closed, and all ongoing media sink
   * operations will be canceled. Disallowed and canceled operations will throw an {@link InputDisposedError}.
   *
   * You are expected not to use an input after disposing it. While some operations may still work, it is not
   * specified and may change in any future update.
   */
  dispose() {
    if (!this._disposed) {
      this._disposed = !0;
      for (const e of this._disposeCallbacks)
        e();
      this._disposeCallbacks.clear();
      for (const e of this._sourceRefs)
        e.free();
      this._sourceRefs.length = 0, this._sourceCache.length = 0, this._demuxerPromise && this._demuxerPromise.then((e) => e.dispose()).catch(() => {
      });
    }
  }
  /**
   * Calls `.dispose()` on the input, implementing the `Disposable` interface for use with
   * JavaScript Explicit Resource Management features.
   */
  [Symbol.dispose]() {
    this.dispose();
  }
}
class Ba extends Error {
  /** Creates a new {@link UnsupportedInputFormatError}. */
  constructor(e = "Input has an unsupported or unrecognizable format.") {
    super(e), this.name = "UnsupportedInputFormatError";
  }
}
class be extends Error {
  /** Creates a new {@link InputDisposedError}. */
  constructor(e = "Input has been disposed.") {
    super(e), this.name = "InputDisposedError";
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
class hd {
  constructor(e) {
    this.source = e;
  }
  get fileSize() {
    const e = this.source._getFileSize();
    if (e === void 0)
      throw new Error("Reading file size too early; read required first.");
    return e;
  }
  get fileSizeNonStrict() {
    return this.source._getFileSize() ?? null;
  }
  requestSlice(e, t) {
    if (this.source._disposed)
      throw new be();
    if (e < 0 || this.fileSizeNonStrict !== null && e + t > this.fileSizeNonStrict)
      return null;
    if (t === 0) {
      const a = new Uint8Array(0);
      return new _e(a, Y(a), 0, e, e);
    }
    const i = e + t, n = this.source._read(e, i, Lo, qo);
    return M(n) ? n.then((a) => a ? new _e(a.bytes, a.view, a.offset, e, i) : null) : n ? new _e(n.bytes, n.view, n.offset, e, i) : null;
  }
  requestSliceRange(e, t, i) {
    if (this.source._disposed)
      throw new be();
    if (e < 0)
      return null;
    if (this.fileSizeNonStrict !== null)
      return this.requestSlice(e, me(this.fileSizeNonStrict - e, t, i));
    {
      const n = this.requestSlice(e, i), a = (s) => s || (y(this.fileSizeNonStrict !== null), this.requestSlice(e, me(this.fileSizeNonStrict - e, t, i)));
      return M(n) ? n.then(a) : a(n);
    }
  }
  requestEntireFile() {
    if (this.fileSizeNonStrict !== null)
      return this.requestSlice(0, this.fileSizeNonStrict);
    const e = 1024;
    return (async () => {
      const t = [];
      let i = 0;
      for (; ; ) {
        if (t.length === 1 && this.fileSizeNonStrict !== null)
          return this.requestSlice(0, this.fileSizeNonStrict);
        let s = this.requestSliceRange(i, 0, e);
        if (M(s) && (s = await s), !s || s.length === 0)
          break;
        const o = K(s, s.length);
        t.push(o), i += s.length;
      }
      const n = new Uint8Array(i);
      let a = 0;
      for (const s of t)
        n.set(s, a), a += s.length;
      return new _e(n, Y(n), 0, 0, i);
    })();
  }
}
class _e {
  constructor(e, t, i, n, a) {
    this.bytes = e, this.view = t, this.offset = i, this.start = n, this.end = a, this.bufferPos = n - i;
  }
  static tempFromBytes(e) {
    return new _e(e, Y(e), 0, 0, e.length);
  }
  get length() {
    return this.end - this.start;
  }
  get filePos() {
    return this.offset + this.bufferPos;
  }
  set filePos(e) {
    this.bufferPos = e - this.offset;
  }
  /** The number of bytes left from the current pos to the end of the slice. */
  get remainingLength() {
    return Math.max(this.end - this.filePos, 0);
  }
  skip(e) {
    this.bufferPos += e;
  }
  /** Creates a new subslice of this slice whose byte range must be contained within this slice. */
  slice(e, t = this.end - e) {
    if (e < this.start || e + t > this.end)
      throw new RangeError("Slicing outside of original slice.");
    return new _e(this.bytes, this.view, this.offset, e, e + t);
  }
}
const qe = (r, e) => {
  if (e < 0 || r.filePos < r.start || r.filePos + e > r.end)
    throw new RangeError(`Tried reading [${r.filePos}, ${r.filePos + e}), but slice is [${r.start}, ${r.end}). This is likely an internal error, please report it alongside the file that caused it.`);
}, K = (r, e) => {
  qe(r, e);
  const t = r.bytes.subarray(r.bufferPos, r.bufferPos + e);
  return r.bufferPos += e, t;
}, W = (r) => (qe(r, 1), r.view.getUint8(r.bufferPos++)), he = (r) => {
  qe(r, 2);
  const e = r.view.getUint16(r.bufferPos, !1);
  return r.bufferPos += 2, e;
}, Tt = (r) => {
  qe(r, 3);
  const e = Bi(r.view, r.bufferPos, !1);
  return r.bufferPos += 3, e;
}, $n = (r) => {
  qe(r, 2);
  const e = r.view.getInt16(r.bufferPos, !1);
  return r.bufferPos += 2, e;
}, F = (r) => {
  qe(r, 4);
  const e = r.view.getUint32(r.bufferPos, !1);
  return r.bufferPos += 4, e;
}, Lt = (r) => {
  qe(r, 4);
  const e = r.view.getUint32(r.bufferPos, !0);
  return r.bufferPos += 4, e;
}, qt = (r) => {
  qe(r, 4);
  const e = r.view.getInt32(r.bufferPos, !1);
  return r.bufferPos += 4, e;
}, md = (r) => {
  qe(r, 4);
  const e = r.view.getInt32(r.bufferPos, !0);
  return r.bufferPos += 4, e;
}, Ae = (r) => {
  const e = F(r), t = F(r);
  return e * 4294967296 + t;
}, pd = (r) => {
  const e = qt(r), t = F(r);
  return e * 4294967296 + t;
}, gd = (r) => {
  const e = Lt(r);
  return md(r) * 4294967296 + e;
}, yd = (r) => {
  qe(r, 4);
  const e = r.view.getFloat32(r.bufferPos, !1);
  return r.bufferPos += 4, e;
}, lc = (r) => {
  qe(r, 8);
  const e = r.view.getFloat64(r.bufferPos, !1);
  return r.bufferPos += 8, e;
}, Ke = (r, e) => {
  qe(r, e);
  let t = "";
  for (let i = 0; i < e; i++)
    t += String.fromCharCode(r.bytes[r.bufferPos++]);
  return t;
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const At = 7, vt = 9, pr = (r) => {
  const e = r.filePos;
  if (r.remainingLength < At)
    return null;
  const t = K(r, At), i = new Q(t);
  if (i.readBits(12) !== 4095 || (i.skipBits(1), i.readBits(2) !== 0))
    return null;
  const s = i.readBits(1), o = i.readBits(2) + 1, c = i.readBits(4);
  if (c >= kt.length)
    return null;
  i.skipBits(1);
  const l = i.readBits(3);
  i.skipBits(1), i.skipBits(1), i.skipBits(1), i.skipBits(1);
  const u = i.readBits(13);
  i.skipBits(11);
  const d = i.readBits(2) + 1;
  if (d !== 1)
    return null;
  let f = null;
  if (s === 0) {
    if (r.remainingLength < 2)
      return null;
    f = he(r);
  }
  return u < r.filePos - e ? null : {
    objectType: o,
    samplingFrequencyIndex: c,
    channelConfiguration: l,
    frameLength: u,
    numberOfAacFrames: d,
    crcCheck: f,
    startPos: e
  };
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
var we;
(function(r) {
  r[r.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", r[r.SLICE_DPA = 2] = "SLICE_DPA", r[r.SLICE_DPB = 3] = "SLICE_DPB", r[r.SLICE_DPC = 4] = "SLICE_DPC", r[r.IDR = 5] = "IDR", r[r.SEI = 6] = "SEI", r[r.SPS = 7] = "SPS", r[r.PPS = 8] = "PPS", r[r.AUD = 9] = "AUD", r[r.SPS_EXT = 13] = "SPS_EXT";
})(we || (we = {}));
var oe;
(function(r) {
  r[r.RASL_N = 8] = "RASL_N", r[r.RASL_R = 9] = "RASL_R", r[r.BLA_W_LP = 16] = "BLA_W_LP", r[r.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", r[r.VPS_NUT = 32] = "VPS_NUT", r[r.SPS_NUT = 33] = "SPS_NUT", r[r.PPS_NUT = 34] = "PPS_NUT", r[r.AUD_NUT = 35] = "AUD_NUT", r[r.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", r[r.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT";
})(oe || (oe = {}));
const ri = function* (r) {
  let e = 0, t = -1;
  for (; e < r.length - 2; ) {
    const i = r.indexOf(0, e);
    if (i === -1 || i >= r.length - 2)
      break;
    e = i;
    let n = 0;
    if (e + 3 < r.length && r[e + 1] === 0 && r[e + 2] === 0 && r[e + 3] === 1 ? n = 4 : r[e + 1] === 0 && r[e + 2] === 1 && (n = 3), n === 0) {
      e++;
      continue;
    }
    t !== -1 && e > t && (yield {
      offset: t,
      length: e - t
    }), t = e + n, e = t;
  }
  t !== -1 && t < r.length && (yield {
    offset: t,
    length: r.length - t
  });
}, uc = function* (r, e) {
  let t = 0;
  const i = new DataView(r.buffer, r.byteOffset, r.byteLength);
  for (; t + e <= r.length; ) {
    let n;
    e === 1 ? n = i.getUint8(t) : e === 2 ? n = i.getUint16(t, !1) : e === 3 ? n = Bi(i, t, !1) : (y(e === 4), n = i.getUint32(t, !1)), t += e, yield {
      offset: t,
      length: n
    }, t += n;
  }
}, dc = (r, e) => {
  if (e.description) {
    const n = (te(e.description)[4] & 3) + 1;
    return uc(r, n);
  } else
    return ri(r);
}, $r = (r) => r & 31, Ui = (r) => {
  const e = new Uint8Array(r.length), t = r.length;
  let i = 0;
  for (let n = 0; n < t; n++)
    n + 2 < t && r[n] === 0 && r[n + 1] === 0 && r[n + 2] === 3 ? (e[i++] = 0, e[i++] = 0, n += 2) : e[i++] = r[n];
  return e.subarray(0, i);
}, wd = (r) => {
  const e = [];
  let t = 0;
  for (const i of r)
    t === 2 && i <= 3 && (e.push(3), t = 0), e.push(i), t = i === 0 ? t + 1 : 0;
  return new Uint8Array(e);
}, gn = new Uint8Array([0, 0, 0, 1]), fc = (r) => {
  const e = r.reduce((n, a) => n + gn.byteLength + a.byteLength, 0), t = new Uint8Array(e);
  let i = 0;
  for (const n of r)
    t.set(gn, i), i += gn.byteLength, t.set(n, i), i += n.byteLength;
  return t;
}, ks = (r, e) => {
  const t = r.reduce((a, s) => a + e + s.byteLength, 0), i = new Uint8Array(t);
  let n = 0;
  for (const a of r) {
    const s = new DataView(i.buffer, i.byteOffset, i.byteLength);
    switch (e) {
      case 1:
        s.setUint8(n, a.byteLength);
        break;
      case 2:
        s.setUint16(n, a.byteLength, !1);
        break;
      case 3:
        ss(s, n, a.byteLength, !1);
        break;
      case 4:
        s.setUint32(n, a.byteLength, !1);
        break;
    }
    n += e, i.set(a, n), n += a.byteLength;
  }
  return i;
}, bd = (r, e) => {
  if (e.description) {
    const n = (te(e.description)[4] & 3) + 1;
    return ks(r, n);
  } else
    return fc(r);
}, ii = (r) => {
  try {
    const e = [], t = [], i = [];
    for (const o of ri(r)) {
      const c = r.subarray(o.offset, o.offset + o.length), l = $r(c[0]);
      l === we.SPS && e.length < 31 ? e.push(c) : l === we.PPS && t.length < 255 ? t.push(c) : l === we.SPS_EXT && i.length < 255 && i.push(c);
    }
    if (e.length === 0 || t.length === 0)
      return null;
    const n = e[0], a = $t(n);
    if (!a)
      return null;
    const s = Ss(a.profileIdc);
    return {
      configurationVersion: 1,
      avcProfileIndication: a.profileIdc,
      profileCompatibility: a.constraintFlags,
      avcLevelIndication: a.levelIdc,
      lengthSizeMinusOne: 3,
      // Typically 4 bytes for length field
      sequenceParameterSets: e,
      pictureParameterSets: t,
      chromaFormat: s ? a.chromaFormatIdc : null,
      bitDepthLumaMinus8: s ? a.bitDepthLumaMinus8 : null,
      bitDepthChromaMinus8: s ? a.bitDepthChromaMinus8 : null,
      sequenceParameterSetExt: s ? i : null
    };
  } catch (e) {
    return N._error("Error building AVC Decoder Configuration Record:", e), null;
  }
}, Ts = (r) => {
  const e = [];
  e.push(r.configurationVersion), e.push(r.avcProfileIndication), e.push(r.profileCompatibility), e.push(r.avcLevelIndication), e.push(252 | r.lengthSizeMinusOne & 3), e.push(224 | r.sequenceParameterSets.length & 31);
  for (const t of r.sequenceParameterSets) {
    const i = t.byteLength;
    e.push(i >> 8), e.push(i & 255);
    for (let n = 0; n < i; n++)
      e.push(t[n]);
  }
  e.push(r.pictureParameterSets.length);
  for (const t of r.pictureParameterSets) {
    const i = t.byteLength;
    e.push(i >> 8), e.push(i & 255);
    for (let n = 0; n < i; n++)
      e.push(t[n]);
  }
  if (Ss(r.avcProfileIndication) && r.chromaFormat !== null) {
    y(r.bitDepthLumaMinus8 !== null), y(r.bitDepthChromaMinus8 !== null), y(r.sequenceParameterSetExt !== null), e.push(252 | r.chromaFormat & 3), e.push(248 | r.bitDepthLumaMinus8 & 7), e.push(248 | r.bitDepthChromaMinus8 & 7), e.push(r.sequenceParameterSetExt.length);
    for (const t of r.sequenceParameterSetExt) {
      const i = t.byteLength;
      e.push(i >> 8), e.push(i & 255);
      for (let n = 0; n < i; n++)
        e.push(t[n]);
    }
  }
  return new Uint8Array(e);
}, Wi = (r) => {
  try {
    const e = Y(r);
    let t = 0;
    const i = e.getUint8(t++), n = e.getUint8(t++), a = e.getUint8(t++), s = e.getUint8(t++), o = e.getUint8(t++) & 3, c = e.getUint8(t++) & 31, l = [];
    for (let m = 0; m < c; m++) {
      const p = e.getUint16(t, !1);
      t += 2, l.push(r.subarray(t, t + p)), t += p;
    }
    const u = e.getUint8(t++), d = [];
    for (let m = 0; m < u; m++) {
      const p = e.getUint16(t, !1);
      t += 2, d.push(r.subarray(t, t + p)), t += p;
    }
    const f = {
      configurationVersion: i,
      avcProfileIndication: n,
      profileCompatibility: a,
      avcLevelIndication: s,
      lengthSizeMinusOne: o,
      sequenceParameterSets: l,
      pictureParameterSets: d,
      chromaFormat: null,
      bitDepthLumaMinus8: null,
      bitDepthChromaMinus8: null,
      sequenceParameterSetExt: null
    };
    if (Ss(n) && t + 4 <= r.length) {
      const m = e.getUint8(t++) & 3, p = e.getUint8(t++) & 7, h = e.getUint8(t++) & 7, g = e.getUint8(t++);
      f.chromaFormat = m, f.bitDepthLumaMinus8 = p, f.bitDepthChromaMinus8 = h;
      const w = [];
      for (let S = 0; S < g; S++) {
        const x = e.getUint16(t, !1);
        t += 2, w.push(r.subarray(t, t + x)), t += x;
      }
      f.sequenceParameterSetExt = w;
    }
    return f;
  } catch (e) {
    return N._error("Error deserializing AVC Decoder Configuration Record:", e), null;
  }
}, Ss = (r) => r !== 66 && r !== 77 && r !== 88, hc = {
  1: { num: 1, den: 1 },
  2: { num: 12, den: 11 },
  3: { num: 10, den: 11 },
  4: { num: 16, den: 11 },
  5: { num: 40, den: 33 },
  6: { num: 24, den: 11 },
  7: { num: 20, den: 11 },
  8: { num: 32, den: 11 },
  9: { num: 80, den: 33 },
  10: { num: 18, den: 11 },
  11: { num: 15, den: 11 },
  12: { num: 64, den: 33 },
  13: { num: 160, den: 99 },
  14: { num: 4, den: 3 },
  15: { num: 3, den: 2 },
  16: { num: 2, den: 1 }
}, $t = (r) => {
  try {
    const e = Ui(r), t = new Q(e);
    if (t.skipBits(1), t.skipBits(2), t.readBits(5) !== 7)
      return null;
    const n = t.readAlignedByte(), a = t.readAlignedByte(), s = t.readAlignedByte();
    R(t);
    let o = 1, c = 0, l = 0, u = 0;
    if ((n === 100 || n === 110 || n === 122 || n === 244 || n === 44 || n === 83 || n === 86 || n === 118 || n === 128 || n === 138 || n === 139 || n === 134 || n === 135 || n === 144) && (o = R(t), o === 3 && (u = t.readBits(1)), c = R(t), l = R(t), t.skipBits(1), t.readBits(1))) {
      for (let q = 0; q < (o !== 3 ? 8 : 12); q++)
        if (t.readBits(1)) {
          const ce = q < 6 ? 16 : 64;
          let X = 8, j = 8;
          for (let J = 0; J < ce; J++) {
            if (j !== 0) {
              const Z = pt(t);
              j = (X + Z + 256) % 256;
            }
            X = j === 0 ? X : j;
          }
        }
    }
    R(t);
    const d = R(t);
    if (d === 0)
      R(t);
    else if (d === 1) {
      t.skipBits(1), pt(t), pt(t);
      const H = R(t);
      for (let q = 0; q < H; q++)
        pt(t);
    }
    const f = R(t);
    t.skipBits(1);
    const m = R(t), p = R(t), h = t.readBits(1);
    h || t.skipBits(1);
    const g = 16 * (m + 1), w = 16 * (2 - h) * (p + 1);
    let S = g, x = w;
    if (t.skipBits(1), t.readBits(1)) {
      const H = R(t), q = R(t), ie = R(t), ce = R(t);
      let X, j;
      if ((u === 0 ? o : 0) === 0)
        X = 1, j = 2 - h;
      else {
        const Z = o === 3 ? 1 : 2, fe = o === 1 ? 2 : 1;
        X = Z, j = fe * (2 - h);
      }
      S -= X * (H + q), x -= j * (ie + ce);
    }
    if (S <= 0 || x <= 0)
      return null;
    let b = 2, k = 2, P = 2, _ = 0, E = { num: 1, den: 1 }, v = null, A = null, B = null, z = null;
    const U = t.pos;
    if (t.readBits(1)) {
      if (t.readBits(1)) {
        const Z = t.readBits(8);
        if (Z === 255)
          E = {
            num: t.readBits(16),
            den: t.readBits(16)
          };
        else {
          const fe = hc[Z];
          fe && (E = fe);
        }
      }
      t.readBits(1) && t.skipBits(1), t.readBits(1) && (t.skipBits(3), _ = t.readBits(1), t.readBits(1) && (b = t.readBits(8), k = t.readBits(8), P = t.readBits(8))), t.readBits(1) && (R(t), R(t)), t.readBits(1) && (t.skipBits(32), t.skipBits(32), t.skipBits(1));
      const j = t.readBits(1);
      j && Fa(t);
      const J = t.readBits(1);
      J && Fa(t), (j || J) && t.skipBits(1), t.skipBits(1), B = t.pos, z = t.readBits(1), z && (t.skipBits(1), R(t), R(t), R(t), R(t), v = Math.min(R(t), 16), A = Math.min(R(t), 16));
    }
    if (v === null) {
      y(A === null);
      const H = a & 16;
      if ((n === 44 || n === 86 || n === 100 || n === 110 || n === 122 || n === 244) && H)
        v = 0, A = 0;
      else {
        const q = m + 1, ie = p + 1, ce = (2 - h) * ie, X = s === 11 && H && (n === 66 || n === 77 || n === 88), j = Ei.find((Z) => Z.level >= (X ? 10 : s)) ?? se(Ei), J = Math.min(Math.floor(j.maxDpbMbs / (q * ce)), 16);
        v = J, A = Math.min(Math.max(J, f), 16);
      }
    }
    return y(A !== null), {
      emulationUnpreventedBytes: e,
      profileIdc: n,
      constraintFlags: a,
      levelIdc: s,
      frameMbsOnlyFlag: h,
      chromaFormatIdc: o,
      bitDepthLumaMinus8: c,
      bitDepthChromaMinus8: l,
      codedWidth: g,
      codedHeight: w,
      displayWidth: S,
      displayHeight: x,
      pixelAspectRatio: E,
      colourPrimaries: b,
      matrixCoefficients: P,
      transferCharacteristics: k,
      fullRangeFlag: _,
      numReorderFrames: v,
      maxDecFrameBuffering: A,
      vuiParametersFlagBitOffset: U,
      bitstreamRestrictionFlagBitOffset: B,
      bitstreamRestrictionFlag: z
    };
  } catch (e) {
    return N._error("Error parsing AVC SPS:", e), null;
  }
}, Fa = (r) => {
  const e = R(r);
  r.skipBits(4), r.skipBits(4);
  for (let t = 0; t <= e; t++)
    R(r), R(r), r.skipBits(1);
  r.skipBits(5), r.skipBits(5), r.skipBits(5), r.skipBits(5);
}, Ra = (r) => {
  y(r.bitstreamRestrictionFlag !== 1);
  const e = new Uint8Array(r.emulationUnpreventedBytes.byteLength + 64), t = new Q(r.emulationUnpreventedBytes), i = new Q(e);
  r.bitstreamRestrictionFlag === null ? (i.copyBits(r.vuiParametersFlagBitOffset, t), i.writeBits(1, 1), i.writeBits(1, 0), i.writeBits(1, 0), i.writeBits(1, 0), i.writeBits(1, 0), i.writeBits(1, 0), i.writeBits(1, 0), i.writeBits(1, 0), i.writeBits(1, 0)) : (y(r.bitstreamRestrictionFlagBitOffset !== null), i.copyBits(r.bitstreamRestrictionFlagBitOffset, t)), i.writeBits(1, 1), i.writeBits(1, 1), Yt(i, 2), Yt(i, 1), Yt(i, 16), Yt(i, 16), Yt(i, r.numReorderFrames), Yt(i, r.maxDecFrameBuffering), i.writeBits(1, 1), i.writeBits((8 - i.pos % 8) % 8, 0);
  const n = i.pos / 8;
  return y(Number.isInteger(n)), wd(e.subarray(0, n));
}, kd = (r, e) => {
  if (e.description) {
    const n = (te(e.description)[21] & 3) + 1;
    return ks(r, n);
  } else
    return fc(r);
}, Ci = (r, e) => {
  if (e.description) {
    const n = (te(e.description)[21] & 3) + 1;
    return uc(r, n);
  } else
    return ri(r);
}, ni = (r) => r >> 1 & 63, Vi = (r) => {
  try {
    const e = new Q(Ui(r));
    e.skipBits(16), e.readBits(4);
    const t = e.readBits(3), i = e.readBits(1), { general_profile_space: n, general_tier_flag: a, general_profile_idc: s, general_profile_compatibility_flags: o, general_constraint_indicator_flags: c, general_level_idc: l } = Td(e, t);
    R(e);
    const u = R(e);
    let d = 0;
    u === 3 && (d = e.readBits(1));
    const f = R(e), m = R(e);
    let p = f, h = m;
    if (e.readBits(1)) {
      const z = R(e), U = R(e), L = R(e), H = R(e);
      let q = 1, ie = 1;
      const ce = d === 0 ? u : 0;
      ce === 1 ? (q = 2, ie = 2) : ce === 2 && (q = 2, ie = 1), p -= (z + U) * q, h -= (L + H) * ie;
    }
    if (p <= 0 || h <= 0)
      return null;
    const g = R(e), w = R(e), S = R(e), C = e.readBits(1) ? 0 : t;
    let b = 0;
    for (let z = C; z <= t; z++)
      R(e), b = R(e), R(e);
    R(e), R(e), R(e), R(e), R(e), R(e), e.readBits(1) && e.readBits(1) && Sd(e), e.skipBits(1), e.skipBits(1), e.readBits(1) && (e.skipBits(4), e.skipBits(4), R(e), R(e), e.skipBits(1));
    const k = R(e);
    if (xd(e, k), e.readBits(1)) {
      const z = R(e);
      for (let U = 0; U < z; U++)
        e.skipBits(S + 4), e.skipBits(1);
    }
    e.skipBits(1), e.skipBits(1);
    let P = 2, _ = 2, E = 2, v = 0, A = 0, B = { num: 1, den: 1 };
    if (e.readBits(1)) {
      const z = Pd(e, t);
      B = z.pixelAspectRatio, P = z.colourPrimaries, _ = z.transferCharacteristics, E = z.matrixCoefficients, v = z.fullRangeFlag, A = z.minSpatialSegmentationIdc;
    }
    return {
      displayWidth: p,
      displayHeight: h,
      pixelAspectRatio: B,
      colourPrimaries: P,
      transferCharacteristics: _,
      matrixCoefficients: E,
      fullRangeFlag: v,
      // Can't exceed MaxDpbSize, which is at most 16. Bigger values would make us buffer absurd amounts of
      // frames
      maxDecFrameBuffering: Math.min(b + 1, 16),
      spsMaxSubLayersMinus1: t,
      spsTemporalIdNestingFlag: i,
      generalProfileSpace: n,
      generalTierFlag: a,
      generalProfileIdc: s,
      generalProfileCompatibilityFlags: o,
      generalConstraintIndicatorFlags: c,
      generalLevelIdc: l,
      chromaFormatIdc: u,
      bitDepthLumaMinus8: g,
      bitDepthChromaMinus8: w,
      minSpatialSegmentationIdc: A
    };
  } catch (e) {
    return N._error("Error parsing HEVC SPS:", e), null;
  }
}, si = (r) => {
  try {
    const e = [], t = [], i = [], n = [], a = [];
    for (const d of ri(r)) {
      const f = r.subarray(d.offset, d.offset + d.length), m = ni(f[0]);
      m === oe.VPS_NUT && e.length < 65535 ? e.push(f) : m === oe.SPS_NUT && t.length < 65535 ? t.push(f) : m === oe.PPS_NUT && i.length < 65535 ? i.push(f) : m === oe.PREFIX_SEI_NUT && n.length < 65535 ? n.push(f) : m === oe.SUFFIX_SEI_NUT && a.length < 65535 && a.push(f);
    }
    if (t.length === 0 || i.length === 0)
      return null;
    const o = Vi(t[0]);
    if (!o)
      return null;
    let c = 0;
    if (i.length > 0) {
      const d = i[0], f = new Q(Ui(d));
      f.skipBits(16), R(f), R(f), f.skipBits(1), f.skipBits(1), f.skipBits(3), f.skipBits(1), f.skipBits(1), R(f), R(f), pt(f), f.skipBits(1), f.skipBits(1), f.readBits(1) && R(f), pt(f), pt(f), f.skipBits(1), f.skipBits(1), f.skipBits(1), f.skipBits(1);
      const m = f.readBits(1), p = f.readBits(1);
      !m && !p ? c = 0 : m && !p ? c = 2 : !m && p ? c = 3 : c = 0;
    }
    const l = [
      ...e.length ? [
        {
          arrayCompleteness: 1,
          nalUnitType: oe.VPS_NUT,
          nalUnits: e
        }
      ] : [],
      ...t.length ? [
        {
          arrayCompleteness: 1,
          nalUnitType: oe.SPS_NUT,
          nalUnits: t
        }
      ] : [],
      ...i.length ? [
        {
          arrayCompleteness: 1,
          nalUnitType: oe.PPS_NUT,
          nalUnits: i
        }
      ] : [],
      // "array_completeness is 1 for arrays of all types of parameter sets, and 0 for all other arrays"
      ...n.length ? [
        {
          arrayCompleteness: 0,
          nalUnitType: oe.PREFIX_SEI_NUT,
          nalUnits: n
        }
      ] : [],
      ...a.length ? [
        {
          arrayCompleteness: 0,
          nalUnitType: oe.SUFFIX_SEI_NUT,
          nalUnits: a
        }
      ] : []
    ];
    return {
      configurationVersion: 1,
      generalProfileSpace: o.generalProfileSpace,
      generalTierFlag: o.generalTierFlag,
      generalProfileIdc: o.generalProfileIdc,
      generalProfileCompatibilityFlags: o.generalProfileCompatibilityFlags,
      generalConstraintIndicatorFlags: o.generalConstraintIndicatorFlags,
      generalLevelIdc: o.generalLevelIdc,
      minSpatialSegmentationIdc: o.minSpatialSegmentationIdc,
      parallelismType: c,
      chromaFormatIdc: o.chromaFormatIdc,
      bitDepthLumaMinus8: o.bitDepthLumaMinus8,
      bitDepthChromaMinus8: o.bitDepthChromaMinus8,
      avgFrameRate: 0,
      constantFrameRate: 0,
      numTemporalLayers: o.spsMaxSubLayersMinus1 + 1,
      temporalIdNested: o.spsTemporalIdNestingFlag,
      lengthSizeMinusOne: 3,
      arrays: l
    };
  } catch (e) {
    return N._error("Error building HEVC Decoder Configuration Record:", e), null;
  }
}, Td = (r, e) => {
  const t = r.readBits(2), i = r.readBits(1), n = r.readBits(5);
  let a = 0;
  for (let u = 0; u < 32; u++)
    a = a << 1 | r.readBits(1);
  const s = new Uint8Array(6);
  for (let u = 0; u < 6; u++)
    s[u] = r.readBits(8);
  const o = r.readBits(8), c = [], l = [];
  for (let u = 0; u < e; u++)
    c.push(r.readBits(1)), l.push(r.readBits(1));
  if (e > 0)
    for (let u = e; u < 8; u++)
      r.skipBits(2);
  for (let u = 0; u < e; u++)
    c[u] && r.skipBits(88), l[u] && r.skipBits(8);
  return {
    general_profile_space: t,
    general_tier_flag: i,
    general_profile_idc: n,
    general_profile_compatibility_flags: a,
    general_constraint_indicator_flags: s,
    general_level_idc: o
  };
}, Sd = (r) => {
  for (let e = 0; e < 4; e++)
    for (let t = 0; t < (e === 3 ? 2 : 6); t++)
      if (!r.readBits(1))
        R(r);
      else {
        const n = Math.min(64, 1 << 4 + (e << 1));
        e > 1 && pt(r);
        for (let a = 0; a < n; a++)
          pt(r);
      }
}, xd = (r, e) => {
  const t = [];
  for (let i = 0; i < e; i++)
    t[i] = Cd(r, i, e, t);
}, Cd = (r, e, t, i) => {
  let n = 0, a = 0, s = 0;
  if (e !== 0 && (a = r.readBits(1)), a) {
    if (e === t) {
      const c = R(r);
      s = e - (c + 1);
    } else
      s = e - 1;
    r.readBits(1), R(r);
    const o = i[s] ?? 0;
    for (let c = 0; c <= o; c++)
      (r.readBits(1) || r.readBits(1)) && n++;
  } else {
    const o = R(r), c = R(r);
    for (let l = 0; l < o; l++)
      R(r), r.readBits(1);
    for (let l = 0; l < c; l++)
      R(r), r.readBits(1);
    n = o + c;
  }
  return n;
}, Pd = (r, e) => {
  let t = 2, i = 2, n = 2, a = 0, s = 0, o = { num: 1, den: 1 };
  if (r.readBits(1)) {
    const c = r.readBits(8);
    if (c === 255)
      o = {
        num: r.readBits(16),
        den: r.readBits(16)
      };
    else {
      const l = hc[c];
      l && (o = l);
    }
  }
  return r.readBits(1) && r.readBits(1), r.readBits(1) && (r.readBits(3), a = r.readBits(1), r.readBits(1) && (t = r.readBits(8), i = r.readBits(8), n = r.readBits(8))), r.readBits(1) && (R(r), R(r)), r.readBits(1), r.readBits(1), r.readBits(1), r.readBits(1) && (R(r), R(r), R(r), R(r)), r.readBits(1) && (r.readBits(32), r.readBits(32), r.readBits(1) && R(r), r.readBits(1) && _d(r, !0, e)), r.readBits(1) && (r.readBits(1), r.readBits(1), r.readBits(1), s = R(r), R(r), R(r), R(r), R(r)), {
    pixelAspectRatio: o,
    colourPrimaries: t,
    transferCharacteristics: i,
    matrixCoefficients: n,
    fullRangeFlag: a,
    minSpatialSegmentationIdc: s
  };
}, _d = (r, e, t) => {
  let i = !1, n = !1, a = !1;
  i = r.readBits(1) === 1, n = r.readBits(1) === 1, (i || n) && (a = r.readBits(1) === 1, a && (r.readBits(8), r.readBits(5), r.readBits(1), r.readBits(5)), r.readBits(4), r.readBits(4), a && r.readBits(4), r.readBits(5), r.readBits(5), r.readBits(5));
  for (let s = 0; s <= t; s++) {
    const o = r.readBits(1) === 1;
    let c = !0;
    o || (c = r.readBits(1) === 1);
    let l = !1;
    c ? R(r) : l = r.readBits(1) === 1;
    let u = 1;
    l || (u = R(r) + 1), i && Ma(r, u, a), n && Ma(r, u, a);
  }
}, Ma = (r, e, t) => {
  for (let i = 0; i < e; i++)
    R(r), R(r), t && (R(r), R(r)), r.readBits(1);
}, Ed = (r) => {
  const e = [];
  e.push(r.configurationVersion), e.push((r.generalProfileSpace & 3) << 6 | (r.generalTierFlag & 1) << 5 | r.generalProfileIdc & 31), e.push(r.generalProfileCompatibilityFlags >>> 24 & 255), e.push(r.generalProfileCompatibilityFlags >>> 16 & 255), e.push(r.generalProfileCompatibilityFlags >>> 8 & 255), e.push(r.generalProfileCompatibilityFlags & 255), e.push(...r.generalConstraintIndicatorFlags), e.push(r.generalLevelIdc & 255), e.push(240 | r.minSpatialSegmentationIdc >> 8 & 15), e.push(r.minSpatialSegmentationIdc & 255), e.push(252 | r.parallelismType & 3), e.push(252 | r.chromaFormatIdc & 3), e.push(248 | r.bitDepthLumaMinus8 & 7), e.push(248 | r.bitDepthChromaMinus8 & 7), e.push(r.avgFrameRate >> 8 & 255), e.push(r.avgFrameRate & 255), e.push((r.constantFrameRate & 3) << 6 | (r.numTemporalLayers & 7) << 3 | (r.temporalIdNested & 1) << 2 | r.lengthSizeMinusOne & 3), e.push(r.arrays.length & 255);
  for (const t of r.arrays) {
    e.push((t.arrayCompleteness & 1) << 7 | 0 | t.nalUnitType & 63), e.push(t.nalUnits.length >> 8 & 255), e.push(t.nalUnits.length & 255);
    for (const i of t.nalUnits) {
      e.push(i.length >> 8 & 255), e.push(i.length & 255);
      for (let n = 0; n < i.length; n++)
        e.push(i[n]);
    }
  }
  return new Uint8Array(e);
}, mc = (r) => {
  try {
    const e = Y(r);
    let t = 0;
    const i = e.getUint8(t++), n = e.getUint8(t++), a = n >> 6 & 3, s = n >> 5 & 1, o = n & 31, c = e.getUint32(t, !1);
    t += 4;
    const l = r.subarray(t, t + 6);
    t += 6;
    const u = e.getUint8(t++), d = (e.getUint8(t++) & 15) << 8 | e.getUint8(t++), f = e.getUint8(t++) & 3, m = e.getUint8(t++) & 3, p = e.getUint8(t++) & 7, h = e.getUint8(t++) & 7, g = e.getUint16(t, !1);
    t += 2;
    const w = e.getUint8(t++), S = w >> 6 & 3, x = w >> 3 & 7, C = w >> 2 & 1, b = w & 3, k = e.getUint8(t++), P = [];
    for (let _ = 0; _ < k; _++) {
      const E = e.getUint8(t++), v = E >> 7 & 1, A = E & 63, B = e.getUint16(t, !1);
      t += 2;
      const z = [];
      for (let U = 0; U < B; U++) {
        const L = e.getUint16(t, !1);
        t += 2, z.push(r.subarray(t, t + L)), t += L;
      }
      P.push({
        arrayCompleteness: v,
        nalUnitType: A,
        nalUnits: z
      });
    }
    return {
      configurationVersion: i,
      generalProfileSpace: a,
      generalTierFlag: s,
      generalProfileIdc: o,
      generalProfileCompatibilityFlags: c,
      generalConstraintIndicatorFlags: l,
      generalLevelIdc: u,
      minSpatialSegmentationIdc: d,
      parallelismType: f,
      chromaFormatIdc: m,
      bitDepthLumaMinus8: p,
      bitDepthChromaMinus8: h,
      avgFrameRate: g,
      constantFrameRate: S,
      numTemporalLayers: x,
      temporalIdNested: C,
      lengthSizeMinusOne: b,
      arrays: P
    };
  } catch (e) {
    return N._error("Error deserializing HEVC Decoder Configuration Record:", e), null;
  }
};
var Ee;
(function(r) {
  r[r.audAllowed = 0] = "audAllowed", r[r.beforeFirstVcl = 1] = "beforeFirstVcl", r[r.afterFirstVcl = 2] = "afterFirstVcl", r[r.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", r[r.noMoreDataAllowed = 4] = "noMoreDataAllowed";
})(Ee || (Ee = {}));
const vd = (r, e) => {
  const t = /* @__PURE__ */ new Set();
  let i = Ee.audAllowed;
  for (const a of Ci(r, e)) {
    if (i === Ee.noMoreDataAllowed) {
      t.add(a.offset);
      continue;
    }
    const s = ni(r[a.offset]);
    if (i === Ee.eoBitstreamAllowed && s !== 37) {
      t.add(a.offset);
      continue;
    }
    let o = !1;
    s === 35 ? i > Ee.audAllowed ? o = !0 : i = Ee.beforeFirstVcl : s <= 31 ? i > Ee.afterFirstVcl ? o = !0 : i = Ee.afterFirstVcl : s === 36 ? i !== Ee.afterFirstVcl ? o = !0 : i = Ee.eoBitstreamAllowed : s === 37 ? i < Ee.afterFirstVcl ? o = !0 : i = Ee.noMoreDataAllowed : s === 32 || s === 33 || s === 34 || s === 39 || s >= 41 && s <= 44 || s >= 48 && s <= 55 ? i > Ee.beforeFirstVcl ? o = !0 : i = Ee.beforeFirstVcl : (s === 38 || s === 40 || s >= 45 && s <= 47 || s >= 56 && s <= 63) && i < Ee.afterFirstVcl && (o = !0), o && t.add(a.offset);
  }
  if (t.size === 0)
    return null;
  const n = [];
  for (const a of Ci(r, e))
    t.has(a.offset) || n.push(r.subarray(a.offset, a.offset + a.length));
  return kd(n, e);
}, Id = {
  1: { colourPrimaries: 5, transferCharacteristics: 6, matrixCoefficients: 5 },
  // CS_BT_601
  2: { colourPrimaries: 1, transferCharacteristics: 1, matrixCoefficients: 1 },
  // CS_BT_709
  3: { colourPrimaries: 6, transferCharacteristics: 6, matrixCoefficients: 6 },
  // CS_SMPTE_170
  4: { colourPrimaries: 7, transferCharacteristics: 7, matrixCoefficients: 7 },
  // CS_SMPTE_240
  5: { colourPrimaries: 9, transferCharacteristics: 14, matrixCoefficients: 9 },
  // CS_BT_2020
  7: { colourPrimaries: 1, transferCharacteristics: 13, matrixCoefficients: 0 }
  // CS_RGB (sRGB)
}, xs = (r) => {
  const e = new Q(r);
  if (e.readBits(2) !== 2)
    return null;
  const i = e.readBits(1), a = (e.readBits(1) << 1) + i;
  if (a === 3 && e.skipBits(1), e.readBits(1) === 1 || e.readBits(1) !== 0 || (e.skipBits(2), e.readBits(24) !== 4817730))
    return null;
  let l = 8;
  a >= 2 && (l = e.readBits(1) ? 12 : 10);
  const u = e.readBits(3);
  let d = 0, f = 0;
  if (u !== 7)
    if (f = e.readBits(1), a === 1 || a === 3) {
      const _ = e.readBits(1), E = e.readBits(1);
      d = !_ && !E ? 3 : _ && !E ? 2 : 1, e.skipBits(1);
    } else
      d = 1;
  else
    d = 3, f = 1, (a === 1 || a === 3) && e.skipBits(1);
  const m = e.readBits(16), p = e.readBits(16), h = m + 1, g = p + 1, w = h * g;
  let S = se(gr).level;
  for (const P of gr)
    if (w <= P.maxPictureSize) {
      S = P.level;
      break;
    }
  const x = Id[u], C = x?.colourPrimaries ?? 2, b = x?.transferCharacteristics ?? 2, k = x?.matrixCoefficients ?? 2;
  return {
    profile: a,
    level: S,
    bitDepth: l,
    chromaSubsampling: d,
    videoFullRangeFlag: f,
    colourPrimaries: C,
    transferCharacteristics: b,
    matrixCoefficients: k
  };
}, Ad = (r) => r.colourPrimaries !== 2 || r.transferCharacteristics !== 2 || r.matrixCoefficients !== 2, pc = function* (r) {
  const e = new Q(r), t = () => {
    let i = 0;
    for (let n = 0; n < 8; n++) {
      const a = e.readAlignedByte();
      if (i += (a & 127) * 2 ** (n * 7), !(a & 128))
        break;
      if (n === 7 && a & 128)
        return null;
    }
    return i > 2 ** 32 - 1 ? null : i;
  };
  for (; e.getBitsLeft() >= 8; ) {
    e.skipBits(1);
    const i = e.readBits(4), n = e.readBits(1), a = e.readBits(1);
    e.skipBits(1), n && e.skipBits(8);
    let s;
    if (a) {
      const o = t();
      if (o === null)
        return;
      s = o;
    } else
      s = Math.floor(e.getBitsLeft() / 8);
    y(e.pos % 8 === 0), yield {
      type: i,
      data: r.subarray(e.pos / 8, e.pos / 8 + s)
    }, e.skipBits(s * 8);
  }
}, Kr = (r) => {
  for (const { type: e, data: t } of pc(r)) {
    if (e !== 1)
      continue;
    const i = new Q(t), n = i.readBits(3);
    i.readBits(1);
    const a = i.readBits(1);
    let s = 0, o = 0, c = 0;
    if (a)
      s = i.readBits(5);
    else {
      const E = i.readBits(1);
      let v = 0;
      if (E) {
        if (i.skipBits(32), i.skipBits(32), i.readBits(1)) {
          let U = 0;
          for (; U < 32 && !i.readBits(1); )
            U++;
          U < 32 && i.skipBits(U);
        }
        v = i.readBits(1), v && (c = i.readBits(5), i.skipBits(32), i.skipBits(5), i.skipBits(5));
      }
      const A = i.readBits(1), B = i.readBits(5);
      for (let z = 0; z <= B; z++) {
        i.skipBits(12);
        const U = i.readBits(5);
        if (z === 0 && (s = U), U > 7) {
          const L = i.readBits(1);
          z === 0 && (o = L);
        }
        if (v && i.readBits(1)) {
          const H = c + 1;
          i.skipBits(H), i.skipBits(H), i.skipBits(1);
        }
        A && i.readBits(1) && i.skipBits(4);
      }
    }
    const l = i.readBits(4), u = i.readBits(4), d = l + 1;
    i.skipBits(d);
    const f = u + 1;
    i.skipBits(f);
    let m = 0;
    if (a ? m = 0 : m = i.readBits(1), m && (i.skipBits(4), i.skipBits(3)), i.skipBits(1), i.skipBits(1), i.skipBits(1), !a) {
      i.skipBits(1), i.skipBits(1), i.skipBits(1), i.skipBits(1);
      const E = i.readBits(1);
      E && (i.skipBits(1), i.skipBits(1));
      const v = i.readBits(1);
      let A = 0;
      v ? A = 2 : A = i.readBits(1), A > 0 && (i.readBits(1) || i.skipBits(1)), E && i.skipBits(3);
    }
    i.skipBits(1), i.skipBits(1), i.skipBits(1);
    const p = i.readBits(1);
    let h = 8;
    n === 2 && p ? h = i.readBits(1) ? 12 : 10 : n <= 2 && (h = p ? 10 : 8);
    let g = 0;
    n !== 1 && (g = i.readBits(1));
    let w = 2, S = 2, x = 2;
    i.readBits(1) && (w = i.readBits(8), S = i.readBits(8), x = i.readBits(8));
    let b = 0, k = 1, P = 1, _ = 0;
    return g ? b = i.readBits(1) : w === 1 && S === 13 && x === 0 ? (b = 1, k = 0, P = 0) : (b = i.readBits(1), n === 0 ? (k = 1, P = 1) : n === 1 ? (k = 0, P = 0) : h === 12 ? (k = i.readBits(1), P = k ? i.readBits(1) : 0) : (k = 1, P = 0), k && P && (_ = i.readBits(2))), {
      profile: n,
      level: s,
      tier: o,
      bitDepth: h,
      monochrome: g,
      chromaSubsamplingX: k,
      chromaSubsamplingY: P,
      chromaSamplePosition: _,
      videoFullRangeFlag: b,
      colourPrimaries: w,
      transferCharacteristics: S,
      matrixCoefficients: x
    };
  }
  return null;
}, gc = (r) => r.colourPrimaries !== 2 || r.transferCharacteristics !== 2 || r.matrixCoefficients !== 2, yc = (r) => {
  if (r.length < 28)
    return null;
  const t = Y(r);
  return t.getUint32(4) !== 1768124518 || t.getUint16(8) < 20 ? null : {
    fullRange: !1,
    // ProRes is always limited range
    colourPrimaries: t.getUint8(22),
    transferCharacteristics: t.getUint8(23),
    matrixCoefficients: t.getUint8(24)
  };
}, Hi = (r) => {
  if (r.byteLength < 19)
    throw new Error("Invalid Opus identification header: too short.");
  const e = Y(r), t = e.getUint8(9), i = e.getUint16(10, !0), n = e.getUint32(12, !0), a = e.getInt16(16, !0), s = e.getUint8(18);
  let o = null;
  return s && (o = r.subarray(19)), {
    outputChannelCount: t,
    preSkip: i,
    inputSampleRate: n,
    outputGain: a,
    channelMappingFamily: s,
    channelMappingTable: o
  };
}, Bd = [
  480,
  960,
  1920,
  2880,
  480,
  960,
  1920,
  2880,
  480,
  960,
  1920,
  2880,
  480,
  960,
  480,
  960,
  120,
  240,
  480,
  960,
  120,
  240,
  480,
  960,
  120,
  240,
  480,
  960,
  120,
  240,
  480,
  960
], Cs = (r) => {
  const e = r[0] >> 3, t = r[0] & 3;
  let i;
  return t === 0 ? i = 1 : t === 1 || t === 2 ? i = 2 : i = r[1] & 63, {
    durationInSamples: Bd[e] * i
  };
}, wc = (r) => {
  if (r.length < 7)
    throw new Error("Setup header is too short.");
  if (r[0] !== 5)
    throw new Error("Wrong packet type in Setup header.");
  if (String.fromCharCode(...r.slice(1, 7)) !== "vorbis")
    throw new Error("Invalid packet signature in Setup header.");
  const t = r.length, i = new Uint8Array(t);
  for (let d = 0; d < t; d++)
    i[d] = r[t - 1 - d];
  const n = new Q(i);
  let a = 0;
  for (; n.getBitsLeft() > 97; )
    if (n.readBits(1) === 1) {
      a = n.pos;
      break;
    }
  if (a === 0)
    throw new Error("Invalid Setup header: framing bit not found.");
  let s = 0, o = !1, c = 0;
  for (; n.getBitsLeft() >= 97; ) {
    const d = n.pos, f = n.readBits(8), m = n.readBits(16), p = n.readBits(16);
    if (f > 63 || m !== 0 || p !== 0) {
      n.pos = d;
      break;
    }
    if (n.skipBits(1), s++, s > 64)
      break;
    n.clone().readBits(6) + 1 === s && (o = !0, c = s);
  }
  if (!o)
    throw new Error("Invalid Setup header: mode header not found.");
  if (c > 63)
    throw new Error(`Unsupported mode count: ${c}.`);
  const l = c;
  n.pos = 0, n.skipBits(a);
  const u = Array(l).fill(0);
  for (let d = l - 1; d >= 0; d--)
    n.skipBits(40), u[d] = n.readBits(1);
  return { modeBlockflags: u };
}, Li = (r, e, t) => {
  switch (r) {
    case "avc": {
      for (const i of dc(t, e)) {
        const n = t[i.offset], a = $r(n);
        if (a >= we.NON_IDR_SLICE && a <= we.SLICE_DPC)
          return "delta";
        if (a === we.IDR)
          return "key";
        if (a === we.SEI && !Er()) {
          const s = t.subarray(i.offset, i.offset + i.length), o = Ui(s);
          let c = 1;
          do {
            let l = 0;
            for (; ; ) {
              const f = o[c++];
              if (f === void 0 || (l += f, f < 255))
                break;
            }
            let u = 0;
            for (; ; ) {
              const f = o[c++];
              if (f === void 0 || (u += f, f < 255))
                break;
            }
            if (l === 6) {
              const f = new Q(o);
              f.pos = 8 * c;
              let m = -1;
              try {
                m = R(f);
              } catch {
              }
              const p = f.readBits(1);
              if (m === 0 && p === 1)
                return "key";
            }
            c += u;
          } while (c < o.length - 1);
        }
      }
      return "delta";
    }
    case "hevc": {
      for (const i of Ci(t, e)) {
        const n = ni(t[i.offset]);
        if (n < oe.BLA_W_LP)
          return "delta";
        if (n <= oe.RSV_IRAP_VCL23)
          return "key";
      }
      return "delta";
    }
    case "vp8":
      return (t[0] & 1) === 0 ? "key" : "delta";
    case "vp9": {
      const i = new Q(t);
      if (i.readBits(2) !== 2)
        return null;
      const n = i.readBits(1);
      return (i.readBits(1) << 1) + n === 3 && i.skipBits(1), i.readBits(1) ? null : i.readBits(1) === 0 ? "key" : "delta";
    }
    case "av1": {
      let i = !1;
      for (const { type: n, data: a } of pc(t))
        if (n === 1) {
          const s = new Q(a);
          s.skipBits(4), i = !!s.readBits(1);
        } else if (n === 3 || n === 6 || n === 7) {
          if (i)
            return "key";
          const s = new Q(a);
          if (s.readBits(1))
            return null;
          const c = s.readBits(2), l = s.readBits(1);
          return c === 0 && l === 1 ? "key" : "delta";
        }
      return null;
    }
    case "prores":
      return "key";
    default:
      ye(r), y(!1);
  }
}, Fd = (r, e) => {
  if (r === "vp8")
    return e[0] >> 4 & 1;
  if (r === "vp9") {
    const t = (n) => {
      const a = new Q(n);
      a.skipBits(2);
      const s = a.readBits(1), o = a.readBits(1);
      return s === 1 && o === 1 && a.skipBits(1), a.readBits(1) === 1 ? !0 : (a.skipBits(1), a.readBits(1) === 1);
    }, i = e[e.length - 1];
    if ((i & 224) === 192) {
      const n = (i & 7) + 1, a = (i >> 3 & 3) + 1, s = e.length - (2 + n * a);
      if (e[s] === i) {
        let o = 0, c = 0;
        for (let l = 0; l < n; l++) {
          let u = 0;
          for (let d = 0; d < a; d++)
            u += e[s + 1 + l * a + d] * 2 ** (8 * d);
          t(e.subarray(c, c + u)) && o++, c += u;
        }
        return o;
      }
    }
    return t(e) ? 1 : 0;
  }
  return 1;
}, Ps = (r, e) => r === "truehd" ? (e.byteLength >= 8 ? Y(e).getUint32(4) : null) === Al ? "key" : "delta" : "key", Rd = (r, e, t, i) => {
  const { sampleRate: n, numberOfChannels: a } = e;
  if (t.length === 0)
    return 0;
  switch (r) {
    case "aac": {
      if (e.description) {
        const c = Gt(te(e.description));
        if (c.coreSampleRate === null)
          throw new Error("Invalid AAC sampling frequency index.");
        return c.frameLength / c.coreSampleRate;
      }
      if (t.length < At || t[0] !== 255 || t[1] >> 4 !== 15)
        throw new Error("Invalid ADTS frame header.");
      const s = kt[t[2] >> 2 & 15];
      if (s === void 0)
        throw new Error("Invalid AAC sampling frequency index.");
      return 1024 * ((t[6] & 3) + 1) / s;
    }
    case "opus":
      return Cs(t).durationInSamples / zt;
    case "mp3": {
      if (t.length < Ar)
        throw new Error("Invalid MP3 frame header.");
      const s = Y(t).getUint32(0), { header: o } = ls(s, null);
      if (!o)
        throw new Error("Invalid MP3 frame header.");
      return o.audioSamplesInFrame / o.sampleRate;
    }
    case "vorbis": {
      y(e.description);
      const s = te(e.description);
      let o = 1;
      const c = [];
      for (let h = 0; h < 2; h++) {
        let g = 0;
        for (; ; ) {
          const w = s[o++];
          if (g += w, w < 255)
            break;
        }
        c.push(g);
      }
      const l = Y(s).getUint32(o + 12, !0), u = s[o + 28], d = s.subarray(o + c[0] + c[1]), f = {
        codec: "vorbis",
        vorbisInfo: {
          blocksizes: [
            1 << (u & 15),
            1 << (u >> 4)
          ],
          modeBlockflags: wc(d).modeBlockflags
        }
      }, m = i ? Si(i, f, null).vorbisBlockSize : null, { durationInSamples: p } = Si(t, f, m);
      return p / l;
    }
    case "flac": {
      if (t.length < 4 || (t[0] << 8 | t[1]) >> 1 !== 32764)
        throw new Error("Invalid FLAC frame header.");
      const s = su(t[2] >> 4);
      if (s === null)
        throw new Error("Invalid FLAC block size.");
      y(e.description);
      const o = te(e.description), c = o[18] << 12 | o[19] << 4 | o[20] >> 4, l = au(t[2] & 15, c);
      if (l === null)
        throw new Error("Invalid FLAC sample rate.");
      const u = _e.tempFromBytes(t);
      u.skip(4), ou(u);
      const d = cu(u, s), f = lu(u, l);
      if (!f)
        throw new Error("Invalid FLAC sample rate.");
      return d / f;
    }
    case "ac3": {
      let s = 0, o = 0;
      for (; o < t.length; ) {
        if (o + 5 > t.length || t[o] !== 11 || t[o + 1] !== 119)
          throw new Error("Invalid AC-3 syncframe.");
        const c = t[o + 4] >> 6, l = t[o + 4] & 63;
        if (c === 3 || 3 * l >= Qn.length)
          throw new Error("Invalid AC-3 syncframe.");
        s += kc / hr[c], o += Qn[3 * l + c];
      }
      return s;
    }
    case "eac3": {
      const s = vs(t);
      if (!s)
        throw new Error("Invalid E-AC-3 syncframes.");
      const o = t[4] >> 6, c = o === 3 ? us[t[4] >> 4 & 3] : hr[o];
      if (c === void 0)
        throw new Error("Invalid E-AC-3 sample rate.");
      return 256 * s.reduce((u, d) => u + d.blockCount, 0) / c;
    }
    case "dts": {
      if (t.length >= 9 && Y(t).getUint32(0) === zd) {
        const o = ((t[4] & 1) << 6 | t[5] >> 2) + 1, c = Cc[t[8] >> 2 & 15];
        if (c === 0)
          throw new Error("Invalid DTS sample rate.");
        return Xn * o / c;
      }
      const s = qi(t);
      if (!s)
        throw new Error("Invalid DTS frame.");
      return s.sampleCount / s.sampleRate;
    }
    case "truehd": {
      const s = n % 44100 === 0 ? 44100 : 48e3;
      let o = 0, c = 0;
      for (; c < t.length; ) {
        const l = c + 2 <= t.length ? 2 * ((t[c] & 15) << 8 | t[c + 1]) : 0;
        if (l < 4 || c + l > t.length)
          throw new Error("Invalid TrueHD access unit.");
        o += 40 / s, c += l;
      }
      return o;
    }
    case "pcm-s16":
    case "pcm-s16be":
    case "pcm-s24":
    case "pcm-s24be":
    case "pcm-s32":
    case "pcm-s32be":
    case "pcm-f32":
    case "pcm-f32be":
    case "pcm-f64":
    case "pcm-f64be":
    case "pcm-u8":
    case "pcm-s8":
    case "ulaw":
    case "alaw":
      return Math.floor(t.length / (Le(r).sampleSize * a)) / n;
    default:
      ye(r), y(!1);
  }
};
var Kn;
(function(r) {
  r[r.STREAMINFO = 0] = "STREAMINFO", r[r.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", r[r.PICTURE = 6] = "PICTURE";
})(Kn || (Kn = {}));
const za = (r, e) => {
  const t = Y(r);
  let i = 0;
  if (r.length < 4)
    return;
  const n = t.getUint32(i, !0);
  i += 4;
  const a = Ye.decode(r.subarray(i, i + n));
  if (i += n, n > 0 && (e.raw ??= {}, e.raw.vendor ??= a), i + 4 > r.length)
    return;
  const s = t.getUint32(i, !0);
  i += 4;
  for (let o = 0; o < s && !(i + 4 > r.length); o++) {
    const c = t.getUint32(i, !0);
    i += 4;
    const l = Ye.decode(r.subarray(i, i + c));
    i += c;
    const u = l.indexOf("=");
    if (u === -1)
      continue;
    const d = l.slice(0, u).toUpperCase(), f = l.slice(u + 1);
    switch (e.raw ??= {}, Array.isArray(e.raw[d]) ? e.raw[d].push(f) : typeof e.raw[d] == "string" ? e.raw[d] = [e.raw[d], f] : e.raw[d] ??= f, d) {
      case "TITLE":
        e.title ??= f;
        break;
      case "DESCRIPTION":
        e.description ??= f;
        break;
      case "ARTIST":
        e.artist ??= f;
        break;
      case "ALBUM":
        e.album ??= f;
        break;
      case "ALBUMARTIST":
        e.albumArtist ??= f;
        break;
      case "COMMENT":
        e.comment ??= f;
        break;
      case "LYRICS":
        e.lyrics ??= f;
        break;
      case "TRACKNUMBER":
        {
          const m = f.split("/"), p = Number.parseInt(m[0], 10), h = m[1] && Number.parseInt(m[1], 10);
          Number.isInteger(p) && p > 0 && (e.trackNumber ??= p), h && Number.isInteger(h) && h > 0 && (e.tracksTotal ??= h);
        }
        break;
      case "TRACKTOTAL":
        {
          const m = Number.parseInt(f, 10);
          Number.isInteger(m) && m > 0 && (e.tracksTotal ??= m);
        }
        break;
      case "DISCNUMBER":
        {
          const m = f.split("/"), p = Number.parseInt(m[0], 10), h = m[1] && Number.parseInt(m[1], 10);
          Number.isInteger(p) && p > 0 && (e.discNumber ??= p), h && Number.isInteger(h) && h > 0 && (e.discsTotal ??= h);
        }
        break;
      case "DISCTOTAL":
        {
          const m = Number.parseInt(f, 10);
          Number.isInteger(m) && m > 0 && (e.discsTotal ??= m);
        }
        break;
      case "DATE":
        {
          const m = bi(f);
          m && (e.date ??= m);
        }
        break;
      case "BPM":
        {
          const m = Number.parseInt(f, 10);
          Number.isInteger(m) && m > 0 && (e.beatsPerMinute ??= m);
        }
        break;
      case "GENRE":
        e.genre ??= f;
        break;
      case "METADATA_BLOCK_PICTURE":
        try {
          const m = gl(f), p = Y(m), h = p.getUint32(0, !1), g = p.getUint32(4, !1), w = Ye.decode(m.subarray(8, 8 + g)), S = p.getUint32(8 + g, !1), x = Ye.decode(m.subarray(12 + g, 12 + g + S)), C = p.getUint32(g + S + 28), b = m.subarray(g + S + 32, g + S + 32 + C);
          e.images ??= [], e.images.push({
            data: b,
            mimeType: w,
            kind: h === 3 ? "coverFront" : h === 4 ? "coverBack" : "unknown",
            name: void 0,
            description: x || void 0
          });
        } catch {
        }
        break;
    }
  }
}, _s = [2, 1, 2, 3, 3, 4, 4, 5], bc = (r) => {
  if (r.length < 7 || r[0] !== 11 || r[1] !== 119)
    return null;
  const e = new Q(r);
  e.skipBits(16), e.skipBits(16);
  const t = e.readBits(2);
  if (t === 3)
    return null;
  const i = e.readBits(6), n = e.readBits(5);
  if (n > 8)
    return null;
  const a = e.readBits(3), s = e.readBits(3);
  (s & 1) !== 0 && s !== 1 && e.skipBits(2), (s & 4) !== 0 && e.skipBits(2), s === 2 && e.skipBits(2);
  const o = e.readBits(1), c = Math.floor(i / 2);
  return { fscod: t, bsid: n, bsmod: a, acmod: s, lfeon: o, bitRateCode: c };
}, Qn = [
  // frmsizecod, [48kHz, 44.1kHz, 32kHz] in bytes
  128,
  138,
  192,
  128,
  140,
  192,
  160,
  174,
  240,
  160,
  176,
  240,
  192,
  208,
  288,
  192,
  210,
  288,
  224,
  242,
  336,
  224,
  244,
  336,
  256,
  278,
  384,
  256,
  280,
  384,
  320,
  348,
  480,
  320,
  350,
  480,
  384,
  416,
  288 * 2,
  384,
  418,
  288 * 2,
  448,
  486,
  336 * 2,
  448,
  488,
  336 * 2,
  256 * 2,
  278 * 2,
  384 * 2,
  256 * 2,
  279 * 2,
  384 * 2,
  320 * 2,
  348 * 2,
  480 * 2,
  320 * 2,
  349 * 2,
  480 * 2,
  384 * 2,
  417 * 2,
  576 * 2,
  384 * 2,
  418 * 2,
  576 * 2,
  448 * 2,
  487 * 2,
  672 * 2,
  448 * 2,
  488 * 2,
  672 * 2,
  512 * 2,
  557 * 2,
  768 * 2,
  512 * 2,
  558 * 2,
  768 * 2,
  640 * 2,
  696 * 2,
  960 * 2,
  640 * 2,
  697 * 2,
  960 * 2,
  768 * 2,
  835 * 2,
  1152 * 2,
  768 * 2,
  836 * 2,
  1152 * 2,
  896 * 2,
  975 * 2,
  1344 * 2,
  896 * 2,
  976 * 2,
  1344 * 2,
  1024 * 2,
  1114 * 2,
  1536 * 2,
  1024 * 2,
  1115 * 2,
  1536 * 2,
  1152 * 2,
  1253 * 2,
  1728 * 2,
  1152 * 2,
  1254 * 2,
  1728 * 2,
  1280 * 2,
  1393 * 2,
  1920 * 2,
  1280 * 2,
  1394 * 2,
  1920 * 2
], kc = 1536, Es = [1, 2, 3, 6], Tc = (r) => {
  if (r.length < 6 || r[0] !== 11 || r[1] !== 119)
    return null;
  const e = new Q(r);
  e.skipBits(16);
  const t = e.readBits(2);
  if (e.skipBits(3), t !== 0 && t !== 2)
    return null;
  const i = e.readBits(11), n = e.readBits(2);
  let a = 0, s;
  n === 3 ? (a = e.readBits(2), s = 3) : s = e.readBits(2);
  const o = e.readBits(3), c = e.readBits(1), l = e.readBits(5);
  if (l < 11 || l > 16)
    return null;
  const u = Es[s];
  let d;
  n < 3 ? d = hr[n] / 1e3 : d = us[a] / 1e3;
  const f = Math.round((i + 1) * d / (u * 16)), m = 0;
  let p = 0, h = 0, g = 2 * (i + 1);
  for (; g + 2 <= r.length && (e.seekToByte(g), !(e.readBits(16) !== 2935 || e.readBits(2) !== 1)); ) {
    e.skipBits(3);
    const S = e.readBits(11);
    e.skipBits(4);
    const x = e.readBits(3);
    if (e.skipBits(11), e.readBits(1) && e.skipBits(8), x === 0 && (e.skipBits(5), e.readBits(1) && e.skipBits(8)), e.readBits(1)) {
      const C = e.readBits(16);
      for (let b = 0; b < 8; b++)
        C & 1 << 10 - b && (h |= 1 << b);
      C & 2 && (h |= 256);
    }
    p++, g += 2 * (S + 1);
  }
  return {
    dataRate: f,
    substreams: [{
      fscod: n,
      fscod2: a,
      bsid: l,
      bsmod: m,
      acmod: o,
      lfeon: c,
      numDepSub: p,
      chanLoc: h
    }]
  };
}, vs = (r) => {
  const e = [];
  let t = 0;
  for (; t < r.length; ) {
    if (t + 6 > r.length || r[t] !== 11 || r[t + 1] !== 119)
      return null;
    const i = r[t + 2] >> 6, n = (r[t + 2] & 7) << 8 | r[t + 3], s = r[t + 4] >> 6 === 3 ? 3 : r[t + 4] >> 4 & 3, o = r[t + 5] >> 3, c = 2 * (n + 1);
    if (o <= 10 || t + c > r.length)
      return null;
    if (i === 1) {
      const l = se(e);
      if (!l)
        return null;
      l.size += c;
    } else
      e.push({
        offset: t,
        size: c,
        blockCount: Es[s]
      });
    t += c;
  }
  return e;
}, Md = (r) => {
  if (r.length < 2)
    return null;
  const e = new Q(r), t = e.readBits(13), i = e.readBits(3), n = [];
  for (let a = 0; a <= i && !(Math.ceil(e.pos / 8) + 3 > r.length); a++) {
    const s = e.readBits(2), o = e.readBits(5);
    e.skipBits(1), e.skipBits(1);
    const c = e.readBits(3), l = e.readBits(3), u = e.readBits(1);
    e.skipBits(3);
    const d = e.readBits(4);
    let f = 0;
    d > 0 ? f = e.readBits(9) : e.skipBits(1), n.push({
      fscod: s,
      fscod2: null,
      bsid: o,
      bsmod: c,
      acmod: l,
      lfeon: u,
      numDepSub: d,
      chanLoc: f
    });
  }
  return n.length === 0 ? null : { dataRate: t, substreams: n };
}, Sc = (r) => {
  const e = r.substreams[0];
  return y(e), e.fscod < 3 ? hr[e.fscod] : e.fscod2 !== null && e.fscod2 < 3 ? us[e.fscod2] : null;
}, xc = (r) => {
  const e = r.substreams[0];
  y(e);
  let t = _s[e.acmod] + e.lfeon;
  if (e.numDepSub > 0) {
    const i = [2, 2, 1, 1, 2, 2, 2, 1, 1];
    for (let n = 0; n < 9; n++)
      e.chanLoc & 1 << n && (t += i[n]);
  }
  return t;
}, zd = 2147385345, Dd = 1683496997, gi = 18, Gn = 10, Od = 4096, Xn = 32, Is = 20, Nd = 8, Cc = [
  0,
  8e3,
  16e3,
  32e3,
  0,
  0,
  11025,
  22050,
  44100,
  0,
  0,
  12e3,
  24e3,
  48e3,
  96e3,
  192e3
], Ud = [
  32e3,
  56e3,
  64e3,
  96e3,
  112e3,
  128e3,
  192e3,
  224e3,
  256e3,
  32e4,
  384e3,
  448e3,
  512e3,
  576e3,
  64e4,
  768e3,
  96e4,
  1024e3,
  1152e3,
  128e4,
  1344e3,
  1408e3,
  1411200,
  1472e3,
  1536e3,
  192e4,
  2048e3,
  3072e3,
  384e4,
  0,
  0,
  0
], Wd = [16, 16, 20, 20, 0, 24, 24, 0], Pi = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8], Vd = [
  1,
  2,
  2,
  2,
  2,
  3,
  18,
  19,
  6,
  7,
  518,
  323,
  83,
  519,
  582,
  535
], Hd = 8, Ld = 44646, qd = [32e3, 44100, 48e3, 0], jd = [
  8e3,
  16e3,
  32e3,
  64e3,
  128e3,
  22050,
  44100,
  88200,
  176400,
  352800,
  12e3,
  24e3,
  48e3,
  96e3,
  192e3,
  384e3
], Pc = [512, 1024, 2048, 4096], qi = (r) => {
  const e = Ec(r), t = Y(r);
  let i = e ? Math.ceil(e.frameSize / 4) * 4 : 0, n = null;
  for (; i + 4 <= r.length && t.getUint32(i) === Dd; ) {
    const s = yi(r.subarray(i));
    if (!s)
      break;
    n ??= s, i += s.frameSize;
  }
  if (e)
    return {
      frameSize: n ? i : e.frameSize,
      sampleRate: e.sampleRate,
      numberOfChannels: e.numberOfChannels,
      sampleCount: e.sampleCount,
      channelLayout: e.channelLayout,
      pcmResolution: e.pcmResolution,
      bitRate: e.bitRate,
      core: e,
      hasExtensions: n !== null
    };
  if (!n?.asset)
    return null;
  const { asset: a } = n;
  return {
    frameSize: i,
    sampleRate: a.sampleRate,
    numberOfChannels: a.numberOfChannels,
    sampleCount: a.sampleCount,
    channelLayout: a.channelLayout,
    pcmResolution: a.pcmResolution,
    bitRate: 0,
    core: null,
    hasExtensions: !0
  };
}, _c = (r) => {
  const e = qi(r);
  return e?.core ? e.hasExtensions ? "dtsh" : "dtsc" : null;
}, Ec = (r) => {
  if (r.length < gi || r[0] !== 127 || r[1] !== 254 || r[2] !== 128 || r[3] !== 1)
    return null;
  const e = new Q(r);
  if (e.skipBits(32), e.skipBits(1), e.readBits(5) !== Xn - 1)
    return null;
  const t = e.readBits(1), i = e.readBits(7) + 1;
  if (i % Nd !== 0)
    return null;
  const n = e.readBits(14) + 1;
  if (n < 96)
    return null;
  const a = e.readBits(6);
  if (a >= Pi.length)
    return null;
  const s = Cc[e.readBits(4)];
  if (s === 0)
    return null;
  const o = Ud[e.readBits(5)];
  if (e.readBits(1) !== 0)
    return null;
  e.skipBits(4);
  const c = e.readBits(3), l = e.readBits(1);
  e.skipBits(1);
  const u = e.readBits(2);
  if (u === 3)
    return null;
  e.skipBits(1), t && e.skipBits(16), e.skipBits(7);
  const d = Wd[e.readBits(3)];
  if (d === 0)
    return null;
  const f = u !== 0;
  return {
    frameSize: n,
    sampleRate: s,
    numberOfChannels: Pi[a] + (f ? 1 : 0),
    sampleCount: i * Xn,
    channelLayout: Vd[a] | (f ? Hd : 0),
    amode: a,
    lfePresent: f,
    bitRate: o,
    pcmResolution: d,
    extAudioId: l ? c : null
  };
}, yi = (r) => {
  if (r.length < Gn || r[0] !== 100 || r[1] !== 88 || r[2] !== 32 || r[3] !== 37)
    return null;
  const e = new Q(r);
  e.skipBits(32), e.skipBits(8);
  const t = e.readBits(2), i = e.readBits(1), n = 8 + 4 * i, a = 16 + 4 * i;
  e.skipBits(n);
  const s = e.readBits(a) + 1, o = { frameSize: s, asset: null };
  if (!e.readBits(1))
    return o;
  const c = qd[e.readBits(2)], l = 512 * (e.readBits(3) + 1);
  e.readBits(1) && e.skipBits(36);
  const u = e.readBits(3) + 1, d = e.readBits(3) + 1, f = [];
  for (let w = 0; w < u; w++)
    f.push(e.readBits(t + 1));
  for (const w of f)
    e.skipBits(8 * Fn(w));
  if (e.readBits(1)) {
    e.skipBits(2);
    const w = e.readBits(2) + 1 << 2, S = e.readBits(2) + 1;
    e.skipBits(S * w);
  }
  for (let w = 0; w < d; w++)
    e.skipBits(a);
  e.skipBits(9), e.skipBits(3), e.readBits(1) && e.skipBits(4), e.readBits(1) && e.skipBits(24), e.readBits(1) && e.skipBits(8 * (e.readBits(10) + 1));
  const m = e.readBits(5) + 1, p = jd[e.readBits(4)], h = e.readBits(8) + 1;
  let g = 0;
  if (e.readBits(1) && (h > 2 && e.skipBits(1), h > 6 && e.skipBits(1), e.readBits(1))) {
    const w = e.readBits(2) + 1 << 2;
    g = e.readBits(w);
  }
  return c === 0 || e.getBitsLeft() < 0 ? o : {
    frameSize: s,
    asset: {
      sampleRate: p,
      numberOfChannels: h,
      sampleCount: Math.round(l * p / c),
      channelLayout: g,
      pcmResolution: m
    }
  };
}, $d = (r) => {
  if (r.length < Is)
    return null;
  const e = Y(r), t = e.getUint32(0);
  if (t === 0)
    return null;
  const i = new Q(r);
  i.seekToByte(13);
  const n = i.readBits(2);
  i.skipBits(5);
  const a = i.readBits(1), s = i.readBits(6);
  i.skipBits(14), i.skipBits(1), i.skipBits(3);
  const o = i.readBits(16);
  let c = null;
  return o !== 0 ? c = Gd(o) : s < Pi.length && (c = Pi[s] + a), {
    sampleRate: t,
    maxBitrate: e.getUint32(4),
    avgBitrate: e.getUint32(8),
    pcmSampleDepth: r[12],
    sampleCount: Pc[n],
    channelLayout: o,
    numberOfChannels: c
  };
}, Kd = {
  0: 2,
  2: 4,
  6: 3
}, Qd = (r) => {
  const e = new Uint8Array(Is), t = Y(e);
  t.setUint32(0, r.sampleRate), t.setUint32(4, r.bitRate), t.setUint32(8, r.bitRate), e[12] = r.pcmResolution;
  let i = 0;
  if (r.core && !r.hasExtensions) {
    const { extAudioId: a } = r.core;
    i = a === null ? 1 : Kd[a] ?? 0;
  }
  const n = new Q(e);
  return n.seekToByte(13), n.writeBits(2, Math.max(Pc.indexOf(r.sampleCount), 0)), n.writeBits(5, i), n.writeBits(1, r.core?.lfePresent ? 1 : 0), n.writeBits(6, r.core?.amode ?? 0), n.writeBits(14, r.core ? r.core.frameSize - 1 : 0), n.writeBits(1, 0), n.writeBits(3, 0), n.writeBits(16, r.channelLayout), n.writeBits(1, 0), n.writeBits(1, 0), n.writeBits(1, 0), n.writeBits(5, 0), e;
}, Gd = (r) => Fn(r) + Fn(r & Ld);
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const _i = /<(?:(\d{2,}):)?(\d{2}):(\d{2}).(\d{3})>/g, Xd = /(?:(\d{2,}):)?(\d{2}):(\d{2}).(\d{3})/, Yd = (r) => {
  const e = Xd.exec(r);
  if (!e)
    throw new Error("Expected match.");
  return 3600 * 1e3 * Number(e[1] || "0") + 60 * 1e3 * Number(e[2]) + 1e3 * Number(e[3]) + Number(e[4]);
}, vc = (r) => {
  const e = Math.round(1e3 * r), t = Math.floor(e / (3600 * 1e3)), i = Math.floor(e % (3600 * 1e3) / (60 * 1e3)), n = Math.floor(e % (60 * 1e3) / 1e3), a = e % 1e3;
  return t.toString().padStart(2, "0") + ":" + i.toString().padStart(2, "0") + ":" + n.toString().padStart(2, "0") + "." + a.toString().padStart(3, "0");
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
class Zd {
  constructor(e) {
    this.sourceSampleRate = null, this.sourceNumberOfChannels = null, this.startTime = null, this.bufferStartFrame = 0, this.maxWrittenFrame = null, this.targetSampleRate = e.targetSampleRate, this.targetNumberOfChannels = e.targetNumberOfChannels, this.onSample = e.onSample, this.bufferSizeInFrames = Math.floor(this.targetSampleRate * 5), this.bufferSizeInSamples = this.bufferSizeInFrames * this.targetNumberOfChannels;
  }
  /**
   * Sets up the channel mixer to handle up/downmixing in the case where input and output channel counts don't match.
   */
  doChannelMixerSetup() {
    y(this.sourceNumberOfChannels !== null);
    const e = this.sourceNumberOfChannels, t = this.targetNumberOfChannels;
    e === 1 && t === 2 ? this.channelMixer = (i, n) => i[n * e] : e === 1 && t === 4 ? this.channelMixer = (i, n, a) => i[n * e] * +(a < 2) : e === 1 && t === 6 ? this.channelMixer = (i, n, a) => i[n * e] * +(a === 2) : e === 2 && t === 1 ? this.channelMixer = (i, n) => {
      const a = n * e;
      return 0.5 * (i[a] + i[a + 1]);
    } : e === 2 && t === 4 ? this.channelMixer = (i, n, a) => a < 2 ? i[n * e + a] : 0 : e === 2 && t === 6 ? this.channelMixer = (i, n, a) => a < 2 ? i[n * e + a] : 0 : e === 4 && t === 1 ? this.channelMixer = (i, n) => {
      const a = n * e;
      return 0.25 * (i[a] + i[a + 1] + i[a + 2] + i[a + 3]);
    } : e === 4 && t === 2 ? this.channelMixer = (i, n, a) => {
      const s = n * e;
      return 0.5 * (i[s + a] + i[s + a + 2]);
    } : e === 4 && t === 6 ? this.channelMixer = (i, n, a) => {
      const s = n * e;
      return a < 2 ? i[s + a] : a === 2 || a === 3 ? 0 : i[s + a - 2];
    } : e === 6 && t === 1 ? this.channelMixer = (i, n) => {
      const a = n * e;
      return Math.SQRT1_2 * (i[a] + i[a + 1]) + i[a + 2] + 0.5 * (i[a + 4] + i[a + 5]);
    } : e === 6 && t === 2 ? this.channelMixer = (i, n, a) => {
      const s = n * e;
      return i[s + a] + Math.SQRT1_2 * (i[s + 2] + i[s + a + 4]);
    } : e === 6 && t === 4 ? this.channelMixer = (i, n, a) => {
      const s = n * e;
      return a < 2 ? i[s + a] + Math.SQRT1_2 * i[s + 2] : i[s + a + 2];
    } : this.channelMixer = (i, n, a) => a < e ? i[n * e + a] : 0;
  }
  ensureTempBufferSize(e) {
    let t = this.tempSourceBuffer.length;
    for (; t < e; )
      t *= 2;
    if (t !== this.tempSourceBuffer.length) {
      const i = new Float32Array(t);
      i.set(this.tempSourceBuffer), this.tempSourceBuffer = i;
    }
  }
  async add(e) {
    if (this.sourceSampleRate === null) {
      this.sourceSampleRate = e.sampleRate, this.sourceNumberOfChannels = e.numberOfChannels, this.startTime = e.timestamp;
      const l = Math.ceil(this.targetSampleRate / this.sourceSampleRate);
      this.bufferCapacityInFrames = this.bufferSizeInFrames + l, this.outputBuffer = new Float32Array(this.bufferCapacityInFrames * this.targetNumberOfChannels), this.tempSourceBuffer = new Float32Array(this.sourceSampleRate * this.sourceNumberOfChannels), this.doChannelMixerSetup();
    }
    y(this.startTime !== null);
    const t = e.numberOfFrames * e.numberOfChannels;
    this.ensureTempBufferSize(t);
    const i = e.allocationSize({ planeIndex: 0, format: "f32" }), n = new Float32Array(this.tempSourceBuffer.buffer, 0, i / 4);
    e.copyTo(n, { planeIndex: 0, format: "f32" });
    const a = Math.round((e.timestamp - this.startTime) * this.sourceSampleRate), s = a + e.numberOfFrames, o = Math.floor((a - 1) * this.targetSampleRate / this.sourceSampleRate) + 1, c = Math.ceil(s * this.targetSampleRate / this.sourceSampleRate);
    for (let l = o; l < c; l++) {
      if (l < this.bufferStartFrame)
        continue;
      for (; l >= this.bufferStartFrame + this.bufferCapacityInFrames; )
        await this.finalizeCurrentBuffer(), this.bufferStartFrame += this.bufferSizeInFrames;
      const u = l - this.bufferStartFrame;
      y(u < this.bufferCapacityInFrames);
      const d = l * this.sourceSampleRate / this.targetSampleRate - a, f = Math.floor(d), m = Math.ceil(d), p = d - f;
      for (let h = 0; h < this.targetNumberOfChannels; h++) {
        let g = 0, w = 0;
        f >= 0 && f < e.numberOfFrames && (g = this.channelMixer(n, f, h)), m >= 0 && m < e.numberOfFrames && (w = this.channelMixer(n, m, h));
        const S = g + p * (w - g), x = u * this.targetNumberOfChannels + h;
        this.outputBuffer[x] += S;
      }
      this.maxWrittenFrame === null ? this.maxWrittenFrame = u : this.maxWrittenFrame = Math.max(this.maxWrittenFrame, u);
    }
  }
  async finalizeCurrentBuffer() {
    if (this.maxWrittenFrame === null)
      return;
    y(this.startTime !== null);
    const e = Math.min(this.maxWrittenFrame + 1, this.bufferSizeInFrames) * this.targetNumberOfChannels, t = new Float32Array(e);
    t.set(this.outputBuffer.subarray(0, e));
    const i = new Ce({
      format: "f32",
      sampleRate: this.targetSampleRate,
      numberOfChannels: this.targetNumberOfChannels,
      timestamp: this.startTime + this.bufferStartFrame / this.targetSampleRate,
      data: t,
      _doNotCopy: !0
    });
    await this.onSample(i), this.outputBuffer.copyWithin(0, this.bufferSizeInSamples), this.outputBuffer.fill(0, this.outputBuffer.length - this.bufferSizeInSamples), this.maxWrittenFrame = this.maxWrittenFrame >= this.bufferSizeInFrames ? this.maxWrittenFrame - this.bufferSizeInFrames : null;
  }
  async finalize() {
    for (; this.maxWrittenFrame !== null; )
      await this.finalizeCurrentBuffer(), this.bufferStartFrame += this.bufferSizeInFrames;
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
var Jd = function(r, e, t) {
  if (e != null) {
    if (typeof e != "object" && typeof e != "function") throw new TypeError("Object expected.");
    var i, n;
    if (t) {
      if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
      i = e[Symbol.asyncDispose];
    }
    if (i === void 0) {
      if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
      i = e[Symbol.dispose], t && (n = i);
    }
    if (typeof i != "function") throw new TypeError("Object not disposable.");
    n && (i = function() {
      try {
        n.call(this);
      } catch (a) {
        return Promise.reject(a);
      }
    }), r.stack.push({ value: e, dispose: i, async: t });
  } else t && r.stack.push({ async: !0 });
  return e;
}, ef = /* @__PURE__ */ (function(r) {
  return function(e) {
    function t(s) {
      e.error = e.hasError ? new r(s, e.error, "An error was suppressed during disposal.") : s, e.hasError = !0;
    }
    var i, n = 0;
    function a() {
      for (; i = e.stack.pop(); )
        try {
          if (!i.async && n === 1) return n = 0, e.stack.push(i), Promise.resolve().then(a);
          if (i.dispose) {
            var s = i.dispose.call(i.value);
            if (i.async) return n |= 2, Promise.resolve(s).then(a, function(o) {
              return t(o), a();
            });
          } else n |= 1;
        } catch (o) {
          t(o);
        }
      if (n === 1) return e.hasError ? Promise.reject(e.error) : Promise.resolve();
      if (e.hasError) throw e.error;
    }
    return a();
  };
})(typeof SuppressedError == "function" ? SuppressedError : function(r, e, t) {
  var i = new Error(t);
  return i.name = "SuppressedError", i.error = r, i.suppressed = e, i;
});
class As {
  constructor() {
    this._connectedTrack = null, this._closingPromise = null, this._nominalBitrate = null;
  }
  /** @internal */
  _ensureValidAdd() {
    if (!this._connectedTrack)
      throw new Error("Source is not connected to an output track.");
    if (this._connectedTrack.output.state === "canceled")
      throw new Error("Output has been canceled.");
    if (this._connectedTrack.output.state === "finalizing" || this._connectedTrack.output.state === "finalized")
      throw new Error("Output has been finalized.");
    if (this._connectedTrack.output.state === "pending")
      throw new Error("Output has not started.");
    if (this._closingPromise)
      throw new Error("Source is closed.");
  }
  /** @internal */
  async _start() {
  }
  /** @internal */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async _flushAndClose(e) {
  }
  /**
   * Closes this source. This prevents future samples from being added and signals to the output file that no further
   * samples will come in for this track. Calling `.close()` is optional but recommended after adding the
   * last sample - for improved performance and reduced memory usage.
   */
  close() {
    if (this._closingPromise)
      return;
    const e = this._connectedTrack;
    if (!e)
      throw new Error("Cannot call close without connecting the source to an output track.");
    if (e.output.state === "pending")
      throw new Error("Cannot call close before output has been started.");
    this._closingPromise = (async () => {
      await this._flushAndClose(!1), !(e.output.state === "finalizing" || e.output.state === "finalized") && await e.output._muxer.onTrackClose(e);
    })(), this._closingPromise.catch(() => {
    });
  }
  /** @internal */
  async _flushOrWaitForOngoingClose(e) {
    return this._closingPromise ??= this._flushAndClose(e);
  }
}
class Bs extends As {
  /** Internal constructor. */
  constructor(e) {
    if (super(), !Be.includes(e))
      throw new TypeError(`Invalid video codec '${e}'. Must be one of: ${Be.join(", ")}.`);
    this._codec = e;
  }
}
const Yn = (r, e) => {
  if (r.metadata.hasOnlyKeyPackets && e.type !== "key")
    throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.");
};
class tf extends Bs {
  /** Creates a new {@link EncodedVideoPacketSource} whose packets are encoded using `codec`. */
  constructor(e) {
    super(e);
  }
  /**
   * Adds an encoded packet to the output video track. Packets must be added in *decode order*, while a packet's
   * timestamp must be its *presentation timestamp*. B-frames are handled automatically.
   *
   * @param meta - Additional metadata from the encoder. You should pass this for the first call, including a valid
   * decoder config.
   *
   * @returns A Promise that resolves once the output is ready to receive more samples. You should await this Promise
   * to respect writer and encoder backpressure.
   */
  add(e, t) {
    if (!(e instanceof de))
      throw new TypeError("packet must be an EncodedPacket.");
    if (e.isMetadataOnly)
      throw new TypeError("Metadata-only packets cannot be added.");
    if (t !== void 0 && (!t || typeof t != "object"))
      throw new TypeError("meta, when provided, must be an object.");
    return this._ensureValidAdd(), Yn(this._connectedTrack, e), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, e, t);
  }
}
class rf {
  setError(e) {
    this.errorSet || (this.error = e, this.errorSet = !0);
  }
  constructor(e, t) {
    this.source = e, this.encodingConfig = t, this.ensureEncoderPromise = null, this.encoderInitialized = !1, this.encoder = null, this.encoderConfig = null, this.encodersReclaimed = !1, this.muxer = null, this.lastMultipleOfKeyFrameInterval = null, this.emittedEncoderPackets = 0, this.chunkTimestampsAreShiftedByDuration = !1, this.codedWidth = null, this.codedHeight = null, this.outputWidth = null, this.outputHeight = null, this.addMutex = new Gr(), this.frameRateLastSample = null, this.frameRateLastTimestamp = null, this.frameRateLastEndTimestamp = null, this.preciseTimings = [], this.customEncoder = null, this.customEncoderCallSerializer = new Fi(), this.customEncoderQueueSize = 0, this.defaultEncodeOptions = {}, this.alphaEncoder = null, this.splitter = null, this.splitterCreationFailed = !1, this.alphaFrameQueue = [], this.error = null, this.errorSet = !1, this.lastMuxerPromise = Promise.resolve(), this.closed = !1;
  }
  async add(e, t, i) {
    const n = e;
    let a = null;
    try {
      if (this.checkForEncoderError(), a = await this.addMutex.acquire(), this.closed)
        return;
      const s = this.encodingConfig, o = s.sizeChangeBehavior ?? "deny";
      let c = !1;
      if (this.codedWidth !== null && this.codedHeight !== null) {
        if ((e.codedWidth !== this.codedWidth || e.codedHeight !== this.codedHeight) && (c = !0, o === "deny"))
          throw new Error(`Video sample size must remain constant. Expected ${this.codedWidth}x${this.codedHeight}, got ${e.codedWidth}x${e.codedHeight}. To allow the sample size to change over time, set \`sizeChangeBehavior\` to a value other than 'deny' in the encoding options.`);
      } else
        this.codedWidth = e.codedWidth, this.codedHeight = e.codedHeight;
      if (s.transform?.width !== void 0 || s.transform?.height !== void 0 || s.transform?.rotate !== void 0 || s.transform?.flip !== void 0 || s.transform?.crop !== void 0 || s.transform?.alpha === "discard" || s.transform?.force === !0 || c && o !== "passThrough") {
        let f = s.transform?.width, m = s.transform?.height, p = s.transform?.fit ?? "fill";
        o !== "deny" && o !== "passThrough" && (p = o), c && o !== "passThrough" && (y(this.outputWidth), y(this.outputHeight), f = this.outputWidth, m = this.outputHeight);
        const h = await e.transform({
          width: f,
          height: m,
          roundDimensionsTo: 2,
          crop: s.transform?.crop,
          rotate: s.transform?.rotate,
          flip: s.transform?.flip,
          fit: p,
          alpha: s.transform?.alpha
        });
        (this.outputWidth === null || this.outputHeight === null) && (this.outputWidth = h.displayWidth, this.outputHeight = h.displayHeight), t && e.close(), e = h, t = !0;
      } else
        (this.outputWidth === null || this.outputHeight === null) && (this.outputWidth = e.codedWidth, this.outputHeight = e.codedHeight);
      const d = s.transform?.frameRate;
      if (d !== void 0) {
        const f = e.timestamp + e.duration, m = js(e.timestamp, d);
        if (this.frameRateLastSample !== null)
          if (m <= this.frameRateLastTimestamp) {
            this.frameRateLastSample.close(), this.frameRateLastSample = e.clone(), this.frameRateLastEndTimestamp = f;
            return;
          } else
            await this.padFrameRate(m, i);
        if (e === n) {
          const p = e.clone();
          t && e.close(), e = p, t = !0;
        }
        e.setTimestamp(m), e.setDuration(1 / d), this.frameRateLastSample?.close(), this.frameRateLastSample = e.clone(), this.frameRateLastTimestamp = m, this.frameRateLastEndTimestamp = f;
      }
      await this.processAndEncode(e, i);
    } finally {
      a?.(), t && e.close();
    }
  }
  /**
   * Runs the process function (if any) and encodes the resulting samples.
   */
  async processAndEncode(e, t) {
    const i = this.encodingConfig;
    let n;
    if (i.transform?.process) {
      let a = i.transform.process(e);
      if (M(a) && (a = await a), a === null)
        return;
      Array.isArray(a) || (a = [a]);
      const s = [];
      try {
        for (const o of a)
          o instanceof ve ? s.push(o) : typeof VideoFrame < "u" && o instanceof VideoFrame ? s.push(new ve(o)) : s.push(new ve(o, {
            timestamp: e.timestamp,
            duration: e.duration
          }));
      } catch (o) {
        for (const c of s)
          c !== e && c.close();
        for (const c of a)
          (c instanceof ve && c !== e || typeof VideoFrame < "u" && c instanceof VideoFrame) && c.close();
        throw o;
      }
      n = s;
    } else
      n = [e];
    try {
      for (const a of n) {
        if (this.encoderInitialized || (this.ensureEncoderPromise || this.ensureEncoder(a), this.encoderInitialized || await this.ensureEncoderPromise), y(this.encoderInitialized), this.closed)
          break;
        this.encodersReclaimed && this.recreateWebCodecsEncoders();
        const s = this.encodingConfig.keyFrameInterval ?? 2, o = Math.floor(a.timestamp / s), c = {
          ...this.defaultEncodeOptions,
          ...a.encodeOptions,
          ...t
        }, l = {
          ...c,
          keyFrame: c.keyFrame !== void 0 ? c.keyFrame : s === 0 || o !== this.lastMultipleOfKeyFrameInterval
        };
        if (this.lastMultipleOfKeyFrameInterval = o, this.encodingConfig.onEncodedSample?.(a), this.customEncoder) {
          this.customEncoderQueueSize++;
          const u = a.clone(), d = this.customEncoderCallSerializer.call(() => this.customEncoder.encode(u, l)).catch((f) => this.setError(f)).finally(() => {
            this.customEncoderQueueSize--, u.close();
          });
          this.customEncoderQueueSize >= 4 && await d;
        } else {
          y(this.encoder);
          const u = a.toVideoFrame(), d = ee(this.preciseTimings, u.timestamp, (m) => m.microsecondTimestamp), f = d !== -1 ? this.preciseTimings[d] : null;
          if (f && f.microsecondTimestamp === u.timestamp ? (f.timestamp !== a.timestamp && (f.timestampIsValid = !1), f.duration !== a.duration && (f.durationIsValid = !1)) : (this.preciseTimings.splice(d + 1, 0, {
            microsecondTimestamp: u.timestamp,
            timestamp: a.timestamp,
            duration: a.duration,
            timestampIsValid: !0,
            durationIsValid: !0
          }), this.preciseTimings.length > 128 && this.preciseTimings.shift()), this.alphaEncoder)
            if (!!u.format && !u.format.includes("A") || this.splitterCreationFailed) {
              this.alphaFrameQueue.push(null);
              try {
                this.encoder.encode(u, l);
              } finally {
                u.close();
              }
            } else {
              this.splitter || (this.splitter = new sf());
              const { colorFrame: p, alphaFrame: h } = await this.splitter.split(u);
              this.alphaFrameQueue.push(h);
              try {
                this.encoder.encode(p, l);
              } finally {
                p.close();
              }
            }
          else
            try {
              this.encoder.encode(u, l);
            } finally {
              u.close();
            }
          this.encoder.encodeQueueSize >= 4 && await new Promise((m) => this.encoder.addEventListener("dequeue", m, { once: !0 }));
        }
        await this.lastMuxerPromise;
      }
    } finally {
      for (const a of n)
        a !== e && a.close();
    }
  }
  /** Repeats the last frame rate sample to fill the gap up to the given timestamp. */
  async padFrameRate(e, t) {
    const i = this.encodingConfig.transform.frameRate;
    y(this.frameRateLastSample);
    const n = Math.round((e - this.frameRateLastTimestamp) * i);
    for (let a = 1; a < n; a++) {
      const s = { stack: [], error: void 0, hasError: !1 };
      try {
        const o = Jd(s, this.frameRateLastSample.clone(), !1);
        o.setTimestamp(this.frameRateLastTimestamp + a / i), o.setDuration(1 / i), await this.processAndEncode(o, t);
      } catch (o) {
        s.error = o, s.hasError = !0;
      } finally {
        ef(s);
      }
    }
  }
  ensureEncoder(e) {
    this.ensureEncoderPromise = (async () => {
      const t = mr(this.encodingConfig.quality, this.encodingConfig.bitrate);
      y(t !== void 0);
      const i = Zo({
        ...this.encodingConfig,
        quality: t,
        width: e.codedWidth,
        height: e.codedHeight,
        squarePixelWidth: e.squarePixelWidth,
        squarePixelHeight: e.squarePixelHeight,
        framerate: this.source._connectedTrack?.metadata.frameRate
      });
      let n = null, a;
      for (const o of i) {
        const c = o.config;
        if (this.encodingConfig.onEncoderConfig?.(c), a = ac.find((u) => u.supports(this.encodingConfig.codec, c)), a) {
          n = o;
          break;
        }
        if (typeof VideoEncoder > "u")
          continue;
        if (c.alpha = "discard", this.encodingConfig.alpha === "keep" && (c.latencyMode = "quality"), (c.width % 2 === 1 || c.height % 2 === 1) && (this.encodingConfig.codec === "avc" || this.encodingConfig.codec === "hevc"))
          throw new Error(`The dimensions ${c.width}x${c.height} are not supported for codec '${this.encodingConfig.codec}'; both width and height must be even numbers. Make sure to round your dimensions to the nearest even number.`);
        try {
          if ((await VideoEncoder.isConfigSupported(c)).supported) {
            n = o;
            break;
          }
        } catch {
        }
      }
      if (!n) {
        if (typeof VideoEncoder > "u")
          throw new Error(Xr("VideoEncoder"));
        const o = i[0].config, c = i.map(({ config: l, quantizer: u }) => u !== null ? `quantizer ${u}` : `${l.bitrate} bps`);
        throw new Error(`This specific encoder configuration (${o.codec}, ${c.join(" / ")}, ${o.width}x${o.height}, hardware acceleration: ${o.hardwareAcceleration ?? "no-preference"}) is not supported in this environment. Consider using another codec or changing your video parameters.`);
      }
      const s = n.config;
      n.quantizer !== null ? this.defaultEncodeOptions = tc(this.encodingConfig.codec, n.quantizer) : this.source._nominalBitrate = s.bitrate ?? null, a ? (this.customEncoder = new a(), this.customEncoder.codec = this.encodingConfig.codec, this.customEncoder.config = s, this.customEncoder.onPacket = (o, c) => {
        if (!(o instanceof de))
          throw new TypeError("The first argument passed to onPacket must be an EncodedPacket.");
        if (c !== void 0 && (!c || typeof c != "object"))
          throw new TypeError("The second argument passed to onPacket must be an object or undefined.");
        Yn(this.source._connectedTrack, o), this.encodingConfig.onEncodedPacket?.(o, c), this.lastMuxerPromise = this.muxer.addEncodedVideoPacket(this.source._connectedTrack, o, c).catch((l) => {
          this.setError(l);
        });
      }, this.customEncoder.onError = (o) => {
        this.setError(o);
      }, await this.customEncoder.init()) : (this.encoderConfig = s, this.encodingConfig.codec === "avc" && Vr() && (this.chunkTimestampsAreShiftedByDuration = await nf()), this.createWebCodecsEncoders()), y(this.source._connectedTrack), this.muxer = this.source._connectedTrack.output._muxer, this.encoderInitialized = !0;
    })(), this.ensureEncoderPromise.catch((t) => this.setError(t));
  }
  createWebCodecsEncoders() {
    const e = this.encoderConfig;
    y(e);
    const t = [], i = [];
    let n = 0, a = 0;
    const s = (c, l) => {
      if (hl(c)) {
        this.encodersReclaimed = !0;
        return;
      }
      c.stack = l, this.setError(c);
    }, o = new Error("Encoding error").stack;
    if (this.encoder = new VideoEncoder({
      output: (c, l) => {
        try {
          if (!this.alphaEncoder) {
            this.addPacket(c, null, l);
            return;
          }
          const u = this.alphaFrameQueue.shift();
          y(u !== void 0), u ? (this.alphaEncoder.encode(u, {
            ...this.defaultEncodeOptions,
            // Crucial: The alpha frame is forced to be a key frame whenever the color frame
            // also is. Without this, playback can glitch and even crash in some browsers.
            // This is the reason why the two encoders are wired in series and not in parallel.
            keyFrame: c.type === "key"
          }), a++, u.close(), t.push({ chunk: c, meta: l })) : a === 0 ? this.addPacket(c, null, l) : (i.push(n + a), t.push({ chunk: c, meta: l }));
        } catch (u) {
          this.setError(u);
        }
      },
      error: (c) => s(c, o)
    }), this.encoder.configure(e), this.encodingConfig.alpha === "keep") {
      const c = new Error("Encoding error").stack;
      this.alphaEncoder = new VideoEncoder({
        // We ignore the alpha chunk's metadata
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        output: (l, u) => {
          try {
            a--;
            const d = t.shift();
            for (y(d !== void 0), this.addPacket(d.chunk, l, d.meta), n++; i.length > 0 && i[0] === n; ) {
              i.shift();
              const f = t.shift();
              y(f !== void 0), this.addPacket(f.chunk, null, f.meta);
            }
          } catch (d) {
            this.setError(d);
          }
        },
        error: (l) => s(l, c)
      }), this.alphaEncoder.configure(e);
    }
  }
  addPacket(e, t, i) {
    const n = {};
    if (t) {
      const d = new Uint8Array(t.byteLength);
      t.copyTo(d), n.alpha = d;
    }
    let a = de.fromEncodedChunk(e, n);
    const s = this.encoderConfig;
    if (y(s), i?.decoderConfig && (i.decoderConfig.codec = ji({
      width: s.width,
      height: s.height,
      codec: this.encodingConfig.codec,
      codecDescription: i.decoderConfig.description ? te(i.decoderConfig.description) : null,
      colorSpace: i.decoderConfig.colorSpace ?? null,
      avcType: s.codec.includes("avc1.") ? 1 : s.codec.includes("avc3.") ? 3 : null,
      avcCodecInfo: this.encodingConfig.codec === "avc" && !i.decoderConfig.description ? ii(a.data) : null,
      hevcType: s.codec.includes("hev1.") ? "hev1" : s.codec.includes("hvc1.") ? "hvc1" : null,
      hevcCodecInfo: this.encodingConfig.codec === "hevc" && !i.decoderConfig.description ? si(a.data) : null,
      vp9CodecInfo: this.encodingConfig.codec === "vp9" ? xs(a.data) : null,
      av1CodecInfo: this.encodingConfig.codec === "av1" ? Kr(a.data) : null,
      proresFormat: null
      // Can't be encoded by WebCodecs
    }), this.encodingConfig.codec === "avc" && i.decoderConfig.description && Vr())) {
      const d = Wi(te(i.decoderConfig.description));
      let f = d?.sequenceParameterSets[0];
      if (f && f[0] === f[1]) {
        y(d), f = f.subarray(1);
        let m = d.pictureParameterSets[0];
        m && (m = m.subarray(1));
        const p = Ts({
          ...d,
          sequenceParameterSets: [f],
          pictureParameterSets: m ? [m] : []
        });
        i.decoderConfig.description = p;
      }
    }
    let o = e.timestamp;
    this.chunkTimestampsAreShiftedByDuration && (o -= e.duration ?? 0, a = a.clone({ timestamp: o / 1e6 }));
    const c = ee(this.preciseTimings, o, (d) => d.microsecondTimestamp), l = c !== -1 ? this.preciseTimings[c] : null;
    let u = null;
    this.emittedEncoderPackets === 0 && a.type === "delta" && i?.decoderConfig && (u = Li(this.encodingConfig.codec, i.decoderConfig, a.data)), (l && l.microsecondTimestamp === o || u !== null) && (a = a.clone({
      timestamp: l?.timestampIsValid ? l.timestamp : void 0,
      duration: l?.durationIsValid ? l.duration : void 0,
      type: u ?? void 0
    })), Yn(this.source._connectedTrack, a), this.encodingConfig.onEncodedPacket?.(a, i), this.lastMuxerPromise = this.muxer.addEncodedVideoPacket(this.source._connectedTrack, a, i).catch((d) => {
      this.setError(d);
    }), this.emittedEncoderPackets++;
  }
  // Browsers may reclaim codecs that have been inactive for a while (see
  // https://github.com/Vanilagy/mediabunny/issues/531), closing them and reporting a QuotaExceededError. Since a
  // reclaimed encoder was idle, no frames are lost, so we transparently replace the encoders with fresh ones.
  recreateWebCodecsEncoders() {
    y(this.encoder), this.encoder.state !== "closed" && this.encoder.close(), this.alphaEncoder && this.alphaEncoder.state !== "closed" && this.alphaEncoder.close(), this.alphaFrameQueue.forEach((e) => e?.close()), this.alphaFrameQueue.length = 0, this.encodersReclaimed = !1, this.lastMultipleOfKeyFrameInterval = null, this.createWebCodecsEncoders();
  }
  async flushAndClose(e) {
    await this.ensureEncoderPromise?.catch(() => {
    });
    try {
      if (!e) {
        this.checkForEncoderError();
        const t = await this.addMutex.acquire();
        try {
          if (this.frameRateLastSample) {
            const i = this.encodingConfig.transform.frameRate, n = js(this.frameRateLastEndTimestamp, i);
            await this.padFrameRate(n);
          }
        } finally {
          t();
        }
      }
      this.closed = !0, e || (this.customEncoder ? this.customEncoderCallSerializer.call(() => this.customEncoder.flush()).catch((t) => this.setError(t)) : this.encoder && !this.encodersReclaimed && (await this.encoder.flush(), await this.alphaEncoder?.flush(), await bl(25)));
    } finally {
      this.closed = !0, this.frameRateLastSample?.close(), this.frameRateLastSample = null, this.customEncoder ? await this.customEncoderCallSerializer.call(() => this.customEncoder.close()).catch((t) => this.setError(t)) : this.encoder && (this.encoder.state !== "closed" && this.encoder.close(), this.alphaEncoder && this.alphaEncoder.state !== "closed" && this.alphaEncoder.close(), this.alphaFrameQueue.forEach((t) => t?.close()), this.alphaFrameQueue.length = 0, this.splitter?.close());
    }
    e || (await this.lastMuxerPromise, this.checkForEncoderError());
  }
  getQueueSize() {
    return this.customEncoder ? this.addMutex.pending + this.customEncoderQueueSize : this.addMutex.pending + (this.encoder?.encodeQueueSize ?? 0);
  }
  checkForEncoderError() {
    if (this.errorSet)
      throw this.error;
  }
}
let Da = null;
const nf = () => Da ??= (async () => {
  let r = null;
  const e = new VideoEncoder({
    output: (t) => {
      r ??= t.timestamp;
    },
    error: () => {
    }
  });
  try {
    e.configure({
      codec: "avc1.64001f",
      width: 1280,
      height: 720
    });
    const t = new VideoFrame(new Uint8Array(1280 * 720 * 1.5), {
      format: "I420",
      codedWidth: 1280,
      codedHeight: 720,
      timestamp: 0,
      duration: 500
    });
    e.encode(t, { keyFrame: !0 }), t.close(), await e.flush();
  } catch {
    return Da = null, !1;
  } finally {
    e.state !== "closed" && e.close();
  }
  return r === 500;
})();
class sf {
  constructor() {
    this.worker = null, this.pendingRequests = /* @__PURE__ */ new Map(), this.nextRequestId = 0;
  }
  split(e) {
    this.worker || (this.worker = fo("color-alpha-splitter", af), this.worker.addEventListener("message", (n) => {
      const a = n.data, s = this.pendingRequests.get(a.id);
      s && (this.pendingRequests.delete(a.id), "error" in a ? s.reject(new Error(a.error)) : s.resolve({ colorFrame: a.colorFrame, alphaFrame: a.alphaFrame }));
    }), this.worker.addEventListener("error", (n) => {
      const a = new Error(n.message || "Color/alpha splitter worker error.");
      for (const s of this.pendingRequests.values())
        s.reject(a);
      this.pendingRequests.clear();
    }));
    const t = this.nextRequestId++, i = ae();
    return this.pendingRequests.set(t, i), this.worker.postMessage({ id: t, sourceFrame: e }, { transfer: [e] }), i.promise;
  }
  close() {
    this.worker?.terminate(), this.worker = null;
    const e = new Error("Color/alpha splitter closed.");
    for (const t of this.pendingRequests.values())
      t.reject(e);
    this.pendingRequests.clear();
  }
}
const af = () => {
  let r = null, e = Promise.resolve();
  self.addEventListener("message", (a) => {
    const { id: s, sourceFrame: o } = a.data;
    e = e.then(async () => {
      try {
        const { colorFrame: c, alphaFrame: l } = await t(o);
        self.postMessage({ id: s, colorFrame: c, alphaFrame: l }, { transfer: [c, l] });
      } catch (c) {
        self.postMessage({ id: s, error: c.message });
      } finally {
        o.close();
      }
    });
  });
  const t = async (a) => {
    const s = a.format;
    if (!s)
      throw new Error("CPU color/alpha splitting requires a known VideoFrame format.");
    const o = a.allocationSize();
    if ((!r || r.byteLength !== o) && (r = new Uint8Array(o)), await a.copyTo(r), s === "RGBA" || s === "BGRA")
      return i(r, s, a);
    if (s === "I420A" || s === "I420AP10" || s === "I420AP12" || s === "I422A" || s === "I422AP10" || s === "I422AP12" || s === "I444A" || s === "I444AP10" || s === "I444AP12")
      return n(r, s, a);
    throw new Error(`CPU color/alpha splitting does not support format '${s}'.`);
  }, i = (a, s, o) => {
    const c = o.visibleRect?.width ?? o.codedWidth, l = o.visibleRect?.height ?? o.codedHeight, u = c * l, d = Math.ceil(c / 2), f = Math.ceil(l / 2), m = u + d * f * 2, p = new Uint8Array(m);
    for (let S = 0, x = 3; S < u; S++, x += 4)
      p[S] = a[x];
    p.fill(128, u);
    const h = new VideoFrame(a, {
      format: s === "RGBA" ? "RGBX" : "BGRX",
      codedWidth: c,
      codedHeight: l,
      timestamp: o.timestamp,
      duration: o.duration ?? void 0
      // No transfer!
    }), g = {
      format: "I420",
      codedWidth: c,
      codedHeight: l,
      timestamp: o.timestamp,
      duration: o.duration ?? void 0,
      colorSpace: {
        fullRange: !0,
        matrix: "bt709",
        primaries: "bt709",
        transfer: "bt709"
      },
      transfer: [p.buffer]
    }, w = new VideoFrame(p, g);
    return { colorFrame: h, alphaFrame: w };
  }, n = (a, s, o) => {
    const c = o.visibleRect?.width ?? o.codedWidth, l = o.visibleRect?.height ?? o.codedHeight, u = s.includes("P10"), d = s.includes("P12"), f = u || d ? 2 : 1;
    let m, p;
    s.startsWith("I420") ? (m = Math.ceil(c / 2), p = Math.ceil(l / 2)) : s.startsWith("I422") ? (m = Math.ceil(c / 2), p = l) : (m = c, p = l);
    const h = c * l, g = m * p, w = h * f, S = g * f, x = h * f, C = w + S * 2, b = s.replace("A", ""), k = Math.ceil(c / 2), P = Math.ceil(l / 2), _ = k * P, E = _ * f, v = x + 2 * E, A = new Uint8Array(v), B = C;
    A.set(a.subarray(B, B + x), 0);
    const z = x, U = u ? 512 : d ? 2048 : 128;
    f === 1 ? A.fill(U, z) : new Uint16Array(A.buffer, z, 2 * _).fill(U);
    const L = u ? "I420P10" : d ? "I420P12" : "I420", H = new VideoFrame(a.subarray(0, C), {
      format: b,
      codedWidth: c,
      codedHeight: l,
      timestamp: o.timestamp,
      duration: o.duration ?? void 0,
      colorSpace: o.colorSpace
    }), q = {
      format: L,
      codedWidth: c,
      codedHeight: l,
      timestamp: o.timestamp,
      duration: o.duration ?? void 0,
      colorSpace: {
        fullRange: !0,
        matrix: "bt709",
        primaries: "bt709",
        transfer: "bt709"
      },
      transfer: [A.buffer]
    }, ie = new VideoFrame(A, q);
    return { colorFrame: H, alphaFrame: ie };
  };
};
class Oa extends Bs {
  /**
   * Creates a new {@link VideoSampleSource} whose samples are encoded according to the specified
   * {@link VideoEncodingConfig}.
   */
  constructor(e) {
    Qu(e), super(e.codec), this._encoder = new rf(this, e);
  }
  /**
   * Encodes a video sample (frame) and then adds it to the output.
   *
   * @returns A Promise that resolves once the output is ready to receive more samples. You should await this Promise
   * to respect writer and encoder backpressure.
   */
  add(e, t) {
    if (!(e instanceof ve))
      throw new TypeError("videoSample must be a VideoSample.");
    return this._ensureValidAdd(), this._encoder.add(e, !1, t);
  }
  /** @internal */
  _flushAndClose(e) {
    return this._encoder.flushAndClose(e);
  }
}
class Fs extends As {
  /** Internal constructor. */
  constructor(e) {
    if (super(), !He.includes(e))
      throw new TypeError(`Invalid audio codec '${e}'. Must be one of: ${He.join(", ")}.`);
    this._codec = e;
  }
}
class of extends Fs {
  /** Creates a new {@link EncodedAudioPacketSource} whose packets are encoded using `codec`. */
  constructor(e) {
    super(e);
  }
  /**
   * Adds an encoded packet to the output audio track. Packets must be added in *decode order*.
   *
   * @param meta - Additional metadata from the encoder. You should pass this for the first call, including a valid
   * decoder config.
   *
   * @returns A Promise that resolves once the output is ready to receive more samples. You should await this Promise
   * to respect writer and encoder backpressure.
   */
  add(e, t) {
    if (!(e instanceof de))
      throw new TypeError("packet must be an EncodedPacket.");
    if (e.isMetadataOnly)
      throw new TypeError("Metadata-only packets cannot be added.");
    if (t !== void 0 && (!t || typeof t != "object"))
      throw new TypeError("meta, when provided, must be an object.");
    return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, e, t);
  }
}
const wi = 2048;
class cf {
  setError(e) {
    this.errorSet || (this.error = e, this.errorSet = !0);
  }
  constructor(e, t) {
    this.source = e, this.encodingConfig = t, this.ensureEncoderPromise = null, this.encoderInitialized = !1, this.encoder = null, this.muxer = null, this.lastNumberOfChannels = null, this.lastSampleRate = null, this.addMutex = new Gr(), this.isPcmEncoder = !1, this.outputSampleSize = null, this.writeOutputValue = null, this.pcmMeta = null, this.pcmStartTimestamp = 0, this.pcmEmittedFrames = 0, this.pcmReadBuffer = new ArrayBuffer(0), this.pcmScratchView = null, this.pcmScratchFrames = 0, this.customEncoder = null, this.customEncoderCallSerializer = new Fi(), this.customEncoderQueueSize = 0, this.lastEndSampleIndex = null, this.resampler = null, this.error = null, this.errorSet = !1, this.lastMuxerPromise = Promise.resolve(), this.closed = !1;
  }
  async add(e, t) {
    let i = null;
    try {
      if (this.checkForEncoderError(), i = await this.addMutex.acquire(), this.closed)
        return;
      if (this.lastNumberOfChannels !== null && this.lastSampleRate !== null) {
        if (e.numberOfChannels !== this.lastNumberOfChannels || e.sampleRate !== this.lastSampleRate)
          throw new Error(`Audio parameters must remain constant. Expected ${this.lastNumberOfChannels} channels at ${this.lastSampleRate} Hz, got ${e.numberOfChannels} channels at ${e.sampleRate} Hz.`);
      } else
        this.lastNumberOfChannels = e.numberOfChannels, this.lastSampleRate = e.sampleRate;
      const n = this.encodingConfig;
      n.transform?.numberOfChannels !== void 0 || n.transform?.sampleRate !== void 0 ? (this.resampler || (this.resampler = new Zd({
        targetNumberOfChannels: n.transform.numberOfChannels ?? e.numberOfChannels,
        targetSampleRate: n.transform.sampleRate ?? e.sampleRate,
        onSample: async (s) => {
          await this.processAndEncode(s, !0);
        }
      })), await this.resampler.add(e)) : await this.processAndEncode(e, t);
    } finally {
      i?.(), t && e.close();
    }
  }
  /**
   * Runs the process function (if any) and encodes the resulting samples.
   */
  async processAndEncode(e, t) {
    const i = this.encodingConfig;
    if (i.transform?.sampleFormat !== void 0 && ju(e.format) !== i.transform.sampleFormat) {
      const n = Ku(e, i.transform.sampleFormat);
      t && e.close(), e = n, t = !0;
    }
    if (i.transform?.process)
      try {
        let n = i.transform.process(e);
        if (M(n) && (n = await n), n === null)
          return;
        Array.isArray(n) || (n = [n]);
        try {
          for (const a of n)
            if (!(a instanceof Ce))
              throw new TypeError("The audio process function must return an AudioSample, null, or an array of AudioSamples.");
          for (const a of n)
            await this.encodeSample(a, a !== e);
        } finally {
          for (const a of n)
            a instanceof Ce && a !== e && a.close();
        }
      } finally {
        t && e.close();
      }
    else
      await this.encodeSample(e, t);
  }
  /**
   * Encodes a single audio sample, handling encoder init, gap padding, and backpressure.
   */
  async encodeSample(e, t) {
    try {
      if (e.numberOfFrames === 0 || (this.encoderInitialized || (this.ensureEncoderPromise || this.ensureEncoder(e), this.encoderInitialized || await this.ensureEncoderPromise), y(this.encoderInitialized), this.closed))
        return;
      {
        const i = Math.round(e.timestamp * e.sampleRate), n = Math.round((e.timestamp + e.duration) * e.sampleRate);
        if (this.lastEndSampleIndex === null)
          this.lastEndSampleIndex = n;
        else {
          const a = i - this.lastEndSampleIndex;
          if (a >= 64) {
            const s = Qe(e.format) * e.numberOfChannels, o = new Uint8Array(s * Math.min(a, e.sampleRate));
            (e.format === "u8" || e.format === "u8-planar") && o.fill(2 ** 7);
            let c = a;
            for (; c > 0; ) {
              const l = Math.min(c, e.sampleRate), u = new Ce({
                data: o.subarray(0, s * l),
                _doNotCopy: !0,
                format: e.format,
                sampleRate: e.sampleRate,
                numberOfChannels: e.numberOfChannels,
                numberOfFrames: l,
                timestamp: this.lastEndSampleIndex / e.sampleRate
              });
              await this.encodeSample(u, !0), c -= l;
            }
          }
          this.lastEndSampleIndex += e.numberOfFrames;
        }
      }
      if (this.encodingConfig.onEncodedSample?.(e), this.customEncoder) {
        this.customEncoderQueueSize++;
        const i = e.clone(), n = this.customEncoderCallSerializer.call(() => this.customEncoder.encode(i)).catch((a) => this.setError(a)).finally(() => {
          this.customEncoderQueueSize--, i.close();
        });
        this.customEncoderQueueSize >= 4 && await n, await this.lastMuxerPromise;
      } else if (this.isPcmEncoder)
        await this.doPcmEncoding(e, t);
      else {
        y(this.encoder), this.checkForEncoderError();
        const i = e.toAudioData();
        try {
          this.encoder.encode(i);
        } finally {
          i.close();
        }
        t && e.close(), this.encoder.encodeQueueSize >= 4 && await new Promise((n) => this.encoder.addEventListener("dequeue", n, { once: !0 })), await this.lastMuxerPromise;
      }
    } finally {
      t && e.close();
    }
  }
  async doPcmEncoding(e, t) {
    y(this.outputSampleSize), y(this.writeOutputValue);
    const { numberOfChannels: i, numberOfFrames: n, sampleRate: a, timestamp: s } = e;
    this.pcmMeta || (this.pcmMeta = {
      decoderConfig: {
        codec: this.encodingConfig.codec,
        numberOfChannels: i,
        sampleRate: a
      }
    }, this.pcmStartTimestamp = s);
    const o = e.format === "s32" || e.format === "s32-planar", c = o ? "s32" : "f32", l = o ? 1 / 2147483648 : 1, u = e.allocationSize({ planeIndex: 0, format: c });
    this.pcmReadBuffer.byteLength < u && (this.pcmReadBuffer = new ArrayBuffer(u));
    const d = o ? new Int32Array(this.pcmReadBuffer, 0, u / 4) : new Float32Array(this.pcmReadBuffer, 0, u / 4);
    e.copyTo(d, { planeIndex: 0, format: c }), t && e.close();
    let f = 0;
    for (; f < n; ) {
      this.pcmScratchView ??= new DataView(new ArrayBuffer(wi * i * this.outputSampleSize));
      const m = Math.min(wi - this.pcmScratchFrames, n - f), p = this.pcmScratchFrames * i, h = f * i;
      for (let g = 0; g < m * i; g++)
        this.writeOutputValue(this.pcmScratchView, (p + g) * this.outputSampleSize, d[h + g] * l);
      this.pcmScratchFrames += m, f += m, this.pcmScratchFrames === wi && await this.emitPcmScratchPacket();
    }
  }
  async emitPcmScratchPacket() {
    y(this.outputSampleSize), y(this.pcmScratchView), y(this.pcmMeta?.decoderConfig);
    const { numberOfChannels: e, sampleRate: t } = this.pcmMeta.decoderConfig, i = this.pcmScratchFrames * e * this.outputSampleSize, n = new de(new Uint8Array(this.pcmScratchView.buffer, 0, i), "key", this.pcmStartTimestamp + this.pcmEmittedFrames / t, this.pcmScratchFrames / t);
    this.pcmEmittedFrames += this.pcmScratchFrames, this.pcmScratchView = null, this.pcmScratchFrames = 0, this.encodingConfig.onEncodedPacket?.(n, this.pcmMeta), await this.muxer.addEncodedAudioPacket(this.source._connectedTrack, n, this.pcmMeta);
  }
  ensureEncoder(e) {
    this.ensureEncoderPromise = (async () => {
      const { format: t, numberOfChannels: i, sampleRate: n, timestamp: a } = e, s = mr(this.encodingConfig.quality, this.encodingConfig.bitrate), o = ec({
        numberOfChannels: i,
        sampleRate: n,
        ...this.encodingConfig,
        quality: s
      });
      this.encodingConfig.onEncoderConfig?.(o), this.source._nominalBitrate = o.bitrate ?? null;
      const c = oc.find((l) => l.supports(this.encodingConfig.codec, o));
      if (c)
        this.customEncoder = new c(), this.customEncoder.codec = this.encodingConfig.codec, this.customEncoder.config = o, this.customEncoder.onPacket = (l, u) => {
          if (!(l instanceof de))
            throw new TypeError("The first argument passed to onPacket must be an EncodedPacket.");
          if (u !== void 0 && (!u || typeof u != "object"))
            throw new TypeError("The second argument passed to onPacket must be an object or undefined.");
          this.encodingConfig.onEncodedPacket?.(l, u), this.lastMuxerPromise = this.muxer.addEncodedAudioPacket(this.source._connectedTrack, l, u).catch((d) => {
            this.setError(d);
          });
        }, this.customEncoder.onError = (l) => {
          this.setError(l);
        }, await this.customEncoder.init();
      else if (Te.includes(this.encodingConfig.codec))
        this.initPcmEncoder();
      else {
        if (typeof AudioEncoder > "u")
          throw new Error(Xr("AudioEncoder"));
        let l;
        try {
          l = (await AudioEncoder.isConfigSupported(o)).supported ?? !1;
        } catch {
          l = !1;
        }
        if (!l)
          throw new Error(`This specific encoder configuration (${o.codec}, ${o.bitrate} bps, ${o.numberOfChannels} channels, ${o.sampleRate} Hz) is not supported in this environment. Consider using another codec or changing your audio parameters.`);
        let u = 0;
        try {
          u = await lf(this.encodingConfig.codec, o.codec);
        } catch (p) {
          N._error(`Couldn't detect the encoder priming delay for ${o.codec}. The encoded audio may be slightly out of sync.`, p);
        }
        const d = u / o.sampleRate;
        let f = 0;
        const m = new Error("Encoding error").stack;
        this.encoder = new AudioEncoder({
          output: (p, h) => {
            try {
              if (h?.decoderConfig && (Ac(this.encodingConfig.codec, o, h.decoderConfig), this.encodingConfig.codec === "opus" && h.decoderConfig.description)) {
                const w = te(h.decoderConfig.description);
                f = Hi(w).preSkip / zt;
              }
              let g = de.fromEncodedChunk(p);
              g = g.clone({
                timestamp: fr(g.timestamp - d - f, o.sampleRate),
                duration: p.duration != null ? fr(g.duration, o.sampleRate) : void 0
              }), Vr() && (f = 0), this.encodingConfig.onEncodedPacket?.(g, h), this.lastMuxerPromise = this.muxer.addEncodedAudioPacket(this.source._connectedTrack, g, h).catch((w) => {
                this.setError(w);
              });
            } catch (g) {
              this.setError(g);
            }
          },
          error: (p) => {
            p.stack = m, this.setError(p);
          }
        }), this.encoder.configure(o), this.encodingConfig.codec === "aac" && yt() && Ic(this.encoder, t, i, n, a);
      }
      y(this.source._connectedTrack), this.muxer = this.source._connectedTrack.output._muxer, this.encoderInitialized = !0;
    })(), this.ensureEncoderPromise.catch((t) => this.setError(t));
  }
  initPcmEncoder() {
    this.isPcmEncoder = !0;
    const e = this.encodingConfig.codec, { dataType: t, sampleSize: i, littleEndian: n } = Le(e);
    switch (this.outputSampleSize = i, i) {
      case 1:
        t === "unsigned" ? this.writeOutputValue = (a, s, o) => a.setUint8(s, me(Math.round(o * 128) + 128, 0, 255)) : t === "signed" ? this.writeOutputValue = (a, s, o) => {
          a.setInt8(s, me(Math.round(o * 128), -128, 127));
        } : t === "ulaw" ? this.writeOutputValue = (a, s, o) => {
          const c = me(Math.round(o * 32768), -32768, 32767);
          a.setUint8(s, Ju(c));
        } : t === "alaw" ? this.writeOutputValue = (a, s, o) => {
          const c = me(Math.round(o * 32768), -32768, 32767);
          a.setUint8(s, td(c));
        } : y(!1);
        break;
      case 2:
        t === "unsigned" ? this.writeOutputValue = (a, s, o) => a.setUint16(s, me(Math.round(o * 32768) + 32768, 0, 65535), n) : t === "signed" ? this.writeOutputValue = (a, s, o) => a.setInt16(s, me(Math.round(o * 32768), -32768, 32767), n) : y(!1);
        break;
      case 3:
        t === "unsigned" ? this.writeOutputValue = (a, s, o) => ss(a, s, me(Math.round(o * 8388608) + 8388608, 0, 16777215), n) : t === "signed" ? this.writeOutputValue = (a, s, o) => sl(a, s, me(Math.round(o * 8388608), -8388608, 8388607), n) : y(!1);
        break;
      case 4:
        t === "unsigned" ? this.writeOutputValue = (a, s, o) => a.setUint32(s, me(Math.round(o * 2147483648) + 2147483648, 0, 4294967295), n) : t === "signed" ? this.writeOutputValue = (a, s, o) => a.setInt32(s, me(Math.round(o * 2147483648), -2147483648, 2147483647), n) : t === "float" ? this.writeOutputValue = (a, s, o) => a.setFloat32(s, o, n) : y(!1);
        break;
      case 8:
        t === "float" ? this.writeOutputValue = (a, s, o) => a.setFloat64(s, o, n) : y(!1);
        break;
      default:
        ye(i), y(!1);
    }
  }
  async flushAndClose(e) {
    await this.ensureEncoderPromise?.catch(() => {
    });
    try {
      if (!e) {
        this.checkForEncoderError();
        const t = await this.addMutex.acquire();
        try {
          this.resampler && await this.resampler.finalize(), this.pcmScratchFrames > 0 && await this.emitPcmScratchPacket();
        } finally {
          t();
        }
      }
      this.closed = !0, e || (this.customEncoder ? this.customEncoderCallSerializer.call(() => this.customEncoder.flush()).catch((t) => this.setError(t)) : this.encoder && await this.encoder.flush());
    } finally {
      this.closed = !0, this.resampler = null, this.customEncoder ? await this.customEncoderCallSerializer.call(() => this.customEncoder.close()).catch((t) => this.setError(t)) : this.encoder && this.encoder.state !== "closed" && this.encoder.close();
    }
    e || (await this.lastMuxerPromise, this.checkForEncoderError());
  }
  getQueueSize() {
    return this.customEncoder ? this.addMutex.pending + this.customEncoderQueueSize : this.isPcmEncoder ? this.addMutex.pending : this.addMutex.pending + (this.encoder?.encodeQueueSize ?? 0);
  }
  checkForEncoderError() {
    if (this.errorSet)
      throw this.error;
  }
}
const yn = /* @__PURE__ */ new Map(), lf = (r, e) => {
  let t = yn.get(e);
  return t || (t = (async () => {
    const a = {
      codec: e,
      numberOfChannels: 1,
      sampleRate: 48e3,
      ...Oc(r)
    }, s = 4096, o = 2 * s, c = "f32-planar", l = [];
    let u = null, d = null, f = -1 / 0, m = 0, p = null;
    const h = new AudioEncoder({
      output: (C, b) => {
        b?.decoderConfig && (u ??= b.decoderConfig), l.push(C);
      },
      error: (C) => {
        p ??= C;
      }
    }), g = (C) => {
      for (let b = 0; b < C.length; b++)
        C[b] > f && (f = C[b], d = m + b);
      m += C.length;
    };
    try {
      h.configure(a), r === "aac" && yt() && Ic(h, c, 1, 48e3, 0);
      const C = new Float32Array(1 * o);
      C[s] = 1;
      const b = new AudioData({
        data: C,
        format: c,
        numberOfChannels: 1,
        numberOfFrames: o,
        sampleRate: 48e3,
        timestamp: 0
      });
      if (h.encode(b), b.close(), await h.flush(), p)
        throw p;
    } catch (C) {
      throw p ?? C;
    } finally {
      h.state !== "closed" && h.close();
    }
    y(u && l.length > 0);
    const w = u;
    Ac(r, a, w);
    const S = async () => {
      if (typeof AudioDecoder > "u")
        throw new Error(Xr("AudioDecoder"));
      const C = new AudioDecoder({
        output: (b) => {
          try {
            const k = new Float32Array(b.numberOfFrames);
            b.copyTo(k, { planeIndex: 0, format: c }), g(k);
          } finally {
            b.close();
          }
        },
        error: (b) => {
          p ??= b;
        }
      });
      try {
        C.configure(w);
        for (const b of l)
          C.decode(b);
        if (await C.flush(), p)
          throw p;
        y(d !== null);
      } finally {
        C.state !== "closed" && C.close();
      }
    };
    try {
      await S();
    } catch (C) {
      const b = p ?? C;
      if (r !== "aac" || typeof OfflineAudioContext > "u")
        throw b;
      try {
        const k = uf(l, w), _ = await new OfflineAudioContext(1, 1, 48e3).decodeAudioData(k);
        d = null, f = -1 / 0, m = 0, g(_.getChannelData(0)), y(d !== null);
      } catch {
        throw b;
      }
    }
    y(d !== null);
    const x = Math.round(l[0].timestamp / 1e6 * 48e3);
    return d - s + x;
  })(), yn.set(e, t), t.catch(() => yn.delete(e)), t);
}, uf = (r, e) => {
  y(e.description);
  const t = Gt(te(e.description)), { header: i, bitstream: n } = Cl(t), a = new Uint8Array(r.reduce((o, c) => o + i.byteLength + c.byteLength, 0));
  let s = 0;
  for (const o of r) {
    const c = i.byteLength + o.byteLength;
    Pl(n, c), a.set(i, s), o.copyTo(a.subarray(s + i.byteLength, s + c)), s += c;
  }
  return a.buffer;
}, Ic = (r, e, t, i, n) => {
  const s = Qe(e), o = new Uint8Array(s * 1024 * t);
  (e === "u8" || e === "u8-planar") && o.fill(2 ** 7);
  const c = new AudioData({
    data: o,
    format: e,
    numberOfChannels: t,
    numberOfFrames: 1024,
    sampleRate: i,
    timestamp: Math.round(1e6 * (n - 1024 / i))
  });
  r.encode(c), c.close();
}, Ac = (r, e, t) => {
  if (r === "aac") {
    if (t.description && t.description.byteLength > 0 && te(t.description)[0] === 3) {
      const { decoderSpecificInfo: n } = wo(_e.tempFromBytes(te(t.description)));
      t.description = n ?? void 0;
    }
    let i = !1;
    if (!t.description || t.description.byteLength < 2 ? i = !0 : i = Gt(te(t.description)).objectType === 0, i) {
      const n = Number(se(e.codec.split(".")));
      t.description = Mi({
        objectType: n,
        outputNumberOfChannels: t.numberOfChannels,
        outputSampleRate: t.sampleRate,
        programConfigElement: null
      });
    }
  }
};
class df extends Fs {
  /**
   * Creates a new {@link AudioSampleSource} whose samples are encoded according to the specified
   * {@link AudioEncodingConfig}.
   */
  constructor(e) {
    Gu(e), super(e.codec), this._encoder = new cf(this, e);
  }
  /**
   * Encodes an audio sample and then adds it to the output.
   *
   * @returns A Promise that resolves once the output is ready to receive more samples. You should await this Promise
   * to respect writer and encoder backpressure.
   */
  add(e) {
    if (!(e instanceof Ce))
      throw new TypeError("audioSample must be an AudioSample.");
    return this._ensureValidAdd(), this._encoder.add(e, !1);
  }
  /** @internal */
  _flushAndClose(e) {
    return this._encoder.flushAndClose(e);
  }
}
class ff extends As {
  /** Internal constructor. */
  constructor(e) {
    if (super(), !Bt.includes(e))
      throw new TypeError(`Invalid subtitle codec '${e}'. Must be one of: ${Bt.join(", ")}.`);
    this._codec = e;
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const Be = [
  "avc",
  "hevc",
  "vp9",
  "av1",
  "vp8",
  "prores"
], Te = [
  "pcm-s16",
  // We don't prefix 'le' so we're compatible with the WebCodecs-registered PCM codec strings
  "pcm-s16be",
  "pcm-s24",
  "pcm-s24be",
  "pcm-s32",
  "pcm-s32be",
  "pcm-f32",
  "pcm-f32be",
  "pcm-f64",
  "pcm-f64be",
  "pcm-u8",
  "pcm-s8",
  "ulaw",
  "alaw"
], Kt = [
  "aac",
  "opus",
  "mp3",
  "vorbis",
  "flac",
  "ac3",
  "eac3",
  "dts",
  "truehd"
], He = [
  ...Kt,
  ...Te
], Bt = [
  "webvtt"
], Bc = ["truehd"], Ei = [
  { maxMacroblocks: 99, maxBitrate: 64e3, maxDpbMbs: 396, level: 10 },
  // Level 1
  { maxMacroblocks: 396, maxBitrate: 192e3, maxDpbMbs: 900, level: 11 },
  // Level 1.1
  { maxMacroblocks: 396, maxBitrate: 384e3, maxDpbMbs: 2376, level: 12 },
  // Level 1.2
  { maxMacroblocks: 396, maxBitrate: 768e3, maxDpbMbs: 2376, level: 13 },
  // Level 1.3
  { maxMacroblocks: 396, maxBitrate: 2e6, maxDpbMbs: 2376, level: 20 },
  // Level 2
  { maxMacroblocks: 792, maxBitrate: 4e6, maxDpbMbs: 4752, level: 21 },
  // Level 2.1
  { maxMacroblocks: 1620, maxBitrate: 4e6, maxDpbMbs: 8100, level: 22 },
  // Level 2.2
  { maxMacroblocks: 1620, maxBitrate: 1e7, maxDpbMbs: 8100, level: 30 },
  // Level 3
  { maxMacroblocks: 3600, maxBitrate: 14e6, maxDpbMbs: 18e3, level: 31 },
  // Level 3.1
  { maxMacroblocks: 5120, maxBitrate: 2e7, maxDpbMbs: 20480, level: 32 },
  // Level 3.2
  { maxMacroblocks: 8192, maxBitrate: 2e7, maxDpbMbs: 32768, level: 40 },
  // Level 4
  { maxMacroblocks: 8192, maxBitrate: 5e7, maxDpbMbs: 32768, level: 41 },
  // Level 4.1
  { maxMacroblocks: 8704, maxBitrate: 5e7, maxDpbMbs: 34816, level: 42 },
  // Level 4.2
  { maxMacroblocks: 22080, maxBitrate: 135e6, maxDpbMbs: 110400, level: 50 },
  // Level 5
  { maxMacroblocks: 36864, maxBitrate: 24e7, maxDpbMbs: 184320, level: 51 },
  // Level 5.1
  { maxMacroblocks: 36864, maxBitrate: 24e7, maxDpbMbs: 184320, level: 52 },
  // Level 5.2
  { maxMacroblocks: 139264, maxBitrate: 24e7, maxDpbMbs: 696320, level: 60 },
  // Level 6
  { maxMacroblocks: 139264, maxBitrate: 48e7, maxDpbMbs: 696320, level: 61 },
  // Level 6.1
  { maxMacroblocks: 139264, maxBitrate: 8e8, maxDpbMbs: 696320, level: 62 }
  // Level 6.2
], Na = [
  { maxPictureSize: 36864, maxBitrate: 128e3, tier: "L", level: 30 },
  // Level 1 (Low Tier)
  { maxPictureSize: 122880, maxBitrate: 15e5, tier: "L", level: 60 },
  // Level 2 (Low Tier)
  { maxPictureSize: 245760, maxBitrate: 3e6, tier: "L", level: 63 },
  // Level 2.1 (Low Tier)
  { maxPictureSize: 552960, maxBitrate: 6e6, tier: "L", level: 90 },
  // Level 3 (Low Tier)
  { maxPictureSize: 983040, maxBitrate: 1e7, tier: "L", level: 93 },
  // Level 3.1 (Low Tier)
  { maxPictureSize: 2228224, maxBitrate: 12e6, tier: "L", level: 120 },
  // Level 4 (Low Tier)
  { maxPictureSize: 2228224, maxBitrate: 3e7, tier: "H", level: 120 },
  // Level 4 (High Tier)
  { maxPictureSize: 2228224, maxBitrate: 2e7, tier: "L", level: 123 },
  // Level 4.1 (Low Tier)
  { maxPictureSize: 2228224, maxBitrate: 5e7, tier: "H", level: 123 },
  // Level 4.1 (High Tier)
  { maxPictureSize: 8912896, maxBitrate: 25e6, tier: "L", level: 150 },
  // Level 5 (Low Tier)
  { maxPictureSize: 8912896, maxBitrate: 1e8, tier: "H", level: 150 },
  // Level 5 (High Tier)
  { maxPictureSize: 8912896, maxBitrate: 4e7, tier: "L", level: 153 },
  // Level 5.1 (Low Tier)
  { maxPictureSize: 8912896, maxBitrate: 16e7, tier: "H", level: 153 },
  // Level 5.1 (High Tier)
  { maxPictureSize: 8912896, maxBitrate: 6e7, tier: "L", level: 156 },
  // Level 5.2 (Low Tier)
  { maxPictureSize: 8912896, maxBitrate: 24e7, tier: "H", level: 156 },
  // Level 5.2 (High Tier)
  { maxPictureSize: 35651584, maxBitrate: 6e7, tier: "L", level: 180 },
  // Level 6 (Low Tier)
  { maxPictureSize: 35651584, maxBitrate: 24e7, tier: "H", level: 180 },
  // Level 6 (High Tier)
  { maxPictureSize: 35651584, maxBitrate: 12e7, tier: "L", level: 183 },
  // Level 6.1 (Low Tier)
  { maxPictureSize: 35651584, maxBitrate: 48e7, tier: "H", level: 183 },
  // Level 6.1 (High Tier)
  { maxPictureSize: 35651584, maxBitrate: 24e7, tier: "L", level: 186 },
  // Level 6.2 (Low Tier)
  { maxPictureSize: 35651584, maxBitrate: 8e8, tier: "H", level: 186 }
  // Level 6.2 (High Tier)
], gr = [
  { maxPictureSize: 36864, maxBitrate: 2e5, level: 10 },
  // Level 1
  { maxPictureSize: 73728, maxBitrate: 8e5, level: 11 },
  // Level 1.1
  { maxPictureSize: 122880, maxBitrate: 18e5, level: 20 },
  // Level 2
  { maxPictureSize: 245760, maxBitrate: 36e5, level: 21 },
  // Level 2.1
  { maxPictureSize: 552960, maxBitrate: 72e5, level: 30 },
  // Level 3
  { maxPictureSize: 983040, maxBitrate: 12e6, level: 31 },
  // Level 3.1
  { maxPictureSize: 2228224, maxBitrate: 18e6, level: 40 },
  // Level 4
  { maxPictureSize: 2228224, maxBitrate: 3e7, level: 41 },
  // Level 4.1
  { maxPictureSize: 8912896, maxBitrate: 6e7, level: 50 },
  // Level 5
  { maxPictureSize: 8912896, maxBitrate: 12e7, level: 51 },
  // Level 5.1
  { maxPictureSize: 8912896, maxBitrate: 18e7, level: 52 },
  // Level 5.2
  { maxPictureSize: 35651584, maxBitrate: 18e7, level: 60 },
  // Level 6
  { maxPictureSize: 35651584, maxBitrate: 24e7, level: 61 },
  // Level 6.1
  { maxPictureSize: 35651584, maxBitrate: 48e7, level: 62 }
  // Level 6.2
], vi = [
  // Level 2.0 (Main Tier)
  { maxPictureSize: 147456, maxHSize: 2048, maxVSize: 1152, maxBitrate: 15e5, tier: "M", level: 0 },
  // Level 2.1 (Main Tier)
  { maxPictureSize: 278784, maxHSize: 2816, maxVSize: 1584, maxBitrate: 3e6, tier: "M", level: 1 },
  // Level 3.0 (Main Tier)
  { maxPictureSize: 665856, maxHSize: 4352, maxVSize: 2448, maxBitrate: 6e6, tier: "M", level: 4 },
  // Level 3.1 (Main Tier)
  { maxPictureSize: 1065024, maxHSize: 5504, maxVSize: 3096, maxBitrate: 1e7, tier: "M", level: 5 },
  // Level 4.0 (Main Tier)
  { maxPictureSize: 2359296, maxHSize: 6144, maxVSize: 3456, maxBitrate: 12e6, tier: "M", level: 8 },
  // Level 4.0 (High Tier)
  { maxPictureSize: 2359296, maxHSize: 6144, maxVSize: 3456, maxBitrate: 3e7, tier: "H", level: 8 },
  // Level 4.1 (Main Tier)
  { maxPictureSize: 2359296, maxHSize: 6144, maxVSize: 3456, maxBitrate: 2e7, tier: "M", level: 9 },
  // Level 4.1 (High Tier)
  { maxPictureSize: 2359296, maxHSize: 6144, maxVSize: 3456, maxBitrate: 5e7, tier: "H", level: 9 },
  // Level 5.0 (Main Tier)
  { maxPictureSize: 8912896, maxHSize: 8192, maxVSize: 4352, maxBitrate: 3e7, tier: "M", level: 12 },
  // Level 5.0 (High Tier)
  { maxPictureSize: 8912896, maxHSize: 8192, maxVSize: 4352, maxBitrate: 1e8, tier: "H", level: 12 },
  // Level 5.1 (Main Tier)
  { maxPictureSize: 8912896, maxHSize: 8192, maxVSize: 4352, maxBitrate: 4e7, tier: "M", level: 13 },
  // Level 5.1 (High Tier)
  { maxPictureSize: 8912896, maxHSize: 8192, maxVSize: 4352, maxBitrate: 16e7, tier: "H", level: 13 },
  // Level 5.2 (Main Tier)
  { maxPictureSize: 8912896, maxHSize: 8192, maxVSize: 4352, maxBitrate: 6e7, tier: "M", level: 14 },
  // Level 5.2 (High Tier)
  { maxPictureSize: 8912896, maxHSize: 8192, maxVSize: 4352, maxBitrate: 24e7, tier: "H", level: 14 },
  // Level 5.3 (Main Tier)
  { maxPictureSize: 8912896, maxHSize: 8192, maxVSize: 4352, maxBitrate: 6e7, tier: "M", level: 15 },
  // Level 5.3 (High Tier)
  { maxPictureSize: 8912896, maxHSize: 8192, maxVSize: 4352, maxBitrate: 24e7, tier: "H", level: 15 },
  // Level 6.0 (Main Tier)
  { maxPictureSize: 35651584, maxHSize: 16384, maxVSize: 8704, maxBitrate: 6e7, tier: "M", level: 16 },
  // Level 6.0 (High Tier)
  { maxPictureSize: 35651584, maxHSize: 16384, maxVSize: 8704, maxBitrate: 24e7, tier: "H", level: 16 },
  // Level 6.1 (Main Tier)
  { maxPictureSize: 35651584, maxHSize: 16384, maxVSize: 8704, maxBitrate: 1e8, tier: "M", level: 17 },
  // Level 6.1 (High Tier)
  { maxPictureSize: 35651584, maxHSize: 16384, maxVSize: 8704, maxBitrate: 48e7, tier: "H", level: 17 },
  // Level 6.2 (Main Tier)
  { maxPictureSize: 35651584, maxHSize: 16384, maxVSize: 8704, maxBitrate: 16e7, tier: "M", level: 18 },
  // Level 6.2 (High Tier)
  { maxPictureSize: 35651584, maxHSize: 16384, maxVSize: 8704, maxBitrate: 8e8, tier: "H", level: 18 },
  // Level 6.3 (Main Tier)
  { maxPictureSize: 35651584, maxHSize: 16384, maxVSize: 8704, maxBitrate: 16e7, tier: "M", level: 19 },
  // Level 6.3 (High Tier)
  { maxPictureSize: 35651584, maxHSize: 16384, maxVSize: 8704, maxBitrate: 8e8, tier: "H", level: 19 }
], Ua = ".01.01.01.01.00", Wa = ".0.110.01.01.01.0", Qt = [
  "ap4x",
  // ProRes 4444 XQ
  "ap4h",
  // ProRes 4444
  "apch",
  // ProRes 422 High Quality
  "apcn",
  // ProRes 422 Standard Definition
  "apcs",
  // ProRes 422 LT
  "apco"
  // ProRes 422 Proxy
], Ii = [
  "dtsc",
  // DTS core
  "dtsh",
  // DTS-HD, core plus extension substreams
  "dtsl",
  // DTS-HD Lossless, no core
  "dtse"
  // DTS Express
], hf = [
  { fourCc: "apco", bitrate: 45e6, alpha: !1 },
  // 422 Proxy
  { fourCc: "apcs", bitrate: 102e6, alpha: !1 },
  // 422 LT
  { fourCc: "apcn", bitrate: 147e6, alpha: !1 },
  // 422 Standard
  { fourCc: "apch", bitrate: 22e7, alpha: !1 },
  // 422 HQ
  { fourCc: "ap4h", bitrate: 33e7, alpha: !0 },
  // 4444
  { fourCc: "ap4x", bitrate: 5e8, alpha: !0 }
  // 4444 XQ
], mf = (r, e, t, i, n) => {
  if (r === "avc") {
    const a = yt(), s = a ? 66 : 100, o = Math.ceil(e / 16) * Math.ceil(t / 16), c = Ei.find((m) => o <= m.maxMacroblocks && i <= m.maxBitrate) ?? se(Ei), l = c ? c.level : 0, u = s.toString(16).padStart(2, "0"), d = a ? "40" : "00", f = l.toString(16).padStart(2, "0");
    return `avc1.${u}${d}${f}`;
  } else if (r === "hevc") {
    const c = e * t, l = Na.find((d) => c <= d.maxPictureSize && i <= d.maxBitrate) ?? se(Na);
    return `hvc1.1.6.${l.tier}${l.level}.B0`;
  } else {
    if (r === "vp8")
      return "vp8";
    if (r === "vp9") {
      const s = e * t;
      return `vp09.00.${(gr.find((l) => s <= l.maxPictureSize && i <= l.maxBitrate) ?? se(gr)).level.toString().padStart(2, "0")}.08`;
    } else if (r === "av1") {
      const s = e * t, o = vi.find((u) => s <= u.maxPictureSize && e <= u.maxHSize && t <= u.maxVSize && i <= u.maxBitrate) ?? se(vi);
      return `av01.0.${o.level.toString().padStart(2, "0")}${o.tier}.08`;
    } else if (r === "prores") {
      const s = Math.pow(e * t / 2073600, 0.95), o = hf.filter((u) => u.alpha === n);
      let c = o[0].fourCc, l = 1 / 0;
      for (const { fourCc: u, bitrate: d } of o) {
        const f = Math.abs(d * s - i);
        f < l && (l = f, c = u);
      }
      return c;
    } else
      ye(r);
  }
  throw new TypeError(`Unhandled codec '${String(r)}'.`);
}, pf = (r) => {
  const e = r.split("."), t = Number(e[1]), i = Number(e[2]), n = Number(e[3]), a = e[4] ? Number(e[4]) : 1;
  return [
    1,
    1,
    t,
    2,
    1,
    i,
    3,
    1,
    n,
    4,
    1,
    a
  ];
}, Fc = (r) => {
  const e = r.split("."), n = (1 << 7) + 1, a = Number(e[1]), s = e[2], o = Number(s.slice(0, -1)), c = (a << 5) + o, l = s.slice(-1) === "H" ? 1 : 0, u = Number(e[3]), d = u === 8 ? 0 : 1, f = u === 12 ? 1 : 0, m = e[4] ? Number(e[4]) : 0, p = e[5] ? Number(e[5][0]) : 1, h = e[5] ? Number(e[5][1]) : 1, g = e[5] ? Number(e[5][2]) : 0, w = (l << 7) + (d << 6) + (f << 5) + (m << 4) + (p << 3) + (h << 2) + g;
  return [n, c, w, 0];
}, ji = (r) => {
  const { codec: e, codecDescription: t, colorSpace: i, avcCodecInfo: n, hevcCodecInfo: a, vp9CodecInfo: s, av1CodecInfo: o, proresFormat: c } = r;
  if (e === "avc") {
    if (y(r.avcType !== null), n) {
      const l = new Uint8Array([
        n.avcProfileIndication,
        n.profileCompatibility,
        n.avcLevelIndication
      ]);
      return `avc${r.avcType}.${Or(l)}`;
    }
    if (!t || t.byteLength < 4)
      throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
    return `avc${r.avcType}.${Or(t.subarray(1, 4))}`;
  } else if (e === "hevc") {
    y(r.hevcType !== null);
    let l, u, d, f, m, p;
    if (a)
      l = a.generalProfileSpace, u = a.generalProfileIdc, d = Ls(a.generalProfileCompatibilityFlags), f = a.generalTierFlag, m = a.generalLevelIdc, p = [...a.generalConstraintIndicatorFlags];
    else {
      if (!t || t.byteLength < 23)
        throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
      const g = Y(t), w = g.getUint8(1);
      l = w >> 6 & 3, u = w & 31, d = Ls(g.getUint32(2)), f = w >> 5 & 1, m = g.getUint8(12), p = [];
      for (let S = 0; S < 6; S++)
        p.push(g.getUint8(6 + S));
    }
    let h = `${r.hevcType}.`;
    for (h += ["", "A", "B", "C"][l] + u, h += ".", h += d.toString(16).toUpperCase(), h += ".", h += f === 0 ? "L" : "H", h += m; p.length > 0 && p[p.length - 1] === 0; )
      p.pop();
    return p.length > 0 && (h += ".", h += p.map((g) => g.toString(16).toUpperCase()).join(".")), h;
  } else {
    if (e === "vp8")
      return "vp8";
    if (e === "vp9") {
      const l = r.width * r.height;
      let u = se(gr).level;
      for (const C of gr)
        if (l <= C.maxPictureSize) {
          u = C.level;
          break;
        }
      if (!s)
        return `vp09.00.${u.toString().padStart(2, "0")}.08`;
      const d = s.profile.toString().padStart(2, "0"), f = (s.level === 0 ? u : s.level).toString().padStart(2, "0"), m = s.bitDepth.toString().padStart(2, "0"), p = s.chromaSubsampling.toString().padStart(2, "0"), h = s.colourPrimaries.toString().padStart(2, "0"), g = s.transferCharacteristics.toString().padStart(2, "0"), w = s.matrixCoefficients.toString().padStart(2, "0"), S = s.videoFullRangeFlag.toString().padStart(2, "0");
      let x = `vp09.${d}.${f}.${m}.${p}`;
      return x += `.${h}.${g}.${w}.${S}`, x.endsWith(Ua) && (x = x.slice(0, -Ua.length)), x;
    } else if (e === "av1") {
      if (!o) {
        const C = r.width * r.height;
        let b = se(vi).level;
        for (const k of vi)
          if (C <= k.maxPictureSize && r.width <= k.maxHSize && r.height <= k.maxVSize) {
            b = k.level;
            break;
          }
        return `av01.0.${b.toString().padStart(2, "0")}M.08`;
      }
      const l = o.profile, u = o.level.toString().padStart(2, "0"), d = o.tier ? "H" : "M", f = o.bitDepth.toString().padStart(2, "0"), m = o.monochrome ? "1" : "0", p = 100 * o.chromaSubsamplingX + 10 * o.chromaSubsamplingY + 1 * (o.chromaSubsamplingX && o.chromaSubsamplingY ? o.chromaSamplePosition : 0);
      let h, g, w, S;
      gc(o) ? (h = o.colourPrimaries, g = o.transferCharacteristics, w = o.matrixCoefficients, S = o.videoFullRangeFlag) : (h = i?.primaries ? Ft[i.primaries] : 1, g = i?.transfer ? Rt[i.transfer] : 1, w = i?.matrix ? Mt[i.matrix] : 1, S = i?.fullRange ? 1 : 0);
      let x = `av01.${l}.${u}${d}.${f}`;
      return x += `.${m}.${p.toString().padStart(3, "0")}`, x += `.${h.toString().padStart(2, "0")}`, x += `.${g.toString().padStart(2, "0")}`, x += `.${w.toString().padStart(2, "0")}`, x += `.${S}`, x.endsWith(Wa) && (x = x.slice(0, -Wa.length)), x;
    } else {
      if (e === "prores")
        return c ?? "apch";
      e !== null && ye(e);
    }
  }
  throw new TypeError(`Unhandled codec '${e}'.`);
}, Rc = (r) => {
  switch (r.codec) {
    case "avc":
      {
        let e = r.avcCodecInfo?.sequenceParameterSets[0];
        if (!e && r.codecDescription && (e = Wi(r.codecDescription)?.sequenceParameterSets[0]), e) {
          const t = $t(e);
          if (t)
            return {
              primaries: ft[t.colourPrimaries],
              transfer: ht[t.transferCharacteristics],
              matrix: mt[t.matrixCoefficients],
              fullRange: !!t.fullRangeFlag
            };
        }
      }
      break;
    case "hevc":
      {
        let e = r.hevcCodecInfo?.arrays.find((t) => t.nalUnitType === oe.SPS_NUT)?.nalUnits[0];
        if (!e && r.codecDescription && (e = mc(r.codecDescription)?.arrays.find((t) => t.nalUnitType === oe.SPS_NUT)?.nalUnits[0]), e) {
          const t = Vi(e);
          if (t)
            return {
              primaries: ft[t.colourPrimaries],
              transfer: ht[t.transferCharacteristics],
              matrix: mt[t.matrixCoefficients],
              fullRange: !!t.fullRangeFlag
            };
        }
      }
      break;
    case "vp8":
      break;
    case "vp9":
      if (r.vp9CodecInfo)
        return {
          primaries: ft[r.vp9CodecInfo.colourPrimaries],
          transfer: ht[r.vp9CodecInfo.transferCharacteristics],
          matrix: mt[r.vp9CodecInfo.matrixCoefficients],
          fullRange: !!r.vp9CodecInfo.videoFullRangeFlag
        };
      break;
    case "av1":
      if (r.av1CodecInfo)
        return {
          primaries: ft[r.av1CodecInfo.colourPrimaries],
          transfer: ht[r.av1CodecInfo.transferCharacteristics],
          matrix: mt[r.av1CodecInfo.matrixCoefficients],
          fullRange: !!r.av1CodecInfo.videoFullRangeFlag
        };
      break;
    case "prores":
      if (r.proresCodecInfo)
        return {
          primaries: ft[r.proresCodecInfo.colourPrimaries],
          transfer: ht[r.proresCodecInfo.transferCharacteristics],
          matrix: r.proresCodecInfo.matrixCoefficients === 0 ? void 0 : mt[r.proresCodecInfo.matrixCoefficients],
          fullRange: r.proresCodecInfo.fullRange
        };
      break;
  }
  return {
    primaries: void 0,
    transfer: void 0,
    matrix: void 0,
    fullRange: void 0
  };
}, gf = (r) => {
  if (r === "aac")
    return "mp4a.40.2";
  if (r === "mp3")
    return "mp3";
  if (r === "opus")
    return "opus";
  if (r === "vorbis")
    return "vorbis";
  if (r === "flac")
    return "flac";
  if (r === "ac3")
    return "ac-3";
  if (r === "eac3")
    return "ec-3";
  if (r === "dts")
    return "dtsc";
  if (r === "truehd")
    return "mlpa";
  if (Te.includes(r))
    return r;
  throw new TypeError(`Unhandled codec '${r}'.`);
}, $i = (r) => {
  const { codec: e, codecDescription: t, aacCodecInfo: i, dtsFormat: n } = r;
  if (e === "aac") {
    if (!i)
      throw new TypeError("AAC codec info must be provided.");
    if (i.isMpeg2)
      return "mp4a.67";
    {
      let a;
      return i.objectType !== null ? a = i.objectType : a = Gt(t).objectType, `mp4a.40.${a}`;
    }
  } else {
    if (e === "mp3")
      return "mp3";
    if (e === "opus")
      return "opus";
    if (e === "vorbis")
      return "vorbis";
    if (e === "flac")
      return "flac";
    if (e === "ac3")
      return "ac-3";
    if (e === "eac3")
      return "ec-3";
    if (e === "dts")
      return n ?? "dtsc";
    if (e === "truehd")
      return "mlpa";
    if (e && Te.includes(e))
      return e;
  }
  throw new TypeError(`Unhandled codec '${e}'.`);
}, Mc = (r, e) => {
  switch (r) {
    case "aac": {
      if (!e.description)
        return 1024 / e.sampleRate;
      const t = Gt(te(e.description));
      if (t.coreSampleRate === null)
        throw new Error("Invalid AAC sampling frequency index.");
      return (t.sbrPresent ? 3 : 1) * t.frameLength / t.coreSampleRate;
    }
    case "opus":
      return zc;
    case "mp3": {
      const { sampleRate: t, numberOfChannels: i } = e, n = t >= 32e3, a = n ? 1152 : 576, s = n ? 32e3 : 8e3, o = n ? 511 : 255, c = n ? i === 1 ? 17 : 32 : i === 1 ? 9 : 17, u = Math.floor(a / 8 * s / t) - Ar - c;
      return (1 + Math.ceil(o / u)) * a / t;
    }
    case "vorbis": {
      y(e.description);
      const t = te(e.description);
      let i = 1, n = 2;
      for (; n > 0; )
        t[i++] < 255 && n--;
      return (1 << (t[i + 28] >> 4)) / 2 / e.sampleRate;
    }
    case "ac3":
    case "eac3":
      return 256 / e.sampleRate;
    case "dts":
      return 512 / e.sampleRate;
    case "flac":
    case "truehd":
    case "pcm-s16":
    case "pcm-s16be":
    case "pcm-s24":
    case "pcm-s24be":
    case "pcm-s32":
    case "pcm-s32be":
    case "pcm-f32":
    case "pcm-f32be":
    case "pcm-f64":
    case "pcm-f64be":
    case "pcm-u8":
    case "pcm-s8":
    case "ulaw":
    case "alaw":
      return 0;
    default:
      ye(r), y(!1);
  }
}, yf = (r, e) => {
  switch (r) {
    case "aac":
      return 1024;
    case "opus":
      return 0.02 * e;
    // Fixed 20 ms frames, regardless of sample rate
    case "mp3":
      return 576;
    case "vorbis":
      return 256;
    case "flac":
      return 1152;
    case "ac3":
      return 1536;
    case "eac3":
      return 256;
    case "dts":
      return 512;
    case "truehd":
      return 40;
    case "pcm-s16":
    case "pcm-s16be":
    case "pcm-s24":
    case "pcm-s24be":
    case "pcm-s32":
    case "pcm-s32be":
    case "pcm-f32":
    case "pcm-f32be":
    case "pcm-f64":
    case "pcm-f64be":
    case "pcm-u8":
    case "pcm-s8":
    case "ulaw":
    case "alaw":
      return wi;
    default:
      ye(r), y(!1);
  }
}, zt = 48e3, zc = 0.4, Dc = /^pcm-([usf])(\d+)(be)?$/, Le = (r) => {
  if (y(Te.includes(r)), r === "ulaw")
    return { dataType: "ulaw", sampleSize: 1, littleEndian: !0, silentValue: 255 };
  if (r === "alaw")
    return { dataType: "alaw", sampleSize: 1, littleEndian: !0, silentValue: 213 };
  const e = Dc.exec(r);
  y(e);
  let t;
  e[1] === "u" ? t = "unsigned" : e[1] === "s" ? t = "signed" : t = "float";
  const i = Number(e[2]) / 8, n = e[3] !== "be", a = r === "pcm-u8" ? 2 ** 7 : 0;
  return { dataType: t, sampleSize: i, littleEndian: n, silentValue: a };
}, Ki = (r) => r.startsWith("avc1") || r.startsWith("avc3") ? "avc" : r.startsWith("hev1") || r.startsWith("hvc1") ? "hevc" : r === "vp8" ? "vp8" : r.startsWith("vp09") ? "vp9" : r.startsWith("av01") ? "av1" : Qt.includes(r) ? "prores" : r === "mp3" || r === "mp4a.69" || r === "mp4a.6B" || r === "mp4a.6b" || r === "mp4a.40.34" ? "mp3" : r.startsWith("mp4a.40.") || r === "mp4a.67" ? "aac" : r === "opus" || r === "Opus" ? "opus" : r === "vorbis" ? "vorbis" : r === "flac" || r === "fLaC" ? "flac" : r === "ac-3" || r === "ac3" ? "ac3" : r === "ec-3" || r === "eac3" ? "eac3" : Ii.includes(r) ? "dts" : r === "mlpa" ? "truehd" : r === "ulaw" ? "ulaw" : r === "alaw" ? "alaw" : Dc.test(r) ? r : r === "webvtt" ? "webvtt" : null, wf = (r) => r === "avc" ? {
  avc: {
    format: "avc"
    // Ensure the format is not Annex B
  }
} : r === "hevc" ? {
  hevc: {
    format: "hevc"
    // Ensure the format is not Annex B
  }
} : {}, Oc = (r) => r === "aac" ? {
  aac: {
    format: "aac"
    // Ensure the format is not ADTS
  }
} : r === "opus" ? {
  opus: {
    format: "opus"
  }
} : {}, bf = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Qt], kf = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/, Tf = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/, Sf = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/, xf = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/, Rs = (r, e) => {
  if (!r)
    throw new TypeError("Video chunk metadata must be provided.");
  if (typeof r != "object")
    throw new TypeError("Video chunk metadata must be an object.");
  if (!r.decoderConfig)
    throw new TypeError("Video chunk metadata must include a decoder configuration.");
  if (typeof r.decoderConfig != "object")
    throw new TypeError("Video chunk metadata decoder configuration must be an object.");
  if (typeof r.decoderConfig.codec != "string")
    throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
  if (!bf.some((t) => r.decoderConfig.codec.startsWith(t)))
    throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
  if (!Number.isInteger(r.decoderConfig.codedWidth) || r.decoderConfig.codedWidth <= 0)
    throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
  if (!Number.isInteger(r.decoderConfig.codedHeight) || r.decoderConfig.codedHeight <= 0)
    throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
  if (r.decoderConfig.displayAspectWidth !== void 0 && (!Number.isInteger(r.decoderConfig.displayAspectWidth) || r.decoderConfig.displayAspectWidth <= 0))
    throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
  if (r.decoderConfig.displayAspectHeight !== void 0 && (!Number.isInteger(r.decoderConfig.displayAspectHeight) || r.decoderConfig.displayAspectHeight <= 0))
    throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
  if (r.decoderConfig.displayAspectWidth !== void 0 != (r.decoderConfig.displayAspectHeight !== void 0))
    throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
  if (r.decoderConfig.description !== void 0 && !Ai(r.decoderConfig.description))
    throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
  if (r.decoderConfig.colorSpace !== void 0) {
    const { colorSpace: t } = r.decoderConfig;
    if (typeof t != "object")
      throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
    const i = Object.keys(Ft);
    if (t.primaries != null && !i.includes(t.primaries))
      throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${i.join(", ")}.`);
    const n = Object.keys(Rt);
    if (t.transfer != null && !n.includes(t.transfer))
      throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${n.join(", ")}.`);
    const a = Object.keys(Mt);
    if (t.matrix != null && !a.includes(t.matrix))
      throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${a.join(", ")}.`);
    if (t.fullRange != null && typeof t.fullRange != "boolean")
      throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.");
  }
  if (r.decoderConfig.codec.startsWith("avc1") || r.decoderConfig.codec.startsWith("avc3")) {
    if (!kf.test(r.decoderConfig.codec))
      throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.");
  } else if (r.decoderConfig.codec.startsWith("hev1") || r.decoderConfig.codec.startsWith("hvc1")) {
    if (!Tf.test(r.decoderConfig.codec))
      throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.");
  } else if (r.decoderConfig.codec.startsWith("vp8")) {
    if (r.decoderConfig.codec !== "vp8")
      throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".');
  } else if (r.decoderConfig.codec.startsWith("vp09")) {
    if (!Sf.test(r.decoderConfig.codec))
      throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.');
  } else if (r.decoderConfig.codec.startsWith("av01")) {
    if (!xf.test(r.decoderConfig.codec))
      throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.');
  } else if (Qt.some((t) => r.decoderConfig.codec.startsWith(t)) && !Qt.some((t) => r.decoderConfig.codec === t))
    throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Qt.join(", ")}.`);
  if (e !== null && Ki(r.decoderConfig.codec) !== e)
    throw new TypeError(`Video chunk metadata decoder configuration codec string '${r.decoderConfig.codec}' does not fit to the track codec '${e}'.`);
}, Cf = [
  "mp4a",
  "mp3",
  "opus",
  "vorbis",
  "flac",
  "ulaw",
  "alaw",
  "pcm",
  "ac-3",
  "ec-3",
  "dts",
  "mlpa"
], Ms = (r, e) => {
  if (!r)
    throw new TypeError("Audio chunk metadata must be provided.");
  if (typeof r != "object")
    throw new TypeError("Audio chunk metadata must be an object.");
  if (!r.decoderConfig)
    throw new TypeError("Audio chunk metadata must include a decoder configuration.");
  if (typeof r.decoderConfig != "object")
    throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
  if (typeof r.decoderConfig.codec != "string")
    throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
  if (!Cf.some((t) => r.decoderConfig.codec.startsWith(t)))
    throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
  if (!Number.isInteger(r.decoderConfig.sampleRate) || r.decoderConfig.sampleRate <= 0)
    throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
  if (!Number.isInteger(r.decoderConfig.numberOfChannels) || r.decoderConfig.numberOfChannels <= 0)
    throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
  if (r.decoderConfig.description !== void 0 && !Ai(r.decoderConfig.description))
    throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
  if (r.decoderConfig.codec.startsWith("mp4a") && r.decoderConfig.codec !== "mp4a.69" && r.decoderConfig.codec !== "mp4a.6B" && r.decoderConfig.codec !== "mp4a.6b") {
    if (![
      "mp4a.40.2",
      "mp4a.40.02",
      "mp4a.40.5",
      "mp4a.40.05",
      "mp4a.40.29",
      "mp4a.40.42",
      "mp4a.67"
    ].includes(r.decoderConfig.codec))
      throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.");
  } else if (r.decoderConfig.codec.startsWith("mp3") || r.decoderConfig.codec.startsWith("mp4a")) {
    if (r.decoderConfig.codec !== "mp3" && r.decoderConfig.codec !== "mp4a.69" && r.decoderConfig.codec !== "mp4a.6B" && r.decoderConfig.codec !== "mp4a.6b")
      throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".');
  } else if (r.decoderConfig.codec.startsWith("opus")) {
    if (r.decoderConfig.codec !== "opus")
      throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
    if (r.decoderConfig.description && r.decoderConfig.description.byteLength < 18)
      throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.");
  } else if (r.decoderConfig.codec.startsWith("vorbis")) {
    if (r.decoderConfig.codec !== "vorbis")
      throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
    if (!r.decoderConfig.description)
      throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.");
  } else if (r.decoderConfig.codec.startsWith("flac")) {
    if (r.decoderConfig.codec !== "flac")
      throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
    if (!r.decoderConfig.description || r.decoderConfig.description.byteLength < 42)
      throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.");
  } else if (r.decoderConfig.codec.startsWith("ac-3") || r.decoderConfig.codec.startsWith("ac3")) {
    if (r.decoderConfig.codec !== "ac-3")
      throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".');
  } else if (r.decoderConfig.codec.startsWith("ec-3") || r.decoderConfig.codec.startsWith("eac3")) {
    if (r.decoderConfig.codec !== "ec-3")
      throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".');
  } else if (r.decoderConfig.codec.startsWith("dts")) {
    if (!Ii.includes(r.decoderConfig.codec))
      throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Ii.join(", ")}.`);
  } else if (r.decoderConfig.codec.startsWith("mlpa")) {
    if (r.decoderConfig.codec !== "mlpa")
      throw new TypeError('Audio chunk metadata decoder configuration codec string for TrueHD must be "mlpa".');
  } else if ((r.decoderConfig.codec.startsWith("pcm") || r.decoderConfig.codec.startsWith("ulaw") || r.decoderConfig.codec.startsWith("alaw")) && !Te.includes(r.decoderConfig.codec))
    throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Te.join(", ")}).`);
  if (e !== null && Ki(r.decoderConfig.codec) !== e)
    throw new TypeError(`Audio chunk metadata decoder configuration codec string '${r.decoderConfig.codec}' does not fit to the track codec '${e}'.`);
}, Nc = (r) => {
  if (!r)
    throw new TypeError("Subtitle metadata must be provided.");
  if (typeof r != "object")
    throw new TypeError("Subtitle metadata must be an object.");
  if (!r.config)
    throw new TypeError("Subtitle metadata must include a config object.");
  if (typeof r.config != "object")
    throw new TypeError("Subtitle metadata config must be an object.");
  if (typeof r.config.description != "string")
    throw new TypeError("Subtitle metadata config description must be a string.");
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
class zs {
  constructor(e) {
    this.mutex = new Gr(), this.trackPacketOrderValidators = /* @__PURE__ */ new WeakMap(), this.output = e;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async onTrackClose(e) {
  }
  validateTimestamp(e, t, i) {
    let n = this.trackPacketOrderValidators.get(e);
    n || (n = new Zn(), this.trackPacketOrderValidators.set(e, n));
    const a = i ? "key" : "delta";
    if (n.digest(t, a))
      return;
    if (n.maxTimestamp === null)
      throw new Error("First packet must be a key packet.");
    const s = a === "key" ? n.maxTimestamp : n.maxTimestampBeforeLastKeyPacket;
    throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${t}s, but largest timestamp is ${s}s.`);
  }
}
class Zn {
  constructor() {
    this.maxTimestamp = null, this.maxTimestampBeforeLastKeyPacket = null;
  }
  check(e, t) {
    if (this.maxTimestamp === null)
      return t === "key";
    const i = t === "key" ? this.maxTimestamp : this.maxTimestampBeforeLastKeyPacket;
    return i === null || e >= i;
  }
  digest(e, t) {
    return this.check(e, t) ? (t === "key" && (this.maxTimestampBeforeLastKeyPacket = this.maxTimestamp), this.maxTimestamp = Math.max(this.maxTimestamp ?? -1 / 0, e), !0) : !1;
  }
}
class Pf extends zs {
  async start() {
  }
  async getMimeType() {
    return "application/x-black-hole";
  }
  async addEncodedVideoPacket() {
  }
  async addEncodedAudioPacket() {
  }
  async addSubtitleCue() {
  }
  async finalize() {
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
class ui {
  constructor(e) {
    this.writer = e, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = /* @__PURE__ */ new WeakMap();
  }
  writeU32(e) {
    this.helperView.setUint32(0, e, !1), this.writer.write(this.helper.subarray(0, 4));
  }
  writeU64(e) {
    this.helperView.setUint32(0, Math.floor(e / 2 ** 32), !1), this.helperView.setUint32(4, e, !1), this.writer.write(this.helper.subarray(0, 8));
  }
  writeAscii(e) {
    for (let t = 0; t < e.length; t++)
      this.helperView.setUint8(t % 8, e.charCodeAt(t)), t % 8 === 7 && this.writer.write(this.helper);
    e.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, e.length % 8));
  }
  writeBox(e) {
    if (this.offsets.set(e, this.writer.getPos()), e.contents && !e.children)
      this.writeBoxHeader(e, e.size ?? e.contents.byteLength + 8), this.writer.write(e.contents);
    else {
      const t = this.writer.getPos();
      if (this.writeBoxHeader(e, 0), e.contents && this.writer.write(e.contents), e.children)
        for (const a of e.children)
          a && this.writeBox(a);
      const i = this.writer.getPos(), n = e.size ?? i - t;
      this.writer.seek(t), this.writeBoxHeader(e, n), this.writer.seek(i);
    }
  }
  writeBoxHeader(e, t) {
    this.writeU32(e.largeSize ? 1 : t), this.writeAscii(e.type), e.largeSize && this.writeU64(t);
  }
  measureBoxHeader(e) {
    return 8 + (e.largeSize ? 8 : 0);
  }
  patchBox(e) {
    const t = this.offsets.get(e);
    y(t !== void 0);
    const i = this.writer.getPos();
    this.writer.seek(t), this.writeBox(e), this.writer.seek(i);
  }
  measureBox(e) {
    if (e.contents && !e.children)
      return this.measureBoxHeader(e) + e.contents.byteLength;
    {
      let t = this.measureBoxHeader(e);
      if (e.contents && (t += e.contents.byteLength), e.children)
        for (const i of e.children)
          i && (t += this.measureBox(i));
      return t;
    }
  }
}
const V = /* @__PURE__ */ new Uint8Array(8), Oe = /* @__PURE__ */ new DataView(V.buffer), ue = (r) => [(r % 256 + 256) % 256], D = (r) => (Oe.setUint16(0, r, !1), [V[0], V[1]]), Qr = (r) => (Oe.setInt16(0, r, !1), [V[0], V[1]]), Uc = (r) => (Oe.setUint32(0, r, !1), [V[1], V[2], V[3]]), I = (r) => (Oe.setUint32(0, r, !1), [V[0], V[1], V[2], V[3]]), Xe = (r) => (Oe.setInt32(0, r, !1), [V[0], V[1], V[2], V[3]]), Ze = (r) => (Oe.setUint32(0, Math.floor(r / 2 ** 32), !1), Oe.setUint32(4, r, !1), [V[0], V[1], V[2], V[3], V[4], V[5], V[6], V[7]]), Va = (r) => (Oe.setInt32(0, Math.floor(r / 2 ** 32), !1), Oe.setUint32(4, r, !1), [V[0], V[1], V[2], V[3], V[4], V[5], V[6], V[7]]), _f = (r) => (Oe.setFloat64(0, r, !1), [V[0], V[1], V[2], V[3], V[4], V[5], V[6], V[7]]), Wc = (r) => (Oe.setInt16(0, 2 ** 8 * r, !1), [V[0], V[1]]), Ve = (r) => (Oe.setInt32(0, 2 ** 16 * r, !1), [V[0], V[1], V[2], V[3]]), wn = (r) => (Oe.setInt32(0, 2 ** 30 * r, !1), [V[0], V[1], V[2], V[3]]), bn = (r, e) => {
  const t = [];
  let i = r;
  do {
    let n = i & 127;
    i >>= 7, t.length > 0 && (n |= 128), t.push(n);
  } while (i > 0 || e);
  return t.reverse();
}, re = (r, e = !1) => {
  const t = Array(r.length).fill(null).map((i, n) => r.charCodeAt(n));
  return e && t.push(0), t;
}, Vc = (r) => [
  Ve(r[0]),
  Ve(r[1]),
  wn(r[2]),
  Ve(r[3]),
  Ve(r[4]),
  wn(r[5]),
  Ve(r[6]),
  Ve(r[7]),
  wn(r[8])
], O = (r, e, t) => ({
  type: r,
  contents: e && new Uint8Array(e.flat(10)),
  children: t
}), G = (r, e, t, i, n) => O(r, [ue(e), Uc(t), i ?? []], n), Ef = (r) => r.isQuickTime ? O("ftyp", [
  re("qt  "),
  // Major brand
  I(512),
  // Minor version
  // Compatible brands
  re("qt  ")
]) : r.fragmented ? r.cmaf ? O("ftyp", [
  re("iso5"),
  // Major brand
  I(512),
  // Minor version
  // Compatible brands
  re("iso5"),
  re("iso6"),
  re("mp41"),
  re("cmfc"),
  re("dash")
]) : O("ftyp", [
  re("iso5"),
  // Major brand
  I(512),
  // Minor version
  // Compatible brands
  re("iso5"),
  re("iso6"),
  re("mp41")
]) : O("ftyp", [
  re("isom"),
  // Major brand
  I(512),
  // Minor version
  // Compatible brands
  re("isom"),
  r.holdsAvc ? re("avc1") : [],
  re("mp41")
]), Ha = () => O("styp", [
  re("iso5"),
  // Major brand
  I(0),
  // Minor version
  // Compatible brands
  re("iso5"),
  re("iso6"),
  re("mp41"),
  re("cmfc"),
  re("dash")
]), La = (r, e) => {
  y(e < 2 ** 31);
  const t = Math.max(0, r.minWrittenTimestamp);
  let i = Math.max(0, r.maxWrittenEndTimestamp - t);
  Number.isFinite(i) || (i = 0);
  const n = ne(i, De);
  if (n >= 2 ** 32)
    throw new Error("CMAF segments must be shorter than 20.712612 hours.");
  return G("sidx", 1, 0, [
    I(1),
    // Reference ID
    I(De),
    // Timescale
    Ze(ne(t, De)),
    // Earliest presentation time
    Ze(0),
    // First offset
    D(0),
    // Reserved
    D(1),
    // Reference count
    I(e),
    // Reference type (0) + referenced size
    I(n),
    // Subsegment duration
    I(0)
    // Starts with SAP + SAP type + SAP delta time (no information provided)
  ]);
}, di = (r) => ({ type: "mdat", largeSize: r }), vf = (r) => ({ type: "free", size: r }), Cr = (r) => O("moov", void 0, [
  If(r.creationTime, r.trackDatas),
  ...r.trackDatas.map((e) => Af(e, r.creationTime)),
  r.isFragmented ? gh(r.trackDatas) : null,
  Ih(r)
]), If = (r, e) => {
  const t = Math.max(0, ...e.map((s) => (
    // Round separately to match the edit list
    Math.max(0, ne(yr(s), De) + ne(s.startTimestampOffset ?? 0, De))
  ))), i = Math.max(0, ...e.map((s) => s.track.id)) + 1, n = !gt(r) || !gt(t), a = n ? Ze : I;
  return G("mvhd", +n, 0, [
    a(r),
    // Creation time
    a(r),
    // Modification time
    I(De),
    // Timescale
    a(t),
    // Duration
    Ve(1),
    // Preferred rate
    Wc(1),
    // Preferred volume
    Array(10).fill(0),
    // Reserved
    Vc(Dr),
    // Matrix
    Array(24).fill(0),
    // Pre-defined
    I(i)
    // Next track ID
  ]);
}, Af = (r, e) => {
  const t = qh(r), i = r.startTimestampOffset !== null && r.startTimestampOffset !== 0;
  return O("trak", void 0, [
    Bf(r, e),
    i ? Ff(r) : null,
    Rf(r, e),
    t.name !== void 0 ? O("udta", void 0, [
      O("name", [
        ...Pe.encode(t.name)
      ])
    ]) : null
  ]);
}, Bf = (r, e) => {
  const t = Math.max(0, ne(yr(r), De) + ne(r.startTimestampOffset ?? 0, De)), i = !gt(e) || !gt(t), n = i ? Ze : I;
  let a;
  if (r.type === "video" && r.track.metadata.transformationMatrix)
    a = r.track.metadata.transformationMatrix;
  else if (r.type === "video") {
    const { rotation: c, flip: l } = r.track.metadata, u = dr(ts(c ?? 0), ro(l ? -1 : 1, 1));
    a = eo(u, r.info.width, r.info.height);
  } else
    a = Dr;
  let s = 2;
  r.track.metadata.disposition?.default !== !1 && (s |= 1);
  const o = r.type === "video" ? 0 : r.type === "audio" ? 1 : r.type === "subtitle" ? 2 : ye(r);
  return G("tkhd", +i, s, [
    n(e),
    // Creation time
    n(e),
    // Modification time
    I(r.track.id),
    // Track ID
    I(0),
    // Reserved
    n(t),
    // Duration
    Array(8).fill(0),
    // Reserved
    D(0),
    // Layer
    D(o),
    // Alternate group
    Wc(r.type === "audio" ? 1 : 0),
    // Volume
    D(0),
    // Reserved
    Vc(a),
    // Matrix
    Ve(r.type === "video" ? r.info.width : 0),
    // Track width
    Ve(r.type === "video" ? r.info.height : 0)
    // Track height
  ]);
}, Ff = (r) => {
  const e = r.startTimestampOffset;
  if (y(e !== null), e > 0) {
    const t = ne(e, De), i = ne(yr(r), De), n = !gt(t) || !gt(i), a = n ? Ze : I, s = n ? Va : Xe;
    return O("edts", void 0, [
      G("elst", n ? 1 : 0, 0, [
        I(2),
        // Entry count
        // #1
        a(t),
        // Segment duration
        s(-1),
        // Media time
        Ve(1),
        // Media rate
        // #2
        a(i),
        // Segment duration
        s(0),
        // Media time
        Ve(1)
        // Media rate
      ])
    ]);
  } else {
    const t = ne(-e, r.timescale), i = Math.max(0, ne(yr(r), De) + ne(e, De)), n = !no(t) || !gt(i), a = n ? Ze : I, s = n ? Va : Xe;
    return O("edts", void 0, [
      G("elst", n ? 1 : 0, 0, [
        I(1),
        // Entry count
        // #1
        a(i),
        // Segment duration
        s(t),
        // Media time
        Ve(1)
        // Media rate
      ])
    ]);
  }
}, Rf = (r, e) => O("mdia", void 0, [
  Mf(r, e),
  Ds(!0, zf[r.type], Df[r.type], void 0, r.muxer.isQuickTime),
  Of(r)
]), Mf = (r, e) => {
  const t = ne(yr(r), r.timescale), i = !gt(e) || !gt(t), n = i ? Ze : I;
  return G("mdhd", +i, 0, [
    n(e),
    // Creation time
    n(e),
    // Modification time
    I(r.timescale),
    // Timescale
    n(t),
    // Duration
    D(Qc(r.track.metadata.languageCode ?? It)),
    // Language
    D(0)
    // Quality
  ]);
}, zf = {
  video: "vide",
  audio: "soun",
  subtitle: "text"
}, Df = {
  video: "MediabunnyVideoHandler",
  audio: "MediabunnySoundHandler",
  subtitle: "MediabunnyTextHandler"
}, Ds = (r, e, t, i = "\0\0\0\0", n = !1) => G("hdlr", 0, 0, [
  r ? re("mhlr") : I(0),
  // Component type
  re(e),
  // Component subtype
  re(i),
  // Component manufacturer
  I(0),
  // Component flags
  I(0),
  // Component flags mask
  n ? [ue(t.length), re(t)] : re(t, !0)
  // Component name, a Pascal string for QuickTime
]), Of = (r) => O("minf", void 0, [
  Vf[r.type](),
  Hf(),
  jf(r)
]), Nf = () => G("vmhd", 0, 1, [
  D(0),
  // Graphics mode
  D(0),
  // Opcolor R
  D(0),
  // Opcolor G
  D(0)
  // Opcolor B
]), Uf = () => G("smhd", 0, 0, [
  D(0),
  // Balance
  D(0)
  // Reserved
]), Wf = () => G("nmhd", 0, 0), Vf = {
  video: Nf,
  audio: Uf,
  subtitle: Wf
}, Hf = () => O("dinf", void 0, [
  Lf()
]), Lf = () => G("dref", 0, 0, [
  I(1)
  // Entry count
], [
  qf()
]), qf = () => G("url ", 0, 1), jf = (r) => {
  const e = r.compositionTimeOffsetTable.length > 1 || r.compositionTimeOffsetTable.some((t) => t.sampleCompositionTimeOffset !== 0);
  return O("stbl", void 0, [
    $f(r),
    lh(r),
    e ? mh(r) : null,
    e ? ph(r) : null,
    dh(r),
    fh(r),
    hh(r),
    uh(r),
    ...qc(r.samples, !1)
  ]);
}, $f = (r) => {
  let e;
  if (r.type === "video")
    e = Kf(Mh(r.track.source._codec, r.info.decoderConfig.codec), r);
  else if (r.type === "audio") {
    const t = Kc(r.track.source._codec, r.info.decoderConfig.codec, r.muxer.isQuickTime);
    y(t), e = Jf(t, r);
  } else r.type === "subtitle" && (e = oh(Oh[r.track.source._codec], r));
  return y(e), G("stsd", 0, 0, [
    I(1)
    // Entry count
  ], [
    e
  ]);
}, Kf = (r, e) => O(r, [
  Array(6).fill(0),
  // Reserved
  D(1),
  // Data reference index
  D(0),
  // Pre-defined
  D(0),
  // Reserved
  Array(12).fill(0),
  // Pre-defined
  D(e.info.width),
  // Width
  D(e.info.height),
  // Height
  I(4718592),
  // Horizontal resolution
  I(4718592),
  // Vertical resolution
  I(0),
  // Reserved
  D(1),
  // Frame count
  // Compressor name
  ue(Br.length),
  // Weird Pascal-style string
  re(Br),
  Array(31 - Br.length).fill(0),
  D(e.info.hasAlphaChannel ? 32 : 24),
  // Depth
  Qr(65535)
  // Pre-defined
], [
  zh[e.track.source._codec]?.(e) ?? null,
  Qf(e),
  ao(e.info.decoderConfig.colorSpace) ? null : Gf(e),
  Os(e)
]), Os = (r) => r.avgBitrate === 0 && r.maxBitrate === 0 ? null : O("btrt", [
  I(0),
  // Decoding buffer size (unknown)
  I(r.maxBitrate),
  // Max bitrate
  I(r.avgBitrate)
  // Average bitrate
]), Qf = (r) => r.info.pixelAspectRatio.num === r.info.pixelAspectRatio.den ? null : O("pasp", [
  I(r.info.pixelAspectRatio.num),
  I(r.info.pixelAspectRatio.den)
]), Gf = (r) => {
  const e = r.info.decoderConfig.colorSpace;
  return O("colr", [
    // Colour type
    re(r.muxer.isQuickTime ? "nclc" : "nclx"),
    // Colour primaries
    D(e?.primaries != null ? Ft[e.primaries] : 2),
    // Transfer characteristics
    D(e?.transfer != null ? Rt[e.transfer] : 2),
    // Matrix coefficients
    D(e?.matrix != null ? Mt[e.matrix] : 2),
    // Full range flag
    r.muxer.isQuickTime ? [] : ue((e?.fullRange ? 1 : 0) << 7)
  ]);
}, Xf = (r) => r.info.decoderConfig && O("avcC", [
  // For AVC, description is an AVCDecoderConfigurationRecord, so nothing else to do here
  ...te(r.info.decoderConfig.description)
]), Yf = (r) => r.info.decoderConfig && O("hvcC", [
  // For HEVC, description is an HEVCDecoderConfigurationRecord, so nothing else to do here
  ...te(r.info.decoderConfig.description)
]), qa = (r) => {
  if (!r.info.decoderConfig)
    return null;
  const e = r.info.decoderConfig, t = e.codec.split("."), i = Number(t[1]), n = Number(t[2]), a = t[3] ? Number(t[3]) : 8, s = t[4] ? Number(t[4]) : 1, o = t[8] ? Number(t[8]) : Number(e.colorSpace?.fullRange ?? 0), c = (a << 4) + (s << 1) + o, l = t[5] ? Number(t[5]) : e.colorSpace?.primaries ? Ft[e.colorSpace.primaries] : 1, u = t[6] ? Number(t[6]) : e.colorSpace?.transfer ? Rt[e.colorSpace.transfer] : 1, d = t[7] ? Number(t[7]) : e.colorSpace?.matrix ? Mt[e.colorSpace.matrix] : 1;
  return G("vpcC", 1, 0, [
    ue(i),
    // Profile
    ue(n),
    // Level
    ue(c),
    // Bit depth, chroma subsampling, full range
    ue(l),
    // Colour primaries
    ue(u),
    // Transfer characteristics
    ue(d),
    // Matrix coefficients
    D(0)
    // Codec initialization data size
  ]);
}, Zf = (r) => O("av1C", Fc(r.info.decoderConfig.codec)), Jf = (r, e) => {
  let t = 0, i, n = 16, a = e.info.sampleRate, s = Dh(e.track.source._codec, e.muxer.isQuickTime)?.(e) ?? null;
  const o = Te.includes(e.track.source._codec);
  if (o) {
    const c = e.track.source._codec, { sampleSize: l } = Le(c);
    n = 8 * l;
  } else if (e.track.source._codec === "flac") {
    const c = e.info.decoderConfig?.description;
    y(c);
    const l = new Q(te(c));
    for (l.skipBits(167), n = l.readBits(5) + 1; a >= 2 ** 16; )
      a = Math.floor(a / 2);
  }
  if (e.muxer.isQuickTime && e.track.source._codec !== "truehd" && (t = e.info.sampleRate < 2 ** 16 && e.info.numberOfChannels <= 2 ? 1 : 2), t === 0)
    i = [
      Array(6).fill(0),
      // Reserved
      D(1),
      // Data reference index
      D(t),
      // Version
      D(0),
      // Revision level
      I(0),
      // Vendor
      D(e.info.numberOfChannels),
      // Number of channels
      D(n),
      // Sample size (bits)
      D(0),
      // Compression ID
      D(0),
      // Packet size
      e.track.source._codec === "truehd" ? I(e.info.sampleRate) : [
        D(a < 2 ** 16 ? a : 0),
        // Sample rate (upper)
        D(0)
        // Sample rate (lower)
      ]
    ];
  else if (t === 1) {
    const c = o ? 0 : -2;
    i = [
      Array(6).fill(0),
      // Reserved
      D(1),
      // Data reference index
      D(t),
      // Version
      D(0),
      // Revision level
      I(0),
      // Vendor
      D(e.info.numberOfChannels),
      // Number of channels
      D(Math.min(n, 16)),
      // Sample size (bits)
      Qr(c),
      // Compression ID
      D(0),
      // Packet size
      D(e.info.sampleRate < 2 ** 16 ? e.info.sampleRate : 0),
      // Sample rate (upper)
      D(0),
      // Sample rate (lower)
      o ? [
        I(1),
        // Samples per packet (must be 1 for uncompressed formats)
        I(n / 8),
        // Bytes per packet
        I(e.info.numberOfChannels * n / 8)
        // Bytes per frame
      ] : [
        I(0),
        // Samples per packet (don't bother, still works with 0)
        I(0),
        // Bytes per packet (variable)
        I(0)
        // Bytes per frame (variable)
      ],
      I(2)
      // Bytes per sample (constant in FFmpeg)
    ];
  } else if (t === 2) {
    let c = 0;
    if (o) {
      const { dataType: l, littleEndian: u } = Le(e.track.source._codec);
      l !== "ulaw" && l !== "alaw" && (r = "lpcm", s = null, c = (l === "float" ? 1 : 0) | (u ? 0 : 2) | (l === "signed" ? 4 : 0) | 8);
    }
    i = [
      Array(6).fill(0),
      // Reserved
      D(1),
      // Data reference index
      D(t),
      // Version
      D(0),
      // Revision level
      I(0),
      // Vendor
      D(3),
      // Always 3
      D(16),
      // Always 16
      Qr(-2),
      // Always -2
      D(0),
      // Always 0
      I(65536),
      // Always 65536
      I(72),
      // Size of struct only
      _f(e.info.sampleRate),
      // Sample rate
      I(e.info.numberOfChannels),
      // Number of channels
      I(2130706432),
      // Always 0x7f000000
      o ? [
        I(n),
        // Constant bits per channel
        I(c),
        // Format-specific flags
        I(e.info.numberOfChannels * n / 8),
        // Constant bytes per audio packet
        I(1)
        // Constant LPCM frames per audio packet
      ] : [
        I(0),
        // Constant bits per channel (variable)
        I(0),
        // Format-specific flags
        I(0),
        // Constant bytes per audio packet (variable)
        I(0)
        // Constant LPCM frames per audio packet (variable)
      ]
    ];
  } else
    ye(t), y(!1);
  return O(r, i, [
    // For ipcm and fpcm, sample rates that don't fit into the sample entry go into their own box
    (r === "ipcm" || r === "fpcm") && e.info.sampleRate >= 2 ** 16 ? eh(e) : null,
    s,
    Os(e)
  ]);
}, eh = (r) => G("srat", 0, 0, [
  I(r.info.sampleRate)
  // Sampling rate
]), kn = (r) => {
  let e;
  switch (r.track.source._codec) {
    case "aac":
      e = 64;
      break;
    case "mp3":
      e = 107;
      break;
    case "vorbis":
      e = 221;
      break;
    default:
      throw new Error(`Unhandled audio codec: ${r.track.source._codec}`);
  }
  let t = [
    ...ue(e),
    // Object type indication
    ...ue(21),
    // stream type(6bits)=5 audio, flags(2bits)=1
    ...Uc(0),
    // 24bit buffer size
    ...I(r.maxBitrate),
    // max bitrate
    ...I(r.avgBitrate)
    // avg bitrate
  ];
  if (r.info.decoderConfig.description) {
    const i = te(r.info.decoderConfig.description);
    t = [
      ...t,
      ...ue(5),
      // TAG(5) = DecoderSpecificInfo
      ...bn(i.byteLength),
      ...i
    ];
  }
  return t = [
    ...D(1),
    // ES_ID = 1
    ...ue(0),
    // flags etc = 0
    ...ue(4),
    // TAG(4) = ES Descriptor
    ...bn(t.length),
    ...t,
    ...ue(6),
    // TAG(6)
    ...ue(1),
    // length
    ...ue(2)
    // data
  ], t = [
    ...ue(3),
    // TAG(3) = Object Descriptor
    ...bn(t.length),
    ...t
  ], G("esds", 0, 0, t);
}, et = (r) => O("wave", void 0, [
  th(r),
  r.track.source._codec === "ac3" ? Hc(r) : r.track.source._codec === "eac3" ? Lc(r) : rh(r),
  O("\0\0\0\0")
  // NULL tag at the end
]), th = (r) => O("frma", [
  re(Kc(r.track.source._codec, r.info.decoderConfig.codec, r.muxer.isQuickTime))
]), rh = (r) => {
  const { littleEndian: e } = Le(r.track.source._codec);
  return O("enda", [
    D(+e)
  ]);
}, ih = (r) => {
  let e = r.info.numberOfChannels, t = 312, i = r.info.sampleRate, n = 0, a = 0, s = new Uint8Array(0);
  const o = r.info.decoderConfig?.description;
  if (o) {
    y(o.byteLength >= 18);
    const c = te(o), l = Hi(c);
    e = l.outputChannelCount, t = l.preSkip, i = l.inputSampleRate, n = l.outputGain, a = l.channelMappingFamily, l.channelMappingTable && (s = l.channelMappingTable);
  }
  return O("dOps", [
    ue(0),
    // Version
    ue(e),
    // OutputChannelCount
    D(t),
    // PreSkip
    I(i),
    // InputSampleRate
    Qr(n),
    // OutputGain
    ue(a),
    // ChannelMappingFamily
    ...s
  ]);
}, nh = (r) => {
  const e = r.info.decoderConfig?.description;
  y(e);
  const t = te(e);
  return G("dfLa", 0, 0, [
    ...t.subarray(4)
  ]);
}, tt = (r) => {
  const { littleEndian: e, sampleSize: t } = Le(r.track.source._codec), i = +e;
  return G("pcmC", 0, 0, [
    ue(i),
    ue(8 * t)
  ]);
}, Hc = (r) => {
  y(r.info.primingPacket);
  const e = bc(r.info.primingPacket.data);
  if (!e)
    throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
  const t = new Uint8Array(3), i = new Q(t);
  return i.writeBits(2, e.fscod), i.writeBits(5, e.bsid), i.writeBits(3, e.bsmod), i.writeBits(3, e.acmod), i.writeBits(1, e.lfeon), i.writeBits(5, e.bitRateCode), i.writeBits(5, 0), O("dac3", [...t]);
}, Lc = (r) => {
  y(r.info.primingPacket);
  const e = Tc(r.info.primingPacket.data);
  if (!e)
    throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
  let t = 16;
  for (const s of e.substreams)
    t += 23, s.numDepSub > 0 ? t += 9 : t += 1;
  const i = Math.ceil(t / 8), n = new Uint8Array(i), a = new Q(n);
  a.writeBits(13, e.dataRate), a.writeBits(3, e.substreams.length - 1);
  for (const s of e.substreams)
    a.writeBits(2, s.fscod), a.writeBits(5, s.bsid), a.writeBits(1, 0), a.writeBits(1, 0), a.writeBits(3, s.bsmod), a.writeBits(3, s.acmod), a.writeBits(1, s.lfeon), a.writeBits(3, 0), a.writeBits(4, s.numDepSub), s.numDepSub > 0 ? a.writeBits(9, s.chanLoc) : a.writeBits(1, 0);
  return O("dec3", [...n]);
}, sh = (r) => {
  y(r.info.primingPacket);
  const e = qi(r.info.primingPacket.data);
  if (!e)
    throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
  return O("ddts", [...Qd(e)]);
}, ah = (r) => {
  y(r.info.primingPacket);
  const e = r.info.primingPacket.data;
  if (Ps("truehd", e) !== "key")
    throw new Error("Couldn't extract TrueHD stream info from the audio packet. Ensure the first packet is an access unit carrying a major sync.");
  const t = Y(e), i = t.getUint32(8), n = t.getUint16(18) & 32767;
  return O("dmlp", [
    I(i),
    // Format info
    D(n << 1),
    // Peak data rate (15 bits) + reserved (1 bit)
    I(0)
    // Reserved
  ]);
}, oh = (r, e) => O(r, [
  Array(6).fill(0),
  // Reserved
  D(1)
  // Data reference index
], [
  Nh[e.track.source._codec](e),
  Os(e)
]), ch = (r) => O("vttC", [
  ...Pe.encode(r.info.config.description)
]), lh = (r) => G("stts", 0, 0, [
  I(r.timeToSampleTable.length),
  // Number of entries
  r.timeToSampleTable.map((e) => [
    I(e.sampleCount),
    // Sample count
    I(e.sampleDelta)
    // Sample duration
  ])
]), uh = (r) => {
  if (r.samples.every((t) => t.type === "key"))
    return null;
  const e = [...r.samples.entries()].filter(([, t]) => t.type === "key");
  return G("stss", 0, 0, [
    I(e.length),
    // Number of entries
    e.map(([t]) => I(t + 1))
    // Sync sample table
  ]);
}, dh = (r) => G("stsc", 0, 0, [
  I(r.compactlyCodedChunkTable.length),
  // Number of entries
  r.compactlyCodedChunkTable.map((e) => [
    I(e.firstChunk),
    // First chunk
    I(e.samplesPerChunk),
    // Samples per chunk
    I(1)
    // Sample description index
  ])
]), fh = (r) => {
  if (r.type === "audio" && r.info.requiresPcmTransformation) {
    const { sampleSize: e } = Le(r.track.source._codec);
    return G("stsz", 0, 0, [
      I(e * r.info.numberOfChannels),
      // Sample size
      I(r.samples.reduce((t, i) => t + ne(i.duration, r.timescale), 0))
    ]);
  }
  return G("stsz", 0, 0, [
    I(0),
    // Sample size (0 means non-constant size)
    I(r.samples.length),
    // Number of entries
    r.samples.map((e) => I(e.size))
    // Sample size table
  ]);
}, hh = (r) => r.finalizedChunks.length > 0 && se(r.finalizedChunks).offset >= 2 ** 32 ? G("co64", 0, 0, [
  I(r.finalizedChunks.length),
  // Number of entries
  r.finalizedChunks.map((e) => Ze(e.offset))
  // Chunk offset table
]) : G("stco", 0, 0, [
  I(r.finalizedChunks.length),
  // Number of entries
  r.finalizedChunks.map((e) => I(e.offset))
  // Chunk offset table
]), mh = (r) => G("ctts", 1, 0, [
  I(r.compositionTimeOffsetTable.length),
  // Number of entries
  r.compositionTimeOffsetTable.map((e) => [
    I(e.sampleCount),
    // Sample count
    Xe(e.sampleCompositionTimeOffset)
    // Sample offset
  ])
]), ph = (r) => {
  if (y(r.compositionTimeOffsetTable.length > 0), r.samples.length === 0)
    return null;
  let e = 1 / 0, t = -1 / 0, i = 1 / 0, n = -1 / 0;
  for (let s = 0; s < r.compositionTimeOffsetTable.length; s++) {
    const o = r.compositionTimeOffsetTable[s];
    e = Math.min(e, o.sampleCompositionTimeOffset), t = Math.max(t, o.sampleCompositionTimeOffset);
  }
  for (let s = 0; s < r.samples.length; s++) {
    const o = r.samples[s];
    i = Math.min(i, ne(o.timestamp, r.timescale)), n = Math.max(n, ne(o.timestamp + o.duration, r.timescale));
  }
  const a = Math.max(-e, 0);
  return n >= 2 ** 31 ? null : G("cslg", 0, 0, [
    Xe(a),
    // Composition to DTS shift
    Xe(e),
    // Least decode to display delta
    Xe(t),
    // Greatest decode to display delta
    Xe(i),
    // Composition start time
    Xe(n)
    // Composition end time
  ]);
}, qc = (r, e) => {
  const t = [];
  for (const a of r)
    if (t.length === 0)
      t.push({
        sampleCount: 1,
        prerollSamples: a.prerollSamples
      });
    else {
      const s = t[t.length - 1];
      s.prerollSamples === a.prerollSamples ? s.sampleCount++ : t.push({
        sampleCount: 1,
        prerollSamples: a.prerollSamples
      });
    }
  const i = t.filter((a) => a.prerollSamples !== 0);
  if (i.length === 0)
    return [];
  let n = e ? 65537 : 1;
  return [
    G("sgpd", 1, 0, [
      re("roll"),
      // Grouping type
      I(2),
      // Default length
      I(i.length),
      // Entry count
      ...i.map((a) => Qr(a.prerollSamples))
    ]),
    G("sbgp", 0, 0, [
      re("roll"),
      // Grouping type
      I(t.length),
      // Entry count
      ...t.map((a) => [
        I(a.sampleCount),
        // Sample count
        I(a.prerollSamples !== 0 ? n++ : 0)
        // Samples with no preroll belong to no group
      ])
    ])
  ];
}, gh = (r) => O("mvex", void 0, r.map(yh)), yh = (r) => G("trex", 0, 0, [
  I(r.track.id),
  // Track ID
  I(1),
  // Default sample description index
  I(0),
  // Default sample duration
  I(0),
  // Default sample size
  I(0)
  // Default sample flags
]), ja = (r, e) => O("moof", void 0, [
  wh(r),
  ...e.map(bh)
]), wh = (r) => G("mfhd", 0, 0, [
  I(r)
  // Sequence number
]), jc = (r) => {
  let e = 0, t = 0;
  const i = 0, n = 0, a = r.type === "delta";
  return t |= +a, a ? e |= 1 : e |= 2, e << 24 | t << 16 | i << 8 | n;
}, bh = (r) => O("traf", void 0, [
  kh(r),
  Th(r),
  Sh(r),
  ...qc(r.currentChunk.samples, !0)
]), kh = (r) => {
  y(r.currentChunk);
  let e = 0;
  e |= 8, e |= 16, e |= 32, e |= 131072;
  const t = r.currentChunk.samples[1] ?? r.currentChunk.samples[0], i = {
    duration: t.timescaleUnitsToNextSample,
    size: t.size,
    flags: jc(t)
  };
  return G("tfhd", 0, e, [
    I(r.track.id),
    // Track ID
    I(i.duration),
    // Default sample duration
    I(i.size),
    // Default sample size
    I(i.flags)
    // Default sample flags
  ]);
}, Th = (r) => (y(r.currentChunk), G("tfdt", 1, 0, [
  // Base Media Decode Time
  Ze(ne(r.currentChunk.samples[0].decodeTimestamp, r.timescale))
])), Sh = (r) => {
  y(r.currentChunk);
  const e = r.currentChunk.offset - r.currentChunk.moofOffset || 0;
  y(no(e));
  const t = r.currentChunk.samples.map((g) => g.timescaleUnitsToNextSample), i = r.currentChunk.samples.map((g) => g.size), n = r.currentChunk.samples.map(jc), a = r.currentChunk.samples.map((g) => ne(g.timestamp - g.decodeTimestamp, r.timescale)), s = new Set(t), o = new Set(i), c = new Set(n), l = new Set(a), u = c.size === 2 && n.lastIndexOf(n[0]) === 0, d = s.size > 1, f = o.size > 1, m = !u && c.size > 1, p = l.size > 1 || [...l].some((g) => g !== 0);
  let h = 0;
  return h |= 1, h |= 4 * +u, h |= 256 * +d, h |= 512 * +f, h |= 1024 * +m, h |= 2048 * +p, G("trun", 1, h, [
    I(r.currentChunk.samples.length),
    // Sample count
    Xe(e),
    // Data offset
    u ? I(n[0]) : [],
    r.currentChunk.samples.map((g, w) => [
      d ? I(t[w]) : [],
      // Sample duration
      f ? I(i[w]) : [],
      // Sample size
      m ? I(n[w]) : [],
      // Sample flags
      // Sample composition time offsets
      p ? Xe(a[w]) : []
    ])
  ]);
}, xh = (r) => O("mfra", void 0, [
  ...r.map(Ch),
  Ph()
]), Ch = (r) => G("tfra", 1, 0, [
  I(r.track.id),
  // Track ID
  I(63),
  // This specifies that traf number, trun number and sample number are 32-bit ints
  I(r.tfraEntries.length),
  // Number of entries
  r.tfraEntries.map((t) => [
    Ze(ne(t.timestamp, r.timescale)),
    // Time (in presentation time)
    Ze(t.moofOffset),
    // moof offset
    I(t.trafIndex + 1),
    // traf number
    I(1),
    // trun number
    I(t.sampleIndex + 1)
    // Sample number
  ])
]), Ph = () => G("mfro", 0, 0, [
  // This value needs to be overwritten manually from the outside, where the actual size of the enclosing mfra box
  // is known
  I(0)
  // Size
]), _h = () => O("vtte"), Eh = (r, e, t, i, n) => O("vttc", void 0, [
  n !== null ? O("vsid", [Xe(n)]) : null,
  t !== null ? O("iden", [...Pe.encode(t)]) : null,
  e !== null ? O("ctim", [...Pe.encode(vc(e))]) : null,
  i !== null ? O("sttg", [...Pe.encode(i)]) : null,
  O("payl", [...Pe.encode(r)])
]), vh = (r) => O("vtta", [...Pe.encode(r)]), Ih = (r) => {
  const e = [], t = r.format._options.metadataFormat ?? "auto", i = r.output._metadataTags;
  if (t === "mdir" || t === "auto" && !r.isQuickTime) {
    const n = Fh(i);
    n && e.push(n);
  } else if (t === "mdta") {
    const n = Rh(i);
    n && e.push(n);
  } else (t === "udta" || t === "auto" && r.isQuickTime) && Ah(e, r.output._metadataTags);
  return e.length === 0 ? null : O("udta", void 0, e);
}, Ah = (r, e) => {
  for (const { key: t, value: i } of as(e))
    switch (t) {
      case "title":
        r.push(rt("©nam", i));
        break;
      case "description":
        r.push(rt("©des", i));
        break;
      case "artist":
        r.push(rt("©ART", i));
        break;
      case "album":
        r.push(rt("©alb", i));
        break;
      case "albumArtist":
        r.push(rt("albr", i));
        break;
      case "genre":
        r.push(rt("©gen", i));
        break;
      case "date":
        r.push(rt("©day", i.toISOString().slice(0, 10)));
        break;
      case "comment":
        r.push(rt("©cmt", i));
        break;
      case "lyrics":
        r.push(rt("©lyr", i));
        break;
      case "raw":
        break;
      case "creationTime":
        break;
      case "discNumber":
      case "discsTotal":
      case "trackNumber":
      case "tracksTotal":
      case "beatsPerMinute":
      case "images":
        break;
      default:
        ye(t);
    }
  if (e.raw)
    for (const t in e.raw) {
      const i = e.raw[t];
      i == null || t.length !== 4 || r.some((n) => n.type === t) || (typeof i == "string" ? r.push(rt(t, i)) : i instanceof Uint8Array && r.push(O(t, Array.from(i))));
    }
}, rt = (r, e) => {
  const t = Pe.encode(e);
  return O(r, [
    D(t.length),
    D(Qc("und")),
    Array.from(t)
  ]);
}, $a = {
  "image/jpeg": 13,
  "image/png": 14,
  "image/bmp": 27
}, Bh = /* @__PURE__ */ new Set(["HMMT", "loci", "chpl"]), $c = (r, e) => {
  const t = [];
  for (const { key: i, value: n } of as(r))
    switch (i) {
      case "title":
        t.push({ key: e ? "title" : "©nam", value: $e(n) });
        break;
      case "description":
        t.push({ key: e ? "description" : "©des", value: $e(n) });
        break;
      case "artist":
        t.push({ key: e ? "artist" : "©ART", value: $e(n) });
        break;
      case "album":
        t.push({ key: e ? "album" : "©alb", value: $e(n) });
        break;
      case "albumArtist":
        t.push({ key: e ? "album_artist" : "aART", value: $e(n) });
        break;
      case "comment":
        t.push({ key: e ? "comment" : "©cmt", value: $e(n) });
        break;
      case "genre":
        t.push({ key: e ? "genre" : "©gen", value: $e(n) });
        break;
      case "beatsPerMinute":
        e || t.push({ key: "tmpo", value: O("data", [
          I(21),
          // Type indicator
          I(0),
          // Locale indicator
          D(n)
        ]) });
        break;
      case "lyrics":
        t.push({ key: e ? "lyrics" : "©lyr", value: $e(n) });
        break;
      case "date":
        t.push({
          key: e ? "date" : "©day",
          value: $e(n.toISOString().slice(0, 10))
        });
        break;
      case "images":
        for (const a of n)
          a.kind === "coverFront" && t.push({ key: "covr", value: O("data", [
            I($a[a.mimeType] ?? 0),
            // Type indicator
            I(0),
            // Locale indicator
            Array.from(a.data)
            // Kinda slow, hopefully temp
          ]) });
        break;
      case "trackNumber":
        if (e) {
          const a = r.tracksTotal !== void 0 ? `${n}/${r.tracksTotal}` : n.toString();
          t.push({ key: "track", value: $e(a) });
        } else
          t.push({ key: "trkn", value: O("data", [
            I(0),
            // 8 bytes empty
            I(0),
            D(0),
            // Empty
            D(n),
            D(r.tracksTotal ?? 0),
            D(0)
            // Empty
          ]) });
        break;
      case "discNumber":
        e || t.push({ key: "disk", value: O("data", [
          I(0),
          // 8 bytes empty
          I(0),
          D(0),
          // Empty
          D(n),
          D(r.discsTotal ?? 0),
          D(0)
          // Empty
        ]) });
        break;
      case "tracksTotal":
      case "discsTotal":
        break;
      case "raw":
        break;
      case "creationTime":
        break;
      default:
        ye(i);
    }
  if (r.raw)
    for (const i in r.raw) {
      const n = r.raw[i];
      n == null || !e && (i.length !== 4 || Bh.has(i)) || t.some((a) => a.key === i) || (typeof n == "string" ? t.push({ key: i, value: $e(n) }) : n instanceof Uint8Array ? t.push({ key: i, value: O("data", [
        I(0),
        // Type indicator
        I(0),
        // Locale indicator
        Array.from(n)
      ]) }) : n instanceof cr && t.push({ key: i, value: O("data", [
        I($a[n.mimeType] ?? 0),
        // Type indicator
        I(0),
        // Locale indicator
        Array.from(n.data)
        // Kinda slow, hopefully temp
      ]) }));
    }
  return t;
}, Fh = (r) => {
  const e = $c(r, !1);
  return e.length === 0 ? null : G("meta", 0, 0, void 0, [
    Ds(!1, "mdir", "", "appl"),
    // mdir handler
    O("ilst", void 0, e.map((t) => O(t.key, void 0, [t.value])))
    // Item list without keys box
  ]);
}, Rh = (r) => {
  const e = $c(r, !0);
  return e.length === 0 ? null : O("meta", void 0, [
    Ds(!1, "mdta", ""),
    // mdta handler
    G("keys", 0, 0, [
      I(e.length)
    ], e.map((t) => O("mdta", [
      ...Pe.encode(t.key)
    ]))),
    O("ilst", void 0, e.map((t, i) => {
      const n = String.fromCharCode(...I(i + 1));
      return O(n, void 0, [t.value]);
    }))
  ]);
}, $e = (r) => O("data", [
  I(1),
  // Type indicator (UTF-8)
  I(0),
  // Locale indicator
  ...Pe.encode(r)
]), Mh = (r, e) => {
  switch (r) {
    case "avc":
      return e.startsWith("avc3") ? "avc3" : "avc1";
    // Always hvc1, even for hev1 codec strings, since Apple's players refuse to play hev1
    case "hevc":
      return "hvc1";
    case "vp8":
      return "vp08";
    case "vp9":
      return "vp09";
    case "av1":
      return "av01";
    case "prores":
      return e;
  }
}, zh = {
  avc: Xf,
  hevc: Yf,
  vp8: qa,
  vp9: qa,
  av1: Zf,
  prores: null
}, Kc = (r, e, t) => {
  switch (r) {
    case "aac":
      return "mp4a";
    case "mp3":
      return t ? ".mp3" : "mp4a";
    case "opus":
      return "Opus";
    case "vorbis":
      return "mp4a";
    case "flac":
      return "fLaC";
    case "ulaw":
      return "ulaw";
    case "alaw":
      return "alaw";
    case "pcm-u8":
      return "raw ";
    case "pcm-s8":
      return "sowt";
    case "ac3":
      return "ac-3";
    case "eac3":
      return "ec-3";
    case "dts":
      return e;
    case "truehd":
      return "mlpa";
  }
  if (t)
    switch (r) {
      case "pcm-s16":
        return "sowt";
      case "pcm-s16be":
        return "twos";
      case "pcm-s24":
        return "in24";
      case "pcm-s24be":
        return "in24";
      case "pcm-s32":
        return "in32";
      case "pcm-s32be":
        return "in32";
      case "pcm-f32":
        return "fl32";
      case "pcm-f32be":
        return "fl32";
      case "pcm-f64":
        return "fl64";
      case "pcm-f64be":
        return "fl64";
    }
  else
    switch (r) {
      case "pcm-s16":
        return "ipcm";
      case "pcm-s16be":
        return "ipcm";
      case "pcm-s24":
        return "ipcm";
      case "pcm-s24be":
        return "ipcm";
      case "pcm-s32":
        return "ipcm";
      case "pcm-s32be":
        return "ipcm";
      case "pcm-f32":
        return "fpcm";
      case "pcm-f32be":
        return "fpcm";
      case "pcm-f64":
        return "fpcm";
      case "pcm-f64be":
        return "fpcm";
    }
}, Dh = (r, e) => {
  switch (r) {
    case "aac":
      return kn;
    case "mp3":
      return e ? null : kn;
    case "opus":
      return ih;
    case "vorbis":
      return kn;
    case "flac":
      return nh;
    case "ac3":
      return e ? et : Hc;
    case "eac3":
      return e ? et : Lc;
    case "dts":
      return sh;
    case "truehd":
      return ah;
  }
  if (e)
    switch (r) {
      case "pcm-s24":
        return et;
      case "pcm-s24be":
        return et;
      case "pcm-s32":
        return et;
      case "pcm-s32be":
        return et;
      case "pcm-f32":
        return et;
      case "pcm-f32be":
        return et;
      case "pcm-f64":
        return et;
      case "pcm-f64be":
        return et;
    }
  else
    switch (r) {
      case "pcm-s16":
        return tt;
      case "pcm-s16be":
        return tt;
      case "pcm-s24":
        return tt;
      case "pcm-s24be":
        return tt;
      case "pcm-s32":
        return tt;
      case "pcm-s32be":
        return tt;
      case "pcm-f32":
        return tt;
      case "pcm-f32be":
        return tt;
      case "pcm-f64":
        return tt;
      case "pcm-f64be":
        return tt;
    }
  return null;
}, Oh = {
  webvtt: "wvtt"
}, Nh = {
  webvtt: ch
}, Qc = (r) => {
  y(r.length === 3);
  let e = 0;
  for (let t = 0; t < 3; t++)
    e <<= 5, e += r.charCodeAt(t) - 96;
  return e;
};
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
class Jn {
  constructor(e, t) {
    if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, e._writerAcquired)
      throw new Error("Can't have multiple Writers for the same Target.");
    if (e._closed)
      throw new Error("Can't create a Writer for a Target that has already been closed.");
    this.target = e, e._setMonotonicity(t), e._writerAcquired = !0;
  }
  start() {
    y(!this.started), this.target._start(), this.started = !0;
  }
  /** Writes the given data to the target, at the current position. */
  write(e) {
    y(this.started && !this.finalized), this.maybeTrackWrites(e), this.target._write(e, this.pos), this.pos += e.byteLength;
  }
  /** Sets the current position for future writes to a new one. */
  seek(e) {
    this.pos = e;
  }
  /** Returns the current position. */
  getPos() {
    return this.pos;
  }
  /** Signals to the writer that it may be time to flush. */
  async flush() {
    return y(this.started && !this.finalized), this.target._flush();
  }
  /** Called after muxing has finished. */
  async finalize() {
    y(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0;
  }
  maybeTrackWrites(e) {
    if (!this.trackedWrites)
      return;
    let t = this.getPos();
    if (t < this.trackedStart) {
      if (t + e.byteLength <= this.trackedStart)
        return;
      e = e.subarray(this.trackedStart - t), t = this.trackedStart;
    }
    const i = t + e.byteLength - this.trackedStart;
    let n = this.trackedWrites.byteLength;
    for (; n < i; )
      n *= 2;
    if (n !== this.trackedWrites.byteLength) {
      const a = new Uint8Array(n);
      a.set(this.trackedWrites, 0), this.trackedWrites = a;
    }
    this.trackedWrites.set(e, t - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, t + e.byteLength);
  }
  startTrackingWrites() {
    this.trackedWrites = new Uint8Array(2 ** 10), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart;
  }
  stopTrackingWrites() {
    if (!this.trackedWrites)
      throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
    const t = {
      data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
      start: this.trackedStart,
      end: this.trackedEnd
    };
    return this.trackedWrites = null, t;
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
class Ue extends Zr {
  constructor() {
    super(...arguments), this._writerAcquired = !1, this._closed = !1, this._monotonicity = null, this.onwrite = null;
  }
  /** @internal */
  _close() {
    return this._closed = !0, this._release();
  }
  /** @internal */
  _setMonotonicity(e) {
    this._monotonicity !== !1 && (this._monotonicity = e);
  }
  /** @internal */
  _dispatchWrite(e, t) {
    this.onwrite?.(e, t), this._emit("write", { start: e, end: t });
  }
  /**
   * Returns a new {@link RangedTarget} that writes data to this target using the given offset.
   *
   * Useful for writing a file into a section of a larger file.
   */
  slice(e) {
    if (!Number.isInteger(e) || e < 0)
      throw new TypeError("offset must be a non-negative integer.");
    return new Lh(this, e);
  }
}
const Tn = 2 ** 16, Sn = 2 ** 32;
class xn extends Ue {
  /** Creates a new {@link BufferTarget}. The buffer holding the data will be created and managed internally. */
  constructor(e = {}) {
    if (super(), this.buffer = null, this._maxPos = 0, !e || typeof e != "object")
      throw new TypeError("BufferTarget options, when provided, must be an object.");
    if (e.onFinalize !== void 0 && typeof e.onFinalize != "function")
      throw new TypeError("options.onFinalize, when provided, must be a function.");
    if (this._options = e, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize)
      try {
        this._buffer = new ArrayBuffer(Tn, { maxByteLength: Sn });
      } catch {
        this._buffer = new ArrayBuffer(Tn), this._supportsResize = !1;
      }
    else
      this._buffer = new ArrayBuffer(Tn);
    this._bytes = new Uint8Array(this._buffer);
  }
  /** @internal */
  _ensureSize(e) {
    y(this._buffer), y(this._bytes);
    let t = this._buffer.byteLength;
    for (; t < e; )
      t *= 2;
    if (t !== this._buffer.byteLength) {
      if (t > Sn)
        throw new Error(`ArrayBuffer exceeded maximum size of ${Sn} bytes. Please consider using another target.`);
      if (this._supportsResize)
        this._buffer.resize(t);
      else {
        const i = new ArrayBuffer(t), n = new Uint8Array(i);
        n.set(this._bytes, 0), this._buffer = i, this._bytes = n;
      }
    }
  }
  /** @internal */
  _start() {
  }
  /** @internal */
  _write(e, t) {
    y(this._bytes), this._ensureSize(t + e.byteLength), this._bytes.set(e, t), this._maxPos = Math.max(this._maxPos, t + e.byteLength), this._dispatchWrite(t, t + e.byteLength);
  }
  /** @internal */
  async _flush() {
  }
  /** @internal */
  async _finalize() {
    y(this._buffer), "transferToFixedLength" in this._buffer ? this.buffer = this._buffer.transferToFixedLength(this._maxPos) : this.buffer = this._buffer.slice(0, this._maxPos), this._buffer = null, this._bytes = null, this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized");
  }
  /** @internal */
  async _release() {
  }
  /** @internal */
  _getSlice(e, t) {
    return y(this._bytes), this._bytes.slice(e, t);
  }
}
const Uh = 2 ** 24, Wh = 2;
class Vh extends Ue {
  /** Creates a new {@link StreamTarget} which writes to the specified `writable`. */
  constructor(e, t = {}) {
    if (super(), this._sections = [], this._lastWriteEnd = 0, this._lastFlushEnd = 0, this._streamWriter = null, this._writeError = null, this._chunks = [], !(e instanceof WritableStream))
      throw new TypeError("StreamTarget requires a WritableStream instance.");
    if (t != null && typeof t != "object")
      throw new TypeError("StreamTarget options, when provided, must be an object.");
    if (t.chunked !== void 0 && typeof t.chunked != "boolean")
      throw new TypeError("options.chunked, when provided, must be a boolean.");
    if (t.chunkSize !== void 0 && (!Number.isInteger(t.chunkSize) || t.chunkSize < 1024))
      throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.");
    this._writable = e, this._options = t, this._chunked = t.chunked ?? !1, this._chunkSize = t.chunkSize ?? Uh;
  }
  /** @internal */
  _start() {
    this._streamWriter = this._writable.getWriter();
  }
  /** @internal */
  _write(e, t) {
    if (t > this._lastWriteEnd) {
      const i = t - this._lastWriteEnd;
      this._write(new Uint8Array(i), this._lastWriteEnd);
    }
    this._sections.push({
      data: e.slice(),
      start: t
    }), this._lastWriteEnd = Math.max(this._lastWriteEnd, t + e.byteLength), this._dispatchWrite(t, t + e.byteLength);
  }
  /** @internal */
  async _flush() {
    if (this._writeError !== null)
      throw this._writeError;
    if (y(this._streamWriter), this._sections.length === 0)
      return;
    const e = [], t = [...this._sections].sort((i, n) => i.start - n.start);
    e.push({
      start: t[0].start,
      size: t[0].data.byteLength
    });
    for (let i = 1; i < t.length; i++) {
      const n = e[e.length - 1], a = t[i];
      a.start <= n.start + n.size ? n.size = Math.max(n.size, a.start + a.data.byteLength - n.start) : e.push({
        start: a.start,
        size: a.data.byteLength
      });
    }
    for (const i of e) {
      i.data = new Uint8Array(i.size);
      for (const n of this._sections)
        i.start <= n.start && n.start < i.start + i.size && i.data.set(n.data, n.start - i.start);
      if (this._streamWriter.desiredSize !== null && this._streamWriter.desiredSize <= 0 && await this._streamWriter.ready, this._chunked)
        this._writeDataIntoChunks(i.data, i.start), this._tryToFlushChunks();
      else {
        if (this._monotonicity === !0 && i.start !== this._lastFlushEnd)
          throw new Error("Internal error: Monotonicity violation.");
        this._streamWriter.write({
          type: "write",
          data: i.data,
          position: i.start
        }).catch((n) => {
          this._writeError ??= n;
        }), this._lastFlushEnd = i.start + i.data.byteLength;
      }
    }
    this._sections.length = 0;
  }
  /** @internal */
  _writeDataIntoChunks(e, t) {
    for (; ; ) {
      let i = this._chunks.findIndex((c) => c.start <= t && t < c.start + this._chunkSize);
      i === -1 && (i = this._createChunk(t));
      const n = this._chunks[i], a = t - n.start, s = e.subarray(0, Math.min(this._chunkSize - a, e.byteLength));
      n.data.set(s, a);
      const o = {
        start: a,
        end: a + s.byteLength
      };
      if (this._insertSectionIntoChunk(n, o), n.written[0].start === 0 && n.written[0].end === this._chunkSize && (n.shouldFlush = !0), this._chunks.length > Wh) {
        for (let c = 0; c < this._chunks.length - 1; c++)
          this._chunks[c].shouldFlush = !0;
        this._tryToFlushChunks();
      }
      if (s.byteLength === e.byteLength)
        break;
      e = e.subarray(s.byteLength), t += s.byteLength;
    }
  }
  /** @internal */
  _insertSectionIntoChunk(e, t) {
    let i = 0, n = e.written.length - 1, a = -1;
    for (; i <= n; ) {
      const s = Math.floor(i + (n - i + 1) / 2);
      e.written[s].start <= t.start ? (i = s + 1, a = s) : n = s - 1;
    }
    for (e.written.splice(a + 1, 0, t), (a === -1 || e.written[a].end < t.start) && a++; a < e.written.length - 1 && e.written[a].end >= e.written[a + 1].start; )
      e.written[a].end = Math.max(e.written[a].end, e.written[a + 1].end), e.written.splice(a + 1, 1);
  }
  /** @internal */
  _createChunk(e) {
    const i = {
      start: Math.floor(e / this._chunkSize) * this._chunkSize,
      data: new Uint8Array(this._chunkSize),
      written: [],
      shouldFlush: !1
    };
    return this._chunks.push(i), this._chunks.sort((n, a) => n.start - a.start), this._chunks.indexOf(i);
  }
  /** @internal */
  _tryToFlushChunks(e = !1) {
    y(this._streamWriter);
    for (let t = 0; t < this._chunks.length; t++) {
      const i = this._chunks[t];
      if (!(!i.shouldFlush && !e)) {
        for (const n of i.written) {
          const a = i.start + n.start;
          if (this._monotonicity === !0 && a !== this._lastFlushEnd)
            throw new Error("Internal error: Monotonicity violation.");
          const s = n.start !== 0 || n.end !== i.data.byteLength;
          let o;
          s && yt() ? o = i.data.slice(n.start, n.end) : o = i.data.subarray(n.start, n.end), this._streamWriter.write({
            type: "write",
            data: o,
            position: a
          }).catch((c) => {
            this._writeError ??= c;
          }), this._lastFlushEnd = i.start + n.end;
        }
        this._chunks.splice(t--, 1);
      }
    }
  }
  /** @internal */
  async _finalize() {
    if (this._chunked && this._tryToFlushChunks(!0), this._writeError !== null)
      throw this._writeError;
    y(this._streamWriter), await this._streamWriter.ready, await this._streamWriter.close(), this._emit("finalized");
  }
  /** @internal */
  async _release() {
    const e = this._streamWriter ?? this._writable.getWriter();
    e.desiredSize !== null && await e.close();
  }
}
class Hh extends Ue {
  /** @internal */
  _start() {
  }
  /** @internal */
  _write(e, t) {
    this._dispatchWrite(t, t + e.byteLength);
  }
  /** @internal */
  async _flush() {
  }
  /** @internal */
  async _finalize() {
    this._emit("finalized");
  }
  /** @internal */
  async _release() {
  }
}
class Lh extends Ue {
  /** @internal */
  constructor(e, t) {
    super(), this._baseTarget = e, this._offset = t;
  }
  /** @internal */
  _start() {
  }
  /** @internal */
  _write(e, t) {
    this._baseTarget._write(e, this._offset + t), this._dispatchWrite(t, t + e.byteLength);
  }
  /** @internal */
  _flush() {
    return this._baseTarget._flush();
  }
  /** @internal */
  async _finalize() {
    this._emit("finalized");
  }
  /** @internal */
  async _release() {
  }
  /** @internal */
  _setMonotonicity(e) {
    super._setMonotonicity(e), this._baseTarget._setMonotonicity(e);
  }
}
class Cn {
  /** Creates a new {@link PathedTarget} from a root path and a callback. */
  constructor(e, t) {
    if (this.rootPath = e, this.getTarget = t, typeof e != "string")
      throw new TypeError("rootPath must be a string.");
    if (typeof t != "function")
      throw new TypeError("getTarget must be a function.");
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const De = 57600, Ka = 0.5, qh = (r) => {
  const e = {}, t = r.track;
  return t.metadata.name !== void 0 && (e.name = t.metadata.name), e;
}, ne = (r, e, t = !0) => {
  const i = r * e;
  return t ? Math.round(i) : i;
}, yr = (r) => {
  if (r.samples.length === 0)
    return 0;
  let e = 1 / 0, t = -1 / 0;
  for (let i = 0; i < r.samples.length; i++) {
    const n = r.samples[i];
    n.timestamp < e && (e = n.timestamp), n.timestamp + n.duration > t && (t = n.timestamp + n.duration);
  }
  return e === 1 / 0 ? 0 : t - e;
};
class jh extends zs {
  constructor(e, t) {
    super(e), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new xn(), this.auxWriter = new Jn(this.auxTarget, !1), this.auxBoxWriter = new ui(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.closedTracks = /* @__PURE__ */ new Set(), this.allTracksKnown = ae(), this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = t, this.formatOptions = { ...t._options }, this.isQuickTime = t instanceof Xc, this.isCmaf = t instanceof Ga, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (t instanceof Ga ? 1 / 0 : 1), this.auxWriter.start();
  }
  async start() {
    const e = await this.mutex.acquire();
    try {
      const t = this.output._metadataTags.creationTime === void 0 ? /* @__PURE__ */ new Date() : this.output._metadataTags.creationTime;
      if (this.creationTime = t ? Math.floor(t.getTime() / 1e3) + go : 0, t && this.creationTime <= 0)
        throw new Error("creationTime must be after 1904-01-01T00:00:00Z for MP4/QuickTime files.");
      if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((n) => this.formatOptions.fastStart !== void 0 ? this.formatOptions.fastStart === "in-memory" || this.formatOptions.fastStart === "fragmented" : n instanceof xn), this.boxWriter = new ui(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof xn ? "in-memory" : !1), this.isFragmented = this.fastStart === "fragmented"), this.isCmaf) {
        if (!this.output._hasInitTarget())
          throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
        const n = await this.output._getInitTarget(), a = new Jn(n, !0);
        a.start(), this.initWriter = a, this.initBoxWriter = new ui(a);
      }
      const i = this.output.tracks.some((n) => n.isVideoTrack() && n.source._codec === "avc");
      {
        const n = this.initBoxWriter ?? this.boxWriter;
        if (y(n), this.formatOptions.onFtyp && n.writer.startTrackingWrites(), n.writeBox(Ef({
          isQuickTime: this.isQuickTime,
          holdsAvc: i,
          fragmented: this.isFragmented,
          cmaf: this.isCmaf
        })), this.formatOptions.onFtyp) {
          const { data: a, start: s } = n.writer.stopTrackingWrites();
          this.formatOptions.onFtyp(a, s);
        }
        this.ftypSize = n.writer.getPos(), this.isCmaf && await this.initWriter.flush();
      }
      if (this.fastStart !== "in-memory")
        if (this.fastStart === "reserve")
          for (const n of this.output.tracks) {
            if (n.metadata.maximumPacketCount === void 0)
              throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.");
            if (n.metadata.maximumPacketCount > 2 ** 32 - 1)
              throw new Error(`Track #${n.id} has a maximumPacketCount of ${n.metadata.maximumPacketCount}, which exceeds the maximum of ${2 ** 32 - 1} packets per track that a non-fragmented file can hold.`);
          }
        else this.isFragmented || (y(this.writer), y(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = di(!0), this.boxWriter.writeBox(this.mdat));
      await this.writer?.flush();
      for (const n of this.output.tracks)
        n.isVideoTrack() && n.metadata.decoderConfig ? this.getVideoTrackData(n, n.metadata.primingPacket ?? null, { decoderConfig: n.metadata.decoderConfig }) : n.isAudioTrack() && n.metadata.decoderConfig && this.getAudioTrackData(n, n.metadata.primingPacket ?? null, { decoderConfig: n.metadata.decoderConfig });
    } finally {
      e();
    }
  }
  allTracksAreKnown() {
    for (const e of this.output.tracks)
      if (!this.closedTracks.has(e) && !this.trackDatas.some((t) => t.track === e))
        return !1;
    return !0;
  }
  async getMimeType() {
    await this.allTracksKnown.promise;
    const e = this.trackDatas.map((t) => t.type === "video" || t.type === "audio" ? t.info.decoderConfig.codec : {
      webvtt: "wvtt"
    }[t.track.source._codec]);
    return yo({
      isQuickTime: this.isQuickTime,
      hasVideo: this.trackDatas.some((t) => t.type === "video"),
      hasAudio: this.trackDatas.some((t) => t.type === "audio"),
      codecStrings: e
    });
  }
  getVideoTrackData(e, t, i) {
    const n = this.trackDatas.find((m) => m.track === e);
    if (n)
      return n;
    Rs(i, e.source._codec), y(i), y(i.decoderConfig);
    const a = { ...i.decoderConfig };
    y(a.codedWidth !== void 0), y(a.codedHeight !== void 0);
    let s = !1;
    if (e.source._codec === "avc" && !a.description) {
      if (!t)
        throw new Error("No AVC description provided; you must therefore provide a priming packet.");
      const m = ii(t.data);
      if (!m)
        throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
      a.description = Ts(m), s = !0;
    } else if (e.source._codec === "hevc" && !a.description) {
      if (!t)
        throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
      const m = si(t.data);
      if (!m)
        throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
      a.description = Ed(m), s = !0;
    }
    const o = ul(1 / (e.metadata.frameRate ?? De), 1e6).den, c = a.displayAspectWidth, l = a.displayAspectHeight, u = c === void 0 || l === void 0 ? { num: 1, den: 1 } : Yr({
      num: c * a.codedHeight,
      den: l * a.codedWidth
    }), d = a.codec === "ap4h" || a.codec === "ap4x", f = {
      muxer: this,
      track: e,
      type: "video",
      info: {
        width: a.codedWidth,
        height: a.codedHeight,
        pixelAspectRatio: u,
        decoderConfig: a,
        requiresAnnexBTransformation: s,
        hasAlphaChannel: d
      },
      timescale: o,
      samples: [],
      sampleQueue: [],
      timestampProcessingQueue: [],
      timeToSampleTable: [],
      compositionTimeOffsetTable: [],
      lastTimescaleUnits: null,
      lastSample: null,
      startTimestampOffset: null,
      finalizedChunks: [],
      currentChunk: null,
      tfraEntries: [],
      compactlyCodedChunkTable: [],
      avgBitrate: e.source._nominalBitrate ?? e.metadata.averageBitrate ?? 0,
      maxBitrate: e.source._nominalBitrate ?? e.metadata.bitrate ?? 0
    };
    return this.trackDatas.push(f), this.trackDatas.sort((m, p) => m.track.id - p.track.id), this.allTracksAreKnown() && this.allTracksKnown.resolve(), f;
  }
  getAudioTrackData(e, t, i) {
    const n = this.trackDatas.find((c) => c.track === e);
    if (n)
      return n;
    Ms(i, e.source._codec), y(i), y(i.decoderConfig);
    const a = { ...i.decoderConfig };
    let s = !1;
    if (e.source._codec === "aac" && !a.description) {
      if (!t)
        throw new Error("No AAC description provided; you must therefore provide a priming packet.");
      const c = pr(_e.tempFromBytes(t.data));
      if (!c)
        throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
      let l, u = null;
      if (c.channelConfiguration === 0) {
        const d = c.crcCheck === null ? At : vt, f = Hr(t.data.subarray(d));
        if (!f)
          throw new Error("ADTS frames with channel configuration 0 must begin with a program config element.");
        u = f.programConfigElement, l = zi(u);
      } else
        l = Jr[c.channelConfiguration];
      a.description = Mi({
        objectType: c.objectType,
        outputSampleRate: kt[c.samplingFrequencyIndex],
        outputNumberOfChannels: l,
        programConfigElement: u
      }), s = !0;
    }
    if (!t) {
      if (e.source._codec === "ac3" || e.source._codec === "eac3")
        throw new Error("AC-3/E-AC-3 require a priming packet.");
      if (e.source._codec === "dts")
        throw new Error("DTS requires a priming packet.");
      if (e.source._codec === "truehd")
        throw new Error("TrueHD requires a priming packet.");
    }
    const o = {
      muxer: this,
      track: e,
      type: "audio",
      info: {
        numberOfChannels: i.decoderConfig.numberOfChannels,
        sampleRate: i.decoderConfig.sampleRate,
        decoderConfig: a,
        requiresPcmTransformation: !this.isFragmented && Te.includes(e.source._codec),
        expectedNextPcmPacketTimestamp: null,
        requiresAdtsStripping: s,
        primingPacket: t,
        pendingEac3Packets: [],
        preroll: {
          packetCount: 0,
          accumulatedAudioSamples: 0,
          audioSampleDurationHistory: []
        }
      },
      timescale: a.sampleRate,
      samples: [],
      sampleQueue: [],
      timestampProcessingQueue: [],
      timeToSampleTable: [],
      compositionTimeOffsetTable: [],
      lastTimescaleUnits: null,
      lastSample: null,
      startTimestampOffset: null,
      finalizedChunks: [],
      currentChunk: null,
      tfraEntries: [],
      compactlyCodedChunkTable: [],
      avgBitrate: e.source._nominalBitrate ?? e.metadata.averageBitrate ?? 0,
      maxBitrate: e.source._nominalBitrate ?? e.metadata.bitrate ?? 0
    };
    return this.trackDatas.push(o), this.trackDatas.sort((c, l) => c.track.id - l.track.id), this.allTracksAreKnown() && this.allTracksKnown.resolve(), o;
  }
  getSubtitleTrackData(e, t) {
    const i = this.trackDatas.find((a) => a.track === e);
    if (i)
      return i;
    Nc(t), y(t), y(t.config);
    const n = {
      muxer: this,
      track: e,
      type: "subtitle",
      info: {
        config: t.config
      },
      timescale: 1e3,
      // Reasonable
      samples: [],
      sampleQueue: [],
      timestampProcessingQueue: [],
      timeToSampleTable: [],
      compositionTimeOffsetTable: [],
      lastTimescaleUnits: null,
      lastSample: null,
      startTimestampOffset: null,
      finalizedChunks: [],
      currentChunk: null,
      tfraEntries: [],
      compactlyCodedChunkTable: [],
      avgBitrate: e.source._nominalBitrate ?? e.metadata.averageBitrate ?? 0,
      maxBitrate: e.source._nominalBitrate ?? e.metadata.bitrate ?? 0,
      lastCueEndTimestamp: null,
      cueQueue: [],
      nextSourceId: 0,
      cueToSourceId: /* @__PURE__ */ new WeakMap()
    };
    return this.trackDatas.push(n), this.trackDatas.sort((a, s) => a.track.id - s.track.id), this.allTracksAreKnown() && this.allTracksKnown.resolve(), n;
  }
  async addEncodedVideoPacket(e, t, i) {
    const n = await this.mutex.acquire();
    try {
      const a = this.getVideoTrackData(e, t, i);
      let s = t.data;
      if (a.info.requiresAnnexBTransformation) {
        const c = [...ri(s)].map((l) => s.subarray(l.offset, l.offset + l.length));
        if (c.length === 0)
          throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
        s = ks(c, 4);
      }
      this.validateTimestamp(a.track, t.timestamp, t.type === "key");
      const o = this.createSampleForTrack(a, s, t.timestamp, t.duration, t.type, 0);
      await this.registerSample(a, o);
    } finally {
      n();
    }
  }
  async addEncodedAudioPacket(e, t, i) {
    const n = await this.mutex.acquire();
    try {
      const a = this.getAudioTrackData(e, t, i);
      let s = t.data;
      if (a.info.requiresAdtsStripping) {
        const f = pr(_e.tempFromBytes(s));
        if (!f)
          throw new Error("Expected ADTS frame, didn't get one.");
        const m = f.crcCheck === null ? At : vt;
        if (s = s.subarray(m), f.channelConfiguration === 0) {
          const p = Hr(s);
          p && (s = s.subarray(p.size));
        }
      }
      if (this.validateTimestamp(a.track, t.timestamp, t.type === "key"), e.source._codec === "eac3") {
        const f = vs(s), m = f ? f.reduce((g, w) => g + w.blockCount, 0) : 6, p = a.info.pendingEac3Packets, h = p.reduce((g, w) => g + w.blockCount, 0) + m;
        if (h > 6)
          throw new Error("E-AC-3 frames must add up to exactly six blocks to be muxed into MP4 samples.");
        p.push({
          packet: t,
          blockCount: m
        }), h === 6 && await this.writePendingEac3Packets(a);
        return;
      }
      let o = t.timestamp, c = t.duration;
      if (a.info.requiresPcmTransformation) {
        const m = Le(a.info.decoderConfig.codec).sampleSize * a.info.numberOfChannels;
        if (c = s.byteLength / m / a.info.sampleRate, a.info.expectedNextPcmPacketTimestamp !== null) {
          const p = o - a.info.expectedNextPcmPacketTimestamp;
          if (p < 0.01)
            o = a.info.expectedNextPcmPacketTimestamp;
          else {
            const h = await this.padWithSilence(a, a.info.expectedNextPcmPacketTimestamp, p);
            o = a.info.expectedNextPcmPacketTimestamp + h;
          }
        }
        a.info.expectedNextPcmPacketTimestamp = o + c;
      }
      const { preroll: l } = a.info;
      let u = 0;
      if (e.source._codec === "aac" || e.source._codec === "vorbis")
        u = -Math.min(1, l.packetCount);
      else if (e.source._codec === "mp3")
        u = -Math.min(2, l.packetCount);
      else if (e.source._codec === "opus") {
        const f = Math.round(zc * zt);
        u = -l.audioSampleDurationHistory.length;
        const m = Cs(s);
        for (l.accumulatedAudioSamples += m.durationInSamples, l.audioSampleDurationHistory.push(m.durationInSamples); l.accumulatedAudioSamples - l.audioSampleDurationHistory[0] >= f; )
          l.accumulatedAudioSamples -= l.audioSampleDurationHistory.shift(), y(l.audioSampleDurationHistory.length > 0);
      }
      l.packetCount++;
      const d = this.createSampleForTrack(a, s, o, c, t.type, u);
      await this.registerSample(a, d);
    } finally {
      n();
    }
  }
  async padWithSilence(e, t, i) {
    const n = ne(i, e.timescale), { sampleSize: a, silentValue: s } = Le(e.info.decoderConfig.codec), o = a * e.info.numberOfChannels, c = new Uint8Array(o * Math.min(n, e.timescale)).fill(s);
    for (let l = 0; l < n; l += e.timescale) {
      const u = Math.min(n - l, e.timescale), d = this.createSampleForTrack(e, c.subarray(0, o * u), t + l / e.timescale, u / e.timescale, "key", 0);
      await this.registerSample(e, d);
    }
    return n / e.timescale;
  }
  async addSubtitleCue(e, t, i) {
    const n = await this.mutex.acquire();
    try {
      const a = this.getSubtitleTrackData(e, i);
      if (this.validateTimestamp(a.track, t.timestamp, !0), e.source._codec === "webvtt") {
        const s = ne(t.timestamp, a.timescale) / a.timescale, o = ne(t.timestamp + t.duration, a.timescale) / a.timescale;
        o > s && a.cueQueue.push({
          cue: t,
          start: s,
          end: o
        }), await this.processWebVTTCues(a, s);
      }
    } finally {
      n();
    }
  }
  async processWebVTTCues(e, t) {
    for (; e.cueQueue.length > 0; ) {
      e.lastCueEndTimestamp ??= Math.min(0, e.cueQueue[0].start);
      const i = /* @__PURE__ */ new Set([]);
      for (const { start: l, end: u } of e.cueQueue)
        y(l <= t), y(e.lastCueEndTimestamp <= u), i.add(Math.max(l, e.lastCueEndTimestamp)), i.add(u);
      const n = [...i].sort((l, u) => l - u), a = n[0], s = n[1] ?? a;
      if (t < s)
        break;
      if (e.lastCueEndTimestamp < a) {
        this.auxWriter.seek(0);
        const l = _h();
        this.auxBoxWriter.writeBox(l);
        const u = this.auxTarget._getSlice(0, this.auxWriter.getPos()), d = this.createSampleForTrack(e, u, e.lastCueEndTimestamp, a - e.lastCueEndTimestamp, "key", 0);
        await this.registerSample(e, d), e.lastCueEndTimestamp = a;
      }
      this.auxWriter.seek(0);
      for (let l = 0; l < e.cueQueue.length; l++) {
        const { cue: u, start: d, end: f } = e.cueQueue[l];
        if (d >= s)
          break;
        _i.lastIndex = 0;
        const m = _i.test(u.text);
        let p = e.cueToSourceId.get(u);
        if (p === void 0 && s < f && (p = e.nextSourceId++, e.cueToSourceId.set(u, p)), u.notes) {
          const g = vh(u.notes);
          this.auxBoxWriter.writeBox(g);
        }
        const h = Eh(u.text, m ? a : null, u.identifier ?? null, u.settings ?? null, p ?? null);
        this.auxBoxWriter.writeBox(h), f === s && e.cueQueue.splice(l--, 1);
      }
      const o = this.auxTarget._getSlice(0, this.auxWriter.getPos()), c = this.createSampleForTrack(e, o, a, s - a, "key", 0);
      await this.registerSample(e, c), e.lastCueEndTimestamp = s;
    }
  }
  createSampleForTrack(e, t, i, n, a, s) {
    return {
      timestamp: i,
      decodeTimestamp: i,
      // This may be refined later
      duration: n,
      data: t,
      size: t.byteLength,
      type: a,
      timescaleUnitsToNextSample: ne(n, e.timescale),
      // Will be refined
      prerollSamples: s
    };
  }
  processTimestamps(e, t) {
    if (e.timestampProcessingQueue.length === 0)
      return;
    if (e.type === "audio" && e.info.requiresPcmTransformation) {
      y(!this.isFragmented), e.startTimestampOffset ??= e.timestampProcessingQueue[0].timestamp;
      let c = 0;
      for (let l = 0; l < e.timestampProcessingQueue.length; l++) {
        const u = e.timestampProcessingQueue[l], d = ne(u.duration, e.timescale);
        c += d;
      }
      if (e.timeToSampleTable.length === 0)
        e.timeToSampleTable.push({
          sampleCount: c,
          sampleDelta: 1
        });
      else {
        const l = se(e.timeToSampleTable);
        l.sampleCount += c;
      }
      e.timestampProcessingQueue.length = 0;
      return;
    }
    const i = e.timestampProcessingQueue, n = i.map((c) => c.timestamp).sort((c, l) => c - l), a = ne(n[0], e.timescale);
    this.isFragmented ? e.startTimestampOffset ??= Math.min(n[0], 0) : e.startTimestampOffset ??= n[0];
    let s;
    e.lastTimescaleUnits === null ? s = a : (y(e.lastSample), s = Math.round(e.lastTimescaleUnits) + e.lastSample.timescaleUnitsToNextSample);
    let o = 0;
    for (let c = 0; c < i.length; c++) {
      const l = i[c], u = s + ne(n[c], e.timescale) - a;
      l.decodeTimestamp = u / e.timescale;
      const d = ne(l.timestamp, e.timescale) - u, f = ne(l.duration, e.timescale);
      if (e.lastTimescaleUnits !== null) {
        y(e.lastSample);
        const m = ne(l.decodeTimestamp, e.timescale, !1), p = Math.round(m - e.lastTimescaleUnits);
        if (y(p >= 0), e.lastTimescaleUnits += p, e.lastSample.timescaleUnitsToNextSample = p, o = p, !this.isFragmented) {
          let h = se(e.timeToSampleTable);
          if (y(h), h.sampleCount === 1) {
            h.sampleDelta = p;
            const w = e.timeToSampleTable[e.timeToSampleTable.length - 2];
            w && w.sampleDelta === p && (w.sampleCount++, e.timeToSampleTable.pop(), h = w);
          } else h.sampleDelta !== p && (h.sampleCount--, e.timeToSampleTable.push(h = {
            sampleCount: 1,
            sampleDelta: p
          }));
          h.sampleDelta === f ? h.sampleCount++ : e.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: f
          });
          const g = se(e.compositionTimeOffsetTable);
          y(g), g.sampleCompositionTimeOffset === d ? g.sampleCount++ : e.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: d
          });
        }
      } else
        e.lastTimescaleUnits = ne(l.decodeTimestamp, e.timescale, !1), this.isFragmented || (e.timeToSampleTable.push({
          sampleCount: 1,
          sampleDelta: f
        }), e.compositionTimeOffsetTable.push({
          sampleCount: 1,
          sampleCompositionTimeOffset: d
        }));
      e.lastSample = l;
    }
    if (e.timestampProcessingQueue.length = 0, y(e.lastSample), y(e.lastTimescaleUnits !== null), t) {
      const l = ne(t.timestamp, e.timescale) - Math.round(e.lastTimescaleUnits);
      e.lastSample.timescaleUnitsToNextSample = l > 0 ? l : o;
    }
  }
  async registerSample(e, t) {
    t.type === "key" && this.processTimestamps(e, t), e.timestampProcessingQueue.push(t), e.sampleQueue.push(t), await this.interleaveSamples();
  }
  async addSampleToTrack(e, t) {
    if (!this.isFragmented && (e.samples.push(t), this.fastStart === "reserve")) {
      const n = e.track.metadata.maximumPacketCount;
      if (y(n !== void 0), e.samples.length > n)
        throw new Error(`Track #${e.track.id} has already reached the maximum packet count (${n}). Either add fewer packets or increase the maximum packet count.`);
    }
    let i = !1;
    if (!e.currentChunk)
      i = !0;
    else {
      e.currentChunk.startTimestamp = Math.min(e.currentChunk.startTimestamp, t.timestamp);
      const n = t.timestamp - e.currentChunk.startTimestamp;
      if (this.isFragmented) {
        const a = this.trackDatas.every((o) => {
          if (e === o)
            return t.type === "key";
          const c = o.sampleQueue[0];
          return c ? c.type === "key" : this.closedTracks.has(o.track);
        }), s = this.wroteFragmentedHeader || this.trackDatas.every((o) => o.startTimestampOffset !== null || this.closedTracks.has(o.track));
        n >= this.minimumFragmentDuration && a && t.timestamp > this.maxWrittenTimestamp && s && (i = !0, await this.finalizeFragment());
      } else
        i = n >= Ka;
    }
    if (i) {
      if (!this.isFragmented) {
        const n = this.trackDatas.filter((a) => a.currentChunk && t.timestamp - a.currentChunk.startTimestamp >= Ka).sort((a, s) => a.currentChunk.startTimestamp - s.currentChunk.startTimestamp);
        for (const a of n)
          await this.finalizeCurrentChunk(a);
      }
      e.currentChunk = {
        startTimestamp: t.timestamp,
        samples: [],
        offset: null,
        moofOffset: null
      };
    }
    y(e.currentChunk), e.currentChunk.samples.push(t), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, t.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, t.timestamp + t.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, t.timestamp));
  }
  async finalizeCurrentChunk(e) {
    y(!this.isFragmented), y(this.writer);
    const t = e.currentChunk;
    y(t), e.currentChunk = null, e.finalizedChunks.push(t);
    let i = t.samples.length;
    if (e.type === "audio" && e.info.requiresPcmTransformation && (i = t.samples.reduce((n, a) => n + ne(a.duration, e.timescale), 0)), (e.compactlyCodedChunkTable.length === 0 || se(e.compactlyCodedChunkTable).samplesPerChunk !== i) && e.compactlyCodedChunkTable.push({
      firstChunk: e.finalizedChunks.length,
      // 1-indexed
      samplesPerChunk: i
    }), this.fastStart === "in-memory") {
      t.offset = 0, this.finalizedChunks.push(t);
      return;
    }
    t.offset = this.writer.getPos();
    for (const n of t.samples)
      y(n.data), this.writer.write(n.data), n.data = null;
    t.samples.length = 0, await this.writer.flush();
  }
  async interleaveSamples(e = !1) {
    if (!(!e && !this.allTracksAreKnown())) {
      this.fastStart === "reserve" && !this.mdat && await this.createFastStartReserveMdat();
      e: for (; ; ) {
        let t = null, i = 1 / 0;
        for (const a of this.trackDatas) {
          if (!e && a.sampleQueue.length === 0 && !this.closedTracks.has(a.track))
            break e;
          a.sampleQueue.length > 0 && a.sampleQueue[0].timestamp < i && (t = a, i = a.sampleQueue[0].timestamp);
        }
        if (!t)
          break;
        const n = t.sampleQueue.shift();
        await this.addSampleToTrack(t, n);
      }
    }
  }
  async finalizeFragment(e = !this.isCmaf) {
    if (y(this.isFragmented), !this.wroteFragmentedHeader) {
      this.wroteFragmentedHeader = !0;
      const m = this.initBoxWriter ?? this.boxWriter;
      y(m), this.formatOptions.onMoov && m.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
      const p = Cr(this);
      if (m.writeBox(p), this.formatOptions.onMoov) {
        const { data: h, start: g } = m.writer.stopTrackingWrites();
        this.formatOptions.onMoov(h, g);
      }
      if (this.isCmaf) {
        y(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new ui(this.writer);
        const h = this.boxWriter.measureBox(Ha()), g = this.boxWriter.measureBox(La(this, 0));
        this.segmentHeaderSize = h + g, this.writer.seek(this.segmentHeaderSize);
      }
    }
    y(this.writer), y(this.boxWriter);
    const t = this.trackDatas.filter((m) => m.currentChunk);
    if (t.length === 0) {
      e && await this.writer.flush();
      return;
    }
    const i = this.nextFragmentNumber++, n = ja(i, t), a = this.writer.getPos(), s = a + this.boxWriter.measureBox(n);
    let o = s + st, c = 1 / 0;
    for (let m = 0; m < t.length; m++) {
      const p = t[m];
      y(p.currentChunk), y(p.startTimestampOffset !== null), c = Math.min(c, p.currentChunk.startTimestamp), p.currentChunk.offset = o, p.currentChunk.moofOffset = a, p.currentChunk.startTimestamp -= p.startTimestampOffset;
      for (const h of p.currentChunk.samples)
        o += h.size, h.timestamp -= p.startTimestampOffset, h.decodeTimestamp -= p.startTimestampOffset;
    }
    let l = o - s;
    const u = l >= 2 ** 32;
    if (u) {
      for (const m of t)
        m.currentChunk.offset += _t - st;
      l += _t - st;
    }
    if (se(t).currentChunk.offset - a >= 2 ** 31)
      throw new Error("The data of a fragment's track must start less than 2 GiB after its moof box; use shorter fragments.");
    this.formatOptions.onMoof && this.writer.startTrackingWrites();
    const d = ja(i, t);
    if (this.boxWriter.writeBox(d), this.formatOptions.onMoof) {
      const { data: m, start: p } = this.writer.stopTrackingWrites();
      this.formatOptions.onMoof(m, p, c);
    }
    y(this.writer.getPos() === s), this.formatOptions.onMdat && this.writer.startTrackingWrites();
    const f = di(u);
    f.size = l, this.boxWriter.writeBox(f), this.writer.seek(s + (u ? _t : st));
    for (const m of t)
      for (const p of m.currentChunk.samples)
        this.writer.write(p.data), p.data = null;
    if (this.formatOptions.onMdat) {
      const { data: m, start: p } = this.writer.stopTrackingWrites();
      this.formatOptions.onMdat(m, p);
    }
    for (let m = 0; m < t.length; m++) {
      const p = t[m];
      if (y(p.currentChunk), !this.isCmaf) {
        const h = p.currentChunk.samples.findIndex((g) => g.type === "key");
        h !== -1 && p.tfraEntries.push({
          timestamp: p.currentChunk.samples[h].timestamp,
          moofOffset: a,
          trafIndex: m,
          sampleIndex: h
        });
      }
      p.currentChunk = null;
    }
    e && await this.writer.flush();
  }
  async createFastStartReserveMdat() {
    y(this.writer), y(this.boxWriter), this.ensureOneEnabledTrack();
    const e = Cr(this), i = this.boxWriter.measureBox(e) + this.computeSampleTableSizeUpperBound() + 4096;
    y(this.ftypSize !== null), this.writer.seek(this.ftypSize + i), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = di(!0), this.boxWriter.writeBox(this.mdat);
  }
  computeSampleTableSizeUpperBound() {
    y(this.fastStart === "reserve");
    let e = 0;
    for (const t of this.trackDatas) {
      const i = t.track.metadata.maximumPacketCount;
      y(i !== void 0), e += 8 * Math.ceil(2 / 3 * i), e += 4 * i, e += 8 * Math.ceil(2 / 3 * i), e += 12 * Math.ceil(2 / 3 * i), e += 4 * i, e += 8 * i, t.type === "audio" && (e += 2 * i, e += 8 * i);
    }
    return e;
  }
  async onTrackClose(e) {
    const t = await this.mutex.acquire();
    try {
      const i = this.trackDatas.find((n) => n.track === e);
      i?.type === "subtitle" && e.source._codec === "webvtt" && await this.processWebVTTCues(i, 1 / 0), i?.type === "audio" && i.info.pendingEac3Packets.length > 0 && await this.writePendingEac3Packets(i), this.closedTracks.add(e), i && this.processTimestamps(i), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveSamples();
    } finally {
      t();
    }
  }
  ensureOneEnabledTrack() {
    for (const e of ["video", "audio", "subtitle"]) {
      const t = this.trackDatas.filter((n) => n.type === e);
      if (t.length === 0)
        continue;
      if (!t.some((n) => n.track.metadata.disposition?.default !== !1)) {
        const n = t[0];
        n.track.metadata.disposition = {
          ...n.track.metadata.disposition,
          default: !0
        };
      }
    }
  }
  /** Internal function for external callers who want to full control fragment boundaries. */
  async forceFragmentFinalization() {
    y(this.isFragmented);
    const e = await this.mutex.acquire();
    try {
      for (const t of this.trackDatas)
        t.type === "subtitle" && t.track.source._codec === "webvtt" && await this.processWebVTTCues(t, 1 / 0), this.processTimestamps(t);
      await this.interleaveSamples(!0), await this.finalizeFragment();
    } finally {
      e();
    }
  }
  async writePendingEac3Packets(e) {
    const t = e.info.pendingEac3Packets.map((s) => s.packet);
    e.info.pendingEac3Packets.length = 0;
    let i = t[0].data;
    if (t.length > 1) {
      i = new Uint8Array(t.reduce((o, c) => o + c.data.byteLength, 0));
      let s = 0;
      for (const o of t)
        i.set(o.data, s), s += o.data.byteLength;
    }
    const n = t.reduce((s, o) => s + o.duration, 0), a = this.createSampleForTrack(e, i, t[0].timestamp, n, "key", 0);
    await this.registerSample(e, a);
  }
  /** Finalizes the file, making it ready for use. Must be called after all video and audio chunks have been added. */
  async finalize() {
    const e = await this.mutex.acquire();
    this.allTracksKnown.resolve(), this.ensureOneEnabledTrack();
    for (const t of this.trackDatas)
      t.type === "subtitle" && t.track.source._codec === "webvtt" && await this.processWebVTTCues(t, 1 / 0), t.type === "audio" && t.info.pendingEac3Packets.length > 0 && await this.writePendingEac3Packets(t), this.closedTracks.add(t.track), this.processTimestamps(t);
    if (await this.interleaveSamples(!0), this.isFragmented)
      await this.finalizeFragment(!1);
    else {
      const t = this.trackDatas.filter((i) => i.currentChunk).sort((i, n) => i.currentChunk.startTimestamp - n.currentChunk.startTimestamp);
      for (const i of t)
        await this.finalizeCurrentChunk(i);
      for (const i of this.trackDatas) {
        const n = yr(i);
        if (n > 0) {
          let c = 0;
          for (const l of i.samples)
            c += l.size;
          i.avgBitrate = Math.round(8 * c / n);
        } else
          i.avgBitrate = 0;
        let a = 0, s = 0, o = 0;
        for (let c = 0; c < i.samples.length; c++) {
          const l = i.samples[c];
          for (s += l.size; l.decodeTimestamp - i.samples[a].decodeTimestamp >= 1; )
            s -= i.samples[a].size, a++;
          o = Math.max(o, s);
        }
        if (i.maxBitrate = 8 * o, i.startTimestampOffset !== null)
          for (let c = 0; c < i.samples.length; c++) {
            const l = i.samples[c];
            l.timestamp -= i.startTimestampOffset, l.decodeTimestamp -= i.startTimestampOffset;
          }
      }
    }
    if (y(this.writer), y(this.boxWriter), this.fastStart === "in-memory") {
      this.mdat = di(!1);
      let t, i = null;
      for (; ; ) {
        const a = this.boxWriter.measureBox(Cr(this)), s = this.boxWriter.measureBox(this.mdat), o = a + s;
        if (o === i)
          break;
        i = o, t = s;
        let c = this.writer.getPos() + o;
        for (const l of this.finalizedChunks) {
          l.offset = c;
          for (const { data: u } of l.samples)
            y(u), c += u.byteLength, t += u.byteLength;
        }
        t >= 2 ** 32 && (this.mdat.largeSize = !0);
      }
      this.formatOptions.onMoov && this.writer.startTrackingWrites();
      const n = Cr(this);
      if (this.boxWriter.writeBox(n), this.formatOptions.onMoov) {
        const { data: a, start: s } = this.writer.stopTrackingWrites();
        this.formatOptions.onMoov(a, s);
      }
      this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = t, this.boxWriter.writeBox(this.mdat);
      for (const a of this.finalizedChunks) {
        for (const s of a.samples)
          y(s.data), this.writer.write(s.data), s.data = null;
        await this.writer.flush();
      }
      if (this.formatOptions.onMdat) {
        const { data: a, start: s } = this.writer.stopTrackingWrites();
        this.formatOptions.onMdat(a, s);
      }
    } else if (this.isFragmented)
      if (this.isCmaf) {
        const t = this.segmentHeaderSize !== null ? this.writer.getPos() - this.segmentHeaderSize : 0;
        if (t >= 2 ** 31)
          throw new Error("CMAF segments must be smaller than 2 GiB, as their sidx box can't index anything larger.");
        this.writer.seek(0), this.boxWriter.writeBox(Ha()), this.boxWriter.writeBox(La(this, t));
      } else {
        const t = this.writer.getPos(), i = xh(this.trackDatas);
        this.boxWriter.writeBox(i);
        const n = this.writer.getPos() - t;
        this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(n);
      }
    else {
      y(this.mdat);
      const t = this.boxWriter.offsets.get(this.mdat);
      y(t !== void 0);
      const i = this.writer.getPos() - t;
      if (this.mdat.size = i, this.mdat.largeSize = i >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
        const { data: a, start: s } = this.writer.stopTrackingWrites();
        this.formatOptions.onMdat(a, s);
      }
      const n = Cr(this);
      if (this.fastStart === "reserve") {
        y(this.ftypSize !== null);
        const a = this.boxWriter.offsets.get(this.mdat) - this.ftypSize, s = this.boxWriter.measureBox(n);
        if (s + 8 > a)
          throw new Error(`The moov box (${s} bytes) plus a free box (8 bytes) exceed the space reserved for them (${a} bytes) with fastStart: 'reserve'. This is a bug; please report it.`);
        this.writer.seek(this.ftypSize + s), this.boxWriter.writeBox(vf(a - s)), this.writer.seek(this.ftypSize);
      }
      if (this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(n), this.formatOptions.onMoov) {
        const { data: a, start: s } = this.writer.stopTrackingWrites();
        this.formatOptions.onMoov(a, s);
      }
    }
    e();
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const $h = -32768, Kh = 2 ** 15 - 1, Qa = 6, Qh = 6, Gh = {
  video: 1,
  audio: 2,
  subtitle: 17
};
class Xh extends zs {
  constructor(e, t) {
    super(e), this.trackDatas = [], this.closedTracks = /* @__PURE__ */ new Set(), this.allTracksKnown = ae(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentClusterBlocks = [], this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = t;
  }
  async start() {
    const e = await this.mutex.acquire();
    try {
      this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new Ll(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
      for (const t of this.output.tracks)
        t.isVideoTrack() && t.metadata.decoderConfig ? this.getVideoTrackData(t, t.metadata.primingPacket ?? null, { decoderConfig: t.metadata.decoderConfig }) : t.isAudioTrack() && t.metadata.decoderConfig && this.getAudioTrackData(t, t.metadata.primingPacket ?? null, { decoderConfig: t.metadata.decoderConfig });
    } finally {
      e();
    }
  }
  writeEBMLHeader() {
    this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
    const e = { id: T.EBML, data: [
      { id: T.EBMLVersion, data: 1 },
      { id: T.EBMLReadVersion, data: 1 },
      { id: T.EBMLMaxIDLength, data: 4 },
      { id: T.EBMLMaxSizeLength, data: 8 },
      { id: T.DocType, data: this.format instanceof Ut ? "webm" : "matroska" },
      { id: T.DocTypeVersion, data: 4 },
      { id: T.DocTypeReadVersion, data: 2 }
    ] };
    if (this.ebmlWriter.writeEBML(e), this.format._options.onEbmlHeader) {
      const { data: t, start: i } = this.writer.stopTrackingWrites();
      this.format._options.onEbmlHeader(t, i);
    }
  }
  /**
   * Creates a SeekHead element which is positioned near the start of the file and allows the media player to seek to
   * relevant sections more easily. Since we don't know the positions of those sections yet, we'll set them later.
   */
  maybeCreateSeekHead(e) {
    if (this.format._options.appendOnly)
      return;
    const t = new Uint8Array([28, 83, 187, 107]), i = new Uint8Array([21, 73, 169, 102]), n = new Uint8Array([22, 84, 174, 107]), a = new Uint8Array([25, 65, 164, 105]), s = new Uint8Array([18, 84, 195, 103]), o = { id: T.SeekHead, data: [
      { id: T.Seek, data: [
        { id: T.SeekID, data: i },
        {
          id: T.SeekPosition,
          size: 5,
          data: e ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
        }
      ] },
      { id: T.Seek, data: [
        { id: T.SeekID, data: n },
        {
          id: T.SeekPosition,
          size: 5,
          data: e ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
        }
      ] },
      this.attachmentsElement ? { id: T.Seek, data: [
        { id: T.SeekID, data: a },
        {
          id: T.SeekPosition,
          size: 5,
          data: e ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
        }
      ] } : null,
      this.tagsElement ? { id: T.Seek, data: [
        { id: T.SeekID, data: s },
        {
          id: T.SeekPosition,
          size: 5,
          data: e ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
        }
      ] } : null,
      { id: T.Seek, data: [
        { id: T.SeekID, data: t },
        {
          id: T.SeekPosition,
          size: 5,
          data: e ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
        }
      ] }
    ] };
    this.seekHead = o;
  }
  createSegmentInfo() {
    const e = { id: T.Duration, data: new ki(0) };
    this.segmentDuration = e;
    const t = this.output._metadataTags.creationTime === void 0 ? /* @__PURE__ */ new Date() : this.output._metadataTags.creationTime;
    let i = null;
    if (t) {
      const a = 1000000n * BigInt(t.getTime() - vo);
      if (BigInt.asIntN(64, a) !== a)
        throw new Error("creationTime is out of the range representable by Matroska files.");
      i = { id: T.DateUTC, size: 8, data: BigInt.asUintN(64, a) };
    }
    const n = { id: T.Info, data: [
      { id: T.TimestampScale, data: 1e6 },
      this.format._options.appendOnly ? null : e,
      i,
      { id: T.MuxingApp, data: Br },
      { id: T.WritingApp, data: Br }
    ] };
    this.segmentInfo = n;
  }
  createTracks() {
    const e = { id: T.Tracks, data: [] };
    this.tracksElement = e;
    for (const t of this.trackDatas) {
      let i = xe[t.track.source._codec];
      y(i), t.type === "audio" && t.track.source._codec === "dts" ? t.info.decoderConfig.codec === "dtse" ? i = "A_DTS/EXPRESS" : t.info.decoderConfig.codec === "dtsl" && (i = "A_DTS/LOSSLESS") : t.type === "subtitle" && this.format instanceof Ut && (i = "D_WEBVTT/SUBTITLES");
      let n = 0;
      if (t.type === "audio") {
        const a = Mc(t.track.source._codec, t.info.decoderConfig);
        n = Math.round(1e9 * a);
      }
      e.data.push({ id: T.TrackEntry, data: [
        { id: T.TrackNumber, data: t.track.id },
        { id: T.TrackUID, data: t.track.id },
        { id: T.TrackType, data: Gh[t.type] },
        t.track.metadata.disposition?.default === !1 ? { id: T.FlagDefault, data: 0 } : null,
        t.track.metadata.disposition?.forced ? { id: T.FlagForced, data: 1 } : null,
        t.track.metadata.disposition?.hearingImpaired ? { id: T.FlagHearingImpaired, data: 1 } : null,
        t.track.metadata.disposition?.visuallyImpaired ? { id: T.FlagVisualImpaired, data: 1 } : null,
        t.track.metadata.disposition?.original ? { id: T.FlagOriginal, data: 1 } : null,
        t.track.metadata.disposition?.commentary ? { id: T.FlagCommentary, data: 1 } : null,
        { id: T.FlagLacing, data: 0 },
        t.type === "video" && t.info.alphaMode || t.type === "subtitle" && !(this.format instanceof Ut) ? { id: T.MaxBlockAdditionID, data: 1 } : null,
        { id: T.Language, data: t.track.metadata.languageCode ?? It },
        { id: T.CodecID, data: i },
        t.codecPrivate ? { id: T.CodecPrivate, data: te(t.codecPrivate) } : null,
        t.type === "audio" && t.info.codecDelay ? { id: T.CodecDelay, data: Math.round(1e9 * t.info.codecDelay) } : null,
        n > 0 ? { id: T.SeekPreRoll, data: n } : null,
        t.track.metadata.name !== void 0 ? { id: T.Name, data: new lt(t.track.metadata.name) } : null,
        t.type === "video" ? this.videoSpecificTrackInfo(t) : null,
        t.type === "audio" ? this.audioSpecificTrackInfo(t) : null,
        t.type === "subtitle" ? this.subtitleSpecificTrackInfo(t) : null
      ] });
    }
  }
  videoSpecificTrackInfo(e) {
    const { frameRate: t, transformationMatrix: i } = e.track.metadata, n = [
      t ? {
        id: T.DefaultDuration,
        data: Math.round(1e9 / t)
      } : null
    ];
    let a, s, o;
    if (i) {
      a = _r(i);
      const p = dr(ts(-a), i);
      s = Math.sign(p[0]), o = Math.sign(p[4]), o === -1 && (o = 1, s = -s, a = ur(a + 180));
    } else
      a = e.track.metadata.rotation ?? 0, s = e.track.metadata.flip ? -1 : 1, o = 1;
    const c = a ? ur(s === -1 ? a : -a) : 0, l = Math.round(Math.acos(s) * In), u = Math.round(Math.acos(o) * In), d = !!e.info.aspectRatio && e.info.aspectRatio.num * e.info.height !== e.info.aspectRatio.den * e.info.width, f = e.info.decoderConfig.colorSpace, m = { id: T.Video, data: [
      { id: T.PixelWidth, data: e.info.width },
      { id: T.PixelHeight, data: e.info.height },
      d ? { id: T.DisplayWidth, data: e.info.aspectRatio.num } : null,
      d ? { id: T.DisplayHeight, data: e.info.aspectRatio.den } : null,
      d ? { id: T.DisplayUnit, data: 3 } : null,
      // 3 = display aspect ratio
      e.info.alphaMode ? { id: T.AlphaMode, data: 1 } : null,
      ao(f) ? null : {
        id: T.Colour,
        data: [
          {
            id: T.MatrixCoefficients,
            data: f?.matrix != null ? Mt[f.matrix] : 2
          },
          {
            id: T.TransferCharacteristics,
            data: f?.transfer != null ? Rt[f.transfer] : 2
          },
          {
            id: T.Primaries,
            data: f?.primaries != null ? Ft[f.primaries] : 2
          },
          {
            id: T.Range,
            data: f?.fullRange != null ? f.fullRange ? 2 : 1 : 0
          }
        ]
      },
      c || l || u ? {
        id: T.Projection,
        data: [
          {
            id: T.ProjectionType,
            data: 0
            // rectangular
          },
          l ? {
            id: T.ProjectionPoseYaw,
            data: new Wt(l)
          } : null,
          u ? {
            id: T.ProjectionPosePitch,
            data: new Wt(u)
          } : null,
          c ? {
            id: T.ProjectionPoseRoll,
            data: new Wt((c + 180) % 360 - 180)
            // [0, 270] -> [-180, 90]
          } : null
        ]
      } : null
    ] };
    return n.push(m), n;
  }
  audioSpecificTrackInfo(e) {
    const t = Te.includes(e.track.source._codec) ? Le(e.track.source._codec) : null;
    let i = e.info.sampleRate;
    return e.track.source._codec === "aac" && (y(e.codecPrivate), i = Gt(te(e.codecPrivate)).coreSampleRate ?? i), [
      { id: T.Audio, data: [
        { id: T.SamplingFrequency, data: new Wt(i) },
        i !== e.info.sampleRate ? { id: T.OutputSamplingFrequency, data: new Wt(e.info.sampleRate) } : null,
        { id: T.Channels, data: e.info.numberOfChannels },
        t ? { id: T.BitDepth, data: 8 * t.sampleSize } : null
      ] }
    ];
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  subtitleSpecificTrackInfo(e) {
    return [];
  }
  maybeCreateTags() {
    const e = [], t = (a, s) => {
      e.push({ id: T.SimpleTag, data: [
        { id: T.TagName, data: new lt(a) },
        typeof s == "string" ? { id: T.TagString, data: new lt(s) } : { id: T.TagBinary, data: s }
      ] });
    }, i = this.output._metadataTags, n = /* @__PURE__ */ new Set();
    for (const { key: a, value: s } of as(i))
      switch (a) {
        case "title":
          t("TITLE", s), n.add("TITLE");
          break;
        case "description":
          t("DESCRIPTION", s), n.add("DESCRIPTION");
          break;
        case "artist":
          t("ARTIST", s), n.add("ARTIST");
          break;
        case "album":
          t("ALBUM", s), n.add("ALBUM");
          break;
        case "albumArtist":
          t("ALBUM_ARTIST", s), n.add("ALBUM_ARTIST");
          break;
        case "genre":
          t("GENRE", s), n.add("GENRE");
          break;
        case "beatsPerMinute":
          t("BPM", s.toString()), n.add("BPM");
          break;
        case "comment":
          t("COMMENT", s), n.add("COMMENT");
          break;
        case "lyrics":
          t("LYRICS", s), n.add("LYRICS");
          break;
        case "date":
          t("DATE", s.toISOString().slice(0, 10)), n.add("DATE");
          break;
        case "trackNumber":
          {
            const o = i.tracksTotal !== void 0 ? `${s}/${i.tracksTotal}` : s.toString();
            t("PART_NUMBER", o), n.add("PART_NUMBER");
          }
          break;
        case "discNumber":
          {
            const o = i.discsTotal !== void 0 ? `${s}/${i.discsTotal}` : s.toString();
            t("DISC", o), n.add("DISC");
          }
          break;
        case "tracksTotal":
        case "discsTotal":
          break;
        case "images":
        case "raw":
        case "creationTime":
          break;
        default:
          ye(a);
      }
    if (i.raw)
      for (const a in i.raw) {
        const s = i.raw[a];
        s == null || n.has(a) || (typeof s == "string" || s instanceof Uint8Array) && t(a, s);
      }
    e.length !== 0 && (this.tagsElement = {
      id: T.Tags,
      data: [{ id: T.Tag, data: [
        { id: T.Targets, data: [
          { id: T.TargetTypeValue, data: 50 },
          { id: T.TargetType, data: "MOVIE" }
        ] },
        ...e
      ] }]
    });
  }
  maybeCreateAttachments() {
    const e = this.output._metadataTags, t = [], i = /* @__PURE__ */ new Set(), n = e.images ?? [];
    for (const a of n) {
      let s = a.name;
      s === void 0 && (s = (a.kind === "coverFront" ? "cover" : a.kind === "coverBack" ? "back" : "image") + (pl(a.mimeType) ?? ""));
      let o;
      for (; ; ) {
        o = 0n;
        for (let c = 0; c < 8; c++)
          o <<= 8n, o |= BigInt(Math.floor(Math.random() * 256));
        if (o !== 0n && !i.has(o))
          break;
      }
      i.add(o), t.push({
        id: T.AttachedFile,
        data: [
          a.description !== void 0 ? { id: T.FileDescription, data: new lt(a.description) } : null,
          { id: T.FileName, data: new lt(s) },
          { id: T.FileMediaType, data: a.mimeType },
          { id: T.FileData, data: a.data },
          { id: T.FileUID, data: o }
        ]
      });
    }
    for (const [a, s] of Object.entries(e.raw ?? {}))
      !(s instanceof cs) || !/^\d+$/.test(a) || n.find((c) => c.mimeType === s.mimeType && lo(c.data, s.data)) || t.push({
        id: T.AttachedFile,
        data: [
          s.description !== void 0 ? { id: T.FileDescription, data: new lt(s.description) } : null,
          { id: T.FileName, data: new lt(s.name ?? "") },
          { id: T.FileMediaType, data: s.mimeType ?? "" },
          { id: T.FileData, data: s.data },
          { id: T.FileUID, data: BigInt(a) }
        ]
      });
    t.length !== 0 && (this.attachmentsElement = { id: T.Attachments, data: t });
  }
  createSegment() {
    this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
    const e = {
      id: T.Segment,
      size: this.format._options.appendOnly ? -1 : Qa,
      data: [
        this.seekHead,
        // null if append-only
        this.segmentInfo,
        this.tracksElement,
        // Matroska spec says put this at the end of the file, but I think placing it before the first cluster
        // makes more sense, and FFmpeg agrees (argumentum ad ffmpegum fallacy)
        this.attachmentsElement,
        this.tagsElement
      ]
    };
    if (this.segment = e, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(e), this.format._options.onSegmentHeader) {
      const { data: t, start: i } = this.writer.stopTrackingWrites();
      this.format._options.onSegmentHeader(t, i);
    }
  }
  createCues() {
    this.cues = { id: T.Cues, data: [] };
  }
  get segmentDataOffset() {
    return y(this.segment), this.ebmlWriter.dataOffsets.get(this.segment);
  }
  allTracksAreKnown() {
    for (const e of this.output.tracks)
      if (!this.closedTracks.has(e) && !this.trackDatas.some((t) => t.track === e))
        return !1;
    return !0;
  }
  async getMimeType() {
    await this.allTracksKnown.promise;
    const e = this.trackDatas.map((t) => t.type === "video" || t.type === "audio" ? t.info.decoderConfig.codec : {
      webvtt: "wvtt"
    }[t.track.source._codec]);
    return zo({
      isWebM: this.format instanceof Ut,
      hasVideo: this.trackDatas.some((t) => t.type === "video"),
      hasAudio: this.trackDatas.some((t) => t.type === "audio"),
      codecStrings: e
    });
  }
  getVideoTrackData(e, t, i) {
    const n = this.trackDatas.find((l) => l.track === e);
    if (n)
      return n;
    Rs(i, e.source._codec), y(i), y(i.decoderConfig), y(i.decoderConfig.codedWidth !== void 0), y(i.decoderConfig.codedHeight !== void 0);
    const a = i.decoderConfig.displayAspectWidth, s = i.decoderConfig.displayAspectHeight, o = a === void 0 || s === void 0 ? null : Yr({
      num: a,
      den: s
    }), c = {
      track: e,
      type: "video",
      info: {
        width: i.decoderConfig.codedWidth,
        height: i.decoderConfig.codedHeight,
        aspectRatio: o,
        decoderConfig: i.decoderConfig,
        alphaMode: e.metadata.canBeTransparent || (t ? !!t.sideData.alpha : null)
      },
      chunkQueue: [],
      lastWrittenMsTimestamp: null,
      codecPrivate: i.decoderConfig.description ?? null
    };
    return e.source._codec === "vp9" ? c.codecPrivate = new Uint8Array(pf(c.info.decoderConfig.codec)) : e.source._codec === "av1" ? c.codecPrivate = new Uint8Array(Fc(c.info.decoderConfig.codec)) : e.source._codec === "prores" && (c.codecPrivate = Pe.encode(i.decoderConfig.codec)), this.trackDatas.push(c), this.trackDatas.sort((l, u) => l.track.id - u.track.id), this.allTracksAreKnown() && this.allTracksKnown.resolve(), c;
  }
  getAudioTrackData(e, t, i) {
    const n = this.trackDatas.find((c) => c.track === e);
    if (n)
      return n;
    Ms(i, e.source._codec), y(i), y(i.decoderConfig);
    const a = { ...i.decoderConfig };
    let s = !1;
    if (e.source._codec === "aac" && !a.description) {
      if (!t)
        throw new Error("No AAC description provided; you must therefore provide a priming packet.");
      const c = pr(_e.tempFromBytes(t.data));
      if (!c)
        throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
      let l, u = null;
      if (c.channelConfiguration === 0) {
        const d = c.crcCheck === null ? At : vt, f = Hr(t.data.subarray(d));
        if (!f)
          throw new Error("ADTS frames with channel configuration 0 must begin with a program config element.");
        u = f.programConfigElement, l = zi(u);
      } else
        l = Jr[c.channelConfiguration];
      a.description = Mi({
        objectType: c.objectType,
        outputSampleRate: kt[c.samplingFrequencyIndex],
        outputNumberOfChannels: l,
        programConfigElement: u
      }), s = !0;
    }
    const o = {
      track: e,
      type: "audio",
      info: {
        numberOfChannels: i.decoderConfig.numberOfChannels,
        sampleRate: i.decoderConfig.sampleRate,
        decoderConfig: a,
        requiresAdtsStripping: s,
        codecDelay: null
      },
      chunkQueue: [],
      lastWrittenMsTimestamp: null,
      codecPrivate: a.description ?? null
    };
    return this.trackDatas.push(o), this.trackDatas.sort((c, l) => c.track.id - l.track.id), this.allTracksAreKnown() && this.allTracksKnown.resolve(), o;
  }
  getSubtitleTrackData(e, t) {
    const i = this.trackDatas.find((a) => a.track === e);
    if (i)
      return i;
    Nc(t), y(t), y(t.config);
    const n = {
      track: e,
      type: "subtitle",
      info: {
        config: t.config
      },
      chunkQueue: [],
      lastWrittenMsTimestamp: null,
      codecPrivate: Pe.encode(t.config.description)
    };
    return this.trackDatas.push(n), this.trackDatas.sort((a, s) => a.track.id - s.track.id), this.allTracksAreKnown() && this.allTracksKnown.resolve(), n;
  }
  async addEncodedVideoPacket(e, t, i) {
    const n = await this.mutex.acquire();
    try {
      const a = this.getVideoTrackData(e, t, i);
      a.info.alphaMode ??= !!t.sideData.alpha;
      let s = t.data;
      if (e.source._codec === "prores") {
        if (s.byteLength < 8)
          throw new Error("ProRes packet too small, expected at least 8 bytes.");
        s = s.subarray(8);
      }
      const o = t.type === "key";
      this.validateTimestamp(a.track, t.timestamp, o);
      let c = t.timestamp, l = t.duration;
      e.metadata.frameRate !== void 0 && (c = fr(c, e.metadata.frameRate), l = fr(l, e.metadata.frameRate));
      const u = a.info.alphaMode ? t.sideData.alpha ?? null : null, d = this.createInternalChunk(s, c, l, t.type, u);
      a.chunkQueue.push(d), await this.interleaveChunks();
    } finally {
      n();
    }
  }
  async addEncodedAudioPacket(e, t, i) {
    const n = await this.mutex.acquire();
    try {
      const a = this.getAudioTrackData(e, t, i);
      let s = t.data;
      if (a.info.requiresAdtsStripping) {
        const l = pr(_e.tempFromBytes(s));
        if (!l)
          throw new Error("Expected ADTS frame, didn't get one.");
        const u = l.crcCheck === null ? At : vt;
        if (s = s.subarray(u), l.channelConfiguration === 0) {
          const d = Hr(s);
          d && (s = s.subarray(d.size));
        }
      }
      const o = t.type === "key";
      this.validateTimestamp(a.track, t.timestamp, o), a.info.codecDelay ??= Math.max(-t.timestamp, 0);
      const c = this.createInternalChunk(s, t.timestamp + a.info.codecDelay, t.duration, t.type);
      a.chunkQueue.push(c), await this.interleaveChunks();
    } finally {
      n();
    }
  }
  async addSubtitleCue(e, t, i) {
    const n = await this.mutex.acquire();
    try {
      const a = this.getSubtitleTrackData(e, i);
      this.validateTimestamp(a.track, t.timestamp, !0);
      let s = t.text;
      const o = Math.round(t.timestamp * 1e3);
      _i.lastIndex = 0, s = s.replace(_i, (l) => {
        const d = Yd(l.slice(1, -1)) - o;
        return `<${vc(d / 1e3)}>`;
      });
      let c;
      if (this.format instanceof Ut) {
        const l = Pe.encode(`${t.identifier ?? ""}
${t.settings ?? ""}
${s}`);
        c = this.createInternalChunk(l, t.timestamp, t.duration, "key");
      } else {
        const l = Pe.encode(s), u = `${t.settings ?? ""}
${t.identifier ?? ""}
${t.notes ?? ""}`;
        c = this.createInternalChunk(l, t.timestamp, t.duration, "key", u.trim() ? Pe.encode(u) : null);
      }
      a.chunkQueue.push(c), await this.interleaveChunks();
    } finally {
      n();
    }
  }
  async interleaveChunks(e = !1) {
    if (!(!e && !this.allTracksAreKnown())) {
      e: for (; ; ) {
        let t = null, i = 1 / 0;
        for (const a of this.trackDatas) {
          if (!e && a.chunkQueue.length === 0 && !this.closedTracks.has(a.track))
            break e;
          a.chunkQueue.length > 0 && a.chunkQueue[0].timestamp < i && (t = a, i = a.chunkQueue[0].timestamp);
        }
        if (!t)
          break;
        const n = t.chunkQueue.shift();
        this.addBlock(t, n);
      }
      e || await this.writer.flush();
    }
  }
  /** Converts a read-only external chunk into an internal one for easier use. */
  createInternalChunk(e, t, i, n, a = null) {
    return {
      data: e,
      type: n,
      timestamp: t,
      duration: i,
      additions: a
    };
  }
  /** Adds a block containing media data to the current cluster. */
  addBlock(e, t) {
    this.segment || this.createSegment();
    const i = Math.round(1e3 * t.timestamp), n = this.trackDatas.every((o) => {
      if (e === o)
        return t.type === "key";
      const c = o.chunkQueue[0];
      return c ? c.type === "key" : this.closedTracks.has(o.track);
    });
    let a = !1;
    if (this.currentClusterStartMsTimestamp === null)
      a = !0;
    else {
      y(this.currentClusterMaxMsTimestamp !== null);
      const o = i - this.currentClusterStartMsTimestamp;
      a = n && i > this.currentClusterMaxMsTimestamp && o >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || o > Kh;
    }
    if (a && this.startNewCluster(i), i - this.currentClusterStartMsTimestamp < $h) {
      if (!this.warnedAboutTooNegativeTimestamp) {
        const o = this.format instanceof Ut ? "WebM" : "Matroska";
        N._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${o}.`), this.warnedAboutTooNegativeTimestamp = !0;
      }
      return;
    }
    this.currentClusterBlocks.push({
      trackData: e,
      chunk: t,
      msTimestamp: i,
      previousMsTimestamp: e.lastWrittenMsTimestamp
    }), this.endTimestamp = Math.max(this.endTimestamp, i + Math.round(1e3 * t.duration)), e.lastWrittenMsTimestamp = i, this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, i);
  }
  /** Writes out the current cluster, if any, and begins a new one. */
  startNewCluster(e) {
    this.currentClusterStartMsTimestamp !== null && this.writeCurrentCluster();
    const t = Math.max(0, e);
    this.currentClusterStartMsTimestamp = t, this.currentClusterMaxMsTimestamp = t;
  }
  /** Writes the current cluster with all of its blocks to the file. */
  writeCurrentCluster() {
    y(this.currentClusterStartMsTimestamp !== null);
    const e = this.currentClusterStartMsTimestamp, t = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
    for (const u of this.currentClusterBlocks) {
      u.chunk.type === "key" && !t.has(u.trackData) && t.set(u.trackData, u);
      const d = i.get(u.trackData);
      (!d || u.msTimestamp >= d.msTimestamp) && i.set(u.trackData, u);
    }
    const n = /* @__PURE__ */ new Map();
    for (const u of this.currentClusterBlocks)
      n.set(u, this.createBlockElement(u, e, i.get(u.trackData) === u));
    const a = {
      id: T.Cluster,
      size: this.format._options.appendOnly ? -1 : Qh,
      data: [
        { id: T.Timestamp, data: e },
        ...n.values()
      ]
    };
    if (this.format._options.onCluster && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(a), this.currentClusterBlocks = [], this.format._options.onCluster) {
      const { data: u, start: d } = this.writer.stopTrackingWrites();
      this.format._options.onCluster(u, d, e / 1e3);
    }
    const s = this.ebmlWriter.offsets.get(a) - this.segmentDataOffset, o = this.ebmlWriter.dataOffsets.get(a), c = /* @__PURE__ */ new Map();
    for (const u of t.values())
      c.has(u.msTimestamp) || c.set(u.msTimestamp, []), c.get(u.msTimestamp).push(u);
    const l = [...c.entries()].sort((u, d) => u[0] - d[0]);
    for (const [u, d] of l)
      y(this.cues), this.cues.data.push({ id: T.CuePoint, data: [
        { id: T.CueTime, data: Math.max(0, u) },
        // CueTime is unsigned
        // Create CueTrackPositions for each track whose first key packet is at this timestamp
        ...d.map((f) => {
          const m = this.ebmlWriter.offsets.get(n.get(f));
          return { id: T.CueTrackPositions, data: [
            { id: T.CueTrack, data: f.trackData.track.id },
            { id: T.CueClusterPosition, data: s },
            { id: T.CueRelativePosition, data: m - o }
          ] };
        })
      ] });
  }
  createBlockElement(e, t, i) {
    const { trackData: n, chunk: a, msTimestamp: s } = e, o = new Uint8Array(4), c = new DataView(o.buffer);
    c.setUint8(0, 128 | n.track.id), c.setInt16(1, s - t, !1);
    const l = Math.round(1e3 * a.duration);
    return !!a.additions || n.type === "subtitle" || i && l > 0 ? { id: T.BlockGroup, data: [
      { id: T.Block, data: [
        o,
        a.data
      ] },
      a.type === "delta" ? {
        id: T.ReferenceBlock,
        data: new hs(e.previousMsTimestamp - s)
      } : null,
      a.additions ? { id: T.BlockAdditions, data: [
        { id: T.BlockMore, data: [
          { id: T.BlockAddID, data: 1 },
          // Some players expect BlockAddID to come first
          { id: T.BlockAdditional, data: a.additions }
        ] }
      ] } : null,
      l > 0 ? { id: T.BlockDuration, data: l } : null
    ] } : (c.setUint8(3, +(a.type === "key") << 7), { id: T.SimpleBlock, data: [
      o,
      a.data
    ] });
  }
  async onTrackClose(e) {
    const t = await this.mutex.acquire();
    try {
      this.closedTracks.add(e), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks();
    } finally {
      t();
    }
  }
  /** Finalizes the file, making it ready for use. Must be called after all media chunks have been added. */
  async finalize() {
    const e = await this.mutex.acquire();
    try {
      this.allTracksKnown.resolve();
      for (const t of this.trackDatas)
        this.closedTracks.add(t.track);
      if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentClusterStartMsTimestamp !== null && this.writeCurrentCluster(), y(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
        const t = this.writer.getPos() - this.segmentDataOffset;
        this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(t, Qa);
        const i = Math.max(this.endTimestamp, 0);
        this.segmentDuration.data = new ki(i), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), y(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead);
      }
    } finally {
      e();
    }
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
class Qi {
  /**
   * Whether this output format supports video rotation metadata.
   * @deprecated Use {@link OutputFormat.supportsVideoTransformationMetadata} instead.
   */
  get supportsVideoRotationMetadata() {
    return this.supportsVideoTransformationMetadata;
  }
  /**
   * Whether this output format, as configured, requires {@link BaseTrackMetadata.maximumPacketCount} to be set in
   * the metadata of every track added to it.
   */
  get requiresMaximumPacketCount() {
    return !1;
  }
  /** Returns a list of video codecs that this output format can contain. */
  getSupportedVideoCodecs() {
    return this.getSupportedCodecs().filter((e) => Be.includes(e));
  }
  /** Returns a list of audio codecs that this output format can contain. */
  getSupportedAudioCodecs() {
    return this.getSupportedCodecs().filter((e) => He.includes(e));
  }
  /** Returns a list of subtitle codecs that this output format can contain. */
  getSupportedSubtitleCodecs() {
    return this.getSupportedCodecs().filter((e) => Bt.includes(e));
  }
  /** @internal */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _codecUnsupportedHint(e) {
    return "";
  }
  /** @internal */
  _isFragmentedIsobmff() {
    return !1;
  }
  /** @internal */
  _withoutXingHeader() {
    return this;
  }
}
class Ns extends Qi {
  /** Internal constructor. */
  constructor(e = {}) {
    if (!e || typeof e != "object")
      throw new TypeError("options must be an object.");
    if (e.fastStart !== void 0 && ![!1, "in-memory", "reserve", "fragmented"].includes(e.fastStart))
      throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
    if (e.minimumFragmentDuration !== void 0 && (!wt(e.minimumFragmentDuration) || e.minimumFragmentDuration < 0))
      throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
    if (e.onFtyp !== void 0 && typeof e.onFtyp != "function")
      throw new TypeError("options.onFtyp, when provided, must be a function.");
    if (e.onMoov !== void 0 && typeof e.onMoov != "function")
      throw new TypeError("options.onMoov, when provided, must be a function.");
    if (e.onMdat !== void 0 && typeof e.onMdat != "function")
      throw new TypeError("options.onMdat, when provided, must be a function.");
    if (e.onMoof !== void 0 && typeof e.onMoof != "function")
      throw new TypeError("options.onMoof, when provided, must be a function.");
    if (e.metadataFormat !== void 0 && !["mdir", "mdta", "udta", "auto"].includes(e.metadataFormat))
      throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
    super(), this._options = e;
  }
  getSupportedTrackCounts() {
    return {
      video: { min: 0, max: 4294967295 },
      audio: { min: 0, max: 4294967295 },
      subtitle: { min: 0, max: 4294967295 },
      total: { min: 0, max: 4294967295 }
    };
  }
  get supportsVideoTransformationMetadata() {
    return !0;
  }
  get supportsTimestampedMediaData() {
    return !0;
  }
  get negativeTimestampSupport() {
    return "full";
  }
  get requiresMaximumPacketCount() {
    return this._options.fastStart === "reserve";
  }
  /** @internal */
  _createMuxer(e) {
    return new jh(e, this);
  }
  /** @internal */
  _isFragmentedIsobmff() {
    return this._options.fastStart === "fragmented";
  }
}
class Gc extends Ns {
  /** Creates a new {@link Mp4OutputFormat} configured with the specified `options`. */
  constructor(e) {
    super(e);
  }
  /** @internal */
  get _name() {
    return "MP4";
  }
  get fileExtension() {
    return ".mp4";
  }
  get mimeType() {
    return "video/mp4";
  }
  getSupportedCodecs() {
    return [
      ...Be,
      ...Kt,
      // These are supported via ISO/IEC 23003-5:
      "pcm-s16",
      "pcm-s16be",
      "pcm-s24",
      "pcm-s24be",
      "pcm-s32",
      "pcm-s32be",
      "pcm-f32",
      "pcm-f32be",
      "pcm-f64",
      "pcm-f64be",
      ...Bt
    ];
  }
  /** @internal */
  _codecUnsupportedHint(e) {
    return new Xc().getSupportedCodecs().includes(e) ? " Switching to MOV will grant support for this codec." : "";
  }
}
class Ga extends Ns {
  /** Creates a new {@link CmafOutputFormat} configured with the specified `options`. */
  constructor(e) {
    super(e);
  }
  /** @internal */
  get _name() {
    return "CMAF";
  }
  get fileExtension() {
    return ".m4s";
  }
  get mimeType() {
    return "video/mp4";
  }
  getSupportedCodecs() {
    return [
      ...Be,
      ...Kt,
      // These are supported via ISO/IEC 23003-5:
      "pcm-s16",
      "pcm-s16be",
      "pcm-s24",
      "pcm-s24be",
      "pcm-s32",
      "pcm-s32be",
      "pcm-f32",
      "pcm-f32be",
      "pcm-f64",
      "pcm-f64be",
      ...Bt
    ];
  }
}
class Xc extends Ns {
  /** Creates a new {@link MovOutputFormat} configured with the specified `options`. */
  constructor(e) {
    super(e);
  }
  /** @internal */
  get _name() {
    return "MOV";
  }
  get fileExtension() {
    return ".mov";
  }
  get mimeType() {
    return "video/quicktime";
  }
  getSupportedCodecs() {
    return [
      ...Be,
      ...He
    ];
  }
  /** @internal */
  _codecUnsupportedHint(e) {
    return new Gc().getSupportedCodecs().includes(e) ? " Switching to MP4 will grant support for this codec." : "";
  }
}
class Xa extends Qi {
  /** Creates a new {@link MkvOutputFormat} configured with the specified `options`. */
  constructor(e = {}) {
    if (!e || typeof e != "object")
      throw new TypeError("options must be an object.");
    if (e.appendOnly !== void 0 && typeof e.appendOnly != "boolean")
      throw new TypeError("options.appendOnly, when provided, must be a boolean.");
    if (e.minimumClusterDuration !== void 0 && (!wt(e.minimumClusterDuration) || e.minimumClusterDuration < 0))
      throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
    if (e.onEbmlHeader !== void 0 && typeof e.onEbmlHeader != "function")
      throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
    if (e.onSegmentHeader !== void 0 && typeof e.onSegmentHeader != "function")
      throw new TypeError("options.onSegmentHeader, when provided, must be a function.");
    if (e.onCluster !== void 0 && typeof e.onCluster != "function")
      throw new TypeError("options.onCluster, when provided, must be a function.");
    super(), this._options = e;
  }
  /** @internal */
  _createMuxer(e) {
    return new Xh(e, this);
  }
  /** @internal */
  get _name() {
    return "Matroska";
  }
  getSupportedTrackCounts() {
    return {
      video: { min: 0, max: 127 },
      audio: { min: 0, max: 127 },
      subtitle: { min: 0, max: 127 },
      total: { min: 0, max: 127 }
    };
  }
  get fileExtension() {
    return ".mkv";
  }
  get mimeType() {
    return "video/x-matroska";
  }
  getSupportedCodecs() {
    return [
      ...Be,
      ...Kt,
      ...Te.filter((e) => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(e)),
      ...Bt
    ];
  }
  get supportsVideoTransformationMetadata() {
    return !1;
  }
  get supportsTimestampedMediaData() {
    return !0;
  }
  get negativeTimestampSupport() {
    return "prefer-non-negative";
  }
}
class Ut extends Xa {
  /** Creates a new {@link WebMOutputFormat} configured with the specified `options`. */
  constructor(e) {
    super(e);
  }
  getSupportedCodecs() {
    return [
      ...Be.filter((e) => ["vp8", "vp9", "av1"].includes(e)),
      ...He.filter((e) => ["opus", "vorbis"].includes(e)),
      ...Bt
    ];
  }
  /** @internal */
  get _name() {
    return "WebM";
  }
  get fileExtension() {
    return ".webm";
  }
  get mimeType() {
    return "video/webm";
  }
  /** @internal */
  _codecUnsupportedHint(e) {
    return new Xa().getSupportedCodecs().includes(e) ? " Switching to MKV will grant support for this codec." : "";
  }
}
class Yh extends Qi {
  _createMuxer(e) {
    return new Pf(e);
  }
  get _name() {
    return "Null";
  }
  getSupportedTrackCounts() {
    return {
      video: { min: 0, max: 1 / 0 },
      audio: { min: 0, max: 1 / 0 },
      subtitle: { min: 0, max: 1 / 0 },
      total: { min: 0, max: 1 / 0 }
    };
  }
  get fileExtension() {
    return "";
  }
  get mimeType() {
    return "application/x-black-hole";
  }
  getSupportedCodecs() {
    return [
      ...Be,
      ...He,
      ...Bt
    ];
  }
  get supportsVideoTransformationMetadata() {
    return !0;
  }
  get supportsTimestampedMediaData() {
    return !0;
  }
  get negativeTimestampSupport() {
    return "full";
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const Ya = ["video", "audio", "subtitle"];
class ai {
  /** @internal */
  constructor(e, t, i, n, a) {
    this.id = e, this.output = t, this.type = i, this.source = n, this.metadata = a;
  }
  /** Returns true if and only if this track is a video track. */
  isVideoTrack() {
    return this.type === "video";
  }
  /** Returns true if and only if this track is an audio track. */
  isAudioTrack() {
    return this.type === "audio";
  }
  /** Returns true if and only if this track is a subtitle track. */
  isSubtitleTrack() {
    return this.type === "subtitle";
  }
  /**
   * Returns true if and only if this track can be paired with the given other track. Pairability can be set using
   * the {@link BaseTrackMetadata.group} option.
   */
  canBePairedWith(e) {
    if (!(e instanceof ai))
      throw new TypeError("other must be an OutputTrack.");
    if (this === e)
      return !1;
    const t = Ks(this.metadata.group), i = Ks(e.metadata.group);
    for (const n of t)
      if (this.type !== e.type && i.some((o) => n === o) || i.some((o) => n._pairedGroups.has(o)))
        return !0;
    return !1;
  }
}
class Zh extends ai {
  /** @internal */
  constructor(e, t, i, n) {
    super(e, t, "video", i, n);
  }
}
class Jh extends ai {
  /** @internal */
  constructor(e, t, i, n) {
    super(e, t, "audio", i, n);
  }
}
class em extends ai {
  /** @internal */
  constructor(e, t, i, n) {
    super(e, t, "subtitle", i, n);
  }
}
class Je {
  /** Creates a new {@link OutputTrackGroup}. */
  constructor() {
    this._pairedGroups = /* @__PURE__ */ new Set();
  }
  /**
   * Marks this group as being pairable with another group, symmetrically. Output tracks where each track is assigned
   * to one half of a group pairing are then considered pairable.
   *
   * You cannot pair a group with itself.
   */
  pairWith(e) {
    if (!(e instanceof Je))
      throw new TypeError("other must be an OutputTrackGroup.");
    if (this === e)
      throw new TypeError("Cannot pair a group with itself.");
    this._pairedGroups.add(e), e._pairedGroups.add(this);
  }
}
const Pn = (r) => {
  if (!r || typeof r != "object")
    throw new TypeError("metadata must be an object.");
  if (r.languageCode !== void 0 && !Wr(r.languageCode))
    throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
  if (r.name !== void 0 && typeof r.name != "string")
    throw new TypeError("metadata.name, when provided, must be a string.");
  if (r.disposition !== void 0 && Sl(r.disposition), r.maximumPacketCount !== void 0 && (!Number.isInteger(r.maximumPacketCount) || r.maximumPacketCount < 0))
    throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
  if (r.bitrate !== void 0 && (!Number.isFinite(r.bitrate) || r.bitrate < 0))
    throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
  if (r.averageBitrate !== void 0 && (!Number.isFinite(r.averageBitrate) || r.averageBitrate < 0))
    throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
  if (r.group !== void 0 && !(r.group instanceof Je) && (!Array.isArray(r.group) || r.group.some((e) => !(e instanceof Je))))
    throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.");
};
class es extends Zr {
  /**
   * The target to which the root file will be written. Throws when using {@link PathedTarget} with an async callback;
   * prefer the `'target'` event for those cases.
   */
  get target() {
    const e = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
    if (this._rootTargetPromise)
      throw new TypeError(e);
    const t = this._getRootTarget();
    if (M(t))
      throw t.catch(() => {
      }), new TypeError(e);
    return t;
  }
  /**
   * Creates a new instance of {@link Output} which can then be used to create a new media file according to the
   * specified {@link OutputOptions}.
   */
  constructor(e) {
    if (super(), this.state = "pending", this.defaultTrackGroup = new Je(), this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = /* @__PURE__ */ new Set(), this._targetsClosed = !1, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._canceled = ae(), this._finalizePromise = null, this._mutex = new Gr(), this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !e || typeof e != "object")
      throw new TypeError("options must be an object.");
    if (!(e.format instanceof Qi))
      throw new TypeError("options.format must be an OutputFormat.");
    if (!(e.target instanceof Ue || e.target instanceof Cn))
      throw new TypeError("options.target must be a Target or a PathedTarget.");
    if (e.target instanceof Ue && this._rememberTarget(e.target), e.initTarget !== void 0 && !(e.initTarget instanceof Ue) && typeof e.initTarget != "function")
      throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
    if (e.onFinalize !== void 0 && typeof e.onFinalize != "function")
      throw new TypeError("options.onFinalize, when provided, must be a function.");
    this.format = e.format, this._target = e.target, this._onFinalize = e.onFinalize ?? null, this._initTarget = e.initTarget ?? null, this._initTarget instanceof Ue && this._rememberTarget(this._initTarget), this._muxer = e.format._createMuxer(this);
  }
  /** @internal */
  _getTargetValidated(e) {
    y(this._target instanceof Cn);
    const t = this._target.getTarget(e), i = (n) => {
      if (!(n instanceof Ue))
        throw new TypeError("getTarget must return a Target.");
      return n;
    };
    return M(t) ? t.then(i) : i(t);
  }
  /** @internal */
  async _getTarget(e) {
    y(this._target instanceof Cn);
    const t = await this._getTargetValidated(e);
    if (this._emit("target", { target: t, request: e, isRoot: e.isRoot }), this._targetsClosed)
      throw await t._close(), new Error(this.state === "canceled" ? "Output has been canceled." : "Output has already been finalized.");
    return this._rememberTarget(t), t;
  }
  /** @internal */
  _rememberTarget(e) {
    this._unfinalizedTargets.add(e), e.on("finalized", () => this._unfinalizedTargets.delete(e), { once: !0 });
  }
  /** @internal */
  async _getInitTarget() {
    if (y(this._initTarget !== null), this._initTarget instanceof Ue)
      return this._initTarget;
    const e = await this._initTarget();
    if (!(e instanceof Ue))
      throw new TypeError("initTarget must return or resolve to a Target.");
    return this._targetsClosed ? await e._close() : this._rememberTarget(e), e;
  }
  /** @internal */
  _hasInitTarget() {
    return this._initTarget !== null;
  }
  /** @internal */
  _getRootTarget() {
    if (this._rootTarget)
      return this._rootTarget;
    if (this._rootTargetPromise)
      return this._rootTargetPromise;
    if (this._target instanceof Ue)
      return this._emit("target", { target: this._target, request: null, isRoot: !0 }), this._rootTarget = this._target, this._target;
    const e = {
      path: this._target.rootPath,
      isRoot: !0,
      mimeType: this.format.mimeType
    }, t = this._getTargetValidated(e), i = (n) => (this._targetsClosed ? n._close().catch(() => {
    }) : this._rememberTarget(n), this._emit("target", { target: n, request: e, isRoot: !0 }), this._rootTarget = n, n);
    return M(t) ? this._rootTargetPromise = t.then(i) : i(t);
  }
  /** @internal */
  _getRootWriter(e) {
    return this._rootWriterPromise ??= (async () => {
      const t = await this._getRootTarget(), i = new Jn(t, typeof e == "boolean" ? e : e(t));
      return i.start(), i;
    })();
  }
  /** Adds a video track to the output with the given source. Can only be called before the output is started. */
  addVideoTrack(e, t = {}) {
    if (!(e instanceof Bs))
      throw new TypeError("source must be a VideoSource.");
    if (Pn(t), t.rotation !== void 0 && ![0, 90, 180, 270].includes(t.rotation))
      throw new TypeError(`Invalid video rotation: ${t.rotation}. Has to be 0, 90, 180 or 270.`);
    if (t.flip !== void 0 && typeof t.flip != "boolean")
      throw new TypeError("metadata.flip, when provided, must be a boolean.");
    if (t.transformationMatrix !== void 0 && (!Array.isArray(t.transformationMatrix) || t.transformationMatrix.length !== 9 || !t.transformationMatrix.every((n) => Number.isFinite(n))))
      throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
    if (t.frameRate !== void 0 && (!Number.isFinite(t.frameRate) || t.frameRate <= 0))
      throw new TypeError(`Invalid video frame rate: ${t.frameRate}. Must be a positive number.`);
    if (t.hasOnlyKeyPackets !== void 0 && typeof t.hasOnlyKeyPackets != "boolean")
      throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
    if (t.canBeTransparent !== void 0 && typeof t.canBeTransparent != "boolean")
      throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
    if (t.decoderConfig !== void 0 && Rs({ decoderConfig: t.decoderConfig }, e._codec), t.primingPacket !== void 0) {
      if (!(t.primingPacket instanceof de))
        throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
      if (t.decoderConfig === void 0)
        throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.");
    }
    const i = { ...t };
    return i.group ??= this.defaultTrackGroup, this._addTrack(new Zh(this.tracks.length + 1, this, e, i));
  }
  /** Adds an audio track to the output with the given source. Can only be called before the output is started. */
  addAudioTrack(e, t = {}) {
    if (!(e instanceof Fs))
      throw new TypeError("source must be an AudioSource.");
    if (Pn(t), t.decoderConfig !== void 0 && Ms({ decoderConfig: t.decoderConfig }, e._codec), t.primingPacket !== void 0) {
      if (!(t.primingPacket instanceof de))
        throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
      if (t.decoderConfig === void 0)
        throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.");
    }
    const i = { ...t };
    return i.group ??= this.defaultTrackGroup, this._addTrack(new Jh(this.tracks.length + 1, this, e, i));
  }
  /** Adds a subtitle track to the output with the given source. Can only be called before the output is started. */
  addSubtitleTrack(e, t = {}) {
    if (!(e instanceof ff))
      throw new TypeError("source must be a SubtitleSource.");
    Pn(t);
    const i = { ...t };
    return i.group ??= this.defaultTrackGroup, this._addTrack(new em(this.tracks.length + 1, this, e, i));
  }
  /**
   * Sets descriptive metadata tags about the media file, such as title, author, date, or cover art. When called
   * multiple times, only the metadata from the last call will be used.
   *
   * Can only be called before the output is started.
   */
  setMetadataTags(e) {
    if (Mn(e), this.state !== "pending")
      throw new Error("Cannot set metadata tags after output has been started or canceled.");
    this._metadataTags = e;
  }
  /** @internal */
  _addTrack(e) {
    if (this.state !== "pending")
      throw new Error("Cannot add track after output has been started or canceled.");
    if (e.source._connectedTrack)
      throw new Error("Source is already used for a track.");
    const t = this.format.getSupportedTrackCounts(), i = this.tracks.reduce((s, o) => s + (o.type === e.type ? 1 : 0), 0), n = t[e.type].max;
    if (i === n)
      throw new Error(n === 0 ? `${this.format._name} does not support ${e.type} tracks.` : `${this.format._name} does not support more than ${n} ${e.type} track${n === 1 ? "" : "s"}.`);
    const a = t.total.max;
    if (this.tracks.length === a)
      throw new Error(`${this.format._name} does not support more than ${a} track${a === 1 ? "" : "s"} in total.`);
    if (e.isVideoTrack()) {
      const s = this.format.getSupportedVideoCodecs();
      if (s.length === 0)
        throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(e.source._codec));
      if (!s.includes(e.source._codec))
        throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${s.map((o) => `'${o}'`).join(", ")}.` + this.format._codecUnsupportedHint(e.source._codec));
    } else if (e.isAudioTrack()) {
      const s = this.format.getSupportedAudioCodecs();
      if (s.length === 0)
        throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(e.source._codec));
      if (!s.includes(e.source._codec))
        throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${s.map((o) => `'${o}'`).join(", ")}.` + this.format._codecUnsupportedHint(e.source._codec));
    } else if (e.isSubtitleTrack()) {
      const s = this.format.getSupportedSubtitleCodecs();
      if (s.length === 0)
        throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(e.source._codec));
      if (!s.includes(e.source._codec))
        throw new Error(`Codec '${e.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${s.map((o) => `'${o}'`).join(", ")}.` + this.format._codecUnsupportedHint(e.source._codec));
    }
    return this.tracks.push(e), e.source._connectedTrack = e, e;
  }
  /**
   * Whether the output has enough tracks (of the correct type) to be started, based on the requirements of the output
   * format.
   */
  hasEnoughTracks() {
    const e = this.format.getSupportedTrackCounts();
    for (const i of Ya) {
      const n = this.tracks.reduce((s, o) => s + (o.type === i ? 1 : 0), 0), a = e[i].min;
      if (n < a)
        return !1;
    }
    const t = e.total.min;
    return !(this.tracks.length < t);
  }
  /**
   * Starts the creation of the output file. This method should be called after all tracks have been added. Only after
   * the output has started can media samples be added to the tracks.
   *
   * @returns A promise that resolves when the output has successfully started and is ready to receive media samples.
   */
  async start() {
    const e = this.format.getSupportedTrackCounts();
    for (const i of Ya) {
      const n = this.tracks.reduce((s, o) => s + (o.type === i ? 1 : 0), 0), a = e[i].min;
      if (n < a)
        throw new Error(a === e[i].max ? `${this.format._name} requires exactly ${a} ${i} track${a === 1 ? "" : "s"}.` : `${this.format._name} requires at least ${a} ${i} track${a === 1 ? "" : "s"}.`);
    }
    const t = e.total.min;
    if (this.tracks.length < t)
      throw new Error(t === e.total.max ? `${this.format._name} requires exactly ${t} track${t === 1 ? "" : "s"}.` : `${this.format._name} requires at least ${t} track${t === 1 ? "" : "s"}.`);
    if (this._cancelPromise || this.state === "canceled")
      throw new Error("Output has been canceled.");
    return this._startPromise ? (N._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
      this.state = "started";
      const i = this._mutex.acquire();
      try {
        try {
          await this._muxer.start();
          const n = this.tracks.map((a) => a.source._start());
          await Promise.all(n);
        } finally {
          (await i)();
        }
      } catch (n) {
        throw await this.cancel(), n;
      }
    })();
  }
  /**
   * Resolves with the full MIME type of the output file, including track codecs.
   *
   * The returned promise will resolve only once the precise codec strings of all tracks are known. If the output is
   * canceled before that, the promise rejects.
   */
  getMimeType() {
    return Promise.race([
      this._muxer.getMimeType(),
      this._canceled.promise.then(() => {
        throw new Error("Output has been canceled.");
      })
    ]);
  }
  /**
   * Cancels the creation of the output file, releasing internal resources like encoders and preventing further
   * samples from being added.
   *
   * @returns A promise that resolves once all internal resources have been released.
   */
  async cancel() {
    if (this._cancelPromise || this.state === "canceled")
      return this._cancelPromise ?? void 0;
    if (this.state === "finalized") {
      N._warn("Output has already been finalized.");
      return;
    } else if (this._finalizePromise)
      return this._finalizePromise.catch(() => {
      });
    return this._cancelPromise = (async () => {
      const e = await this._mutex.acquire();
      try {
        this.state = "canceled", this._canceled.resolve();
        const t = this.tracks.map((i) => i.source._flushOrWaitForOngoingClose(!0).catch(() => {
        }));
        await Promise.all(t), this._targetsClosed = !0, await Promise.all([...this._unfinalizedTargets].map((i) => i._close().catch(() => {
        }))), this._unfinalizedTargets.clear();
      } finally {
        e();
      }
    })();
  }
  /**
   * Finalizes the output file. This method must be called after all media samples across all tracks have been added.
   * Once the Promise returned by this method completes, the output file is ready.
   */
  async finalize() {
    if (this.state === "pending")
      throw new Error("Cannot finalize before starting.");
    if (this._cancelPromise || this.state === "canceled")
      throw new Error("Cannot finalize after canceling.");
    return this._finalizePromise ? (N._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
      const e = await this._mutex.acquire();
      try {
        this.state = "finalizing";
        const t = this.tracks.map((i) => i.source._flushOrWaitForOngoingClose(!1));
        if (await Promise.all(t), await this._muxer.finalize(), this._rootWriterPromise) {
          const i = await this._rootWriterPromise;
          i.finalized || (await i.flush(), await i.finalize());
        }
        this._onFinalize && await this._onFinalize(), this.state = "finalized";
      } catch (t) {
        throw this.state = "canceled", this._canceled.resolve(), t;
      } finally {
        this._targetsClosed = !0, await Promise.all([...this._unfinalizedTargets].map((t) => t._close().catch(() => {
        }))), this._unfinalizedTargets.clear(), e();
      }
    })();
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
var Pr = function(r, e, t) {
  if (e != null) {
    if (typeof e != "object" && typeof e != "function") throw new TypeError("Object expected.");
    var i, n;
    if (t) {
      if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
      i = e[Symbol.asyncDispose];
    }
    if (i === void 0) {
      if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
      i = e[Symbol.dispose], t && (n = i);
    }
    if (typeof i != "function") throw new TypeError("Object not disposable.");
    n && (i = function() {
      try {
        n.call(this);
      } catch (a) {
        return Promise.reject(a);
      }
    }), r.stack.push({ value: e, dispose: i, async: t });
  } else t && r.stack.push({ async: !0 });
  return e;
}, fi = /* @__PURE__ */ (function(r) {
  return function(e) {
    function t(s) {
      e.error = e.hasError ? new r(s, e.error, "An error was suppressed during disposal.") : s, e.hasError = !0;
    }
    var i, n = 0;
    function a() {
      for (; i = e.stack.pop(); )
        try {
          if (!i.async && n === 1) return n = 0, e.stack.push(i), Promise.resolve().then(a);
          if (i.dispose) {
            var s = i.dispose.call(i.value);
            if (i.async) return n |= 2, Promise.resolve(s).then(a, function(o) {
              return t(o), a();
            });
          } else n |= 1;
        } catch (o) {
          t(o);
        }
      if (n === 1) return e.hasError ? Promise.reject(e.error) : Promise.resolve();
      if (e.hasError) throw e.error;
    }
    return a();
  };
})(typeof SuppressedError == "function" ? SuppressedError : function(r, e, t) {
  var i = new Error(t);
  return i.name = "SuppressedError", i.error = r, i.suppressed = e, i;
});
const hi = (r) => {
  if (!r || typeof r != "object")
    throw new TypeError("options.video, when provided, must be an object.");
  if (r?.discard !== void 0 && typeof r.discard != "boolean")
    throw new TypeError("options.video.discard, when provided, must be a boolean.");
  if (r?.forceTranscode !== void 0 && typeof r.forceTranscode != "boolean")
    throw new TypeError("options.video.forceTranscode, when provided, must be a boolean.");
  if (r?.codec !== void 0 && !Be.includes(r.codec))
    throw new TypeError(`options.video.codec, when provided, must be one of: ${Be.join(", ")}.`);
  const e = r?.bitrate;
  if (r?.quality !== void 0 && !(r.quality instanceof ke))
    throw new TypeError("options.video.quality, when provided, must be a Quality.");
  if (r?.quality !== void 0 && e !== void 0)
    throw new TypeError("options.video.quality and options.video.bitrate cannot both be provided.");
  if (e !== void 0 && !(e instanceof ke) && (!Number.isInteger(e) || e <= 0))
    throw new TypeError("options.video.bitrate, when provided, must be a positive integer or a quality.");
  if (r?.width !== void 0 && (!Number.isInteger(r.width) || r.width <= 0))
    throw new TypeError("options.video.width, when provided, must be a positive integer.");
  if (r?.height !== void 0 && (!Number.isInteger(r.height) || r.height <= 0))
    throw new TypeError("options.video.height, when provided, must be a positive integer.");
  if (r?.fit !== void 0 && !["fill", "contain", "cover"].includes(r.fit))
    throw new TypeError("options.video.fit, when provided, must be one of 'fill', 'contain', or 'cover'.");
  if (r?.width !== void 0 && r.height !== void 0 && r.fit === void 0)
    throw new TypeError("When both options.video.width and options.video.height are provided, options.video.fit must also be provided.");
  if (r?.rotate !== void 0 && ![0, 90, 180, 270].includes(r.rotate))
    throw new TypeError("options.video.rotate, when provided, must be 0, 90, 180 or 270.");
  if (r?.flip !== void 0 && typeof r.flip != "boolean")
    throw new TypeError("options.video.flip, when provided, must be a boolean.");
  if (r?.allowTransformationMetadata !== void 0 && typeof r.allowTransformationMetadata != "boolean")
    throw new TypeError("options.video.allowTransformationMetadata, when provided, must be a boolean.");
  if (r?.allowRotationMetadata !== void 0 && typeof r.allowRotationMetadata != "boolean")
    throw new TypeError("options.video.allowRotationMetadata, when provided, must be a boolean.");
  if (r?.crop !== void 0 && xi(r.crop, "options.video."), r?.frameRate !== void 0 && (!Number.isFinite(r.frameRate) || r.frameRate <= 0))
    throw new TypeError("options.video.frameRate, when provided, must be a finite positive number.");
  if (r?.alpha !== void 0 && !["discard", "keep"].includes(r.alpha))
    throw new TypeError("options.video.alpha, when provided, must be either 'discard' or 'keep'.");
  if (r?.keyFrameInterval !== void 0 && (!Number.isFinite(r.keyFrameInterval) || r.keyFrameInterval < 0))
    throw new TypeError("options.video.keyFrameInterval, when provided, must be a non-negative number.");
  if (r?.process !== void 0 && typeof r.process != "function")
    throw new TypeError("options.video.process, when provided, must be a function.");
  if (r?.processedWidth !== void 0 && (!Number.isInteger(r.processedWidth) || r.processedWidth <= 0))
    throw new TypeError("options.video.processedWidth, when provided, must be a positive integer.");
  if (r?.processedHeight !== void 0 && (!Number.isInteger(r.processedHeight) || r.processedHeight <= 0))
    throw new TypeError("options.video.processedHeight, when provided, must be a positive integer.");
  if (r?.hardwareAcceleration !== void 0 && !["no-preference", "prefer-hardware", "prefer-software"].includes(r.hardwareAcceleration))
    throw new TypeError("options.video.hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
  if (r?.group !== void 0 && !(r.group instanceof Je || Array.isArray(r.group) && r.group.every((t) => t instanceof Je)))
    throw new TypeError("options.video.group, when provided, must be an OutputTrackGroup or an array of OutputTrackGroups.");
  if (r?.maximumPacketCount !== void 0 && (!Number.isInteger(r.maximumPacketCount) || r.maximumPacketCount < 0))
    throw new TypeError("options.video.maximumPacketCount, when provided, must be a non-negative integer.");
}, mi = (r) => {
  if (!r || typeof r != "object")
    throw new TypeError("options.audio, when provided, must be an object.");
  if (r?.discard !== void 0 && typeof r.discard != "boolean")
    throw new TypeError("options.audio.discard, when provided, must be a boolean.");
  if (r?.forceTranscode !== void 0 && typeof r.forceTranscode != "boolean")
    throw new TypeError("options.audio.forceTranscode, when provided, must be a boolean.");
  if (r?.codec !== void 0 && !He.includes(r.codec))
    throw new TypeError(`options.audio.codec, when provided, must be one of: ${He.join(", ")}.`);
  const e = r?.bitrate;
  if (r?.quality !== void 0 && !(r.quality instanceof ke))
    throw new TypeError("options.audio.quality, when provided, must be a Quality.");
  if (r?.quality !== void 0 && e !== void 0)
    throw new TypeError("options.audio.quality and options.audio.bitrate cannot both be provided.");
  if (e !== void 0 && !(e instanceof ke) && (!Number.isInteger(e) || e <= 0))
    throw new TypeError("options.audio.bitrate, when provided, must be a positive integer or a quality.");
  if (r?.numberOfChannels !== void 0 && (!Number.isInteger(r.numberOfChannels) || r.numberOfChannels <= 0))
    throw new TypeError("options.audio.numberOfChannels, when provided, must be a positive integer.");
  if (r?.sampleRate !== void 0 && (!Number.isInteger(r.sampleRate) || r.sampleRate <= 0))
    throw new TypeError("options.audio.sampleRate, when provided, must be a positive integer.");
  if (r?.sampleFormat !== void 0 && !["u8", "s16", "s32", "f32"].includes(r.sampleFormat))
    throw new TypeError("options.audio.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
  if (r?.process !== void 0 && typeof r.process != "function")
    throw new TypeError("options.audio.process, when provided, must be a function.");
  if (r?.processedNumberOfChannels !== void 0 && (!Number.isInteger(r.processedNumberOfChannels) || r.processedNumberOfChannels <= 0))
    throw new TypeError("options.audio.processedNumberOfChannels, when provided, must be a positive integer.");
  if (r?.processedSampleRate !== void 0 && (!Number.isInteger(r.processedSampleRate) || r.processedSampleRate <= 0))
    throw new TypeError("options.audio.processedSampleRate, when provided, must be a positive integer.");
  if (r?.group !== void 0 && !(r.group instanceof Je || Array.isArray(r.group) && r.group.every((t) => t instanceof Je)))
    throw new TypeError("options.audio.group, when provided, must be an OutputTrackGroup or an array of OutputTrackGroups.");
  if (r?.maximumPacketCount !== void 0 && (!Number.isInteger(r.maximumPacketCount) || r.maximumPacketCount < 0))
    throw new TypeError("options.audio.maximumPacketCount, when provided, must be a non-negative integer.");
}, _n = 2, En = 48e3, tm = 256;
class Us {
  /**
   * The current state of the conversion.
   *
   * - `'idle'`: The conversion is not currently executing and isn't done; `execute` can be called.
   * - `'executing'`: A call to `execute` is currently running.
   * - `'canceled'`: The conversion has been canceled and can no longer be executed.
   * - `'done'`: The conversion has run to completion. Subsequent calls to `execute` do nothing.
   */
  get state() {
    return this._state;
  }
  /** Initializes a new conversion process without starting the conversion. */
  static async init(e) {
    const t = new Us(e);
    return await t._init(), t;
  }
  /** Creates a new Conversion instance (duh). */
  constructor(e) {
    if (this._state = "idle", this._timestampOffset = 0, this._timestampOffsetAdjusted = !1, this._copyTimestampPossible = /* @__PURE__ */ new Map(), this._copyStartPackets = /* @__PURE__ */ new Map(), this._trackDurations = /* @__PURE__ */ new Map(), this._nextOutputTrackId = 0, this._outputTrackIds = [], this._outputOwnTrackGroups = [], this._trackPumps = [], this._composable = !1, this._executed = !1, this._executionUntil = 1 / 0, this._pauseRequested = !1, this._synchronizer = new rm(this), this._totalDuration = null, this._maxTimestamps = /* @__PURE__ */ new Map(), this.onProgress = void 0, this._computeProgress = !1, this._lastProgress = 0, this._lastProcessedTime = 0, this.isValid = !1, this.utilizedTracks = [], this.discardedTracks = [], !e || typeof e != "object")
      throw new TypeError("options must be an object.");
    if (!(e.input instanceof Ni))
      throw new TypeError("options.input must be an Input.");
    if (!(e.output instanceof es))
      throw new TypeError("options.output must be an Output.");
    if (e.tracks !== void 0 && e.tracks !== "all" && e.tracks !== "primary")
      throw new TypeError("options.tracks, when provided, must be either 'all' or 'primary'.");
    if (e.composable !== void 0 && typeof e.composable != "boolean")
      throw new TypeError("options.composable, when provided, must be a boolean.");
    if (e.copy !== void 0 && e.copy !== !1) {
      if (!e.copy || typeof e.copy != "object")
        throw new TypeError("options.copy, when provided, must be an object or false.");
      if (e.copy.mode !== void 0 && !["forced", "preferred"].includes(e.copy.mode))
        throw new TypeError("options.copy.mode, when provided, must be 'forced' or 'preferred'.");
      if (e.copy.shiftTolerance !== void 0 && (!wt(e.copy.shiftTolerance) || e.copy.shiftTolerance < 0))
        throw new TypeError("options.copy.shiftTolerance, when provided, must be a non-negative number.");
      if (e.copy.boundaryPolicy !== void 0 && !["expand", "shrink"].includes(e.copy.boundaryPolicy))
        throw new TypeError("options.copy.boundaryPolicy, when provided, must be 'expand' or 'shrink'.");
      if (e.copy.boundaryTolerance !== void 0 && (!wt(e.copy.boundaryTolerance) || e.copy.boundaryTolerance < 0))
        throw new TypeError("options.copy.boundaryTolerance, when provided, must be a non-negative number.");
    }
    const t = e.composable ?? !1;
    if (t) {
      if (e.tags !== void 0)
        throw new TypeError("options.tags cannot be set by a composable conversion; set metadata directly on the output instead.");
      if (e.output.state !== "pending")
        throw new TypeError("options.output must not have been started yet.");
    } else if (e.output.tracks.length > 0 || Object.keys(e.output._metadataTags).length > 0 || e.output.state !== "pending")
      throw new TypeError("options.output must be fresh: no tracks or metadata tags added and not started.");
    if (e.video !== void 0 && typeof e.video != "function")
      if (Array.isArray(e.video))
        for (const i of e.video)
          hi(i);
      else
        hi(e.video);
    if (e.audio !== void 0 && typeof e.audio != "function")
      if (Array.isArray(e.audio))
        for (const i of e.audio)
          mi(i);
      else
        mi(e.audio);
    if (e.trim !== void 0 && (!e.trim || typeof e.trim != "object"))
      throw new TypeError("options.trim, when provided, must be an object.");
    if (e.trim?.start !== void 0 && !Number.isFinite(e.trim.start))
      throw new TypeError("options.trim.start, when provided, must be a finite number.");
    if (e.trim?.end !== void 0 && !wt(e.trim.end))
      throw new TypeError("options.trim.end, when provided, must be a number.");
    if (e.trim?.start !== void 0 && e.trim.end !== void 0 && e.trim.start >= e.trim.end)
      throw new TypeError("options.trim.start must be less than options.trim.end.");
    if (e.tags !== void 0 && (typeof e.tags != "object" || !e.tags) && typeof e.tags != "function")
      throw new TypeError("options.tags, when provided, must be an object or a function.");
    if (typeof e.tags == "object" && Mn(e.tags), e.showWarnings !== void 0 && typeof e.showWarnings != "boolean")
      throw new TypeError("options.showWarnings, when provided, must be a boolean.");
    this._options = e, this._copyMode = e.copy === !1 ? !1 : e.copy?.mode ?? "preferred", this._copyTimestampShiftTolerance = e.copy === !1 ? 0 : e.copy?.shiftTolerance ?? 0, this._copyBoundaryPolicy = e.copy === !1 ? "expand" : e.copy?.boundaryPolicy ?? "expand", this._copyBoundaryTolerance = e.copy === !1 ? 1 / 0 : e.copy?.boundaryTolerance ?? 1 / 0, this._composable = t, this.input = e.input, this.output = e.output;
  }
  /** @internal */
  async _init() {
    const e = await this.input.getFormat();
    let t, i = this._options.tracks;
    if (i === void 0 && (i = e.name.includes("(HLS)") ? "primary" : "all"), i === "all")
      t = await this.input.getTracks();
    else if (i === "primary") {
      const o = await this.input.getPrimaryVideoTrack(), c = await this.input.getPrimaryAudioTrack();
      t = [o, c].filter((l) => l !== null);
    } else
      ye(i), y(!1);
    const n = this.output.format.getSupportedTrackCounts(), a = [], s = [];
    for (const o of t) {
      let c;
      if (o.isVideoTrack())
        if (this._options.video)
          if (typeof this._options.video == "function") {
            const d = await this._options.video(o, o.number) ?? {};
            if (Array.isArray(d))
              for (const f of d)
                hi(f);
            else
              hi(d);
            c = Array.isArray(d) ? d : [d];
          } else
            c = Array.isArray(this._options.video) ? this._options.video : [this._options.video];
        else
          c = [{}];
      else if (o.isAudioTrack())
        if (this._options.audio)
          if (typeof this._options.audio == "function") {
            const d = await this._options.audio(o, o.number) ?? {};
            if (Array.isArray(d))
              for (const f of d)
                mi(f);
            else
              mi(d);
            c = Array.isArray(d) ? d : [d];
          } else
            c = Array.isArray(this._options.audio) ? this._options.audio : [this._options.audio];
        else
          c = [{}];
      else
        y(!1);
      const l = c.filter((d) => d.discard);
      for (const d of l)
        this.discardedTracks.push({
          track: o,
          reason: "discarded_by_user",
          trackOptions: d
        });
      if (c.length === l.length) {
        c.length === 0 && this.discardedTracks.push({
          track: o,
          reason: "discarded_by_user",
          trackOptions: {}
        });
        continue;
      }
      const u = c.filter((d) => !d.discard);
      a.push(o), s.push(u);
    }
    this._options.trim?.start !== void 0 ? this._startTimestamp = this._options.trim.start : this._startTimestamp = Math.max(
      await this.input.getFirstTimestamp(a),
      // Samples can also have negative timestamps, but the meaning typically is "don't present me", so let's
      // cut those out by default.
      0
    ), this._endTimestamp = Math.max(this._options.trim?.end ?? 1 / 0, this._startTimestamp), this._timestampOffset = -this._startTimestamp;
    for (let o = 0; o < a.length; o++) {
      const c = a[o], l = s[o];
      for (const u of l) {
        if (this.output.tracks.length === n.total.max) {
          this.discardedTracks.push({
            track: c,
            reason: "max_track_count_reached",
            trackOptions: u
          });
          continue;
        }
        if (this.output.tracks.reduce((m, p) => m + (p.type === c.type ? 1 : 0), 0) === n[c.type].max) {
          this.discardedTracks.push({
            track: c,
            reason: "max_track_count_of_type_reached",
            trackOptions: u
          });
          continue;
        }
        const f = this._nextOutputTrackId++;
        c.isVideoTrack() ? await this._processVideoTrack(c, u, f) : c.isAudioTrack() ? await this._processAudioTrack(c, u, f) : y(!1);
      }
    }
    for (let o = 0; o < this.utilizedTracks.length - 1; o++)
      for (let c = o + 1; c < this.utilizedTracks.length; c++) {
        const l = this.utilizedTracks[o], u = this.utilizedTracks[c], d = this._outputOwnTrackGroups[o], f = this._outputOwnTrackGroups[c];
        y(d !== void 0), y(f !== void 0), d && f && l.canBePairedWith(u) && d.pairWith(f);
      }
    if (!this._composable) {
      const o = { ...await this.input.getMetadataTags() };
      delete o.creationTime;
      let c;
      if (this._options.tags) {
        const d = typeof this._options.tags == "function" ? await this._options.tags(o) : this._options.tags;
        Mn(d), c = d;
      } else
        c = o;
      const l = e.mimeType === this.output.format.mimeType;
      o.raw === c.raw && !l && delete c.raw, this.output.setMetadataTags(c);
    }
    if (this._composable ? this.isValid = !0 : this.isValid = this.output.hasEnoughTracks() && this.output.tracks.length > 0, this._options.showWarnings ?? !0) {
      const o = [], c = this.discardedTracks.filter((l) => l.reason !== "discarded_by_user");
      c.length > 0 && o.push("Some tracks had to be discarded from the conversion:", c), this.isValid || (o.length > 0 && o.push(`

`), o.push(this._getInvalidityExplanation().join(""))), o.length > 0 && N._warn(...o);
    }
  }
  /** @internal */
  _getInvalidityExplanation() {
    const e = [];
    if (this.discardedTracks.length === 0)
      e.push("Due to missing tracks, this conversion cannot be executed.");
    else {
      const t = this.discardedTracks.every((i) => i.reason === "discarded_by_user" || i.reason === "no_encodable_target_codec") && this.discardedTracks.some((i) => i.reason === "no_encodable_target_codec");
      if (e.push("Due to discarded tracks, this conversion cannot be executed."), t) {
        const i = [], n = [];
        for (const o of this.discardedTracks) {
          if (o.reason === "discarded_by_user")
            continue;
          let c;
          o.track.type === "video" ? c = this.output.format.getSupportedVideoCodecs() : o.track.type === "audio" ? c = this.output.format.getSupportedAudioCodecs() : c = this.output.format.getSupportedSubtitleCodecs();
          const l = o.trackOptions.codec;
          l && !c.includes(l) ? n.push(l) : i.push(...c.filter((u) => !l || u === l));
        }
        const a = [...new Set(i)], s = [...new Set(n)];
        s.length > 0 && e.push(`
Tracks were discarded because the output format cannot contain the requested codecs ${s.map((o) => `'${o}'`).join(", ")}.`), a.length === 1 ? e.push(`
Tracks were discarded because your environment is not able to encode '${a[0]}' with the provided parameters.`) : a.length > 1 && e.push(`
Tracks were discarded because your environment is not able to encode any of the codecs ${a.map((o) => `'${o}'`).join(", ")} with the provided parameters.`), a.includes("mp3") && e.push(`
The @mediabunny/mp3-encoder extension package provides support for encoding MP3.`), a.includes("aac") && e.push(`
The @mediabunny/aac-encoder extension package provides support for encoding AAC.`), (a.includes("ac3") || a.includes("eac3")) && e.push(`
The @mediabunny/ac3 extension package provides support for encoding and decoding AC-3/E-AC-3.`), a.includes("flac") && e.push(`
The @mediabunny/flac-encoder extension package provides support for encoding FLAC.`), a.includes("dts") && e.push(`
The @mediabunny/dts extension package provides support for encoding and decoding DTS.`), a.includes("truehd") && e.push(`
The @mediabunny/truehd extension package provides support for encoding and decoding TrueHD.`), a.length > 0 && typeof VideoEncoder > "u" && e.push(`
In server-side environments, the @mediabunny/server extension package provides support for encoding and decoding all common codecs.`);
      } else
        e.push(`
Check the discardedTracks field for more info.`);
    }
    return e;
  }
  /**
   * Executes the conversion process and resolves when the conversion is complete. When
   * {@link ConversionExecuteOptions.until} is provided, the conversion will be suspended once that output timestamp
   * is reached and can be resumed with another call to `execute`. An ongoing execution may also be suspended via
   * {@link ConversionExecuteOptions.pauseSignal}.
   *
   * Execution will throw if `isValid` is `false`.
   */
  async execute(e = {}) {
    if (!e || typeof e != "object")
      throw new TypeError("options must be an object.");
    if (e.until !== void 0 && (typeof e.until != "number" || Number.isNaN(e.until)))
      throw new TypeError("options.until, when provided, must be a number.");
    if (e.pauseSignal !== void 0 && !(e.pauseSignal instanceof AbortSignal))
      throw new TypeError("options.pauseSignal, when provided, must be an AbortSignal.");
    if (!this.isValid)
      throw new Error(`Cannot execute this conversion because its output configuration is invalid. Make sure to always check the isValid field before executing a conversion.
` + this._getInvalidityExplanation().join(""));
    if (this._state === "executing")
      throw new Error("Cannot call execute() while a previous call to execute() is still running.");
    if (this._state === "canceled")
      throw new vn();
    if (this._state === "done")
      return;
    if (this._composable && this.output.state === "pending")
      throw new Error("A composable conversion requires the output to be started. Call start() on the output before executing the conversion.");
    this._state = "executing", this._executionUntil = e.until ?? 1 / 0, this._pauseRequested = e.pauseSignal?.aborted ?? !1;
    const t = () => {
      this._state === "executing" && (this._pauseRequested = !0, this._synchronizer.resolveAll());
    };
    e.pauseSignal?.addEventListener("abort", t);
    for (const n of this._trackPumps)
      n.done || (n.resolvers = ae());
    try {
      if (this._executed)
        for (const n of this._trackPumps)
          n.wake?.();
      else {
        this._executed = !0;
        for (const n of this._outputTrackIds)
          this._synchronizer.declareTrack(n);
        if (this.onProgress) {
          const a = [...new Set(this.utilizedTracks)].map((o) => this._getTrackDuration(o)), s = Math.max(0, ...await Promise.all(a));
          this._computeProgress = !0, this._totalDuration = Math.min(s - this._startTimestamp, this._endTimestamp - this._startTimestamp);
          for (const o of this._outputTrackIds)
            this._maxTimestamps.set(o, 0);
          this.onProgress?.(0, 0);
        }
        this._composable || await this.output.start();
        for (const n of this._trackPumps)
          n.start();
      }
      await Promise.all(this._trackPumps.map((n) => n.resolvers.promise));
    } catch (n) {
      if (this._state !== "canceled")
        throw this.cancel().catch(() => {
        }), n;
    } finally {
      e.pauseSignal?.removeEventListener("abort", t);
    }
    if (this._state === "canceled")
      throw new vn();
    if (!this._trackPumps.every((n) => n.done)) {
      this._state = "idle";
      return;
    }
    if (!this._composable) {
      try {
        await this.output.finalize();
      } catch (n) {
        throw this._state = "canceled", n;
      }
      if (this._state === "canceled")
        throw new vn();
    }
    this._state = "done", this._computeProgress && this.onProgress?.(1, this._lastProcessedTime);
  }
  /**
   * Cancels the conversion process, causing any ongoing `execute` call to throw a `ConversionCanceledError`.
   * Does nothing if the conversion is already complete.
   */
  async cancel() {
    if (this._state !== "done") {
      if (this._state === "canceled") {
        N._warn("Conversion already canceled.");
        return;
      }
      this._state = "canceled";
      for (const e of this._trackPumps)
        e.wake?.();
      this._synchronizer.resolveAll(), this._composable || await this.output.cancel();
    }
  }
  /** @internal */
  async _processVideoTrack(e, t, i) {
    const n = await e.getCodec();
    if (!n) {
      this.discardedTracks.push({
        track: e,
        reason: "unknown_source_codec",
        trackOptions: t
      });
      return;
    }
    if (this.output.format.requiresMaximumPacketCount && t.maximumPacketCount === void 0 && this._endTimestamp === 1 / 0 && await e.isLive()) {
      this.discardedTracks.push({
        track: e,
        reason: "unknown_maximum_packet_count",
        trackOptions: t
      });
      return;
    }
    let a;
    const s = await e.getRotation(), o = await e.getFlip(), { rotation: c, flip: l } = io(s, o, t.rotate ?? 0, t.flip ?? !1);
    let u = c, d = l, f = t.rotate || t.flip ? null : await e.getTransformationMatrix();
    const m = this.output.format.supportsVideoTransformationMetadata && (t.allowTransformationMetadata ?? t.allowRotationMetadata ?? !0), p = await e.getSquarePixelWidth(), h = await e.getSquarePixelHeight(), [g, w] = c % 180 === 0 ? [p, h] : [h, p];
    let S = t.crop;
    S && (S = jn(S, g, w));
    const [x, C] = S ? [S.width, S.height] : [g, w];
    let b = x, k = C;
    const P = b / k;
    t.width !== void 0 && t.height === void 0 ? (b = Zt(t.width), k = Zt(Math.round(b / P))) : t.width === void 0 && t.height !== void 0 ? (k = Zt(t.height), b = Zt(Math.round(k * P))) : t.width !== void 0 && t.height !== void 0 && (b = Zt(t.width), k = Zt(t.height));
    let _ = this.output.format.getSupportedVideoCodecs();
    const E = t.alpha ?? "discard";
    let v = !this._copyMode || !!t.forceTranscode || !!t.frameRate || t.keyFrameInterval !== void 0 || t.process !== void 0 || t.quality !== void 0 || t.bitrate !== void 0 || !_.includes(n) || t.codec && t.codec !== n || b !== x || k !== C || c !== 0 && !m || l && !m || !!S, A = null;
    if (!v) {
      const X = new Et(e);
      let j = await X.getKeyPacket(this._startTimestamp, { verifyKeyPackets: !0 }) ?? await X.getFirstKeyPacket({ verifyKeyPackets: !0 });
      if (j && j.timestamp < this._startTimestamp && j.timestamp + j.duration <= this._startTimestamp && this._copyBoundaryPolicy === "shrink" && (j = await X.getNextKeyPacket(j, { verifyKeyPackets: !0 })), A = j, j) {
        const J = this._copyBoundaryPolicy === "shrink" ? Math.max(j.timestamp, this._startTimestamp) : j.timestamp;
        if ((this._copyBoundaryPolicy === "shrink" ? J - this._startTimestamp : Math.max(this._startTimestamp - J, 0)) > this._copyBoundaryTolerance)
          v = !0;
        else if (this.output.format.supportsTimestampedMediaData) {
          if (this.output.format.negativeTimestampSupport !== "full" && J < this._startTimestamp) {
            const fe = Math.min(this._startTimestamp - J, this._copyTimestampShiftTolerance);
            J + fe >= this._startTimestamp || this.output.format.negativeTimestampSupport === "prefer-non-negative" && this._copyMode === "forced" ? this._timestampOffset = Math.max(this._timestampOffset, -this._startTimestamp + fe) : v = !0;
          }
        } else if (this._timestampOffsetAdjusted)
          J + this._timestampOffset === 0 || (v = !0);
        else {
          const fe = me(this._startTimestamp - J, -this._copyTimestampShiftTolerance, this._copyTimestampShiftTolerance);
          J + fe === this._startTimestamp ? (this._timestampOffset = -this._startTimestamp + fe, this._timestampOffsetAdjusted = !0) : v = !0;
        }
      }
    }
    if (v && this._copyMode === "forced") {
      this.discardedTracks.push({
        track: e,
        reason: "cannot_copy",
        trackOptions: t
      });
      return;
    }
    if (v) {
      if (!await e.canDecode()) {
        this.discardedTracks.push({
          track: e,
          reason: "undecodable_source_codec",
          trackOptions: t
        });
        return;
      }
      t.codec && (_ = _.filter((Fe) => Fe === t.codec));
      const j = mr(t.quality, t.bitrate) ?? new ke("high"), J = await ic(_, {
        width: t.process && t.processedWidth ? t.processedWidth : b,
        height: t.process && t.processedHeight ? t.processedHeight : k,
        quality: j
      });
      if (!J) {
        this.discardedTracks.push({
          track: e,
          reason: "no_encodable_target_codec",
          trackOptions: t
        });
        return;
      }
      const Z = {
        codec: J,
        quality: j,
        keyFrameInterval: t.keyFrameInterval,
        sizeChangeBehavior: t.fit ?? "passThrough",
        alpha: E,
        hardwareAcceleration: t.hardwareAcceleration,
        transform: {}
      };
      y(Z.transform);
      let fe = b !== x || k !== C || c !== 0 && (!m || t.process !== void 0) || l && (!m || t.process !== void 0) || !!S || p !== await e.getCodedWidth() || h !== await e.getCodedHeight();
      if (!fe) {
        const Fe = { stack: [], error: void 0, hasError: !1 };
        try {
          const pe = new es({
            format: new Yh(),
            target: new Hh()
          }), Re = new Oa(Z);
          pe.addVideoTrack(Re), await pe.start();
          const Me = new Ea(e, { hardwareAcceleration: t.hardwareAcceleration }), ge = Pr(Fe, await Me.getSample(await e.getFirstTimestamp()), !1);
          if (ge)
            try {
              await Re.add(ge), ge.close(), await pe.finalize();
            } catch (ze) {
              N._warn("An error occurred when probing encoder support. Falling back to rerender path.", ze), pe.cancel(), fe = !0, Z.transform.force = !0;
            }
          else
            await pe.cancel();
        } catch (pe) {
          Fe.error = pe, Fe.hasError = !0;
        } finally {
          fi(Fe);
        }
      }
      t.frameRate && (Z.transform.frameRate = t.frameRate), t.process && (Z.transform.process = t.process), fe && (u = 0, d = !1, f = null, Z.transform.width = b, Z.transform.height = k, Z.transform.fit = t.fit ?? "fill", Z.transform.rotate = t.rotate, Z.transform.flip = t.flip, Z.transform.crop = S, Z.transform.alpha = E);
      let Ie = null;
      Z.onEncodedSample = (Fe) => {
        Ie = Fe.timestamp;
      };
      const je = new Oa(Z);
      a = je, this._registerTrackPump(async (Fe) => {
        const pe = new Ea(e, { hardwareAcceleration: t.hardwareAcceleration });
        for await (const Re of pe.samples(this._startTimestamp, this._endTimestamp)) {
          const Me = { stack: [], error: void 0, hasError: !1 };
          try {
            const ge = Pr(Me, Re, !1);
            if (this._state === "canceled")
              break;
            const ze = Math.max(this._startTimestamp, ge.timestamp), Xt = Math.min(this._endTimestamp, ge.timestamp + ge.duration);
            if (ze > Xt || ze === Xt && ge.duration > 0)
              continue;
            ge.setTimestamp(ze + this._timestampOffset), ge.setDuration(Xt - ze), this._updateProgress(i, ge.timestamp + ge.duration), await je.add(ge), ge.close(), Ie !== null && (this._synchronizer.shouldWait(i, Ie) && await this._synchronizer.wait(Ie), await this._checkpoint(Fe, Ie));
          } catch (ge) {
            Me.error = ge, Me.hasError = !0;
          } finally {
            fi(Me);
          }
        }
        je.close(), this._closeTrack(i);
      });
    } else {
      const X = new tf(n);
      a = X, this._registerTrackPump(async (j) => {
        const J = new Et(e), fe = { decoderConfig: await e.getDecoderConfig() ?? void 0 }, Ie = new Zn();
        let je = !1, Fe = !1;
        if (A)
          for await (const pe of J.packets(A, void 0, { verifyKeyPackets: !0 })) {
            if (this._state === "canceled")
              break;
            if (pe.timestamp >= this._endTimestamp) {
              if (this._copyBoundaryPolicy === "shrink")
                break;
              {
                let Xt = pe, Ws = !1;
                const Zc = 6;
                for (let Vs = 0; Vs < Zc; Vs++) {
                  const Gi = await J.getNextPacket(Xt, { metadataOnly: !0 });
                  if (!Gi)
                    break;
                  if (Gi.timestamp < this._endTimestamp) {
                    Ws = !0;
                    break;
                  }
                  Xt = Gi;
                }
                if (!Ws)
                  break;
              }
            }
            if (pe.timestamp < A.timestamp)
              continue;
            let Re = pe.timestamp, Me = pe.timestamp + pe.duration;
            if (this._copyBoundaryPolicy === "shrink" && (Re = Math.max(Re, this._startTimestamp), Me = Math.min(Me, this._endTimestamp), Me = Math.max(Me, Re)), Re += this._timestampOffset, Me += this._timestampOffset, pe.type === "key" && (je = !1), je)
              continue;
            let ge = pe.type;
            if (ge === "key" && !Ie.check(Re, "key") && (ge = "delta"), !Ie.digest(Re, ge)) {
              je = pe.type === "key", Fe || (N._warn("Some video packets had to be dropped in order to produce correct output timestamps."), Fe = !0);
              continue;
            }
            const ze = pe.clone({
              timestamp: Re,
              duration: Me - Re,
              sideData: E === "discard" ? {} : pe.sideData,
              type: ge
            });
            this._updateProgress(i, ze.timestamp + ze.duration), await X.add(ze, fe), this._synchronizer.shouldWait(i, ze.timestamp) && await this._synchronizer.wait(ze.timestamp), await this._checkpoint(j, ze.timestamp);
          }
        X.close(), this._closeTrack(i);
      });
    }
    let B = null;
    !t.group && !this._composable && (B = new Je());
    const z = await e.getLanguageCode(), U = await e.getName(), L = await e.getDisposition(), H = v ? null : await e.getBitrate(), q = v ? null : await e.getAverageBitrate(), ie = E === "keep" && await e.canBeTransparent();
    let ce = t.maximumPacketCount;
    if (this.output.format.requiresMaximumPacketCount && ce === void 0) {
      const X = v ? this._startTimestamp : A?.timestamp ?? this._startTimestamp;
      ce = await this._estimateMaximumPacketCount(e, X, t.frameRate ?? null);
    }
    this.output.addVideoTrack(a, {
      frameRate: t.frameRate,
      // TODO: This condition can be removed when all demuxers properly homogenize to BCP47 in v2
      languageCode: Wr(z) ? z : void 0,
      name: U ?? void 0,
      disposition: L,
      rotation: u,
      flip: d,
      transformationMatrix: f ?? void 0,
      canBeTransparent: ie,
      group: B ?? t.group,
      bitrate: H ?? void 0,
      averageBitrate: q ?? void 0,
      maximumPacketCount: ce
    }), this.utilizedTracks.push(e), this._outputTrackIds.push(i), this._outputOwnTrackGroups.push(B);
  }
  /** @internal */
  async _processAudioTrack(e, t, i) {
    const n = await e.getCodec();
    if (!n) {
      this.discardedTracks.push({
        track: e,
        reason: "unknown_source_codec",
        trackOptions: t
      });
      return;
    }
    if (this.output.format.requiresMaximumPacketCount && t.maximumPacketCount === void 0 && this._endTimestamp === 1 / 0 && await e.isLive()) {
      this.discardedTracks.push({
        track: e,
        reason: "unknown_maximum_packet_count",
        trackOptions: t
      });
      return;
    }
    let a;
    const s = await e.getNumberOfChannels(), o = await e.getSampleRate();
    let c = t.numberOfChannels ?? s, l = t.sampleRate ?? o, u = null, d = this.output.format.getSupportedAudioCodecs(), f = !this._copyMode || !!t.forceTranscode || !!t.quality || !!t.bitrate || c !== s || l !== o || !d.includes(n) || !!t.codec && t.codec !== n || t.process !== void 0 || t.sampleFormat !== void 0, m = null;
    if (!f) {
      const b = new Et(e);
      let k = await b.getKeyPacket(this._startTimestamp, { verifyKeyPackets: !0 }) ?? await b.getFirstKeyPacket({ verifyKeyPackets: !0 });
      k && (this._copyBoundaryPolicy === "shrink" && k.timestamp < this._startTimestamp || this._copyBoundaryPolicy === "expand" && k.timestamp + k.duration <= this._startTimestamp && await e.hasOnlyKeyPackets()) && (k = await b.getNextKeyPacket(k, { verifyKeyPackets: !0 }));
      const P = await e.getPreRollDuration();
      if (y(P !== null), k && this._copyBoundaryPolicy === "expand" && P > 0 && (k = await b.getKeyPacket(k.timestamp - P, { verifyKeyPackets: !0 }) ?? await b.getFirstKeyPacket({ verifyKeyPackets: !0 })), m = k, k)
        if ((this._copyBoundaryPolicy === "shrink" ? Math.max(k.timestamp - this._startTimestamp, 0) : Math.max(this._startTimestamp - k.timestamp, 0)) > this._copyBoundaryTolerance)
          f = !0;
        else if (this.output.format.supportsTimestampedMediaData) {
          if (this.output.format.negativeTimestampSupport !== "full" && k.timestamp < this._startTimestamp) {
            const E = Math.min(this._startTimestamp - k.timestamp, this._copyTimestampShiftTolerance);
            k.timestamp + E >= this._startTimestamp || this.output.format.negativeTimestampSupport === "prefer-non-negative" && this._copyMode === "forced" ? this._timestampOffset = Math.max(this._timestampOffset, -this._startTimestamp + E) : f = !0;
          }
        } else if (this._timestampOffsetAdjusted)
          k.timestamp + this._timestampOffset === 0 || (f = !0);
        else {
          const E = me(this._startTimestamp - k.timestamp, -this._copyTimestampShiftTolerance, this._copyTimestampShiftTolerance);
          k.timestamp + E === this._startTimestamp ? (this._timestampOffset = -this._startTimestamp + E, this._timestampOffsetAdjusted = !0) : f = !0;
        }
    }
    if (f && this._copyMode === "forced") {
      this.discardedTracks.push({
        track: e,
        reason: "cannot_copy",
        trackOptions: t
      });
      return;
    }
    if (f) {
      if (!await e.canDecode()) {
        this.discardedTracks.push({
          track: e,
          reason: "undecodable_source_codec",
          trackOptions: t
        });
        return;
      }
      t.codec && (d = d.filter((A) => A === t.codec));
      const k = mr(t.quality, t.bitrate) ?? new ke("high"), P = await Ca(d, {
        numberOfChannels: t.process && t.processedNumberOfChannels ? t.processedNumberOfChannels : c,
        sampleRate: t.process && t.processedSampleRate ? t.processedSampleRate : l,
        quality: k
      });
      if (!P.some((A) => Kt.includes(A)) && d.some((A) => Kt.includes(A)) && (c !== _n || l !== En)) {
        const B = (await Ca(d, {
          numberOfChannels: _n,
          sampleRate: En,
          quality: k
        })).find((z) => Kt.includes(z));
        B ? (u = B, c = _n, l = En) : u = P[0] ?? null;
      } else
        u = P[0] ?? null;
      if (u === null) {
        this.discardedTracks.push({
          track: e,
          reason: "no_encodable_target_codec",
          trackOptions: t
        });
        return;
      }
      const _ = {
        codec: u,
        quality: k,
        transform: {
          sampleFormat: t.sampleFormat,
          process: t.process
        }
      };
      y(_.transform), c !== s && (_.transform.numberOfChannels = c), l !== o && (_.transform.sampleRate = l);
      let E = null;
      _.onEncodedSample = (A) => {
        E = A.timestamp;
      };
      const v = new df(_);
      a = v, this._registerTrackPump(async (A) => {
        let B = null;
        const z = new ld(e);
        for await (const U of z.samples(this._startTimestamp, this._endTimestamp)) {
          const L = { stack: [], error: void 0, hasError: !1 };
          try {
            const H = Pr(L, U, !1);
            if (this._state === "canceled")
              break;
            let q = 0, ie = H.numberOfFrames;
            if (H.timestamp < this._startTimestamp && (q = Math.round((this._startTimestamp - H.timestamp) * H.sampleRate)), H.timestamp + H.duration > this._endTimestamp && (ie = Math.round((this._endTimestamp - H.timestamp) * H.sampleRate)), q >= ie) {
              H.close();
              continue;
            }
            let ce;
            if (q > 0 || ie < H.numberOfFrames) {
              const j = H.trim(q, ie);
              if (H.close(), ce = j, j.numberOfFrames === 0) {
                j.close();
                continue;
              }
            } else
              ce = H;
            const X = Pr(L, ce, !1);
            if (X.setTimestamp(X.timestamp + this._timestampOffset), B === null && (B = this.output.format.supportsTimestampedMediaData ? 0 : Math.round(X.timestamp * X.sampleRate)), B > 0) {
              const j = Qe(H.format) * X.numberOfChannels, J = new Uint8Array(j * Math.min(B, X.sampleRate));
              (H.format === "u8" || H.format === "u8-planar") && J.fill(2 ** 7);
              for (let Z = 0; Z < B; Z += X.sampleRate) {
                const fe = { stack: [], error: void 0, hasError: !1 };
                try {
                  const Ie = Math.min(B - Z, X.sampleRate), je = Pr(fe, new Ce({
                    data: J.subarray(0, j * Ie),
                    _doNotCopy: !0,
                    // Use the same format the decoder is spitting out. This avoids feeding changing sample
                    // formats to the audio encoder.
                    format: H.format,
                    numberOfChannels: X.numberOfChannels,
                    sampleRate: X.sampleRate,
                    timestamp: Z / X.sampleRate
                  }), !1);
                  await this._registerAudioSample(A, je, v, i, () => E);
                } catch (Ie) {
                  fe.error = Ie, fe.hasError = !0;
                } finally {
                  fi(fe);
                }
              }
              B = 0;
            }
            await this._registerAudioSample(A, X, v, i, () => E);
          } catch (H) {
            L.error = H, L.hasError = !0;
          } finally {
            fi(L);
          }
        }
        v.close(), this._closeTrack(i);
      });
    } else {
      const b = new of(n);
      a = b, this._registerTrackPump(async (k) => {
        const P = new Et(e), E = { decoderConfig: await e.getDecoderConfig() ?? void 0 }, v = new Zn();
        let A = !1, B = !1;
        if (m)
          for await (const z of P.packets(m)) {
            if (this._state === "canceled" || z.timestamp >= this._endTimestamp || this._copyBoundaryPolicy === "shrink" && z.timestamp + z.duration > this._endTimestamp)
              break;
            if (z.timestamp < m.timestamp)
              continue;
            const U = z.timestamp + this._timestampOffset;
            if (z.type === "key" && (A = !1), A)
              continue;
            if (!v.digest(U, z.type)) {
              A = z.type === "key", B || (N._warn("Some audio packets had to be dropped in order to produce correct output timestamps."), B = !0);
              continue;
            }
            const L = z.clone({
              timestamp: U,
              duration: z.duration
            });
            this._updateProgress(i, L.timestamp + L.duration), await b.add(L, E), this._synchronizer.shouldWait(i, L.timestamp) && await this._synchronizer.wait(L.timestamp), await this._checkpoint(k, L.timestamp);
          }
        b.close(), this._closeTrack(i);
      });
    }
    let p = null;
    !t.group && !this._composable && (p = new Je());
    const h = await e.getLanguageCode(), g = await e.getName(), w = await e.getDisposition(), S = f ? null : await e.getBitrate(), x = f ? null : await e.getAverageBitrate();
    let C = t.maximumPacketCount;
    if (this.output.format.requiresMaximumPacketCount && C === void 0) {
      let b = null;
      f && (y(u), b = l / yf(u, l));
      const k = f ? this._startTimestamp : m?.timestamp ?? this._startTimestamp;
      C = await this._estimateMaximumPacketCount(e, k, b);
    }
    this.output.addAudioTrack(a, {
      // TODO: This condition can be removed when all demuxers properly homogenize to BCP47 in v2
      languageCode: Wr(h) ? h : void 0,
      name: g ?? void 0,
      disposition: w,
      group: p ?? t.group,
      bitrate: S ?? void 0,
      averageBitrate: x ?? void 0,
      maximumPacketCount: C
    }), this.utilizedTracks.push(e), this._outputTrackIds.push(i), this._outputOwnTrackGroups.push(p);
  }
  /** @internal */
  async _estimateMaximumPacketCount(e, t, i) {
    if (i === null) {
      const s = await e.computePacketStats(tm);
      if (s.averagePacketRate === 1 / 0)
        return s.packetCount;
      i = s.averagePacketRate;
    }
    const n = Math.min(await this._getTrackDuration(e), this._endTimestamp), a = Math.max(n - t, 0);
    return Math.ceil(1.5 * i * a) + 64;
  }
  /** @internal */
  _getTrackDuration(e) {
    let t = this._trackDurations.get(e);
    return t || (t = (async () => await e.isLive() ? 1 / 0 : await e.getDurationFromMetadata() ?? await e.computeDuration())(), this._trackDurations.set(e, t)), t;
  }
  /** @internal */
  async _registerAudioSample(e, t, i, n, a) {
    this._updateProgress(n, t.timestamp + t.duration), await i.add(t), t.close();
    const s = a();
    s !== null && (this._synchronizer.shouldWait(n, s) && await this._synchronizer.wait(s), await this._checkpoint(e, s));
  }
  /** @internal */
  _registerTrackPump(e) {
    const t = {
      done: !1,
      resolvers: ae(),
      wake: null,
      start: () => {
        e(t).then(() => {
          t.done = !0, t.resolvers.resolve();
        }, (i) => {
          t.resolvers.reject(i);
        });
      }
    };
    this._trackPumps.push(t);
  }
  /** @internal */
  async _checkpoint(e, t) {
    for (; this._state !== "canceled" && (t >= this._executionUntil || this._pauseRequested); ) {
      e.resolvers.resolve();
      const { promise: i, resolve: n } = ae();
      e.wake = n, await i;
    }
  }
  /** @internal */
  _closeTrack(e) {
    this._synchronizer.closeTrack(e), this._maxTimestamps.delete(e), this._reportProgress();
  }
  /** @internal */
  _updateProgress(e, t) {
    this._computeProgress && (this._maxTimestamps.set(e, Math.max(t, this._maxTimestamps.get(e))), this._reportProgress());
  }
  /** @internal */
  _reportProgress() {
    if (!this._computeProgress || this._maxTimestamps.size === 0)
      return;
    y(this._totalDuration !== null);
    const e = Math.min(...this._maxTimestamps.values()), t = this._totalDuration > 0 ? me(e / this._totalDuration, 0, 1) : 0;
    this._lastProcessedTime = e, t !== this._lastProgress && (this._lastProgress = t, this.onProgress?.(t, e));
  }
}
class vn extends Error {
  /** Creates a new {@link ConversionCanceledError}. */
  constructor(e = "Conversion has been canceled.") {
    super(e), this.name = "ConversionCanceledError";
  }
}
const Za = 1;
class rm {
  constructor(e) {
    this.maxTimestamps = /* @__PURE__ */ new Map(), this.resolvers = [], this.conversion = e;
  }
  declareTrack(e) {
    this.maxTimestamps.set(e, -1 / 0);
  }
  shouldWait(e, t) {
    const i = this.maxTimestamps.get(e);
    y(i !== void 0), this.maxTimestamps.set(e, Math.max(t, i));
    const n = this.computeMinAndMaybeResolve();
    return this.conversion._state === "canceled" || this.conversion._pauseRequested || t >= this.conversion._executionUntil ? !1 : t - n > Za;
  }
  wait(e) {
    const { promise: t, resolve: i } = ae();
    return this.resolvers.push({
      timestamp: e,
      resolve: i
    }), t;
  }
  closeTrack(e) {
    this.maxTimestamps.delete(e), this.computeMinAndMaybeResolve();
  }
  resolveAll() {
    for (const e of this.resolvers)
      e.resolve();
    this.resolvers.length = 0;
  }
  computeMinAndMaybeResolve() {
    let e = 1 / 0;
    for (const [, t] of this.maxTimestamps)
      e = Math.min(e, t);
    for (let t = 0; t < this.resolvers.length; t++) {
      const i = this.resolvers[t];
      i.timestamp - e < Za && (i.resolve(), this.resolvers.splice(t, 1), t--);
    }
    return e;
  }
}
/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
const Yc = Symbol.for("mediabunny loaded");
globalThis[Yc] && N._error(`[WARNING]
Mediabunny was loaded twice. This will likely cause Mediabunny not to work correctly. Check if multiple dependencies are importing different versions of Mediabunny, or if something is being bundled incorrectly.`);
globalThis[Yc] = !0;
/*! Mediabunny 1.66.8, copyright Vanilagy and contributors, MPL-2.0.
 * Source: https://registry.npmjs.org/mediabunny/-/mediabunny-1.66.8.tgz
 * License: https://mozilla.org/MPL/2.0/ */
const ar = 1024 * 1024;
function im(r) {
  const e = [];
  let t = 0;
  return { target: new Vh(new WritableStream({
    write({ data: n, position: a }) {
      if (r.throwIfAborted(), a + n.length > 96 * ar) throw Error("Preview too large");
      for (t = Math.max(t, a + n.length); n.length; ) {
        const s = Math.floor(a / ar), o = a % ar, c = Math.min(n.length, ar - o);
        (e[s] ??= new Uint8Array(ar)).set(n.subarray(0, c), o), n = n.subarray(c), a += c;
      }
    }
  })), file: (n) => new Blob(e).slice(0, t, n) };
}
async function am(r, e, t, i, n) {
  t.throwIfAborted();
  const a = e instanceof Blob ? new ku(e) : new Su({
    getSize: () => r,
    prefetchProfile: "fileSystem",
    read: (l, u) => new ReadableStream({
      async pull(d) {
        t.throwIfAborted();
        const f = await e(l, Math.min(u, l + ar));
        if (!f.length) throw Error("Missing video data");
        d.enqueue(f), l += f.length, l >= u && d.close();
      }
    })
  }), s = new Ni({ formats: [Iu, Au, Fu, Bu, Mu, Ru], source: a });
  let o;
  function c() {
    o?.cancel().catch(() => {
    }), s.dispose();
  }
  t.addEventListener("abort", c, { once: !0 });
  try {
    const l = await s.getPrimaryVideoTrack(), u = await s.getPrimaryAudioTrack(), d = await l?.getCodec();
    if (!l || !d) throw Error("Unsupported video");
    const f = ["vp8", "vp9", "av1"].includes(d) && !!i.canPlayType('video/webm; codecs="' + (d === "av1" ? "av01.0.04M.08" : d) + '"'), m = f ? new Ut() : new Gc({ fastStart: !1 }), { target: p, file: h } = im(t), g = new es({ format: m, target: p }), w = await l.getCodecParameterString(), S = f || m.getSupportedVideoCodecs().includes(d) && w && i.canPlayType('video/mp4; codecs="' + w + '"'), x = await l.getDisplayWidth(), C = await l.getDisplayHeight(), b = Math.min(1, 1280 / Math.max(x, C)), k = {
      width: Math.max(2, Math.round(x * b / 2) * 2),
      height: Math.max(2, Math.round(C * b / 2) * 2)
    }, P = S ? null : await ic(["avc"], k);
    if (!S && !P) throw Error("No compatible encoder");
    const _ = await u?.getCodec(), E = !u || (f ? _ === "opus" || _ === "vorbis" : _ === "aac"), v = E ? null : await Zu(f ? ["opus"] : ["aac", "opus"]);
    if (!E && !v) throw Error("No compatible audio encoder");
    if (t.throwIfAborted(), o = await Us.init({
      input: s,
      output: g,
      tracks: "primary",
      showWarnings: !1,
      tags: {},
      video: P ? { codec: P, ...k, fit: "contain", bitrate: 25e5, forceTranscode: !0 } : {},
      audio: v ? { codec: v, bitrate: 128e3, forceTranscode: !0 } : {}
    }), !o.isValid || !o.utilizedTracks.includes(l) || u && !o.utilizedTracks.includes(u)) throw Error("Missing playback track");
    return o.onProgress = (A) => n(Math.min(100, Math.floor(A * 100))), t.throwIfAborted(), await o.execute(), t.throwIfAborted(), h(f ? "video/webm" : "video/mp4");
  } finally {
    t.removeEventListener("abort", c), s.dispose();
  }
}
export {
  am as compatiblePreview
};

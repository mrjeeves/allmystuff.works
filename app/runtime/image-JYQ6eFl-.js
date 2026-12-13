import { Resource as o, invoke as e } from "./core-QuRYvMt8.js";
class s extends o {
  /**
   * Creates an Image from a resource ID. For internal use only.
   *
   * @ignore
   */
  constructor(n) {
    super(n);
  }
  /** Creates a new Image using RGBA data, in row-major order from top to bottom, and with specified width and height. */
  static async new(n, t, a) {
    return e("plugin:image|new", {
      rgba: i(n),
      width: t,
      height: a
    }).then((u) => new s(u));
  }
  /**
   * Creates a new image using the provided bytes by inferring the file format.
   * If the format is known, prefer [@link Image.fromPngBytes] or [@link Image.fromIcoBytes].
   *
   * Only `ico` and `png` are supported (based on activated feature flag).
   *
   * Note that you need the `image-ico` or `image-png` Cargo features to use this API.
   * To enable it, change your Cargo.toml file:
   * ```toml
   * [dependencies]
   * tauri = { version = "...", features = ["...", "image-png"] }
   * ```
   */
  static async fromBytes(n) {
    return e("plugin:image|from_bytes", {
      bytes: i(n)
    }).then((t) => new s(t));
  }
  /**
   * Creates a new image using the provided path.
   *
   * Only `ico` and `png` are supported (based on activated feature flag).
   *
   * Note that you need the `image-ico` or `image-png` Cargo features to use this API.
   * To enable it, change your Cargo.toml file:
   * ```toml
   * [dependencies]
   * tauri = { version = "...", features = ["...", "image-png"] }
   * ```
   */
  static async fromPath(n) {
    return e("plugin:image|from_path", { path: n }).then((t) => new s(t));
  }
  /** Returns the RGBA data for this image, in row-major order from top to bottom.  */
  async rgba() {
    return e("plugin:image|rgba", {
      rid: this.rid
    }).then((n) => new Uint8Array(n));
  }
  /** Returns the size of this image.  */
  async size() {
    return e("plugin:image|size", { rid: this.rid });
  }
}
function i(r) {
  return r == null ? null : typeof r == "string" ? r : r instanceof s ? r.rid : r;
}
export {
  s as I,
  i as t
};

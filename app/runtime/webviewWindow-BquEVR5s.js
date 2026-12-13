import { getCurrentWebview as a, Webview as u } from "./webview-CqJoMSyE.js";
import { Window as w } from "./window-BiBi3NFn.js";
import { listen as p, once as s } from "./event-BZd9QWXi.js";
import { i as l } from "./core-BGGCaPHL.js";
function b() {
  const i = a();
  return new o(i.label, { skip: !0 });
}
async function c() {
  return l("plugin:window|get_all_windows").then((i) => i.map((t) => new o(t, {
    // @ts-expect-error `skip` is not defined in the public API but it is handled by the constructor
    skip: !0
  })));
}
class o {
  /**
   * Creates a new {@link Window} hosting a {@link Webview}.
   * @example
   * ```typescript
   * import { WebviewWindow } from '@tauri-apps/api/webviewWindow'
   * const webview = new WebviewWindow('my-label', {
   *   url: 'https://github.com/tauri-apps/tauri'
   * });
   * webview.once('tauri://created', function () {
   *  // webview successfully created
   * });
   * webview.once('tauri://error', function (e) {
   *  // an error happened creating the webview
   * });
   * ```
   *
   * @param label The unique webview label. Must be alphanumeric: `a-zA-Z-/:_`.
   * @returns The {@link WebviewWindow} instance to communicate with the window and webview.
   */
  constructor(t, e = {}) {
    var r;
    this.label = t, this.listeners = /* @__PURE__ */ Object.create(null), e?.skip || l("plugin:webview|create_webview_window", {
      options: {
        ...e,
        parent: typeof e.parent == "string" ? e.parent : (r = e.parent) === null || r === void 0 ? void 0 : r.label,
        label: t
      }
    }).then(async () => this.emit("tauri://created")).catch(async (n) => this.emit("tauri://error", n));
  }
  /**
   * Gets the Webview for the webview associated with the given label.
   * @example
   * ```typescript
   * import { WebviewWindow } from '@tauri-apps/api/webviewWindow';
   * const mainWebview = WebviewWindow.getByLabel('main');
   * ```
   *
   * @param label The webview label.
   * @returns The Webview instance to communicate with the webview or null if the webview doesn't exist.
   */
  static async getByLabel(t) {
    var e;
    const r = (e = (await c()).find((n) => n.label === t)) !== null && e !== void 0 ? e : null;
    return r ? new o(r.label, { skip: !0 }) : null;
  }
  /**
   * Get an instance of `Webview` for the current webview.
   */
  static getCurrent() {
    return b();
  }
  /**
   * Gets a list of instances of `Webview` for all available webviews.
   */
  static async getAll() {
    return c();
  }
  /**
   * Listen to an emitted event on this webview window.
   *
   * @example
   * ```typescript
   * import { WebviewWindow } from '@tauri-apps/api/webviewWindow';
   * const unlisten = await WebviewWindow.getCurrent().listen<string>('state-changed', (event) => {
   *   console.log(`Got error: ${payload}`);
   * });
   *
   * // you need to call unlisten if your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * @param event Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`.
   * @param handler Event handler.
   * @returns A promise resolving to a function to unlisten to the event.
   * Note that removing the listener is required if your listener goes out of scope e.g. the component is unmounted.
   */
  async listen(t, e) {
    return this._handleTauriEvent(t, e) ? () => {
      const r = this.listeners[t];
      r.splice(r.indexOf(e), 1);
    } : p(t, e, {
      target: { kind: "WebviewWindow", label: this.label }
    });
  }
  /**
   * Listen to an emitted event on this webview window only once.
   *
   * @example
   * ```typescript
   * import { WebviewWindow } from '@tauri-apps/api/webviewWindow';
   * const unlisten = await WebviewWindow.getCurrent().once<null>('initialized', (event) => {
   *   console.log(`Webview initialized!`);
   * });
   *
   * // you need to call unlisten if your handler goes out of scope e.g. the component is unmounted
   * unlisten();
   * ```
   *
   * @param event Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`.
   * @param handler Event handler.
   * @returns A promise resolving to a function to unlisten to the event.
   * Note that removing the listener is required if your listener goes out of scope e.g. the component is unmounted.
   */
  async once(t, e) {
    return this._handleTauriEvent(t, e) ? () => {
      const r = this.listeners[t];
      r.splice(r.indexOf(e), 1);
    } : s(t, e, {
      target: { kind: "WebviewWindow", label: this.label }
    });
  }
  /**
   * Set the window and webview background color.
   *
   * #### Platform-specific:
   *
   * - **Android / iOS:** Unsupported for the window layer.
   * - **macOS / iOS**: Not implemented for the webview layer.
   * - **Windows**:
   *   - alpha channel is ignored for the window layer.
   *   - On Windows 7, alpha channel is ignored for the webview layer.
   *   - On Windows 8 and newer, if alpha channel is not `0`, it will be ignored.
   *
   * @returns A promise indicating the success or failure of the operation.
   *
   * @since 2.1.0
   */
  async setBackgroundColor(t) {
    return l("plugin:window|set_background_color", { color: t }).then(() => l("plugin:webview|set_webview_background_color", { color: t }));
  }
}
y(o, [w, u]);
function y(i, t) {
  (Array.isArray(t) ? t : [t]).forEach((e) => {
    Object.getOwnPropertyNames(e.prototype).forEach((r) => {
      var n;
      typeof i.prototype == "object" && i.prototype && r in i.prototype || Object.defineProperty(
        i.prototype,
        r,
        // eslint-disable-next-line
        (n = Object.getOwnPropertyDescriptor(e.prototype, r)) !== null && n !== void 0 ? n : /* @__PURE__ */ Object.create(null)
      );
    });
  });
}
export {
  o as WebviewWindow,
  c as getAllWebviewWindows,
  b as getCurrentWebviewWindow
};

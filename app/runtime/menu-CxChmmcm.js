import { R as x, _ as w, b as A, C as F, i as r } from "./core-BGGCaPHL.js";
import { t as d } from "./image-DqqtM_a-.js";
import { b as o } from "./dpi-BJst8UGT.js";
var c, m;
function S(i) {
  var e;
  if ("items" in i)
    i.items = (e = i.items) === null || e === void 0 ? void 0 : e.map((n) => "rid" in n ? n : S(n));
  else if ("action" in i && i.action) {
    const n = new F();
    return n.onmessage = i.action, delete i.action, { ...i, handler: n };
  }
  return i;
}
async function a(i, e) {
  const n = new F();
  if (e && typeof e == "object" && ("action" in e && e.action && (n.onmessage = e.action, delete e.action), "item" in e && e.item && typeof e.item == "object" && "About" in e.item && e.item.About && typeof e.item.About == "object" && "icon" in e.item.About && e.item.About.icon && (e.item.About.icon = d(e.item.About.icon)), "icon" in e && e.icon && (e.icon = d(e.icon)), "items" in e && e.items)) {
    let t = function(s) {
      var k;
      return "rid" in s ? [s.rid, s.kind] : ("item" in s && typeof s.item == "object" && (!((k = s.item.About) === null || k === void 0) && k.icon) && (s.item.About.icon = d(s.item.About.icon)), "icon" in s && s.icon && (s.icon = d(s.icon)), "items" in s && s.items && (s.items = s.items.map(t)), S(s));
    };
    e.items = e.items.map(t);
  }
  return r("plugin:menu|new", {
    kind: i,
    options: e,
    handler: n
  });
}
class l extends x {
  /** The id of this item. */
  get id() {
    return w(this, c, "f");
  }
  /** @ignore */
  get kind() {
    return w(this, m, "f");
  }
  /** @ignore */
  constructor(e, n, t) {
    super(e), c.set(this, void 0), m.set(this, void 0), A(this, c, n), A(this, m, t);
  }
}
c = /* @__PURE__ */ new WeakMap(), m = /* @__PURE__ */ new WeakMap();
class p extends l {
  /** @ignore */
  constructor(e, n) {
    super(e, n, "MenuItem");
  }
  /** Create a new menu item. */
  static async new(e) {
    return a("MenuItem", e).then(([n, t]) => new p(n, t));
  }
  /** Returns the text of this menu item. */
  async text() {
    return r("plugin:menu|text", { rid: this.rid, kind: this.kind });
  }
  /** Sets the text for this menu item. */
  async setText(e) {
    return r("plugin:menu|set_text", {
      rid: this.rid,
      kind: this.kind,
      text: e
    });
  }
  /** Returns whether this menu item is enabled or not. */
  async isEnabled() {
    return r("plugin:menu|is_enabled", { rid: this.rid, kind: this.kind });
  }
  /** Sets whether this menu item is enabled or not. */
  async setEnabled(e) {
    return r("plugin:menu|set_enabled", {
      rid: this.rid,
      kind: this.kind,
      enabled: e
    });
  }
  /** Sets the accelerator for this menu item. */
  async setAccelerator(e) {
    return r("plugin:menu|set_accelerator", {
      rid: this.rid,
      kind: this.kind,
      accelerator: e
    });
  }
}
class g extends l {
  /** @ignore */
  constructor(e, n) {
    super(e, n, "Check");
  }
  /** Create a new check menu item. */
  static async new(e) {
    return a("Check", e).then(([n, t]) => new g(n, t));
  }
  /** Returns the text of this check menu item. */
  async text() {
    return r("plugin:menu|text", { rid: this.rid, kind: this.kind });
  }
  /** Sets the text for this check menu item. */
  async setText(e) {
    return r("plugin:menu|set_text", {
      rid: this.rid,
      kind: this.kind,
      text: e
    });
  }
  /** Returns whether this check menu item is enabled or not. */
  async isEnabled() {
    return r("plugin:menu|is_enabled", { rid: this.rid, kind: this.kind });
  }
  /** Sets whether this check menu item is enabled or not. */
  async setEnabled(e) {
    return r("plugin:menu|set_enabled", {
      rid: this.rid,
      kind: this.kind,
      enabled: e
    });
  }
  /** Sets the accelerator for this check menu item. */
  async setAccelerator(e) {
    return r("plugin:menu|set_accelerator", {
      rid: this.rid,
      kind: this.kind,
      accelerator: e
    });
  }
  /** Returns whether this check menu item is checked or not. */
  async isChecked() {
    return r("plugin:menu|is_checked", { rid: this.rid });
  }
  /** Sets whether this check menu item is checked or not. */
  async setChecked(e) {
    return r("plugin:menu|set_checked", {
      rid: this.rid,
      checked: e
    });
  }
}
var _;
(function(i) {
  i.Add = "Add", i.Advanced = "Advanced", i.Bluetooth = "Bluetooth", i.Bookmarks = "Bookmarks", i.Caution = "Caution", i.ColorPanel = "ColorPanel", i.ColumnView = "ColumnView", i.Computer = "Computer", i.EnterFullScreen = "EnterFullScreen", i.Everyone = "Everyone", i.ExitFullScreen = "ExitFullScreen", i.FlowView = "FlowView", i.Folder = "Folder", i.FolderBurnable = "FolderBurnable", i.FolderSmart = "FolderSmart", i.FollowLinkFreestanding = "FollowLinkFreestanding", i.FontPanel = "FontPanel", i.GoLeft = "GoLeft", i.GoRight = "GoRight", i.Home = "Home", i.IChatTheater = "IChatTheater", i.IconView = "IconView", i.Info = "Info", i.InvalidDataFreestanding = "InvalidDataFreestanding", i.LeftFacingTriangle = "LeftFacingTriangle", i.ListView = "ListView", i.LockLocked = "LockLocked", i.LockUnlocked = "LockUnlocked", i.MenuMixedState = "MenuMixedState", i.MenuOnState = "MenuOnState", i.MobileMe = "MobileMe", i.MultipleDocuments = "MultipleDocuments", i.Network = "Network", i.Path = "Path", i.PreferencesGeneral = "PreferencesGeneral", i.QuickLook = "QuickLook", i.RefreshFreestanding = "RefreshFreestanding", i.Refresh = "Refresh", i.Remove = "Remove", i.RevealFreestanding = "RevealFreestanding", i.RightFacingTriangle = "RightFacingTriangle", i.Share = "Share", i.Slideshow = "Slideshow", i.SmartBadge = "SmartBadge", i.StatusAvailable = "StatusAvailable", i.StatusNone = "StatusNone", i.StatusPartiallyAvailable = "StatusPartiallyAvailable", i.StatusUnavailable = "StatusUnavailable", i.StopProgressFreestanding = "StopProgressFreestanding", i.StopProgress = "StopProgress", i.TrashEmpty = "TrashEmpty", i.TrashFull = "TrashFull", i.User = "User", i.UserAccounts = "UserAccounts", i.UserGroup = "UserGroup", i.UserGuest = "UserGuest";
})(_ || (_ = {}));
class y extends l {
  /** @ignore */
  constructor(e, n) {
    super(e, n, "Icon");
  }
  /** Create a new icon menu item. */
  static async new(e) {
    return a("Icon", e).then(([n, t]) => new y(n, t));
  }
  /** Returns the text of this icon menu item. */
  async text() {
    return r("plugin:menu|text", { rid: this.rid, kind: this.kind });
  }
  /** Sets the text for this icon menu item. */
  async setText(e) {
    return r("plugin:menu|set_text", {
      rid: this.rid,
      kind: this.kind,
      text: e
    });
  }
  /** Returns whether this icon menu item is enabled or not. */
  async isEnabled() {
    return r("plugin:menu|is_enabled", { rid: this.rid, kind: this.kind });
  }
  /** Sets whether this icon menu item is enabled or not. */
  async setEnabled(e) {
    return r("plugin:menu|set_enabled", {
      rid: this.rid,
      kind: this.kind,
      enabled: e
    });
  }
  /** Sets the accelerator for this icon menu item. */
  async setAccelerator(e) {
    return r("plugin:menu|set_accelerator", {
      rid: this.rid,
      kind: this.kind,
      accelerator: e
    });
  }
  /** Sets an icon for this icon menu item */
  async setIcon(e) {
    return r("plugin:menu|set_icon", {
      rid: this.rid,
      kind: this.kind,
      icon: d(e)
    });
  }
}
class b extends l {
  /** @ignore */
  constructor(e, n) {
    super(e, n, "Predefined");
  }
  /** Create a new predefined menu item. */
  static async new(e) {
    return a("Predefined", e).then(([n, t]) => new b(n, t));
  }
  /** Returns the text of this predefined menu item. */
  async text() {
    return r("plugin:menu|text", { rid: this.rid, kind: this.kind });
  }
  /** Sets the text for this predefined menu item. */
  async setText(e) {
    return r("plugin:menu|set_text", {
      rid: this.rid,
      kind: this.kind,
      text: e
    });
  }
}
function u([i, e, n]) {
  switch (n) {
    case "Submenu":
      return new f(i, e);
    case "Predefined":
      return new b(i, e);
    case "Check":
      return new g(i, e);
    case "Icon":
      return new y(i, e);
    case "MenuItem":
    default:
      return new p(i, e);
  }
}
class f extends l {
  /** @ignore */
  constructor(e, n) {
    super(e, n, "Submenu");
  }
  /** Create a new submenu. */
  static async new(e) {
    return a("Submenu", e).then(([n, t]) => new f(n, t));
  }
  /** Returns the text of this submenu. */
  async text() {
    return r("plugin:menu|text", { rid: this.rid, kind: this.kind });
  }
  /** Sets the text for this submenu. */
  async setText(e) {
    return r("plugin:menu|set_text", {
      rid: this.rid,
      kind: this.kind,
      text: e
    });
  }
  /** Returns whether this submenu is enabled or not. */
  async isEnabled() {
    return r("plugin:menu|is_enabled", { rid: this.rid, kind: this.kind });
  }
  /** Sets whether this submenu is enabled or not. */
  async setEnabled(e) {
    return r("plugin:menu|set_enabled", {
      rid: this.rid,
      kind: this.kind,
      enabled: e
    });
  }
  /**
   * Add a menu item to the end of this submenu.
   *
   * #### Platform-specific:
   *
   * - **macOS:** Only {@linkcode Submenu}s can be added to a {@linkcode Menu}.
   */
  async append(e) {
    return r("plugin:menu|append", {
      rid: this.rid,
      kind: this.kind,
      items: (Array.isArray(e) ? e : [e]).map((n) => "rid" in n ? [n.rid, n.kind] : n)
    });
  }
  /**
   * Add a menu item to the beginning of this submenu.
   *
   * #### Platform-specific:
   *
   * - **macOS:** Only {@linkcode Submenu}s can be added to a {@linkcode Menu}.
   */
  async prepend(e) {
    return r("plugin:menu|prepend", {
      rid: this.rid,
      kind: this.kind,
      items: (Array.isArray(e) ? e : [e]).map((n) => "rid" in n ? [n.rid, n.kind] : n)
    });
  }
  /**
   * Add a menu item to the specified position in this submenu.
   *
   * #### Platform-specific:
   *
   * - **macOS:** Only {@linkcode Submenu}s can be added to a {@linkcode Menu}.
   */
  async insert(e, n) {
    return r("plugin:menu|insert", {
      rid: this.rid,
      kind: this.kind,
      items: (Array.isArray(e) ? e : [e]).map((t) => "rid" in t ? [t.rid, t.kind] : t),
      position: n
    });
  }
  /** Remove a menu item from this submenu. */
  async remove(e) {
    return r("plugin:menu|remove", {
      rid: this.rid,
      kind: this.kind,
      item: [e.rid, e.kind]
    });
  }
  /** Remove a menu item from this submenu at the specified position. */
  async removeAt(e) {
    return r("plugin:menu|remove_at", {
      rid: this.rid,
      kind: this.kind,
      position: e
    }).then(u);
  }
  /** Returns a list of menu items that has been added to this submenu. */
  async items() {
    return r("plugin:menu|items", {
      rid: this.rid,
      kind: this.kind
    }).then((e) => e.map(u));
  }
  /** Retrieves the menu item matching the given identifier. */
  async get(e) {
    return r("plugin:menu|get", {
      rid: this.rid,
      kind: this.kind,
      id: e
    }).then((n) => n ? u(n) : null);
  }
  /**
   * Popup this submenu as a context menu on the specified window.
   *
   * If the position, is provided, it is relative to the window's top-left corner.
   */
  async popup(e, n) {
    var t;
    return r("plugin:menu|popup", {
      rid: this.rid,
      kind: this.kind,
      window: (t = n?.label) !== null && t !== void 0 ? t : null,
      at: e instanceof o ? e : e ? new o(e) : null
    });
  }
  /**
   * Set this submenu as the Window menu for the application on macOS.
   *
   * This will cause macOS to automatically add window-switching items and
   * certain other items to the menu.
   *
   * #### Platform-specific:
   *
   * - **Windows / Linux**: Unsupported.
   */
  async setAsWindowsMenuForNSApp() {
    return r("plugin:menu|set_as_windows_menu_for_nsapp", {
      rid: this.rid
    });
  }
  /**
   * Set this submenu as the Help menu for the application on macOS.
   *
   * This will cause macOS to automatically add a search box to the menu.
   *
   * If no menu is set as the Help menu, macOS will automatically use any menu
   * which has a title matching the localized word "Help".
   *
   * #### Platform-specific:
   *
   * - **Windows / Linux**: Unsupported.
   */
  async setAsHelpMenuForNSApp() {
    return r("plugin:menu|set_as_help_menu_for_nsapp", {
      rid: this.rid
    });
  }
  /** Sets an icon for this submenu */
  async setIcon(e) {
    return r("plugin:menu|set_icon", {
      rid: this.rid,
      kind: this.kind,
      icon: d(e)
    });
  }
}
class h extends l {
  /** @ignore */
  constructor(e, n) {
    super(e, n, "Menu");
  }
  /** Create a new menu. */
  static async new(e) {
    return a("Menu", e).then(([n, t]) => new h(n, t));
  }
  /** Create a default menu. */
  static async default() {
    return r("plugin:menu|create_default").then(([e, n]) => new h(e, n));
  }
  /**
   * Add a menu item to the end of this menu.
   *
   * #### Platform-specific:
   *
   * - **macOS:** Only {@linkcode Submenu}s can be added to a {@linkcode Menu}.
   */
  async append(e) {
    return r("plugin:menu|append", {
      rid: this.rid,
      kind: this.kind,
      items: (Array.isArray(e) ? e : [e]).map((n) => "rid" in n ? [n.rid, n.kind] : n)
    });
  }
  /**
   * Add a menu item to the beginning of this menu.
   *
   * #### Platform-specific:
   *
   * - **macOS:** Only {@linkcode Submenu}s can be added to a {@linkcode Menu}.
   */
  async prepend(e) {
    return r("plugin:menu|prepend", {
      rid: this.rid,
      kind: this.kind,
      items: (Array.isArray(e) ? e : [e]).map((n) => "rid" in n ? [n.rid, n.kind] : n)
    });
  }
  /**
   * Add a menu item to the specified position in this menu.
   *
   * #### Platform-specific:
   *
   * - **macOS:** Only {@linkcode Submenu}s can be added to a {@linkcode Menu}.
   */
  async insert(e, n) {
    return r("plugin:menu|insert", {
      rid: this.rid,
      kind: this.kind,
      items: (Array.isArray(e) ? e : [e]).map((t) => "rid" in t ? [t.rid, t.kind] : t),
      position: n
    });
  }
  /** Remove a menu item from this menu. */
  async remove(e) {
    return r("plugin:menu|remove", {
      rid: this.rid,
      kind: this.kind,
      item: [e.rid, e.kind]
    });
  }
  /** Remove a menu item from this menu at the specified position. */
  async removeAt(e) {
    return r("plugin:menu|remove_at", {
      rid: this.rid,
      kind: this.kind,
      position: e
    }).then(u);
  }
  /** Returns a list of menu items that has been added to this menu. */
  async items() {
    return r("plugin:menu|items", {
      rid: this.rid,
      kind: this.kind
    }).then((e) => e.map(u));
  }
  /** Retrieves the menu item matching the given identifier. */
  async get(e) {
    return r("plugin:menu|get", {
      rid: this.rid,
      kind: this.kind,
      id: e
    }).then((n) => n ? u(n) : null);
  }
  /**
   * Popup this menu as a context menu on the specified window.
   *
   * @param at If a position is provided, it is relative to the window's top-left corner.
   * If there isn't one provided, the menu will pop up at the current location of the mouse.
   */
  async popup(e, n) {
    var t;
    return r("plugin:menu|popup", {
      rid: this.rid,
      kind: this.kind,
      window: (t = n?.label) !== null && t !== void 0 ? t : null,
      at: e instanceof o ? e : e ? new o(e) : null
    });
  }
  /**
   * Sets the app-wide menu and returns the previous one.
   *
   * If a window was not created with an explicit menu or had one set explicitly,
   * this menu will be assigned to it.
   */
  async setAsAppMenu() {
    return r("plugin:menu|set_as_app_menu", {
      rid: this.rid
    }).then((e) => e ? new h(e[0], e[1]) : null);
  }
  /**
   * Sets the window menu and returns the previous one.
   *
   * #### Platform-specific:
   *
   * - **macOS:** Unsupported. The menu on macOS is app-wide and not specific to one
   * window, if you need to set it, use {@linkcode Menu.setAsAppMenu} instead.
   */
  async setAsWindowMenu(e) {
    var n;
    return r("plugin:menu|set_as_window_menu", {
      rid: this.rid,
      window: (n = e?.label) !== null && n !== void 0 ? n : null
    }).then((t) => t ? new h(t[0], t[1]) : null);
  }
}
export {
  g as CheckMenuItem,
  y as IconMenuItem,
  h as Menu,
  p as MenuItem,
  _ as NativeIcon,
  b as PredefinedMenuItem,
  f as Submenu,
  u as itemFromKind
};

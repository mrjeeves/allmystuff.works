import { S as t } from "./core-BGGCaPHL.js";
class s {
  constructor(...i) {
    this.type = "Logical", i.length === 1 ? "Logical" in i[0] ? (this.width = i[0].Logical.width, this.height = i[0].Logical.height) : (this.width = i[0].width, this.height = i[0].height) : (this.width = i[0], this.height = i[1]);
  }
  /**
   * Converts the logical size to a physical one.
   * @example
   * ```typescript
   * import { LogicalSize } from '@tauri-apps/api/dpi';
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   *
   * const appWindow = getCurrentWindow();
   * const factor = await appWindow.scaleFactor();
   * const size = new LogicalSize(400, 500);
   * const physical = size.toPhysical(factor);
   * ```
   *
   * @since 2.0.0
   */
  toPhysical(i) {
    return new e(this.width * i, this.height * i);
  }
  [t]() {
    return {
      width: this.width,
      height: this.height
    };
  }
  toJSON() {
    return this[t]();
  }
}
class e {
  constructor(...i) {
    this.type = "Physical", i.length === 1 ? "Physical" in i[0] ? (this.width = i[0].Physical.width, this.height = i[0].Physical.height) : (this.width = i[0].width, this.height = i[0].height) : (this.width = i[0], this.height = i[1]);
  }
  /**
   * Converts the physical size to a logical one.
   * @example
   * ```typescript
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   * const appWindow = getCurrentWindow();
   * const factor = await appWindow.scaleFactor();
   * const size = await appWindow.innerSize(); // PhysicalSize
   * const logical = size.toLogical(factor);
   * ```
   */
  toLogical(i) {
    return new s(this.width / i, this.height / i);
  }
  [t]() {
    return {
      width: this.width,
      height: this.height
    };
  }
  toJSON() {
    return this[t]();
  }
}
class l {
  constructor(i) {
    this.size = i;
  }
  toLogical(i) {
    return this.size instanceof s ? this.size : this.size.toLogical(i);
  }
  toPhysical(i) {
    return this.size instanceof e ? this.size : this.size.toPhysical(i);
  }
  [t]() {
    return {
      [`${this.size.type}`]: {
        width: this.size.width,
        height: this.size.height
      }
    };
  }
  toJSON() {
    return this[t]();
  }
}
class o {
  constructor(...i) {
    this.type = "Logical", i.length === 1 ? "Logical" in i[0] ? (this.x = i[0].Logical.x, this.y = i[0].Logical.y) : (this.x = i[0].x, this.y = i[0].y) : (this.x = i[0], this.y = i[1]);
  }
  /**
   * Converts the logical position to a physical one.
   * @example
   * ```typescript
   * import { LogicalPosition } from '@tauri-apps/api/dpi';
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   *
   * const appWindow = getCurrentWindow();
   * const factor = await appWindow.scaleFactor();
   * const position = new LogicalPosition(400, 500);
   * const physical = position.toPhysical(factor);
   * ```
   *
   * @since 2.0.0
   */
  toPhysical(i) {
    return new n(this.x * i, this.y * i);
  }
  [t]() {
    return {
      x: this.x,
      y: this.y
    };
  }
  toJSON() {
    return this[t]();
  }
}
class n {
  constructor(...i) {
    this.type = "Physical", i.length === 1 ? "Physical" in i[0] ? (this.x = i[0].Physical.x, this.y = i[0].Physical.y) : (this.x = i[0].x, this.y = i[0].y) : (this.x = i[0], this.y = i[1]);
  }
  /**
   * Converts the physical position to a logical one.
   * @example
   * ```typescript
   * import { PhysicalPosition } from '@tauri-apps/api/dpi';
   * import { getCurrentWindow } from '@tauri-apps/api/window';
   *
   * const appWindow = getCurrentWindow();
   * const factor = await appWindow.scaleFactor();
   * const position = new PhysicalPosition(400, 500);
   * const physical = position.toLogical(factor);
   * ```
   *
   * @since 2.0.0
   */
  toLogical(i) {
    return new o(this.x / i, this.y / i);
  }
  [t]() {
    return {
      x: this.x,
      y: this.y
    };
  }
  toJSON() {
    return this[t]();
  }
}
class y {
  constructor(i) {
    this.position = i;
  }
  toLogical(i) {
    return this.position instanceof o ? this.position : this.position.toLogical(i);
  }
  toPhysical(i) {
    return this.position instanceof n ? this.position : this.position.toPhysical(i);
  }
  [t]() {
    return {
      [`${this.position.type}`]: {
        x: this.position.x,
        y: this.position.y
      }
    };
  }
  toJSON() {
    return this[t]();
  }
}
export {
  o as L,
  n as P,
  l as S,
  e as a,
  y as b,
  s as c
};

import { i as a } from "./core-BGGCaPHL.js";
async function r(e, t) {
  await a("plugin:clipboard-manager|write_text", {
    label: t?.label,
    text: e
  });
}
async function n() {
  return await a("plugin:clipboard-manager|read_text");
}
export {
  n as readText,
  r as writeText
};

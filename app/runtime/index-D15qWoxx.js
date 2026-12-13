import { invoke as a } from "./core-QuRYvMt8.js";
async function i(e, t) {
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
  i as writeText
};

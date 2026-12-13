import { invoke as i } from "./core-QuRYvMt8.js";
async function p(n, o) {
  await i("plugin:shell|open", {
    path: n,
    with: o
  });
}
export {
  p as open
};

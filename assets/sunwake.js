// All three surfaces work with the static player and latest download links.
// Only replace the download alongside the metadata for that specific build.
(async () => {
  const source = "https://raw.githubusercontent.com/mrjeeves/Sunwake/main/latest.json";
  const releases = "https://github.com/mrjeeves/Sunwake/releases";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(source, {
      credentials: "omit", referrerPolicy: "no-referrer", redirect: "error",
      cache: "no-cache", signal: controller.signal,
    });
    if (!response.ok) return;
    const manifest = await response.text();
    if (manifest.length > 16384) return;
    const app = JSON.parse(manifest);
    if (app.id !== "games.sunwake" || app.name !== "Sunwake" ||
        typeof app.version !== "string" || !/^\d{1,6}\.\d{1,6}\.\d{1,6}$/.test(app.version) ||
        !Number.isSafeInteger(app.bytes) || app.bytes < 1 ||
        typeof app.sha256 !== "string" || !/^[a-f0-9]{64}$/.test(app.sha256)) return;

    const tag = "v" + app.version;
    const download = releases + "/download/" + tag + "/Sunwake.amsapp";
    const release = releases + "/tag/" + tag;
    if (app.download !== download || app.release !== release) return;

    const size = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(app.bytes / 1e6);
    function show(field, value) {
      for (const node of document.querySelectorAll("[data-sunwake-" + field + "]")) {
        node.textContent = value;
      }
    }
    show("version", tag);
    show("size", size + " MB");
    show("bytes", app.bytes.toLocaleString("en-US") + " bytes");
    show("digest", app.sha256);
    if (app.multiplayer === true && Number.isInteger(app.players) && app.players > 1 && app.players <= 100) {
      show("players", "Up to " + app.players + " players");
    }
    for (const link of document.querySelectorAll("[data-sunwake-release]")) link.href = release;
    for (const link of document.querySelectorAll("[data-sunwake-download]")) link.href = download;
    for (const node of document.querySelectorAll("[data-sunwake-details]")) node.hidden = false;
  } catch {
    // Offline, timed out or malformed. Keep the publisher's stable links.
  } finally {
    clearTimeout(timeout);
  }
})();

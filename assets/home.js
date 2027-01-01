// Keep bookmarks to the old root-mounted app working. Website anchors win
// when a name is shared (notably #features and #agent-skill).
function followAppBookmark() {
  const id = location.hash === "#rooms" ? "chat" : location.hash.slice(1);
  if (id === "tour-request" || id === "sunwake-request") {
    location.replace("features/apps/sunwake/#sunwake-request");
    return;
  }
  if (id === "built-in" || id === "built-in-title") {
    location.replace("features/apps/#browse");
    return;
  }
  if (!id || document.getElementById(id)) return;
  const shortcuts = ["tasks", "home", "overview", "devices", "normal", "advanced", "fleet", "network",
    "remote", "remote-control", "private-networking", "always-on", "sites", "mapped-drives",
    "files", "terminal", "chat", "performance", "agents"];
  if (shortcuts.includes(id)) location.replace("app/" + location.search + "#" + id);
}
followAppBookmark();
window.addEventListener("hashchange", followAppBookmark);

const preview = document.getElementById("screenshot");
if (typeof preview.showModal === "function") {
  for (const shot of document.querySelectorAll(".product-shot")) {
    shot.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = preview.querySelector("img");
      image.src = shot.querySelector("img").currentSrc || shot.href;
      image.alt = shot.querySelector("img").alt;
      preview.querySelector("form span").textContent = shot.closest("article").querySelector("h2, h3").textContent;
      preview.showModal();
    });
  }
  preview.addEventListener("click", event => {
    if (event.target === preview) preview.close();
  });
}

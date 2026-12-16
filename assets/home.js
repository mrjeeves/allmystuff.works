// Keep bookmarks to the old root-mounted app working. Website anchors win
// when a name is shared (notably #features and #agent-skill).
function followAppBookmark() {
  const id = location.hash === "#rooms" ? "chat" : location.hash.slice(1);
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
      image.src = shot.href;
      image.alt = shot.querySelector("img").alt;
      preview.querySelector("form span").textContent = shot.closest("article").querySelector("h2").textContent;
      preview.showModal();
    });
  }
  preview.addEventListener("click", event => {
    if (event.target === preview) preview.close();
  });
}

const grid = document.querySelector(".feature-grid");
const controls = document.querySelector(".switch");
const cards = [...grid.querySelectorAll(".feature-card")].map(link => ({
  link, guide: link.href, description: link.querySelector("p").textContent,
}));
function showShortcuts(enabled) {
  grid.classList.toggle("shortcuts", enabled);
  controls.firstElementChild.setAttribute("aria-pressed", String(!enabled));
  controls.lastElementChild.setAttribute("aria-pressed", String(enabled));
  for (const { link, guide, description } of cards) {
    const { task, summary } = link.dataset;
    link.closest("li").hidden = enabled && !task;
    if (!task) continue;
    link.href = enabled ? "app/#" + task : guide;
    link.querySelector("p").textContent = enabled ? summary : description;
    link.querySelector(".card-arrow").textContent = enabled ? "↗" : "→";
  }
}
controls.firstElementChild.addEventListener("click", () => showShortcuts(false));
controls.lastElementChild.addEventListener("click", () => showShortcuts(true));
controls.hidden = false;
for (const link of document.querySelectorAll('a[href="#features"]')) {
  link.addEventListener("click", () => showShortcuts(false));
}

const copyStatus = document.getElementById("copy-status");
const choices = document.querySelector(".request-choices");
const request = document.getElementById("first-request");
const initialRequest = request.textContent;
const copyRequest = document.querySelector('[data-copy="first-request"]');
const copyLabel = copyRequest.textContent;

for (const choice of choices.querySelectorAll("button")) {
  choice.addEventListener("click", () => {
    if (choice.getAttribute("aria-pressed") === "true") return;
    choices.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
    choice.setAttribute("aria-pressed", "true");
    request.textContent = choice.dataset.request || initialRequest;
    copyRequest.textContent = copyLabel;
    copyStatus.textContent = "";
  });
}
choices.hidden = false;

for (const button of document.querySelectorAll("[data-copy]")) {
  const source = document.getElementById(button.dataset.copy);
  const originalLabel = button.textContent;
  let resetLabel;
  button.hidden = false;

  button.addEventListener("click", async () => {
    clearTimeout(resetLabel);
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      button.textContent = "Copied";
      copyStatus.textContent = "Copied to the clipboard.";
    } catch {
      source.focus();
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(source);
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "Selected";
      copyStatus.textContent = "Text selected. Use your keyboard or device menu to copy it.";
    }
    resetLabel = setTimeout(() => {
      button.textContent = originalLabel;
      copyStatus.textContent = "";
    }, 2400);
  });
}

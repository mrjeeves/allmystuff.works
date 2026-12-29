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

// With JS disabled these are ordinary links to screenshots and guides.
function makePicker(group, select) {
  const links = [...group.querySelectorAll("a")];
  const buttons = links.map(link => {
    const button = document.createElement("button");
    button.type = "button";
    if (link.dataset.request) button.dataset.request = link.dataset.request;
    button.append(...link.childNodes);
    link.replaceWith(button);
    button.addEventListener("click", () => {
      buttons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      select(link, button);
    });
    return button;
  });
  buttons[0].click();
}

const stage = document.querySelector(".stage");
const stepSummary = document.createElement("p");
stepSummary.className = "step-summary";
stepSummary.setAttribute("aria-live", "polite");
document.querySelector(".steps").after(stepSummary);
makePicker(document.querySelector(".steps"), (link, button) => {
  const shot = stage.querySelector("a");
  shot.href = link.href;
  const phone = shot.querySelector("source");
  if (phone && link.dataset.phone) phone.srcset = link.dataset.phone;
  shot.querySelector("img").src = link.href;
  shot.querySelector("img").alt = link.dataset.alt;
  stage.querySelector("h3").textContent = button.querySelector("strong").textContent;
  stepSummary.textContent = button.querySelector(".step-copy").textContent;
});

const workspace = document.querySelector(".workspace");
makePicker(document.querySelector(".app-grid"), link => {
  const { guide, task, summary, location, alt } = link.dataset;
  const slug = link.getAttribute("href").split("/")[1];
  const shot = workspace.querySelector(".product-shot");
  shot.href = link.dataset.preview || "assets/features/workspaces/" + slug + ".webp";
  shot.querySelector("img").src = shot.href;
  shot.querySelector("img").alt = alt;
  workspace.querySelector("h3").textContent = guide;
  workspace.querySelector("span").textContent = location;
  workspace.querySelector("p").textContent = summary;
  workspace.querySelector(".read-guide").href = link.href;
  workspace.querySelector(".ask-guide").href = link.href + "#ask";
  const open = workspace.querySelector(".open-task");
  open.href = task ? "app/#" + task : "download/";
  open.textContent = task ? "Open in web app ↗" : "Get desktop app ↓";
  workspace.hidden = false;
});

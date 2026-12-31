// All listings and chapters are visible in document order without JavaScript.
const catalog = document.querySelector(".catalog");
const search = catalog.querySelector("input");
const categories = catalog.querySelector(".categories");

const shelves = [...catalog.querySelectorAll(".shelf")];
const heading = catalog.querySelector(".shelf-heading");
const reset = heading.querySelector('[href="#browse"]');
const results = heading.querySelector("[role=status]");
const topics = document.querySelector(".topics");
const guide = document.querySelector(".chapters");
const chapters = [...guide.querySelectorAll(":scope > section")];
const entries = [...catalog.querySelectorAll(".shelf li")].map(item => ({
  item,
  text: item.dataset.keywords.toLowerCase(),
}));

function browse() {
  const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const selected = shelves.find(shelf => location.hash === "#" + shelf.id);
  const overview = !terms.length && !selected && location.hash !== "#all";
  categories.hidden = !overview;
  guide.hidden = !overview;
  reset.hidden = overview;
  let count = 0;
  for (const { item, text } of entries) {
    item.hidden = terms.length ? !terms.every(word => text.includes(word))
      : Boolean(selected && !selected.contains(item));
    if (!item.hidden) count++;
  }
  for (const shelf of shelves) shelf.hidden = !shelf.querySelector("li:not([hidden])");
  const single = selected && !terms.length;
  catalog.classList.toggle("single-shelf", !!single);
  heading.querySelector("h2").textContent = overview ? "Explore by task" : terms.length ? "Results"
    : single ? selected.querySelector("h3 span").textContent : "All apps";
  results.textContent = overview ? "" : count + (count === 1 ? " app" : " apps");
  catalog.querySelector(".no-results").hidden = count !== 0 || overview;
  for (const link of topics.querySelectorAll("a")) {
    if (overview && !document.getElementById(link.hash.slice(1)).hidden) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

const preview = document.getElementById("app-preview");
if (typeof preview.showModal === "function") {
  for (const row of catalog.querySelectorAll("[data-preview]")) {
    const { preview: src, alt, location: place } = row.dataset;
    const guide = row.querySelector("a");
    const name = guide.querySelector("strong").textContent;
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", "Preview " + name);
    button.setAttribute("aria-haspopup", "dialog");
    button.title = "Preview " + name;
    button.append(guide.querySelector("img"));
    row.prepend(button);
    button.addEventListener("click", () => {
      preview.querySelector("h2").textContent = name + " · " + place;
      preview.querySelector("img").src = preview.querySelector(".full-image").href = src;
      preview.querySelector("img").alt = alt;
      preview.querySelector("p").textContent = guide.querySelector("small").textContent;
      preview.querySelector(".read-guide").href = guide.href;
      preview.querySelector(".ask-guide").href = guide.href + "#ask";
      const open = preview.querySelector(".open-task");
      open.href = "../../download/";
      open.textContent = "Get desktop app ↓";
      preview.showModal();
    });
  }
  preview.addEventListener("click", event => {
    if (event.target === preview) preview.close();
  });
}
search.parentElement.hidden = false;
search.addEventListener("input", () => {
  history.replaceState({ search: search.value }, "");
  browse();
});
// A second click on the current fragment doesn't fire hashchange. Restore the
// target when a search has hidden it, including a guide opened via a bookmark.
for (const link of document.querySelectorAll('.apps-guide a[href^="#"]')) {
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (search.value && link.hash === location.hash) {
      history.replaceState(null, "");
      showTopic();
    }
  });
}

function showTopic() {
  search.value = history.state?.search || "";
  const target = document.getElementById(location.hash.slice(1));
  const current = chapters.find(section => section.contains(target)) || chapters[0];
  for (const section of chapters) section.hidden = section !== current;
  browse();

  if (shelves.includes(target) || location.hash === "#all" || target === catalog) {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (document.activeElement !== search) heading.querySelector("h2").focus({ preventScroll: true });
    return;
  }
  if (!current.contains(target)) return;
  const detail = target.closest("details");
  if (detail) detail.open = true;
  // A fragment in a previously hidden chapter has no native scroll target.
  const destination = detail || target;
  destination.scrollIntoView({ behavior: "instant" });
}

showTopic();
window.addEventListener("hashchange", showTopic);
// On a direct link the browser can scroll to the shelf after the script runs.
// Keep the return link visible, including when a font finishes loading late.
window.addEventListener("pageshow", event => {
  browse();
  if (!event.persisted && catalog.classList.contains("single-shelf")) {
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
  }
});

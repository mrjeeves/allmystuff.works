// Keep ordinary fragment links so a guide can open directly to any task.
// Without JavaScript all chapters remain readable in document order.
const topics = document.querySelector(".topics");
const chapters = [...document.querySelectorAll(".chapters > section")];

function showTopic() {
  const target = document.getElementById(location.hash.slice(1));
  const current = chapters.find(section => section.contains(target)) || chapters[0];
  for (const section of chapters) section.hidden = section !== current;
  for (const link of topics.querySelectorAll("a")) {
    if (link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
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

// Scene links also open the original captures when JavaScript is disabled.
const scene = document.querySelector(".scene");
const preview = scene.querySelector("img");
const choices = [...document.querySelectorAll(".previews a")];
const viewer = document.querySelector(".viewer");
let selected = 0;

function selectScene(index) {
  choices[selected].removeAttribute("aria-current");
  selected = (index + choices.length) % choices.length;
  const choice = choices[selected];
  choice.setAttribute("aria-current", "true");
  scene.href = choice.href;
  preview.src = choice.href;
  preview.alt = choice.querySelector("img").alt;
  if (viewer.open) {
    viewer.querySelector("div").replaceChildren(preview.cloneNode());
    viewer.querySelector("[role=status]").textContent = (selected + 1) + " / " + choices.length;
  }
}

for (const [index, choice] of choices.entries()) {
  choice.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectScene(index);
  });
}

if (viewer.showModal) {
  scene.setAttribute("aria-haspopup", "dialog");
  scene.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    viewer.showModal();
    selectScene(selected);
  });
  const [previous, next] = viewer.querySelectorAll("button");
  previous.addEventListener("click", () => selectScene(selected - 1));
  next.addEventListener("click", () => selectScene(selected + 1));
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") selectScene(selected - 1);
    if (event.key === "ArrowRight") selectScene(selected + 1);
  });
}

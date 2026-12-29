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

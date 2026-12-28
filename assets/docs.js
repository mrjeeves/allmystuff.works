const search = document.getElementById("find");
const groups = document.querySelectorAll("#directory section");
const empty = document.getElementById("no-guides");
const result = document.getElementById("result");

function filterGuides() {
  const terms = search.value.toLowerCase().trim().split(/\s+/);
  let count = 0;
  for (const group of groups) {
    let visible = 0;
    for (const row of group.querySelectorAll("li")) {
      const text = (row.querySelector(".topic").textContent + " " + row.dataset.keywords).toLowerCase();
      row.hidden = !terms.every(term => text.includes(term));
      if (!row.hidden) visible++;
    }
    group.hidden = !visible;
    count += visible;
  }
  empty.hidden = count > 0;
  result.textContent = terms[0] ? count + (count === 1 ? " guide" : " guides") : "";
}

function resetSearch() {
  search.value = "";
  filterGuides();
  search.focus();
}

document.getElementById("guide-search").hidden = false;
search.addEventListener("input", filterGuides);
search.addEventListener("keydown", event => {
  if (event.key === "Escape") resetSearch();
});
empty.querySelector("button").addEventListener("click", resetSearch);
window.addEventListener("pageshow", filterGuides);

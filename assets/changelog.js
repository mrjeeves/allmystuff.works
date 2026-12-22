const filters = document.querySelector("#filters");
const search = filters.querySelector("input");
const group = filters.querySelector("select");
const list = document.querySelector("#timeline");
const status = document.querySelector("#status");
const more = document.querySelector("#more");
const highlights = document.querySelector("#highlights");
const dates = new Intl.DateTimeFormat(undefined, {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});
const releasesUrl = "https://github.com/mrjeeves/AllMyStuff/releases/tag/v";

function add(parent, tag, text) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  parent.append(el);
  return el;
}

function appendRelease(release, latest, expand) {
  const row = add(list, "li");
  if (latest) row.className = "latest";
  else if (release.milestone) row.className = "milestone";
  const details = add(row, "details");
  details.open = expand;
  const summary = add(details, "summary");
  const meta = add(summary, "span");
  add(meta, "strong", "v" + release.version);
  add(meta, "time", dates.format(new Date(release.date))).dateTime = release.date;
  if (latest || release.milestone) add(meta, "small", latest ? "Latest" : "Milestone");
  add(summary, "b", release.items[0]?.title || "Release notes");
  release.items.forEach((note, i) => {
    if (i) add(details, "h2", note.title);
    const text = add(details, "p");
    if (note.platform && note.platform !== "all") add(text, "span", note.platform);
    text.append(note.detail);
  });
  add(details, "a", "View v" + release.version + " on GitHub ↗").href = releasesUrl + release.version;
}

function showTimeline(releases) {
  const series = r => r.version.split(".").slice(0, 2).join(".");
  for (const prefix of new Set(releases.map(series))) {
    group.add(new Option(prefix + ".x", prefix));
  }
  let matches;
  function showMore() {
    const start = list.childElementCount;
    for (const release of matches.slice(start, start + 15)) {
      appendRelease(release, release === releases[0], list.childElementCount === 0);
    }
    more.hidden = list.childElementCount >= matches.length;
  }
  function update() {
    const term = search.value.trim().toLowerCase();
    const milestones = group.value === "milestones";
    highlights.textContent = milestones ? "Show all releases" : "Show milestones";
    matches = releases.filter(r => {
      if (milestones && !r.milestone) return false;
      if (!milestones && group.value !== "all" && series(r) !== group.value) return false;
      return !term || ("v" + r.version).includes(term) ||
        r.items.some(n => (n.title + " " + n.detail).toLowerCase().includes(term));
    });
    status.textContent = matches.length ? matches.length + (matches.length === 1 ? " release" : " releases")
      : "No matching releases. Try another search or choose All releases.";
    list.replaceChildren();
    showMore();
  }
  search.addEventListener("input", update);
  group.addEventListener("change", update);
  highlights.addEventListener("click", () => {
    group.value = group.value === "milestones" ? "all" : "milestones";
    search.value = "";
    update();
    filters.scrollIntoView({block: "nearest"});
  });
  more.addEventListener("click", () => {
    const index = list.childElementCount;
    showMore();
    list.children[index]?.querySelector("summary").focus();
  });
  update();
  filters.hidden = false;
  highlights.hidden = false;
}

try {
  const response = await fetch(new URL("./releases.json", import.meta.url), { cache: "no-cache" });
  if (!response.ok) throw new Error("Release history unavailable");
  showTimeline(await response.json());
} catch {
  status.textContent = "Couldn’t load the timeline. You can still browse releases on GitHub.";
}

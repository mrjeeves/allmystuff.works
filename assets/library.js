// Listings and AMS destinations work without script. Enhance the catalog
// with search, legacy bookmark routing, screenshot viewing and link transfer.
(() => {
  const main = document.querySelector(".online");
  function browse() {
    const search = main.querySelector('input[type="search"]');
    const filters = main.querySelectorAll("[data-filter]");
    const picker = main.querySelector(".toolbar select");
    const products = Array.from(main.querySelectorAll(".product"), card => ({
      card,
      groups: card.dataset.groups.split(" "),
      words: [card.dataset.tags, card.dataset.id, card.querySelector(".identity").textContent,
        card.querySelector("p").textContent,
        card.querySelector(".play-modes") ? "multiplayer" : "",
        ...Array.from(card.querySelectorAll(".play-modes li"), item => item.textContent)
      ].join(" ").toLowerCase()
    }));
    const builtins = Array.from(main.querySelectorAll(".builtin"), card => ({
      card,
      words: ("built in built-in " + card.dataset.tags + " " + card.textContent).toLowerCase()
    }));
    const shelves = main.querySelectorAll(".shelf");
    let category = "all";

    function filter() {
      const terms = search.value.trim().toLowerCase().split(/\s+/);
      let count = 0;
      for (const { card, groups, words } of products) {
        card.hidden = !(category === "all" || groups.includes(category)) ||
          !terms.every(term => words.includes(term));
        if (!card.hidden) count++;
      }
      for (const { card, words } of builtins) {
        card.hidden = (category !== "all" && category !== "built-in") ||
          !terms.every(term => words.includes(term));
        if (!card.hidden) count++;
      }
      main.querySelector(".included").hidden = !builtins.some(({card}) => !card.hidden);
      for (const shelf of shelves) {
        shelf.hidden = !shelf.querySelector(".product:not([hidden])");
      }
      for (const button of filters) {
        button.setAttribute("aria-pressed", String(button.dataset.filter === category));
      }
      picker.value = category;
      main.querySelector(".collection").hidden = category !== "all" || !!search.value.trim();
      main.querySelector(".results").textContent = count === 1 ? "1 app" : count + " apps";
      main.querySelector(".empty").hidden = count !== 0;
    }

    function select(value) {
      category = value;
      const url = new URL(location.href);
      url.hash = category === "all" ? "" : category;
      history.replaceState(history.state, "", url);
      filter();
    }
    function reset() {
      search.value = "";
      select("all");
    }

    search.addEventListener("input", filter);
    for (const button of filters) {
      const value = button.dataset.filter;
      picker.add(new Option(value === "all" ? "All apps" : button.textContent, value));
      button.addEventListener("click", () => select(value));
    }
    picker.addEventListener("change", () => {
      select(picker.value);
    });
    main.querySelector(".empty button").addEventListener("click", () => {
      reset();
      search.focus();
    });
    main.querySelector(".toolbar").hidden = false;
    // Old bookmarks used a fragment to scroll to a card.
    function followListing() {
      const target = document.getElementById(location.hash.slice(1));
      const link = target?.matches(".product") && target.querySelector("a.listing");
      if (link) return location.replace(link.href);
      category = Array.from(filters).find(button => button.dataset.filter === location.hash.slice(1))?.dataset.filter || "all";
      filter();
    }
    followListing();
    window.addEventListener("hashchange", followListing);
  }
  if (main.querySelector(".catalogue")) browse();

  const viewer = main.querySelector(".viewer");
  if (viewer?.showModal) {
    const shots = Array.from(main.querySelectorAll(".capture"));
    let current = 0;
    const show = i => {
      current = (i + shots.length) % shots.length;
      const img = viewer.querySelector("img");
      img.src = shots[current].href;
      img.alt = shots[current].querySelector("img").alt;
      viewer.querySelector("span").textContent = (current + 1) + " / " + shots.length;
    };
    shots.forEach((shot, i) => shot.addEventListener("click", e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      show(i);
      if (!viewer.open) viewer.showModal();
    }));
    const [prev, next] = viewer.querySelectorAll("div button");
    prev.onclick = () => show(current - 1);
    next.onclick = () => show(current + 1);
    viewer.onkeydown = e => {
      if (e.key === "ArrowLeft") prev.click();
      if (e.key === "ArrowRight") next.click();
    };
    viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
  }

  const dialog = main.querySelector('dialog[aria-labelledby="transfer-title"]');
  if (!dialog.showModal) return;
  const field = dialog.querySelector("input");
  const status = dialog.querySelector('[role="status"]');
  field.addEventListener("click", () => field.select());
  for (const button of main.querySelectorAll("[data-copy-link]")) {
    button.hidden = false;
    button.addEventListener("click", async () => {
      const group = button.closest(".install");
      const link = new URL(group.querySelector(".browser").getAttribute("href"), "https://allmystuff.works");
      field.value = link.href;
      status.textContent = group.dataset.name;
      dialog.showModal();
      try {
        await navigator.clipboard.writeText(link.href);
        if (field.value === link.href) status.textContent = group.dataset.name + " link copied.";
      } catch {
        if (field.value !== link.href || !dialog.open) return;
        status.textContent = "Select the link for " + group.dataset.name + " and choose Copy.";
        field.focus();
        field.select();
      }
    });
  }
})();

// The catalog and both AMS destinations are static. Only filtering and
// transferring an install link to another copy of AMS need JavaScript.
(() => {
  const main = document.querySelector(".online");
  const search = main.querySelector('input[type="search"]');
  const filters = main.querySelectorAll("[data-filter]");
  const picker = main.querySelector(".toolbar select");
  const products = Array.from(main.querySelectorAll(".product"), card => ({
    card,
    groups: card.dataset.groups.split(" "),
    words: [card.dataset.tags, card.dataset.id, card.querySelector(".identity").textContent,
      card.querySelector("p").textContent].join(" ").toLowerCase()
  }));
  let category = "all";

  function filter() {
    const terms = search.value.trim().toLowerCase().split(/\s+/);
    let count = 0;
    for (const { card, groups, words } of products) {
      card.hidden = !(category === "all" || groups.includes(category)) ||
        !terms.every(term => words.includes(term));
      if (!card.hidden) count++;
    }
    for (const button of filters) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === category));
    }
    picker.value = category;
    main.querySelector(".collection").hidden = category !== "all" || !!search.value.trim();
    main.querySelector(".results").textContent = count === 1 ? "1 app" : count + " apps";
    main.querySelector(".empty").hidden = count !== 0;
  }

  function reset() {
    category = "all";
    search.value = "";
    filter();
  }

  search.addEventListener("input", filter);
  for (const button of filters) {
    const value = button.dataset.filter;
    picker.add(new Option(value === "all" ? "All apps" : button.textContent, value));
    button.addEventListener("click", () => {
      category = value;
      filter();
    });
  }
  picker.addEventListener("change", () => {
    category = picker.value;
    filter();
  });
  main.querySelector(".empty button").addEventListener("click", () => {
    reset();
    search.focus();
  });
  // Don't offer identical All and Games views for a single-category catalog.
  picker.hidden = main.querySelector(".filters").hidden = filters.length <= 2;
  main.querySelector(".toolbar").hidden = false;
  filter();
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches(".product[hidden]")) {
      reset();
      target.scrollIntoView();
    }
  });

  const dialog = main.querySelector("dialog");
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

// Trace the example once when it scrolls into view. The full result is static without JS.
const route = document.querySelector(".agent-route");
if (route && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.5) return;
    route.classList.add("show-transfer");
    observer.disconnect();
  }, { threshold: 0.5 });
  observer.observe(route);
}

// The request stays on this page until a visitor chooses to copy it or open a draft.
for (const panel of document.querySelectorAll(".skill-request, #agent-skill, .tour[data-skill]")) {
  const status = panel.querySelector('[role="status"]');
  const request = panel.querySelector("blockquote");
  const draft = panel.querySelector("[data-draft]:not([data-source])");
  const choices = panel.querySelector(".request-choices, .steps");
  const initialRequest = request.textContent.trim();
  const timers = new Map();

  function showDraft() {
    draft.href = "codex://new?prompt=" + encodeURIComponent(request.textContent.trim());
    draft.hidden = false;
  }
  showDraft();
  for (const link of panel.querySelectorAll("[data-draft][data-source]")) {
    const prompt = document.getElementById(link.dataset.source);
    link.href = "codex://new?prompt=" + encodeURIComponent(prompt.textContent.trim());
    link.hidden = false;
  }

  for (const button of panel.querySelectorAll("[data-copy]")) {
    const source = document.getElementById(button.dataset.copy);
    const label = button.textContent;
    button.hidden = false;
    button.addEventListener("click", async () => {
      clearTimeout(timers.get(button));
      const text = source.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        if (source.textContent.trim() !== text) return;
        button.textContent = "Copied";
        status.textContent = "Copied to the clipboard.";
      } catch {
        // A setup shortcut can point into the collapsed installation instructions.
        const details = source.closest("details");
        if (details) details.open = true;
        source.focus();
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(source);
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = "Selected";
        status.textContent = "Text selected. Use your keyboard or device menu to copy it.";
      }
      timers.set(button, setTimeout(() => {
        button.textContent = label;
        status.textContent = "";
      }, 2400));
    });
  }
  if (!choices) continue;

  const copy = panel.querySelector('[data-copy="' + request.id + '"]');
  const label = copy.textContent;
  const buttons = choices.querySelectorAll("button");
  for (const choice of buttons) {
    choice.addEventListener("click", () => {
      for (const item of buttons) item.setAttribute("aria-pressed", String(item === choice));
      request.textContent = choice.dataset.request || initialRequest;
      clearTimeout(timers.get(copy));
      copy.textContent = label;
      status.textContent = "";
      showDraft();
    });
  }
  choices.hidden = false;
}

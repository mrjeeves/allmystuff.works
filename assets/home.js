const copyStatus = document.getElementById("copy-status");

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

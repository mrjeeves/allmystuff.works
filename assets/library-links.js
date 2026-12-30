// The registered AMS handler is desktop-only. Keep the ordinary links usable
// without scripting, including an explicit web link beside each desktop link.
(() => {
  const scheme = "ams://library/add?";
  const mobile = navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod/.test(navigator.userAgent)
    || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let timer;
  function cancel() {
    clearTimeout(timer);
  }

  // Browsers don't report whether the OS accepted a custom protocol. Leave
  // the user alone if focus moves to AMS, a chooser, or another tab.
  window.addEventListener("blur", cancel);
  window.addEventListener("pagehide", cancel);
  document.addEventListener("visibilitychange", cancel);
  document.addEventListener("click", cancel, true);

  for (const link of document.querySelectorAll(`a[href^="${scheme}"]`)) {
    const preview = "/app/#library?" + link.getAttribute("href").slice(scheme.length);
    if (mobile) {
      link.href = preview;
      continue;
    }
    link.addEventListener("click", event => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey) return;
      // Let the original click launch AMS with the browser's user activation.
      timer = setTimeout(() => {
        if (!document.hidden && document.hasFocus()) location.assign(preview);
      }, 2500);
    });
  }
})();

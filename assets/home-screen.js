// Listen before the browser runtime loads. The native prompt can only be
// consumed once and must be opened directly from a user gesture.
const help = document.getElementById("home-screen");
const install = document.getElementById("install-now");
const apple = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 2);
let pending;

if (help && (navigator.userAgentData?.mobile || /Android/i.test(navigator.userAgent))) {
  window.addEventListener("beforeinstallprompt", event => {
    if (typeof event.prompt !== "function") return;
    event.preventDefault();
    pending = event;
    // Some browsers only make the offer after that first tap.
    if (help.open) install.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    pending = undefined;
    help.close();
  });
}

install?.addEventListener("click", addToHomeScreen);
help?.addEventListener("keydown", event => event.stopPropagation());

export async function addToHomeScreen() {
  if (pending) {
    install.hidden = true;
    help.close();
    const offer = pending;
    pending = undefined;
    try {
      await offer.prompt();
      return;
    } catch {
      // The browser may have withdrawn the offer since the page opened.
    }
  }
  document.getElementById(apple ? "apple-steps" : "browser-steps").hidden = false;
  help.showModal();
}

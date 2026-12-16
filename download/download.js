(() => {
  "use strict";

  const root = document.querySelector("#downloads");
  const select = (s) => root.querySelector(s);
  const latest = "https://github.com/mrjeeves/AllMyStuff/releases/latest";
  const button = select("#fy-btn");
  const web = select(".web-app");
  const meta = select("#fy-meta");
  const heading = select("#install-heading");
  const help = select("#install-help");
  const terminal = select("#terminal-install");
  const switchMethod = select("#switch-method");
  // Share the exact command with the static, bookmarkable instructions.
  select("#terminal-install code").textContent = select('[data-system="unix"] code').textContent;
  let manual = false;
  const mac = {
    label: "Mac", title: "Move AllMyStuff to Applications",
    step: "Open the .dmg file and drag AllMyStuff into Applications. Open it from there. You may see a warning because Apple hasn’t notarized this build.",
  };
  const linux = {
    label: "Linux", title: "Open the AppImage",
    step: "Right-click the file in Downloads. In Properties, allow it to run as a program, then double-click it.",
  };
  const formats = {
    windows: {
      label: "Windows", suffix: "_x64-setup.exe", system: "Windows 10 or 11 · x64",
      title: "Run the installer",
      step: "Open the AllMyStuff .exe file in Downloads. Follow the prompts, then open AllMyStuff from the Start menu.",
    },
    apple: { ...mac, suffix: "_aarch64.dmg", system: "macOS 11+ · Apple silicon" },
    intel: { ...mac, suffix: "_x64.dmg", system: "macOS 11+ · Intel" },
    amd64: { ...linux, suffix: "_amd64.AppImage", system: "AppImage · x86_64" },
    arm64: { ...linux, suffix: "_aarch64.AppImage", system: "AppImage · ARM64" },
  };

  function detectPlatform() {
    const ua = navigator.userAgent;
    if (/Android|iPhone|iPad|iPod|Mobile|CrOS/i.test(ua) ||
        (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "";
    if (/Windows/i.test(ua)) return "windows";
    if (/Macintosh|Mac OS X/i.test(ua)) return "mac";
    if (/Linux/i.test(ua)) return "linux";
    return "";
  }

  let release;
  const installer = (end) => release?.assets.find(asset =>
    asset?.name?.startsWith("AllMyStuff") && asset.name.endsWith(end) &&
    asset.browser_download_url?.startsWith("https://github.com/mrjeeves/AllMyStuff/releases/download/")
  );

  function render() {
    const os = select("input[name=platform]:checked")?.value;
    const arch = os && select(`input[name="${os}"]:checked`)?.value;
    const format = formats[arch || os];
    const digest = select("#digest");
    const unix = os === "mac" || os === "linux";
    const recommend = unix && !manual;

    select("#for-you").classList.toggle("unselected", !os);
    select("#platform-prompt").classList.toggle("sr-only", !!os);
    root.querySelectorAll("[data-platform]").forEach(el => {
      el.hidden = el.dataset.platform !== os || (recommend && el.classList.contains("variants"));
    });
    root.querySelectorAll("[data-system]").forEach(el => {
      el.toggleAttribute("data-first", el.dataset.system === (os === "windows" ? "windows" : "unix"));
    });
    button.hidden = !os || recommend;
    terminal.hidden = !recommend;
    switchMethod.hidden = !unix;
    switchMethod.textContent = manual ? "Use Terminal (recommended)" :
      os === "mac" ? "Download a .dmg instead" : "Download a Linux package instead";
    select("#launch-help").hidden = !recommend;
    help.hidden = recommend;
    web.classList.toggle("get-app", !os);
    digest.hidden = true;
    if (recommend) {
      select("#terminal-help").textContent = os === "mac"
        ? "Paste this command into Terminal and press Return. The installer detects your Mac’s chip."
        : "Paste this command into your terminal and press Enter. The installer detects your processor.";
      heading.textContent = "Open AllMyStuff";
      meta.textContent = [os === "mac" ? "macOS 11+ · Apple silicon or Intel" : "Linux · x86_64 or ARM64", release?.tag_name]
        .filter(Boolean).join(" · ");
      return;
    }
    if (!format) {
      meta.textContent = "Use AllMyStuff here, or choose a computer above to get the desktop app.";
      return;
    }

    heading.textContent = format.title;
    help.textContent = format.step;
    const asset = installer(format.suffix);
    button.href = asset?.browser_download_url || latest;
    const direct = asset || release === undefined;
    button.querySelector("span").textContent = direct
      ? "Download for " + format.label
      : "Find " + format.label + " download on GitHub";
    if (!asset) {
      meta.textContent = direct ? format.system :
        format.system + " · Look for " + format.suffix + " under Assets in the latest release.";
      return;
    }
    meta.textContent = [format.system, release.tag_name, asset.size && (asset.size / 1e6).toFixed(1) + " MB"]
      .filter(Boolean).join(" · ");
    if (/^sha256:[a-f0-9]{64}$/i.test(asset.digest)) {
      const hash = document.createElement("code");
      hash.textContent = asset.digest.slice(7);
      digest.replaceChildren(asset.name, document.createElement("br"), hash);
      digest.hidden = false;
    }
  }

  const platform = new URLSearchParams(location.search).get("platform");
  const detected = ["windows", "mac", "linux"].includes(platform) ? platform : detectPlatform();
  if (detected) select(`input[value="${detected}"]`).checked = true;
  if (/aarch64|arm64/i.test(navigator.userAgent)) select("input[value=arm64]").checked = true;
  select("#picker").addEventListener("change", event => {
    if (event.target.name === "platform") manual = false;
    render();
  });
  switchMethod.addEventListener("click", () => {
    manual = !manual;
    render();
    if (manual) select(".variants:not([hidden]) input:checked").focus();
    else select("#terminal-install button").focus();
  });
  render();
  select("#picker").hidden = false;

  // Match the selected platform again when the lookup completes. The user
  // may have switched platforms while the request was in flight.
  async function resolveDownloads() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    try {
      const response = await fetch("https://api.github.com/repos/mrjeeves/AllMyStuff/releases/latest",
        { signal: controller.signal, credentials: "omit" });
      if (!response.ok) throw new Error(response.status);
      const result = await response.json();
      if (!Array.isArray(result?.assets)) throw new Error("Missing release files");
      release = result;
      const links = [...root.querySelectorAll("a[data-asset-end]")];
      for (const link of links) {
        const asset = installer(link.dataset.assetEnd);
        if (asset) link.href = asset.browser_download_url;
      }
      select(".fallback").hidden = links.every(link => link.href !== latest);
    } catch {
      release = null;
    } finally {
      clearTimeout(timer);
      render();
    }
  }
  resolveDownloads();

  // Let bookmarks and in-page links open nested instructions, too.
  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !root.contains(target)) return;
    for (let el = target; el !== root; el = el.parentElement) {
      if (el.tagName === "DETAILS") el.open = true;
    }
    target.scrollIntoView({block: "start"});
  }
  window.addEventListener("hashchange", reveal);
  root.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener("click", () => {
    if (link.hash === location.hash) reveal();
  }));
  reveal();

  for (const code of root.querySelectorAll("pre code")) {
    const copy = document.createElement("button");
    copy.type = "button";
    if (terminal.contains(code)) copy.className = "get-app";
    copy.textContent = "Copy";
    copy.setAttribute("aria-live", "polite");
    let timer;
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        copy.textContent = "Copied";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        copy.textContent = "Selected · copy manually";
      }
      clearTimeout(timer);
      timer = setTimeout(() => { copy.textContent = "Copy"; }, 2500);
    });
    code.after(copy);
  }
})();

# allmystuff.works · GitHub Pages site

Static site, no build step.

## Deploy

1. Push the contents of this folder to a GitHub repo (the files, not the folder itself; `index.html` must be at the repo root).
2. Repo → Settings → Pages → Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Done. The site works from any subpath (all asset paths are relative).

Every push to `main` (including a PR merge) triggers the automatic
"pages build and deployment" run. If a deploy dies with GitHub's
transient "Deployment failed, try again later", re-run it from the
Actions tab, or merge any commit to `main` to kick a fresh one.

## Layout

The site is organized around one free app and its optional add-ons: the
software is the whole product; the hardware and the Private Line are extras you
add only if you need them. Each has a page of its own. The homepage gives
visitors a feature directory and the option to install the AllMyStuff agent
skill.

- `index.html`: the illustrated homepage feature directory and agent install
  options. The plain HTML works independently of `assets/home.js`, which adds
  copy buttons.
- `features/`: one page per feature, with an image, capabilities, and the
  steps to get started. The directory order and labels follow `gui/src/workspace-features.ts`
  in the app. The status previews in `assets/features/` and full screenshots in
  `assets/features/workspaces/` were captured from [AllMyStuff 0.3.3](https://github.com/mrjeeves/AllMyStuff/tree/5e1b5f8d72dcc93ff41a56b56daaada0ad861007)
  using sample devices, permissions, services, and performance readings. The old Device setup
  URL redirects to Fleet setup in Private networking. The Hardware KVM feature URL redirects
  to its controls in Remote control. The hardware product guide remains at `/hardware/`.
- `scripts/sync_navigation.py`: updates the shared header and footer in the
  checked-in HTML. Every content page includes the feature bar, with titles,
  links, and thumbnails from the homepage grid. After changing the grid or shared navigation, run
  `python scripts/sync_navigation.py`. Site validation checks for drift.
- `software/`: redirects for previous feature and console addresses.
- `hardware/`: optional, the CEC KVM line: OS-down recovery demo, wiring diagram, full specs. Plain HTML + vanilla JS, no framework.
- `service/`: the upcoming Private Line, a managed VPS with its own cec.direct subdomain, automatic TLS, and signaling/STUN/TURN services. The page compares it with the free shared layer and links to the CEC contact form.
- `linux/`: Linux in detail: remote control by desktop session (GNOME Wayland and X11 full control, other Wayland view-only via the portal, headless), native SMB drive mapping, packages, Always On, the honest limits of unattended access, and a troubleshooting checklist. Mirrors `AllMyStuff/docs/linux-remote-desktop.md`; keep the two in step. Plain HTML.
- `faq/`: every question, grouped by topic.
- `download/`: downloads for every platform, with a "for this machine" suggestion sniffed from the user agent (hidden on phones / when unsure) and a tabbed one-liner picker (macOS/Linux · Windows · from source, auto-picked, with copy buttons, the same wiring myownmesh.net uses). Static links to `releases/latest`; a small script upgrades them to direct versioned asset URLs via the GitHub API when reachable.
- `install.sh` / `install.ps1`: the one-liner URLs the site advertises (`curl -fsSL https://allmystuff.works/install.sh | sh`). They are thin stubs that fetch and run the canonical installers maintained in the app repo (`AllMyStuff/scripts/install.{sh,ps1}`), forwarding all flags: one source of truth, zero drift.

Notes:
- `support.js` loads React 18 from unpkg at runtime (pinned + SRI), so visitors need to be online, which they are; it's a website.
- The design-system files live under `ds/cec/` (no underscore-prefixed folders, so it deploys with or without Jekyll).

## Agent skill

The homepage links directly to [SKILL.md](https://raw.githubusercontent.com/mrjeeves/AllMyStuff/refs/heads/main/skills/allmystuff/SKILL.md). The Codex button and copyable prompt identify the repository and the `skills/allmystuff` folder that the installer needs. A terminal command is also available. Feature pages link back to these options. Maintain the skill in the app repository so installations and future updates use the same source.

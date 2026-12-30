"""Generate both the directory and the guide links from the AMS task table."""
from __future__ import annotations

import json
import re
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "scripts/guide_links.json"
SOURCE = "https://github.com/mrjeeves/AllMyStuff/blob/main/docs/"
# Group tasks here. The home page supplies the app names and each guide owns its icon.
GROUPS = {
    "Connect your devices": {
        "devices": "pair phone computer QR connect number invite claim laptop",
        "private-networking": "mesh networks venue discovery LAN Wi-Fi wifi",
        "always-on": "service background unattended reboot headless",
        "security": "lock PIN recovery password",
    },
    "Work on another computer": {
        "remote-control": "screen view control desktop KVM keyboard mouse",
        "terminal": "shell SSH amst CLI console",
        "sites": "services website server ports map TCP",
        "performance": "CPU GPU RAM memory traffic usage speed",
    },
    "Files and access": {
        "files": "Fleetfiles storage history transfer download offline",
        "mapped-drives": "drives mapping folders SMB share",
        "sharing": "permissions grants share external managers revoke",
        "support": "temporary access help Toolbox technician",
    },
    "Apps and conversations": {
        "apps": "app library create install make my own share updates games multiplayer voice",
        "agents": "Codex Claude skill install automation",
        "chat": "calls alerts messages attachments notifications video",
        "settings": "customize widgets Home layouts icons shortcuts",
    },
}


def guide_links(ams: Path | None = None) -> dict[str, list[str]]:
    if ams is None:
        return json.loads(INDEX.read_text(encoding="utf-8"))
    text = (ams / "docs/README.md").read_text(encoding="utf-8")
    start, end = "<!-- website-guides:start -->", "<!-- website-guides:end -->"
    if text.count(start) != 1 or text.count(end) != 1 or text.index(start) >= text.index(end):
        raise ValueError("Missing or misplaced website guide markers in AMS docs/README.md.")
    rows = text.partition(start)[2].partition(end)[0]
    links = {}
    pattern = (r"\| \[([^\]]+)\]\(([\w.-]+\.md(?:#[\w-]+)?)\) \| "
               r"\[[^\]]+\]\(https://allmystuff\.works/features/([\w-]+)/\) \|")
    for row in rows.strip().splitlines()[2:]:
        match = re.fullmatch(pattern, row.strip())
        if not match:
            raise ValueError(f"Invalid website guide in AMS docs/README.md: {row}")
        title, target, slug = match.groups()
        if not (ams / "docs" / target.partition("#")[0]).is_file():
            raise ValueError(f"Missing AMS source for {slug}: {target}")
        if slug in links:
            raise ValueError(f"Duplicate guide for {slug}")
        links[slug] = [title, target]
    if not links:
        raise ValueError("No website guides in the AMS documentation index.")
    return links


def index_text(links: dict[str, list[str]]) -> str:
    return json.dumps(links, ensure_ascii=False, indent=2, sort_keys=True) + "\n"


def app_icon(key: str) -> str:
    page = (ROOT / "features" / key / "index.html").read_text(encoding="utf-8")
    icon = re.search(r'class="app-origin"[^>]*><img [^>]*src="\.\./\.\./assets/apps/([\w.-]+)"', page)
    if not icon:
        raise ValueError(f"Missing app icon in {key}")
    return icon[1]


def directory(features, links: dict[str, list[str]]) -> str:
    names = {item.href.split("/")[1]: item.title for item in features}
    slugs = [key for group in GROUPS.values() for key in group]
    if len(set(slugs)) != len(slugs) or set(slugs) != set(names) or set(names) != set(links):
        raise ValueError("Each app needs one directory entry, homepage guide and AMS task link.")
    lines = []
    for heading, group in GROUPS.items():
        lines.append(f'      <section><h2>{escape(heading)}</h2>\n        <ul>')
        for key, keywords in group.items():
            title, target = links[key]
            name = escape(names[key])
            lines.append(f'''          <li id="{key}" data-keywords="{escape(keywords)}">
            <a class="topic" href="../features/{key}/">
              <img src="../assets/apps/{app_icon(key)}" alt="" width="40" height="40">
              <span><strong>{name}</strong>{escape(title)}</span>
            </a>
            <a class="steps" href="{SOURCE}{escape(target)}" aria-label="{name} instructions on GitHub">Steps <span aria-hidden="true">↗</span></a>
          </li>''')
        lines.append('        </ul>\n      </section>')
    return "\n".join(lines)


# The public catalog adds downloadable apps alongside the built-in task groups.
DOWNLOADS = {
    "sunwake": {
        "name": "Sunwake",
        "icon": "sunwake/icon.png",
        "summary": 'Flight adventure · <span data-sunwake-size>Download</span> <span data-sunwake-version></span>',
    },
}

# Stable deep links and short labels for the same groups as the task directory.
CATEGORIES = {
    "games": ("Games", {"sunwake": "flight game paper plane glider multiplayer friends adventure"}),
    "connect": ("Connections", GROUPS["Connect your devices"]),
    "remote": ("Remote tools", GROUPS["Work on another computer"]),
    "access": ("Files & access", GROUPS["Files and access"]),
    "personal": ("Apps & chat", GROUPS["Apps and conversations"]),
}


def catalog(features, links: dict[str, list[str]]) -> str:
    names = {item.href.split("/")[1]: item.title for item in features}
    names["apps"] = "App Library"
    names.update({key: app["name"] for key, app in DOWNLOADS.items()})
    icons = {key: app_icon(key) for key in links}
    icons.update({key: app["icon"] for key, app in DOWNLOADS.items()})
    keys = [key for _, group in CATEGORIES.values() for key in group]
    if sorted(keys) != sorted(names):
        raise ValueError("Each app needs one listing in the website catalog.")
    cards, shelves = [], []
    for slug, (label, group) in CATEGORIES.items():
        heading = escape(label)
        # Use a cover when available, or assemble a stack from the shelf itself.
        if slug == "games":
            art = '<img class="cover" src="../../assets/apps/sunwake/moonrise.jpg" alt="">'
        else:
            art = '<span class="stack">' + "".join(
                f'<img src="../../assets/apps/{icons[key]}" width="48" height="48" alt="">'
                for key in list(group)[:3]
            ) + '</span>'
        count = len(group)
        cards.append(f'''          <a href="#{slug}" class="category {slug}">
            {art}
            <strong>{heading}</strong><small>{count} {"app" if count == 1 else "apps"} →</small>
          </a>''')
        rows = []
        for key, keywords in group.items():
            if key in DOWNLOADS:
                href = f"{key}/"
                summary = DOWNLOADS[key]["summary"]
            else:
                href = "#fleet-libraries" if key == "apps" else f"../{key}/"
                summary = escape(links[key][0])
            rows.append(f'''            <li data-keywords="{escape(keywords)}">
              <a href="{href}">
                <img src="../../assets/apps/{icons[key]}" width="54" height="54" alt="">
                <span><strong>{escape(names[key])}</strong><small>{summary}</small></span>
              </a>
            </li>''')
        label = "Download for AMS" if all(key in DOWNLOADS for key in group) else "Built in"
        actions = ""
        if slug == "games":
            actions = '''
          <div class="library-links">
            <a href="ams://library/add?url=https%3A%2F%2Fallmystuff.works%2Flibraries%2Ffeatured.amslib">Open library in AMS ↗</a>
            <small><a href="/app/#library?url=https%3A%2F%2Fallmystuff.works%2Flibraries%2Ffeatured.amslib">Open in browser</a></small>
          </div>'''
        shelves.append(f'''        <section id="{slug}" class="shelf">
          <h3><span>{heading}</span> <small>{label}</small></h3>
          <ul>
{chr(10).join(rows)}
          </ul>{actions}
        </section>''')
    return "\n".join(['        <nav class="categories" aria-label="App categories">', *cards,
                      '        </nav>', *shelves])


def related(key: str, links: dict[str, list[str]], task: str | None) -> str:
    title, target = links[key]
    launch = ""
    if task:
        launch = f'\n          <a class="open-tool" href="../../app/#{escape(task)}">Open in web app →</a>'
    elif key in {"always-on", "mapped-drives", "performance"}:
        launch = '\n          <a class="open-tool" href="../../download/">Get desktop app ↓</a>'
    return f'''        <nav class="guide-more" aria-label="App and guides">{launch}
          <a href="../../docs/#{key}">All guides</a>
          <a href="{SOURCE}{escape(target)}">{escape(title)} <span aria-hidden="true">↗</span></a>
        </nav>'''

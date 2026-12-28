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
            page = (ROOT / "features" / key / "index.html").read_text(encoding="utf-8")
            icon = re.search(r'class="app-origin"[^>]*><img [^>]*src="\.\./\.\./assets/apps/([\w.-]+)"', page)
            if not icon:
                raise ValueError(f"Missing app icon in {key}")
            name = escape(names[key])
            lines.append(f'''          <li id="{key}" data-keywords="{escape(keywords)}">
            <a class="topic" href="../features/{key}/">
              <img src="../assets/apps/{icon[1]}" alt="" width="40" height="40">
              <span><strong>{name}</strong>{escape(title)}</span>
            </a>
            <a class="steps" href="{SOURCE}{escape(target)}" aria-label="{name} instructions on GitHub">Steps <span aria-hidden="true">↗</span></a>
          </li>''')
        lines.append('        </ul>\n      </section>')
    return "\n".join(lines)


def related(key: str, links: dict[str, list[str]]) -> str:
    title, target = links[key]
    return f'''        <nav class="guide-more" aria-label="Documentation">
          <a href="../../docs/#{key}">All guides</a>
          <a href="{SOURCE}{escape(target)}">{escape(title)} <span aria-hidden="true">↗</span></a>
        </nav>'''

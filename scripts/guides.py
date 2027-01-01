"""Generate both the directory and the guide links from the AMS task table."""
from __future__ import annotations

import json
from functools import cache
import re
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "scripts/guide_links.json"
SOURCE = "https://github.com/mrjeeves/AllMyStuff/blob/main/docs/"
GROUPS = json.loads((ROOT / "scripts/feature_map.json").read_text(encoding="utf-8"))
ENTRIES = {key: item for group in GROUPS for key, item in group["entries"].items()}


def group_for(key: str) -> dict:
    return next(group for group in GROUPS if key in group["entries"])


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


def listings(group, links):
    for key, entry in group["entries"].items():
        title = entry["name"]
        action = links[key][0] if key in links else entry["summary"]
        keywords = " ".join((title, key, group["title"], entry["keywords"], action, entry["summary"]))
        icon = entry.get("icon") or "apps/" + app_icon(key)
        yield key, escape(title), escape(entry.get("href", f"features/{key}/")), escape(icon), escape(keywords)


def directory(links: dict[str, list[str]]) -> str:
    lines = []
    for group in GROUPS:
        lines.append(f'      <section><h2>{escape(group["title"])}</h2>\n        <ul>')
        for key, name, href, icon, keywords in listings(group, links):
            action, target = links.get(key, (ENTRIES[key]["summary"], None))
            steps = (f'<a class="steps" href="{SOURCE}{escape(target)}" aria-label="{name} instructions on GitHub">Steps ↗</a>'
                     if target else "")
            lines.append(f'''          <li id="{key}" data-keywords="{keywords}">
            <a class="topic" href="../{href}">
              <img src="../assets/{icon}" alt="" width="40" height="40">
              <span><strong>{name}</strong>{escape(action)}</span>
            </a>{steps}
          </li>''')
        lines.append('        </ul>\n      </section>')
    return "\n".join(lines)


@cache
def sunwake_release() -> tuple[str, str]:
    # Read only the committed listing. CI verifies the signatures and package.
    directory = ROOT / "libraries"
    root = json.loads((directory / "featured.amslib").read_bytes().split(b"\n", 1)[1])
    games = next(c for c in root["categories"] if c["id"] == "games")
    if not re.fullmatch(r"\./[0-9a-f]{64}\.amslib", games["href"]):
        raise ValueError("Unexpected Games listing path")
    listing = json.loads((directory / games["href"]).read_bytes().split(b"\n", 1)[1])
    app = next(a for a in listing["apps"] if a["id"] == "games.sunwake")
    return f'v{escape(app["version"])}', f'{app["package"]["bytes"] / 1_000_000:.1f} MB'


def sunwake_label() -> str:
    return " · ".join(sunwake_release())


def device_choices(target: str) -> str:
    """Offer both routes without trying to detect a local install or redirecting."""
    if target == "ams":
        desktop, mobile = "download/", "app/"
        action, label = "Download AMS", "Get AllMyStuff"
    else:
        query = "url=https%3A%2F%2Fallmystuff.works%2Flibraries%2Ffeatured.amslib"
        label = "Open the AllMyStuff Domain Library"
        if target == "sunwake":
            query += "&amp;path=games&amp;app=games.sunwake"
            label = "Open Sunwake in the Domain Library"
        desktop, mobile = "ams://library/add?" + query, "/app/#library?" + query
        action = "Open in AMS"
    return f"""          <div class="device-choices" role="group" aria-label="{label}">
            <a class="computer" href="{desktop}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4" width="17" height="13" rx="2"/><path d="M2 20h20"/></svg>
              <span><strong>Desktop or laptop</strong><small>{action} {"↓" if target == "ams" else "↗"}</small></span>
            </a>
            <a class="mobile" href="{mobile}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10.5 19h3"/></svg>
              <span><strong>Phone or tablet</strong><small>Open web app →</small></span>
            </a>
          </div>"""


def agent_route(prefix: str) -> str:
    return f"""      <aside class="agent-route" aria-label="Example video transfer">
        <p>“Find the latest video in Exports on my studio PC and copy it to this laptop.”</p>
        <ol>
          <li><img src="{prefix}assets/apps/icon-files.webp" width="48" height="48" alt="">Studio PC<small>Exports</small></li>
          <li><img src="{prefix}assets/apps/icon-agents.webp" width="48" height="48" alt="">Your agent<small>Checks dates</small></li>
          <li><img src="{prefix}assets/apps/icon-devices.webp" width="48" height="48" alt="">Laptop<small>Downloads</small></li>
        </ol>
        <div class="transfer-result">
          <img src="{prefix}app/runtime/wallpapers/thumbs/beacon.webp" width="96" height="60" alt="A lighthouse at sunset">
          <div><strong>Lighthouse.mp4</strong><small>Copied to Downloads</small></div>
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="m7 12 3 3 7-7" stroke="#10222e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
      </aside>"""


def sunwake_prompt() -> str:
    return """          <blockquote id="sunwake-request" tabindex="-1">Use the AllMyStuff skill to install Sunwake from the Domain Library below. Keep my saves and follow updates there. Ask before switching sources or downgrading.
<code>https://allmystuff.works/<wbr>libraries/featured.amslib</code></blockquote>
          <div class="skill-actions">
            <button type="button" data-copy="sunwake-request" hidden>Copy request</button>
            <a data-draft hidden>Open in Codex ↗</a>
          </div>
          <span role="status"></span>"""


def catalog(links: dict[str, list[str]]) -> str:
    cards, shelves = [], []
    for group in GROUPS:
        slug, heading = group["id"], escape(group["title"])
        cards.append(f'          <a href="#{slug}">{heading}</a>')
        rows = []
        for key, name, href, icon, keywords in listings(group, links):
            item = ENTRIES[key]
            if item.get("docsOnly"):
                continue
            summary = escape(item["summary"])
            if key == "sunwake":
                summary = "From our Domain Library · " + sunwake_label()
            url = "#fleet-libraries" if key == "apps" else "../../" + href
            attrs = ' id="games"' if key == "sunwake" else ""
            if "alt" in item:
                preview = item.get("preview", f"assets/features/workspaces/{key}.webp")
                attrs += (f' data-preview="../../{escape(preview)}" data-alt="{escape(item["alt"])}"'
                          f' data-location="{escape(item["location"])}"')
            rows.append(f'''            <li data-keywords="{keywords}"{attrs}>
              <a href="{url}">
                <img src="../../assets/{icon}" width="54" height="54" alt="">
                <span><strong>{name}</strong><small>{summary}</small></span>
              </a>
            </li>''')
        shelves.append(f'''        <section id="{slug}" class="shelf">
          <h3><span>{heading}</span></h3>
          <ul>
{chr(10).join(rows)}
          </ul>
        </section>''')
    return "\n".join(['        <nav class="categories" aria-label="App categories">', *cards,
                      '        </nav>', *shelves])


def related(key: str, links: dict[str, list[str]]) -> str:
    item = ENTRIES[key]
    task = item.get("task")
    nxt = item["next"]
    target = f'../{nxt}/'
    next_label = ENTRIES[nxt]["name"]
    title, source = links[key]
    launch = ""
    if task:
        launch = f'\n          <a class="open-tool" href="../../app/#{escape(task)}">Open in web app →</a>'
    elif key in {"always-on", "mapped-drives", "performance"}:
        launch = '\n          <a class="open-tool" href="../../download/">Get desktop app ↓</a>'
    return f'''        <nav class="guide-more" aria-label="App and guides">
          <a href="../../docs/#{key}">All guides</a>
          <a href="{SOURCE}{escape(source)}">{escape(title)} <span aria-hidden="true">↗</span></a>
          <a href="{target}">Next · {escape(next_label)} →</a>{launch}
        </nav>'''

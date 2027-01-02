"""Render the reachable signed catalog. Old packages on disk are not listings."""
import base64
from hashlib import sha256
from html import escape
import json
from pathlib import Path
import re
from urllib.parse import urlencode

URL = "https://allmystuff.works/libraries/featured.amslib"
SUNWAKE = "games.sunwake"
COPY = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v13h2"/></svg>'
DESKTOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4" width="17" height="13" rx="2"/><path d="M2 20h20"/></svg>'


def actions(name: str, path=(), app_id=None) -> str:
    params = {"url": URL}
    if path:
        params["path"] = "/".join(path)
    if app_id:
        params["app"] = app_id
    query = escape(urlencode(params))
    kind = "app" if app_id else "library"
    desktop = "Get in AMS" if app_id else "Add library"
    return f'''<div class="install" role="group" aria-label="{escape(name)}" data-name="{escape(name)}">
          <a class="native" href="ams://library/add?{query}">{DESKTOP}{desktop}</a>
          <button type="button" hidden data-copy-link>{COPY}Copy {kind} link</button>
          <a class="browser" href="/app/#library?{query}">Open web app <span aria-hidden="true">↗</span></a>
        </div>'''


def catalog(root: Path) -> tuple[str, dict[Path, bytes]]:
    directory = root / "libraries"
    icons = {}
    entries = {}
    categories = {}

    def visit(data, path=(), names=()):
        # The CI signature test verifies the publisher and all referenced bytes.
        page = json.loads(data.split(b"\n", 1)[1])
        if page["url"] != URL or page["page"] != (path[-1] if path else "root"):
            raise ValueError("Wrong Domain Library page")
        for item in page.get("apps", []):
            ident = item["id"]
            if (len(ident) > 80 or not re.fullmatch(r"[a-z][a-z0-9_-]*(?:\.[a-z0-9_-]+)*", ident)
                    or item["visibility"] != "public"):
                raise ValueError("Only public listings can appear online")
            if ident in entries:
                if entries[ident]["package"] != item["package"]:
                    raise ValueError("Conflicting listing for " + ident)
                entries[ident]["categories"].append(path[0] if path else "root")
                continue
            icon = item.get("icon", "")
            src = "../assets/apps/icon-library.svg"
            if icon.startswith("data:image/png;base64,"):
                image = base64.b64decode(icon.split(",", 1)[1], validate=True)
                if len(image) > 32768 or not image.startswith(b"\x89PNG\r\n\x1a\n"):
                    raise ValueError("Unexpected app icon")
                src = f"../assets/library/{ident}.png"
                icons[root / "assets/library" / f"{ident}.png"] = image
            entries[ident] = dict(item, src=src, path=path, names=names,
                                  categories=[path[0] if path else "root"])
        for category in page.get("categories", []):
            ref, code = category["href"], category["id"]
            if (len(path) >= 4 or not re.fullmatch(r"[a-z0-9][a-z0-9_-]{0,47}", code)
                    or not re.fullmatch(r"\./[a-f0-9]{64}\.amslib", ref)):
                raise ValueError("Unexpected category path")
            child = (directory / ref).read_bytes()
            if ref != "./" + sha256(child).hexdigest() + ".amslib" or len(child) != category["bytes"]:
                raise ValueError("Category mismatch")
            if not path:
                categories[code] = category["title"]
            visit(child, (*path, code), (*names, category["title"]))

    visit((directory / "featured.amslib").read_bytes())
    if any(not a["path"] for a in entries.values()):
        categories["root"] = "Other apps"
    categories = {code: title for code, title in categories.items()
                  if any(code in entry["categories"] for entry in entries.values())}
    filters = "".join(f'<button type="button" data-filter="{key}" aria-pressed="false">{escape(title)}</button>'
                      for key, title in categories.items())
    rows = []
    for item in sorted(entries.values(), key=lambda a: (a["id"] != SUNWAKE, a["name"].casefold())):
        ident = item["id"]
        feature = ident == SUNWAKE
        name = escape(item["name"])
        categories_text = " ".join(item["categories"])
        section = escape(" · ".join(item["names"]) or "Other apps")
        tags = escape(" ".join(item["tags"]))
        size = item["package"]["bytes"]
        amount = f"{size / 1_000_000:.1f} MB" if size >= 1_000_000 else f"{max(1, round(size / 1000))} KB"
        description = item.get("description", "")
        # These signed 0.3.0 descriptions predate the host APIs. Show the
        # first compatible AMS version until the publisher updates the copy.
        requirements = {
            "home.qr": ("Live scanning needs AMS camera support. Use import on 0.6.31.",
                        "Scan with your camera in AMS 0.6.32 or later."),
            "home.recorder": ("Live recording needs AMS microphone support. Use import on 0.6.31.",
                              "Record with your microphone in AMS 0.6.32 or later."),
            "home.scanner": ("Taking photos needs AMS camera support. Use import on 0.6.31.",
                             "Photograph pages in AMS 0.6.32 or later."),
            "home.weather": ("Live forecasts need the AMS Weather feed, unavailable in AMS 0.6.31.",
                             "Live forecasts need AMS 0.6.32 or later."),
        }
        if ident in requirements and item["version"] == "0.3.0":
            description = description.replace(*requirements[ident])
        if feature and not description:
            description = "Fold into a paper plane and explore ten regions, solo or with up to five friends."
        more = ""
        if feature:
            more = '<a class="story" href="../features/apps/sunwake/">Explore Sunwake →</a>'
        elif "Co-Editing" in item["tags"]:
            more = '<span class="coedit">Co-Editing · AMS 0.6.31+</span>'
        rows.append(f'''      <article class="product{' spotlight' if feature else ''}" id="app-{ident}" data-id="{ident}" data-groups="{categories_text}" data-tags="{tags}">
        <div class="identity">
          <img src="{item['src']}" alt="" width="64" height="64" {'fetchpriority="high"' if feature else 'loading="lazy"'}>
          <div><span>{section}</span><h2>{name}</h2></div>
        </div>
        <p>{escape(description)}</p>
        <div class="facts"><span>v{escape(item['version'])} · {amount}</span>{more}</div>
        {actions(item['name'], item['path'], ident)}
      </article>''')
    total = len(entries)
    count = f"{total} app" + ("s" if total != 1 else "")
    collection = f'''      <aside class="collection" aria-label="Add the whole library">
        <img src="../assets/apps/icon-library.svg" alt="" width="56" height="56">
        <h2>Keep the library in AMS</h2>
        <p>Browse all {count} in App Library. You choose which ones to install on your fleet.</p>
        {actions("AllMyStuff Domain Library")}
      </aside>'''
    rows.insert(1 if SUNWAKE in entries else 0, collection)
    return f'''    <div class="toolbar" hidden>
      <label class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input type="search" placeholder="Search apps" aria-label="Search apps and tags" autocomplete="off">
      </label>
      <div class="filters" role="group" aria-label="Categories">
        <button type="button" data-filter="all" aria-pressed="true">All</button>{filters}
      </div>
      <select aria-label="Filter by category"></select>
    </div>
    <div class="catalogue">
{chr(10).join(rows)}
    </div>''', icons

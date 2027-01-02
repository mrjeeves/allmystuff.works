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
# Live room limits come from the package. These additional ways to play
# are implemented inside the games and have no AMSAPP2 manifest fields.
CHAT_TURNS = {"lettergrove", "home.chess", "home.checkers"}
PASS_AND_PLAY = {"lettergrove", "home.chess", "home.checkers"}
PLAY_ICONS = {
    "live": '<circle cx="9" cy="7" r="3.5"/><path d="M2 20v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2M16 4a3.5 3.5 0 0 1 0 7m2 3c2.4.5 4 2 4 4.5V20"/>',
    "chat": '<path d="M7 18H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-6l-6 4zM7 9h10M7 13h6"/>',
    "pass": '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2M3 7v10m-2-2 2 2 2-2M21 17V7m-2 2 2-2 2 2"/>',
}


def play_modes(directory: Path, item: dict) -> str:
    # Editors also use live rooms for collaboration. Keep their Co-Editing
    # label without describing ordinary collaborators as players.
    if "games" not in item["categories"] and "Games" not in item["tags"]:
        return ""
    package = item["package"]
    ident = item["id"]
    if not re.fullmatch(r"\./[a-f0-9]{64}(?:\.[a-f0-9]{64})?\.amsapp", package["href"]):
        raise ValueError("Unexpected package path for " + ident)
    # Only inspect the bounded manifest of this release. CI checks the
    # signed package hash. Never unpack an app to render its listing.
    with (directory / package["href"]).open("rb") as stream:
        if stream.read(8) != b"AMSAPP2\n":
            raise ValueError("Missing package header for " + ident)
        header = stream.readline(1024 * 1024)
        if not header.endswith(b"\n"):
            raise ValueError("Invalid package manifest for " + ident)
        manifest = json.loads(header)
    if manifest["id"] != ident or manifest["version"] != item["version"]:
        raise ValueError("Package does not match the listing for " + ident)
    page = manifest.get("page", {})
    modes = []
    if page.get("multiplayer") is True:
        count = page.get("players", 8)
        if type(count) is not int or not 2 <= count <= 8:
            raise ValueError("Invalid room size for " + ident)
        players = "2" if count == 2 else f"2–{count}"
        modes.append(("live", f"Live · {players} players"))
    if ident in CHAT_TURNS:
        modes.append(("chat", "Chat turns"))
    if ident in PASS_AND_PLAY:
        modes.append(("pass", "Pass & play"))
    if not modes:
        return ""
    items = "".join(
        f'<li class="{kind}"><svg viewBox="0 0 24 24" aria-hidden="true">{PLAY_ICONS[kind]}</svg>{escape(label)}</li>'
        for kind, label in modes)
    return f'<ul class="play-modes" aria-label="Multiplayer">{items}</ul>'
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
    desktop = "Open in AMS" if app_id else "Add library"
    return f'''<div class="install" role="group" aria-label="{escape(name)}" data-name="{escape(name)}">
          <a class="native" href="ams://library/add?{query}">{DESKTOP}{desktop}</a>
          <button type="button" hidden data-copy-link>{COPY}Copy {kind} link</button>
          <a class="browser" href="/app/#library?{query}">Open web app <span aria-hidden="true">↗</span></a>
        </div>'''


def gallery(root, ident):
    if ident == SUNWAKE:
        return [root / "assets/apps/sunwake" / (name + ".jpg") for name in
                ("bay-crossing", "suncrown-phone", "moon-orchard", "lotus-express", "first-post")]
    folder = root / "libraries/screens"
    return [folder / f"{ident}-{name}.png" for name in ("desktop", "phone", "game", "fish")
            if (folder / f"{ident}-{name}.png").is_file()]


def detail(root, entry, siblings, header, footer, template, files, screen_index):
    ident, title = entry["id"], escape(entry["name"])
    canonical = f"https://allmystuff.works/library/{ident}/"
    icon = "../" + entry["src"]
    description = escape(entry["summary"])
    section = escape(" · ".join(entry["names"]) or "Other apps")
    tags = "".join(f"<span>{escape(tag)}</span>" for tag in entry["tags"] if tag not in entry["names"])
    images = []
    refs = []
    for path in gallery(root, ident):
        src = path.relative_to(root).as_posix()
        data = path.read_bytes()
        if not 0 < len(data) <= 2 * 1024 * 1024:
            raise ValueError(f"Screenshot exceeds 2 MiB: {src}")
        refs.append(dict(href="/" + src, sha256=sha256(data).hexdigest(), bytes=len(data)))
        device = "phone" if "phone" in path.stem else "desktop" if "desktop" in path.stem else "gameplay"
        alt = f"{title} · {device} · {len(images)+1}"
        images.append(f'<a class="capture" href="../../{src}" aria-label="Enlarge {alt}"><img src="../../{src}" alt="{alt}"></a>')
    gallery_html = ""
    if images:
        if len(refs) > 6 or sum(ref["bytes"] for ref in refs) > 8 * 1024 * 1024:
            raise ValueError(f"Screenshot gallery too large for AMS: {ident}")
        screen_index[entry["package"]["sha256"]] = refs
        gallery_html = f'''<section class="screens" aria-label="Screenshots">
        <h2>Screenshots</h2>
        <div class="reel">{"".join(images)}</div>
      </section>'''
    og = refs[0]["href"] if refs else "/" + entry["src"].removeprefix("../")
    related = "".join(f'''<a href="../{a["id"]}/"><img src="../{a["src"]}" alt="" width="48" height="48">
          <span>{escape(a["name"])}</span></a>''' for a in siblings[:4])
    more = f'<section class="related"><h2>More in {escape(entry["names"][0])}</h2><div>{related}</div></section>' if related else ""
    help_link = '<a class="story" href="../../features/apps/sunwake/#sunwake-request">Ask your agent to install Sunwake →</a>' if ident == SUNWAKE else ""
    coedit = '\n        <div><dt>Co-Editing</dt><dd>AMS 0.6.31+</dd></div>' if 'Co-Editing' in entry["tags"] else ""
    if ident.startswith("home."):
        coedit += '\n        <div><dt>Full feature set</dt><dd>AMS 0.6.34+</dd></div>'
    styles = template[template.index('  <link rel="icon"'):template.index('</head>')].replace('"../', '"../../')
    transfer = template[template.index('    <dialog aria-labelledby="transfer-title"'):template.index('  </main>')]
    html = f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title} · App Library · AllMyStuff</title>
  <meta name="description" content="{description}">
  <link rel="canonical" href="{canonical}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="{title} · AllMyStuff">
  <meta property="og:description" content="{description}">
  <meta property="og:url" content="{canonical}">
  <meta property="og:image" content="https://allmystuff.works{og}">
{styles}</head>
<body>
  <!-- generated-library-detail -->
  <!-- site-header:start -->
{header}
  <!-- site-header:end -->
  <main class="online detail">
    <div class="wrap">
      <a class="library-back" href="../">‹ App Library</a>
      <section class="mast" aria-labelledby="app-title">
        <img width="108" height="108" src="{icon}" alt="">
        <div><span>{section}</span><h1 id="app-title">{title}</h1></div>
        {actions(entry["name"], entry["path"], ident)}
      </section>
      <p class="summary">{description}</p>{entry["modes"]}
      <dl class="facts">
        <div><dt>Publisher</dt><dd>AllMyStuff</dd></div>
        <div><dt>Version</dt><dd>{escape(entry["version"])}</dd></div>
        <div><dt>Download</dt><dd>{entry["amount"]}</dd></div>{coedit}
      </dl>
      {gallery_html}
      <section class="about"><h2>On your devices</h2>
        <p>Choose <strong>Get</strong> in AMS to install {title}. Its icon appears on your fleet’s Home. Other devices download the app when you open it.</p>
        <div class="tags">{tags}</div>{help_link}
      </section>
      {more}
    </div>
{transfer}    <dialog class="viewer" aria-label="Screenshot">
      <form method="dialog"><button aria-label="Close">×</button></form>
      <img alt="">
      <div><button aria-label="Previous screenshot">‹</button><span aria-live="polite"></span><button aria-label="Next screenshot">›</button></div>
    </dialog>
  </main>
  <!-- site-footer:start -->
{footer}
  <!-- site-footer:end -->
</body>
</html>
'''
    files[root / "library" / ident / "index.html"] = html


def catalog(root: Path, header, footer, template, tools) -> tuple[str, dict[Path, bytes | str]]:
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
    shelves = {code: [] for code in categories}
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
        item.update(summary=description or f"Get {item['name']} for your AllMyStuff fleet.", amount=amount,
                    modes=play_modes(directory, item))
        more = ""
        if feature:
            more = '<a class="story" href="./games.sunwake/">Explore Sunwake →</a>'
        elif "Co-Editing" in item["tags"]:
            more = '<span class="coedit">Co-Editing · AMS 0.6.31+</span>'
        target = rows if feature else shelves[item["categories"][0]]
        target.append(f'''      <article class="product{' spotlight' if feature else ''}" id="app-{ident}" data-id="{ident}" data-groups="{categories_text}" data-tags="{tags}">
        <div class="identity">
          <img src="{item['src']}" alt="" width="64" height="64" {'fetchpriority="high"' if feature else 'loading="lazy"'}>
          <div><span>{section}</span><h2><a class="listing" href="./{ident}/">{name}</a></h2></div>
        </div>
        <p>{escape(description)}</p>
        <div class="facts">{item["modes"]}<span>v{escape(item['version'])} · {amount}</span>{more}</div>
        {actions(item['name'], item['path'], ident)}
      </article>''')
    screen_index = {}
    for item in entries.values():
        siblings = [other for other in entries.values() if other["id"] != item["id"] and
                    item["names"] and other["categories"][0] == item["categories"][0]]
        siblings.sort(key=lambda a: (a["path"] != item["path"], a["name"].casefold()))
        detail(root, item, siblings, header, footer, template, icons, screen_index)
    icons[directory / "screens/index.json"] = json.dumps(screen_index, sort_keys=True, indent=2) + "\n"
    total = len(entries)
    count = f"{total} app" + ("s" if total != 1 else "")
    collection = f'''      <aside class="collection" aria-label="Add the whole library">
        <img src="../assets/apps/icon-library.svg" alt="" width="56" height="56">
        <h2>Add this collection</h2>
        <p>Keep all {count} in your AMS App Library. Choose which ones to install whenever you’re ready.</p>
        {actions("AllMyStuff Domain Library")}
      </aside>'''
    rows.append(collection)
    shortcuts = []
    for key, title, href, icon, keywords in sorted(tools, key=lambda t: t[1].casefold()):
        shortcuts.append(f'''          <a class="builtin" href="../{href}" data-tags="{keywords}">
            <img src="../assets/{icon}" alt="" width="48" height="48">{title}</a>''')
    rows.append(f'''      <section class="included" id="built-in" aria-labelledby="included-title">
        <div class="shelf-title"><h2 id="included-title">Built into AMS</h2>
          <a href="../features/apps/#browse">Guides by task →</a></div>
        <div class="shortcuts">
{chr(10).join(shortcuts)}
        </div>
      </section>''')
    for code, cards in shelves.items():
        if cards:
            rows.append(f'''      <section class="shelf" aria-label="{escape(categories[code])}">
        <h2>{escape(categories[code])}</h2>
        <div class="catalogue">
{chr(10).join(cards)}
        </div>
      </section>''')
    return f'''    <div class="toolbar" hidden>
      <label class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input type="search" placeholder="Search apps" aria-label="Search apps and tags" autocomplete="off">
      </label>
      <div class="filters" role="group" aria-label="Categories">
        <button type="button" data-filter="all" aria-pressed="true">All</button>
        <button type="button" data-filter="built-in" aria-pressed="false">Built in</button>{filters}
      </div>
      <select aria-label="Filter by category"></select>
    </div>
    <div class="catalogue">
{chr(10).join(rows)}
    </div>''', icons

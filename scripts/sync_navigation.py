from __future__ import annotations

import argparse
from dataclasses import dataclass
from html import escape
from html.parser import HTMLParser
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


@dataclass(frozen=True)
class Feature:
    href: str
    title: str
    image: str
    image_class: str


class FeatureGrid(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.features: list[Feature] = []
        self.href = ""
        self.image = ""
        self.image_class = ""
        self.title: list[str] = []
        self.in_title = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attributes = dict(attrs)
        classes = (attributes.get("class") or "").split()
        if tag == "a" and "feature-card" in classes:
            self.href = attributes.get("href") or ""
            self.image = ""
            self.image_class = ""
            self.title = []
        elif self.href and tag == "img":
            self.image = attributes.get("src") or ""
            self.image_class = (attributes.get("class") or "").replace("feature-thumb", "feature-preview")
        elif self.href and tag == "h3":
            self.in_title = True

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "h3":
            self.in_title = False
        if self.href and tag == "a":
            title = "".join(self.title).strip()
            if not (title and self.image and self.image_class):
                raise ValueError(f"Feature card {self.href} needs a title and thumbnail.")
            self.features.append(Feature(self.href, title, self.image, self.image_class))
            self.href = ""


def header(prefix: str, current: str, features: list[Feature]) -> str:
    subnav = "\n" + feature_nav(prefix, current, features) if prefix else ""
    return f"""  <header class="site-header">
    <nav class="wrap site-nav" aria-label="Main navigation">
      <a class="site-brand" href="{prefix or './'}">
        <img src="{prefix}favicon.svg" alt="" width="28" height="28">
        <span>allmystuff<span>.works</span></span>
      </a>
      <div class="site-links">
        <a href="{prefix}#features">Features</a>
        <a href="{prefix}layers/">How it works</a>
        <a href="{prefix}download/">Download</a>
        <a href="{prefix}#agent-skill">Agent skill</a>
        <a href="{prefix}faq/">FAQ</a>
      </div>
      <a class="btn btn-ghost btn-sm nav-install" href="{prefix}app/">Open app <span aria-hidden="true">→</span></a>
    </nav>{subnav}
  </header>"""


def footer(prefix: str) -> str:
    faq_id = ' id="faq"' if not prefix else ""
    support_id = ' id="support"' if not prefix else ""
    private_line_id = ' id="private-line"' if not prefix else ""
    return f"""  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="site-brand" href="{prefix or './'}">
            <img src="{prefix}favicon.svg" alt="" width="28" height="28">
            <span>allmystuff<span>.works</span></span>
          </a>
          <p>Free and open source. Use it in your browser or on Windows, macOS, and Linux.</p>
        </div>
        <nav class="footer-nav" aria-label="Footer navigation">
          <div>
            <h2>Explore</h2>
            <ul>
              <li><a href="{prefix}#features">All features</a></li>
              <li><a href="{prefix}hardware/">Hardware KVM</a></li>
              <li><a href="{prefix}layers/">How it works</a></li>
              <li><a href="{prefix}service/#private-line"{private_line_id}>Private Line</a></li>
            </ul>
          </div>
          <div>
            <h2>Get started</h2>
            <ul>
              <li><a href="{prefix}app/">Open the browser app</a></li>
              <li><a href="{prefix}download/">Download the desktop app</a></li>
              <li><a href="{prefix}#agent-skill">Install the agent skill</a></li>
              <li><a href="{prefix}features/private-networking/#fleet-setup">Connect a device</a></li>
              <li><a href="{prefix}linux/">Linux compatibility</a></li>
            </ul>
          </div>
          <div>
            <h2>Help and resources</h2>
            <ul>
              <li><a href="{prefix}features/support/"{support_id}>Using Support</a></li>
              <li><a href="{prefix}faq/"{faq_id}>FAQ</a></li>
              <li><a href="{prefix}self-host/">Self-hosting guide</a></li>
              <li><a href="https://github.com/mrjeeves/AllMyStuff/releases/latest">Latest release</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div class="footer-bottom">
        <a href="https://www.criticalerrorcomputing.com/">A Critical Error Computing product</a>
        <div class="footer-source">
          <a href="https://github.com/mrjeeves/AllMyStuff">App source</a>
          <a href="https://github.com/mrjeeves/allmystuff.works">Website source</a>
          <a href="https://myownmesh.net/">Built on MyOwnMesh</a>
        </div>
      </div>
    </div>
  </footer>"""


def feature_nav(prefix: str, current: str, features: list[Feature]) -> str:
    items = []
    for feature in features:
        active = ' aria-current="page"' if feature.href == current else ""
        items.append(
            f'        <li><a href="{escape(prefix + feature.href)}"{active}>'
            f'\n          {escape(feature.title)}'
            f'\n          <img class="{escape(feature.image_class)}" src="{escape(prefix + feature.image)}"'
            ' alt="" loading="lazy" decoding="async">'
            '\n        </a></li>'
        )
    links = "\n".join(items)
    return f"""    <nav class="feature-subnav" aria-label="All features">
      <ul class="wrap feature-jump-list" role="list">
        <li><a class="features-home" href="{prefix}#features">Features</a></li>
{links}
      </ul>
    </nav>"""


def replace_block(html: str, name: str, body: str, page: Path) -> str:
    start = f"  <!-- {name}:start -->"
    end = f"  <!-- {name}:end -->"
    first = html.find(start)
    last = html.find(end)
    if html.count(start) != 1 or html.count(end) != 1 or last <= first:
        raise ValueError(f"{page} needs one ordered pair of {name} markers.")
    return f"{html[:first]}{start}\n{body}\n{end}{html[last + len(end):]}"


def navigation_updates() -> dict[Path, str]:
    grid = FeatureGrid()
    grid.feed((ROOT / "index.html").read_text(encoding="utf-8"))
    routes = {feature.href for feature in grid.features}
    feature_pages = set()
    updates = {}
    for page in sorted(ROOT.rglob("index.html")):
        html = page.read_text(encoding="utf-8")
        if page == ROOT / "app/index.html" or '<meta http-equiv="refresh"' in html:
            continue
        directory = page.parent.relative_to(ROOT)
        prefix = "../" * len(directory.parts)
        relative_page = page.relative_to(ROOT)
        route = directory.as_posix() + "/"
        updated = replace_block(html, "site-header", header(prefix, route, grid.features), relative_page)
        updated = replace_block(updated, "site-footer", footer(prefix), relative_page)
        if directory.parent == Path("features"):
            feature_pages.add(route)
        if html != updated:
            updates[page] = updated
    if routes != feature_pages or len(grid.features) != len(routes):
        raise ValueError("The homepage grid must link to each feature page once.")
    return updates


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync the shared header, footer, and feature navigation.")
    parser.add_argument("--check", action="store_true", help="Report pages that need regeneration.")
    args = parser.parse_args()
    updates = navigation_updates()
    if args.check:
        for page in updates:
            print(f"Out of sync: {page.relative_to(ROOT)}")
        if updates:
            print("Run python scripts/sync_navigation.py to update these pages.")
        return int(bool(updates))
    for page, html in updates.items():
        page.write_text(html, encoding="utf-8", newline="\n")
    print(f"Updated navigation on {len(updates)} pages.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

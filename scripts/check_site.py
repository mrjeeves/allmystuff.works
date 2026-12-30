from __future__ import annotations

import json
import re
import struct
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

from sync_navigation import navigation_updates
from sync_skill import INDEX, SKILL, discovery_index, read_guides


ROOT = Path(__file__).resolve().parents[1]
SKIP_SCHEMES = {"data", "http", "https", "javascript", "mailto", "tel"}


class ReferenceParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.references: list[tuple[str, str]] = []
        self.anchors: set[str] = set()
        self.is_feature_story = False
        self.base = ""
        self.manifest = ""

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "link" and dict(attrs).get("rel") == "manifest":
            self.manifest = dict(attrs).get("href") or ""
        if tag == "meta" and dict(attrs).get("http-equiv") == "refresh":
            # Check the automatic destination as well as the clickable fallback.
            content = dict(attrs).get("content") or ""
            redirect = re.fullmatch(r"0;\s*url=(.+)", content, re.IGNORECASE)
            if not redirect:
                raise ValueError(f"Invalid redirect: {content!r}")
            self.references.append(("refresh", redirect.group(1)))
        if tag == "base":
            self.base = dict(attrs).get("href") or ""
            return
        if tag == "main" and "feature-story" in (dict(attrs).get("class") or "").split():
            self.is_feature_story = True
        for name, value in attrs:
            if value and (name == "id" or (tag == "a" and name == "name")):
                self.anchors.add(value)
            if value and name in {"href", "src", "data-phone"}:
                self.references.append((name, value))
            if value and name == "srcset" and not value.startswith("data:"):
                for candidate in value.split(","):
                    if candidate.strip():
                        self.references.append((name, candidate.split()[0]))


def resolve_reference(page: Path, value: str) -> Path | None:
    if value.startswith("//") or "{{" in value:
        return None
    parsed = urlsplit(value)
    if parsed.scheme == "ams" and parsed.netloc == "library" and parsed.path == "/add":
        return None  # Tested against the signed catalog in check_browser.mjs
    if parsed.scheme.lower() in SKIP_SCHEMES or not parsed.path:
        return None
    path = Path(unquote(parsed.path.lstrip("/")))
    target = ROOT / path if parsed.path.startswith("/") else page.parent / path
    if parsed.path.endswith("/") or target.is_dir():
        target /= "index.html"
    return target


def check_browser_runtime() -> list[str]:
    """Pages serves the checked-in build, including modules loaded on demand."""
    runtime = ROOT / "app/runtime"
    errors = []
    required = {
        "ams-app.js", "ams-app.css", "ams-browser.js",
        "ams-browser-core.js", "ams-browser-core_bg.wasm",
        "ams-chat-v2.js", "ams-chat-v2_bg.wasm",
    }
    # Stable entry points use the launch page's build id, including web-only
    # rebuilds of the same desktop release. Never publish an unstamped shell.
    launch = (ROOT / "app/index.html").read_text(encoding="utf-8")
    loader = (ROOT / "assets/browser-app.js").read_text(encoding="utf-8")
    stamp = re.search(r'<meta name="ams-build" content="([\w.-]+\+[0-9a-f]{16})">', launch)
    if not stamp:
        errors.append("Missing browser build id")
    else:
        for source, names in [
            (launch, ("browser-app.js", "home-screen.css", "pull-refresh.css", "app-start.css")),
            (loader, ("ams-app.js", "ams-app.css", "home-screen.js", "pull-refresh.js")),
        ]:
            for name in names:
                if f'{name}?build={stamp[1]}"' not in source:
                    errors.append(f"Stale browser asset reference: {name}")
    # Check static and dynamic module imports as well as wasm-bindgen's URL.
    modules = re.compile(r"""(?:\bfrom\s+|\bimport\s*\(?\s*|\bnew URL\(\s*)["']\./([\w.-]+\.(?:js|wasm))["']""")
    for script in runtime.glob("*.js"):
        required.update(modules.findall(script.read_text(encoding="utf-8")))
    for name in sorted(required):
        asset = runtime / name
        if not asset.is_file() or not asset.stat().st_size:
            errors.append(f"Missing browser runtime file: {asset.relative_to(ROOT)}")
        elif asset.suffix == ".wasm":
            with asset.open("rb") as stream:
                if stream.read(8) != b"\x00asm\x01\x00\x00\x00":
                    errors.append(f"Invalid WebAssembly binary: {asset.relative_to(ROOT)}")
    return errors


def check_app_manifest() -> list[str]:
    """An installed icon must launch the app, even though the page has a site-wide base URL."""
    manifest = ROOT / "app/manifest.webmanifest"
    try:
        data = json.loads(manifest.read_text(encoding="utf-8"))
    except (OSError, ValueError) as error:
        return [f"Invalid app manifest: {error}"]
    errors = []
    for field in ("id", "start_url", "scope"):
        if urljoin("/app/manifest.webmanifest", data.get(field, "")) != "/app/":
            errors.append(f"App manifest {field} must resolve to /app/")
    if data.get("display") != "standalone":
        errors.append("App manifest must open in standalone mode")
    icons = {icon.get("sizes"): icon.get("src") for icon in data.get("icons", [])}
    for size in (192, 512):
        label = f"{size}x{size}"
        path = resolve_reference(manifest, icons.get(label) or "")
        if not path or not path.is_file():
            errors.append(f"Missing {label} app icon")
            continue
        with path.open("rb") as stream:
            header = stream.read(24)
        if header[:8] != b"\x89PNG\r\n\x1a\n" or header[16:24] != struct.pack(">II", size, size):
            errors.append(f"{path.name} must be a {label} PNG")
    return errors


def check_skill() -> list[str]:
    """Keep the CLI, agent prompts and served Markdown in sync offline."""
    errors = []
    try:
        read_guides(SKILL)
        if INDEX.read_bytes() != discovery_index(SKILL.read_bytes()):
            errors.append("Stale agent skill index. Run scripts/sync_skill.py on the AMS source.")
        homepage = (ROOT / "index.html").read_text(encoding="utf-8")
        url = "https://allmystuff.works/SKILL.md"
        if f'href="{url}"' not in homepage or f"Install the AllMyStuff skill from {url}" not in homepage:
            errors.append("Homepage must link the hosted skill and include it in the agent prompt.")
        if "npx skills add https://allmystuff.works -g" not in homepage:
            errors.append("The Skills CLI should install from the site root.")
        if url not in (ROOT / "features/agents/index.html").read_text(encoding="utf-8"):
            errors.append("Agents guide is missing the hosted skill URL")
        # Vite can split the Svelte UI out of the browser entry module.
        runtime = ROOT / "app/runtime"
        entry = (runtime / "ams-app.js").read_text(encoding="utf-8")
        chunks = re.findall(r'from "\./([\w.-]+\.js)"', entry)
        if url not in entry and not any(url in (runtime / chunk).read_text(encoding="utf-8") for chunk in chunks):
            errors.append("Browser UI is missing the hosted skill URL")
        link = re.search(r'href="codex://new\?prompt=([^"]+)"', homepage)
        prompt = re.search(r'<pre id="install-prompt"[^>]*>(.*?)</pre>', homepage, re.S)
        if not link or not prompt or url not in prompt[1] or unquote(link[1]) != prompt[1]:
            errors.append("The Codex deep link and copyable skill prompt must match.")
    except (OSError, ValueError) as error:
        errors.append(f"Invalid agent skill distribution: {error}")
    return errors


def main() -> int:
    errors = check_browser_runtime() + check_app_manifest() + check_skill()
    try:
        for page in navigation_updates():
            errors.append(f"{page.relative_to(ROOT)}: navigation out of sync. Run python scripts/sync_navigation.py.")
    except (OSError, ValueError) as error:
        errors.append(str(error))

    pages = sorted(ROOT.rglob("*.html"))
    anchors = {}
    fragments = []
    for page in pages:
        parser = ReferenceParser()
        try:
            parser.feed(page.read_text(encoding="utf-8"))
            parser.close()
        except (OSError, ValueError) as error:
            errors.append(f"{page.relative_to(ROOT)}: cannot parse: {error}")
            continue
        # Resolve document-relative resources like browser app screenshots from <base>.
        anchors[page] = parser.anchors
        base = resolve_reference(page, parser.base) or page
        loader = "assets/browser-app.js"
        mounts_app = any(attr == "src" and urlsplit(value).path == loader for attr, value in parser.references)
        if mounts_app != (page == ROOT / "app/index.html"):
            errors.append(f"{page.relative_to(ROOT)}: only /app/ should load the browser app.")
        if mounts_app:
            manifest = resolve_reference(base, parser.manifest)
            if not manifest or manifest.resolve() != ROOT / "app/manifest.webmanifest":
                errors.append("The browser app must link its installation manifest")
        if parser.is_feature_story:
            guide = page.read_text(encoding="utf-8")
            required = ('id="ask"', 'data-copy="feature-request"', 'data-draft', 'assets/skill.js')
            requests = re.findall(r'<blockquote id="feature-request"[^>]*>([^<]+)</blockquote>', guide)
            if (not all(item in guide for item in required) or len(requests) != 1
                    or "AllMyStuff skill" not in requests[0]):
                errors.append(f"{page.relative_to(ROOT)}: missing the example request or its actions.")
            expected_image = ROOT / "assets" / "features" / "workspaces" / f"{page.parent.name}.webp"
            images = (resolve_reference(base, value) for name, value in parser.references if name == "src")
            if not any(image and image.resolve() == expected_image for image in images):
                errors.append(f"{page.relative_to(ROOT)}: missing its own workspace screenshot.")
        for attribute, value in parser.references:
            parsed = urlsplit(value)
            if parsed.hostname in {"allmystuff.works", "www.allmystuff.works"}:
                value = (parsed.path or "/") + ("#" + parsed.fragment if parsed.fragment else "")
            target = resolve_reference(base, value)
            if attribute == "href" and parsed.fragment:
                if value.startswith("#"):
                    target = base
                if target and target.suffix == ".html" and target.resolve() != ROOT / "app/index.html":
                    fragments.append((page, value, target.resolve(), unquote(parsed.fragment)))
            if target is not None and not target.exists():
                errors.append(
                    f"{page.relative_to(ROOT)}: missing {attribute}={value!r} "
                    f"({target.relative_to(ROOT)})"
                )

    for page, value, target, name in fragments:
        if target in anchors and name not in anchors[target]:
            errors.append(f"{page.relative_to(ROOT)}: missing section {value!r}")

    if errors:
        print("Static-site validation failed:")
        for error in errors:
            print(f"  - {error}")
        return 1

    print(f"Validated {len(pages)} HTML files, {len(fragments)} section links and local links/assets.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

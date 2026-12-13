from __future__ import annotations

import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

from sync_navigation import navigation_updates


ROOT = Path(__file__).resolve().parents[1]
SKIP_SCHEMES = {"data", "http", "https", "javascript", "mailto", "tel"}


class ReferenceParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.references: list[tuple[str, str]] = []
        self.is_feature_story = False
        self.base = ""

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "base":
            self.base = dict(attrs).get("href") or ""
            return
        if tag == "main" and "feature-story" in (dict(attrs).get("class") or "").split():
            self.is_feature_story = True
        for name, value in attrs:
            if value and name in {"href", "src"}:
                self.references.append((name, value))


def resolve_reference(page: Path, value: str) -> Path | None:
    if value.startswith("//") or "{{" in value:
        return None
    parsed = urlsplit(value)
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
    required = {"ams-app.js", "ams-app.css", "ams-browser-core.js", "ams-browser-core_bg.wasm"}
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


def main() -> int:
    errors = check_browser_runtime()
    try:
        for page in navigation_updates():
            errors.append(f"{page.relative_to(ROOT)}: navigation out of sync. Run python scripts/sync_navigation.py.")
    except (OSError, ValueError) as error:
        errors.append(str(error))

    pages = sorted(ROOT.rglob("*.html"))
    for page in pages:
        parser = ReferenceParser()
        try:
            parser.feed(page.read_text(encoding="utf-8"))
            parser.close()
        except (OSError, UnicodeError) as error:
            errors.append(f"{page.relative_to(ROOT)}: cannot parse: {error}")
            continue
        # Resolve document-relative resources like browser app screenshots from <base>.
        base = resolve_reference(page, parser.base) or page
        loader = "assets/browser-app.js"
        mounts_app = ("src", loader) in parser.references
        if mounts_app != (page == ROOT / "app/index.html"):
            errors.append(f"{page.relative_to(ROOT)}: only /app/ should load the browser app.")
        if parser.is_feature_story:
            expected_image = ROOT / "assets" / "features" / "workspaces" / f"{page.parent.name}.webp"
            images = (resolve_reference(base, value) for name, value in parser.references if name == "src")
            if not any(image and image.resolve() == expected_image for image in images):
                errors.append(f"{page.relative_to(ROOT)}: missing its own workspace screenshot.")
        for attribute, value in parser.references:
            target = resolve_reference(base, value)
            if target is not None and not target.exists():
                errors.append(
                    f"{page.relative_to(ROOT)}: missing {attribute}={value!r} "
                    f"({target.relative_to(ROOT)})"
                )

    if errors:
        print("Static-site validation failed:")
        for error in errors:
            print(f"  - {error}")
        return 1

    print(f"Validated {len(pages)} HTML files and their local links/assets.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

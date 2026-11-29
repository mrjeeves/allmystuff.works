from __future__ import annotations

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

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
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


def main() -> int:
    errors: list[str] = []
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
        if parser.is_feature_story:
            expected_image = ROOT / "assets" / "features" / "workspaces" / f"{page.parent.name}.webp"
            images = (resolve_reference(page, value) for name, value in parser.references if name == "src")
            if not any(image and image.resolve() == expected_image for image in images):
                errors.append(f"{page.relative_to(ROOT)}: missing its own workspace screenshot.")
        for attribute, value in parser.references:
            target = resolve_reference(page, value)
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

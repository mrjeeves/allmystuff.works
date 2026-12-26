"""Mirror the AllMyStuff entry point, linked guides and discovery index together."""

import argparse
import hashlib
import json
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "SKILL.md"
INDEX = ROOT / ".well-known/agent-skills/index.json"


def read_guides(entry: Path) -> dict[str, bytes]:
    folder = entry.parent / "references"
    if folder.is_symlink() or not folder.is_dir():
        raise ValueError(f"Missing references beside {entry}")
    links = set(re.findall(r"\]\((references/[^)]+)\)", entry.read_text(encoding="utf-8")))
    if not links or links != {f"references/{p.name}" for p in folder.glob("*.md")}:
        raise ValueError("Guide links in SKILL.md must match the files in references/")
    guides = {}
    for link in sorted(links):
        if not re.fullmatch(r"references/[a-z0-9-]+\.md", link):
            raise ValueError(f"Invalid skill guide path: {link}")
        path = entry.parent / link
        if path.is_symlink() or not path.is_file():
            raise ValueError(f"Invalid skill guide: {link}")
        data = path.read_text(encoding="utf-8").encode()
        if not data.strip():
            raise ValueError(f"Empty skill guide: {link}")
        guides[link] = data
    return guides


def discovery_index(source: bytes) -> bytes:
    # Keep the same plain two-field front matter contract as AMS package_skill.py.
    header, sep, body = source.decode("utf-8").partition("\n---\n")
    name, _, description = header.partition("\ndescription: ")
    if name != "---\nname: allmystuff" or not sep or not body.strip():
        raise ValueError("Expected the AllMyStuff SKILL.md with front matter and instructions")
    if not (0 < len(description) <= 1024 and description[0].isalpha()
            and not any(s in description for s in ("\n", ": ", " #", "<", ">"))):
        raise ValueError("Expected a plain one-line skill description")
    index = {
        "$schema": "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
        "skills": [{
            "name": "allmystuff",
            "description": description,
            "type": "skill-md",
            "url": "/SKILL.md",
            "digest": "sha256:" + hashlib.sha256(source).hexdigest(),
        }],
    }
    return (json.dumps(index, ensure_ascii=False, indent=2) + "\n").encode("utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Path to skills/allmystuff/SKILL.md in AMS")
    args = parser.parse_args()
    source = args.source.read_bytes().replace(b"\r\n", b"\n")
    index = discovery_index(source)
    guides = read_guides(args.source)
    folder = ROOT / "references"
    if folder.is_symlink():
        raise ValueError("Unexpected references path")
    folder.mkdir(exist_ok=True)
    for link, data in guides.items():
        target = ROOT / link
        if target.is_symlink():
            raise ValueError(f"Invalid destination: {link}")
        target.write_bytes(data)
    for path in folder.glob("*.md"):
        if f"references/{path.name}" not in guides:
            path.unlink()
    INDEX.parent.mkdir(parents=True, exist_ok=True)
    SKILL.write_bytes(source)
    INDEX.write_bytes(index)


if __name__ == "__main__":
    main()

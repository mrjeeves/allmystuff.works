"""Publish the single-file AllMyStuff skill and its Agent Skills discovery index."""

import argparse
import hashlib
import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "SKILL.md"
INDEX = ROOT / ".well-known/agent-skills/index.json"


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
    INDEX.parent.mkdir(parents=True, exist_ok=True)
    SKILL.write_bytes(source)
    INDEX.write_bytes(index)


if __name__ == "__main__":
    main()

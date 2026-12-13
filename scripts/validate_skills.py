#!/usr/bin/env python3
"""Validate all skill packages in skills/."""

import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKILLS_DIR = ROOT / "skills"
FORBIDDEN = ("RobertAlvv", "flutter-skills")


def validate() -> int:
    errors: list[str] = []
    skill_dirs = sorted(p for p in SKILLS_DIR.iterdir() if p.is_dir())
    if not skill_dirs:
        print("No skill directories found.", file=sys.stderr)
        return 1

    for skill_dir in skill_dirs:
        skill_md = skill_dir / "SKILL.md"
        if not skill_md.exists():
            errors.append(f"{skill_dir.name}: missing SKILL.md")
            continue

        text = skill_md.read_text(encoding="utf-8")
        fm_match = re.match(r"^---\n(.*?)\n---", text, flags=re.DOTALL)
        if not fm_match:
            errors.append(f"{skill_dir.name}: missing YAML frontmatter")
        else:
            fm = fm_match.group(1)
            name_match = re.search(r"^name:\s*(.+)$", fm, flags=re.MULTILINE)
            if not name_match:
                errors.append(f"{skill_dir.name}: missing 'name' in frontmatter")
            elif name_match.group(1).strip() != skill_dir.name:
                errors.append(
                    f"{skill_dir.name}: frontmatter name '{name_match.group(1).strip()}' != '{skill_dir.name}'"
                )
            if not re.search(r"^description:\s*.+", fm, flags=re.MULTILINE):
                errors.append(f"{skill_dir.name}: missing 'description' in frontmatter")

        for ref in re.findall(r"\((references/[^)]+)\)", text):
            if not (skill_dir / ref).exists():
                errors.append(f"{skill_dir.name}: broken reference link '{ref}'")

        for word in FORBIDDEN:
            if word.lower() in text.lower():
                errors.append(f"{skill_dir.name}: forbidden mention '{word}'")

    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1

    if "--stats" in sys.argv:
        fm_tokens = sum(
            len(re.match(r"^---\n(.*?)\n---", (d / "SKILL.md").read_text(encoding="utf-8"), flags=re.DOTALL).group(1)) // 4
            for d in skill_dirs
        )
        print(f"Token estimate (startup frontmatter across {len(skill_dirs)} skills): ~{fm_tokens} tokens")

    print(f"OK: {len(skill_dirs)} skills validated with 0 errors.")
    return 0


if __name__ == "__main__":
    raise SystemExit(validate())

"""Render editable portfolio text into static HTML. Run: python3 build.py"""
from pathlib import Path
import html
import json
import re

ROOT = Path(__file__).resolve().parent


def render():
    content = json.loads((ROOT / "content.json").read_text())
    template = (ROOT / "index.template.html").read_text()

    def replace(match):
        section, key = match.group(1).split(".")
        value = content[section][key]
        if not isinstance(value, str):
            raise ValueError(f"{section}.{key} must be text")
        text = html.escape(value, quote=True)
        if section != "links":
            text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
        return text

    page = re.sub(r"\{\{([a-z_]+\.[a-z_0-9]+)\}\}", replace, template)
    (ROOT / "index.html").write_text(page)
    print("Updated index.html from content.json")


if __name__ == "__main__":
    render()

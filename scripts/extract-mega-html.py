# -*- coding: utf-8 -*-
"""Extract Max Mega Menu links from saved live HTML."""
import json
import re
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path("scripts/wp-menu-export")

def path_from(href: str) -> str:
    if not href or href in ("#", "#pll_switcher"):
        return ""
    p = urlparse(href)
    path = p.path or "/"
    if not path.endswith("/") and "." not in path.split("/")[-1]:
        path += "/"
    return path


def extract_menu(html: str):
    # Isolate mega menu ul
    m = re.search(
        r'<ul id="mega-menu-primary"[\s\S]*?</ul>\s*</div>\s*</div>',
        html,
        flags=re.I,
    )
    if not m:
        m = re.search(r'<ul id="mega-menu-primary"[\s\S]{0,400000}', html, flags=re.I)
    chunk = m.group(0) if m else html

    items = []
    # top-level li.mega-menu-item-... that are direct children roughly
    for a in re.finditer(
        r'<a class="[^"]*mega-menu-link[^"]*"([^>]*)>(.*?)</a>',
        chunk,
        flags=re.I | re.S,
    ):
        attrs = a.group(1)
        inner = re.sub(r"<[^>]+>", "", a.group(2))
        inner = re.sub(r"\s+", " ", inner).strip()
        href_m = re.search(r'href="([^"]*)"', attrs)
        href = href_m.group(1) if href_m else ""
        if inner.lower() == "languages" or href.startswith("#pll"):
            continue
        items.append({"label": inner, "href": href, "path": path_from(href)})
    return items


files = {
    "en": ROOT / "live-1.html",
    "ru": ROOT / "live-2.html",
    "he": ROOT / "live-3.html",
}

out = {}
for loc, path in files.items():
    html = path.read_text(encoding="utf-8", errors="replace")
    items = extract_menu(html)
    out[loc] = items
    (ROOT / f"links-{loc}.txt").write_text(
        "\n".join(f"{i['label']}\t{i['path'] or i['href']}" for i in items),
        encoding="utf-8",
    )
    print(loc, "links", len(items))

(ROOT / "mega-links.json").write_text(
    json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8"
)
print("wrote mega-links.json")

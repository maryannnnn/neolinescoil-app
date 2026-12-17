# -*- coding: utf-8 -*-
import re
from html.parser import HTMLParser
from pathlib import Path

class NavParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_nav = 0
        self.capture = False
        self.links = []
        self._href = None
        self._text = []
        self.nav_classes = []

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        cls = d.get("class", "")
        if tag in ("nav", "ul", "div") and any(
            k in cls
            for k in (
                "mega-menu",
                "main-header-menu",
                "ast-nav",
                "primary-menu",
                "menu-main",
                "max-mega-menu",
            )
        ):
            self.in_nav += 1
            self.capture = True
            self.nav_classes.append(cls[:120])
        elif tag in ("header",) and self.in_nav == 0:
            self.in_nav += 1
            self.capture = True
        if self.capture and tag == "a":
            self._href = d.get("href", "")
            self._text = []

    def handle_endtag(self, tag):
        if tag == "a" and self._href is not None:
            text = re.sub(r"\s+", " ", "".join(self._text)).strip()
            if text or self._href:
                self.links.append((text, self._href))
            self._href = None
        if tag in ("nav", "ul", "div", "header") and self.in_nav:
            self.in_nav -= 1
            if self.in_nav <= 0:
                self.capture = False

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)


def extract(path: Path):
    html = path.read_text(encoding="utf-8", errors="replace")
    # Prefer mega menu blocks
    chunks = re.findall(
        r'(<nav[^>]*(?:mega-menu|main-header-menu|ast-desktop-header|primary-menu)[\s\S]*?</nav>)',
        html,
        flags=re.I,
    )
    if not chunks:
        m = re.search(r'<header[\s\S]*?</header>', html, flags=re.I)
        chunks = [m.group(0)] if m else [html[:200000]]
    links = []
    seen = set()
    for chunk in chunks:
        p = NavParser()
        try:
            p.feed(chunk)
        except Exception:
            pass
        for text, href in p.links:
            key = (text, href)
            if key in seen:
                continue
            seen.add(key)
            links.append((text, href))
    return links, chunks


base = Path("scripts/wp-menu-export")
for name in ["live-1.html", "live-2.html", "live-3.html"]:
    path = base / name
    links, chunks = extract(path)
    print(f"\n===== {name} nav chunks={len(chunks)} links={len(links)} =====")
    # dump mega menu class samples
    for c in chunks[:2]:
        cls = re.search(r'class="([^"]{0,200})"', c)
        print(" chunk class:", cls.group(1) if cls else "?")
    out = []
    for text, href in links:
        if href.startswith("#pll") or "javascript:" in href:
            continue
        out.append(f"{text}\t{href}")
    (base / f"{name}.nav.txt").write_text("\n".join(out), encoding="utf-8")
    for line in out[:80]:
        print(line)

# Also extract all a hrefs under id mega-menu-wrap / max-mega-menu
html = (base / "live-1.html").read_text(encoding="utf-8", errors="replace")
for pat in ["mega-menu", "max-mega-menu", "ast-builder-menu", "site-header"]:
    print("count", pat, html.lower().count(pat.lower()))

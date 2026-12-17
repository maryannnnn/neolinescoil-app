# -*- coding: utf-8 -*-
"""Extract WordPress nav menus from the SQL dump (read-only)."""
import re
from collections import defaultdict
from pathlib import Path

SQL = Path(r"C:\Отец\Backup\neolines.co.il\SQL\01.12.2026\neolinesco_YebaPqZpU83sTa.sql")

def unescape(s: str) -> str:
    return (
        s.replace("\\'", "'")
        .replace('\\"', '"')
        .replace("\\\\", "\\")
        .replace("\\n", "\n")
        .replace("\\r", "")
    )


def split_tuples(blob: str):
    rows = []
    i = 0
    n = len(blob)
    while i < n:
        if blob[i] != "(":
            i += 1
            continue
        i += 1
        fields = []
        cur = []
        in_str = False
        esc = False
        while i < n:
            ch = blob[i]
            if in_str:
                cur.append(ch)
                if esc:
                    esc = False
                elif ch == "\\":
                    esc = True
                elif ch == "'":
                    in_str = False
                i += 1
                continue
            if ch == "'":
                in_str = True
                cur.append(ch)
                i += 1
                continue
            if ch == ",":
                fields.append("".join(cur).strip())
                cur = []
                i += 1
                continue
            if ch == ")":
                fields.append("".join(cur).strip())
                rows.append(fields)
                i += 1
                break
            cur.append(ch)
            i += 1
    return rows


def strip_quotes(v: str) -> str:
    v = v.strip()
    if v.startswith("'") and v.endswith("'"):
        return unescape(v[1:-1])
    if v.upper() == "NULL":
        return ""
    return v


def load_inserts(table: str):
    rows = []
    in_block = False
    chunk = []
    with SQL.open("r", encoding="utf-8", errors="replace") as f:
        needle = f"INSERT INTO `{table}`"
        for line in f:
            if needle in line:
                in_block = True
            if in_block:
                chunk.append(line)
                if line.rstrip().endswith(";"):
                    blob = "".join(chunk)
                    idx = blob.find("VALUES")
                    if idx != -1:
                        rows.extend(split_tuples(blob[idx + 6 :]))
                    chunk = []
                    in_block = False
    return rows


print("Loading terms...")
terms = {}
for fields in load_inserts("wp_terms"):
    if len(fields) < 4:
        continue
    tid = int(strip_quotes(fields[0]) or 0)
    terms[tid] = {"name": strip_quotes(fields[1]), "slug": strip_quotes(fields[2])}

print("Loading term_taxonomy...")
menu_term_ids = set()
for fields in load_inserts("wp_term_taxonomy"):
    if len(fields) < 4:
        continue
    tax = strip_quotes(fields[2])
    if tax == "nav_menu":
        menu_term_ids.add(int(strip_quotes(fields[1]) or 0))
        tt_id = int(strip_quotes(fields[0]) or 0)
        terms.setdefault(int(strip_quotes(fields[1]) or 0), {})["tt_id"] = tt_id

tt_to_term = {}
for fields in load_inserts("wp_term_taxonomy"):
    if strip_quotes(fields[2]) == "nav_menu":
        tt_to_term[int(strip_quotes(fields[0]))] = int(strip_quotes(fields[1]))

print("Menus:")
for tid in sorted(menu_term_ids):
    t = terms.get(tid, {})
    print(f"  {tid}: {t.get('name')} / {t.get('slug')} tt={t.get('tt_id')}")

print("Loading posts (nav items)...")
nav_items = {}
for fields in load_inserts("wp_posts"):
    if len(fields) < 21:
        continue
    ptype = strip_quotes(fields[20])
    if ptype != "nav_menu_item":
        continue
    status = strip_quotes(fields[7])
    if status != "publish":
        continue
    pid = int(strip_quotes(fields[0]))
    nav_items[pid] = {
        "id": pid,
        "title": strip_quotes(fields[5]),
        "menu_order": int(strip_quotes(fields[19]) or 0),
        "meta": {},
        "menus": [],
    }

print("nav items", len(nav_items))
print("Loading postmeta for nav items...")
needed = {
    "_menu_item_type",
    "_menu_item_menu_item_parent",
    "_menu_item_object_id",
    "_menu_item_object",
    "_menu_item_url",
    "_menu_item_target",
    "_menu_item_classes",
}
# Stream postmeta — file is large; only keep nav item ids
nav_ids = set(nav_items)
count = 0
in_block = False
chunk = []
with SQL.open("r", encoding="utf-8", errors="replace") as f:
    needle = "INSERT INTO `wp_postmeta`"
    for line in f:
        if needle in line:
            in_block = True
        if in_block:
            chunk.append(line)
            if line.rstrip().endswith(";"):
                blob = "".join(chunk)
                idx = blob.find("VALUES")
                if idx != -1:
                    for fields in split_tuples(blob[idx + 6 :]):
                        if len(fields) < 4:
                            continue
                        pid = int(strip_quotes(fields[1]) or 0)
                        if pid not in nav_ids:
                            continue
                        key = strip_quotes(fields[2])
                        if key in needed:
                            nav_items[pid]["meta"][key] = strip_quotes(fields[3])
                            count += 1
                chunk = []
                in_block = False
print("meta rows", count)

print("Loading term_relationships...")
for fields in load_inserts("wp_term_relationships"):
    obj = int(strip_quotes(fields[0]) or 0)
    tt = int(strip_quotes(fields[1]) or 0)
    if obj in nav_items and tt in tt_to_term:
        nav_items[obj]["menus"].append(tt_to_term[tt])

# Also load page titles/slugs for object_id mapping
print("Loading pages/posts for URL resolve...")
pages = {}
for fields in load_inserts("wp_posts"):
    if len(fields) < 21:
        continue
    ptype = strip_quotes(fields[20])
    if ptype not in ("page", "post"):
        continue
    if strip_quotes(fields[7]) != "publish":
        continue
    pid = int(strip_quotes(fields[0]))
    pages[pid] = {
        "title": strip_quotes(fields[5]),
        "slug": strip_quotes(fields[11]),
        "guid": strip_quotes(fields[18]),
        "type": ptype,
        "parent": int(strip_quotes(fields[17]) or 0),
    }

out_dir = Path("scripts/wp-menu-export")
out_dir.mkdir(parents=True, exist_ok=True)

target_menus = [328, 27, 701, 702]
# also dump all menus with > 5 items
by_menu = defaultdict(list)
for item in nav_items.values():
    for mid in item["menus"]:
        by_menu[mid].append(item)

print("\nMenu sizes:")
for mid, items in sorted(by_menu.items(), key=lambda x: -len(x[1])):
    name = terms.get(mid, {}).get("name")
    print(f"  {mid} {name}: {len(items)} items")

for mid in sorted(set(list(by_menu.keys()))):
    items = sorted(by_menu[mid], key=lambda x: x["menu_order"])
    lines = [f"# Menu {mid} — {terms.get(mid, {}).get('name')} ({len(items)} items)\n"]
    for it in items:
        m = it["meta"]
        parent = m.get("_menu_item_menu_item_parent", "0")
        url = m.get("_menu_item_url", "")
        obj_id = m.get("_menu_item_object_id", "")
        obj = m.get("_menu_item_object", "")
        typ = m.get("_menu_item_type", "")
        title = it["title"]
        resolved = ""
        if obj_id.isdigit() and int(obj_id) in pages:
            p = pages[int(obj_id)]
            resolved = f" slug=/{p['slug']} page_title={p['title'][:60]} guid={p['guid']}"
            if not title:
                title = p["title"]
        indent = "    " if parent not in ("0", "", "0") else ""
        lines.append(
            f"{indent}- [{it['menu_order']}] id={it['id']} parent={parent} type={typ} obj={obj}:{obj_id} title={title!r} url={url!r}{resolved}"
        )
    (out_dir / f"menu-{mid}.txt").write_text("\n".join(lines), encoding="utf-8")

print("wrote", out_dir)

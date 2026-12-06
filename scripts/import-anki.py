"""
将 26408.apkg（408 复习 Anki 牌组）导入为项目内结构化卡片数据。
输出：platform/data/anki/26408-cards.json
- 每条 note → 一张知识卡片：front（题干，挖空替换为 ____）、answers（答案列表）、extra（补充）、tags、course/chapter。
- 附按课程/章节统计。
"""
import sys
import zipfile
import sqlite3
import os
import json
import html
import re
from datetime import datetime, timezone

sys.stdout.reconfigure(encoding="utf-8")

SRC = r"C:\Users\11403\Desktop\项目\ANki\26408.apkg"
OUT_DIR = os.path.join(os.getcwd(), "public", "data", "anki")
os.makedirs(OUT_DIR, exist_ok=True)

COURSE_MAP = {
    "数据结构": "data-structure",
    "计算机组成原理": "computer-organization",
    "操作系统": "operating-system",
    "计算机网络": "computer-network",
}

CLOZE_RE = re.compile(r"\{\{c(\d+)::(.*?)(?:::(.*?))?\}\}", re.DOTALL)
TAG_RE = re.compile(r"<[^>]+>")


def clean(s: str) -> str:
    if not s:
        return ""
    s = html.unescape(s)
    s = s.replace("<br>", " ").replace("<br/>", " ").replace("<br />", " ")
    s = s.replace("&nbsp;", " ")
    s = TAG_RE.sub(" ", s)
    s = re.sub(r"[ \t]+", " ", s)
    s = re.sub(r"\s*\n\s*", "\n", s)
    return s.strip()


def parse_cloze(text: str):
    answers = [clean(m.group(2)) for m in CLOZE_RE.finditer(text)]
    front = CLOZE_RE.sub("____", text)
    return clean(front), answers


def choose_collection(z):
    names = z.namelist()
    for cand in ["collection.anki21", "collection.anki2", "collection.anki21b"]:
        if cand in names:
            raw = z.read(cand)
            if raw[:16].startswith(b"SQLite format 3\x00"):
                return cand, raw
    return None, None


with zipfile.ZipFile(SRC) as z:
    chosen, raw = choose_collection(z)
    if chosen is None:
        print("未找到可用的 SQLite collection")
        sys.exit(1)
    print("collection:", chosen, "size:", len(raw))
    dbpath = os.path.join(OUT_DIR, "_collection.sqlite")
    with open(dbpath, "wb") as f:
        f.write(raw)

con = sqlite3.connect(dbpath)
cur = con.cursor()

decks = json.loads(cur.execute("select decks from col limit 1").fetchone()[0])
deck_name = {int(k): v.get("name", "") for k, v in decks.items()}

# note -> deck（取该 note 的首张 card 所属 deck）
note_deck = {}
for nid, did in cur.execute("select nid, did from cards"):
    if nid not in note_deck:
        note_deck[nid] = did

cards = []
by_course = {}
by_chapter = {}

rows = cur.execute("select id, tags, flds from notes").fetchall()
for nid, tags, flds in rows:
    parts = flds.split("\x1f")
    text = parts[0] if len(parts) > 0 else ""
    extra = parts[1] if len(parts) > 1 else ""
    did = note_deck.get(nid)
    deck = deck_name.get(did, "")
    segs = [s for s in deck.split("::") if s]
    course = ""
    chapter = ""
    if len(segs) >= 2 and segs[0] in ("408复习", "408 复习"):
        course = segs[1]
        chapter = segs[2] if len(segs) >= 3 else ""
    if course not in COURSE_MAP:
        # 兼容：在段中查找已知课程名
        for s in segs:
            if s in COURSE_MAP:
                course = s
                break
    course_id = COURSE_MAP.get(course, "unknown")

    front, answers = parse_cloze(text)
    tag_list = [t for t in (tags or "").split() if t]

    card = {
        "id": nid,
        "courseId": course_id,
        "course": course,
        "chapter": chapter,
        "deck": deck,
        "front": front,
        "answers": answers,
        "extra": clean(extra),
        "tags": tag_list,
        "cloze": clean(text),
    }
    cards.append(card)
    by_course[course_id] = by_course.get(course_id, 0) + 1
    key = f"{course}::{chapter}" if chapter else course
    by_chapter[key] = by_chapter.get(key, 0) + 1

con.close()
try:
    os.remove(dbpath)
except OSError:
    pass

out = {
    "source": "26408.apkg",
    "generatedAt": datetime.now(timezone.utc).isoformat(),
    "model": "prettify-nord-cloze",
    "counts": {
        "cards": len(cards),
        "byCourse": by_course,
        "byChapter": [{"key": k, "count": v} for k, v in sorted(by_chapter.items(), key=lambda x: -x[1])],
    },
    "cards": cards,
}

out_path = os.path.join(OUT_DIR, "26408-cards.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)

print("输出:", out_path)
print("卡片总数:", len(cards))
for cid, n in sorted(by_course.items(), key=lambda x: -x[1]):
    print(f"  {cid}: {n}")
print("章节数:", len(by_chapter))
print("示例卡片:")
for c in cards[:2]:
    print("  course=", c["course"], "chapter=", c["chapter"])
    print("   front=", c["front"][:120])
    print("   answers=", c["answers"])
    print("   extra=", c["extra"][:80])
print("DONE")
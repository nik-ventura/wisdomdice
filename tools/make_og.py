#!/usr/bin/env python3
"""Link-preview pictures for every wisdom (Telegram, WhatsApp, iMessage, Facebook…).

Writes public/og/<id>-ru.jpg and public/og/<id>-en.jpg (1200×630), the home pictures
public/og/default-ru.jpg / default-en.jpg, and public/og/meta.json with the title,
essence and questions of each wisdom, which the Worker uses to fill in the <meta> tags of /w/<id>.

Run after adding or editing wisdoms:   python3 tools/make_og.py
Needs Node (to read public/wisdoms.js) and Python Playwright with Chromium
(pip install playwright && playwright install chromium). Fonts are in tools/fonts/.
Only pictures whose text changed are redrawn (a hash of the text is kept in meta.json).
"""
import base64, hashlib, html, json, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og"
FONTS = ROOT / "tools" / "fonts"

# the card border palettes from index.html (data-edge 1..7) + the default blue
PALETTES = [
    ("#2346d8", "#7b8cff", "#22b8cf"), ("#ff7a59", "#ffc24a", "#ff4f8b"), ("#2346d8", "#22b8cf", "#7b8cff"),
    ("#1f9d6b", "#a3d65c", "#2bb3a3"), ("#6b3fd4", "#d946ef", "#f5b83d"), ("#e4572e", "#f2a541", "#b8336a"),
    ("#20c997", "#4dabf7", "#b197fc"), ("#ff8fab", "#ffd6a5", "#9bf6ff"),
]
DICE = ('<svg viewBox="0 0 512 512" width="56" height="56"><rect width="512" height="512" rx="112" fill="#2346d8"/>'
        '<rect x="136" y="136" width="240" height="240" rx="52" fill="none" stroke="#fff" stroke-width="22"/><g fill="#fff">'
        '<circle cx="196" cy="196" r="22"/><circle cx="316" cy="196" r="22"/><circle cx="256" cy="256" r="22"/>'
        '<circle cx="196" cy="316" r="22"/><circle cx="316" cy="316" r="22"/></g></svg>')
BRAND = {"ru": "Мудрости дня", "en": "Wisdom of the day"}


def load():
    js = ("const fs=require('fs');const src=fs.readFileSync(process.argv[1],'utf8');"
          "const qs=fs.readFileSync(process.argv[2],'utf8');"
          "const m=new Function(src+qs+';return {WISDOMS,TAGS,QUESTIONS}')();process.stdout.write(JSON.stringify(m));")
    return json.loads(subprocess.check_output(["node", "-e", js, str(ROOT / "public" / "wisdoms.js"), str(ROOT / "public" / "questions.js")]))


_fonts = {}
def font64(name):
    if name not in _fonts: _fonts[name] = base64.b64encode((FONTS / name).read_bytes()).decode()
    return _fonts[name]


def page(title, essence, tag, lang, pal):
    a, b, c = pal
    faces = "".join(
        f"@font-face{{font-family:'{fam}';font-weight:{w};src:url(data:font/woff2;base64,{font64(f'{fam.lower()}-{sub}-{w}-normal.woff2')}) format('woff2');"
        f"unicode-range:{rng};}}"
        for fam, weights in (("Unbounded", (500, 700)), ("Literata", (400, 600)))
        for w in weights
        for sub, rng in (("latin", "U+0000-00FF,U+2000-206F"), ("cyrillic", "U+0400-04FF"))
    )
    tag_html = f'<span class="tag">{html.escape(tag)}</span>' if tag else ""
    return f"""<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><style>{faces}
*{{box-sizing:border-box;margin:0}}
body{{width:1200px;height:630px;overflow:hidden;background:{a};position:relative;font-family:'Literata',serif}}
.sw{{position:absolute;width:2600px;height:2600px;left:-700px;top:-1950px;border-radius:50%;filter:blur(40px);
  background:conic-gradient(from 40deg,{a},{b},{c},{b},{a})}}
.card{{position:absolute;inset:48px 56px;background:#fff;border-radius:36px;padding:52px 60px 44px;display:flex;flex-direction:column;
  box-shadow:0 30px 60px rgba(10,14,30,.25)}}
.tag{{align-self:flex-start;font-family:'Unbounded';font-weight:500;font-size:20px;letter-spacing:.04em;text-transform:uppercase;
  color:#141a2a;background:color-mix(in srgb,{a} 18%,#fff);padding:8px 16px;border-radius:999px;margin-bottom:26px}}
h1{{font-family:'Unbounded';font-weight:700;font-size:58px;line-height:1.12;color:#141a2a;letter-spacing:-.01em}}
p{{font-weight:600;font-size:30px;line-height:1.38;color:#3a4256;margin-top:22px}}
.foot{{margin-top:auto;display:flex;align-items:center;gap:16px;font-family:'Unbounded';font-weight:500;font-size:22px;color:#141a2a}}
.foot small{{margin-left:auto;font-size:20px;color:#8a93a6;font-weight:500}}
</style></head><body><div class="sw"></div><div class="card">{tag_html}<h1 id="t">{html.escape(title)}</h1>
<p id="e">{html.escape(essence)}</p><div class="foot" id="f">{DICE}<span>{BRAND[lang]}</span><small>wisdomdice.com</small></div></div>
<script>
// shrink the title and essence until everything fits on the card
const t=document.getElementById('t'),e=document.getElementById('e'),f=document.getElementById('f');
function fit(){{let ts=58,es=30;const fits=()=>f.getBoundingClientRect().bottom<=630-48-40 && f.offsetTop>=e.offsetTop+e.offsetHeight;
while(!fits()&&ts>34){{ts-=2;es=Math.max(22,es-1);t.style.fontSize=ts+'px';e.style.fontSize=es+'px';}}}}
</script></body></html>"""


def main():
    from playwright.sync_api import sync_playwright
    data = load()
    OUT.mkdir(parents=True, exist_ok=True)
    meta_path = OUT / "meta.json"
    old = json.loads(meta_path.read_text()) if meta_path.exists() else {}
    meta, jobs = {}, []
    home = {"ru": ("Мудрости дня", "Мудрости из прочитанных статей — по одной, со смыслом, примером и вопросом."),
            "en": ("Wisdom of the day", "Wisdoms from great articles — one at a time, with meaning, an example and a question.")}
    items = [("default", None, home)] + [(w["id"], w, {l: (w[l]["title"], w[l]["essence"]) for l in ("ru", "en")}) for w in data["WISDOMS"]]
    for i, (wid, w, texts) in enumerate(items):
        meta[wid] = {}
        for lang, (title, essence) in texts.items():
            tag = data["TAGS"][w["tags"][0]][lang] if w else ""
            pal = PALETTES[int(hashlib.md5(wid.encode()).hexdigest(), 16) % len(PALETTES)] if w else PALETTES[0]
            h = hashlib.md5(f"{title}|{essence}|{tag}|{pal}|v2".encode()).hexdigest()[:10]
            meta[wid][lang] = {"title": title, "essence": essence, "h": h}
            img = OUT / f"{wid}-{lang}.jpg"
            if old.get(wid, {}).get(lang, {}).get("h") != h or not img.exists():
                jobs.append((img, page(title, essence, tag, lang, pal)))
    if jobs:
        with sync_playwright() as p:
            b = p.chromium.launch()
            pg = b.new_page(viewport={"width": 1200, "height": 630})
            for img, doc in jobs:
                pg.set_content(doc, wait_until="load")
                pg.evaluate("document.fonts.ready.then(() => fit())")
                pg.wait_for_timeout(50)
                pg.screenshot(path=str(img), type="jpeg", quality=86)
            b.close()
    # the questions (adult wording) too: the Worker puts them into the preview of a sent question (/a/<id>)
    for w in data["WISDOMS"]:
        qs = data["QUESTIONS"].get(w["id"], [])
        meta[w["id"]]["q"] = {l: [q[l] for q in qs] for l in ("ru", "en")}
    known = {f"{wid}-{l}.jpg" for wid in meta for l in ("ru", "en")}
    for f in OUT.glob("*.jpg"):
        if f.name not in known: f.unlink()
    meta_path.write_text(json.dumps(meta, ensure_ascii=False, separators=(",", ":")))
    print(f"og: {len(jobs)} redrawn, {len(meta)} entries")


if __name__ == "__main__":
    sys.exit(main())

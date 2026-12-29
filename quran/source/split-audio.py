"""Move the sounds and the font out of quran/index.html into quran/media/, so a phone
opens the page first and fetches each sound when it is played. Run after publish.py:
    python3 quran/source/split-audio.py <site folder>"""
from pathlib import Path
import base64,hashlib,json,re,sys
out=Path(sys.argv[1]).resolve()/'quran'; media=out/'media'; media.mkdir(exist_ok=True)
page=out/'index.html'; h=page.read_text('utf8'); ext={'audio/mpeg':'mp3','audio/ogg':'ogg','font/ttf':'ttf'}; used=set()
def move(m):
    b=base64.b64decode(m[2]); n=hashlib.sha256(b).hexdigest()[:16]+'.'+ext[m[1]]; used.add(n)
    if not (media/n).exists(): (media/n).write_bytes(b)
    return 'media/'+n
h=re.sub(r'data:(audio/mpeg|audio/ogg|font/ttf);base64,([A-Za-z0-9+/=]+)',move,h)
if used:
    for f in media.iterdir():
        if f.name not in used and f.suffix!='.json': f.unlink()
    (media/'list.json').write_text(json.dumps(sorted(used)))
    page.write_text(h,'utf8')
print(len(used),'files moved; page is now',len(h.encode())//1024,'KB')

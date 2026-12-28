"""Stage only the course and speech runtime in a clean copy of the Pages checkout."""
from pathlib import Path
import json,base64,shutil,hashlib,re,sys
src=Path(__file__).resolve().parent
root=src.parent
site=Path(sys.argv[1]).resolve()
out=site/'quran'
assets=out/'speech'
code=out/'source'
for d in [assets,code]:d.mkdir(exist_ok=True,parents=True)
info=json.loads((src/'speech-config.json').read_text('utf8'))
for part in info['parts']:
    path=assets/part['name'].replace('.js','.bin')
    if not path.exists() or path.stat().st_size!=part['size']:
        b=(src/'speech'/part['name']).read_bytes().split(b'"')[1]
        path.write_bytes(base64.b64decode(b))
    assert 'sha256-'+base64.b64encode(hashlib.sha256(path.read_bytes()).digest()).decode()==part['binaryHash']
for f in ['LICENSE','NOTICE.md','README.md','ORT-LICENSE','ORT-ThirdPartyNotices.txt','phoneme_vocab.json','preprocessor_config.json']:
    shutil.copyfile(src/'ai'/f,code/f)
for f in ['speech.js','feedback.js','phonemes.js','pack-speech.py','reference.json','sw.js','publish.py','SPEECH.md']:
    shutil.copyfile(src/f,code/f)
shutil.copyfile(src/'library'/'sources.csv',code/'sources.csv')
h=(root/'index.html').read_text('utf8')
def sound(f):return 'data:audio/mpeg;base64,'+base64.b64encode(f.read_bytes()).decode()
# Keep the recorded verses at their source. Only word drills are embedded on the website.
keys=json.loads((src/'library/verses.json').read_text('utf8'))
for k in keys:
    h=h.replace(sound(src/'library'/(k+'.mp3')),'https://everyayah.com/data/Husary_64kbps/'+k.replace('_','')+'.mp3')
for cut in ['taraka','qul']:
    h=h.replace(sound(src/'library'/(cut+'.mp3')),'')
h=h.replace('const override=library.overrides[e.file];','const override=null;').replace('for(const [k,file] of Object.entries(library.overrides))bank[k]=bank[file];','library.origin={};')
h=h.replace('Word excerpts تَرَكَ (4:12) and قُلْ (112:1) were cropped and faded from this recitation. ','')
h=h.replace('<html lang="hi">','<html lang="hi" data-speech="speech/">')
h=h.replace('<meta charset="utf-8">','<meta charset="utf-8"><meta name="referrer" content="no-referrer"><meta name="description" content="Practise Quran reading in Hindi and English with Arabic audio, guided verses and optional on-device pronunciation checks.">')
h=h.replace('<header>', '''<div class="siteback"><div class="wrap"><a href="../">‹ Jameatul Batool</a><span>हिंदी · English</span></div></div><header>''',1)
h=h.replace('</style>','.siteback{background:var(--deep);color:#fff;font:14px/2.4 "Segoe UI","Nirmala UI",sans-serif}.siteback .wrap{display:flex;justify-content:space-between}.siteback a{color:inherit;text-decoration:none}.siteback a:hover{text-decoration:underline}</style>',1)
h=h.replace('</body>',"""<script>
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
</script></body>""")
h=h.replace("const initialPhase=state.phase||1;","const initialPhase=location.hash==='#tajweed'?4:state.phase||1;")
h=h.replace("if(location.hash==='#makharij'&&initialPhase===1)","if(location.hash==='#makharij')")
h=h.replace("if(location.hash==='#makharij')openGuide(state.at[0])","if(location.hash==='#makharij')openGuide(state.at[0]);else if(location.hash==='#tajweed')openPhase(4)")
h=h.replace('<audio id="audio"', '<audio crossorigin="anonymous" id="audio"')
assert 'data-speech="speech/"' in h and h.count('https://everyayah.com/data/Husary_64kbps/')>=55
h=h.replace('<meta charset="utf-8">',"""<meta charset="utf-8">
<link rel="manifest" href="../manifest.webmanifest">
<link rel="apple-touch-icon" href="../icons/app-180.png">
<link rel="icon" type="image/png" href="../icons/app-192.png">
<meta name="apple-mobile-web-app-title" content="Jameatul Batool">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">

<link rel="stylesheet" href="../app-ui.css">
<script src="../app-bridge.js" defer></script>
""",1)
(out/'index.html').write_text(h,'utf8')
version=hashlib.sha256(h.encode()).hexdigest()[:14]
(out/'sw.js').write_text((src/'sw.js').read_text('utf8').replace('%%VERSION%%',version),'utf8')
homepage=site/'index.html'
html=homepage.read_bytes().decode()
if 'href="quran/"' not in html:
    start=html.index('<a href="#subjects">',html.index('<nav class="directory"'))
    newlink="""<a href="quran/" style="grid-column:1/-1;flex-direction:row;min-height:82px;padding:14px;gap:16px;background:#e7f0e9"><svg class="symbol" aria-hidden="true" width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M24 36C18 31 12 30 5 30V8C12 8 18 9 24 14C30 9 36 8 43 8V30C36 30 30 31 24 36ZM24 14V36M4 35C13 35 19 37 24 41C29 37 35 35 44 35"/><path stroke="#af7728" d="m31 15 7 4-7 4z"/></svg><span><strong><span class="en-copy" lang="en">Learn to read the Qur’an</span><span class="ur-copy" lang="ur">قرآن پڑھنا سیکھیں</span></strong><br><small style="display:inline"><span class="en-copy" lang="en">Hindi &amp; English · Listen and practise</span><span class="ur-copy" lang="ur">ہندی اور انگریزی میں سنیے اور مشق کیجیے</span></small></span></a>"""
    html=html[:start]+newlink+html[start:]
    for cue,url,en,urdu in [('Practice recognising','quran/','Start the reading course','قرآن خوانی کا کورس شروع کیجیے'),('Learn the rules of Tajweed','quran/#tajweed','Practise Tajweed','تجوید کی مشق کیجیے')]:
        i=html.index('</details>',html.index(cue))
        html=html[:i]+f'<p><a href="{url}"><span class="en-copy" lang="en">{en}</span><span class="ur-copy" lang="ur">{urdu}</span></a></p>'+html[i:]
    homepage.write_bytes(html.encode())
print('Course',version,'files',len(list(out.rglob('*'))))

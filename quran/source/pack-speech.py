"""Build the optional offline speech package for file URLs and GitHub Pages."""
import base64,json,hashlib
from pathlib import Path
src=Path(__file__).resolve().parent
ai=src/'ai'
dest=src/'speech'
dest.mkdir(exist_ok=True)
chunks=[]
for key,file in [('engine','ort-wasm-simd-threaded.wasm'),('model','mini_int4.onnx')]:
    data=(ai/file).read_bytes()
    step=12*1024*1024
    for i in range(0,len(data),step):
        chunk=data[i:i+step]
        fn=f'{key}-{i//step:02}.js'
        code=b'window.acceptSpeechPart("'+base64.b64encode(chunk)+b'");\n'
        (dest/fn).write_bytes(code)
        chunks.append(dict(name=fn,size=len(chunk),binaryHash="sha256-"+base64.b64encode(hashlib.sha256(chunk).digest()).decode(),integrity='sha256-'+base64.b64encode(hashlib.sha256(code).digest()).decode()))
js=(ai/'ort.wasm.min.js').read_text('utf8')+'\nconst runtimeModule='+json.dumps((ai/'ort-wasm-simd-threaded.mjs').read_text('utf8'))+';\n'+(src/'phonemes.js').read_text('utf8')
info=dict(worker=js,parts=chunks,vocab=json.loads((ai/'phoneme_vocab.json').read_text('utf8'))['id_to_char'])
(src/'speech-config.json').write_text(json.dumps(info,ensure_ascii=False).replace('</','<\\/'),'utf8')
print(len(chunks),sum(c['size'] for c in chunks))

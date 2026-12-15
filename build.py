from pathlib import Path
import json,base64,re
root=Path(__file__).resolve().parent
app=root/'app'
modules=root/'node_modules'
def b64(name):
 return base64.b64encode((modules/'pdfjs-dist/build'/name).read_bytes()).decode()
notices='\n'.join((modules/p).read_text() for p in ['pdfjs-dist/LICENSE','jszip/LICENSE.markdown','pako/LICENSE'])
data=dict(pdfModule=b64('pdf.min.mjs'),pdfWorker=b64('pdf.worker.min.mjs'),notices=notices)
for key in ['library','model']:
 data[key]=json.loads((app/(key+'.json')).read_text())
code=(modules/'jszip/dist/jszip.min.js').read_text()+'\n;\n'
for key,value in data.items():
 code+='const '+key+'='+json.dumps(value,ensure_ascii=True).replace('<','\\u003c')+';\n'
code+=(app/'screen.js').read_text()+'\n'+(app/'ui.js').read_text()
assert '</script' not in code.lower()
(root/'Folio.html').write_text((app/'index.html').read_text().replace('/*INJECT*/',code))

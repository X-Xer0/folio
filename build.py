"""Install with npm ci --omit=optional --ignore-scripts. No network required for building."""
import base64,csv,json,hashlib
from pathlib import Path

root=Path(__file__).resolve().parent
app=root/'app'
modules=root/'node_modules'
if not modules.is_dir() or modules.is_symlink():
    raise RuntimeError('Install local dependencies with npm ci --ignore-scripts --omit=optional')
def resource(name):
    file=(modules/name).resolve()
    if not file.is_relative_to(modules): raise ValueError('Unexpected dependency path')
    return file.read_bytes()
def b64(name):
    return base64.b64encode(resource('pdfjs-dist/build/'+name)).decode()
def js(value):
    return json.dumps(value,ensure_ascii=True).replace('<','\\u003c')
notices='\n'.join(resource(p).decode() for p in ['pdfjs-dist/LICENSE','jszip/LICENSE.markdown','pako/LICENSE'])
with (root/'study/prose-rights.csv').open(encoding='utf-8') as source:
    credits = [
        'Folio data sources',
        'Selected texts were filtered and converted to model features and aggregate results.',
        'The source library contains arXiv abstract metadata with links to the original records.',
        'https://github.com/X-Xer0/folio/blob/main/environment/README.md',
    ]
    for row in csv.DictReader(source):
        credits.append('\n'.join([row['attribution_text'], row['processing_scope'],
                                  row['source_url'], row['license_url']]))
notices='\n\n'.join([*credits, notices])
engine=(app/'screen.js').read_text()
prose=(app/'prose.js').read_text()
model_bytes=(app/'prose-model.json').read_bytes()
results=json.loads((root/'study/prose-results.json').read_text())
if hashlib.sha256(model_bytes).hexdigest()!=results['sha256']:
    raise ValueError('Re-evaluate the prose model before bundling.')
transfer=json.loads((root/'study/transfer.json').read_text())
prose_engine='const answerBands='+js(transfer['calibration'])+';\n'+prose+'\nconst proseModel='+js(json.loads(model_bytes))+';\n'
data=dict(proseResults=results,answerStudy=transfer,pdfModule=b64('pdf.min.mjs'),pdfWorker=b64('pdf.worker.min.mjs'),notices=notices,
          workerCode=prose_engine+engine+'\n'+(app/'worker.js').read_text())
for key in ['library','model','vectors']:
    data[key]=json.loads((app/(key+'.json')).read_text())
data['modelHash']=hashlib.sha256((app/'model.json').read_bytes()).hexdigest()
data['peakLimits']=json.loads((app/'peak.json').read_text())
data['peakResults']=list(csv.DictReader((root/'study/localize.csv').open()))
data['studyMetrics']={}
for profile,suffix in [('strict',''),('sensitive','-sensitive')]:
    with (root/f'study/results{suffix}.csv').open() as src:
        data['studyMetrics'][profile]=list(csv.DictReader(src))
code=resource('jszip/dist/jszip.min.js').decode()+'\n;\n'
for key,value in data.items():
    code+='const '+key+'='+js(value)+';\n'
code+=engine+'\n'+(app/'prose-ui.js').read_text()+'\n'+(app/'ui.js').read_text()
tpl=(app/'index.html').read_text()
if '</script' in code.lower() or tpl.count('/*INJECT*/')!=1:
    raise ValueError('Invalid bundle or injection point')
(root/'Folio.html').write_text(tpl.replace('/*INJECT*/',code))

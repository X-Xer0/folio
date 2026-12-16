"""Constructed stress tests only. Word substitutions are not evidence of authentic retention."""
import argparse,json,subprocess,hashlib
from pathlib import Path
from study.audit import holdout
from study.report import ROOT,summarize_cell,output

def mix(original,draft):
    a,b=original.split(),draft.split()
    if not 240<=len(a)<=330 or len(b)<100:return None
    i=(len(a)-100)//2
    j=(len(b)-100)//2
    return ' '.join(a[:i]+b[j:j+100]+a[i+100:])

def study(path):
    data=json.loads((path/'folio02-test.json').read_text())
    original={x['doc_id']:x['text'] for x in data if x['kind']=='0'}
    tests=[]
    for r in data:
        if r['kind']=='1' and r['doc_id'] in original:
            text=mix(original[r['doc_id']],r['text'])
            if text:tests.append(('synthetic mixed GPT' if holdout(r['model']) else 'synthetic mixed other',r,text))
        if r['kind']=='2' and r['style'] in ('grammar','paraphrase'):
            tests.append((r['style']+' instruction',r,r['text']))
    rows=[];ledger=[]
    model=json.loads((ROOT/'app/model.json').read_text())
    for profile in ('strict','sensitive'):
        if profile=='sensitive':model['threshold']=model['sensitive']
        vals=json.loads(subprocess.check_output(['node',ROOT/'study/bridge.cjs','evaluate'],input=json.dumps([[x[2] for x in tests],model]),text=True))
        cells={}
        for (label,r,text),status in zip(tests,vals,strict=True):
            val={'Review signal':1,'Below review threshold':0}.get(status)
            cells.setdefault(label,[]).append((r['family_id'],val))
            ledger.append(dict(profile=profile,task=label,id=r['sample_id'],family=r['family_id'],status=status,sha256=hashlib.sha256(text.encode()).hexdigest()))
        for label,items in cells.items():
            rows.append(dict(profile=profile,task=label,**summarize_cell(items)))
    output(ROOT/'study/challenge.csv',rows)
    output(path/'challenge-decisions.csv',ledger)

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('data',type=Path)
    study(p.parse_args().data)

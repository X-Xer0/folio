"""Post-hoc localization experiment. Calibration is at the abstract level."""
from pathlib import Path
import subprocess, argparse, json, math
from study.report import ROOT,output,summarize_cell,read_medical
from study.audit import verify_source
from study.challenge import mix

def peaks(texts):
    return json.loads(subprocess.check_output(['node',ROOT/'study/peak.cjs'],input=json.dumps(texts),text=True))

def run(data):
    import duckdb
    from study.audit import holdout
    manifest=json.loads((ROOT/'study/source.json').read_text())
    file=data/'validation.parquet'
    verify_source(file,manifest)
    rows=duckdb.connect(config={'threads':2}).execute("select doc_id,text from read_parquet(?) where dataset_id='arxiv' and kind=0",[str(file)]).fetchall()
    omit=set(json.loads((ROOT/'app/model.json').read_text())['excluded'])
    scores=sorted(x for x in peaks([t for key,t in rows if key not in omit]) if x is not None)
    thresholds=dict(strict=max(scores)+1e-7,sensitive=scores[math.ceil(.99*(len(scores)-1))],n=len(scores))
    (ROOT/'app/peak.json').write_text(json.dumps(thresholds))
    rows=json.loads((data/'folio02-test.json').read_text())
    orig={r['doc_id']:r['text'] for r in rows if r['kind']=='0'}
    cases=[]
    for r in rows:
        kind=r['kind']
        cases.append((['historical','generated','rewrite','roundtrip'][int(kind)],r['family_id'],r['text']))
        if kind=='1':
            result=mix(orig[r['doc_id']],r['text'])
            if result: cases.append(('mixed GPT' if holdout(r['model']) else 'mixed other',r['family_id'],result))
    for _,key,label,text,_ in read_medical(data,manifest['medical']):
        cases.append((label,key,text))
    values=peaks([c[2] for c in cases])
    model=json.loads((ROOT/'app/model.json').read_text())
    whole=json.loads(subprocess.check_output(['node',ROOT/'study/bridge.cjs','calibrate'],input=json.dumps([[c[2] for c in cases],model]),text=True))
    report=[]
    for profile in ['strict','sensitive']:
        cells={}
        for (label,key,_),score,primary in zip(cases,values,whole,strict=True):
            active=primary is not None and primary>=model['threshold' if profile=='strict' else 'sensitive']
            hit=score is not None and score>=thresholds[profile]
            cells.setdefault('either '+label,[]).append((key,None if primary is None and score is None else int(active or hit)))
            cells.setdefault(label,[]).append((key,None if score is None else int(score>=thresholds[profile])))
        for label,items in cells.items():
            report.append(dict(profile=profile,task=label,**summarize_cell(items)))
    output(ROOT/'study/localize.csv',report)
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('data',type=Path)
    run(p.parse_args().data)

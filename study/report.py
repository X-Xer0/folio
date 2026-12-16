"""Produce auditable metrics with independent-family cluster bootstrap intervals."""
import argparse,csv,hashlib,json,collections,subprocess
from pathlib import Path
from study.audit import upper_fpr,holdout

ROOT=Path(__file__).resolve().parents[1]
def summarize_cell(rows):
    import numpy as np
    families=collections.defaultdict(lambda:[0,0,0])
    for key,value in rows:
        a=families[key]
        a[0]+=1
        a[1]+=int(value is not None)
        a[2]+=int(value==1)
    arr=np.asarray(list(families.values()))
    n,d,h=map(int,arr.sum(axis=0))
    result=dict(total=n,scored=d,signals=h,abstained=n-d,families=len(arr))
    rng=np.random.default_rng(123)
    boot=arr[rng.integers(len(arr),size=(1000,len(arr)))].sum(axis=1)
    for key,i,j in [('all_rate',2,0),('conditional',2,1),('coverage',1,0)]:
        den=int(arr[:,j].sum())
        num=int(arr[:,i].sum())
        result[key]=round(num/den,6) if den else None
        result[key+'_low']=result[key+'_high']=None
        if len(arr)>1 and 0<num<den:
            b=boot[boot[:,j]>0]
            lo,hi=np.quantile(b[:,i]/b[:,j],[.025,.975])
            result[key+'_low']=round(float(lo),6)
            result[key+'_high']=round(float(hi),6)
    eligible=[x for x in families.values() if x[1]]
    result.update(scored_families=len(eligible),families_with_any_signal=sum(x[2]>0 for x in eligible),
        complete_detection=sum(x[0]==x[2] for x in families.values()))
    result['family_any_upper95']=upper_fpr(result['families_with_any_signal'],len(eligible))
    return result

def read_medical(root,manifest):
    if manifest['evaluation'] is not True or manifest['training'] or manifest['redistribution']:
        raise ValueError('invalid external evaluation policy')
    for file,sha in manifest['sha256'].items():
        b=(root/file).read_bytes()
        if hashlib.sha256(b).hexdigest()!=sha:raise ValueError('TextSight hash mismatch')
        for line in b.splitlines():
            r=json.loads(line)
            if r['label']=='human':
                if r.get('licence') not in ['https://creativecommons.org/licenses/by/'+v+'/' for v in ('4.0','3.0','3.0/igo')]:
                    raise ValueError('unknown notice')
                yield r['id'],r['pmc_id'],'medical historical',r['text'],r['source']
            elif r['genre']=='academic':
                yield r['id'],r['id'],'medical synthetic',r['text'],r['source']

def output(path,rows):
    with path.open('w',newline='') as f:
        writer=csv.DictWriter(f,fieldnames=list(rows[0]),lineterminator='\n')
        writer.writeheader()
        writer.writerows(rows)

def run(root,sensitive=False):
    manifest=json.loads((ROOT/'study/source.json').read_text())
    model=json.loads((ROOT/'app/model.json').read_text())
    suffix='-sensitive' if sensitive else ''
    if sensitive:model['threshold']=model['sensitive']
    rows=json.loads((root/'folio02-test.json').read_text())
    if any(map(holdout,model['fitGenerators'])): raise ValueError('holdout contamination')
    cells=collections.defaultdict(list)
    counts=collections.Counter()
    ledger=[]
    tests=[]
    for r in rows:
        kind={'0':'historical','1':'generated','2':'rewrite','3':'roundtrip'}[r['kind']]
        labels=['arXiv '+kind]
        if r['domain'].split('/')[-1] in ('cs.AI','cs.LG','cs.CL','cs.CV','cs.RO'):labels.append('AI fields '+kind)
        if kind=='generated':
            labels+=['generator '+r['model'],'GPT holdout' if holdout(r['model']) else 'other generators']
        if kind=='rewrite':
            labels.append('rewrite quartile '+str(min(4,1+int(4*float(r['words_changed'])))))
        tests.append((r['sample_id'],r['family_id'],labels,r['text'],r['model']))
    for key,group,label,text,generator in read_medical(root,manifest['medical']):
        tests.append((key,group,[label]+(['medical generator '+generator] if label=='medical synthetic' else []),text,generator))
    proc=subprocess.run(['node',ROOT/'study/bridge.cjs','evaluate'],input=json.dumps([[t[3] for t in tests],model]),capture_output=True,text=True,check=True)
    for (key,group,labels,text,generator),status in zip(tests,json.loads(proc.stdout),strict=True):
        value={'Review signal':1,'Below review threshold':0}.get(status)
        for label in labels:
            cells[label].append((group,value))
            counts[label,status]+=1
        ledger.append(dict(id=key,family=group,cohort=labels[0],generator=generator,status=status))
    output(root/f'decisions02{suffix}.csv',ledger)
    metrics=[]
    for name,items in cells.items():
        m=summarize_cell(items)
        metrics.append(dict(cohort=name,**m,short_or_language=counts[name,'Insufficient prose'],long=counts[name,'Outside abstract length'],few_terms=counts[name,'Too few known terms']))
    output(ROOT/f'study/results{suffix}.csv',metrics)
    print('Evaluated',len(ledger),'views in',len(cells),'overlapping cohorts')
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('root',type=Path)
    root=p.parse_args().root
    run(root)
    run(root,True)

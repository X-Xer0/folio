"""Independent transfer experiment. Keep entire source collections together."""
import json
import hashlib
import sys
from pathlib import Path
import duckdb

from study.prose_data import checked, EXTRA
from study.prose_calibrate import weights
from study.prose_report import summarize, calibration
import numpy as np
from sklearn.linear_model import LogisticRegression

def extract(root, dest):
    path = checked(root/'shared.parquet',EXTRA['gpttrace']['share_sha256'])
    db=duckdb.connect(config={'threads':2,'memory_limit':'300MB'})
    q=db.execute("""SELECT source,label,generator,licence,text FROM read_parquet(?)
       WHERE source IN ('human:dolly','ai:mirror-dolly','ai:dolly','human:wikipedia',
       'ai:wikipedia','human:wiki-talk','ai:wiki-talk') ORDER BY source,generator,sha256(text)""",[str(path)])
    # Drop exact/near copied passages from the transfer assessment if a 12-word
    # run appears in Dolly. Human answers sometimes quote an encyclopedia.
    import re
    def runs(s):
        words = re.findall('[a-z]+',s.lower())
        for i in range(len(words)-11):
            yield hash(' '.join(words[i:i+12]))
    known,seen=set(),set()
    data=q.fetchall()
    with (dest/'general.jsonl').open('w') as out:
        for train in [True,False]:
            for src,kind,generator,license,text in data:
                if ('dolly' in src)!=train:
                    continue
                if license!=('CC-BY-SA-3.0' if train else 'CC-BY-SA-4.0'):
                    raise ValueError('Unexpected rights')
                if train and kind and not generator.startswith(('Qwen/','microsoft/Phi-','mistralai/')):
                    continue
                key=hashlib.sha256(text.encode()).hexdigest()
                if key in seen:
                    continue
                seen.add(key)
                if train:
                    known.update(runs(text))
                elif any(i in known for i in runs(text)):
                    continue
                source='answers' if train else src.split(':')[1]
                out.write(json.dumps(['validation' if train else 'test',source,source+':'+key,kind,generator,text])+'\n')


def fit(root):
    model=json.loads(Path('app/prose-model.json').read_text())
    rows=[json.loads(s) for s in (root/'answers.jsonl').open()]
    groups=list(rows[0][-1]['features'])
    X=np.array([[v for key in groups for v in r[-1]['features'][key]] for r in rows],dtype=float)
    y=np.array([r[3] for r in rows])
    if not np.isfinite(X).all() or set(y)!={0,1} or {r[0] for r in rows}!={'validation'}:
        raise ValueError('Invalid development inputs')
    def params(key):
        return np.array([v for group in groups for v in model['stack'][group][key]])
    raw=np.clip((X-params('means'))/params('scales'),-4,4)@params('weights')+model['stack']['bias']
    model['calibration']=[]
    counts=np.array([r[-1]['count'] for r in rows])
    for lo,hi in [(45,79),(80,149),(150,240)]:
        use=(counts>=lo)&(counts<=hi)
        sub=[r for i,r in enumerate(rows) if use[i]]
        reg=LogisticRegression(alpha=4).fit(raw[use,None],y[use],sample_weight=weights(sub))
        model['calibration'].append(dict(max=hi,slope=float(reg.coef_[0,0]),bias=float(reg.intercept_[0]),
                                        views=len({r[2] for r in sub})))
    return model


def transfer(root):
    from collections import defaultdict
    cells=defaultdict(list)
    for line in (root/'transfer.jsonl').open():
        part,source,group,kind,gen,r=json.loads(line)
        if part!='test' or source not in ('wiki-talk','wikipedia'):
            raise ValueError('Unexpected cohort')
        score=(r['passages'] or [{}])[0].get('score')
        cells[source].append((group,kind,score,r.get('lexical'),r.get('sequence')))
    result=dict(calibration=fit(root)['calibration'],counts=[],performance=[])
    for name,rows in sorted(cells.items()):
        for y,label in enumerate(('original','draft')):
            result['counts'].append(summarize(name+' '+label,[r for r in rows if r[1]==y]))
        result['performance'].append(calibration(name,rows))
    Path('study/transfer.json').write_text(json.dumps(result,indent=2)+'\n')


if __name__=='__main__':
    step=sys.argv[1]
    root=Path(sys.argv[2])
    if step=='extract':
        extract(Path(sys.argv[3]),root)
    elif step=='fit':
        (root/'general.json').write_text(json.dumps(fit(root),separators=(',',':')))
    elif step=='report':
        transfer(root)
    else:
        raise ValueError(step)

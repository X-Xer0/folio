"""Aggregate predictions from the deployed JavaScript. Never report the text."""
from collections import defaultdict
from pathlib import Path
import hashlib
import json
import sys
import numpy as np
from sklearn.metrics import roc_auc_score

from study.audit import holdout


def summarize(name, rows):
    scored = [r for r in rows if r[2] is not None]
    high = [g for g,y,s,*_ in scored if s>=.9]
    low = sum(s<=.1 for g,y,s,*_ in scored)
    return dict(cohort=name,total=len(rows),scored=len(scored),abstained=len(rows)-len(scored),
                high=len(high),middle=len(scored)-len(high)-low,low=low,
                families=len({r[0] for r in rows}),families_high=len(set(high)))


def calibration(name, rows):
    # One first passage per view. Macro-average the two class means.
    s = [r for r in rows if r[2] is not None and r[1] in (0,1)]
    y = np.array([r[1] for r in s])
    p = np.array([r[2] for r in s])
    w = .5/np.bincount(y)[y]
    bins = np.minimum((p*10).astype(int),9)
    ece = sum(abs(np.sum(w[bins==i]*(p-y)[bins==i])) for i in range(10))
    result = dict(cohort=name,scored=len(s),brier=w@((p-y)**2),ece=ece)
    for label,ix in [('phrase_auc',3),('sequence_auc',4),('combined_auc',2)]:
        result[label] = roc_auc_score(y,[r[ix] for r in s])
    return {k:round(float(v),5) if k not in ('cohort','scored') else v for k,v in result.items()}


def reference_curve(rows):
    # A compact empirical CDF on a log-odds scale keeps the extreme tails visible.
    # This descriptive lookup never enters fitting, calibration or a decision.
    p = np.array([r[2] for r in rows if r[2] is not None])
    edges = 1/(1+np.exp(-np.arange(-24,24.01,.25)))
    return np.searchsorted(np.sort(p), edges, side='left').tolist()


def report(root):
    cells, quality = defaultdict(list),defaultdict(list)
    for line in (root/'results.jsonl').open():
        split,source,group,kind,model,r = json.loads(line)
        if split!='test':
            raise ValueError('Unexpected development record')
        first = (r['passages'] or [{}])[0]
        rec = (group,kind,first.get('score'),r.get('lexical'),r.get('sequence'))
        label = ['original','draft','rewrite','translation'][kind]
        cells[source+' '+label].append(rec)
        section = 'reference' if source in ('arxiv','se','gutenberg') else 'external'
        if section=='reference':
            cells[section+' '+label].append(rec)
            if kind==1:
                cells['generator '+model].append(rec)
                if holdout(model):
                    cells['GPT holdout'].append(rec)
        if kind<2:
            if section=='reference' and first.get('score') is not None:
                length = first['count']
                band = '45-79' if length<80 else '80-149' if length<150 else '150-240'
                cells[band+' '+label].append(rec)
            quality[source].append(rec)
            quality[section].append(rec)
    return dict(sha256=hashlib.sha256(Path('app/prose-model.json').read_bytes()).hexdigest(),
                curves={s:[reference_curve(cells[s+' '+label]) for label in ('original','draft')]
                        for s in sorted(quality) if s!='external'},
                counts=[summarize(name,rows) for name,rows in sorted(cells.items())],
                calibration=[calibration(name,rows) for name,rows in sorted(quality.items())])


if __name__=='__main__':
    result=report(Path(sys.argv[1]))
    Path('study/prose-results.json').write_text(json.dumps(result,indent=2)+'\n')
    for row in result['counts']+result['calibration']:
        print(*row.values())

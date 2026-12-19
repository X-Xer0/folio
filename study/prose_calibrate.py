"""Learn the blend on disjoint source families, then calibrate it on validation only."""
import json
from collections import Counter
from pathlib import Path
import sys

import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score


def weights(rows):
    # One unit of mass per (source family, class), split over its variants.
    freq = Counter((r[2],r[3]) for r in rows)
    by_source = Counter((group.split(':')[0],y) for group,y in freq)
    sources = Counter(group.split(':')[0] for group,y in freq)
    return np.array([sources[s]/(2*by_source[s,y]*freq[group,y])
                     for _,s,group,y,*_ in rows])


def fit(root):
    model=json.loads((root/'base.json').read_text())
    rows=[json.loads(s) for s in (root/'stack.jsonl').open()]
    groups=list(rows[0][-1]['features'])
    X=np.array([[v for key in groups for v in r[-1]['features'][key]] for r in rows],dtype=float)
    y=np.array([r[3] for r in rows])
    if not np.isfinite(X).all() or set(y)!={0,1} or {r[0] for r in rows}!={'stack','validation'}:
        raise ValueError('Invalid development inputs')
    train=np.array([r[0]=='stack' for r in rows])
    means,scales=X[train].mean(axis=0),X[train].std(axis=0)
    Z=np.clip((X-means)/scales,-4,4)
    blend=LogisticRegression(alpha=10,max_iter=500).fit(Z[train],y[train],
        sample_weight=weights([r for r in rows if r[0]=='stack']))
    model['stack']={'bias':float(blend.intercept_[0])}
    model['stackFamilies']=len({r[2] for r in rows if r[0]=='stack'})
    offset=0
    for group in groups:
        end=offset+len(rows[0][-1]['features'][group])
        model['stack'][group]=dict(means=means[offset:end].tolist(),scales=scales[offset:end].tolist(),
                                 weights=blend.coef_[0,offset:end].tolist())
        offset=end
    raw=blend.decision_function(Z)
    model['calibration']=[]
    counts=np.array([r[-1]['count'] for r in rows])
    print('Validation AUC. Phrases, next-token comparison and blend:')
    for lo,hi in [(45,79),(80,149),(150,240)]:
        use=(~train)&(counts>=lo)&(counts<=hi)
        sub=[r for i,r in enumerate(rows) if use[i]]
        # Regularized Platt scaling, with equal weight for both classes per domain.
        sample_weight=weights(sub)
        reg=LogisticRegression(alpha=4).fit(raw[use,None],y[use],sample_weight=sample_weight)
        if reg.coef_[0,0]<=0:
            raise ValueError('Uninformative calibration')
        model['calibration'].append(dict(max=hi,slope=float(reg.coef_[0,0]),bias=float(reg.intercept_[0]),
                                        families=len({r[2] for r in sub})))
        print(lo,hi,len(sub),[round(roc_auc_score(y[use],s[use],sample_weight=sample_weight),4)
                             for s in (X[:,0],X[:,2],raw)])
    print(model['stackFamilies'],model['calibration'])
    return model


if __name__=='__main__':
    model=fit(Path(sys.argv[1]))
    Path('app/prose-model.json').write_text(json.dumps(model,allow_nan=False,separators=(',',':')))

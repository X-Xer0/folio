"""Train Folio 0.2 with the named GPT family excluded. Run python -m study.train DATA."""
from pathlib import Path
from study.audit import verify_source,partition_check,near_links,holdout
import argparse, hashlib, json, re, subprocess, sys
import duckdb, sklearn, numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.decomposition import TruncatedSVD

BASE=Path(__file__).resolve().parents[1]
def js(mode,rows,model=None):
    p=subprocess.run(['node',BASE/'study/bridge.cjs',mode],input=json.dumps([rows,model]),capture_output=True,text=True)
    if p.returncode: raise RuntimeError(p.stderr)
    return json.loads(p.stdout)

def train(data):
    manifest=json.loads((BASE/'study/source.json').read_text())
    if manifest['collection']!='https://huggingface.co/datasets/VoightKampffLabs/slop-detect-dataset-v6' or not re.fullmatch('[a-f0-9]{40}',manifest['revision']):
        raise ValueError('check upstream release')
    db=duckdb.connect(config={'threads':2,'memory_limit':'350MB'})
    splits={}; parts={}; rights={}; originals=[]
    for f in ('train','validation','test'):
        path=data/(f+'.parquet')
        verify_source(path,manifest)
        q=db.execute("""select doc_id,domain,year,kind,model,text,style,target,sample_id,words_changed
          from read_parquet(?) where dataset_id='arxiv' order by doc_id,sample_id""",[str(path)])
        names=[c[0] for c in q.description]
        rows=[dict(zip(names,row)) for row in q.fetchall()]
        for r in rows:
            doc=r['doc_id']
            if not re.fullmatch(r'arxiv:\d{4}\.\d{4,5}',doc) or not r['year'] or r['year']>=2022 or parts.setdefault(doc,f)!=f:
                raise ValueError('source identity, date or split violation')
            rights[doc]=manifest['training'] and manifest['metadata_redistribution']
            r['kind']=str(r['kind'])
            if r['kind']=='0': originals.append((doc,r['text']))
            if r['kind'] not in '0123' or len(r['kind'])!=1: raise ValueError('kind')
        splits[f]=rows
        print(f,len(rows),flush=True)
    links=manifest['links']+near_links(originals)
    # Drop complete linked components from all partitions if they cross splits.
    groups=partition_check(dict.fromkeys(parts,'audit'),links,rights)
    locations={}
    for doc,group in groups.items(): locations.setdefault(group,set()).add(parts[doc])
    drop={doc for doc,g in groups.items() if len(locations[g])>1}
    partition_check({d:p for d,p in parts.items() if d not in drop},
        [(a,b) for a,b in links if a not in drop],{d:r for d,r in rights.items() if d not in drop})
    for f in splits:
        splits[f]=[r for r in splits[f] if r['doc_id'] not in drop]
        for r in splits[f]:r['family_id']=groups[r['doc_id']]
    rows=[r for r in splits['train'] if r['kind']=='0' or (r['kind']=='1' and r['model'] and not holdout(r['model']))]
    docs=js('prepare',[r['text'] for r in rows])
    fit=[(txt,r) for txt,r in zip(docs,rows) if txt]
    del docs
    v=TfidfVectorizer(token_pattern=r'[a-z]+',ngram_range=(1,2),min_df=15,max_features=24000,sublinear_tf=True)
    X=v.fit_transform(txt for txt,r in fit)
    clf=LogisticRegression(C=12,class_weight='balanced',max_iter=300,random_state=13)
    clf.fit(X,[int(r['kind']) for txt,r in fit])
    features={str(word):[round(float(idf),7),round(float(weight),7)] for word,idf,weight in zip(v.get_feature_names_out(),v.idf_,clf.coef_[0])}
    model=dict(version='0.2',threshold=0,intercept=round(float(clf.intercept_[0]),10),features=features,
        train=len(fit),holdout='gpt-*',excluded=sorted(drop),links=len(links),revision=manifest['revision'],
        fitGenerators=sorted({r['model'] for _,r in fit if r['kind']=='1'}),
        settings={'C':12,'min_df':15,'ngram_range':[1,2],'seed':13,'sklearn':sklearn.__version__})
    negatives=[r['text'] for r in splits['validation'] if r['kind']=='0']
    scores=[s for s in js('calibrate',negatives,model) if s is not None]
    model.update(validation=len(scores),validationTotal=len(negatives),threshold=max(scores)+1e-7,sensitive=float(np.quantile(scores,.99,method="higher")))
    print({k:v for k,v in model.items() if k!='features'},flush=True)
    # Local latent semantic retrieval independent of the writing scores.
    vec=TfidfVectorizer(token_pattern='[a-z]{3,}',stop_words='english',max_features=6000,min_df=6)
    tf=vec.fit_transform(r['text'] for r in splits['train'] if r['kind']=='0')
    svd=TruncatedSVD(n_components=64,random_state=13,n_iter=4).fit(tf)
    vectors={str(k):[round(float(w),4),np.round(col*5000).astype(int).tolist()] for k,w,col in zip(vec.get_feature_names_out(),vec.idf_,svd.components_.T)}
    library=[[r['doc_id']+' · '+r['domain'].split('/')[-1],r['text'],'https://arxiv.org/abs/'+r['doc_id'][6:]] for r in splits['test'] if r['kind']=='0']
    for name,obj in [('library',library),('model',model),('vectors',vectors)]:
        (BASE/'app'/f'{name}.json').write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':')))
    (data/'folio02-test.json').write_text(json.dumps(splits['test']))

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('data',type=Path)
    train(parser.parse_args().data.resolve())

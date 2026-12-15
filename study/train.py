"""Offline baseline. Run from repository root with a directory of L01 parquet splits."""
import argparse,csv,json,re,os
from pathlib import Path
import duckdb,numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

def clean(text):
    return re.sub(r'“[^”]*”|"[^"]*"',' ',text).lower()

def eligible(text):
    return 90<=len(re.findall('[a-z]+',clean(text)))<=350

def train(root):
    db=duckdb.connect(config={'threads':2,'memory_limit':'400MB'})
    rows={}
    used=set()
    for f in ('train','validation','test'):
        path=root/(f+'.csv')
        if not path.exists():
            table=db.execute("select doc_id, domain, year, kind, model, text, style,target from read_parquet(?) where dataset_id='arxiv'",[str(root/(f+'.parquet'))])
            with path.open('w') as out:
                w=csv.writer(out)
                w.writerow([x[0] for x in table.description])
                w.writerows(table.fetchall())
        data=list(csv.DictReader(path.open()))
        ids={r['doc_id'] for r in data}
        assert not ids&used
        used.update(ids)
        assert all(int(r['year'])<2022 and r['doc_id'].startswith('arxiv:') for r in data)
        rows[f]=data
        print(f,len(data),len(ids),flush=True)
    train=[r for r in rows['train'] if r['kind'] in ('0','1') and eligible(r['text'])]
    v=TfidfVectorizer(token_pattern=r'[a-z]+',ngram_range=(1,2),min_df=15,max_features=24000,sublinear_tf=True)
    X=v.fit_transform(clean(r['text']) for r in train)
    clf=LogisticRegression(C=12,class_weight='balanced',max_iter=250,random_state=13)
    clf.fit(X,[int(r['kind']) for r in train])
    negatives=[clean(r['text']) for r in rows['validation'] if r['kind']=='0' and eligible(r['text'])]
    threshold=float(np.quantile(clf.decision_function(v.transform(negatives)),.99,method='higher'))
    features={str(word):[round(float(idf),7),round(float(weight),7)] for word,idf,weight in zip(v.get_feature_names_out(),v.idf_,clf.coef_[0])}
    model=dict(threshold=threshold,intercept=float(clf.intercept_[0]),features=features,train=len(train),validation=len(negatives))
    Path('app/model.json').write_text(json.dumps(model,separators=(',',':')))
    library=[]
    for r in rows['test']:
        if r['kind']=='0':
            library.append([r['doc_id']+' · '+r['domain'].split('/')[-1],r['text'],'https://arxiv.org/abs/'+r['doc_id'][6:]])
    Path('app/library.json').write_text(json.dumps(library,ensure_ascii=False))
    (root/'evaluation.json').write_text(json.dumps(rows['test']))
    print(len(train),len(negatives),threshold)
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('data',type=Path)
    train(parser.parse_args().data)

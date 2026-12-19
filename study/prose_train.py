"""Fit two interpolated language models and a discriminative phrase model."""
from collections import Counter
import json
from pathlib import Path
import sys

import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

SUFFIXES = ['tion','ment','ing','ity','ive','ous','est','ly','ed','al','er','es','s']


def token_id(t, vocab):
    if t in vocab:
        return vocab[t]
    for suffix in SUFFIXES:
        if t.endswith(suffix):
            return vocab['~'+suffix]
    return vocab['~']


def fit_language_models(docs, labels):
    counts = Counter(word for doc in docs for word in doc)
    vocab = {w:i for i,w in enumerate(['~']+['~'+s for s in SUFFIXES]+[w for w,n in counts.most_common(4096)])}
    size = len(vocab)
    ids = {w:token_id(w,vocab) for w in counts}
    # Encode each context and outcome as one integer. Never span a document boundary.
    history = [[],[]]
    for doc,y in zip(docs,labels,strict=True):
        seq = np.array([ids[t] for t in doc],dtype=np.int64)
        history[y].append(seq)
    tables = []
    for order,minimum in [(1,1),(2,16),(3,20)]:
        grouped = []
        for sequences in history:
            keys = []
            for seq in sequences:
                k = seq[:len(seq)-order+1]
                for i in range(1,order):
                    k = k*size+seq[i:len(seq)-order+1+i]
                keys.append(k)
            grouped.append(np.concatenate(keys))
        if order == 1:
            tables.append(np.stack([np.bincount(a,minlength=size)+1 for a in grouped],axis=1).tolist())
            continue
        keys,n = np.unique(np.concatenate(grouped),return_counts=True)
        keep = keys[n>=minimum]
        pairs = np.zeros((len(keep),2),dtype=int)
        for i,arr in enumerate(grouped):
            u,c = np.unique(arr,return_counts=True)
            ix,ki,ui = np.intersect1d(keep,u,assume_unique=True,return_indices=True)
            pairs[ki,i] = c[ui]
        # Renormalize the retained mass per prefix before interpolation.
        contexts,back = np.unique(keep//size,return_inverse=True)
        totals = np.zeros((len(contexts),2),dtype=int)
        np.add.at(totals,back,pairs)
        tables.append(dict(transitions=dict(zip(keep.tolist(),pairs.tolist())),
                           totals=dict(zip(contexts.tolist(),totals.tolist()))))
        print(order,len(keep),flush=True)
    return dict(vocab=vocab,suffixes=SUFFIXES,size=size,unigram=tables[0],
                total=np.sum(tables[0],axis=0).tolist(),bigram=tables[1],trigram=tables[2])


def fit(path):
    docs,labels,sources = [],[],[]
    for line in path.open():
        _,source,_,kind,generator,tokens = json.loads(line)
        if kind not in (0,1) or generator.lower().startswith(('openai/','gpt-')):
            raise ValueError('Ineligible view')
        docs.append(tokens)
        labels.append(kind)
        sources.append(source)
    print('Fit',len(labels),Counter(zip(sources,labels)),flush=True)
    model = fit_language_models(docs,labels)
    # Both classes have the same weight within a source, even with missing variants.
    n = Counter(sources)
    joint = Counter(zip(sources,labels))
    weights = [n[s]/(2*joint[s,y]) for s,y in zip(sources,labels)]
    vectorizer = TfidfVectorizer(tokenizer=str.split,token_pattern=None,lowercase=False,
                                ngram_range=(1,2),min_df=20,max_features=32000,sublinear_tf=True)
    X = vectorizer.fit_transform(' '.join(doc) for doc in docs)
    clf = LogisticRegression(alpha=.125,max_iter=350,random_state=71).fit(X,labels,sample_weight=weights)
    model['phrases'] = {w:[round(float(i),7),round(float(c),7)] for w,i,c in zip(
        vectorizer.get_feature_names_out(),vectorizer.idf_,clf.coef_[0],strict=True)}
    model.update(intercept=float(clf.intercept_[0]),base=len(labels),version='0.3')
    return model


if __name__ == '__main__':
    root = Path(sys.argv[1])
    model = fit(root/'base.jsonl')
    (root/'base.json').write_text(json.dumps(model,separators=(',',':')))

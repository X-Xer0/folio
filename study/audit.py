"""Study controls independent of manuscript text and detector scores."""
import math

def audit_families(records, links, partitions):
    parent = {x:x for x in records}
    def root(x):
        while parent[x]!=x:
            parent[x]=parent[parent[x]]
            x=parent[x]
        return x
    for a,b in links:
        if a not in records or b not in records:
            raise ValueError('unknown version')
        lo,hi=sorted((root(a),root(b)))
        parent[hi]=lo
    problems=set()
    groups={}
    for x in records:
        if records[x] is not True:
            problems.add('rights')
        if not partitions.get(x):
            problems.add('unassigned')
        if groups.setdefault(root(x), partitions.get(x))!=partitions.get(x):
            problems.add('split')
    return {x:root(x) for x in records}, problems

def map_interval(low,high,cutoff):
    if high<low: raise ValueError('invalid range')
    return 'signal' if low>=cutoff else 'no signal' if high<cutoff else 'indeterminate'

def summarize(rows):
    """One positive cell. Every eligible paper stays in the denominator."""
    seen=set()
    hits=decided=0
    for family,out in rows:
        if family in seen or out not in ('signal','no signal','abstain','failure'):
            raise ValueError('duplicate family or unknown outcome')
        seen.add(family)
        hits+=out=='signal'
        decided+=out in ('signal','no signal')
    return (hits/len(seen),decided/len(seen)) if seen else (None,None)

def upper_fpr(k,n,alpha=.05):
    if type(k)!=int or type(n)!=int or not 0<=k<=n or not 0<alpha<1: raise ValueError('invalid count or alpha')
    if not n: return None
    if k==n: return 1.
    if not k: return -math.expm1(math.log(alpha)/n)
    a,b=0.,1.
    logs=[math.lgamma(n+1)-math.lgamma(i+1)-math.lgamma(n-i+1) for i in range(k+1)]
    for _ in range(52):
        p=(a+b)/2
        cdf=sum(math.exp(log+i*math.log(p)+(n-i)*math.log1p(-p)) for i,log in enumerate(logs))
        if cdf>alpha: a=p
        else: b=p
    return b

def make_view(blocks):
    offsets={}
    excluded={}
    text=''
    uncertain=False
    for i,(kind,body) in enumerate(blocks):
        if kind not in ('body','translated'): excluded[i]=kind
        if kind in ('quote','disclosure','references','boilerplate'): continue
        if kind not in ('body','translated'):
            uncertain=True
            continue
        if text: text+='\n'
        offsets[i]=(len(text),len(text)+len(body))
        text+=body
    status='abstain' if uncertain else ('eligible' if len(text.split())>=1000 else 'short')
    return dict(text=text,offsets=offsets,eligible=status=='eligible',status=status,excluded=excluded)

def partition_check(partitions,links,rights=None):
    if rights is None or set(partitions)!=set(rights): raise ValueError('missing rights')
    groups,issues=audit_families(rights,links,partitions)
    if issues: raise ValueError(f'Unsafe source split: {issues}')
    return groups

def verify_source(path,manifest):
    import hashlib
    from pathlib import Path
    p=Path(path)
    digest=manifest.get('sha256',{}).get(p.name)
    if (not digest or manifest.get('scope')!='arxiv' or manifest.get('training') is not True
        or manifest.get('metadata_redistribution') is not True
        or manifest.get('metadata_license')!='CC0' or manifest.get('variant_license')!='CC-BY-4.0'):
        raise ValueError('Missing or incompatible source permission')
    with p.open('rb') as f:
        if hashlib.file_digest(f,'sha256').hexdigest()!=digest:
            raise ValueError('Source checksum mismatch')

def holdout(name):
    return name.lower().startswith(('gpt-','openai/'))

def near_links(originals):
    """Min-hash blocking then exact five-word Jaccard. Approximate candidate recall."""
    import re,zlib
    candidates,docs,links={},{},[]
    for doc,txt in originals:
        words=re.findall(r'\w+',txt.lower())
        keys={zlib.crc32(' '.join(words[i:i+5]).encode()) for i in range(len(words)-4)}
        if len(keys)<8: continue
        possible=set()
        for k in sorted(keys)[:8]:
            bucket=candidates.setdefault(k,[])
            possible.update(bucket)
            bucket.append(doc)
        for other in sorted(possible):
            b=docs[other]
            if len(b&keys)>=.75*len(b|keys): links.append((other,doc))
        docs[doc]=keys
    return links

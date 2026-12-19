"""Prepare isolated source families for the offline English prose experiment."""
import hashlib
import json
import re
from collections import Counter, defaultdict
from pathlib import Path

import duckdb
from study.audit import holdout, near_links, audit_families

HERE = Path(__file__).resolve().parent
META = json.loads((HERE / 'source.json').read_text())
EXTRA = json.loads((HERE / 'prose_sources.json').read_text())


def checked(file, expected):
    with file.open('rb') as stream:
        if hashlib.file_digest(stream, 'sha256').hexdigest() != expected:
            raise ValueError(f'Unexpected source file: {file.name}')
    return file


def source_allowed(doc, domain, year, books):
    if not isinstance(year, int):
        return False
    if re.fullmatch(r'arxiv:2[01]\d{2}\.\d{5}', doc):
        return domain.startswith('arxiv.org/') and 2020 <= year <= 2021
    if re.fullmatch(r'gutenberg:\d+', doc):
        return domain.startswith('gutenberg.org/') and int(doc[10:]) in books
    if re.fullmatch(r'se:[aq]\d+', doc):
        return domain == 'stackoverflow.com' and 2020 <= year <= 2021
    return False


def prepare(root, dest):
    if META['revision'] != EXTRA['v6'] or META['variant_license'] != 'CC-BY-4.0':
        raise ValueError('Unexpected collection')
    books = set(json.loads(checked(HERE/'books.json', EXTRA['books']).read_text()))
    db = duckdb.connect(config={'threads': 2, 'memory_limit': '360MB'})
    locations, originals, variants = {}, {}, defaultdict(list)
    for part in ('train', 'validation', 'test'):
        name = part + '.parquet'
        path = checked(root/name, META['sha256'][name])
        q = db.execute("""SELECT doc_id,domain,year,kind,model,text FROM read_parquet(?)
          WHERE dataset_id IN ('arxiv','gutenberg','se')
          AND (kind IN (0,1) OR (?='test' AND kind IN (2,3)))
          ORDER BY doc_id,sample_id""", [str(path), part])
        for doc,domain,year,kind,model,text in q.fetchall():
            if not source_allowed(doc, domain, year, books):
                continue
            if locations.setdefault(doc, part) != part:
                raise ValueError('Overlapping families')
            if kind == 0:
                if doc in originals:
                    raise ValueError('Duplicate source')
                originals[doc] = text
            elif model and (part == 'test' or not holdout(model)):
                variants[doc].append((kind,model,text))
    if set(locations) != set(originals):
        raise ValueError('Unpaired source ID')

    # Entire extra collections stay in one partition. No unlinked variant is split off.
    ext = EXTRA['gpttrace']
    path = checked(root/'permissive.parquet', ext['sha256'])
    extra_rows = db.execute("""SELECT source,label,generator,licence,text
        FROM read_parquet(?) WHERE source IN ('human:oasst2','ai:mirror-oasst2','ai:oasst2',
        'human:docs-k8s','ai:docs-k8s','human:asap2','ai:asap2')
        ORDER BY source,generator,sha256(text)""",[str(path)]).fetchall()
    for src,y,model,rights,text in extra_rows:
        collection = src.split(':')[-1].removeprefix('mirror-')
        if rights != ext['rights'][collection] or int(src.startswith('ai:')) != y:
            raise ValueError('Check derivative rights and labels')
        part = 'test' if collection == 'asap2' else 'base'
        if y and part != 'test' and (holdout(model) or not model.startswith(('Qwen/', 'microsoft/Phi-'))):
            continue
        key = collection + ':' + hashlib.sha256(text.encode()).hexdigest()
        if key in locations:
            continue
        locations[key] = part
        originals[key] = text
        if y:
            variants[key].append((1,model,text))
    db.close()
    links = near_links(originals.items())
    groups,_ = audit_families(dict.fromkeys(locations, True),links,locations)
    placements = defaultdict(set)
    for doc,group in groups.items():
        placements[group].add(locations[doc])
    drop = {doc for doc,g in groups.items() if len(placements[g]) > 1}
    print('Near links',len(links),'cross-partition exclusions',len(drop),flush=True)
    counts = Counter()
    dest.mkdir(parents=True, exist_ok=True)
    with (dest/'views.jsonl').open('w') as out:
        for doc,text in originals.items():
            if doc in drop:
                continue
            source = doc.split(':')[0]
            part = locations[doc]
            if part == 'train':
                part = 'stack' if int(hashlib.sha256(groups[doc].encode()).hexdigest(),16)%4 == 0 else 'base'
            entries = variants[doc]
            if source in ('arxiv','se','gutenberg') or not entries:
                entries = [(0,'human',text), *entries]
            for kind,model,body in entries:
                counts[part,source,kind] += 1
                out.write(json.dumps([part,source,groups[doc],kind,model,body],ensure_ascii=True)+'\n')
        for name,sha in {**META['medical']['sha256'], **EXTRA['textsight']['sha256']}.items():
            for line in checked(root/name,sha).read_text().splitlines():
                r = json.loads(line)
                if r['label'] == 'human':
                    if r['licence'] == 'CC BY-SA 4.0':
                        source = 'encyclopedia'
                        group = r['id'].rsplit('-',1)[0]
                    elif r['licence'] in ['https://creativecommons.org/licenses/by/'+v+'/' for v in ('4.0','3.0','3.0/igo')]:
                        source, group = 'medical',r['pmc_id']
                    else:
                        raise ValueError('Unrecognized notice')
                else:
                    source = {'academic':'medical','encyclopedic':'encyclopedia'}[r['genre']]
                    group = r['id']
                out.write(json.dumps(['test',source,group,int(r['label']=='ai'),r['source'],r['text']])+'\n')
    print(counts,flush=True)


if __name__ == '__main__':
    import sys
    prepare(*map(Path,sys.argv[1:]))

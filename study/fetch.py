"""Explicit, checksum-verified retrieval. No manuscripts are sent."""
import argparse,hashlib,json,shutil,tempfile
from pathlib import Path
from urllib.request import urlopen

def acquire(root):
    manifest=json.loads(Path(__file__).with_name('source.json').read_text())
    root.mkdir(exist_ok=True,parents=True)
    for section in [manifest,manifest['medical']]:
        revision=section.get('revision','main')
        for name,digest in section['sha256'].items():
            dst=root/name
            if dst.exists():
                with dst.open('rb') as f:
                    if hashlib.file_digest(f,'sha256').hexdigest()!=digest:
                        raise ValueError(f'Existing file differs. Preserve it and use a fresh directory: {name}')
                print('Verified',name)
                continue
            url=f"{section['collection']}/resolve/{revision}/data/{name}"
            if not url.startswith('https://huggingface.co/datasets/') or Path(name).name!=name: raise ValueError(name)
            with tempfile.TemporaryDirectory(dir=root) as base:
                tmp=Path(base)/name
                with urlopen(url,timeout=180) as res,tmp.open('wb') as out: shutil.copyfileobj(res,out)
                with tmp.open('rb') as f:
                    if hashlib.file_digest(f,'sha256').hexdigest()!=digest: raise ValueError(f'Changed upstream release: {name}')
                tmp.replace(dst)
                print('Downloaded',name)

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('data',type=Path)
    acquire(parser.parse_args().data)

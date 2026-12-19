"""Package only tracked files and the built application, with external hashes."""
import hashlib,subprocess,sys,zipfile,os
from pathlib import Path
root=Path(__file__).resolve().parent
out=Path(sys.argv[1]).resolve()
out.mkdir(parents=True,exist_ok=True)
os.chdir(root)
if subprocess.check_output(['git','status','--porcelain']).strip():
    raise SystemExit('Package from a clean revision.')
subprocess.run([sys.executable,'build.py'],check=True)
paths=subprocess.check_output(['git','ls-files','-z']).decode().strip('\0').split('\0')
release=out/'Folio-v0.3.html'
release.write_bytes(Path('Folio.html').read_bytes())
zipfile_path=out/'Folio-v0.3-source.zip'
with zipfile.ZipFile(zipfile_path,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as archive:
    for name in sorted(paths+['Folio.html']):
        p=Path(name)
        allowed={'.md','.yml','.csv','.js','.cjs','.py','.json','.html','.toml','.lock','.txt',''}
        if p.is_symlink() or not p.resolve().is_relative_to(root) or (p.suffix not in allowed and not (name.startswith('docs/') and p.suffix=='.png')):
            raise ValueError(name)
        info=zipfile.ZipInfo('Folio-v0.3/'+name)
        archive.writestr(info,p.read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
with zipfile.ZipFile(zipfile_path) as z:
    if z.testzip() or any(z.read('Folio-v0.3/'+p)!=Path(p).read_bytes() for p in paths+['Folio.html']): raise ValueError('archive mismatch')
(out/'Folio-v0.3-SHA256SUMS.txt').write_text(''.join(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+p.name+'\n' for p in [release,zipfile_path]))

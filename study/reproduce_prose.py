"""Reproduce the offline prose model and reports using pinned local data."""
import argparse
from pathlib import Path
import subprocess
import sys

def run(root, scratch):
    if scratch.exists() and any(scratch.iterdir()):
        raise ValueError('Select empty experiment storage outside the checkout')
    if scratch.is_relative_to(Path.cwd()):
        raise ValueError('Keep scratch data outside the checkout')
    scratch.mkdir(parents=True,exist_ok=True)

    def study(name,*args):
        subprocess.run([sys.executable,'-m','study.'+name,*args],check=True)

    def js(mode,source,target,model=None):
        cmd=['node','study/prose_bridge.cjs',mode]
        if model:
            cmd.append(model)
        with (scratch/source).open('rb') as src,(scratch/target).open('wb') as out:
            subprocess.run(cmd,stdin=src,stdout=out,check=True)

    study('prose_data',root,scratch)
    js('base','views.jsonl','base.jsonl')
    study('prose_train',scratch)
    js('features','views.jsonl','stack.jsonl',scratch/'base.json')
    study('prose_calibrate',scratch)
    js('evaluate','views.jsonl','results.jsonl','app/prose-model.json')
    study('prose_report',scratch)
    study('general','extract',scratch,root)
    js('features','general.jsonl','answers.jsonl',scratch/'base.json')
    study('general','fit',scratch)
    js('evaluate','general.jsonl','transfer.jsonl',scratch/'general.json')
    study('general','report',scratch)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('data',type=Path)
    parser.add_argument('scratch',type=Path)
    args=parser.parse_args()
    run(args.data.resolve(),args.scratch.resolve())

"""Archive of Oddbrain TikToks the owner set aside on 1 January 2027 ("we can always nip back into it").
python3 tools/archive.py back 226 283 ...   puts those videos back where they belong (films, voices, folders, Root)."""
import glob, os, re, shutil, sys
mv = lambda a, b: (os.makedirs(os.path.dirname(b), exist_ok=True), shutil.move(a, b))
def root(name, add):
    p = 'src/Root.tsx'; s = open(p).read(); i = f'import {{{name}Composition}} from "./{name}";\n'; t = f'    <{name}Composition />\n'
    if add and i not in s: s = s.replace('import ', i + 'import ', 1).replace('    <IfComposition />\n', '    <IfComposition />\n' + t, 1)
    if not add: s = s.replace(i, '').replace(t, '')
    open(p, 'w').write(s)
def put(n, film, parked):  # into the archive
    d = glob.glob(f'videos/{n}-*')[0]; a = f'archive/oddbrain-tiktok/2-drawn-not-rendered/{os.path.basename(d)}'; mv(d, a)
    shutil.move(f'drafts/{film}.tsx.txt' if parked else f'src/{film}.tsx', f'{a}/{film}.tsx.txt')
    for f in (f'src/v{n}.json', f'public/v{n}.wav'):
        if os.path.exists(f): shutil.move(f, a)
    if not parked: root(film, False)
def back(n):
    a = glob.glob(f'archive/oddbrain-tiktok/*/{n}-*')[0]
    for f in os.listdir(a):
        if f.endswith('.tsx.txt'):
            name = f[:-8]; voiced = os.path.exists(f'{a}/v{n}.json')  # without a voice it stays parked in drafts
            shutil.move(f'{a}/{f}', f'src/{name}.tsx' if voiced else f'drafts/{f}')
            if voiced: root(name, True)
        elif re.match(r'v\d+\.json', f): shutil.move(f'{a}/{f}', f'src/{f}')
        elif re.match(r'v\d+\.wav', f): shutil.move(f'{a}/{f}', f'public/{f}')
    mv(a, f'videos/{os.path.basename(a)}'); print('back:', n)
if __name__ == '__main__' and sys.argv[1:2] == ['back']:
    for n in sys.argv[2:]: back(n)

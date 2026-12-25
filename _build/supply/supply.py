"""월별 준비물 표 supply.html 만들기: python3 -B _build/supply/supply.py. 회차별 수는 use.txt, 이름·단위·묶음은 names.txt(b 살 것, r 사서 다시 쓰는 것, m 모을 것, s 도구)"""
import json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from check import load
D = Path(__file__).parent; B = D.parent; R = B.parent
src = (B / 'site/site.py').read_text('utf8'); ns = {}; exec(src[src.index('T = {'):src.index('def pane')], ns)
N, U = load(); names = list(N); ix = {n: i for i, n in enumerate(names)}; W = {}
for (m, c), (d, *_) in ns['DONE'].items():
    J = json.loads((B / d / 'class.json').read_text('utf8')); ss = []
    for i, s in enumerate(J['s'], 1):
        g = [re.sub(r',? ?활동지 1쪽,? ?', '', x) for x in s['g']['mat'] if not re.match('큰 화면과 3D 활동', x)]
        ss.append([s['craft'], [[ix[a], q, b] for a, q, b in U[f'{d}{i}']], [x for x in g if x] or ['활동지만 있으면 돼요']])
    W.setdefault(m, {})[c] = [d, J['title'], ss]
data = json.dumps({'N': [[n, *N[n][:2]] for n in names], 'W': W}, ensure_ascii=False, separators=(',', ':'))
H = (D / 'page.html').read_text('utf8').replace('/*CSS*/', (D / 'page.css').read_text('utf8')).replace('/*DATA*/', data)
(R / 'supply.html').write_text(H, 'utf8'); print('준비물 표', len(H) // 1024, 'KB', len(W), '달')

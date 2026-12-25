import json,re
from pathlib import Path
D=Path(__file__).parent
def load():
    N={};c=''
    for l in (D/'names.txt').read_text().splitlines():
        if not l or l[0]=='#': continue
        if l[0]=='[': c=l[1]; continue
        a=l.split('|')+['']; assert a[0] not in N,a; N[a[0]]=(c,a[1],a[2])
    U={}
    for l in (D/'use.txt').read_text().splitlines():
        k,v=l.split(': ',1); assert k not in U,k; L=[]
        for t in v.split(', '):
            m=re.fullmatch(r'(.+?) (\d+(?:\.\d+)?)([gc]?)',t); n,q,b=m.groups() if m else (t,None,None)
            assert n in N,(k,t)
            if q is None:
                d=N[n][2]; assert d,(k,t,'수 없음'); q,b=(1,'p') if d=='~' else (re.sub('[gc]','',d),d[-1] if d[-1] in 'gc' else 'p')
            assert n not in [x[0] for x in L],(k,n); L.append((n,float(q),b or 'p'))
        U[k]=L
    return N,U
if __name__=='__main__':
    N,U=load(); used={n for L in U.values() for n,*_ in L}; print('안 쓰는 이름',sorted(set(N)-used)); seen=set(); bad=0
    for f in D.parent.glob('*/class.json'):
        for i,s in enumerate(json.loads(f.read_text())['s'],1):
            k=f'{f.parent.name}{i}'; seen.add(k)
            if k not in U: print('빠짐',k); continue
            J=' '.join(n for n,*_ in U[k])
            miss=[]
            for t in re.split(r', | / ',' / '.join(re.sub(r'\([^)]*\)','',x) for x in s['mat'])):
                w=[x for x in re.split(r'\s+',re.sub(r'(이나|나|과|와)(?= )','',t)) if len(x)>1]
                if not any(x[:2] in J for x in w): miss.append(t)
            if miss: print(k,miss,'|',J); bad+=1
    print('회차',len(seen),'남는 것',set(U)-seen,'확인할 것',bad)

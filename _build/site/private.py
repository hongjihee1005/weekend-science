"""비공개 아티팩트판 만들기 (2026-12-25 선생님: '개인 자료방으로, 공개 안 함')
사용: python3 -B _build/site/private.py 출력폴더
첫 화면이 바깥 껍데기이고, 활동과 수업 자료는 그 안의 창(iframe)에서 열린다.
아티팩트 안에서는 인쇄가 막혀 있어 '인쇄' 단추를 '인쇄용 파일 받기'로 바꾼다(껍데기가 파일을 건네줌)."""
import base64, re, shutil, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; O = Path(sys.argv[1])
def one(t, a, b):
    assert t.count(a) == 1, (a[:50], t.count(a)); return t.replace(a, b)
if O.exists(): shutil.rmtree(O)
O.mkdir(parents=True)
(O / 'project').mkdir()
# 파일 수가 너무 많지 않게 그림은 쪽 안에 담는다
def pack(t, d):
    f = lambda m: m[1] + f"data:image/{'png' if m[2].endswith('png') else 'jpeg'};base64," + base64.b64encode((d / m[2]).read_bytes()).decode()
    t = re.sub(r'''(["'`(])(img/[\w.-]+\.(?:png|jpg))''', f, t); assert not re.search(r'img/[\w.-]+\.(png|jpg)', t), d
    return t

t = (R / 'index.html').read_text('utf8')
t = one(t, '</title>', '</title><meta name="claude:search" content="유아 22개, 초등 22개 주말 과학 활동 모음. 활동을 누르면 3D 체험과 만들기 순서가 열리고, 회차별 수업 계획과 활동지를 인쇄용 파일로 받는다. 활동 사진 카드와 월별 주제표로 된 첫 화면.">')
t = one(t, '</style>', '#fr{position:fixed;inset:0;z-index:9;width:100%;height:100%;border:0;background:var(--bg)}</style>')
t = one(t, '</body>', '''<iframe id="fr" title="활동" allow="fullscreen; autoplay; clipboard-write" allowfullscreen hidden></iframe>
<script>{
const F=document.getElementById('fr'),H=document.documentElement;
const shut=()=>{F.hidden=true;F.src='about:blank';H.style.overflow=''};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="project/"]');if(!a)return;e.preventDefault();F.src=a.getAttribute('href');F.hidden=false;H.style.overflow='hidden';F.focus()});
addEventListener('message',async e=>{if(e.source!==F.contentWindow||!e.data)return;
  if(e.data.ws==='home')shut();
  if(e.data.ws==='save'){let ok=false;try{const d=await window.claude?.use?.('downloads');if(d){await d.save({filename:e.data.name,data:e.data.html});ok=true}}catch(x){}F.contentWindow.postMessage({ws:'saved',ok},'*')}});
}</script></body>''')
(O / 'index.html').write_text(pack(t, R), 'utf8')

HOME = '''<script>addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href="../../index.html"]');if(a&&parent!==window){e.preventDefault();parent.postMessage({ws:'home'},'*')}},true)</script>'''
# 받은 파일은 그림까지 한 파일에 들어 있고, 열면 보던 회차가 인쇄 창으로 뜬다
SAVE = '''const P=$('#pr'),say=s=>{P.textContent=s;clearTimeout(P.w);P.w=setTimeout(()=>P.textContent='인쇄용 파일 받기',2600)};
const D=document.createElement('dialog');D.className='pd';D.setAttribute('aria-label','인쇄할 것 고르기');document.body.append(D);
P.onclick=()=>{const c=(a,s)=>a.reduce((k,e)=>k+e.querySelectorAll(s).length,0),A=[...document.querySelectorAll('.ss')].filter(e=>e.id.endsWith('_'+m)),H=A.filter(e=>!e.hidden),w=m?'만들기':'수업용';
D.innerHTML=`<h2>무엇을 인쇄할까요?</h2><button type="button" data-p="0"><b>${n+1}회 계획과 활동지</b><span>${c(H,'.pg')}쪽</span></button><button type="button" data-p="1"><b>모든 회차 활동지만</b><span>${c(A,'.sh')}쪽</span></button><button type="button" data-p="2"><b>모든 회차 계획과 활동지</b><span>${c(A,'.pg')}쪽</span></button><button type="button" class="pd-x">닫기</button>`;D.w=w;D.showModal()};
D.onclick=e=>{if(e.target===D)return D.close();const b=e.target.closest('button');if(!b)return;D.close();if(!b.dataset.p)return;const k=+b.dataset.p;P.textContent='파일을 만들고 있어요';try{
const d=document.documentElement.cloneNode(true);
d.querySelectorAll('.ss').forEach(x=>k?x.id.endsWith('_'+m)?x.removeAttribute('hidden'):x.remove():x.hidden&&x.remove());k===1&&d.querySelectorAll('.pl').forEach(x=>x.remove());d.querySelectorAll('.tb,script,dialog').forEach(x=>x.remove());
const t='<!DOCTYPE html>'+d.outerHTML.replace('</head>','<style>main{display:grid;gap:28px}@media print{main{display:block}.ss:not(:last-child){break-after:page}}</style></head>').replace('</body>','<script>onload=()=>document.fonts.ready.then(()=>print())<\\/script></body>');
parent.postMessage({ws:'save',html:t,name:document.title.replace(/ 수업 계획.*/,'').replace(/ /g,'_')+'_'+(k?'모든회차':(n+1)+'회')+'_'+D.w+(k===1?'_활동지':'')+'.html'},'*')}catch(e){say('받지 못했어요')}};
addEventListener('message',e=>{if(e.source===parent&&e.data?.ws==='saved')say(e.data.ok?'파일을 열어 인쇄하세요':'받지 않았어요')})'''
PD = '''.pd{width:min(420px,calc(100vw - 32px));padding:24px;border:0;border-radius:16px;background:#fff;color:var(--ink);font-family:var(--body)}.pd::backdrop{background:#0008}.pd h2{margin-bottom:14px;font:700 24px/1.3 var(--disp)}.pd button{width:100%;min-height:56px;justify-content:space-between;gap:12px;margin-top:8px;font-size:17px;text-align:left}.pd span{color:var(--soft);white-space:nowrap}.pd .pd-x{min-height:44px;justify-content:center;border-color:transparent}'''
c = 0
for p in sorted((R / 'project').glob('*')):
    q = O / 'project' / p.name; q.mkdir()
    s = (p / 'index.html').read_text('utf8'); assert '../../index.html' in s, p
    k = s.rindex('</body>'); (q / 'index.html').write_text(pack(s[:k] + HOME + s[k:], p), 'utf8')
    s = (p / 'class.html').read_text('utf8')
    s = one(s, '<button type="button" id="pr">인쇄</button>', '<button type="button" id="pr">인쇄용 파일 받기</button>')
    s = one(s, '</style></head>', PD + '</style></head>')
    (q / 'class.html').write_text(pack(one(s, "$('#pr').onclick=()=>print()", SAVE), p), 'utf8'); c += 1
print('활동', c, '파일', sum(1 for x in O.rglob('*') if x.is_file()), 'MB', sum(x.stat().st_size for x in O.rglob('*') if x.is_file()) >> 20)

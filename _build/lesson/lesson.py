"""수업 계획·활동지 쪽(class.html) 만들기. 자료는 활동 폴더의 class.json, 만들기 그림은 project/이름/img/m회차_단계.jpg
쓰는 법: python3 _build/lesson/lesson.py earth"""
import json, sys, html
from pathlib import Path
R = Path(__file__).resolve().parents[2]
def sheet(b):
    k = b.get('k'); q = f'<h3>{b["q"]}</h3>' if b.get('q') else ''; h = b.get('h', 30)
    if k == 'draw': body = f'<div class="dr" style="min-height:{h}mm">' + (f'<img class="bgi" src="img/{b["i"]}.png" alt="" style="height:{b.get("ih", h * .6)}mm">' if b.get('i') else '') + ''.join(f'<span>{x}</span>' for x in b.get('l', [])) + '</div>'
    elif k == 'two': body = '<div class="tw">' + ''.join(f'<div><b>{x}</b><div class="dr" style="min-height:{h}mm"></div></div>' for x in b['l']) + '</div>'
    elif k == 'line': body = ''.join(f'<p class="ln">{x}</p>' for x in b.get('l', [''] * b.get('n', 2)))
    elif k == 'pick': body = '<p class="pk">' + ''.join(f'<span>{x}</span>' for x in b['l']) + '</p>'
    elif k == 'tab': body = '<table><tr>' + ''.join(f'<th>{x}</th>' for x in b['c']) + '</tr>' + ''.join('<tr>' + ''.join(f'<td style="height:{h}mm">{x}</td>' for x in r) + '</tr>' for r in b['r']) + '</table>'
    elif k in ('pics', 'color'): c = b.get('c', len(b['l'])); body = f'<div class="pi" style="grid-template-columns:repeat({c},1fr)">' + ''.join(f'<div style="height:{h}mm"><img src="img/{"l" if k == "color" else "p"}_{x}.png" alt=""></div>' for x in b['l']) + '</div>'
    elif k == 'link': body = '<div class="lk">' + ''.join(f'<div style="height:{h}mm"><img src="img/{x}.png" alt=""><i></i><i></i><img src="img/{y}.png" alt=""></div>' for x, y in zip(b['a'], b['b'])) + '</div>'
    elif k == 'svg': body = (R / f'_build/{b["f"]}').read_text('utf8')
    return f'<section{" class=gr" if k in ("draw", "two") else ""}>{q}{body}</section>'
def run(name):
    D = json.loads((R / f'_build/{name}/class.json').read_text('utf8')); css = (Path(__file__).parent / 'class.css').read_text('utf8'); out = []
    li = lambda L: ''.join(f'<li>{x}</li>' for x in L)
    def plan(i, s, o, k):
        assert sum(f[1] for f in o['flow']) == D['min'], (s['n'], k, sum(f[1] for f in o['flow']))
        mk = f'<ol class="st">{"".join(f"""<li><img src="img/m{i}_{j}.jpg" alt="" width="640" height="400"><b>{j+1}. {t}</b></li>""" for j, t in enumerate(s['make']))}</ol><div class="mt"><div><h3>키트를 쓴다면</h3><p>{s['kit']}</p></div><div><h3>더 쉽게 하려면</h3><p>{s['easy']}</p></div></div>' if k else ''
        return f'''<article class="pg pl{"" if k else " lg"}"><header><small>{D['sub']} · {i+1}회 · {D['min']}분 · {"만들기 연계" if k else "수업용"}</small><h2>{s['craft'] + ' 만들기' if k and not s['craft'].endswith(('화석', '막대')) else s['craft'] if k else s['n']}</h2><p>{o['goal']}</p></header>
<div class="mt"><div><h3>준비물</h3><ul>{li(o['mat'])}</ul></div><div><h3>미리 할 일</h3><ul>{li(o['pre'])}</ul></div></div>
<table class="fl"><thead><tr><th>흐름</th><th>시간</th><th>활동과 물어볼 말</th></tr></thead><tbody>{''.join(f'<tr class="{"d3" if "3D" in f[0] else ""}"><th>{f[0]}</th><td>{f[1]}분</td><td>{"".join(f"<p>{x}</p>" for x in f[2])}</td></tr>' for f in o['flow'])}</tbody></table>
{mk}<div class="mt"><div><h3>살펴 주세요</h3><ul>{li(o['tip'])}</ul></div><div><h3>수준에 맞게</h3><ul>{li(o['vary'])}</ul></div></div></article>'''
    for i, s in enumerate(D['s']):
        for k, o in enumerate((s['g'], s)):
            act = f'''<article class="pg sh"><header><small>{D['sub']} · {i+1}회 {D.get('act', '활동지') if k else '활동지'} · {"만들기 연계" if k else "수업용"}</small><h2>{s['craft'] if k else s['n']}</h2><p class="nm">이름 <i></i></p></header>{''.join(sheet(b) for b in o['sheet'])}</article>'''
            out.append(f'<div class="ss" id="c{i}_{k}" {"" if i + k == 0 else "hidden"}>{plan(i, s, o, k)}{act}</div>')
    tabs = ''.join(f'<button type="button" data-t="{i}" aria-pressed="{"true" if i == 0 else "false"}">{i+1}회 {s["t"]}</button>' for i, s in enumerate(D['s']))
    T = f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{D['title']} 수업 계획과 {D.get('act', '활동지')}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?{D['font']}&display=swap">
<style>{css}{D.get('css', '')}</style></head><body>
<div class="tb"><div class="tt"><a href="index.html">{D['title']}</a><nav>{tabs}</nav></div><div class="md" role="group" aria-label="자료 고르기"><button type="button" data-m="0" aria-pressed="true">수업용</button><button type="button" data-m="1" aria-pressed="false">만들기 연계</button></div><div class="ac"><button type="button" class="go" id="run">수업 화면 열기</button><a id="go" href="index.html#go0">3D 활동 열기</a><a id="mk" href="index.html#make0">만들기 순서 보기</a><button type="button" id="pr">인쇄</button></div></div>
<main>{''.join(out)}</main><footer>만든 사람: 초등교사 홍지희</footer>
<script>const $=s=>document.querySelector(s),B=[...document.querySelectorAll('[data-t]')],K=[...document.querySelectorAll('[data-m]')];let n=0,m=0;const set=()=>{{B.forEach((b,j)=>b.setAttribute('aria-pressed',n==j));K.forEach((b,j)=>b.setAttribute('aria-pressed',m==j));document.querySelectorAll('.ss').forEach(e=>e.hidden=e.id!=`c${{n}}_${{m}}`);$('#go').href='index.html#go'+n;$('#mk').href='index.html#make'+n;$('#mk').hidden=!m;history.replaceState(null,'','#'+(n+1)+(m?'m':''))}};B.forEach((b,i)=>b.onclick=()=>{{n=i;set();scrollTo(0,0)}});K.forEach((b,i)=>b.onclick=()=>{{m=i;set();scrollTo(0,0)}});const h=location.hash.match(/^#([0-9])(m?)$/);h&&h[1]>0&&h[1]<=B.length&&(n=h[1]-1,m=h[2]?1:0,set());$('#mk').hidden=!m;$('#pr').onclick=()=>print()</script></body></html>'''
    L = Path(__file__).parent; assert T.count('</style></head>') == 1; T = T.replace('</style></head>', (L / 'run.css').read_text('utf8') + '</style></head>').replace('</script></body>', '\n' + (L / 'run.js').read_text('utf8') + '</script></body>')
    (R / f'project/{name}/class.html').write_text(T, 'utf8'); print(name, 'class.html', len(T) // 1024, 'KB')
if __name__ == '__main__': [run(x) for x in sys.argv[1:]]

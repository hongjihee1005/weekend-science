"""첫 화면 index.html 만들기: python3 -B _build/site/site.py. DONE에 완성한 활동을 더하고 img/이름.jpg를 넣는다"""
from pathlib import Path
R = Path(__file__).resolve().parents[2]
# 월: 횟수, 유아 토, 유아 일, 초등 토, 초등 일
T = {2: (3, '빛과 그림자놀이', '알록달록 색깔 마술', '물질 촉감놀이', '색의 혼합, 빛의 합성'), 3: (4, '자석의 놀라운 힘', '날씨 박사의 하루', '빛과 열', '악기 만들기'), 4: (4, '씨앗아 쑥쑥 자라라', '꽃들의 비밀연구소', '흙과 모래의 비밀', '식물의 기능과 성장'), 5: (4, '지구와 환경보호', '물에 뜰까? 가라앉을까?', '혼합물의 종류와 분류', '용수철'), 6: (4, '꼬물꼬물 곤충 탐험', '공룡시대 대탐험', '전기와 자기장', '동식물, 생태계 피라미드'), 7: (4, '바람의 놀라운 힘', '종이의 놀라운 힘', '지구(갯벌, 지층과 화석)', '암석과 지층 그리고 화석'), 8: (4, '미니 어항 만들기', '바닷속 신비한 세상', '부력과 무게', '날씨와 생활'), 9: (4, '얼음 속 보물 구출하기', '힘센 꼬마 과학자', '소리와 파동', '지구의 자전과 공전'), 10: (4, '균형잡기놀이', '신기한 우리 몸', '운동과 에너지', '전기와 자기장'), 11: (4, '반짝반짝 LED 체험', '소리 탐험대', '질량, 무게, 밀도', '지구와 달'), 12: (3, '하늘을 나는 과학자', '꼬마 우주 비행사', '행성 탐험', '망원경과 현미경')}
# (월, 칸): 폴더, 이름, 소개
DONE = {(3, 3): ('heat', '빛과 열 탐험', '거울로 빛을 보내고, 물속에서 꺾이는 빛을 보고, 열이 움직이는 세 가지 방법을 찾아요.'), (3, 4): ('sound', '소리 공방', '떨림을 눈으로 보고, 숨은 관의 소리를 찾고, 여덟 박 장단을 만들어요.'), (2, 3): ('matter', '촉감 연구소', '그릇을 바꾸어 고체와 액체를 나누고, 이상한 반죽을 누르고, 재료의 성질을 시험해요.'), (2, 4): ('color', '색과 빛 극장', '물감을 섞고, 손전등 빛을 겹쳐 색깔 그림자를 만들고, 색팽이를 돌려요.'), (3, 2): ('weather', '날씨 박사의 하루', '구름을 날리고, 비를 내리고, 바람을 불어 보고, 토끼에게 날씨에 맞는 옷을 골라 줘요.'), (7, 3): ('earth', '지구 탐험대', '갯벌의 물때를 살피고, 지층을 쌓고, 화석을 파내고, 옛날 환경을 되살려요.'), (8, 3): ('float', '뜨고 가라앉고', '물건을 물에 띄우고, 부력을 재고, 짐 싣는 배를 설계하고, 잠수함으로 보물을 찾아요.')}
def pane(k, n, m):
    card = ''.join(f'<li><a class="cd" href="project/{d}/index.html"><img src="img/{d}.jpg" alt="" width="960" height="540"><span><small>{mo}월 {"토일"[(c-1)%2]}요일반 · {T[mo][0]}회</small><b>{t}</b><em>{p}</em></span></a><p class="ls"><a class="pl" href="project/{d}/class.html">수업 자료</a><a class="pl" href="project/{d}/class.html#1m">만들기 자료</a></p></li>' for (mo, c), (d, t, p) in DONE.items() if (c > 2) == (k == 1))
    a = 1 + k * 2; cell = lambda mo, c: f'<td>{f"""<a href="project/{DONE[mo, c][0]}/index.html">{T[mo][c]}</a>""" if (mo, c) in DONE else T[mo][c]}</td>'
    rows = ''.join(f'<tr><th scope="row">{mo}월<small>{T[mo][0]}회</small></th>{cell(mo, a)}{cell(mo, a+1)}</tr>' for mo in T)
    return f'<section id="p{k}" {"hidden" if k == 0 else ""}>{f"<ul class=cs>{card}</ul>" if card else "<p class=no>첫 활동을 만들고 있어요.</p>"}<h2>{n} 월별 주제 <small>한 번에 {m}분</small></h2><table><thead><tr><th>달</th><th>토요일반</th><th>일요일반</th></tr></thead><tbody>{rows}</tbody></table></section>'
H = f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>주말 과학 교실</title><meta name="description" content="3D로 먼저 살펴보고 직접 만드는 유아·초등 주말 과학 수업">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Do+Hyeon&family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap"><style>{(Path(__file__).parent / 'site.css').read_text('utf8')}</style></head><body>
<header><h1>주말 과학 교실</h1><p>3D로 먼저 살펴보고, 손으로 직접 만들어요.</p><div class="tg" role="group" aria-label="반 고르기"><button type="button" aria-pressed="false" data-k="0">유아</button><button type="button" aria-pressed="true" data-k="1">초등</button></div></header>
<main>{pane(0, '유아', 25)}{pane(1, '초등', 40)}</main><footer>만든 사람: 초등교사 홍지희</footer>
<script>const B=[...document.querySelectorAll('[data-k]')],set=k=>{{B.forEach((b,i)=>b.setAttribute('aria-pressed',i==k));[0,1].forEach(i=>document.getElementById('p'+i).hidden=i!=k);try{{localStorage.setItem('ws-k',k)}}catch(e){{}}}};B.forEach((b,i)=>b.onclick=()=>set(i));let k=1;try{{k=localStorage.getItem('ws-k')??1}}catch(e){{}}set(+k)</script></body></html>'''
(R / 'index.html').write_text(H, 'utf8'); print('첫 화면', len(DONE), '활동')

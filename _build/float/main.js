/* 8월 초등토 부력과 무게 — 네 회차 3D 활동. acts.js·craft.js·parts.js, 틀 ../board3d/eng.js */
import { THREE, S, $, V, FX, say, clear, burst, look, btn, show, store, noSave, hud, boot, fail } from '../board3d/eng.js';
import { sink, weigh, ship, dive, homeS } from './acts.js';
import { craft } from './craft.js';
import { Q } from '../earth/ui.js';
const [db, save] = store('hj-weekend-float', { d: {} }); if (!db.d || typeof db.d !== 'object') db.d = {};
const T = [['뜰까, 가라앉을까', '여덟 가지 물건을 물에 넣기'], ['부력 재기', '물속에서 가벼워지는 만큼 재기'], ['배 설계', '추 네 개를 싣는 배 만들기'], ['잠수함', '무게를 바꾸어 바닷속 다니기']];
let ST = [], HM, cur = -1; const only = i => { HM.g.visible = i < 0; ST.forEach((s, j) => s.g.visible = i === j) };
function home() { clear(); S.mode = 'home'; cur = -1; only(-1); $('#shHome').hidden = true; hud.hidden = true; look(0, 2.8, 0, 20, 4.4, 10.8, 7.6, 1); const nx = [0, 1, 2, 3].find(i => !db.d[i]);
  show(`<div class="hm"><h2>뜨고 가라앉고</h2><p>물이 떠받치는 힘을 찾아서</p><ol class="fl-h">${T.map(([t, p], i) => `<li><button type="button" data-a="to" data-i="${i}" class="${i === nx ? 'nx' : ''}"><i>${i + 1}회</i><span><b>${t}</b><small>${p}</small></span>${db.d[i] ? '<em>마침</em>' : ''}</button></li>`).join('')}</ol><p class="wk-l"><a href="class.html">선생님 수업 자료</a></p>${noSave()}</div>`); S.act = (k, i) => { if (k === 'to') { FX.pop(); go(i) } } }
function make(i) { clear(); cur = 4; $('#shHome').hidden = false; only(4); ST[4].start(i); say('make') }
function go(i) { clear(); cur = i; $('#shHome').hidden = false; only(i); ST[i].start(); i !== 2 && say('s' + i) }
const end = i => (ok, n) => { clear(); S.mode = 'end'; db.d[i] = 1; save(); FX.win(); say('end'); burst(V(0, 5, 2), 28, 4); const all = T.every((_, j) => db.d[j]); show(`<div class="wk wk-e"><div class="wk-t"><small>${i + 1}회 ${T[i][0]}</small><h3>${all ? '네 번의 연구를 모두 마쳤어요' : '오늘의 연구를 마쳤어요'}</h3><p>생각하기 ${n}개 가운데 ${ok}개를 맞혔어요.</p></div><div class="wk-c">${btn('nx', '만들기 하러 가기', 'go')}${btn('re', '한 번 더')}</div></div>`); S.act = k => { FX.pop(); k === 're' ? go(i) : k === 'nx' && make(i) } };
boot({ bg: 0xffeedd, area: 13, hi: 1.8, si: 1.7, ground: 0xf0d4b8, sun: [-8, 18, 12], fonts: [["'Nanum Gothic'", '부력']],
  build() { HM = homeS(); ST = [sink, weigh, ship, dive].map((f, i) => f(end(i))); ST[4] = craft(home); S.scene.add(HM.g, ...ST.map(s => s.g)); const gd = new THREE.Mesh(new THREE.CircleGeometry(60, 40).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: .13 })); gd.position.y = -.32; gd.receiveShadow = true; S.scene.add(gd) },
  home, step(t) { cur < 0 ? HM.step(t) : ST[cur].step(t) }, down() { }, over: () => 0
}).then(() => { const h = /^#(make|go)([0-3])$/.exec(location.hash); h && (h[1] === 'go' ? go : make)(+h[2]); window.TR = { S, Q, db, home, go, make, st: () => ST, right: () => Q.o.indexOf(Q.a), mode: () => S.mode, busy: () => S.busy } }).catch(fail);

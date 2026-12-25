/* 7월 초등토 지구(갯벌, 지층과 화석) — 네 회차 3D 활동. 회차마다 shore·strata·dig·past, 틀 ../board3d/eng.js */
import { THREE, S, $, RM, V, FX, say, tween, clear, burst, look, btn, show, store, noSave, sign, hits, hud, boot, fail } from '../board3d/eng.js';
import { shore } from './shore.js';
import { strata } from './strata.js';
import { dig } from './dig.js';
import { past } from './past.js';
import { craft } from './craft.js';
import { Q } from './ui.js';
const [db, save] = store('hj-weekend-earth', { d: {} }); if (!db.d || typeof db.d !== 'object') db.d = {};
const T = [['갯벌', '바닷물의 움직임과 갯벌에 사는 생물'], ['지층', '쌓이고 굳고 휘어지는 땅의 층'], ['화석 발굴', '돌 속에 숨은 옛 생물 찾기'], ['옛날 환경', '화석을 보고 옛날 모습 되살리기']], HP = [[-13.4, .3, .5], [-4.7, 0, .74], [4.3, .6, .64], [13.2, 2.4, .66]];
let CR, ST = [], WR = [], HT = [], cur = -1;
const seat = i => { WR.forEach((w, j) => { w.visible = i < 0 || i === j; const p = HP[j]; if (i < 0) { w.position.set(p[0], 0, p[1]); w.scale.setScalar(p[2]) } else { w.position.set(0, 0, 0); w.scale.setScalar(1) } }); HT.forEach(h => h.visible = i < 0) };
function home() { clear(); S.mode = 'home'; cur = -1; CR.g.visible = false; $('#shHome').hidden = true; hud.hidden = true; ST.slice(0, 4).forEach(s => s.idle()); seat(-1); look(0, 1.9, 0, 36, 12, 37, 10, 1); const nx = [0, 1, 2, 3].find(i => !db.d[i]);
  show(`<div class="hm"><div class="tr-h"><h2>지구 탐험대</h2><p>갯벌에서 시작해 땅속 깊이, 아주 먼 옛날까지 가 봐요.</p></div><div class="wk-h">${T.map(([t, p], i) => `<button type="button" data-a="to" data-i="${i}" class="${i === nx ? 'nx' : ''}"><i>${i + 1}회</i><span><b>${t}</b><small>${p}</small></span>${db.d[i] ? '<em>마침</em>' : ''}</button>`).join('')}</div><p class="wk-l"><a href="class.html">선생님 수업 계획과 활동지</a></p>${noSave()}</div>`); S.act = (k, i) => { if (k === 'to') { FX.pop(); go(i) } } }
function make(i) { clear(); cur = 4; $('#shHome').hidden = false; WR.forEach(w => w.visible = false); HT.forEach(h => h.visible = false); CR.g.visible = true; CR.start(i); say('make') }
function go(i) { clear(); CR.g.visible = false; cur = i; $('#shHome').hidden = false; seat(i); ST[i].start(); say('s' + i) }
const end = i => (ok, n, star) => { clear(); S.mode = 'end'; db.d[i] = 1; save(); FX.win(); say('end'); burst(V(0, 3, 2), 28, 4); const all = T.every((_, j) => db.d[j]); show(`<div class="wk wk-e"><div class="wk-t"><small>${i + 1}회 ${T[i][0]}</small><h3>${all ? '네 번의 탐험을 모두 마쳤어요' : '이번 탐험을 마쳤어요'}</h3><p>생각하기 ${n}개 가운데 ${ok}개를 맞혔어요.${star ? ` 발굴 별은 ${star}개예요.` : ''}</p></div><div class="wk-c">${btn('re', '한 번 더')}${btn('nx', '만들기 하러 가기', 'go')}</div></div>`); S.act = k => { FX.pop(); k === 're' ? go(i) : k === 'nx' && make(i) } };
boot({ bg: 0xe4eef0, area: 15, hi: 1.75, si: 1.85, ground: 0xd8ccb8, sun: [-9, 18, 13], fonts: [["'Gothic A1'", '이암사암역암갯벌지층화석']],
  build() { ST = [shore, strata, dig, past].map((f, i) => f(end(i))); CR = craft(home); ST[4] = CR; CR.g.visible = false; S.scene.add(CR.g); WR = ST.slice(0, 4).map(s => { const w = new THREE.Group(); w.add(s.g); S.scene.add(w); return w }); const gd = new THREE.Mesh(new THREE.CircleGeometry(60, 40).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: .12 })); gd.position.y = -1.95; gd.receiveShadow = true; S.scene.add(gd); HT = T.map(([t], i) => { const s = sign(`${i + 1}회 ${t}`, 1.05, '#14373f', '#ffffff'), p = HP[i]; s.position.set(p[0], [3.6, 5.3, 4.5, 6.4][i], p[1]); S.scene.add(s); return s }) },
  home, step(t) { cur < 0 ? ST.forEach(s => s.step(t)) : ST[cur].step(t) }, down(e) { if (cur >= 0) return ST[cur].down(e); if (S.mode === 'home') { const w = hits(e, WR.concat(HT)); if (w) { FX.pop(); go(WR.includes(w) ? WR.indexOf(w) : HT.indexOf(w)) } } }, over: e => cur >= 0 ? ST[cur].over(e) : hits(e, WR.concat(HT))
}).then(() => { const h = /^#make([0-3])$/.exec(location.hash); h && make(+h[1]); const g = /^#go([0-3])$/.exec(location.hash); g && go(+g[1]); window.TR = { S, Q, db, home, go, make, st: () => ST, right: () => Q.o.indexOf(Q.a), mode: () => S.mode, busy: () => S.busy } }).catch(fail);

/* 3월 유아일 날씨 박사의 하루 — 네 번의 25분 수업. 마을 world.js, 활동 acts.js, 만들기 make.js, 화면 ../lesson/kit.js */
import { THREE, S, $, RM, V, FX, say, clear, burst, look, show, hud, store, noSave, hits, joy, boot, fail } from '../board3d/eng.js';
import { shoot, craft, img, B, Q, tx } from '../lesson/kit.js';
import { world, cloudM, sunM, umb, hatM, scarfM, coatM, swim, gust, pinw } from './world.js';
import { sunny, rainy, windy, doctor, put } from './acts.js';
import { MK } from './make.js';
import { quad } from '../escape3d/animal_parts.js';
import { G, at } from '../seodang3d/things.js';
const [db, save] = store('hj-weekend-weather', { d: {} }); if (!db.d || typeof db.d !== 'object') db.d = {};
const T = [['sun', '해와 구름'], ['umb', '비와 무지개'], ['pin', '씽씽 바람'], ['rab', '날씨 박사']]; let W, ST, CR, cur = -1;
const vis = m => { W.g.visible = !m; CR.g.visible = !!m; if (m) { S.scene.background.set(0xd6ecf6); S.sun.intensity = 1.8; S.hemi.intensity = 1.8 } }, cloud0 = () => W.C.forEach(c => Object.assign(c.userData, { x: c.userData.x0, on: 1, off: 0 }));
function home() { clear(); S.mode = 'home'; cur = -1; $('#shHome').hidden = true; hud.hidden = true; vis(0); cloud0(); put(W); ST.forEach(s => s.g.visible = false); W.set({ sun: 1, cloud: .55, dark: 0, rain: 0, snow: 0, wind: .3, bow: 1 }); look(0, 3.5, 0, 21, 3.4, 16.5, 8.8, 1);
  show(`<div class="hm kd-h"><div><h2>날씨 박사의 하루</h2><p>${tx('home')}</p></div><div class="kd-c">${T.map(([k, t], i) => `<button type="button" class="kd-p" data-a="to" data-i="${i}">${img(k)}<b>${i + 1}. ${t}</b>${db.d[i] ? '<i>참 잘했어요</i>' : ''}</button>`).join('')}</div><p class="kd-l"><a href="class.html">선생님 수업 계획과 도안</a></p>${noSave()}</div>`); S.act = (a, i) => { if (a === 'to') { FX.pop(); SND3.hush(); go(i) } } }
function go(i) { clear(); cur = i; $('#shHome').hidden = false; vis(0); cloud0(); put(W); ST.forEach((s, j) => s.g.visible = i === j); ST[i].start() }
function make(i) { clear(); db.d[i] = 1; save(); FX.win(); SND3.hush(); cur = 4; $('#shHome').hidden = false; vis(1); CR.start(i) }
boot({ bg: 0xbfe8fa, area: 13, hi: 1.8, si: 1.8, ground: 0xd8e4c8, sun: [7, 16, 12], fonts: [["'Jua'", '날씨 박사']],
  build() { shoot({ sun: sunM, cloud: () => cloudM(0xdfe6ee), umb, hat: hatM, scarf: scarfM, coat: coatM, swim, still: () => G(pinw()), wind1: () => gust(1), wind3: () => gust(3), pin: pinw, rab: () => { const g = quad('토끼', { c: 0xfdf3ea }); return g } }); W = world(); S.scene.add(W.g); W.C.forEach(c => c.userData.x0 = c.userData.x); ST = [sunny, rainy, windy, doctor].map((f, i) => f(W, () => make(i))); ST.forEach(s => W.g.add(s.g)); CR = craft(home, MK, 0xfff3dc); CR.g.visible = false; S.scene.add(CR.g); ST[4] = CR; ST.length = 5; CR.g0 = CR.g; ST = ST.slice(0, 4) },
  home, step(t, dt) { if (cur < 4) { W.step(t, dt); cur >= 0 && ST[cur].step(t) } }, down(e) { if (cur >= 0 && cur < 4) { if (ST[cur].down(e)) return; const r = hits(e, [W.rb]); if (r && S.mode !== 'ask') { FX.hop(2) } } }, over: e => cur >= 0 && cur < 4 && ST[cur].over(e)
}).then(() => { window.TR = { S, Q, W, home, go, make, st: () => [...ST, CR], right: () => Q.o.findIndex(x => x[0] === Q.a), mode: () => S.mode, busy: () => S.busy }; const h = /^#(go|make)([0-3])$/.exec(location.hash); h && (h[1] === 'go' ? go : make)(+h[2]) }).catch(fail);

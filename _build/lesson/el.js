/* 초등 활동 공통 뼈대: 첫 화면·회차·만들기·마침. 활동마다 main.js가 course({...})를 부름
   id 저장 이름 / name 제목 / lead 소개 / T [[이름, 설명]] / acts [f(fin) → {g, start, step, demo}] / MK 만들기 / homeS() → {g, step} / cam 첫 화면 카메라 / boot 추가 설정 */
import { THREE, S, $, V, FX, RM, say, clear, burst, look, btn, show, store, noSave, hud, boot, fail, tween } from '../board3d/eng.js';
import { G, at, R, to, bx } from '../seodang3d/things.js';
import { ui, B, Q } from '../earth/ui.js';
export const PI = Math.PI, base = { step() { }, demo: () => null }, Z = (m, x, y = x, z = x) => { m.scale.multiply(new THREE.Vector3(x, y, z)); return m };
export const glassM = (c = 0xcfeaf2, o = .24) => new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: o, roughness: .1, side: THREE.DoubleSide, depthWrite: false });
/* 카드에 넣는 조작 도구 */
export const tabs = (a, L, on, dn = [], cls = '') => `<div class="fl-t ${cls}">${L.map((t, i) => B(a, t, dn[i] ? 'dn' : '', `data-i="${i}" aria-pressed="${i === on}"`)).join('')}</div>`;
export const range = (l, r, v, o = '') => `<label class="fl-s"><span>${l}</span><input type="range" min="0" max="100" value="${v}" aria-label="${l}에서 ${r}까지" ${o}><span>${r}</span></label>`;
function craft(MK, home, top) { const g = G(), M3 = []; let i = 0, k = 0; const t = bx(12, .3, 6.6, top, 0, -.16, 0, .14); t.receiveShadow = true; g.add(t);
  function put(an) { const o = (M3[i] ||= [])[k] ||= (() => { const m = G(MK[i].m(k)); g.add(m); return m })(); M3.forEach((L, a) => L && L.forEach((m, b) => { m.visible = a === i && b === k; m.position.y = 0; m.scale.setScalar(1) })); if (an) tween(.45, e => { o.position.y = (1 - e) * .9; o.scale.setScalar(.85 + .15 * e) }) }
  function sh(q, an = 1) { clear(); k = q; S.mode = 'make'; put(an); const m = MK[i], [y, h] = m.cam, [t, p] = m.s[k]; look(0, y, 0, 15, m.up || 5, 10, h, 1); ui({ k: `${i + 1}회 만들기 · ${m.n} · ${k + 1} / 4`, t, p, c: `${k ? B('pv', '이전') : ''}${B('nx', k < 3 ? '다음' : '처음으로', 'go')}` }, a => { FX.pop(); a === 'pv' ? k && sh(k - 1, 0) : a === 'nx' && (k < 3 ? sh(k + 1) : home()) }) }
  return { ...base, g, start(n) { i = n; sh(0) }, show: sh, k: () => k } }
export function course(o) { const { T, name, lead } = o, N = T.length; const [db, save] = store('hj-weekend-' + o.id, { d: {} }); if (!db.d || typeof db.d !== 'object') db.d = {};
  let ST = [], HM, cur = -1; const only = i => { HM.g.visible = i < 0; ST.forEach((s, j) => s.g.visible = i === j); o.scene && o.scene(i) };
  function home() { clear(); S.mode = 'home'; cur = -1; only(-1); $('#shHome').hidden = true; hud.hidden = true; look(...o.cam); const nx = T.findIndex((_, i) => !db.d[i]);
    show(`<div class="hm"><h2>${name}</h2><p>${lead}</p><ol class="fl-h">${T.map(([t, p], i) => `<li><button type="button" data-a="to" data-i="${i}" class="${i === nx ? 'nx' : ''}"><i>${i + 1}회</i><span><b>${t}</b><small>${p}</small></span>${db.d[i] ? '<em>마침</em>' : ''}</button></li>`).join('')}</ol><p class="wk-l"><a href="class.html">선생님 수업 자료</a></p>${noSave()}</div>`); S.act = (k, i) => { if (k === 'to') { FX.pop(); go(i) } } }
  function make(i) { clear(); cur = N; $('#shHome').hidden = false; only(N); ST[N].start(i); say('make') }
  function go(i) { clear(); cur = i; $('#shHome').hidden = false; only(i); ST[i].start(); say('s' + i) }
  const end = i => (ok, n) => { clear(); S.mode = 'end'; db.d[i] = 1; save(); FX.win(); say('end'); burst(V(0, 5, 2), 28, 4); const all = T.every((_, j) => db.d[j]); show(`<div class="wk wk-e"><div class="wk-t"><small>${i + 1}회 ${T[i][0]}</small><h3>${all ? '모든 연구를 마쳤어요' : '오늘의 연구를 마쳤어요'}</h3><p>생각하기 ${n}개 가운데 ${ok}개를 맞혔어요.</p></div><div class="wk-c">${btn('nx', '만들기 하러 가기', 'go')}${btn('re', '한 번 더')}</div></div>`); S.act = k => { FX.pop(); k === 're' ? go(i) : k === 'nx' && make(i) } };
  return boot({ bg: 0xffffff, area: 13, hi: 1.8, si: 1.7, sun: [-8, 18, 12], ...o.boot, build() { HM = o.homeS(); ST = o.acts.map((f, i) => f(end(i))); ST[N] = craft(o.MK, home, o.top || 0xf6d9b4); S.scene.add(HM.g, ...ST.map(s => s.g)); const gd = new THREE.Mesh(new THREE.CircleGeometry(60, 40).rotateX(-PI / 2), new THREE.ShadowMaterial({ opacity: o.shade || .13 })); gd.position.y = -.32; gd.receiveShadow = true; S.scene.add(gd) },
    home, step(t, dt) { cur < 0 ? HM.step && HM.step(t, dt) : ST[cur].step(t, dt) }, down() { }, over: () => 0 }).then(() => { const h = /^#(make|go)([0-3])$/.exec(location.hash); h && +h[2] < N && (h[1] === 'go' ? go : make)(+h[2]); window.TR = { S, Q, db, home, go, make, st: () => ST, n: N, right: () => Q.o.indexOf(Q.a), mode: () => S.mode, busy: () => S.busy } }).catch(fail) }

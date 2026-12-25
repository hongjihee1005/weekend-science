/* 유아용 활동 공통: 글은 모두 lines.json의 말과 같고 소리로 읽어 줌. 그림 단추(3D 모형을 찍은 것), 고르기, 만들기 순서 */
import { THREE, S, V, FX, say, sh, show, tween, clear, look, LINES } from '../board3d/eng.js';
import { G, bx } from '../seodang3d/things.js';
export const B = (a, t, c = '', x = '') => `<button type="button" class="sh-btn ${c}" data-a="${a}" ${x}>${t}</button>`, tx = k => LINES[k][0][1], PIC = {};
/* 모형 → 그림. D: {이름: 모형 만드는 함수} */
export function shoot(D) { const c = document.createElement('canvas'); c.width = c.height = 240; const r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true, preserveDrawingBuffer: true }), s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, .1, 100), d = new THREE.DirectionalLight(0xffffff, 1.9); r.setSize(240, 240, false); d.position.set(-3, 6, 7); s.add(d, new THREE.HemisphereLight(0xffffff, 0xd8d0e0, 1.9)); for (const k in D) { const m = D[k](), b = new THREE.Box3().setFromObject(m), q = b.getBoundingSphere(new THREE.Sphere()); s.add(m); cam.position.copy(q.center).add(V(.5, .7, 4).normalize().multiplyScalar(q.radius / Math.sin(12.4 * Math.PI / 180))); cam.lookAt(q.center); r.render(s, cam); PIC[k] = c.toDataURL('image/png'); s.remove(m) } r.dispose(); r.forceContextLoss() }
export const img = k => `<img src="${PIC[k]}" alt="" width="120" height="120">`;
/* k 말 이름(글이 되고 읽어 줌), c 오른쪽 단추, q 조용히 */
export function ui(k, c, act, q) { show(`<div class="kd"><div class="kd-t"><p>${tx(k)}</p>${B('sp', '다시 듣기', 'sp')}</div><div class="kd-c">${c || ''}</div></div>`); q || say(k); S.act = (a, i, b) => { if (a === 'sp') { SND3.hush(); say(k) } else act && act(a, i, b) } }
export const pic = (L, on) => L.map(([k, t], i) => `<button type="button" class="kd-p" data-a="p" data-i="${i}" ${on ? `aria-pressed="${on.has(i)}"` : ''}>${img(k)}<b>${t}</b></button>`).join('');
export const Q = { o: [], a: '' };
/* 그림 고르기: 틀리면 다시 고름 */
export function ask(k, L, a, ok) { Q.o = sh(L); Q.a = a; S.mode = 'ask'; ui(k, pic(Q.o), (c, i, b) => { if (c !== 'p') return; if (Q.o[i][0] === a) { S.act = null; FX.ok(); ok() } else { FX.no(); SND3.hush(); say('again'); b.disabled = true } }) }
/* MK: [{n, m() → 모형 넷, swap, up, h}] 말은 m회차_단계 */
export function craft(home, MK, col = 0xf1e4cf) { const g = G(), M3 = []; let i = 0, k = 0; const t = bx(11, .3, 6.4, col, 0, -.15, 0, .12); t.receiveShadow = true; g.add(t);
  function put(q, an) { const o = M3[i] ||= MK[i].m().map(m => { g.add(m); return m }); M3.forEach((L, j) => L && L.forEach((m, n) => { m.visible = j === i && (MK[i].swap ? n === q : n <= q); m.position.y = 0; m.scale.setScalar(1) })); const m = o[q]; if (an) tween(.55, e => { m.position.y = (1 - e) * 1.6; m.scale.setScalar(Math.max(.01, .6 + .4 * e)) }) }
  function go(q, an = 1) { clear(); k = q; S.mode = 'make'; put(k, an); const m = MK[i]; look(0, m.up || 1.2, 0, 15, m.cam || 5.4, 11, m.h || 6.6, 1); ui(`m${i}_${k}`, `${k ? B('pv', '이전') : ''}${B('nx', k < 3 ? '다음' : '다 했어요', 'go')}`, a => { FX.pop(); SND3.hush(); if (a === 'pv') { k && go(k - 1, 0) } else if (a === 'nx') k < 3 ? go(k + 1) : home() }) }
  return { g, start(n) { i = n; go(0) }, show: go, k: () => k, idle() {}, down() {}, over: () => 0, step() {} } }

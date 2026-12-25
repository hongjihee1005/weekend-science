/* 활동 화면 공통: 왼쪽 글, 오른쪽 조작. 문제 묶음 */
import { S, FX, say, sh, show, panel, josa } from '../board3d/eng.js';
export const B = (a, t, c = '', x = '') => `<button type="button" class="sh-btn ${c}" data-a="${a}" ${x}>${t}</button>`;
export function ui(o, act) { show(`<div class="wk"><div class="wk-t"><small>${o.k}</small><h3>${o.t}</h3>${o.p ? `<p>${o.p}</p>` : ''}${o.m ? `<p class="wk-m ${o.mc || ''}" role="status">${o.m}</p>` : ''}</div><div class="wk-c">${o.c || ''}</div></div>`, 1); if (act) S.act = act }
export const Q = { o: [], a: '' };
/* L: [물음, 답, [다른 보기], 풀이][] */
export function quiz(k, L, end, on) { let i = 0, ok = 0; const go = () => { const [t, a, w, y] = L[i]; Q.o = sh([a, ...w]); Q.a = a; S.mode = 'quiz'; on && on(i); let done = 0; const dr = (n = -1) => ui({ k: `${k} · 생각 ${i + 1} / ${L.length}`, t, m: done ? (n < 0 ? '맞았어요! ' : `답은 ‘${a}’. `) + y : '', mc: n < 0 ? 'ok' : 'no', c: `<div class="wk-o">${Q.o.map((x, j) => `<button type="button" data-a="p" data-i="${j}" ${done ? 'disabled' : ''} class="${done && x === a ? 'ok' : n === j ? 'no' : ''}">${x}</button>`).join('')}</div>${done ? B('nx', i + 1 < L.length ? '다음 생각' : '마치기', 'go') : ''}` }, (c, j) => { if (c === 'p' && !done) { done = 1; const r = Q.o[j] === a; r ? (ok++, FX.ok()) : FX.no(); say(r ? 'ok' : 'no'); dr(r ? -1 : j) } else if (c === 'nx') { FX.pop(); SND3.hush(); ++i < L.length ? go() : end(ok, L.length) } }); dr() }; go() }
export { panel, josa };

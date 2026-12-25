/* 유아 활동 모형 도우미: 크기 맞춤, 둥근 땅, 나타나기, 별·풀·손·붓 같은 만들기 도구 */
import { THREE, V, tween } from '../board3d/eng.js';
import { G, at, R, N, two, el, bx, cy, cn, to, tb, flat, M, T, glow } from '../seodang3d/things.js';
import { quad } from '../escape3d/animal_parts.js';
import { good } from '../shop3d/goods.js';
const PI = Math.PI;
export const fit = (m, h) => { const b = new THREE.Box3().setFromObject(m), s = b.getSize(V(0, 0, 0)), k = h / s.y, g = G(m); m.position.set(m.position.x - (b.min.x + b.max.x) / 2, m.position.y - b.min.y, m.position.z - (b.min.z + b.max.z) / 2); g.scale.setScalar(k); return G(g) };
export const base = (c, r = 8.8) => cy(r, r + .3, .3, c, 0, -.16, 0, 60), pop = (m, d = .45) => { m.visible = true; m.scale.setScalar(.01); tween(d, k => m.scale.setScalar(Math.max(.01, k))) };
export const bun = (h = 2.2) => fit(quad('토끼', { c: 0xfdf3ea }), h), scis = () => R(good('scissors'), 0, .5), glueM = () => good('glue');
export const star5 = (r, c, d = .06) => flat(N(11, i => { const a = PI / 2 + i * PI / 5, q = i % 2 ? r * .45 : r; return [Math.cos(a) * q, Math.sin(a) * q] }), d, c, 0, 0);
export const pen = (c = 0x2f7fe0) => R(G(cy(.13, .13, 1.7, c), cy(.15, .15, .5, 0xffffff, 0, .95, 0)), 0, .3, PI / 2);
/* 눕힌 종이 위에 놓인 모습 */
export const lay = (m, y = .6, a = .55) => at(R(G(m), -PI / 2 + a), 0, y, 0);
export const disc = (r, d, c, n = 44) => R(cy(r, r, d, c, 0, 0, 0, n), PI / 2);
export const grow = (m, k) => { m.visible = k > .01; m.scale.setScalar(Math.max(.01, k)) }, seg = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));
export const leafM = (c = 0x4fa85a, k = 1) => { const m = flat([[0, 0], [.55, .1, .75, .6, 0, 1.5], [-.75, .6, -.55, .1, 0, 0]], .05, c, 0, .3); m.scale.setScalar(k); return G(m) };
export const pet = (c, r = 1, n = 6, cc = 0xffc93a, w = .34) => G(...N(n, i => { const a = i * 2 * PI / n, m = el(r * w, c, Math.cos(a) * r * .6, Math.sin(a) * r * .6, 0, 1.25, .95, .3); m.rotation.z = a; return m }), el(r * .32, cc, 0, 0, .08 * r, 1, 1, .5));

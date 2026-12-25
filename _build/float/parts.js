/* 물놀이 연구소 모형: 유리 수조, 물, 물건, 배, 잠수함. 바닥 y=0, 물 높이 LV */
import { THREE } from '../board3d/eng.js';
import { G, at, R, two, N, el, bx, cy, cn, to, tb, lt, M, T, one } from '../seodang3d/things.js';
import { apple } from '../escape3d/food_parts.js';
import { rockM } from '../escape3d/outdoor_parts.js';
export const LV = 4.4, W = 9, D = 4.2, PI = Math.PI, Z = (m, x, y = x, z = x) => { m.scale.multiply(new THREE.Vector3(x, y, z)); return m };
export const gls = (w, h, d, x, y, z, c = 0xcfeaf2, o = .2) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: o, roughness: .1, depthWrite: false })); m.position.set(x, y, z); m.renderOrder = 3; return m };
export const water = (w = W, h = LV, d = D, o = .3) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 1, d).translate(0, .5, 0), new THREE.MeshStandardMaterial({ color: 0x35b4e8, transparent: true, opacity: o, roughness: .08, depthWrite: false, emissive: 0x1a9ee0, emissiveIntensity: .45 })); m.scale.y = h; m.renderOrder = 2; return m };
export const tank = (h = 5.4, w = W, d = D) => { const g = G(bx(w + .5, .22, d + .5, 0x2a3a6a, 0, -.12, 0, .06), gls(w + .16, h, .08, 0, h / 2, d / 2 + .08, 0xcfeaf2, .1), gls(w + .16, h, .08, 0, h / 2, -d / 2 - .08), ...two(s => gls(.08, h, d + .1, s * (w / 2 + .08), h / 2, 0)), ...two(s => bx(w + .32, .12, .14, 0xffffff, 0, h, s * (d / 2 + .08), .03)), ...two(s => bx(.14, .12, d + .3, 0xffffff, s * (w / 2 + .08), h, 0, .03))); g.traverse(m => m.castShadow = false); return g };
export const sand = (w = W, d = D) => { const a = new THREE.PlaneGeometry(w - .04, d - .04, 40, 20).rotateX(-PI / 2), p = a.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, .16 + Math.sin(p.getX(i) * 1.7 + p.getZ(i)) * .05 + Math.sin(p.getZ(i) * 3) * .03); a.computeVertexNormals(); const m = new THREE.Mesh(a, new THREE.MeshStandardMaterial({ color: 0xecd6a4, roughness: .95 })); m.receiveShadow = true; return m };
/* 물건: 이름, 같은 크기의 물이 100g일 때 무게, 높이, 모형(바닥이 y=0) */
export const OBJ = [
  ['코르크 마개', 24, 1, () => G(cy(.42, .36, 1, 0xd9a86c, 0, .5, 0, 28), ...N(14, i => el(.05, 0xa87842, Math.cos(i * 2.4) * .39, .12 + (i % 7) * .12, Math.sin(i * 2.4) * .39)))],
  ['쇠 숟가락', 780, .3, () => G(Z(at(lt([[.001, .06], [.3, .1], [.44, .24], [.4, .24], [.28, .15], [.001, .11]], M(0xc3ccd8, .22, .1, .3)), -.75, 0, 0), 1.35, 1, 1), tb([[-.2, .2, 0], [.3, .3, 0], [1.3, .2, 0]], .075, M(0xc3ccd8, .22, .1, .3)))],
  ['사과', 80, 1.2, () => apple(.62)],
  ['돌멩이', 260, 1, () => at(Z(rockM(.62, 0x8f949e), 1.15, .8, 1), 0, .48, 0)],
  ['탁구공', 8, .9, () => G(el(.45, 0xff9a3c, 0, .45, 0), R(at(to(.45, .008, 0xe07a1c), 0, .45, 0), .5, .4))],
  ['포도알', 107, .8, () => G(el(.4, M(0x6a2f7a, .25, .12), 0, .4, 0, .95, 1.05, .95), cy(.03, .03, .16, 0x7a8a3a, 0, .86, 0, 8), el(.09, 0xb58ac4, -.18, .62, .26, 1, .7, .4))],
  ['나무토막', 50, .8, () => G(bx(1.7, .8, .95, 0xc48a4e, 0, .4, 0, .06), ...N(3, i => bx(1.72, .02, .97, 0x9a6632, 0, .18 + i * .22, 0, .005)))],
  ['얼음', 92, 1, () => { const m = bx(1.1, 1, 1, T(0xe6f6ff, .72, .2), 0, .5, 0, .16); m.renderOrder = 1; return G(m, el(.08, 0xffffff, .2, .6, .1), el(.05, 0xffffff, -.2, .4, .2)) }]
];
/* 점토 배: 길이 10cm, 너비 w, 옆 높이 h (cm). 1cm = U */
export const U = .42, CL = 0xf0743c;
export function boat(w, h, c = CL) { const l = 10 * U, b = w * U, e = Math.max(.22, h * U), t = .13; const mk = new THREE.Mesh(new THREE.PlaneGeometry(l - t * 2, b - t * 2).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ colorWrite: false })); mk.position.y = e - .02; mk.renderOrder = 1; mk.material.transparent = true; const g = G(bx(l, t, b, c, 0, t / 2, 0, .06), ...two(s => bx(l, e, t, c, 0, e / 2, s * (b / 2 - t / 2), .06)), ...two(s => bx(t, e, b, c, s * (l / 2 - t / 2), e / 2, 0, .06)), ...two(s => bx(l + .06, .07, t + .07, 0xffb184, 0, e, s * (b / 2 - t / 2), .03)), ...two(s => bx(t + .07, .07, b + .06, 0xffb184, s * (l / 2 - t / 2), e, 0, .03)), mk); g.userData = { mk, e }; return g }
export const wt = (c = 0x3d4a78) => G(cy(.28, .3, .34, M(c, .35, .08, .2), 0, .17, 0, 24), cy(.1, .1, .1, M(c, .35, .08, .2), 0, .39, 0, 16), at(R(to(.075, .025, 0xd4dbe6), 0), 0, .5, 0));
/* 잠수함: 옆이 투명해 탱크의 물이 보임. 가운데가 y=0 */
export function sub() { const y = 0xffc22e, d = 0x24345e, tk = water(1.9, .5, .5, .8); tk.position.set(-.05, -.62, .62); const pr = at(G(...N(3, i => R(bx(.07, .62, .2, 0xe0573c, 0, 0, 0, .03), i * PI / 3))), -1.72, 0, 0);
  const g = G(el(.72, y, 0, 0, 0, 2.05, 1, .92), cy(.3, .36, .5, y, .15, .84, 0), el(.32, y, .15, 1.08, 0, 1, .4, 1), tb([[.15, 1.1, 0], [.15, 1.55, 0], [.42, 1.6, 0]], .06, d), ...N(3, i => G(R(at(to(.2, .05, d), -.55 + i * .62, .2, .6), 0), el(.17, M(0x9fe0f5, .15, .25), -.55 + i * .62, .2, .56, 1, 1, .4))), el(.2, 0xfff2b0, 1.36, -.02, .1, .6, 1, 1), ...two(s => R(bx(.5, .5, .08, 0xe0573c, -1.32, s * .42, 0, .03), 0, 0, s * .5)), R(at(cy(.08, .08, .3, d), -1.58, 0, 0), 0, 0, PI / 2), pr, gls(2, .52, .56, -.05, -.37, .64, 0xffffff, .3), ...two(s => bx(2.1, .06, .62, d, -.05, -.37 + s * .28, .64, .02)), ...two(s => bx(.06, .56, .62, d, -.05 + s * 1.02, -.37, .64, .02)), tk); g.userData = { tk, pr }; return g }
export const spring = (n = 9) => { const g = G(tb(N(n * 10 + 1, i => { const a = i / 10 * PI * 2; return [Math.cos(a) * .17, -i / (n * 10), Math.sin(a) * .17] }), .03, 0x8a94a8, n * 14)); return g };

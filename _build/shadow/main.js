import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { flatten } from '../lesson/tot.js';
import { dark, lamp, shade, size, homeS, MK, bear, bun, duck, gir, torch, pillow, cupG, film, pair } from './acts.js';
tots({ id: 'shadow', name: '그림자 극장', lead: L`어떤 그림자를 만나 볼까요?`, T: [['torch', '깜깜한 방'], ['bun', '누구 그림자?'], ['bear', '커졌다 작아졌다']], acts: [dark, shade, size], MK, homeS, P: { torch, lamp, s_bun: () => flatten(bun()), s_bear: () => flatten(bear()), s_duck: () => flatten(duck()), s_gir: () => flatten(gir()), bear, bun, duck, gir, pillow, cup: cupG, film, near: pair(0), far: pair(2) }, cam: [0, 2.7, 0, 17, 3, 15.6, 8, 1], top: 0xf0d9a8, scene(i) { S.scene.background.set(i === 0 ? 0x23244a : i === 3 ? 0xf7e8c4 : 0x34366a); S.hemi.intensity = 1.8; S.sun.intensity = 1.7 }, boot: { fonts: [["'Gamja Flower'", '그림자 극장']], ground: 0xb8b4e0 } });

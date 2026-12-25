/* 2월 초등일 색의 혼합, 빛의 합성 — 세 회차. 뼈대 ../lesson/el.js */
import { S } from '../board3d/eng.js';
import { course } from '../lesson/el.js';
import { paint, light, spin, homeS } from './acts.js';
import { MK } from './craft.js';
/* 빛 활동과 첫 화면은 어둡게 */
const scene = i => { const d = i < 0 || i === 1; if (S.sun) { S.sun.intensity = d ? .5 : 1.7; S.hemi.intensity = d ? .9 : 1.9 } S.scene.background.set(d ? 0x1c1938 : 0x4b4590) };
course({ id: 'color', name: '색과 빛 극장', lead: '물감은 어두워지고, 빛은 밝아져요', T: [['물감 섞기', '세 가지 물감으로 네 가지 색'], ['빛 합치기', '손전등 세 개와 색깔 그림자'], ['색팽이', '빙글빙글 돌면 섞여 보여요']], acts: [paint, light, spin], MK, homeS, scene, cam: [0, 2.6, 0, 18, 4.4, 10.4, 6.8, 1], top: 0xf1ecff, shade: .25, boot: { bg: 0x1c1938, ground: 0x8a82c8 } });

import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun, star5, pet } from '../lesson/tk.js';
import { stick, push, hidden, treasure, homeS, MK, hoof, bar, clip, nail, wood, ball, pencil, eraser, diff, same, fan, bug, car, fish, rod } from './acts.js';
tots({ id: 'magnet', name: '자석 마을', lead: L`자석의 힘을 알아볼까요?`, T: [['hoof', '붙을까 안 붙을까'], ['diff', '밀고 당기기'], ['bar', '숨어서 움직여요'], ['rod', '보물 낚시']], acts: [stick, push, hidden, treasure], MK, homeS, P: { hoof, bar: () => bar(), clip: () => clip(), nail, wood, ball, pencil, eraser, diff, same, fan, f1: () => fish(), f0: () => fish(0x4ab0e0, 0), rod, bug, car: () => car(0xffc93a), car2: () => car(0x57b7a8), flw: () => pet(0xf27aa8, 1, 6), star: () => star5(1, 0xffd23a, .1), bun }, cam: [0, 3.2, 0, 18, 3, 15.4, 8.4, 1], top: 0xf2d9a8, scene(i) { S.scene.background.set([0xfff3d6, 0xfff3d6, 0xdff0fb, 0xe6eefb, 0xfff3d6, 0xfdf5e2][i + 1]) }, boot: { fonts: [["'Do Hyeon'", '자석 마을']], ground: 0xe8d8b8 } });

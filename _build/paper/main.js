import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun } from '../lesson/tk.js';
import { bridge, pillar, wet, fly, homeS, MK, pFlat, pFold, c3, c4, c0, shA, tis, cupP, plane, crum, shF, floP } from './acts.js';
tots({ id: 'paper', name: '종이 마법 학교', lead: L`종이는 얼마나 힘이 셀까요?`, T: [['fold', '접으면 튼튼해요'], ['c0', '책을 드는 기둥'], ['tis', '물과 만난 종이'], ['plane', '종이가 날아요']], acts: [bridge, pillar, wet, fly], MK, homeS, P: { flat: pFlat, fold: pFold, c3, c4, c0, shA, tis, cupP, plane: () => plane(0x9ad4f4), crum, shF, flo: floP, bun }, cam: [0, 2.9, 0, 17, 3, 14.4, 7.6, 1], top: 0xe6d2ee, scene(i) { S.scene.background.set([0xf4ecfa, 0xf4ecfa, 0xfaeff2, 0xe4f0fa, 0xdceffa, 0xf8f3fb][i + 1]) }, boot: { fonts: [["'Gugi'", '종이 마법 학교']], ground: 0xe0d2ea } });

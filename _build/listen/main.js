import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun } from '../lesson/tk.js';
import { beatA, bars, phone, guess, homeS, MK, softP, hardP, shkP, stlP, lngP, shtP, xyP, tauP, slaP, ropeP, cloP, bellP, drumP, marP } from './acts.js';
tots({ id: 'listen', name: '소리 탐험대', lead: L`귀를 쫑긋! 어떤 소리가 들리나요?`, T: [['drum', '떨리는 소리'], ['xy', '높은 소리 낮은 소리'], ['tau', '종이컵 전화기'], ['bell', '무슨 소리일까']], acts: [beatA, bars, phone, guess], MK, homeS, P: { soft: softP, hard: hardP, shk: shkP, stl: stlP, lng: lngP, sht: shtP, xy: xyP, tau: tauP, sla: slaP, rope: ropeP, clo: cloP, bell: bellP, drum: drumP, mar: marP, bun }, cam: [0, 2.6, 0, 17, 2.6, 15, 7.6, 1], top: 0xe8b878, scene(i) { S.scene.background.set([0xfdf0c8, 0xfde3d4, 0xe2ecfb, 0xe0f3f0, 0xf0e4f8, 0xfbf5e6][i + 1]) }, boot: { fonts: [["'Gowun Batang'", '소리 탐험대']], ground: 0xe6cf9c } });

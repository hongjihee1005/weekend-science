import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun } from '../lesson/tk.js';
import { eat, track, dig, hatch, homeS, MK, longP, triP, rexP, stegP, lvs, meat, candy, f3P, frP, fossil, brush, eggP, flowP } from './acts.js';
tots({ id: 'dinos', name: '공룡 탐험대', lead: L`공룡이 살던 때로 떠나요!`, T: [['long', '무엇을 먹었을까'], ['f3', '누구 발자국일까'], ['fossil', '화석을 찾아라'], ['egg', '알에서 깨어나요']], acts: [eat, track, dig, hatch], MK, homeS, P: { long: longP, tri: triP, rex: rexP, steg: stegP, lvs, meat, candy, f3: f3P, fr: frP, fossil, brush, egg: eggP, flw: flowP, bun }, cam: [.2, 2.7, 0, 18, 3.2, 15.4, 7.4, 1], top: 0xe2c58e, scene(i) { S.scene.background.set([0xfbe6cc, 0xfbe6cc, 0xf6ecd2, 0xf8e4c6, 0xe8f1dc, 0xf8efdc][i + 1]) }, boot: { fonts: [["'Yeon Sung'", '공룡 탐험대']], ground: 0xd8cfa0 } });

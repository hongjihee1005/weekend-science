import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun, pet } from '../lesson/tk.js';
import { open, pollen, drink, gift, homeS, MK, petP, stam, pist, bee, pol, stone, plant, cut, flc, wat, stem, seeds, cand, appl, petl } from './acts.js';
tots({ id: 'flower', name: '꽃들의 비밀연구소', lead: L`꽃의 비밀을 찾으러 가요!`, T: [['pet', '꽃 속을 열어요'], ['bee', '벌과 꽃가루'], ['fb', '물 마시는 꽃'], ['appl', '꽃이 남긴 선물']], acts: [open, pollen, drink, gift], MK, homeS, P: { pet: petP, stam, pist, bee: () => bee(), pol, stone, plant, cut, fb: flc(0x7fb0f0), fr: flc(0xf58a86), fw: flc(0xffffff), wr: wat(0xe8413a), wb: wat(0x2f7fe0), stem, seeds, cand, appl, petl, fl: () => pet(0xf27aa8, 1, 7), bun }, cam: [.4, 3.1, 0, 18, 2.6, 15.6, 8, 1], top: 0xf3dccb, scene(i) { S.scene.background.set([0xe3f2fb, 0xfdeaf1, 0xe3f2fb, 0xfdf0f5, 0xe6f4ec, 0xfbf4ea][i + 1]) }, boot: { fonts: [["'Single Day'", '꽃들의 비밀연구소']], ground: 0xdfe6cc } });

import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun } from '../lesson/tk.js';
import { planet } from '../planet/acts.js';
import { beach, sort, save, plantT, homeS, MK, petB, can, news, vinyl, weed, binN, binP, binC, cupW, tapO, birdM, pap1, pap2 } from './acts.js';
import { turtleM } from '../escape3d/aqua_parts.js';
import { tree } from '../escape3d/outdoor_parts.js';
tots({ id: 'green', name: '지구 지킴이', lead: L`우리 함께 지구를 지켜요!`, T: [['tur', '깨끗한 바닷가'], ['binP', '제자리에 쏙'], ['cupW', '물과 전기 아끼기'], ['tr', '숲을 만들어요']], acts: [beach, sort, save, plantT], MK, homeS, P: { tur: () => planet('지구', 1), turt: () => turtleM(1), tr: () => tree(1, 0x4fa85a), p0: () => petB(1, 0, 1), p1: () => petB(1, 1), p2: () => petB(0, 1), petp: () => petB(), can, news, vinyl, weed, binN, binP, binC, cupW, tapO, bird: () => birdM(), pap1, pap2, bun }, cam: [0, 2.7, 0, 17, 3, 14.6, 7.2, 1], top: 0xe9dcb8, scene(i) { S.scene.background.set([0xd9effa, 0xcdeaf8, 0xe6f2e0, 0xeef1f8, 0xd9effa, 0xf2f5e6][i + 1]) }, boot: { fonts: [["'Cute Font'", '지구 지킴이']], ground: 0xd6e4c2 } });

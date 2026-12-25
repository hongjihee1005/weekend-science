import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { who, deep, breath, baby, homeS, MK, octP, turP, horP, jelP, sfP, whP, fiP, n8, n4, angler, sun0, nap, eggT, treeT } from './acts.js';
tots({ id: 'ocean', name: '바닷속 탐험대', lead: L`깊은 바닷속으로 풍덩!`, T: [['oct', '바다 친구 찾기'], ['ang', '깊은 바다로'], ['wh', '고래의 숨쉬기'], ['tur', '아기 거북의 여행']], acts: [who, deep, breath, baby], MK, homeS, P: { oct: octP, tur: turP, hor: horP, jel: jelP, sf: sfP, wh: whP, fi: fiP, n8, n4, ang: () => angler(), sun0, nap, eggT, treeT }, cam: [0, 3, 0, 17, 1.8, 14.6, 7.6, 1], top: 0xe9cfa0, scene(i) { S.scene.background.set([0x5cc0e2, 0x5cc0e2, 0x8adcf2, 0x6cc6ea, 0xc8ecf8, 0xe6f4f6][i + 1]) }, boot: { fonts: [["'Black Han Sans'", '바닷속 탐험대']], ground: 0xd8c898 } });

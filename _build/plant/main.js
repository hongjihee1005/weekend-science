/* 4월 초등일 식물의 기능과 성장 — 네 회차. 뼈대 ../lesson/el.js */
import { course } from '../lesson/el.js';
import { seed, water, leaf, fruit, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'plant', name: '초록 온실', lead: '씨에서 열매까지 함께 자라요', T: [['싹 틔우기', '싹트는 데 꼭 필요한 것 찾기'], ['물이 가는 길', '뿌리에서 꽃잎까지'], ['잎 공장', '빛으로 양분 만들기'], ['꽃에서 열매로', '벌과 함께 열매 맺기']], acts: [seed, water, leaf, fruit], MK, homeS, cam: [0, 2.3, 0, 14, 4.5, 11, 6.4, 1], top: 0xf7f2e6, boot: { bg: 0xd5ecd9, ground: 0xe6dfcd } });

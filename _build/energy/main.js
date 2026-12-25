/* 10월 초등토 운동과 에너지(물과 초록 에너지) — 네 회차. 뼈대 ../lesson/el.js */
import { S } from '../board3d/eng.js';
import { course } from '../lesson/el.js';
import { roll, water, wind, solar, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'energy', name: '초록 발전소', lead: '물과 바람과 햇빛으로 불을 켜요', T: [['구르는 구슬', '높이가 만드는 힘'], ['물의 힘', '떨어지는 물로 켜는 불'], ['바람의 힘', '빙글빙글 도는 날개'], ['햇빛 마을', '햇빛을 모아 쓰는 마을']], acts: [roll, water, wind, solar], MK, homeS, cam: [0, 2.9, 0, 13, 2.8, 13, 7, 1], top: 0xffe3a6, boot: { bg: 0xbfe6fa, ground: 0xb8e0a0 }, scene: () => S.scene.background.set(0xbfe6fa) });

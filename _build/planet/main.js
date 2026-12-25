/* 12월 초등토 행성 탐험(태양, 위성, 로켓) — 세 회차. 뼈대 ../lesson/el.js */
import { S } from '../board3d/eng.js';
import { course } from '../lesson/el.js';
import { family, sat, rocket, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'planet', name: '태양계 여행', lead: '우주선을 타고 행성을 만나요', T: [['태양의 가족', '여덟 행성의 차례와 특징'], ['도는 위성', '떨어지지 않고 도는 비밀'], ['로켓 발사', '우주까지 올라가기']], acts: [family, sat, rocket], MK, homeS, cam: [0, 3, 0, 14, .6, 13, 7.4, 1], top: 0x7a5aa8, boot: { bg: 0x24123a, ground: 0x8a6ab8 }, scene: () => S.scene.background.set(0x24123a) });

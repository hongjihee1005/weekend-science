/* 11월 초등토 질량, 무게, 밀도(힘의 분산과 도르래) — 네 회차. 뼈대 ../lesson/el.js */
import { S } from '../board3d/eng.js';
import { course } from '../lesson/el.js';
import { mass, dense, spread, pulley, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'pulley', name: '무게 탐험대', lead: '무거운 것을 가볍게 드는 비밀', T: [['질량과 무게', '지구와 달에서 재기'], ['촘촘한 정도', '크기가 같아도 다른 무게'], ['힘을 나누기', '넓게 나누면 가벼워요'], ['도르래', '작은 힘으로 번쩍']], acts: [mass, dense, spread, pulley], MK, homeS, cam: [0, 2.9, 0, 13, 3, 13, 7.2, 1], top: 0xf6cdb4, boot: { bg: 0xfbeadd, ground: 0xe6c3ad }, scene: () => S.scene.background.set(0xfbeadd) });

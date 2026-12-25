/* 9월 초등일 지구의 자전과 공전 — 네 회차. 뼈대 ../lesson/el.js */
import { S } from '../board3d/eng.js';
import { course } from '../lesson/el.js';
import { daynight, shadow, stars, seasons, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'orbit', name: '빙글빙글 지구', lead: '하루에 한 바퀴, 일 년에 한 바퀴', T: [['낮과 밤', '스스로 도는 지구'], ['하루의 그림자', '동쪽에서 서쪽으로'], ['계절의 별자리', '해 둘레를 도는 지구'], ['계절이 바뀌는 까닭', '기울어진 지구의 비밀']], acts: [daynight, shadow, stars, seasons], MK, homeS, cam: [0, 2.6, 0, 14, 1.6, 12.6, 6.6, 1], top: 0x6d7fb8, boot: { bg: 0x141a3c, ground: 0x8f9cc8 }, scene: i => S.scene.background.set(i === 1 ? 0xa9d6f5 : 0x141a3c) });

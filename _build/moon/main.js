/* 11월 초등일 지구와 달(밀물 썰물, 위상 변화) — 네 회차. 뼈대 ../lesson/el.js */
import { course } from '../lesson/el.js';
import { pair, phases, tides, eclipse, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'moon', name: '달과 바다', lead: '달이 바뀌면 바다도 움직여요', T: [['지구와 달', '크기와 거리와 하늘'], ['바뀌는 달의 모양', '초승달에서 보름달까지'], ['밀물과 썰물', '달이 끌어당기는 바다'], ['일식과 월식', '한 줄로 서는 날']], acts: [pair, phases, tides, eclipse], MK, homeS, cam: [0, 3, 0, 14, 2.2, 13.6, 7.4, 1], top: 0x3f7f98, boot: { bg: 0x0e2a3a, ground: 0x6fa9c0 } });

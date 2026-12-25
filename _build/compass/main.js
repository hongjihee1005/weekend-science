/* 6월 초등토 전기와 자기장(자석과 나침반) — 네 회차. 뼈대 ../lesson/el.js */
import { course } from '../lesson/el.js';
import { pole, pushpull, needle, elec, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'compass', name: '나침반 탐험대', lead: '보이지 않는 힘을 찾아서', T: [['자석의 극', '힘이 가장 센 곳'], ['밀고 당기는 힘', '같은 극과 다른 극'], ['자석과 나침반', '바늘이 가리키는 곳'], ['전기와 나침반', '전선 둘레의 비밀']], acts: [pole, pushpull, needle, elec], MK, homeS, cam: [-.3, 1.3, .3, 11, 7.5, 10, 6, 1], top: 0xe8d9b8, boot: { bg: 0x1f5a5c, ground: 0x2f7472 } });

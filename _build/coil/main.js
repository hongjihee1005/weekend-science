/* 10월 초등일 전기와 자기장(자석과 전자석) — 네 회차. 뼈대 ../lesson/el.js */
import { course } from '../lesson/el.js';
import { onoff, power, flip, work, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'coil', name: '전자석 공장', lead: '켰다 껐다 하는 자석을 만드는 곳', T: [['켰다 껐다 하는 자석', '전기로 만드는 자석'], ['더 센 전자석', '무거운 것 들어 올리기'], ['극을 바꾸는 자석', '나침반으로 알아보기'], ['일하는 전자석', '우리 둘레의 전자석']], acts: [onoff, power, flip, work], MK, homeS, cam: [.2, 2.7, 0, 13, 3, 11.4, 6.6, 1], top: 0x9db0bf, boot: { bg: 0xaebfcb, ground: 0x7f93a2 } });

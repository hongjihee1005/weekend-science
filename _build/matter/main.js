/* 2월 초등토 물질 촉감놀이 — 세 회차. 뼈대 ../lesson/el.js */
import { course } from '../lesson/el.js';
import { pour, goo, test, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'matter', name: '촉감 연구소', lead: '만지고, 옮기고, 눌러 보는 물질 이야기', T: [['그릇 바꾸기', '고체와 액체로 나누기'], ['이상한 반죽', '빠르게 누르면 단단해져요'], ['재료 시험실', '당기고, 적시고, 구부리기']], acts: [pour, goo, test], MK, homeS, cam: [0, 1.6, 0, 18, 6, 10.6, 6.6, 1], top: 0xe9f3ee, boot: { bg: 0xbfe0d2, ground: 0xbfd8cc } });

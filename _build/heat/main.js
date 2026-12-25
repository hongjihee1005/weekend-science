/* 3월 초등토 빛과 열 — 네 회차. 뼈대 ../lesson/el.js */
import { course } from '../lesson/el.js';
import { mirror, bend, rod, move, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'heat', name: '빛과 열 탐험', lead: '곧게 가고, 꺾이고, 옮겨 가요', T: [['거울 길', '거울을 돌려 꽃까지 빛 보내기'], ['물속의 빛', '꺾이는 빛으로 보물 비추기'], ['뜨거운 막대', '열이 빨리 가는 막대 찾기'], ['움직이는 열', '돌고 도는 물과 모닥불']], acts: [mirror, bend, rod, move], MK, homeS, cam: [0, .5, 0, 13, 11, 11.6, 7, 1], top: 0xf3dfc0, boot: { bg: 0xf9c784, ground: 0xe8c89a } });

/* 5월 초등토 혼합물의 종류와 분류 — 네 회차. 뼈대 ../lesson/el.js */
import { course } from '../lesson/el.js';
import { sieve, magnet, salt, oil, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'mix', name: '나누기 공장', lead: '섞인 것을 똑똑하게 나눠요', T: [['체로 나누기', '콩과 팥과 좁쌀'], ['자석으로 나누기', '철을 골라내는 힘'], ['소금과 모래', '녹이고 거르고 날려 보내기'], ['물과 기름', '섞이지 않는 두 액체']], acts: [sieve, magnet, salt, oil], MK, homeS, cam: [.2, 1.5, 0, 13, 6, 10, 5.4, 1], top: 0xe9eef2, boot: { bg: 0xffd873, ground: 0xd7dee5 } });

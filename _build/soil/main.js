/* 4월 초등토 흙과 모래의 비밀 — 네 회차. 뼈대 ../lesson/el.js */
import { course } from '../lesson/el.js';
import { rock, drain, river, hill, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'soil', name: '흙 탐정단', lead: '발밑의 비밀을 파헤쳐요', T: [['바위에서 흙으로', '얼음과 뿌리와 비바람의 힘'], ['물 빠짐 대회', '모래와 화단 흙과 진흙'], ['흐르는 물', '깎이는 곳과 쌓이는 곳'], ['언덕 지키기', '풀을 심어 흙 붙잡기']], acts: [rock, drain, river, hill], MK, homeS, cam: [.2, 2.2, 0, 14, 5, 10.6, 6, 1], top: 0x8fae72, boot: { bg: 0xf0e6c8, ground: 0x7f9c62 } });

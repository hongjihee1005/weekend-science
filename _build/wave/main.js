/* 9월 초등토 소리와 파동 — 네 회차. 뼈대 ../lesson/el.js */
import { course } from '../lesson/el.js';
import { path, shape, echo, quiet, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'wave', name: '소리 물결', lead: '보이지 않는 소리를 눈으로 봐요', T: [['소리가 가는 길', '공기와 물과 쇠막대'], ['소리의 모양', '크기와 높낮이 맞추기'], ['튕겨 나오는 소리', '메아리와 박쥐의 비밀'], ['조용한 마을', '소음을 줄이는 방법']], acts: [path, shape, echo, quiet], MK, homeS, cam: [0, 1.9, 0, 13, 3, 11.8, 5.4, 1], top: 0x5a4a9a, boot: { bg: 0x2b2252, ground: 0x8a7ad0 } });

/* 6월 초등일 동식물, 생태계 피라미드 — 네 회차. 뼈대 ../lesson/el.js */
import { course } from '../lesson/el.js';
import { role, chain, pyra, heal, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'eco', name: '이어진 숲', lead: '먹고 먹히며 함께 사는 생물', T: [['양분을 얻는 방법', '생산자, 소비자, 분해자'], ['먹이 사슬', '누가 누구를 먹을까'], ['생태 피라미드', '많고 적음의 균형'], ['숲 되살리기', '아픈 곳 네 군데']], acts: [role, chain, pyra, heal], MK, homeS, cam: [.1, 1.7, 0, 12, 5.5, 10, 5.8, 1], top: 0xa8d687, boot: { bg: 0xbfe6f2, ground: 0xa8d687 } });

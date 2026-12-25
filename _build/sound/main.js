/* 3월 초등일 악기 만들기 — 네 회차. 뼈대 ../lesson/el.js */
import { course } from '../lesson/el.js';
import { shake, pipe, mater, band, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'sound', name: '소리 공방', lead: '떨리면 소리가 나요', T: [['떨리는 소리', '북과 고무줄과 소리굽쇠'], ['길이와 높낮이', '숨은 관과 같은 소리 찾기'], ['재질과 소리', '듣고 무엇인지 맞히기'], ['우리 악단', '여덟 박 장단 만들기']], acts: [shake, pipe, mater, band], MK, homeS, cam: [.7, 1.4, 0, 14, 6, 10.4, 6, 1], top: 0xb98252, boot: { bg: 0xcfe2f3, ground: 0xa9764a } });

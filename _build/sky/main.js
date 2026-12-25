/* 8월 초등일 날씨와 생활 — 네 회차. 뼈대 ../lesson/el.js */
import { S } from '../board3d/eng.js';
import { course } from '../lesson/el.js';
import { dew, rise, breeze, season, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'sky', name: '날씨 관측소', lead: '하늘과 공기가 만드는 이야기', T: [['이슬과 안개', '보이지 않는 수증기 찾기'], ['구름과 비', '높이 올라간 공기'], ['바닷가의 바람', '낮과 밤에 다른 바람'], ['계절을 데려오는 공기', '우리나라의 네 계절']], acts: [dew, rise, breeze, season], MK, homeS, cam: [0, 2.6, 0, 13, 4, 12, 6.8, 1], top: 0x9ecb9a, boot: { bg: 0xdfe9ff, ground: 0xd3e2f0 }, scene: i => { if (i !== 2 && S.scene.background && S.scene.background.isColor) S.scene.background.set(0xdfe9ff) } });

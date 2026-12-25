/* 12월 초등일 망원경과 현미경(별자리) — 세 회차. 뼈대 ../lesson/el.js */
import { S } from '../board3d/eng.js';
import { course } from '../lesson/el.js';
import { lens, tiny, sky, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'scope', name: '별빛 관측소', lead: '작은 것과 먼 것을 들여다봐요', T: [['볼록 렌즈의 비밀', '크게 보이고 거꾸로 보여요'], ['현미경 속 세상', '눈으로 못 보던 모습'], ['망원경과 별자리', '겨울 밤하늘 여행']], acts: [lens, tiny, sky], MK, homeS, cam: [.3, 3.7, 0, 14, 1.4, 11.4, 7.8, 1], top: 0x5b8a78, boot: { bg: 0x10203a, ground: 0x7fa898 }, scene: i => S.scene.background.set([0, 1, 3].includes(i) ? 0xd5e6da : 0x10203a) });

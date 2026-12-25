/* 7월 초등일 암석과 지층 그리고 화석 — 네 회차. 뼈대 ../lesson/el.js */
import { course } from '../lesson/el.js';
import { magma, sediment, bend, fossilize, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'rock', name: '돌 속 이야기', lead: '돌멩이가 들려주는 긴 시간', T: [['불에서 태어난 돌', '현무암과 화강암'], ['쌓여서 생긴 돌', '역암, 사암, 이암'], ['휘고 끊어진 지층', '밀고 당기는 땅의 힘'], ['화석이 되기까지', '바다 밑에서 산꼭대기로']], acts: [magma, sediment, bend, fossilize], MK, homeS, cam: [0, 1.5, 0, 12, 5, 10.6, 5.6, 1], top: 0xe6d6c2, boot: { bg: 0xb9a08c, ground: 0xe6d6c2 } });

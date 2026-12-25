import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun } from '../lesson/tk.js';
import { seesaw, stack, fly3, mobile, homeS, MK, bbP, bearP, dnP, upP, bigP, smlP, lowP, hiP, armO, armD, mobP } from './acts.js';
tots({ id: 'poise', name: '흔들흔들 균형 놀이터', lead: L`쓰러지지 않게 균형을 잡아 볼까요?`, T: [['bb', '시소를 맞춰요'], ['big', '튼튼한 블록 탑'], ['low', '균형 나비'], ['mob', '평평한 모빌']], acts: [seesaw, stack, fly3, mobile], MK, homeS, P: { bb: bbP, bear: bearP, dn: dnP, up: upP, big: bigP, sml: smlP, low: lowP, hi: hiP, armO, armD, mob: mobP, bun }, cam: [0, 3, 0, 17, 2.6, 14.6, 8, 1], top: 0xf0c9a4, scene(i) { S.scene.background.set([0xfde6cf, 0xfde6cf, 0xf6ecf2, 0xe2f1f6, 0xe9ecfb, 0xfbf3ea][i + 1]) }, boot: { fonts: [["'Hahmlet'", '흔들흔들 균형 놀이터']], ground: 0xf0d6b8 } });

import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun } from '../lesson/tk.js';
import { melt, warm, saltA, keep, homeS, MK, gem, iceP, pudP, stnP, coldP, hotP, bwC, bwH, saltP, noneP, ballP, sunP, shaP, friP, cubeP } from './acts.js';
tots({ id: 'ice', name: '얼음 보물 구조대', lead: L`꽁꽁 얼어붙은 보물을 구해 줄까요?`, T: [['ice', '얼음을 녹여라'], ['bwH', '따뜻한 물 작전'], ['salt', '소금의 마법'], ['fri', '얼음을 지켜라']], acts: [melt, warm, saltA, keep], MK, homeS, P: { gem: () => gem(), ice: iceP, pud: pudP, stn: stnP, cold: coldP, hot: hotP, bwC, bwH, salt: saltP, none: noneP, ball: ballP, sun: sunP, sha: shaP, fri: friP, cube: cubeP, bun }, cam: [0, 2.8, 0, 17, 3, 14.4, 7.6, 1], top: 0xd9c8ec, scene(i) { S.scene.background.set([0xa9cdf0, 0xb9d6f2, 0xcfe0f4, 0xb4c8ee, 0xc4dcf4, 0xeef1fa][i + 1]) }, boot: { fonts: [["'Song Myung'", '얼음 보물 구조대']], ground: 0xdde8f4 } });

import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun } from '../lesson/tk.js';
import { launch, suit, walk, homeS, MK, rkP, fireP, bubP, heP, paP, umP, asP, ftP, flP, hiP, loP } from './acts.js';
tots({ id: 'cosmo', name: '꼬마 우주 비행사', lead: L`로켓을 타고 달까지 가 볼까요?`, T: [['rk', '로켓 발사'], ['as', '우주복 입기'], ['ft', '달에서 걷기']], acts: [launch, suit, walk], MK, homeS, P: { rk: rkP, fire: fireP, bub: bubP, he: heP, pa: paP, um: umP, as: asP, ft: ftP, fl: flP, hi: hiP, lo: loP, bun }, cam: [0, 3.1, 0, 17, 2, 15, 8.2, 1], top: 0x5a64a8, scene(i) { S.scene.background.set([0x1d2350, 0xa8dcf4, 0x232a5e, 0x141938, 0x2c3468][i + 1] || 0x1d2350) }, boot: { fonts: [["'Orbit'", '꼬마 우주 비행사']], ground: 0x9a98b0 } });

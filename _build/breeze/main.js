import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun } from '../lesson/tk.js';
import { find, spin, far, work, homeS, MK, mill, leafT, washP, bubP, flag, stone, stopP, fastP, feath, crum, sailB, kite, turb, windP, sunP, turbP } from './acts.js';
tots({ id: 'breeze', name: '바람 마을', lead: L`후! 바람을 만나러 가요.`, T: [['flag', '바람을 찾아라'], ['mill', '빙글빙글 바람개비'], ['feath', '후 불어 멀리'], ['kite', '바람이 하는 일']], acts: [find, spin, far, work], MK, homeS, P: { mill: () => mill(1), tree: leafT, wash: washP, bub: bubP, flag, stone, stop: stopP, fast: fastP, feath, crum, sail: () => sailB(), kite, turb: turbP, wind: windP, sun: sunP, bun }, cam: [0, 3.1, 0, 17, 2.8, 14.6, 8.2, 1], top: 0xe8dcb4, scene(i) { S.scene.background.set(i === 4 ? 0xeef4f2 : i === 2 ? 0xd2ecf6 : 0xc9e8f8) }, boot: { fonts: [["'Dongle'", '바람 마을']], ground: 0xd2e4b4 } });

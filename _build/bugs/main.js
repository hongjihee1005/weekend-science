import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun, leafM } from '../lesson/tk.js';
import { bug } from '../magnet/acts.js';
import { body, life, hide, moveS, homeS, MK, ant, spider, p0, p1, p2, butter, cater, eggs, chrys, hopper, grass, snow, lens, jar } from './acts.js';
tots({ id: 'bugs', name: '꼬물꼬물 곤충 숲', lead: L`작은 친구들을 만나러 가요!`, T: [['ant', '개미의 몸'], ['but', '나비가 되기까지'], ['hop', '꼭꼭 숨어라'], ['bug', '걷고 뛰고 날고']], acts: [body, life, hide, moveS], MK, homeS, P: { ant: () => ant(), spider, p0, p1, p2, bug: () => bug(), but: () => butter(), cat: () => cater(), eggs, chrys, hop: () => hopper(), grass, snow, lens, jar, leaf: () => leafM(), bun }, cam: [-.2, 2.5, 0, 17, 3.2, 14.6, 7, 1], top: 0xe8d3a2, scene(i) { S.scene.background.set(i === 4 ? 0xf2f6e2 : i === 2 ? 0xe2f1d6 : 0xd6eff6) }, boot: { fonts: [["'Gaegu'", '꼬물꼬물 곤충 숲']], ground: 0xcfe2b4 } });

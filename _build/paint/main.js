import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { mix, walk, hide, homeS, MK, duo, drop, rain, black, wiz, jar } from './acts.js';
import { frog, grape } from './more.js';
import { G, at } from '../seodang3d/things.js';
tots({ id: 'paint', name: '색깔 마술사', lead: L`어떤 마술을 부려 볼까요?`, T: [['duo3', '색이 만나면'], ['jars', '걸어가는 물'], ['rain', '숨은 색 찾기']], acts: [mix, walk, hide], MK, homeS, P: { duo3: duo('r', 'y'), ry: duo('r', 'y'), yb: duo('y', 'b'), rb: duo('r', 'b'), do: () => drop(0xf58a1f), dg: () => drop(0x3fae4a), rain, black, wiz, frog: () => frog(0x3fae4a), grape: () => grape(0x8a4fc4), jars: () => G(at(jar(0xe8413a), -.95, 0, 0), at(jar(0xffcf1f), .95, 0, 0)) }, cam: [0, 2.9, 0, 18, 3, 15.5, 7.6, 1], top: 0xcfe6f5, scene(i) { S.scene.background.set(i === 3 ? 0xeaf6fc : 0xfdeef3) }, boot: { fonts: [["'Bagel Fat One'", '색깔 마술사']], ground: 0xf0d0dc } });

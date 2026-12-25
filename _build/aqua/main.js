import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun } from '../lesson/tk.js';
import { bodyF, deco, care, pals, homeS, MK, tailP, finP, gillP, sandP, rockP, weedP, jug, shoe, few, many, clearP, murk, snail, shrimp, cat, home1, river, fishP, tankP } from './acts.js';
tots({ id: 'aqua', name: '꼬마 어항 가게', lead: L`물고기의 집을 만들어 볼까요?`, T: [['fish', '물고기의 몸'], ['tank', '어항 꾸미기'], ['few', '물고기 돌보기'], ['snail', '어항 속 친구들']], acts: [bodyF, deco, care, pals], MK, homeS, P: { tail: tailP, fin: finP, gill: gillP, sand: sandP, rock: rockP, weed: weedP, jug, shoe, few, many, clear: clearP, murk, snail, shrimp, cat, home: home1, river, fish: fishP, tank: tankP, bun }, cam: [-.2, 2.8, 0, 17, 2.8, 14.4, 7.4, 1], top: 0xefd9b4, scene(i) { S.scene.background.set([0xd4f1f4, 0x7cc8ea, 0xe0f3f6, 0xe0f3f6, 0xd4f1f4, 0xeef7f7][i + 1]) }, boot: { fonts: [["'Jua'", '꼬마 어항 가게']], ground: 0xd9e6e0 } });

import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun } from '../lesson/tk.js';
import { test, shape, orange, load, homeS, MK, stoneM, spoon, duckM, woodM, appM, flP, skP, clayB, clayS, tang, tangP, vest, shoe, even, side, boatE, boatH } from './acts.js';
tots({ id: 'sink', name: '퐁당 물놀이터', lead: L`뜰까요, 가라앉을까요?`, T: [['duck', '동동 퐁당'], ['cs', '모양을 바꾸면'], ['tan', '귤의 구명조끼'], ['even', '배에 짐을 실어요']], acts: [test, shape, orange, load], MK, homeS, P: { app: appM, stn: stoneM, duck: duckM, spn: spoon, wood: woodM, fl: flP, sk: skP, cb: clayB, cs: clayS, tan: tang, tanp: tangP, vest, shoe, boatE, boatH, even, side, bun }, cam: [-.4, 2.9, 0, 17, 3, 14.6, 7.6, 1], top: 0xf4e2bd, scene(i) { S.scene.background.set(i === 4 ? 0xeaf5fa : 0xd3f0f6) }, boot: { fonts: [["'Hi Melody'", '퐁당 물놀이터']], ground: 0xe6e0c8 } });

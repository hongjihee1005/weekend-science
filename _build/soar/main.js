import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun } from '../lesson/tk.js';
import { chute, hot, wing, homeS, MK, chuP, dropP, stnP, bagP, airP, upA, dnA, fireP, snoP, wngP, nwP, whP, flwP } from './acts.js';
tots({ id: 'soar', name: '하늘을 나는 과학자', lead: L`어떻게 하면 하늘을 날 수 있을까요?`, T: [['chu', '살랑살랑 낙하산'], ['air', '둥실둥실 열기구'], ['wng', '슈웅 날개']], acts: [chute, hot, wing], MK, homeS, P: { chu: chuP, drop: dropP, stn: stnP, bag: bagP, air: airP, upA, dnA, fire: fireP, sno: snoP, wng: wngP, nw: nwP, wh: whP, flw: flwP, bun }, cam: [0, 3.6, 0, 17, 1.6, 15.4, 9, 1], top: 0xc8e4b0, scene(i) { S.scene.background.set([0xa9dcf6, 0xb4e2f8, 0xfbdcc4, 0xa4d4f6, 0xe6f3fa][i + 1] || 0xa9dcf6) }, boot: { fonts: [["'Diphylleia'", '하늘을 나는 과학자']], ground: 0xb8d8a0 } });

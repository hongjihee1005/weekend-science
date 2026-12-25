import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun } from '../lesson/tk.js';
import { wire, color, signal, town, homeS, MK, pathP, cutP, batP, penP, redP, bluP, ledsP, sigP, redL, stopP, goP, lampP, treeP, houP } from './acts.js';
tots({ id: 'led', name: '반짝반짝 불빛 가게', lead: L`작은 불빛을 하나씩 켜 볼까요?`, T: [['path', '불을 켜는 길'], ['leds', '색깔 불빛'], ['sig', '불빛 신호'], ['hou', '밤을 밝히는 불빛']], acts: [wire, color, signal, town], MK, homeS, P: { path: pathP, cut: cutP, bat: batP, pen: penP, red: redP, blu: bluP, leds: ledsP, sig: sigP, redL, grnL: sigP, stop: stopP, go: goP, lamp: lampP, tree: treeP, hou: houP, bun }, cam: [0, 2.7, 0, 17, 2, 14.8, 7.6, 1], top: 0x6a5fa8, scene(i) { S.scene.background.set([0x232a55, 0x2b2f63, 0x2d2558, 0x9fd4ee, 0x232a55, 0x33305f][i + 1]) }, boot: { fonts: [["'IBM Plex Sans KR'", '반짝반짝 불빛 가게']], ground: 0x3a3568 } });

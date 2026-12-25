import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun, fit } from '../lesson/tk.js';
import { quad } from '../escape3d/animal_parts.js';
import { fan } from '../magnet/acts.js';
import { who, wake, big, trip, homeS, MK, sSun, sBean, sApp, dropP, lol, spr, flP, dand, burr, pod, wcan, beanP, appT, sunf, cupF } from './acts.js';
tots({ id: 'seed', name: '씨앗 친구', lead: L`씨앗을 심으러 가 볼까요?`, T: [['sSun', '씨앗 속에 누가?'], ['drop', '싹이 텄어요'], ['spr', '쑥쑥 자라요'], ['dand', '씨앗의 여행']], acts: [who, wake, big, trip], MK, homeS, P: { sSun: () => sSun(), sBean: () => sBean(), sApp: () => sApp(), drop: dropP, lol, spr, fl: flP, dand: () => dand(), burr: () => burr(), pod, wcan, beanP, appT, sunf: () => sunf(2.6), cupF, wind: fan, dog: () => fit(quad('강아지', { c: 0xe0a868 }), 2), bun }, cam: [0, 2.9, 0, 17, 3, 14.6, 8, 1], top: 0xe6c79a, scene(i) { S.scene.background.set(i === 4 ? 0xf4f0dc : i === 1 ? 0xfdf0d6 : 0xd8f0f4) }, boot: { fonts: [["'Poor Story'", '씨앗 친구']], ground: 0xd8e4c0 } });

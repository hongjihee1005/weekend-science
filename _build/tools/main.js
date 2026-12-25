import { S } from '../board3d/eng.js';
import { tots, L } from '../lesson/tot.js';
import { bun } from '../lesson/tk.js';
import { ramp, lever, wheelA, pulley, homeS, MK, liftP, rampP, slide, swing, stnP, see, shortP, longP, rndP, sqP, cartP, pulP, glP } from './acts.js';
tots({ id: 'tools', name: '꼬마 힘 박사', lead: L`도구를 쓰면 힘이 세져요!`, T: [['ramp', '스윽 비탈길'], ['long', '번쩍 지렛대'], ['rnd', '데굴데굴 바퀴'], ['pul', '영차 도르래']], acts: [ramp, lever, wheelA, pulley], MK, homeS, P: { lift: liftP, ramp: rampP, slide, swing, stn: stnP, see, short: shortP, long: longP, rnd: rndP, sq: sqP, cart: cartP, pul: pulP, gl: glP, bun }, cam: [0, 3, 0, 17, 2.8, 15, 8.8, 1], top: 0xe6c48e, scene(i) { S.scene.background.set([0xffe9b8, 0xffe9b8, 0xe4f0d8, 0xd8ecf6, 0xd4ebf6, 0xfaf3e2][i + 1]) }, boot: { fonts: [["'Stylish'", '꼬마 힘 박사']], ground: 0xe6d2a4 } });

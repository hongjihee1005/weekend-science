/* 칠할 수 있는 개구리와 포도(칠할 곳은 userData.dye) */
import { G, two, el, cy, to, at, R, N } from '../seodang3d/things.js';
const d = m => { m.userData.dye = 1; return m };
export const frog = c => G(d(el(.8, c, 0, .7, 0, 1.1, .85, .95)), d(el(.62, c, 0, 1.35, .25, 1.15, .8, .9)), ...two(s => d(el(.24, c, s * .38, 1.8, .3))), ...two(s => el(.15, 0xffffff, s * .38, 1.84, .44)), ...two(s => el(.085, 0x23262f, s * .38, 1.85, .55)), at(R(to(.26, .035, 0x23262f, 0, 0, 0, Math.PI), .1, 0, Math.PI), 0, 1.32, .8), ...two(s => d(el(.34, c, s * .78, .32, .25, 1, .7, 1.4))), ...two(s => el(.09, 0xf79ab0, s * .5, 1.3, .66)));
export const grape = c => G(...[4, 3, 2, 1].flatMap((n, j) => N(n, i => d(el(.33, c, (i - (n - 1) / 2) * .56, 1.75 - j * .48, (j % 2) * .12)))), ...[3, 2].flatMap((n, j) => N(n, i => d(el(.33, c, (i - (n - 1) / 2) * .56, 1.6 - j * .48, .32)))), cy(.05, .06, .5, 0x7a5a34, 0, 2.2, 0), el(.3, 0x4fa85a, .3, 2.2, 0, 1.2, .3, .8));

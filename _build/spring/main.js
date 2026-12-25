/* 5월 초등일 용수철(탄성에너지) — 네 회차. 뼈대 ../lesson/el.js */
import { course } from '../lesson/el.js';
import { press, hang, scale, launch, homeS } from './acts.js';
import { MK } from './craft.js';
course({ id: 'spring', name: '통통 용수철', lead: '늘어나고 되돌아오는 힘', T: [['되돌아오는 물체', '탄성을 찾아라'], ['추와 길이', '무거울수록 얼마나?'], ['용수철저울', '눈금으로 무게 읽기'], ['통통 발사대', '모았다가 한 번에!']], acts: [press, hang, scale, launch], MK, homeS, cam: [.2, 2.4, 0, 13, 3.6, 9.4, 6.6, 1], top: 0xf3efff, boot: { bg: 0xcfc4ff, ground: 0xe6dfff } });

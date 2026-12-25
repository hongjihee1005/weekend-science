"""9월 유아 토요일반: 얼음 보물 구조대. 장면·활동·만들기 acts.js, 공통 ../lesson/tot.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/ice/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'ice', {}, [76, 0, 0, 79, 83, 0, 79, 0, 78, 0, 74, 0, 71, 0, 0, 0, 74, 0, 0, 78, 81, 0, 78, 0, 76, 0, 79, 0, 76, 0, 0, 0], '.3')

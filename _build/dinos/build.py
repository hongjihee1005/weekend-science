"""6월 유아 일요일반: 공룡 탐험대. 장면·활동·만들기 acts.js, 공통 ../lesson/tot.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/dinos/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'dinos', {}, [48, 0, 55, 0, 60, 0, 55, 0, 58, 0, 55, 0, 53, 0, 0, 0, 51, 0, 55, 0, 58, 60, 58, 0, 55, 0, 53, 0, 48, 0, 0, 0], '.3')

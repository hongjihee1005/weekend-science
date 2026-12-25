"""6월 유아 토요일반: 꼬물꼬물 곤충 숲. 장면·활동·만들기 acts.js, 공통 ../lesson/tot.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/bugs/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'bugs', {}, [62, 64, 65, 0, 69, 0, 65, 0, 64, 65, 67, 0, 72, 0, 0, 0, 69, 70, 69, 0, 65, 0, 62, 0, 64, 0, 60, 0, 65, 0, 0, 0], '.3')

"""8월 유아 일요일반: 바닷속 탐험대. 장면·활동·만들기 acts.js, 공통 ../lesson/tot.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/ocean/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'ocean', {}, [62, 0, 65, 69, 0, 65, 62, 0, 60, 0, 64, 67, 0, 64, 60, 0, 58, 0, 62, 65, 0, 62, 58, 0, 60, 64, 67, 72, 69, 0, 0, 0], '.3')

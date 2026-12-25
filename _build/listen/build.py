"""11월 유아 일요일반: 소리 탐험대. 장면·활동·만들기 acts.js, 공통 ../lesson/tot.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/listen/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'listen', {}, [60, 64, 67, 0, 72, 0, 67, 0, 65, 69, 72, 0, 77, 0, 72, 0, 67, 71, 74, 0, 79, 0, 74, 0, 72, 67, 64, 67, 60, 0, 0, 0], '.3')

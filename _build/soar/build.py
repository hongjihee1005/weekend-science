"""12월 유아 토요일반: 하늘을 나는 과학자. 장면·활동·만들기 acts.js, 공통 ../lesson/tot.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/soar/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'soar', {}, [67, 0, 71, 0, 74, 0, 0, 71, 72, 0, 76, 0, 79, 0, 0, 0, 76, 0, 74, 0, 71, 0, 0, 67, 69, 0, 71, 0, 67, 0, 0, 0], '.3')

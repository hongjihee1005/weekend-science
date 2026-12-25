"""2월 유아 일요일반: 색깔 마술사. 장면·활동·만들기 acts.js, 공통 ../lesson/tot.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/paint/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'paint', {}, [67, 0, 71, 72, 74, 0, 71, 0, 72, 0, 69, 0, 67, 0, 0, 0, 69, 0, 72, 0, 76, 0, 74, 0, 71, 0, 69, 0, 67, 0, 0, 0], '.3')

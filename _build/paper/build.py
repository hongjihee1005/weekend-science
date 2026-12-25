"""7월 유아 일요일반: 종이 마법 학교. 장면·활동·만들기 acts.js, 공통 ../lesson/tot.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/paper/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'paper', {}, [67, 0, 71, 74, 0, 71, 67, 0, 69, 0, 72, 76, 0, 72, 69, 0, 71, 0, 74, 78, 0, 74, 71, 0, 72, 71, 69, 67, 67, 0, 0, 0], '.3')

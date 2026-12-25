"""8월 유아 토요일반: 꼬마 어항 가게. 장면·활동·만들기 acts.js, 공통 ../lesson/tot.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/aqua/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'aqua', {}, [69, 0, 73, 0, 76, 0, 73, 0, 74, 0, 71, 0, 69, 0, 0, 0, 71, 0, 74, 0, 78, 0, 74, 0, 73, 0, 71, 0, 69, 0, 0, 0], '.3')

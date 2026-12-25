"""10월 유아 토요일반: 흔들흔들 균형 놀이터. 장면·활동·만들기 acts.js, 공통 ../lesson/tot.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/poise/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'poise', {}, [60, 0, 64, 0, 67, 0, 64, 0, 62, 0, 65, 0, 69, 0, 65, 0, 64, 0, 67, 0, 71, 0, 67, 0, 65, 67, 64, 62, 60, 0, 0, 0], '.3')

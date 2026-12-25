"""9월 유아 일요일반: 꼬마 힘 박사. 장면·활동·만들기 acts.js, 공통 ../lesson/tot.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/tools/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'tools', {}, [60, 0, 67, 0, 64, 0, 67, 0, 60, 0, 67, 0, 65, 64, 62, 0, 65, 0, 72, 0, 69, 0, 72, 0, 67, 65, 64, 62, 60, 0, 0, 0], '.3')

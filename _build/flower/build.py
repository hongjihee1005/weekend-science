"""4월 유아 일요일반: 꽃들의 비밀연구소. 장면·활동·만들기 acts.js, 공통 ../lesson/tot.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/flower/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'flower', {}, [72, 0, 71, 0, 69, 0, 67, 0, 64, 0, 65, 0, 67, 0, 0, 0, 69, 0, 67, 0, 65, 0, 64, 0, 62, 0, 64, 0, 60, 0, 0, 0], '.3')

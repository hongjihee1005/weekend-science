"""11월 유아 토요일반: 반짝반짝 불빛 가게. 장면·활동·만들기 acts.js, 공통 ../lesson/tot.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/led/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'led', {}, [72, 0, 76, 79, 0, 76, 74, 0, 72, 0, 76, 81, 0, 79, 76, 0, 69, 0, 74, 77, 0, 74, 72, 0, 71, 74, 76, 79, 72, 0, 0, 0], '.3')

"""3월 유아일 날씨 박사의 하루. 마을 world.js, 활동 acts.js, 만들기 make.js, 공통 ../lesson/kit.js · ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 -B _build/weather/build.py <esbuild> / build.py lines 파일"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'weather', {}, [72, 0, 76, 0, 79, 0, 76, 0, 77, 0, 74, 0, 72, 0, 0, 0, 74, 0, 77, 0, 81, 0, 79, 0, 76, 0, 74, 0, 72, 0, 0, 0], '.3')

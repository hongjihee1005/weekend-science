"""쓰는 법: NODE_PATH=<node_modules> python3 _build/sky/build.py <esbuild> → project/sky/index.html. 공통 뼈대 ../lesson/el.js·el.css, 틀 ../board3d/"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytskyde = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'sky', {}, [72, 0, 76, 0, 79, 0, 0, 83, 81, 0, 79, 0, 76, 0, 0, 0, 74, 0, 77, 0, 81, 0, 0, 79, 76, 0, 74, 0, 72, 0, 0, 0], ".28")

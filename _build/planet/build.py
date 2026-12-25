"""쓰는 법: NODE_PATH=<node_modules> python3 _build/planet/build.py <esbuild> → project/planet/index.html. 공통 뼈대 ../lesson/el.js·el.css, 틀 ../board3d/"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'planet', {}, [62, 0, 66, 0, 69, 0, 0, 74, 0, 0, 71, 0, 69, 0, 0, 0, 67, 0, 71, 0, 69, 0, 0, 66, 0, 0, 64, 0, 62, 0, 0, 0], ".34")

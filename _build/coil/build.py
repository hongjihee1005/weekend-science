"""쓰는 법: NODE_PATH=<node_modules> python3 _build/coil/build.py <esbuild> → project/coil/index.html. 공통 뼈대 ../lesson/el.js·el.css, 틀 ../board3d/"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'coil', {}, [55, 0, 55, 62, 0, 60, 0, 58, 0, 55, 0, 0, 53, 0, 55, 0, 55, 0, 55, 62, 0, 63, 0, 62, 0, 58, 0, 0, 55, 0, 0, 0], ".34")

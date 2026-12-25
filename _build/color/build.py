"""쓰는 법: NODE_PATH=<node_modules> python3 _build/color/build.py <esbuild> → project/color/index.html. 공통 뼈대 ../lesson/el.js·el.css, 틀 ../board3d/"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'color', {}, [76, 0, 0, 79, 0, 0, 84, 0, 83, 0, 0, 79, 0, 0, 74, 0, 81, 0, 0, 77, 0, 0, 72, 0, 79, 0, 0, 0, 0, 0, 0, 0], ".3")

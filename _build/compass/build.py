"""쓰는 법: NODE_PATH=<node_modules> python3 _build/compass/build.py <esbuild> → project/compass/index.html. 공통 뼈대 ../lesson/el.js·el.css, 틀 ../board3d/"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'compass', {}, [69, 0, 0, 76, 0, 0, 74, 72, 71, 0, 0, 74, 0, 0, 72, 71, 69, 0, 0, 72, 0, 0, 77, 76, 74, 0, 71, 0, 69, 0, 0, 0], ".28")

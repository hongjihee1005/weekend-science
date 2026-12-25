"""쓰는 법: NODE_PATH=<node_modules> python3 _build/sound/build.py <esbuild> → project/sound/index.html. 공통 뼈대 ../lesson/el.js·el.css, 틀 ../board3d/"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'sound', {}, [72, 72, 79, 0, 76, 0, 79, 0, 74, 74, 83, 0, 79, 0, 0, 0, 72, 76, 81, 0, 79, 0, 76, 0, 77, 74, 71, 0, 72, 0, 0, 0], ".23")

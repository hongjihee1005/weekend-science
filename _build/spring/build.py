"""쓰는 법: NODE_PATH=<node_modules> python3 _build/spring/build.py <esbuild> → project/spring/index.html. 공통 뼈대 ../lesson/el.js·el.css, 틀 ../board3d/"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'spring', {}, [60, 0, 72, 0, 64, 0, 76, 0, 67, 0, 79, 0, 76, 0, 72, 0, 65, 0, 77, 0, 69, 0, 81, 0, 79, 77, 74, 71, 72, 0, 0, 0], ".22")

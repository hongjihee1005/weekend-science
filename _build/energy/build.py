"""쓰는 법: NODE_PATH=<node_modules> python3 _build/energy/build.py <esbuild> → project/energy/index.html. 공통 뼈대 ../lesson/el.js·el.css, 틀 ../board3d/"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'energy', {}, [60, 0, 64, 0, 67, 0, 72, 0, 69, 0, 0, 67, 0, 0, 0, 0, 65, 0, 69, 0, 72, 0, 67, 0, 64, 0, 0, 60, 0, 0, 0, 0], ".34")

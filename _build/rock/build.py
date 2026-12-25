"""쓰는 법: NODE_PATH=<node_modules> python3 _build/rock/build.py <esbuild> → project/rock/index.html. 공통 뼈대 ../lesson/el.js·el.css, 틀 ../board3d/"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytrockde = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'rock', {}, [60, 0, 0, 64, 0, 67, 0, 0, 65, 0, 0, 62, 0, 0, 0, 0, 57, 0, 0, 60, 0, 64, 0, 0, 62, 0, 0, 59, 0, 0, 0, 0], ".34")

"""8월 초등토 뜨고 가라앉고(부력과 무게). acts.js 네 활동, craft.js 만들기, 화면 글은 ../earth/ui.js, 공통 틀 ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 _build/float/build.py <esbuild> → project/float/index.html / build.py lines 파일 → 새로 녹음할 말"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'float', {}, [72, 0, 76, 0, 79, 0, 76, 0, 74, 0, 72, 0, 69, 0, 0, 0, 67, 0, 71, 0, 74, 0, 71, 0, 72, 0, 76, 0, 72, 0, 0, 0], '.26')

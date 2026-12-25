"""7월 초등토 지구 탐험대(갯벌, 지층과 화석). shore(1회)·strata(2회)·dig(3회)·past(4회), 모형 past_parts.js, 화면 ui.js, 공통 틀 ../board3d/
쓰는 법: NODE_PATH=<node_modules> python3 _build/earth/build.py <esbuild> → project/earth/index.html / build.py lines 파일 → 새로 녹음할 말"""
import sys; from pathlib import Path
H = Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(H), str(H.parent / 'board3d')]
import mk
mk.run(H, 'earth', {}, [67, 0, 0, 72, 0, 74, 76, 0, 0, 0, 74, 0, 72, 0, 0, 0, 69, 0, 0, 72, 0, 76, 74, 0, 0, 0, 72, 0, 67, 0, 0, 0], '.28')

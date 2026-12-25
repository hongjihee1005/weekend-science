# 주말 과학 교실 (weekend-science)
초등교사 홍지희의 주말 어린이 과학 프로그램 사이트. 유아 25분, 초등 40분. **3D로 개념 안내·체험 → 만들기(메이커)** 순서의 수업을 돕는다.
- **공개하지 않는다(2026-12-25 선생님: '개인 자료방으로, 공개x').** 저장소는 비공개, GitHub Pages를 켜지 않는다. 선생님은 비공개 아티팩트 '주말 과학 교실 수업 자료'(https://claude.ai/artifact/VWTqb54vRgcV2hzYc395yd)로 쓰고, hong_teacher 업무 › 개인 자료방에 카드가 있다. 고친 뒤에는 `python3 -B _build/site/private.py 출력폴더`로 만든 파일을 같은 아티팩트에 다시 올린다.
- 만든 화면(`index.html`, `img`, `project`)은 공개를 막으려고 2026-12-25에 main에서 뺐다. 저장소가 비공개가 된 것을 확인한 뒤, 빼낸 커밋('공개 사이트 화면을 내림')을 `git revert`하면 돌아온다. 돌아온 화면은 옛것이므로(그 뒤 '#go1로 회차 바로 열기'를 고침) 활동 44개와 `class.html`을 모두 다시 빌드한다. 공개 상태에서는 되돌리지 않는다.
- 짜임: 첫 화면 `index.html`, 활동 `project/이름/index.html`, 수업 계획·활동지 `project/이름/class.html`.
- **빌드 결과물(index.html, class.html)은 직접 고치지 않는다.** 원본은 `_build/`.
  - 활동: `NODE_PATH=<three가 있는 node_modules> python3 -B _build/이름/build.py <esbuild>` (`three` 0.188)
  - 수업 계획·활동지: `python3 -B _build/lesson/lesson.py 이름` (자료 `_build/이름/class.json`)
    - 회차마다 두 갈래: `g` = 키트 없이 하는 **수업용**(기본 화면), 나머지 = **만들기 연계용**(`class.html#1m`). `kit`는 키트를 쓸 때, `easy`는 더 쉽게 하는 방법. 만들기는 어렵지 않게, 키트는 1인당 1만 원 이내로.
  - 첫 화면: `python3 -B _build/site/site.py` (월별 주제표와 완성한 활동 목록)
- 공통 틀 `_build/board3d/`(eng.js·board.css·page.html·mk.py), 모형 도우미 `_build/seodang3d/things.js`·`_build/escape3d/*_parts.js`는 hong_teacher 저장소에서 가져온 복사본.
- **새 초등 활동은 `_build/lesson/el.js`의 `course({...})`를 쓴다**(첫 화면·회차·만들기·마침 공통). 폴더에 `acts.js`(회차 함수 `f(fin)` → `{g, start, step, demo}`, `demo()`는 검사 때 다음에 누를 단추를 알려 줌), `craft.js`(`MK`), `main.js`, `theme.css`(색·글꼴·창 자리), `page.json`, `lines.json`, `class.json`. 본보기: `matter`, `color`, `energy`.
  - 예상하고 확인하는 활동은 `el.js`의 `quest(K, 문제, 동작)`: 보기형 `{t,p,o,a,rt,rp}`과 막대 맞추기형 `{t,p,b,s:[[왼쪽 글,오른쪽 글,처음값,정답값,칸]],rt,rp}`. 우주 모형(지구, 달, 별자리)은 `_build/lesson/globe.js`, 행성은 `_build/planet/acts.js`의 `planet(이름, 크기)`.
- 유아 활동 공통 화면은 `_build/lesson/kit.js`(화면 글 = `lines.json`의 말, 모두 소리로 읽어 줌). 초등 활동 화면: `ui.js`(글·단추·생각 문제), `craft.js`(만들기 순서 네 단계). 모형은 점 수를 적게(전체 100만 개 아래) — 많으면 태블릿이 멈춘다.
- 유아용은 글을 줄이고 그림·목소리·큰 단추로. 줄바꿈은 자연스럽게, 단추는 적게, 활동마다 디자인과 글꼴을 다르게.
- 맨 아래에는 "만든 사람: 초등교사 홍지희"만 쓴다. 비밀번호 글자는 저장소 어디에도 적지 않는다.

- 유아 활동은 `_build/lesson/tot.js`(진행 틀)와 `tot.css`(모양), `tk.js`(모형 도우미)를 함께 쓴다. 활동 폴더의 `acts.js`에 장면·단계·만들기, `main.js`에 그림 단추를 두고, 화면 말은 두 파일 안의 L`...`로만 적는다(빌드가 여기서만 모음). 창 자리는 `page.json`의 `LAY`(bottom, side).
- `class.html`의 '수업 화면 열기'(`_build/lesson/run.js`, `run.css`)는 보고 있는 회차의 흐름표를 읽어 단계별 할 일과 남은 시간을 크게 보여 준다. 흐름은 `class.json`의 `flow`만 고치면 함께 바뀐다. 다음 단계로 저절로 넘어가지 않는다(선생님이 넘김).

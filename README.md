# 미니 상장 시안 생성기 (mini-cert-studio)

뉴랑마켓 미니 자석 상장(54×78mm) 시안을 실물 크기 기준으로 만들고 고해상도 PNG로 저장하는 웹 도구.

- 라이브: https://newrangx.github.io/mini-cert-studio/
- 좌표 단위: pt (viewBox 153.07×221.1 = 54×78mm) → 화면 글자 크기 = 실물 pt
- `assets/frame-classic.svg` 원본을 `frame-classic.png`(1838×2654)로 뽑아 캔버스에 얹음
- `assets/emblem-gold.png`: 샘플 상장 SVG에서 분리한 금색 ‘상’ 메달(투명 배경)
- `assets/stamp-sample.png`: 샘플 상장의 붉은 직인

## 테두리 추가·교체
지금은 기본 테두리(`classic`)로 고정하고 선택 UI(`#grpFrame`)는 숨겨 둔다. 테두리 종류를 늘릴 때는 `app.js`의 `FRAMES` 레지스트리에 항목을 추가하고 `<select id="frameSel">`에 `<option>`을 붙인 뒤, `FRAME_OPTIONS_UI = true`로 켠다. 새 테두리는 viewBox `0 0 153.07 221.1`의 SVG를 PNG로 뽑아 `assets/`에 넣는다(캔버스 저장 시 오염 방지).

## 도장
크기 20pt · 진하기 100% 고정(옵션 없음, `STAMP` 상수). 도장 스튜디오(https://newrangx.github.io/stamp-studio/)에서 “미니 상장에 넣기”를 누르면 같은 오리진의 `localStorage['nr_stamp_last_png']`에 저장되고, 이 화면의 ‘도장 스튜디오에서 최근 도장 불러오기’로 적용된다.

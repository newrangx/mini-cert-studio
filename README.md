# 미니 상장 시안 생성기 (mini-cert-studio)

뉴랑마켓 미니 자석 상장(54×78mm) 시안을 실물 크기 기준으로 만들고 고해상도 PNG로 저장하는 웹 도구.

- 라이브: https://newrangx.github.io/mini-cert-studio/
- 좌표 단위: pt (viewBox 153.07×221.1 = 54×78mm) → 화면 글자 크기 = 실물 pt
- 일반 상장형 단일 모드 (템플릿 선택 없음). 기본 테마 라이트(우측 상단 토글로 다크 전환).
- `assets/frame-classic.svg` 원본을 `frame-classic.png`(1838×2654)로 뽑아 캔버스에 얹음
- `assets/emblem-gold.png`: 원본 샘플 상장 SVG에서 분리한 금색 ‘상’ 메달(투명 배경) — 항상 고정 표시(ON/OFF 없음)
- `assets/stamp-default.svg`: 원본 샘플 상장 SVG의 붉은 직인(`#cf0e19`) 경로 19개를 그대로 추출한 기본 직인(투명 배경, viewBox `112.85 176.54 19.87 19.87`). 미리보기·PNG 저장 모두에서 항상 같은 위치(`cx 122.785, cy 186.475, 19.87pt`)에 고정 표시된다.
- 직인 관련 UI는 패널 맨 아래 ‘직인’ 그룹의 **‘직인 직접 넣기’**(file input) 하나뿐이다. 이미지를 넣으면 도장 자리에 비율 유지(contain)로 대체되고, 넣었을 때만 ‘기본 도장으로 되돌리기’ 텍스트 버튼이 나타난다. 도장 스튜디오 불러오기·사이트 열기·샘플 넣기·ON/OFF 토글·크기/진하기 조절 없음.
- 폰트 선택은 패널 맨 위. 목록: Noto Serif KR(기본) · 고운바탕 · 송명 · Pretendard · 주아 · 개구 · 나눔펜 (마루부리·나눔명조·고운돋움·동글 제거).
- 본문(상장 내용)은 모든 폰트에서 더 굵게: `ROLE.body = 700`. 700 weight가 실제 있는 서체는 그 weight로, 단일 weight 서체(송명·주아·나눔펜)는 같은 색 외곽선(`strokeText`)으로 살짝 굵게 그린다.
- 상장번호를 끄면 빈 자리가 남지 않도록 상장명(-4.2pt)·수상자(-2.8pt)·내용(-1.8pt)을 조금씩 위로 당긴다(`CERTNO_SHIFT`).
- 날짜는 달력 피커 버튼(`#dateBtn` → `input[type=date]#datePick.showPicker()`)으로 고르고, `YYYY년 M월 D일` 형식으로 상장에 반영한다.
- 고해상도 PNG 저장은 600dpi(1276×1843px) 고정 — DPI 선택 UI 없음. 버튼 줄은 `고해상도 PNG 저장` + `실물 크기 54×78mm로 보기` 두 개(주문 복사용 텍스트 복사 버튼·수여처 로고 업로드 없음).
  모바일(≤940px)에서는 `display:contents`+`order`로 미리보기 → 편집 패널 → 저장·실물 크기 버튼 순으로 배치해 두 버튼이 맨 아래에 온다.
- 수여처는 텍스트만 들어간다(로고 이미지 업로드 없음).
- 입력창 폰트는 상장명·수상자 이름 포함 모두 동일한 기본 크기·굵기(`.inp`), 설명(`.hint`)은 font-weight 300.
- 중앙 배경 로고는 `<details class="grp fold">` 접기/펼치기 섹션, 기본 접힘.

## 테두리 추가·교체
지금은 기본 테두리(`classic`)로 고정하고 선택 UI(`#grpFrame`)는 숨겨 둔다. 테두리 종류를 늘릴 때는 `app.js`의 `FRAMES` 레지스트리에 항목을 추가하고 `<select id="frameSel">`에 `<option>`을 붙인 뒤, `FRAME_OPTIONS_UI = true`로 켠다. 새 테두리는 viewBox `0 0 153.07 221.1`의 SVG를 PNG로 뽑아 `assets/`에 넣는다(캔버스 저장 시 오염 방지).

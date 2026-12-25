/* 미니 상장 시안 생성기 — 54×78mm (153.07×221.1pt) 캔버스 렌더러
 * 좌표 단위는 pt(1/72in). viewBox 153.07×221.1 = 54×78mm.
 * 테두리(프레임)는 FRAMES 레지스트리에 등록만 하면 추가·교체된다.
 */
(() => {
  'use strict';

  const W = 153.07, H = 221.1;
  const CX = W / 2;                       // 76.535
  const $ = (id) => document.getElementById(id);

  /* ────────── 폰트 레지스트리 (모두 상업용 무료) ────────── */
  const FONTS = [
    { id:'notoserif',    label:'명조 · Noto Serif KR (기본, 산돌명조네오 대체)', family:"'Noto Serif KR'", weights:[400,500,600,700,900], mul:1,    titleMul:1 },
    { id:'gowunbatang',  label:'명조 · 고운바탕',                                 family:"'Gowun Batang'", weights:[400,700], mul:1, titleMul:1 },
    { id:'songmyung',    label:'명조 · 송명 (제목에 힘 있는 명조)',               family:"'Song Myung'", weights:[400], single:true, mul:1.02, titleMul:1.04 },
    { id:'pretendard',   label:'고딕 · Pretendard (모던)',                        family:"Pretendard", weights:[400,500,600,700,800,900], mul:1, titleMul:1 },
    { id:'jua',          label:'귀여운 · 주아 (둥근)',                            family:"Jua", weights:[400], single:true, mul:1.0,  titleMul:1 },
    { id:'gaegu',        label:'손글씨 · 개구',                                   family:"Gaegu", weights:[400,700], mul:1.22, titleMul:1.22, bodyMul:1.26 },
    { id:'nanumpen',     label:'손글씨 · 나눔펜',                                 family:"'Nanum Pen Script'", weights:[400], single:true, mul:1.36, titleMul:1.3, bodyMul:1.44 },
  ];
  const FONT = (id) => FONTS.find(f => f.id === id) || FONTS[0];

  /* 역할별 굵기 — 본문은 실제 로드되는 더 굵은 weight(700)로 */
  const ROLE = { title:900, name:700, body:700, date:600, issuer:700, certNo:700 };

  function faceSpec(f, weight) {
    if (f.single) return { fam: f.family, weight: 400 };
    return { fam: f.family, weight };
  }

  /* ────────── 테두리(프레임) 레지스트리 ──────────
   * 새 테두리 추가: assets/frame-*.svg 를 넣고 아래에 한 줄 추가 →
   * #frameSel <option> 을 붙인다. 좌표계는 viewBox 0 0 153.07 221.1(pt).
   */
  const FRAMES = {
    // 원본 SVG: assets/frame-classic.svg → 캔버스 저장용 PNG(1838×2654)로 뽑아 둠.
    // 새 테두리를 SVG로 넣을 때는 PNG로 렌더해서 src에 걸면 캔버스 저장이 막히지 않는다.
    classic: { label:'클래식 골드 (샘플 원본)', src:'assets/frame-classic.png' },
    simple:  { label:'심플 라인 (내장)',        data: simpleFrameSvg() },
  };
  // 테두리 선택 UI(#grpFrame) 노출 여부. 지금은 기본 'classic' 고정.
  // 테두리 종류를 늘려 선택하게 할 때 true로 바꾸면 된다.
  const FRAME_OPTIONS_UI = false;
  const DEFAULT_FRAME = 'classic';
  function simpleFrameSvg() {
    const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 153.07 221.1">
<rect width="153.07" height="221.1" fill="#fff"/>
<rect x="8" y="8" width="137.07" height="205.1" fill="none" stroke="#B08A4A" stroke-width="1.1"/>
<rect x="11.4" y="11.4" width="130.27" height="198.3" fill="none" stroke="#B08A4A" stroke-width="0.35"/>
<path d="M8 24V8h16M129.07 8h16v16M145.07 197.1v16h-16M24 213.1H8v-16" fill="none" stroke="#8A6528" stroke-width="1.6"/>
<circle cx="8" cy="8" r="1.5" fill="#B08A4A"/><circle cx="145.07" cy="8" r="1.5" fill="#B08A4A"/>
<circle cx="145.07" cy="213.1" r="1.5" fill="#B08A4A"/><circle cx="8" cy="213.1" r="1.5" fill="#B08A4A"/>
</svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  }

  /* ────────── 레이아웃 좌표 (pt) ────────── */
  const L = {
    certNo: { x:23.1, y:28.62, size:7 },
    title:  { cx:CX, y:54.88, size:17, maxW:116 },
    name:   { right:133, y:77.21, size:12, lsEm:0.3, maxW:76 },
    body:   { cx:CX, midY:120.5, size:11, lh:1.2, maxW:118, maxLines:5 },
    date:   { cx:CX, y:167.75, size:10, lsEm:0.05, maxW:118 },
    issuer: { y:189.98, size:11 },
    badge:  { x:20.5, y:171.5, w:31, h:30 },
  };
  // 도장은 원본 샘플 SVG에서 그대로 추출한 붉은 직인(#cf0e19, 투명 배경)을
  // 원본 좌표(bbox 112.85,176.54 / 19.87×19.87pt) 그대로 고정한다.
  const STAMP = { cx:122.785, cy:186.475, size:19.87 };
  // 상장번호를 끄면 빈 자리가 남지 않도록 상장명·수상자·내용을 각각 조금씩 위로 올린다.
  const CERTNO_SHIFT = { title:-4.2, name:-2.8, body:-1.8 };

  /* ────────── 상태 ────────── */
  const state = {
    frame: DEFAULT_FRAME,
    certNoOn: true, certNo: '제28-5호',
    title: '미니 상장',
    recipient: '홍길동',
    body: '위 사람은 치명적인\n매력으로 모두의 가슴에\n강렬한 인상을 남겼기에\n이 상장을 드립니다.',
    bodySize: 11,
    date: fmtToday(),
    issuer: '뉴랑마켓',
    font: 'notoserif',
    bgOpacity: 0.12,
    actualSize: false,
  };
  const imgs = { bgLogo:null, issuerLogo:null, stamp:null }; // stamp: 사용자가 ‘직인 직접 넣기’로 넣은 이미지

  function fmtToday() {
    const d = new Date();
    return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;
  }
  function isoOf(d) {
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }
  function koreanDate(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return '';
    return `${+m[1]}년 ${+m[2]}월 ${+m[3]}일`;
  }

  /* ────────── 이미지 자산 ────────── */
  const assets = { emblem:null, stamp:null, frames:{} };
  function loadAsset(url) {
    return new Promise((res) => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = () => res(null);
      im.src = url;
    });
  }
  async function initAssets() {
    assets.emblem = await loadAsset('assets/emblem-gold.png');
    assets.stamp = await loadAsset('assets/stamp-default.svg');
    for (const [k, f] of Object.entries(FRAMES)) {
      assets.frames[k] = await loadAsset(f.src || f.data);
    }
    render();
  }

  const canvas = $('cert'), ctx = canvas.getContext('2d');
  const hold = $('canvasHold');

  /* ────────── 텍스트 유틸 ────────── */
  function setFont(c, f, size, weight) {
    const s = faceSpec(f, weight);
    c.font = `${s.weight} ${size}px ${s.fam}`;
  }
  function measure(c, text, ls) {
    c.letterSpacing = (ls || 0) + 'px';
    const w = c.measureText(text).width - (ls || 0);
    return w;
  }
  function drawLine(c, text, x, y, { align = 'center', ls = 0, embolden = false } = {}) {
    c.letterSpacing = ls + 'px';
    c.textAlign = 'left';
    c.textBaseline = 'alphabetic';
    const w = c.measureText(text).width - ls;
    let sx = x;
    if (align === 'center') sx = x - w / 2;
    else if (align === 'right') sx = x - w;
    c.fillText(text, sx, y);
    if (embolden) c.strokeText(text, sx, y);  // 단일 weight 서체용 살짝 굵게
    c.letterSpacing = '0px';
    return w;
  }
  /* 한 줄: 최대 폭에 맞게 자동 축소 */
  function fitSize(c, f, text, size, weight, lsEm, maxW) {
    setFont(c, f, size, weight);
    let ls = size * lsEm;
    let w = measure(c, text, ls);
    let s = size;
    if (w > maxW && w > 0) { s = size * maxW / w; ls = s * lsEm; }
    return { size: s, ls: ls, w: Math.min(w, maxW) };
  }

  /* ────────── 렌더 ────────── */
  function draw(c, s) {
    c.save();
    c.scale(s, s);
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';

    const fr = assets.frames[state.frame];
    if (fr && fr.complete && fr.naturalWidth) c.drawImage(fr, 0, 0, W, H);

    const f = FONT(state.font);
    drawClassic(c, f);

    // 금색 '상' 배지 — 원본 샘플과 같은 기본 고정
    if (assets.emblem) {
      c.drawImage(assets.emblem, L.badge.x, L.badge.y, L.badge.w, L.badge.h);
    }
    // 도장 — 기본 직인 고정 표시
    if (assets.stamp) drawStamp(c);
    c.restore();
  }

  function drawClassic(c, f) {
    const ink = '#0a0505';
    const certShown = state.certNoOn && state.certNo.trim().length > 0;
    const shift = certShown ? { title:0, name:0, body:0 } : CERTNO_SHIFT;
    c.fillStyle = ink;

    // 중앙 배경 로고 (워터마크)
    if (imgs.bgLogo && state.bgOpacity > 0) {
      c.save(); c.globalAlpha = state.bgOpacity;
      const bx = CX - 43, by = 119 - 37, bw = 86, bh = 74; // 86×74pt 영역 안에 contain
      drawContain(c, imgs.bgLogo, bx, by, bw, bh);
      c.restore();
    }

    // 상장번호
    if (certShown) {
      c.fillStyle = '#070102';
      let sz = L.certNo.size * f.mul;
      setFont(c, f, sz, ROLE.certNo);
      drawLine(c, state.certNo.trim(), L.certNo.x, L.certNo.y, { align:'left', ls: -0.01 * sz });
      c.fillStyle = ink;
    }

    // 상장명
    {
      const sz0 = L.title.size * f.titleMul;
      const fit = fitSize(c, f, state.title, sz0, ROLE.title, 0.01, L.title.maxW);
      setFont(c, f, fit.size, ROLE.title);
      c.fillStyle = '#070102';
      drawLine(c, state.title, L.title.cx, L.title.y + shift.title, { align:'center', ls: fit.ls });
    }

    // 수상자 (오른쪽 정렬)
    {
      const sz0 = L.name.size * f.mul;
      const lsEm = L.name.lsEm;
      const fit = fitSize(c, f, state.recipient, sz0, ROLE.name, lsEm, L.name.maxW);
      setFont(c, f, fit.size, ROLE.name);
      c.fillStyle = '#040000';
      drawLine(c, state.recipient, L.name.right, L.name.y + shift.name, { align:'right', ls: fit.ls });
    }

    // 상장 내용
    {
      const mul = f.bodyMul || f.mul;
      const sz = state.bodySize * mul;
      setFont(c, f, sz, ROLE.body);
      c.fillStyle = '#070102';
      // 본문은 모든 폰트에서 더 굵게 — 700 weight가 실제로 있는 서체는 그 weight,
      // 단일 weight 서체(송명·주아·나눔펜)는 같은 색 외곽선으로 살짝 굵게 그린다.
      const embolden = faceSpec(f, ROLE.body).weight < 700;
      if (embolden) {
        c.lineJoin = 'round';
        c.lineWidth = Math.max(0.16, sz * 0.03);
        c.strokeStyle = '#070102';
      }
      const lines = state.body.replace(/\r/g, '').split('\n').map(t => t.trim()).filter((t, i, a) => t.length > 0 || (i > 0 && i < a.length - 1));
      const lh = state.bodySize * L.body.lh;
      const n = lines.length;
      const firstY = (L.body.midY + shift.body) - (n - 1) * lh / 2 + state.bodySize * 0.34;
      lines.forEach((ln, i) => {
        drawLine(c, ln, L.body.cx, firstY + i * lh, { align:'center', ls: 0, embolden });
      });
      if (embolden) c.lineWidth = 1;
    }

    // 날짜
    {
      const sz = L.date.size * f.mul;
      setFont(c, f, sz, ROLE.date);
      c.fillStyle = '#040000';
      drawLine(c, state.date, L.date.cx, L.date.y, { align:'center', ls: sz * L.date.lsEm });
    }

    drawIssuer(c, f, L.issuer);
  }

  /* 하단 수여처 — 금색 '상' 배지 오른쪽 ~ 도장 왼쪽 사이 구간의 가운데에 놓는다.
   * 그 폭을 넘으면 글자만 축소한다. */
  function drawIssuer(c, f, pos) {
    const text = state.issuer.trim();
    if (!text && !imgs.issuerLogo) return;
    const M = 22; // 좌우 기본 여백
    const stampLeft = assets.stamp ? STAMP.cx - STAMP.size / 2 - 2.5 : null;
    const left = L.badge.x + L.badge.w + 2.5;
    const right = Math.min(W - M, stampLeft == null ? W - M : stampLeft);
    const avail = Math.max(20, right - left);
    const cx = (left + right) / 2;

    let sz = pos.size * f.mul;
    const lsEm = -0.03;
    setFont(c, f, sz, ROLE.issuer);
    let tw = text ? measure(c, text, sz * lsEm) : 0;
    let lgo = imgs.issuerLogo;
    let lh = lgo ? sz : 0, lw = lgo ? lh * (lgo.naturalWidth / lgo.naturalHeight) : 0;
    const gap = lgo && text ? sz * 0.28 : 0;
    let total = tw + gap + lw;
    if (total > avail && total > 0) {
      const k = avail / total;
      sz *= k; tw *= k; lh *= k; lw *= k;
      const g2 = gap * k;
      total = tw + g2 + lw;
      setFont(c, f, sz, ROLE.issuer);
      const x0 = cx - total / 2;
      c.fillStyle = '#050000';
      if (lgo) c.drawImage(lgo, x0, pos.y - lh * 0.82, lw, lh);
      if (text) drawLine(c, text, x0 + lw + g2, pos.y, { align:'left', ls: sz * lsEm });
      return;
    }
    const x0 = cx - total / 2;
    c.fillStyle = '#050000';
    if (lgo) c.drawImage(lgo, x0, pos.y - lh * 0.82, lw, lh);
    if (text) drawLine(c, text, lgo ? x0 + lw + gap : cx, pos.y, { align: lgo ? 'left' : 'center', ls: sz * lsEm });
  }

  function drawStamp(c) {
    const sz = STAMP.size;
    const x0 = STAMP.cx - sz / 2, y0 = STAMP.cy - sz / 2;
    if (imgs.stamp) {
      // 직접 넣은 직인: 도장 자리(정사각형) 안에 비율 유지(contain)
      const im = imgs.stamp;
      const k = Math.min(sz / im.naturalWidth, sz / im.naturalHeight);
      const dw = im.naturalWidth * k, dh = im.naturalHeight * k;
      c.save();
      c.globalCompositeOperation = 'multiply'; // 흰 배경 JPG도 인주만 남김
      c.drawImage(im, x0 + (sz - dw) / 2, y0 + (sz - dh) / 2, dw, dh);
      c.restore();
      return;
    }
    if (assets.stamp) c.drawImage(assets.stamp, x0, y0, sz, sz);
  }

  function drawContain(c, im, bx, by, bw, bh) {
    const k = Math.min(bw / im.naturalWidth, bh / im.naturalHeight);
    const dw = im.naturalWidth * k, dh = im.naturalHeight * k;
    c.drawImage(im, bx + (bw - dw) / 2, by + (bh - dh) / 2, dw, dh);
  }

  /* ────────── 캔버스 크기 & 그리기 ────────── */
  function render() {
    let cssW;
    if (state.actualSize) cssW = (54 / 25.4) * 96;              // 204.1px = 54mm
    else cssW = Math.min(470, Math.max(220, hold.clientWidth - 34));
    const cssH = cssW * H / W;
    canvas.style.width = cssW + 'px';
    canvas.style.height = cssH + 'px';
    const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
    const pw = Math.round(cssW * dpr), ph = Math.round(cssW * H / W * dpr);
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    draw(ctx, pw / W);
    updateStats();
    updateOrderText();
  }

  /* ────────── 본문 안내 문구 ────────── */
  function updateStats() {
    const f = FONT(state.font);
    const st = $('bodyStat');
    if (!$('grpBody') || $('grpBody').hidden) { st.textContent = ''; return; }
    const mul = f.bodyMul || f.mul;
    const sz = state.bodySize * mul;
    setFont(ctx, f, sz, ROLE.body);
    const lines = state.body.replace(/\r/g, '').split('\n');
    let maxW = 0, maxLen = 0;
    lines.forEach(ln => {
      const w = measure(ctx, ln, 0);
      if (w > maxW) maxW = w;
      if (ln.length > maxLen) maxLen = ln.length;
    });
    const n = lines.filter(l => l.trim()).length;
    const parts = [`${n}줄`, `가장 긴 줄 ${maxLen}자 (≈${Math.round(maxW)}pt)`];
    let cls = 'hint', tail = '적정';
    if (n > L.body.maxLines) { cls = 'hint bad'; tail = `줄 수 초과 — ${L.body.maxLines}줄까지 권장`; }
    else if (maxW > L.body.maxW) { cls = 'hint warn'; tail = `한 줄 폭 초과 — ${Math.round(L.body.maxW)}pt 안쪽으로 줄이거나 크기를 낮추세요`; }
    else { cls = 'hint ok'; tail = '적정'; }
    st.className = cls;
    st.textContent = parts.join(' · ') + ' — ' + tail;
  }

  /* ────────── 주문 복사용 텍스트 ────────── */
  function orderText() {
    const f = FONT(state.font);
    const lines = [];
    lines.push('[미니 자석 상장 시안 주문]');
    lines.push('· 템플릿: 일반 상장형');
    lines.push(`· 테두리: ${FRAMES[state.frame].label}`);
    if (state.certNoOn && state.certNo.trim()) lines.push(`· 상장번호: ${state.certNo.trim()}`);
    lines.push(`· 상장명: ${state.title.trim()}`);
    lines.push(`· 수상자: ${state.recipient.trim()}`);
    lines.push(`· 내용: ${state.body.split('\n').map(s => s.trim()).filter(Boolean).join(' / ')}`);
    lines.push(`· 날짜: ${state.date.trim()}`);
    lines.push(`· 수여처: ${state.issuer.trim()}${imgs.issuerLogo ? ' (+로고)' : ''}`);
    lines.push("· 금색 '상' 배지: 기본 포함");
    lines.push(`· 도장: ${imgs.stamp ? '직인 직접 첨부' : '기본 직인(원본 SVG)'}`);
    lines.push(`· 폰트: ${f.label.split(' (')[0]} · 본문 ${state.bodySize}pt`);
    return lines.join('\n');
  }
  function updateOrderText() { $('orderPrev').textContent = orderText(); }

  /* ────────── 폰트 로딩 ────────── */
  const loadedFonts = new Set();
  async function ensureFont(f, text) {
    const key = f.id;
    if (loadedFonts.has(key)) return;
    loadedFonts.add(key);
    const jobs = [];
    for (const w of f.weights) jobs.push(document.fonts.load(`${w} 20px ${f.family}`, text));
    try {
      await Promise.all(jobs);
      await document.fonts.ready;
    } catch (e) { /* 폰트 실패해도 기본 글꼴로 그린다 */ }
    render();
  }
  function fontSampleText() {
    return [state.title, state.recipient, state.body, state.date, state.issuer, state.certNo, '가나다라마바사아자차카타파하0123456789'].join(' ');
  }
  function refreshFont() {
    const f = FONT(state.font);
    ensureFont(f, fontSampleText());
  }
  function loadGoogleFontsCss() { /* <link> 로 미리 선언됨 */ }

  /* ────────── 이미지 파일 ────────── */
  function readImage(file) {
    return new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => {
        const im = new Image();
        im.onload = () => res(im);
        im.onerror = rej;
        im.src = r.result;
      };
      r.onerror = rej;
      r.readAsDataURL(file);
    });
  }

  /* ────────── UI 배선 ────────── */
  function bind() {
    // 테두리: 옵션 UI는 기본 숨김(FRAME_OPTIONS_UI=false). 켤 때만 선택값을 쓴다.
    $('grpFrame').hidden = !FRAME_OPTIONS_UI;
    if (!FRAME_OPTIONS_UI) { state.frame = DEFAULT_FRAME; $('frameSel').value = DEFAULT_FRAME; }
    $('frameSel').addEventListener('change', e => { if (FRAME_OPTIONS_UI) { state.frame = e.target.value; render(); } });

    const txt = (id, key, onAny) => $(id).addEventListener('input', e => { state[key] = e.target.value; onAny && onAny(); render(); });
    txt('certNo', 'certNo');
    txt('title', 'title');
    txt('recipient', 'recipient');
    txt('body', 'body');
    txt('issuer', 'issuer');

    // 날짜 — 달력 피커 버튼으로 고른다(직접 입력 없음). 고른 날짜는 ‘YYYY년 M월 D일’로 반영.
    const dp = $('datePick');
    dp.value = isoOf(new Date());
    $('dateLabel').textContent = state.date;
    $('dateBtn').addEventListener('click', () => {
      try {
        if (typeof dp.showPicker === 'function') dp.showPicker();
        else { dp.focus(); dp.click(); }
      } catch (_) { try { dp.focus(); } catch (e) {} }
    });
    dp.addEventListener('change', () => {
      const k = koreanDate(dp.value);
      if (!k) return;
      state.date = k;
      $('dateLabel').textContent = k;
      render();
    });

    $('certNoOn').addEventListener('change', e => { state.certNoOn = e.target.checked; $('certNo').disabled = !e.target.checked; render(); });

    $('bodySize').addEventListener('input', e => { state.bodySize = parseFloat(e.target.value); $('bodySizeVal').textContent = state.bodySize + 'pt'; render(); });

    $('bgOpacity').addEventListener('input', e => { state.bgOpacity = +e.target.value / 100; $('bgOpacityVal').textContent = e.target.value + '%'; render(); });

    $('bgLogo').addEventListener('change', async e => {
      const file = e.target.files[0]; if (!file) return;
      try {
        imgs.bgLogo = await readImage(file);
        $('bgLogoName').textContent = file.name; $('bgLogoClear').hidden = false;
        render();
      } catch (_) { toast('이미지를 읽지 못했습니다.'); }
      e.target.value = '';
    });
    $('bgLogoClear').addEventListener('click', () => { imgs.bgLogo = null; $('bgLogoName').textContent = '없음'; $('bgLogoClear').hidden = true; render(); });

    $('issuerLogo').addEventListener('change', async e => {
      const file = e.target.files[0]; if (!file) return;
      try {
        imgs.issuerLogo = await readImage(file);
        $('issuerLogoName').textContent = file.name; $('issuerLogoClear').hidden = false;
        render();
      } catch (_) { toast('이미지를 읽지 못했습니다.'); }
      e.target.value = '';
    });
    $('issuerLogoClear').addEventListener('click', () => { imgs.issuerLogo = null; $('issuerLogoName').textContent = '없음'; $('issuerLogoClear').hidden = true; render(); });

    // 직인 직접 넣기 (기본 직인은 원본 SVG로 고정, 넣은 이미지가 있으면 그 이미지로 대체)
    $('stampFile').addEventListener('change', async e => {
      const file = e.target.files[0]; if (!file) return;
      try {
        imgs.stamp = await readImage(file);
        $('stampName').textContent = file.name;
        $('stampReset').hidden = false;
        render();
      } catch (_) { toast('이미지를 읽지 못했습니다.'); }
      e.target.value = '';
    });
    $('stampReset').addEventListener('click', () => {
      imgs.stamp = null;
      $('stampName').textContent = '기본 직인';
      $('stampReset').hidden = true;
      render();
    });

    // 폰트
    const sel = $('fontSel');
    FONTS.forEach(f => { const o = document.createElement('option'); o.value = f.id; o.textContent = f.label; sel.appendChild(o); });
    sel.value = state.font;
    sel.addEventListener('change', e => { state.font = e.target.value; refreshFont(); render(); });

    // 실물 크기
    $('actualBtn').addEventListener('click', () => {
      state.actualSize = !state.actualSize;
      $('actualBtn').textContent = state.actualSize ? '화면 크기로 보기' : '실물 크기 54×78mm로 보기';
      $('mmNote').hidden = !state.actualSize;
      $('stageSize').textContent = state.actualSize ? '실물 54×78mm' : '화면 약 470px 폭 · 비율 54×78mm';
      render();
    });

    // 저장 & 복사
    $('savePng').addEventListener('click', savePng);
    $('copyOrder').addEventListener('click', async () => {
      const t = orderText();
      try { await navigator.clipboard.writeText(t); toast('주문 복사용 텍스트를 복사했습니다.'); }
      catch (_) {
        const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); toast('주문 복사용 텍스트를 복사했습니다.'); } catch (e) { toast('복사에 실패했습니다.'); }
        ta.remove();
      }
    });

    // 테마
    $('themeBtn').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('nr_theme', next); } catch (_) {}
    });

    window.addEventListener('resize', () => { clearTimeout(bind._t); bind._t = setTimeout(render, 120); });
  }

  /* ────────── PNG 저장 ────────── */
  const EXPORT_DPI = 600;   // 고해상도 PNG 저장은 600dpi 고정(선택 UI 없음)
  function savePng() {
    const dpi = EXPORT_DPI;
    const pxW = Math.round(54 / 25.4 * dpi);
    const pxH = Math.round(78 / 25.4 * dpi);
    const off = document.createElement('canvas');
    off.width = pxW; off.height = pxH;
    const oc = off.getContext('2d');
    draw(oc, pxW / W);
    off.toBlob(blob => {
      if (!blob) { toast('저장에 실패했습니다.'); return; }
      const a = document.createElement('a');
      const name = (state.recipient.trim() || '시안').replace(/[\\/:*?"<>|]/g, '');
      a.download = `미니상장_${name}_${dpi}dpi.png`;
      a.href = URL.createObjectURL(blob);
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast(`PNG 저장 — ${pxW}×${pxH}px (${dpi}dpi)`);
    }, 'image/png');
  }

  /* ────────── 토스트 ────────── */
  let toastT = null;
  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ────────── 시작 ────────── */
  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem('nr_theme'); } catch (_) {}
    // 기본 테마는 라이트 — 직접 다크로 바꾼 기록이 있을 때만 다크
    document.documentElement.dataset.theme = saved === 'dark' ? 'dark' : 'light';
  }

  initTheme();
  bind();
  refreshFont();
  document.fonts.ready.then(render);
  initAssets();
  render();
})();

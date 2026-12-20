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
    { id:'maruburi',     label:'명조 · 마루부리 (네이버 무료)',                   family:"'MaruBuri'", kind:'maru', weights:[400], mul:1.0,  titleMul:1 },
    { id:'nanummyeongjo',label:'명조 · 나눔명조',                                 family:"'Nanum Myeongjo'", weights:[400,700,800], mul:1, titleMul:1 },
    { id:'gowunbatang',  label:'명조 · 고운바탕',                                 family:"'Gowun Batang'", weights:[400,700], mul:1, titleMul:1 },
    { id:'songmyung',    label:'명조 · 송명 (제목에 힘 있는 명조)',               family:"'Song Myung'", weights:[400], single:true, mul:1.02, titleMul:1.04 },
    { id:'pretendard',   label:'고딕 · Pretendard (모던)',                        family:"Pretendard", weights:[400,500,600,700,800,900], mul:1, titleMul:1 },
    { id:'gowundodum',   label:'고딕 · 고운돋움 (부드러운 고딕)',                 family:"'Gowun Dodum'", weights:[400], single:true, mul:1.02, titleMul:1 },
    { id:'jua',          label:'귀여운 · 주아 (둥근)',                            family:"Jua", weights:[400], single:true, mul:1.0,  titleMul:1 },
    { id:'gaegu',        label:'손글씨 · 개구',                                   family:"Gaegu", weights:[400,700], mul:1.22, titleMul:1.22, bodyMul:1.26 },
    { id:'nanumpen',     label:'손글씨 · 나눔펜',                                 family:"'Nanum Pen Script'", weights:[400], single:true, mul:1.36, titleMul:1.3, bodyMul:1.44 },
    { id:'dongle',       label:'귀여운 · 동글',                                   family:"Dongle", weights:[400,700], mul:1.2, titleMul:1.16, bodyMul:1.22 },
  ];
  const FONT = (id) => FONTS.find(f => f.id === id) || FONTS[0];

  /* 역할별 굵기 */
  const ROLE = { title:900, name:700, body:500, date:600, issuer:700, certNo:700 };

  function faceSpec(f, weight) {
    if (f.kind === 'maru') {
      const fam = weight >= 600 ? "'MaruBuriBold'" : "'MaruBuri'";
      return { fam, weight: 400 };
    }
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
  const LI = { // 이미지 중심형
    title:  { cx:CX, y:44.5, size:19, maxW:116 },
    name:   { cx:CX, y:63.5, size:13, lsEm:0.22, maxW:116 },
    hero:   { x:24, y:71.5, w:105.07, h:86.5 },
    date:   { cx:CX, y:172.5, size:10, lsEm:0.05, maxW:104 },
    issuer: { y:194.5, size:11 },
    badge:  { x:21, y:176.5, w:27, h:26.1 },
  };
  // 도장은 크기·진하기 옵션 없이 이 기본값으로 고정한다.
  const STAMP = { cx:122.8, cy:186.6, size:20, opacity:1 };

  /* ────────── 상태 ────────── */
  const state = {
    template: 'classic',
    frame: DEFAULT_FRAME,
    certNoOn: true, certNo: '제28-5호',
    title: '미니 상장',
    recipient: '홍길동',
    body: '위 사람은 치명적인\n매력으로 모두의 가슴에\n강렬한 인상을 남겼기에\n이 상장을 드립니다.',
    bodySize: 11,
    date: fmtToday(),
    issuer: '뉴랑마켓',
    badgeOn: true,
    font: 'notoserif',
    bgOpacity: 0.12,
    heroZoom: 1, heroPos: 0, heroRadius: 6, heroBlur: false,
    stampOn: false,
    actualSize: false,
  };
  const imgs = { bgLogo:null, hero:null, stamp:null, issuerLogo:null };

  function fmtToday() {
    const d = new Date();
    return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;
  }

  /* ────────── 이미지 자산 ────────── */
  const assets = { emblem:null, frames:{} };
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
  function drawLine(c, text, x, y, { align = 'center', ls = 0 } = {}) {
    c.letterSpacing = ls + 'px';
    c.textAlign = 'left';
    c.textBaseline = 'alphabetic';
    const w = c.measureText(text).width - ls;
    let sx = x;
    if (align === 'center') sx = x - w / 2;
    else if (align === 'right') sx = x - w;
    c.fillText(text, sx, y);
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
    if (state.template === 'classic') drawClassic(c, f); else drawImageTpl(c, f);

    // 금색 '상' 배지
    if (state.badgeOn && assets.emblem) {
      const b = state.template === 'classic' ? L.badge : LI.badge;
      c.drawImage(assets.emblem, b.x, b.y, b.w, b.h);
    }
    // 도장
    if (state.stampOn && imgs.stamp) drawStamp(c);
    c.restore();
  }

  function drawClassic(c, f) {
    const ink = '#0a0505';
    c.fillStyle = ink;

    // 중앙 배경 로고 (워터마크)
    if (imgs.bgLogo && state.bgOpacity > 0) {
      c.save(); c.globalAlpha = state.bgOpacity;
      const bx = CX - 43, by = 119 - 37, bw = 86, bh = 74; // 86×74pt 영역 안에 contain
      drawContain(c, imgs.bgLogo, bx, by, bw, bh);
      c.restore();
    }

    // 상장번호
    if (state.certNoOn && state.certNo.trim()) {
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
      drawLine(c, state.title, L.title.cx, L.title.y, { align:'center', ls: fit.ls });
    }

    // 수상자 (오른쪽 정렬)
    {
      const sz0 = L.name.size * f.mul;
      const lsEm = L.name.lsEm;
      const fit = fitSize(c, f, state.recipient, sz0, ROLE.name, lsEm, L.name.maxW);
      setFont(c, f, fit.size, ROLE.name);
      c.fillStyle = '#040000';
      drawLine(c, state.recipient, L.name.right, L.name.y, { align:'right', ls: fit.ls });
    }

    // 상장 내용
    {
      const mul = f.bodyMul || f.mul;
      const sz = state.bodySize * mul;
      setFont(c, f, sz, ROLE.body);
      c.fillStyle = '#070102';
      const lines = state.body.replace(/\r/g, '').split('\n').map(t => t.trim()).filter((t, i, a) => t.length > 0 || (i > 0 && i < a.length - 1));
      const lh = state.bodySize * L.body.lh;
      const n = lines.length;
      const firstY = L.body.midY - (n - 1) * lh / 2 + state.bodySize * 0.34;
      lines.forEach((ln, i) => {
        drawLine(c, ln, L.body.cx, firstY + i * lh, { align:'center', ls: 0 });
      });
    }

    // 날짜
    {
      const sz = L.date.size * f.mul;
      setFont(c, f, sz, ROLE.date);
      c.fillStyle = '#040000';
      drawLine(c, state.date, L.date.cx, L.date.y, { align:'center', ls: sz * L.date.lsEm });
    }

    drawIssuer(c, f, L.issuer, L.badge, state.template);
  }

  function drawImageTpl(c, f) {
    // 상장명
    {
      const sz0 = LI.title.size * f.titleMul;
      const fit = fitSize(c, f, state.title, sz0, ROLE.title, 0.01, LI.title.maxW);
      setFont(c, f, fit.size, ROLE.title);
      c.fillStyle = '#070102';
      drawLine(c, state.title, LI.title.cx, LI.title.y, { align:'center', ls: fit.ls });
    }
    // 수상자
    {
      const sz0 = LI.name.size * f.mul;
      const fit = fitSize(c, f, state.recipient, sz0, ROLE.name, LI.name.lsEm, LI.name.maxW);
      setFont(c, f, fit.size, ROLE.name);
      c.fillStyle = '#040000';
      drawLine(c, state.recipient, LI.name.cx, LI.name.y, { align:'center', ls: fit.ls });
    }
    // 큰 이미지 영역
    const { x:bx, y:by, w:bw, h:bh } = LI.hero;
    const r = Math.min(state.heroRadius, Math.min(bw, bh) / 2);
    c.save();
    roundRect(c, bx, by, bw, bh, r); c.clip();
    if (imgs.hero) {
      const im = imgs.hero, iw = im.naturalWidth, ih = im.naturalHeight;
      const base = Math.max(bw / iw, bh / ih) * state.heroZoom;
      const dw = iw * base, dh = ih * base;
      const slack = Math.max(0, (dh - bh) / 2);
      const dy = by + (bh - dh) / 2 + (state.heroPos / 100) * slack;
      const dx = bx + (bw - dw) / 2;
      if (state.heroBlur) {
        c.filter = `blur(${(2.6 * (1 + (state.heroZoom - 1) * 0.2)).toFixed(2)}px)`;
        c.drawImage(im, dx - 3, dy - 3, dw + 6, dh + 6);
        c.filter = 'none';
      } else {
        c.drawImage(im, dx, dy, dw, dh);
      }
    } else {
      c.fillStyle = '#F1F3F5'; c.fillRect(bx, by, bw, bh);
      c.strokeStyle = '#CBD3DB'; c.lineWidth = 0.6; c.setLineDash([2.4, 2]);
      roundRect(c, bx + 2.5, by + 2.5, bw - 5, bh - 5, Math.max(0, r - 1)); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#8B96A3'; c.textAlign = 'center'; c.textBaseline = 'middle';
      setFont(c, f, 7.2, 500); c.fillText('사진 · 일러스트 올리기', bx + bw / 2, by + bh / 2 - 5);
      setFont(c, f, 5.6, 400); c.fillText('확대·세로 위치 조절 가능', bx + bw / 2, by + bh / 2 + 6);
      c.textBaseline = 'alphabetic';
    }
    c.restore();
    // 얇은 테두리
    c.strokeStyle = 'rgba(120,95,45,.35)'; c.lineWidth = 0.4;
    roundRect(c, bx, by, bw, bh, r); c.stroke();

    // 날짜
    {
      const sz = LI.date.size * f.mul;
      setFont(c, f, sz, ROLE.date);
      c.fillStyle = '#040000';
      drawLine(c, state.date, LI.date.cx, LI.date.y, { align:'center', ls: sz * LI.date.lsEm });
    }
    drawIssuer(c, f, LI.issuer, LI.badge, state.template);
  }

  /* 하단 수여처
   * - 배지 OFF: 도장 유무와 상관없이 항상 상장 가운데(CX)에 정렬한다.
   *   도장과 겹칠 만큼 길면 가운데를 유지한 채 양쪽 여백을 같게 두고 글자만 축소한다.
   * - 배지 ON: 배지 오른쪽 ~ 도장(또는 오른쪽 여백) 사이 구간의 가운데에 놓는다.
   */
  function drawIssuer(c, f, pos, badge) {
    const text = state.issuer.trim();
    if (!text && !imgs.issuerLogo) return;
    const M = 22; // 좌우 기본 여백
    const stampLeft = (state.stampOn && imgs.stamp) ? STAMP.cx - STAMP.size / 2 - 2.5 : null;
    let cx, avail;
    if (state.badgeOn) {
      const left = badge.x + badge.w + 2.5;
      const right = Math.min(W - M, stampLeft == null ? W - M : stampLeft);
      avail = Math.max(20, right - left);
      cx = (left + right) / 2;
    } else {
      cx = CX;
      const rightLimit = stampLeft == null ? W - M : stampLeft;
      const half = Math.max(10, Math.min(CX - M, rightLimit - CX));
      avail = half * 2;
    }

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
    c.save();
    c.globalAlpha = STAMP.opacity;
    c.globalCompositeOperation = 'multiply'; // 흰 바탕 JPG도 인주만 남김
    c.drawImage(imgs.stamp, STAMP.cx - sz / 2, STAMP.cy - sz / 2, sz, sz);
    c.restore();
  }

  function roundRect(c, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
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
    const tpl = state.template === 'classic' ? '일반 상장형' : '이미지 중심형';
    const lines = [];
    lines.push('[미니 자석 상장 시안 주문]');
    lines.push(`· 템플릿: ${tpl}`);
    lines.push(`· 테두리: ${FRAMES[state.frame].label}`);
    if (state.template === 'classic' && state.certNoOn && state.certNo.trim()) lines.push(`· 상장번호: ${state.certNo.trim()}`);
    lines.push(`· 상장명: ${state.title.trim()}`);
    lines.push(`· 수상자: ${state.recipient.trim()}`);
    if (state.template === 'classic') lines.push(`· 내용: ${state.body.split('\n').map(s => s.trim()).filter(Boolean).join(' / ')}`);
    else if (imgs.hero) lines.push('· 큰 이미지: 있음');
    lines.push(`· 날짜: ${state.date.trim()}`);
    lines.push(`· 수여처: ${state.issuer.trim()}${imgs.issuerLogo ? ' (+로고)' : ''}`);
    lines.push(`· 금색 '상' 배지: ${state.badgeOn ? '표시' : '없음'}`);
    lines.push(`· 도장: ${state.stampOn && imgs.stamp ? '있음' : '없음'}`);
    lines.push(`· 폰트: ${f.label.split(' (')[0]}${state.template === 'classic' ? ` · 본문 ${state.bodySize}pt` : ''}`);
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
    if (f.kind === 'maru') {
      jobs.push(document.fonts.load(`400 20px 'MaruBuri'`, text));
      jobs.push(document.fonts.load(`400 20px 'MaruBuriSemiBold'`, text));
      jobs.push(document.fonts.load(`400 20px 'MaruBuriBold'`, text));
    } else {
      for (const w of f.weights) jobs.push(document.fonts.load(`${w} 20px ${f.family}`, text));
    }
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

  /* ────────── 도장 & 이미지 파일 ────────── */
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
  function loadStampDataUrl(dataUrl, label) {
    const im = new Image();
    im.onload = () => {
      imgs.stamp = im;
      state.stampOn = true;
      $('stampOn').checked = true;
      $('stampName').textContent = label || '도장 이미지';
      $('stampClear').hidden = false;
      render();
    };
    im.src = dataUrl;
  }

  /* ────────── UI 배선 ────────── */
  function bind() {
    // 템플릿
    document.querySelectorAll('#tplSeg .seg-b').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('#tplSeg .seg-b').forEach(x => x.classList.toggle('on', x === b));
      state.template = b.dataset.tpl;
      applyTemplateUI();
      render();
    }));
    // 테두리: 옵션 UI는 기본 숨김(FRAME_OPTIONS_UI=false). 켤 때만 선택값을 쓴다.
    $('grpFrame').hidden = !FRAME_OPTIONS_UI;
    if (!FRAME_OPTIONS_UI) { state.frame = DEFAULT_FRAME; $('frameSel').value = DEFAULT_FRAME; }
    $('frameSel').addEventListener('change', e => { if (FRAME_OPTIONS_UI) { state.frame = e.target.value; render(); } });

    const txt = (id, key, onAny) => $(id).addEventListener('input', e => { state[key] = e.target.value; onAny && onAny(); render(); });
    txt('certNo', 'certNo');
    txt('title', 'title');
    txt('recipient', 'recipient');
    txt('body', 'body');
    txt('date', 'date');
    txt('issuer', 'issuer');

    $('certNoOn').addEventListener('change', e => { state.certNoOn = e.target.checked; $('certNo').disabled = !e.target.checked; render(); });
    $('badgeOn').addEventListener('change', e => { state.badgeOn = e.target.checked; render(); });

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

    $('heroImg').addEventListener('change', async e => {
      const file = e.target.files[0]; if (!file) return;
      try {
        imgs.hero = await readImage(file);
        $('heroImgName').textContent = file.name; $('heroImgClear').hidden = false;
        render();
      } catch (_) { toast('이미지를 읽지 못했습니다.'); }
      e.target.value = '';
    });
    $('heroImgClear').addEventListener('click', () => { imgs.hero = null; $('heroImgName').textContent = '없음'; $('heroImgClear').hidden = true; render(); });
    $('heroZoom').addEventListener('input', e => { state.heroZoom = +e.target.value / 100; $('heroZoomVal').textContent = e.target.value + '%'; render(); });
    $('heroPos').addEventListener('input', e => {
      state.heroPos = +e.target.value;
      $('heroPosVal').textContent = state.heroPos === 0 ? '가운데' : (state.heroPos > 0 ? `아래로 ${state.heroPos}` : `위로 ${-state.heroPos}`);
      render();
    });
    $('heroRadius').addEventListener('input', e => { state.heroRadius = +e.target.value; $('heroRadiusVal').textContent = e.target.value; render(); });
    $('heroBlur').addEventListener('change', e => { state.heroBlur = e.target.checked; render(); });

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

    // 도장
    $('stampOn').addEventListener('change', e => { state.stampOn = e.target.checked; render(); });
    $('stampFile').addEventListener('change', async e => {
      const file = e.target.files[0]; if (!file) return;
      try {
        const im = await readImage(file);
        imgs.stamp = im; state.stampOn = true; $('stampOn').checked = true;
        $('stampName').textContent = file.name; $('stampClear').hidden = false;
        render();
      } catch (_) { toast('이미지를 읽지 못했습니다.'); }
      e.target.value = '';
    });
    $('stampClear').addEventListener('click', () => { imgs.stamp = null; state.stampOn = false; $('stampOn').checked = false; $('stampName').textContent = '없음'; $('stampClear').hidden = true; render(); });
    $('stampSample').addEventListener('click', () => { loadStampDataUrl('assets/stamp-sample.png', '샘플 직인'); });
    $('stampPull').addEventListener('click', () => {
      let d = null;
      try { d = localStorage.getItem('nr_stamp_last_png'); } catch (_) {}
      if (!d) { toast('도장 스튜디오에서 저장한 도장이 없습니다.'); return; }
      loadStampDataUrl(d, '도장 스튜디오 최근 도장');
      toast('도장 스튜디오의 최근 도장을 불러왔습니다.');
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
    window.addEventListener('storage', e => { if (e.key === 'nr_stamp_last_png') updateStampPull(); });
  }

  function updateStampPull() {
    let d = null;
    try { d = localStorage.getItem('nr_stamp_last_png'); } catch (_) {}
    $('stampPull').disabled = !d;
    $('stampPull').style.opacity = d ? '1' : '.55';
  }

  function applyTemplateUI() {
    const classic = state.template === 'classic';
    $('grpCertNo').hidden = !classic;
    $('grpBody').hidden = !classic;
    $('grpBgLogo').hidden = !classic;
    $('grpHero').hidden = classic;
    $('tplHint').textContent = classic
      ? '상장번호·상장명·수상자·내용·날짜·수여처가 들어가는 기본형.'
      : '본문 없이 상장명·수상자명·큰 이미지만 넣는 이미지 중심형 (어린이·반려동물·팬덤·기념용).';
    $('stageTitle').textContent = classic ? '일반 상장형' : '이미지 중심형';
  }

  /* ────────── PNG 저장 ────────── */
  function savePng() {
    const dpi = parseInt($('dpiSel').value, 10);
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
    const dark = saved ? saved === 'dark' : window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }

  initTheme();
  bind();
  applyTemplateUI();
  updateStampPull();
  refreshFont();
  document.fonts.ready.then(render);
  initAssets();
  render();
})();

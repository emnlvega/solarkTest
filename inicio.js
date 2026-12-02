(function () {
  let heroCanvas = null;
  let heroCtx = null;
  let canvasWidth = 0;
  let canvasHeight = 0;
  let animFrameId = null;

  function isReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function syncNavbarScrollShadow() {
    const nav = document.querySelector('.navbar');
    if (!nav) return;
    nav.classList.toggle('is-scrolled-200', window.scrollY > 200);
  }

function injectInicioStyles() {
    if (document.getElementById('inicioVariedStyles')) return;
    const style = document.createElement('style');
    style.id = 'inicioVariedStyles';
    style.textContent = `
      .navbar.is-gradient-200 {
        background: linear-gradient(180deg, #000000 0%, rgba(0, 0, 0, 0) 100%);
        border-bottom-color: transparent;
      }
      #monumentalHeroBanner {
        position: relative;
        z-index: 20;
        margin-top: calc((var(--header-height, 72px) + 12px) * -1);
        padding-top: calc(var(--header-height, 72px) + 0.5rem);
        padding-bottom: 1.5rem;
        min-height: 560px;
        max-height: none;
        overflow: visible;
        display: flex;
        flex-direction: column;
      }
      #monumentalHeroBanner .hero-content-layer {
        padding-top: 4.5rem;
        padding-bottom: 1.5rem;
        margin-top: auto;
      }
      #monumentalHeroBanner .hero-title {
        margin-bottom: 0.45rem;
      }
      #monumentalHeroBanner .hero-subtitle {
        margin-bottom: 0.85rem;
      }
      #monumentalHeroBanner .hero-spec-bar {
        margin-top: 1rem;
      }
      .ini-hero-photo {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 35%;
        z-index: 0;
      }
      .ini-hero-photo-scrim {
        position: absolute;
        inset: 0;
        background:
          linear-gradient(180deg, rgba(9, 10, 12, 0.42) 0%, rgba(9, 10, 12, 0.28) 50%, rgba(9, 10, 12, 0.62) 100%),
          radial-gradient(ellipse at top left, rgba(212, 175, 55, 0.12), transparent 60%);
        z-index: 1;
      }
      .ini-preview-head {
        margin-top: 2.5rem;
        margin-bottom: 1.5rem;
      }
      .ini-preview-title {
        font-family: var(--font-display);
        font-size: clamp(1.75rem, 3.2vw, 2.35rem);
        font-weight: 700;
        line-height: 1.1;
        color: var(--text-main);
        margin-bottom: 0.65rem;
      }
      .ini-preview-desc {
        color: var(--text-muted);
        font-size: 0.95rem;
        line-height: 1.6;
        max-width: 62ch;
      }
      .ini-preview-unboxed {
        background: transparent;
        border: none;
        box-shadow: none;
        padding-top: 1.5rem;
        padding-bottom: 4.5rem;
      }
      .schematic-card {
        margin-top: 1.5rem;
      }
      .featured-stack {
        margin-top: 1.5rem;
      }
      .ini-section {
        padding: 4.5rem 0;
        border-bottom: 1px solid var(--border);
      }
      .ini-section-teal {
        background:
          radial-gradient(ellipse at top left, var(--grid-teal-dim), transparent 62%),
          linear-gradient(180deg, var(--bg-surface) 0%, var(--bg-void) 100%);
      }
      .ini-section-light-teal {
        background:
          radial-gradient(ellipse at top right, rgba(111, 158, 176, 0.16), transparent 60%),
          linear-gradient(160deg, #ffffff 0%, #f4f8fa 100%);
        color: #0f172a;
      }
      .ini-section-light-teal .ini-anim-explain h2,
      .ini-section-light-teal .ini-anim-explain h3,
      .ini-section-light-teal .ini-anim-explain strong,
      .ini-section-light-teal .ini-anim-stat strong,
      .ini-section-light-teal .ini-cycle-card h2,
      .ini-section-light-teal .ini-cycle-card h3,
      .ini-section-light-teal .ini-cycle-card strong {
        color: #0f172a;
      }
      .ini-section-light-teal .ini-anim-explain p,
      .ini-section-light-teal .ini-anim-explain span,
      .ini-section-light-teal .ini-anim-explain label,
      .ini-section-light-teal .ini-anim-explain li,
      .ini-section-light-teal .ini-anim-stat span,
      .ini-section-light-teal .ini-anim-slider-bar label,
      .ini-section-light-teal .ini-anim-slider-bar span,
      .ini-section-light-teal .ini-cycle-card p,
      .ini-section-light-teal .ini-cycle-card span {
        color: #334155;
      }
      .ini-section-light-teal .ini-cycle-tag,
      .ini-section-light-teal .console-time-val {
        color: #255263;
      }
      .ini-section-light-teal #azimuthPercentLabel,
      .ini-section-light-teal .ini-anim-bullets li strong {
        color: #9a6b00;
      }
      .ini-section-light-teal .ini-anim-explain,
      .ini-section-light-teal .ini-cycle-card {
        background: linear-gradient(180deg, #ffffff 0%, #f4f8fa 100%);
        border-color: rgba(15, 23, 42, 0.14);
      }
      .ini-section-light-teal .ini-anim-slider-bar {
        background: #ffffff;
        border-color: rgba(15, 23, 42, 0.14);
      }
      .ini-section-light-teal .ini-anim-telemetry-block {
        background: #f4f8fa;
        border-color: rgba(15, 23, 42, 0.14);
      }
      .ini-section-light-teal input[type="range"] {
        background: rgba(15, 23, 42, 0.22);
      }
      .ini-section-light-teal input[type="range"]::-webkit-slider-thumb {
        background: #b47d00;
        border-color: #ffffff;
      }
      .ini-section-light-teal input[type="range"]::-moz-range-thumb {
        background: #b47d00;
        border-color: #ffffff;
      }
      .ini-section-elevated {
        background:
          radial-gradient(ellipse at top right, var(--gold-dim), transparent 64%),
          linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
      }
      .ini-section-void {
        background:
          radial-gradient(ellipse at bottom left, var(--grid-teal-dim), transparent 58%),
          var(--bg-void);
      }

      .ini-anim-panel {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
        align-items: stretch;
        margin-bottom: 2.25rem;
      }
      @media (min-width: 960px) {
        .ini-anim-panel { grid-template-columns: 1.35fr 0.65fr; }
      }
      .ini-anim-left {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .ini-anim-canvas-box {
        position: relative;
        flex: 1;
        min-height: 225px;
        border: 1px solid var(--border-gold);
        background: var(--bg-void);
        overflow: hidden;
      }
      .ini-anim-canvas-box .hero-banner-canvas {
        width: 100%;
        height: 100%;
        min-height: 225px;
        display: block;
      }
      .ini-anim-slider-bar {
        background: linear-gradient(160deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        border: 1px solid var(--border);
        padding: 0.85rem 1.1rem;
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
      }
      .ini-anim-slider-bar input[type="range"] {
        width: 100%;
      }
      .ini-anim-explain {
        background: linear-gradient(160deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        border-top: 3px solid var(--gold);
        padding: 1.65rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 1.15rem;
      }
      .ini-anim-explain h3 {
        font-family: var(--font-display);
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-main);
        margin-bottom: 0.45rem;
      }
      .ini-anim-explain p {
        font-size: 0.88rem;
        color: var(--text-muted);
        line-height: 1.6;
      }
      .ini-anim-telemetry-block {
        background: var(--bg-void);
        border: 1px solid var(--border);
        padding: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
      }
      .ini-anim-telemetry-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--text-muted);
        padding-bottom: 0.55rem;
        border-bottom: 1px solid var(--border);
      }
      .ini-anim-telemetry-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 0.65rem;
      }
      .ini-anim-stat {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
      }
      .ini-anim-stat span {
        font-size: 0.72rem;
        color: var(--text-muted);
      }
      .ini-anim-stat strong {
        font-family: var(--font-display);
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--gold-bright);
      }
      .ini-anim-control-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.82rem;
        color: var(--text-muted);
      }
      .ini-anim-bullets {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        font-size: 0.84rem;
        color: var(--text-muted);
      }
      .ini-anim-bullets li strong {
        color: var(--gold-bright);
        font-family: var(--font-mono);
        margin-right: 0.35rem;
      }

      .ini-showcase-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        margin-bottom: 2.25rem;
      }
      @media (min-width: 900px) {
        .ini-showcase-grid { grid-template-columns: repeat(3, 1fr); }
      }
      .ini-showcase-card {
        position: relative;
        height: 225px;
        overflow: hidden;
        background: var(--bg-void);
      }
      .ini-showcase-card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .ini-showcase-card:hover img {
        transform: scale(1.06);
      }
      .ini-showcase-scrim {
        position: absolute;
        inset: auto 0 0 0;
        padding: 1.35rem 1.25rem 1rem;
        background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.9) 100%);
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 0.75rem;
      }
      .ini-showcase-scrim strong {
        font-family: var(--font-display);
        font-size: 1.12rem;
        color: var(--text-main);
      }
      .ini-showcase-scrim span {
        font-family: var(--font-mono);
        font-size: 0.72rem;
        color: var(--gold-bright);
      }

      .ini-cycle-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        margin-bottom: 2.5rem;
      }
      @media (min-width: 720px) {
        .ini-cycle-grid { grid-template-columns: repeat(2, 1fr); }
      }
      @media (min-width: 1080px) {
        .ini-cycle-grid { grid-template-columns: repeat(4, 1fr); }
      }
      .ini-cycle-card {
        background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-surface) 100%);
        padding: 1.65rem 1.55rem;
        display: flex;
        flex-direction: column;
        gap: 0.7rem;
      }
      .ini-cycle-card:nth-child(1) { border-top: 3px solid var(--grid-teal); }
      .ini-cycle-card:nth-child(2) { border-top: 3px solid var(--gold); }
      .ini-cycle-card:nth-child(3) { border-top: 3px solid var(--grid-teal); }
      .ini-cycle-card:nth-child(4) { border-top: 3px solid var(--gold-bright); }
      .ini-cycle-tag {
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.14em;
        color: var(--grid-teal);
      }
      .ini-cycle-title {
        font-family: var(--font-display);
        font-size: 1.28rem;
        font-weight: 700;
        color: var(--text-main);
        line-height: 1.15;
      }
      .ini-cycle-text {
        font-size: 0.88rem;
        color: var(--text-muted);
        line-height: 1.6;
        flex-grow: 1;
      }

      .ini-action-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.25rem;
        margin-top: 2rem;
      }
      @media (min-width: 900px) {
        .ini-action-grid { grid-template-columns: repeat(3, 1fr); }
      }
      .ini-img-btn {
        position: relative;
        display: flex;
        align-items: flex-end;
        min-height: 230px;
        width: 100%;
        padding: 1.65rem;
        text-align: left;
        text-decoration: none;
        overflow: hidden;
        cursor: pointer;
        background: linear-gradient(145deg, var(--bg-elevated) 0%, var(--bg-void) 100%);
        border: 1px solid var(--border-gold);
        transition: border-color 0.28s ease, box-shadow 0.28s ease;
      }
      .ini-img-btn:hover {
        border-color: var(--gold-bright);
        box-shadow: var(--shadow-elevation);
      }
      .ini-img-btn-bg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.44;
        filter: saturate(0.85) contrast(1.05);
        transition: transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.35s ease, filter 0.35s ease;
        z-index: 0;
      }
      .ini-img-btn:hover .ini-img-btn-bg {
        transform: scale(1.08);
        opacity: 0.62;
        filter: saturate(1.12) contrast(1.1);
      }
      .ini-img-btn-scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.9) 100%);
        transition: background 0.3s ease;
        z-index: 1;
      }
      .ini-img-btn:hover .ini-img-btn-scrim {
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.12) 0%, rgba(0, 0, 0, 0.84) 100%);
      }
      .ini-img-btn-content {
        position: relative;
        z-index: 2;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
        transform: translateY(0);
        transition: transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .ini-img-btn:hover .ini-img-btn-content {
        transform: translateY(-4px);
      }
      .ini-img-btn-eyebrow {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--gold-bright);
      }
      .ini-img-btn-title {
        font-family: var(--font-display);
        font-size: 1.4rem;
        font-weight: 700;
        line-height: 1.12;
        color: var(--text-main);
      }
      .ini-img-btn-desc {
        font-size: 0.85rem;
        color: var(--text-muted);
        line-height: 1.45;
      }
      .ini-img-btn-cta {
        margin-top: 0.45rem;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-family: var(--font-mono);
        font-size: 0.76rem;
        font-weight: 700;
        color: var(--gold-bright);
        transition: color 0.25s ease;
      }
      .ini-img-btn-cta i {
        transition: transform 0.28s cubic-bezier(0.2, 0.7, 0.2, 1);
      }
      .ini-img-btn:hover .ini-img-btn-cta {
        color: var(--text-main);
      }
      .ini-img-btn:hover .ini-img-btn-cta i {
        transform: translateX(6px) scale(1.12);
      }

      @media (max-width: 899px) {
        @media (max-width: 899px) {
        #monumentalHeroBanner .hero-content-layer,
        .ini-section .container-2,
        .ini-preview-unboxed {
          padding-left: 1.25rem;
          padding-right: 1.25rem;
        }
        #monumentalHeroBanner .hero-content-layer {
          padding-top: 3rem;
          padding-bottom: 1rem;
        }
        #monumentalHeroBanner .hero-spec-bar {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.65rem;
        }
        #monumentalHeroBanner .hero-strip-cell {
          padding: 0.85rem 0.9rem;
        }
        .ini-section {
          padding: 3rem 0;
        }
        .ini-anim-canvas-box,
        .ini-anim-canvas-box .hero-banner-canvas {
          min-height: 190px;
        }
        .ini-anim-explain {
          padding: 1.25rem;
        }
        .ini-showcase-grid {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          gap: 0.9rem;
          padding-bottom: 0.5rem;
          margin-bottom: 1.75rem;
          scrollbar-width: none;
        }
        .ini-showcase-grid::-webkit-scrollbar {
          display: none;
        }
        .ini-showcase-card {
          flex: 0 0 78%;
          height: 185px;
          scroll-snap-align: start;
        }
        .ini-cycle-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.85rem;
          margin-bottom: 1.75rem;
        }
        .ini-cycle-card {
          padding: 1.15rem 1rem;
          gap: 0.45rem;
        }
        .ini-cycle-title {
          font-size: 1.08rem;
        }
        .ini-cycle-text {
          font-size: 0.8rem;
          line-height: 1.45;
        }
        .featured-stack {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.85rem;
        }
        .featured-mini-row {
          flex-direction: column;
          align-items: flex-start;
          gap: 0.65rem;
          padding: 1rem;
        }
        .featured-mini-meta {
          align-items: flex-start;
          gap: 0.35rem;
        }
        .ini-action-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.85rem;
          margin-top: 1.35rem;
        }
        .ini-action-grid .ini-img-btn:last-child {
          grid-column: 1 / -1;
          min-height: 175px;
        }
        .ini-img-btn {
          min-height: 165px;
          padding: 1.1rem;
        }
        .ini-img-btn-title {
          font-size: 1.12rem;
        }
        .ini-img-btn-desc {
          font-size: 0.78rem;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .ini-showcase-card img,
        .ini-img-btn-bg,
        .ini-img-btn-content,
        .ini-img-btn-cta i { transition: none; }
      }
    `;
    document.head.appendChild(style);
  }

  function color(token, alpha) {
  var v = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  var m = v.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);
  if (m) {
    var a = alpha === undefined ? (v.match(/rgba\([^)]*,\s*([\d.]+)\s*\)/) ? parseFloat(v.match(/rgba\([^)]*,\s*([\d.]+)\s*\)/)[1]) : 1) : alpha;
    return 'rgba(' + m[1] + ',' + m[2] + ',' + m[3] + ',' + a + ')';
  }
  if (v.charAt(0) === '#') {
    var h = v.slice(1);
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + (alpha === undefined ? 1 : alpha) + ')';
  }
  return alpha === undefined ? v : 'rgba(0,0,0,' + alpha + ')';
}

  function resizeHeroCanvas() {
  const box = document.getElementById('iniSolarCanvasBox');
  heroCanvas = document.getElementById('heroSolarCanvas');
  if (!box || !heroCanvas) return;
  heroCtx = heroCanvas.getContext('2d');
  if (!heroCtx) return;
  const rect = box.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvasWidth = Math.max(320, Math.round(rect.width));
  canvasHeight = Math.max(190, Math.round(rect.height));
  heroCanvas.width = Math.round(canvasWidth * dpr);
  heroCanvas.height = Math.round(canvasHeight * dpr);
  heroCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function renderSolarFrame(timeMs) {
  const appState = window.state;
  if (!appState || appState.activeRoute !== 'inicio') return;

  if (!heroCtx || canvasWidth === 0 || canvasHeight === 0) resizeHeroCanvas();
  if (!heroCtx || canvasWidth <= 0 || canvasHeight <= 0) return;

  const ctx = heroCtx;
  const W = canvasWidth;
  const H = canvasHeight;

  const t = Math.max(0.05, Math.min(0.95, (Number(appState.sunPercent) || 52) / 100));
  const elevation = Math.sin(t * Math.PI);
  const px = (appState.pointerOffsetX || 0);
  const py = (appState.pointerOffsetY || 0);

  ctx.clearRect(0, 0, W, H);

  const voidCol = color('--bg-void', 1);
  const surfaceCol = color('--bg-surface', 1);
  const elevatedCol = color('--bg-elevated', 1);
  const goldCol = color('--gold', 1);
  const goldBrightCol = color('--gold-bright', 1);

  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, voidCol);
  sky.addColorStop(0.55, surfaceCol);
  sky.addColorStop(1, voidCol);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const sunX = W * (0.15 + t * 0.7) + px * 24;
  const sunY = H * (0.62 - elevation * 0.46) + py * 12;
  const sunR = Math.max(14, Math.min(W, H) * 0.042);

  const bloom = ctx.createRadialGradient(sunX, sunY, sunR * 0.3, sunX, sunY, Math.max(W, H) * (0.26 + elevation * 0.16));
  bloom.addColorStop(0, color('--gold-bright', 0.34 + elevation * 0.28));
  bloom.addColorStop(0.4, color('--gold', 0.14 + elevation * 0.12));
  bloom.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, W, H);

  ctx.beginPath();
  ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
  ctx.fillStyle = goldBrightCol;
  ctx.fill();
  ctx.strokeStyle = goldCol;
  ctx.lineWidth = 1;
  ctx.stroke();

  const pRows = 4;
  const pCols = 4;
  const panelSpan = 2;
  const isoW = Math.min(W, H) * 0.135;
  const isoH = isoW * 0.52;

  const pU = -pCols * panelSpan / 2;
  const pV = -pRows * panelSpan / 2;

  const roofCX = W * 0.5 + px * 6;
  const roofCY = (H * 0.5) + (-(pU + pV) * isoH * 0.5) + py * 4;

  const lift = 5 + elevation * 3;
  const sweep = isReducedMotion() ? 0.5 : ((timeMs * 0.0001) + t) % 1;

  ctx.lineWidth = 1;

  for (let r = 0; r < pRows; r++) {
    for (let c = 0; c < pCols; c++) {
      const u = pU + c * panelSpan;
      const v = pV + r * panelSpan;
      const inset = 0.16;

      const u0 = u + inset, u1 = u + 2 - inset;
      const v0 = v + inset, v1 = v + 2 - inset;

      const pax = roofCX + (u0 - v0) * isoW;
      const pay = roofCY + (u0 + v0) * isoH * 0.5 - lift;
      const pbx = roofCX + (u1 - v0) * isoW;
      const pby = roofCY + (u1 + v0) * isoH * 0.5 - lift;
      const pcx = roofCX + (u1 - v1) * isoW;
      const pcy = roofCY + (u1 + v1) * isoH * 0.5;
      const pdx = roofCX + (u0 - v1) * isoW;
      const pdy = roofCY + (u0 + v1) * isoH * 0.5;

      const g = ctx.createLinearGradient(pax, pay, pcx, pcy);
      g.addColorStop(0, elevatedCol);
      g.addColorStop(1, surfaceCol);
      ctx.beginPath();
      ctx.moveTo(pax, pay);
      ctx.lineTo(pbx, pby);
      ctx.lineTo(pcx, pcy);
      ctx.lineTo(pdx, pdy);
      ctx.closePath();
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = color('--gold', 0.62);
      ctx.lineWidth = 1.3;
      ctx.stroke();

      ctx.strokeStyle = color('--border', 0.14);
      ctx.lineWidth = 0.8;
      for (let k = 1; k < 4; k++) {
        const f = k / 4;
        const hx0 = roofCX + (u0 - (v0 + (v1 - v0) * f)) * isoW;
        const hy0 = roofCY + (u0 + (v0 + (v1 - v0) * f)) * isoH * 0.5;
        const hx1 = roofCX + (u1 - (v0 + (v1 - v0) * f)) * isoW;
        const hy1 = roofCY + (u1 + (v0 + (v1 - v0) * f)) * isoH * 0.5;
        ctx.beginPath();
        ctx.moveTo(hx0, hy0);
        ctx.lineTo(hx1, hy1);
        ctx.stroke();

        const vx0 = roofCX + ((u0 + (u1 - u0) * f) - v0) * isoW;
        const vy0 = roofCY + ((u0 + (u1 - u0) * f) + v0) * isoH * 0.5 - lift;
        const vx1 = roofCX + ((u0 + (u1 - u0) * f) - v1) * isoW;
        const vy1 = roofCY + ((u0 + (u1 - u0) * f) + v1) * isoH * 0.5;
        ctx.beginPath();
        ctx.moveTo(vx0, vy0);
        ctx.lineTo(vx1, vy1);
        ctx.stroke();
      }

      const pcxScreen = (pax + pcx) * 0.5;
      const normX = pcxScreen / Math.max(1, W);
      const dist = Math.abs(normX - sweep);
      if (dist < 0.18) {
        const a = (1 - dist / 0.18) * (0.10 + elevation * 0.16);
        ctx.beginPath();
        ctx.moveTo(pax, pay);
        ctx.lineTo(pbx, pby);
        ctx.lineTo(pcx, pcy);
        ctx.lineTo(pdx, pdy);
        ctx.closePath();
        ctx.fillStyle = color('--gold-bright', a);
        ctx.fill();
      }

      if ((r + c) % 2 === 0) {
        ctx.strokeStyle = color('--gold-bright', 0.30 + elevation * 0.14);
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 5]);
        const panelCenterX = (pax + pcx) * 0.5;
        const panelCenterY = (pay + pcy) * 0.5;
        ctx.beginPath();
        ctx.moveTo(sunX, sunY);
        ctx.lineTo(panelCenterX, panelCenterY);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }
}

function drawSolarBannerScene(timeMs) {
  renderSolarFrame(timeMs);
  if (!isReducedMotion() && window.state && window.state.activeRoute === 'inicio') {
    if (window.state.sunAuto) {
      const now = performance.now();
      const last = window.state.sunAutoLast || now;
      const dt = Math.min(64, now - last);
      window.state.sunAutoLast = now;
      
      let v = Number(window.state.sunPercent) || 52;
      v += dt * 0.002;
      if (v >= 92) v = 8;
      window.state.sunPercent = v;
      
      if (!window.state.lastTelemetryUpdate || (now - window.state.lastTelemetryUpdate) >= 500) {
        window.state.lastTelemetryUpdate = now;
        updateSolarTelemetry(v);
      }
    } else {
      window.state.sunAutoLast = performance.now();
    }
    animFrameId = requestAnimationFrame(drawSolarBannerScene);
  } else {
    animFrameId = null;
  }
}

function updateSolarTelemetry(percent) {
  const appState = window.state;
  if (!appState) return;
  appState.sunPercent = Math.max(5, Math.min(95, Number(percent)));
  const t = appState.sunPercent / 100;
  const zenithProximity = Math.sin(t * Math.PI);
  
  const solarAngleDeg = Math.round(zenithProximity * 90);
  const irradiance = Math.round(310 + zenithProximity * 725);
  const cellEff = (20.4 + zenithProximity * 2.4).toFixed(1);
  const liveKw = (1.85 + zenithProximity * 7.65).toFixed(2);

  const hourFloat = 7 + t * 11;
  const hrs = Math.floor(hourFloat);
  const mins = Math.round((hourFloat - hrs) * 60);

  const sliderEl = document.getElementById('sunAngleSlider');
  const angleEl = document.getElementById('hudAngleVal');
  const irrEl = document.getElementById('hudIrradianceVal');
  const effEl = document.getElementById('hudEffVal');
  const kwEl = document.getElementById('liveWattageOutput');
  const timeEl = document.getElementById('hudTimeDisplay');
  const azEl = document.getElementById('azimuthPercentLabel');

  if (sliderEl && Number(sliderEl.value) !== appState.sunPercent) {
    sliderEl.value = String(appState.sunPercent);
  }
  if (angleEl) angleEl.textContent = `${solarAngleDeg}°`;
  if (irrEl) irrEl.textContent = `${irradiance} W/m²`;
  if (effEl) effEl.textContent = `${cellEff}% eficiencia`;
  if (kwEl) kwEl.textContent = `${liveKw} kW`;
  if (timeEl) timeEl.textContent = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')} hrs`;
  
  if (azEl) {
    const roundedPercent = Math.round(appState.sunPercent);
    azEl.textContent = `${roundedPercent}% trayectoria`;
  }

  const angleRad = Math.PI * (1 - t);
  const sunX = 320 + 205 * Math.cos(angleRad);
  const sunY = 205 - 140 * Math.sin(angleRad);

  const sunOrb = document.getElementById('sunOrbGroup');
  if (sunOrb) {
    sunOrb.setAttribute('transform', `translate(${sunX.toFixed(1)}, ${sunY.toFixed(1)})`);
  }

  const raysGroup = document.getElementById('solarRaysGroup');
  if (raysGroup) {
    const targets = [
      { x: 249, y: 211 },
      { x: 307, y: 233 },
      { x: 347, y: 211 },
      { x: 400, y: 231 }
    ];
    raysGroup.innerHTML = targets.map(pt =>
      `<line x1="${sunX.toFixed(1)}" y1="${sunY.toFixed(1)}" x2="${pt.x}" y2="${pt.y}" stroke="url(#goldRayGrad)" stroke-width="1.5" stroke-dasharray="5 4" />`
    ).join('');
  }

  if (isReducedMotion()) {
    renderSolarFrame(0);
  }
}

  window.resizeHeroCanvas = resizeHeroCanvas;

  registerPage('inicio', {
    render() {
      injectInicioStyles();
      const currentSun = window.state ? window.state.sunPercent : 52;
      return `
        <section class="monumental-hero" id="monumentalHeroBanner">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1800&q=80"
            alt="Arreglo de paneles solares monocristalinos de alta eficiencia"
            class="ini-hero-photo"
          >
          <div class="ini-hero-photo-scrim"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">Dominio solar en obra y potencia</h1>

                <p class="hero-subtitle">
                  Sistemas fotovoltaicos monocristalinos de grado arquitectónico, interconexión certificada ante CFE, limpieza con agua desionizada 000 PPM y termografía aérea para residencias e industria.
                </p>

                <div class="hero-cta-row">
                  <a href="#productos" data-route="productos" class="btn-primary">
                    <span>Ver equipos y kits</span>
                  </a>
                  <a href="#calculadora" data-route="calculadora" class="btn-secondary">
                    <span>Simular ahorro CFE</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section class="ini-section ini-section-light-teal">
          <div class="container-2 ini-preview-unboxed">
            <div class="section-header">
              <h2 class="section-title-2">Ciclo técnico de obra</h2>
              <p class="section-desc-2">
                Cada proyecto sigue una secuencia verificable bajo norma NOM-001-SEDE y UVIE: desde la especificación del hardware hasta la inspección térmica periódica.
              </p>
            </div>

            <div class="ini-anim-panel">
              <div class="ini-anim-left">
                <div class="ini-anim-canvas-box" id="iniSolarCanvasBox">
                  <canvas class="hero-banner-canvas" id="heroSolarCanvas" aria-label="Simulación de incidencia solar sobre módulos fotovoltaicos"></canvas>
                </div>
                <div class="ini-anim-slider-bar">
                  <div class="ini-anim-control-head">
                    <label for="sunAngleSlider">Trayectoria solar y reflexión</label>
                    <span id="azimuthPercentLabel" style="font-weight: 600;">52% trayectoria</span>
                  </div>
                  <input type="range" id="sunAngleSlider" min="5" max="95" value="${currentSun}" aria-label="Control de ángulo solar en la animación">
                </div>
              </div>

              <div class="ini-anim-explain">
                <div>
                  <span class="ini-cycle-tag">Incidencia y barrido solar</span>
                  <h3>Cómo responde el arreglo a la trayectoria</h3>
                  <p>
                    A medida que el sol avanza hacia el cenit, aumenta la irradiación en W/m² y el ángulo de incidencia sobre las celdas N-Type, elevando la generación instantánea del sistema.
                  </p>
                </div>

                <div class="ini-anim-telemetry-block">
                  <div class="ini-anim-telemetry-head">
                    <span>Telemetría de arreglo solar</span>
                    <span class="console-time-val" id="hudTimeDisplay">13:30 hrs</span>
                  </div>
                  <div class="ini-anim-telemetry-grid">
                    <div class="ini-anim-stat">
                      <span>Ángulo solar</span>
                      <strong id="hudAngleVal">48°</strong>
                    </div>
                    <div class="ini-anim-stat">
                      <span>Irradiación</span>
                      <strong id="hudIrradianceVal">968 W/m²</strong>
                    </div>
                    <div class="ini-anim-stat">
                      <span>Salida del arreglo</span>
                      <strong id="liveWattageOutput">8.42 kW</strong>
                    </div>
                  </div>
                </div>

                <ul class="ini-anim-bullets">
                  <li><strong>01</strong> Mayor irradiación directa cerca del mediodía solar.</li>
                  <li><strong>02</strong> Menor pérdida angular en cubiertas orientadas y calibradas.</li>
                  <li><strong>03</strong> Ajuste en tiempo real desde el control de trayectoria.</li>
                </ul>
              </div>
            </div>

            <div class="ini-showcase-grid">
              <div class="ini-showcase-card">
                <img
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1100&q=80"
                  alt="Arreglo fotovoltaico monocristalino en cubierta"
                >
                <div class="ini-showcase-scrim">
                  <strong>Ingeniería FV</strong>
                  <span>22.8% celda N-Type</span>
                </div>
              </div>
              <div class="ini-showcase-card">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=80"
                  alt="Edificios comerciales y corporativos con respaldo energético"
                >
                <div class="ini-showcase-scrim">
                  <strong>Comercio e industria</strong>
                  <span>Tarifa GDMTH y BESS</span>
                </div>
              </div>
              <div class="ini-showcase-card">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=80"
                  alt="Residencia moderna con generación distribuida"
                >
                <div class="ini-showcase-scrim">
                  <strong>Residencial DAC</strong>
                  <span>Retorno ~2.8 años</span>
                </div>
              </div>
            </div>

            <div class="ini-cycle-grid">
              <div class="ini-cycle-card">
                <span class="ini-cycle-tag">Suministro</span>
                <h3 class="ini-cycle-title">Venta directa</h3>
                <p class="ini-cycle-text">Módulos N-Type bifaciales, inversores híbridos, baterías LiFePO4 y kits residenciales con disponibilidad en MXN.</p>
                <a href="#productos" data-route="productos" class="lifecycle-link">Ir a productos</a>
              </div>

              <div class="ini-cycle-card">
                <span class="ini-cycle-tag">Obra CFE</span>
                <h3 class="ini-cycle-title">Instalación y CFE</h3>
                <p class="ini-cycle-text">Montaje estructural en aluminio anodizado, protecciones AC/DC y gestión completa de interconexión bidireccional.</p>
                <a href="#servicios" data-route="servicios" class="lifecycle-link">Ver instalación</a>
              </div>

              <div class="ini-cycle-card">
                <span class="ini-cycle-tag">Mantenimiento</span>
                <h3 class="ini-cycle-title">Limpieza 000 PPM</h3>
                <p class="ini-cycle-text">Remoción de sarro y polvo mineral con agua desionizada de cero sólidos disueltos sin dañar el vidrio antirreflejante.</p>
                <a href="#servicios" data-route="servicios" class="lifecycle-link">Agendar limpieza</a>
              </div>

              <div class="ini-cycle-card">
                <span class="ini-cycle-tag">BESS y dron</span>
                <h3 class="ini-cycle-title">Almacenamiento y monitoreo</h3>
                <p class="ini-cycle-text">Bancos BESS para arbitraje horario en tarifa GDMTH, termografía aérea con dron y pólizas de mantenimiento.</p>
                <a href="#bess" data-route="bess" class="lifecycle-link">Explorar BESS C&amp;I</a>
              </div>
            </div>
          </div>
        </section>

        <div class="container-2 ini-preview-unboxed">
          <div class="ini-preview-head">
            <h2 class="ini-preview-title">Esquema de captación y equipos destacados</h2>
            <p class="ini-preview-desc">
              Visualiza la trayectoria de captación hacia el inversor híbrido junto con nuestras opciones principales de hardware y expedientes técnicos.
            </p>
          </div>

          <div class="home-preview-grid">
            <div class="schematic-card">
              <div class="schematic-headerdark">
                <span>Esquema vectorial de captación e inversión</span>
                <span class="schematic-eff" id="hudEffVal">22.6% eficiencia</span>
              </div>
              <div class="schematic-viewport">
                <svg id="solarSchematicSvg" viewBox="0 0 640 330" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="goldRayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="var(--gold-bright)" stop-opacity="0.9" />
                      <stop offset="100%" stop-color="var(--gold)" stop-opacity="0.06" />
                    </linearGradient>
                    <linearGradient id="panelSurfaceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="var(--bg-elevated)" />
                      <stop offset="100%" stop-color="var(--bg-void)" />
                    </linearGradient>
                  </defs>
                  <line x1="40" y1="275" x2="600" y2="275" stroke="var(--border-strong)" stroke-dasharray="4 4" />
                  <path d="M 115 220 A 215 155 0 0 1 525 220" stroke="var(--gold)" stroke-width="1.1" stroke-dasharray="5 5" fill="none" />
                  <g id="solarRaysGroup"></g>
                  <g id="sunOrbGroup" transform="translate(320, 65)">
                    <circle r="22" fill="var(--gold-dim)" />
                    <circle r="7" fill="var(--gold-bright)" />
                  </g>
  <polygon points="155,222 320,162 485,222 320,282" fill="var(--bg-void)" stroke="var(--border-strong)" stroke-width="1.2" />
  <polygon points="204,216 276,190 306,201 234,227" fill="url(#panelSurfaceGrad)" stroke="var(--gold)" stroke-width="1.4" />
  <polygon points="246,232 318,206 348,217 276,243" fill="url(#panelSurfaceGrad)" stroke="var(--gold-bright)" stroke-width="1.5" />
  <polygon points="288,248 360,222 390,233 318,259" fill="url(#panelSurfaceGrad)" stroke="var(--gold)" stroke-width="1.4" />
<polygon points="308,175 430,218 400,229 278,186" fill="url(#panelSurfaceGrad)" stroke="var(--gold)" stroke-width="1.4" />

                  <polyline points="320,282 320,306 475,306" stroke="var(--grid-teal)" stroke-width="1.4" fill="none" />
                  <circle cx="475" cy="306" r="3.5" fill="var(--grid-teal)" />
                  <text x="485" y="309" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="10">Inversor híbrido DC/AC</text>
                </svg>
              </div>
            </div>

            <div class="featured-stack">
              <div class="featured-mini-row">
                <div>
                  <h3 class="card-title-md" style="margin-bottom: 0.45rem;">Panel N-Type Bifacial 620W y kits DAC</h3>
                  <p style="color: var(--text-muted); font-size: 0.88rem;">
                    Hardware de alta densidad energética con garantía lineal de 25 años y cotización directa en MXN.
                  </p>
                </div>
                <div class="featured-mini-meta">
                  <span class="featured-price-tag">Desde $4,620 MXN</span>
                  <a href="#productos" data-route="productos" class="lifecycle-link">Ver catálogo</a>
                </div>
              </div>

              <div class="featured-mini-row">
                <div>
                  <h3 class="card-title-md" style="margin-bottom: 0.45rem;">Portafolio residencial, comercial y agro</h3>
                  <p style="color: var(--text-muted); font-size: 0.88rem;">
                    Inspecciona elevaciones arquitectónicas, métricas de ahorro CFE y configuración eléctrica de obras instaladas.
                  </p>
                </div>
                <div class="featured-mini-meta">
                  <span style="color: var(--grid-teal); font-size: 0.86rem; font-weight: 600;">Expedientes técnicos</span>
                  <a href="#proyectos" data-route="proyectos" class="lifecycle-link">Abrir proyectos</a>
                </div>
              </div>
            </div>
          </div>

          <div class="ini-action-grid">
            <a href="#productos" data-route="productos" class="ini-img-btn">
              <img
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80"
                alt="Catálogo de paneles N-Type y kits solares"
                class="ini-img-btn-bg"
              >
              <div class="ini-img-btn-scrim"></div>
              <div class="ini-img-btn-content">
                <span class="ini-img-btn-eyebrow">Catálogo en MXN</span>
                <span class="ini-img-btn-title">Equipos y kits solares</span>
                <span class="ini-img-btn-desc">Módulos N-Type bifaciales, inversores híbridos y kits DAC listos para cotizar.</span>
                <span class="ini-img-btn-cta">
                  <i class="fa-solid fa-arrow-right"></i>
                  <span>Explorar productos</span>
                </span>
              </div>
            </a>

            <a href="#bess" data-route="bess" class="ini-img-btn">
              <img
                src="https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=1000&q=80"
                alt="Sistemas de almacenamiento BESS para residencia y comercio"
                class="ini-img-btn-bg"
              >
              <div class="ini-img-btn-scrim"></div>
              <div class="ini-img-btn-content">
                <span class="ini-img-btn-eyebrow">Respaldo y arbitraje</span>
                <span class="ini-img-btn-title">Almacenamiento BESS</span>
                <span class="ini-img-btn-desc">Bancos LiFePO4 residenciales y comerciales para tarifa GDMTH y respaldo continuo.</span>
                <span class="ini-img-btn-cta">
                  <i class="fa-solid fa-arrow-right"></i>
                  <span>Ver soluciones BESS</span>
                </span>
              </div>
            </a>

            <a href="#cotizar" data-route="cotizar" class="ini-img-btn">
              <img
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80"
                alt="Cotización personalizada y análisis de recibos CFE"
                class="ini-img-btn-bg"
              >
              <div class="ini-img-btn-scrim"></div>
              <div class="ini-img-btn-content">
                <span class="ini-img-btn-eyebrow">Diagnóstico CFE</span>
                <span class="ini-img-btn-title">Cotizar proyecto</span>
                <span class="ini-img-btn-desc">Evalúa tu consumo, interconexión y retorno de inversión sin costo inicial.</span>
                <span class="ini-img-btn-cta">
                  <i class="fa-solid fa-arrow-right"></i>
                  <span>Solicitar propuesta</span>
                </span>
              </div>
            </a>
          </div>
        </div>
      `;
    },
    init() {
      const appState = window.state;
      const slider = document.getElementById('sunAngleSlider');
      const box = document.getElementById('iniSolarCanvasBox');

      if (appState && appState.sunAuto === undefined) appState.sunAuto = true;
      if (appState && appState.sunAutoLast === undefined) appState.sunAutoLast = performance.now();
      if (appState && appState.lastTelemetryUpdate === undefined) appState.lastTelemetryUpdate = 0;

      let autoResumeTimer = null;

      if (slider) {
        const handleSliderChange = (e) => {
          if (appState) appState.sunAuto = false;
          updateSolarTelemetry(e.target.value);
          
          clearTimeout(autoResumeTimer);
          autoResumeTimer = setTimeout(() => {
            if (appState) {
              appState.sunAuto = true;
              appState.sunAutoLast = performance.now();
            }
          }, 5000);
        };

        const handleSliderStart = () => {
          if (appState) appState.sunAuto = false;
          clearTimeout(autoResumeTimer);
        };

        const handleSliderEnd = () => {
          clearTimeout(autoResumeTimer);
          autoResumeTimer = setTimeout(() => {
            if (appState) {
              appState.sunAuto = true;
              appState.sunAutoLast = performance.now();
            }
          }, 5000);
        };

        slider.addEventListener('input', handleSliderChange);
        slider.addEventListener('change', handleSliderChange);
        slider.addEventListener('pointerdown', handleSliderStart);
        slider.addEventListener('touchstart', handleSliderStart, { passive: true });
        slider.addEventListener('pointerup', handleSliderEnd);
        slider.addEventListener('touchend', handleSliderEnd);
      }

      if (box && appState) {
        box.addEventListener('mousemove', (e) => {
          const rect = box.getBoundingClientRect();
          appState.pointerOffsetX = ((e.clientX - rect.left) / rect.width) - 0.5;
          appState.pointerOffsetY = ((e.clientY - rect.top) / rect.height) - 0.5;
          if (isReducedMotion()) {
            renderSolarFrame(0);
          }
        });

        box.addEventListener('mouseleave', () => {
          appState.pointerOffsetX = 0;
          appState.pointerOffsetY = 0;
          if (isReducedMotion()) {
            renderSolarFrame(0);
          }
        });
      }

      if (!window._heroResizeBound) {
        window._heroResizeBound = true;
        window.addEventListener('resize', () => {
          resizeHeroCanvas();
          if (isReducedMotion()) {
            renderSolarFrame(0);
          }
        });
      }

      if (animFrameId) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
      }

      resizeHeroCanvas();
      updateSolarTelemetry(appState ? appState.sunPercent : 52);

      if (isReducedMotion()) {
        renderSolarFrame(0);
      } else {
        requestAnimationFrame(() => {
          resizeHeroCanvas();
          updateSolarTelemetry(appState ? appState.sunPercent : 52);
        });
        animFrameId = requestAnimationFrame(drawSolarBannerScene);
      }
    }
  });
})();
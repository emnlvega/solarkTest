(function () {
  const BESS_SOLUTIONS = [
    {
      sku: 'BESS-GDMTH-300',
      name: 'Sistema BESS Industrial 300 kW (Alianza Grupo 6 × SolarK)',
      price: 3885000
    }
  ];

  function getInitialHour() {
    const now = new Date();
    const raw = now.getHours() + now.getMinutes() / 60;
    const snapped = Math.round(raw * 2) / 2;
    return Math.max(0, Math.min(23.5, snapped));
  }

  let bessCanvas = null;
  let bessCtx = null;
  let canvasWidth = 0;
  let canvasHeight = 0;
  let animFrameId = null;
  let clockTimerId = null;
  let isAutoAdvancing = true;
  let bessHour = getInitialHour();
  let bessSeason = 'verano';
  let bessUsagePct = 100;
  let pointerOffsetX = 0;
  let pointerOffsetY = 0;
  let rootStyleCache = null;

  function isOnBessRoute() {
    if (typeof window === 'undefined') return false;
    if (window.state && typeof window.state.activeRoute === 'string') {
      return window.state.activeRoute === 'bess';
    }
    return Boolean(document.getElementById('bessHeroBanner'));
  }

  function getRootVar(name, fallback) {
    if (!rootStyleCache && typeof document !== 'undefined' && document.documentElement) {
      rootStyleCache = getComputedStyle(document.documentElement);
    }
    if (!rootStyleCache) return fallback;
    const val = rootStyleCache.getPropertyValue(name).trim();
    return val || fallback;
  }

  function resolveColorToken(name, fallback) {
    const raw = getRootVar(name, fallback);
    if (!raw) return fallback;
    if (!raw.includes('var(')) return raw;
    const match = raw.match(/var\(\s*(--[\w-]+)\s*(?:,\s*([^)]+))?\)/);
    if (match) {
      return resolveColorToken(match[1], match[2] ? match[2].trim() : fallback);
    }
    return fallback;
  }

  function isReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function isMobileViewport() {
    return window.innerWidth < 768;
  }

  function applyMobileHeroLayout() {
    const banner = document.getElementById('bessHeroBanner');
    const heroInner = banner ? banner.querySelector('.bess-hero-inner') : null;
    const mainRow = banner ? banner.querySelector('.hero-main-row') : null;
    const textCol = mainRow ? mainRow.firstElementChild : null;
    const consoleBox = banner ? banner.querySelector('.bess-hero-console') : null;
    const stageEl = document.getElementById('bessMobileAnimStage');
    const mobileMount = document.getElementById('bessMobileCanvasMount');
    const desktopMount = document.getElementById('bessDesktopCanvasMount');
    const overlayEl = banner ? banner.querySelector('.bess-hero-overlay') : null;
    const canvas = document.getElementById('bessHeroCanvas');
    const specBar = banner ? banner.querySelector('.hero-spec-bar') : null;
    const stripCells = banner ? banner.querySelectorAll('.hero-strip-cell') : [];
    const heroTitle = banner ? banner.querySelector('.hero-title') : null;
    const heroSubtitle = banner ? banner.querySelector('.hero-subtitle') : null;
    const ctaRow = banner ? banner.querySelector('.hero-cta-row') : null;
    const sliderMeta = consoleBox ? consoleBox.querySelector('.console-slider-meta') : null;
    const hourSlider = document.getElementById('bessHourSlider');
    const hourLabel = document.getElementById('bessHourLabel');
    const metricsRow = consoleBox ? consoleBox.querySelector('.console-metrics-row') : null;
    const seasonRow = consoleBox ? consoleBox.querySelector('.bess-season-row') : null;
    const topBar = consoleBox ? consoleBox.querySelector('.console-top-bar') : null;

    if (!banner) return;

    if (isMobileViewport()) {
      banner.style.setProperty('position', 'relative', 'important');
      banner.style.setProperty('min-height', 'auto', 'important');
      banner.style.setProperty('height', 'auto', 'important');
      banner.style.setProperty('overflow', 'hidden', 'important');
      banner.style.setProperty('background', 'var(--bg-void)', 'important');

      if (desktopMount) {
        desktopMount.style.setProperty('display', 'block', 'important');
        desktopMount.style.setProperty('position', 'absolute', 'important');
        desktopMount.style.setProperty('inset', '0', 'important');
        desktopMount.style.setProperty('width', '100%', 'important');
        desktopMount.style.setProperty('height', '100%', 'important');
        desktopMount.style.setProperty('z-index', '0', 'important');
        desktopMount.style.setProperty('pointer-events', 'none', 'important');
      }

      if (overlayEl) {
        overlayEl.style.setProperty('display', 'none', 'important');
      }

      if (heroInner) {
        heroInner.style.setProperty('padding', '0.5rem 1.25rem 1.75rem', 'important');
        heroInner.style.setProperty('gap', '1.15rem', 'important');
        heroInner.style.setProperty('justify-content', 'flex-start', 'important');
        heroInner.style.setProperty('position', 'relative', 'important');
        heroInner.style.setProperty('z-index', '2', 'important');
      }

      if (mainRow) {
        mainRow.style.setProperty('display', 'flex', 'important');
        mainRow.style.setProperty('flex-direction', 'column', 'important');
        mainRow.style.setProperty('gap', '1.15rem', 'important');
        mainRow.style.setProperty('align-items', 'stretch', 'important');
      }

      if (textCol) {
        textCol.style.setProperty('display', 'flex', 'important');
        textCol.style.setProperty('flex-direction', 'column', 'important');
        textCol.style.setProperty('order', '1', 'important');
      }

      if (heroTitle) {
        heroTitle.style.setProperty('display', 'block', 'important');
        heroTitle.style.setProperty('visibility', 'visible', 'important');
        heroTitle.style.setProperty('opacity', '1', 'important');
        heroTitle.style.setProperty('max-width', '100%', 'important');
        heroTitle.style.setProperty('margin-top', '0', 'important');
        heroTitle.style.setProperty('margin-bottom', '0.65rem', 'important');
        heroTitle.style.setProperty('order', '1', 'important');
      }

      if (heroSubtitle) {
        heroSubtitle.style.setProperty('display', 'block', 'important');
        heroSubtitle.style.setProperty('visibility', 'visible', 'important');
        heroSubtitle.style.setProperty('opacity', '0.9', 'important');
        heroSubtitle.style.setProperty('max-width', '100%', 'important');
        heroSubtitle.style.setProperty('margin-bottom', '1.1rem', 'important');
        heroSubtitle.style.setProperty('order', '2', 'important');
      }

      if (ctaRow) {
        ctaRow.style.setProperty('order', '3', 'important');
        ctaRow.style.setProperty('margin-bottom', '0', 'important');
      }

      if (stageEl) {
        stageEl.style.setProperty('display', 'block', 'important');
        stageEl.style.setProperty('width', '100%', 'important');
        stageEl.style.setProperty('height', '195px', 'important');
        stageEl.style.setProperty('margin', '0', 'important');
        stageEl.style.setProperty('border', 'none', 'important');
        stageEl.style.setProperty('background', 'transparent', 'important');
        stageEl.style.setProperty('overflow', 'visible', 'important');
        stageEl.style.setProperty('position', 'relative', 'important');
        stageEl.style.setProperty('order', '2', 'important');
        stageEl.style.setProperty('pointer-events', 'none', 'important');
      }

      if (mobileMount) {
        mobileMount.style.setProperty('display', 'none', 'important');
      }

      if (canvas) {
        canvas.style.setProperty('position', 'absolute', 'important');
        canvas.style.setProperty('inset', '0', 'important');
        canvas.style.setProperty('display', 'block', 'important');
        canvas.style.setProperty('width', '100%', 'important');
        canvas.style.setProperty('height', '100%', 'important');
        canvas.style.setProperty('z-index', '0', 'important');
        canvas.style.setProperty('pointer-events', 'none', 'important');
      }

      if (consoleBox) {
        consoleBox.style.setProperty('background', 'var(--bg-surface)', 'important');
        consoleBox.style.setProperty('background-image', 'none', 'important');
        consoleBox.style.setProperty('border', '1px solid var(--border)', 'important');
        consoleBox.style.setProperty('box-shadow', 'none', 'important');
        consoleBox.style.setProperty('padding', '1rem', 'important');
        consoleBox.style.setProperty('display', 'flex', 'important');
        consoleBox.style.setProperty('flex-direction', 'column', 'important');
        consoleBox.style.setProperty('order', '3', 'important');
      }

      if (sliderMeta) {
        sliderMeta.style.setProperty('order', '1', 'important');
        sliderMeta.style.setProperty('margin-top', '0', 'important');
      }

      if (hourSlider) {
        hourSlider.style.setProperty('order', '2', 'important');
        hourSlider.style.setProperty('margin-bottom', '0.6rem', 'important');
      }

      if (hourLabel) {
        hourLabel.style.setProperty('order', '3', 'important');
        hourLabel.style.setProperty('margin-bottom', '1rem', 'important');
      }

      if (topBar) {
        topBar.style.setProperty('order', '4', 'important');
      }

      if (metricsRow) {
        metricsRow.style.setProperty('order', '5', 'important');
      }

      if (seasonRow) {
        seasonRow.style.setProperty('order', '6', 'important');
      }

      if (specBar) {
        specBar.style.setProperty('display', 'grid', 'important');
        specBar.style.setProperty('grid-template-columns', 'repeat(2, minmax(0, 1fr))', 'important');
        specBar.style.setProperty('visibility', 'visible', 'important');
        specBar.style.setProperty('opacity', '1', 'important');
      }

      stripCells.forEach((cell) => {
        cell.style.setProperty('display', 'block', 'important');
        cell.style.setProperty('visibility', 'visible', 'important');
        cell.style.setProperty('opacity', '1', 'important');
      });
    } else {
      banner.style.removeProperty('position');
      banner.style.removeProperty('min-height');
      banner.style.removeProperty('height');
      banner.style.removeProperty('overflow');
      banner.style.removeProperty('background');

      if (desktopMount) {
        desktopMount.style.setProperty('display', 'block', 'important');
        desktopMount.style.setProperty('position', 'absolute', 'important');
        desktopMount.style.setProperty('inset', '0', 'important');
        desktopMount.style.setProperty('width', '100%', 'important');
        desktopMount.style.setProperty('height', '100%', 'important');
        desktopMount.style.setProperty('z-index', '0', 'important');
        desktopMount.style.setProperty('pointer-events', 'none', 'important');
      }

      if (overlayEl) {
        overlayEl.style.removeProperty('display');
      }

      if (heroInner) {
        heroInner.style.removeProperty('padding');
        heroInner.style.removeProperty('gap');
        heroInner.style.removeProperty('justify-content');
        heroInner.style.removeProperty('position');
        heroInner.style.removeProperty('z-index');
      }

      if (mainRow) {
        mainRow.style.removeProperty('display');
        mainRow.style.removeProperty('flex-direction');
        mainRow.style.removeProperty('gap');
        mainRow.style.removeProperty('align-items');
      }

      if (textCol) {
        textCol.style.removeProperty('display');
        textCol.style.removeProperty('flex-direction');
        textCol.style.removeProperty('order');
      }

      if (heroTitle) {
        heroTitle.style.removeProperty('display');
        heroTitle.style.removeProperty('visibility');
        heroTitle.style.removeProperty('opacity');
        heroTitle.style.removeProperty('max-width');
        heroTitle.style.removeProperty('margin-top');
        heroTitle.style.removeProperty('margin-bottom');
        heroTitle.style.removeProperty('order');
      }

      if (heroSubtitle) {
        heroSubtitle.style.removeProperty('display');
        heroSubtitle.style.removeProperty('visibility');
        heroSubtitle.style.removeProperty('opacity');
        heroSubtitle.style.removeProperty('max-width');
        heroSubtitle.style.removeProperty('margin-bottom');
        heroSubtitle.style.removeProperty('order');
      }

      if (ctaRow) {
        ctaRow.style.removeProperty('order');
        ctaRow.style.removeProperty('margin-bottom');
      }

      if (consoleBox) {
        consoleBox.style.removeProperty('background');
        consoleBox.style.removeProperty('background-image');
        consoleBox.style.removeProperty('border');
        consoleBox.style.removeProperty('box-shadow');
        consoleBox.style.removeProperty('padding');
        consoleBox.style.removeProperty('display');
        consoleBox.style.removeProperty('flex-direction');
        consoleBox.style.removeProperty('order');
      }

      if (stageEl) {
        stageEl.style.setProperty('display', 'none', 'important');
        stageEl.style.removeProperty('width');
        stageEl.style.removeProperty('height');
        stageEl.style.removeProperty('margin');
        stageEl.style.removeProperty('border');
        stageEl.style.removeProperty('background');
        stageEl.style.removeProperty('overflow');
        stageEl.style.removeProperty('position');
        stageEl.style.removeProperty('order');
        stageEl.style.removeProperty('pointer-events');
      }

      if (mobileMount) {
        mobileMount.style.removeProperty('display');
        mobileMount.style.removeProperty('position');
        mobileMount.style.removeProperty('width');
        mobileMount.style.removeProperty('height');
        mobileMount.style.removeProperty('overflow');
      }

      if (canvas) {
        canvas.style.setProperty('position', 'absolute', 'important');
        canvas.style.setProperty('inset', '0', 'important');
        canvas.style.setProperty('display', 'block', 'important');
        canvas.style.setProperty('width', '100%', 'important');
        canvas.style.setProperty('height', '100%', 'important');
        canvas.style.setProperty('z-index', '0', 'important');
        canvas.style.removeProperty('pointer-events');
      }

      if (sliderMeta) {
        sliderMeta.style.removeProperty('order');
        sliderMeta.style.removeProperty('margin-top');
      }

      if (hourSlider) {
        hourSlider.style.removeProperty('order');
        hourSlider.style.removeProperty('margin-bottom');
      }

      if (hourLabel) {
        hourLabel.style.removeProperty('order');
        hourLabel.style.removeProperty('margin-bottom');
      }

      if (topBar) {
        topBar.style.removeProperty('order');
      }

      if (metricsRow) {
        metricsRow.style.removeProperty('order');
      }

      if (seasonRow) {
        seasonRow.style.removeProperty('order');
      }

      if (specBar) {
        specBar.style.removeProperty('display');
        specBar.style.removeProperty('grid-template-columns');
        specBar.style.removeProperty('visibility');
        specBar.style.removeProperty('opacity');
      }

      stripCells.forEach((cell) => {
        cell.style.removeProperty('display');
        cell.style.removeProperty('visibility');
        cell.style.removeProperty('opacity');
      });
    }
  }

  function stopAutoClock() {
    isAutoAdvancing = false;
    if (clockTimerId) {
      clearInterval(clockTimerId);
      clockTimerId = null;
    }
  }

  function startAutoClock() {
    stopAutoClock();
    if (isReducedMotion()) return;
    isAutoAdvancing = true;
    clockTimerId = setInterval(() => {
      if (!isAutoAdvancing) return;
      if (!isOnBessRoute()) return;
      const nextHour = (bessHour + 0.5) >= 24 ? 0 : bessHour + 0.5;
      updateBessTelemetry(nextHour);
    }, 1400);
  }

  function resizeBessCanvas() {
    const banner = document.getElementById('bessHeroBanner');
    bessCanvas = document.getElementById('bessHeroCanvas');
    if (!banner || !bessCanvas) return;
    bessCtx = bessCanvas.getContext('2d');
    if (!bessCtx) return;

    applyMobileHeroLayout();

    const mobileMode = isMobileViewport();
    const targetRect = banner.getBoundingClientRect();

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasWidth = Math.max(260, Math.round(targetRect.width || (mobileMode ? 320 : 1200)));
    canvasHeight = mobileMode
      ? Math.max(210, Math.round(targetRect.height || 230))
      : Math.max(460, Math.round(targetRect.height || 540));

    bessCanvas.width = Math.round(canvasWidth * dpr);
    bessCanvas.height = Math.round(canvasHeight * dpr);
    bessCanvas.style.setProperty('width', `${canvasWidth}px`, 'important');
    bessCanvas.style.setProperty('height', `${canvasHeight}px`, 'important');
    bessCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getTariffState(hour) {
    if (bessSeason === 'verano') {
      if (hour >= 14 && hour < 18) {
        return {
          period: 'Luz Cara (Punta)',
          mode: 'Usando Batería',
          rate: 1.2850,
          flowDir: -1,
          stateKey: 'discharging',
          isPeak: true,
          isBase: false,
          hint: 'Hora cara en verano (14:00–18:00): usamos la batería'
        };
      }
      if (hour < 6) {
        return {
          period: 'Madrugada Fresca',
          mode: 'Cargando Batería',
          rate: 0.6129,
          flowDir: 1,
          stateKey: 'charging',
          isPeak: false,
          isBase: true,
          hint: 'Madrugada en verano: llenamos la batería para la tarde'
        };
      }
      return {
        period: 'Horario Intermedio',
        mode: 'Cuidando Picos',
        rate: 0.9220,
        flowDir: 0,
        stateKey: 'peakShaving',
        isPeak: false,
        isBase: false,
        hint: 'Horario normal de verano (06:00–14:00 y 18:00–24:00)'
      };
    }

    if (hour < 17 || hour >= 22) {
      return {
        period: 'Luz Barata (Base)',
        mode: 'Cargando Batería',
        rate: 0.6129,
        flowDir: 1,
        stateKey: 'charging',
        isPeak: false,
        isBase: true,
        hint: 'Hora barata en invierno (00:00–17:00 y 22:00–24:00)'
      };
    }

    return {
      period: 'Horario Intermedio',
      mode: 'Cuidando Picos',
      rate: 0.9220,
      flowDir: 0,
      stateKey: 'peakShaving',
      isPeak: false,
      isBase: false,
      hint: 'Horario de tarde en invierno (17:00–22:00)'
    };
  }

  function drawHomeStructure(ctx, hx, hy, hw, hh, isActiveLoad, accentColor, timeMs) {
    const roofPeakY = hy - hh * 0.45;
    const roofOverhang = Math.max(8, hw * 0.14);
    const wallFill = resolveColorToken('--house-wall-fill', resolveColorToken('--bg-surface', '#121212'));
    const roofFill = resolveColorToken('--house-roof-fill', resolveColorToken('--bg-elevated', '#1c1c1c'));
    const doorFill = resolveColorToken('--house-door-fill', resolveColorToken('--bg-void', '#080808'));
    const doorStroke = resolveColorToken('--house-door-stroke', resolveColorToken('--border-strong', '#444444'));
    const goldBright = resolveColorToken('--gold-bright', resolveColorToken('--gold', '#f5b82e'));
    const bgSurface = resolveColorToken('--bg-surface', resolveColorToken('--bg-void', '#121212'));

    ctx.fillStyle = wallFill;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.rect(hx, hy, hw, hh);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = roofFill;
    ctx.beginPath();
    ctx.moveTo(hx - roofOverhang, hy);
    ctx.lineTo(hx + hw * 0.5, roofPeakY);
    ctx.lineTo(hx + hw + roofOverhang, hy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const winW = hw * 0.24;
    const winH = hh * 0.28;
    const winY = hy + hh * 0.24;
    const win1X = hx + hw * 0.16;
    const win2X = hx + hw * 0.6;
    const glow = isActiveLoad ? (0.35 + 0.25 * Math.sin(timeMs * 0.005)) : 0.08;

    [win1X, win2X].forEach((wx) => {
      ctx.fillStyle = isActiveLoad
        ? `color-mix(in srgb, ${goldBright} ${Math.round(glow * 100)}%, transparent)`
        : `color-mix(in srgb, ${bgSurface} 75%, transparent)`;
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1.1;
      ctx.fillRect(wx, winY, winW, winH);
      ctx.strokeRect(wx, winY, winW, winH);
    });

    const doorW = hw * 0.22;
    const doorH = hh * 0.36;
    ctx.fillStyle = doorFill;
    ctx.strokeStyle = doorStroke;
    ctx.fillRect(hx + hw * 0.39, hy + hh - doorH, doorW, doorH);
    ctx.strokeRect(hx + hw * 0.39, hy + hh - doorH, doorW, doorH);
  }

  function renderBessFrame(timeMs) {
    if (!isOnBessRoute()) return;

    if (!bessCtx || canvasWidth === 0 || canvasHeight === 0) {
      resizeBessCanvas();
    }
    if (!bessCtx || canvasWidth <= 0 || canvasHeight <= 0) return;

    const ctx = bessCtx;
    const tariff = getTariffState(bessHour);
    const phase = isReducedMotion() ? 0.5 : (timeMs * 0.00065) % 1;
    const pulseWave = isReducedMotion() ? 0.5 : 0.5 + 0.5 * Math.sin(timeMs * 0.005);
    const isDesktop = canvasWidth >= 1080;
    const isCompact = canvasWidth < 768;

    let stageTop = 0;
    let stageHeight = canvasHeight;
    if (isCompact) {
      const bannerEl = document.getElementById('bessHeroBanner');
      const stageEl = document.getElementById('bessMobileAnimStage');
      if (bannerEl && stageEl) {
        const bRect = bannerEl.getBoundingClientRect();
        const sRect = stageEl.getBoundingClientRect();
        if (sRect.height > 0) {
          stageTop = Math.max(0, sRect.top - bRect.top);
          stageHeight = sRect.height;
        }
      }
    }

    const bgDeep = resolveColorToken('--canvas-bg-deep', resolveColorToken('--bg-void', '#080808'));
    const bgDischarge = resolveColorToken('--canvas-bg-discharge', resolveColorToken('--bg-elevated', '#1c1c1c'));
    const bgCharge = resolveColorToken('--canvas-bg-charge', resolveColorToken('--bg-surface', '#121212'));
    const bgPeak = resolveColorToken('--canvas-bg-peak', resolveColorToken('--bg-surface', '#121212'));
    const goldBright = resolveColorToken('--gold-bright', resolveColorToken('--gold', '#f5b82e'));
    const gridTeal = resolveColorToken('--grid-teal', resolveColorToken('--gold', '#14b8a6'));
    const gold = resolveColorToken('--gold', resolveColorToken('--gold-bright', '#eab308'));
    const glowEnd = resolveColorToken('--canvas-glow-end', 'transparent');
    const floorLine = resolveColorToken('--canvas-floor-line', resolveColorToken('--border-gold', '#555555'));
    const homeAccentDischarge = resolveColorToken('--canvas-home-accent-discharge', goldBright);
    const homeAccentDefault = resolveColorToken('--canvas-home-accent-default', gridTeal);
    const labelMuted = resolveColorToken('--canvas-label-muted', resolveColorToken('--text-muted', '#a3a3a3'));
    const fontBody = resolveColorToken('--font-body', 'sans-serif');
    const wallFill = resolveColorToken('--house-wall-fill', resolveColorToken('--bg-surface', '#121212'));
    const unitStrokeDischarge = resolveColorToken('--canvas-unit-stroke-discharge', goldBright);
    const unitStrokeCharging = resolveColorToken('--canvas-unit-stroke-charging', gridTeal);
    const unitStrokePeak = resolveColorToken('--canvas-unit-stroke-peak', gold);
    const unitTrimStroke = resolveColorToken('--canvas-unit-trim-stroke', resolveColorToken('--border-strong', '#444444'));
    const cellTopCharge = resolveColorToken('--canvas-cell-top-charge', gridTeal);
    const cellTopDischarge = resolveColorToken('--canvas-cell-top-discharge', goldBright);
    const cellActiveDischarge = resolveColorToken('--canvas-cell-active-discharge', resolveColorToken('--gold-dim', '#7c5812'));
    const cellActiveCharge = resolveColorToken('--canvas-cell-active-charge', resolveColorToken('--grid-teal-dim', '#115e59'));
    const cellInactiveFill = resolveColorToken('--canvas-cell-inactive-fill', resolveColorToken('--bg-surface', '#121212'));
    const cellActiveStrokeDischarge = resolveColorToken('--canvas-cell-active-stroke-discharge', goldBright);
    const cellActiveStrokeCharge = resolveColorToken('--canvas-cell-active-stroke-charge', gridTeal);
    const cellInactiveStroke = resolveColorToken('--canvas-cell-inactive-stroke', resolveColorToken('--border', '#2a2a2a'));
    const busLineCharge = resolveColorToken('--canvas-bus-line-charge', gridTeal);
    const busLineDischarge = resolveColorToken('--canvas-bus-line-discharge', goldBright);
    const busMainCharge = resolveColorToken('--canvas-bus-main-charge', gridTeal);
    const busMainDischarge = resolveColorToken('--canvas-bus-main-discharge', goldBright);
    const railStroke = resolveColorToken('--canvas-rail-stroke', resolveColorToken('--border', '#2a2a2a'));
    const railFillCharge = resolveColorToken('--canvas-rail-fill-charge', resolveColorToken('--grid-teal-dim', '#115e59'));
    const railFillDefault = resolveColorToken('--canvas-rail-fill-default', resolveColorToken('--gold-dim', '#7c5812'));

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const bgGrad = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
    bgGrad.addColorStop(0, bgDeep);
    bgGrad.addColorStop(0.5, tariff.stateKey === 'discharging' ? bgDischarge : tariff.stateKey === 'charging' ? bgCharge : bgPeak);
    bgGrad.addColorStop(1, bgDeep);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    const offsetX = isCompact ? 0 : pointerOffsetX * 16;
    const offsetY = isCompact ? 0 : pointerOffsetY * 10;
    const coreX = canvasWidth * (isDesktop ? 0.56 : isCompact ? 0.5 : 0.58) + offsetX;
    const coreY = isCompact
      ? stageTop + stageHeight * 0.48
      : canvasHeight * (isDesktop ? 0.42 : 0.46) + offsetY;
    const glowPct = Math.round((0.2 + pulseWave * 0.12) * 100);
    const glowColor = tariff.stateKey === 'discharging'
      ? `color-mix(in srgb, ${goldBright} ${glowPct}%, transparent)`
      : tariff.stateKey === 'charging'
        ? `color-mix(in srgb, ${gridTeal} ${glowPct}%, transparent)`
        : `color-mix(in srgb, ${gold} 16%, transparent)`;
    const coreBloom = ctx.createRadialGradient(coreX, coreY, 14, coreX, coreY, Math.max(canvasWidth, canvasHeight) * 0.55);
    coreBloom.addColorStop(0, glowColor);
    coreBloom.addColorStop(1, glowEnd);
    ctx.fillStyle = coreBloom;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    const floorY = isCompact
      ? stageTop + stageHeight * 0.72
      : canvasHeight * (isDesktop ? 0.66 : 0.72);
    ctx.strokeStyle = floorLine;
    ctx.lineWidth = 0;
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    ctx.lineTo(canvasWidth, floorY);


    const unitCount = 4;
    const unitW = isDesktop
      ? Math.min(112, canvasWidth * 0.088)
      : isCompact
        ? Math.max(32, Math.min(46, Math.floor((canvasWidth - 116) / 4.5)))
        : Math.min(68, canvasWidth * 0.14);
    const unitH = isDesktop
      ? Math.min(250, canvasHeight * 0.41)
      : isCompact
        ? Math.min(92, Math.max(74, stageHeight * 0.47))
        : Math.min(175, canvasHeight * 0.32);
    const gap = isDesktop
      ? Math.min(20, canvasWidth * 0.018)
      : isCompact
        ? Math.max(4, Math.min(7, canvasWidth * 0.015))
        : Math.min(10, canvasWidth * 0.02);
    const totalW = unitCount * unitW + (unitCount - 1) * gap;

    const homeW = isDesktop
      ? Math.min(136, canvasWidth * 0.11)
      : isCompact
        ? Math.max(44, Math.min(58, canvasWidth * 0.15))
        : Math.min(82, canvasWidth * 0.18);
    const homeH = isDesktop
      ? Math.min(108, canvasHeight * 0.18)
      : isCompact
        ? Math.min(44, stageHeight * 0.23)
        : Math.min(72, canvasHeight * 0.13);
    const homeGap = isDesktop
      ? Math.max(48, canvasWidth * 0.045)
      : isCompact
        ? Math.max(12, Math.min(18, canvasWidth * 0.038))
        : Math.max(18, canvasWidth * 0.035);

    const groupW = homeW + homeGap + totalW;
    const startX = isCompact
      ? Math.max(16 + homeW + homeGap, (canvasWidth - groupW) * 0.5 + homeW + homeGap)
      : coreX - totalW * 0.42;
    const topY = floorY - unitH;

    const chargeProgress = isReducedMotion() ? 0.5 : (timeMs * 0.00014) % 1;
    let socRatio = 0.78;
    if (tariff.stateKey === 'discharging') {
      socRatio = Math.max(0.2, 0.88 - ((bessHour - 14) / 4) * 0.58);
    } else if (tariff.stateKey === 'charging') {
      socRatio = 0.2 + 0.78 * chargeProgress;
    }

    const busY = Math.max(stageTop + 12, topY - (isCompact ? 14 : 26));
    const homeX = isCompact ? (startX - homeGap - homeW) : Math.max(12, startX - homeGap - homeW);
    const homeY = floorY - homeH;
    const homeAccent = tariff.stateKey === 'discharging' ? homeAccentDischarge : homeAccentDefault;
    const homeLineY = homeY + homeH * 0.45;

    ctx.strokeStyle = homeAccent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(homeX + homeW, homeLineY);
    ctx.lineTo(startX, homeLineY);
    ctx.stroke();

    const homePulsePos = tariff.flowDir < 0 ? (1 - phase) : phase;
    const homePulseX = (homeX + homeW) + homePulsePos * (startX - (homeX + homeW));
    ctx.fillStyle = tariff.stateKey === 'discharging' ? goldBright : gridTeal;
    ctx.fillRect(homePulseX - 7, homeLineY - 2.5, 14, 5);

    drawHomeStructure(
      ctx,
      homeX,
      homeY,
      homeW,
      homeH,
      tariff.stateKey === 'discharging' || tariff.stateKey === 'peakShaving',
      homeAccent,
      timeMs
    );

    ctx.fillStyle = labelMuted;
    ctx.font = `600 ${isCompact ? '8.5px' : '10px'} ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText('CASA / CARGA', homeX, floorY + 12);

    const cells = 6;
    const padX = isCompact ? 3.5 : 8;
    const headerPad = isCompact ? 18 : 34;
    const cellAreaTop = topY + headerPad;
    const cellAreaH = Math.max(22, unitH - headerPad - 8);
    const cellGap = isCompact ? 2.5 : 5;
    const cellH = (cellAreaH - cellGap * (cells - 1)) / cells;
    const activeCells = Math.max(1, Math.min(cells, Math.round(cells * socRatio)));
    const topActiveIndex = activeCells - 1;

    for (let i = 0; i < unitCount; i++) {
      const ux = startX + i * (unitW + gap);

      ctx.fillStyle = wallFill;
      ctx.strokeStyle = tariff.stateKey === 'discharging'
        ? unitStrokeDischarge
        : tariff.stateKey === 'charging'
          ? unitStrokeCharging
          : unitStrokePeak;
      ctx.lineWidth = 1.6;
      ctx.fillRect(ux, topY, unitW, unitH);
      ctx.strokeRect(ux, topY, unitW, unitH);

      ctx.strokeStyle = unitTrimStroke;
      ctx.lineWidth = 1;
      ctx.strokeRect(ux + padX, topY + 6, unitW - padX * 2, isCompact ? 9 : 20);

      for (let c = 0; c < cells; c++) {
        const cellIndexFromBottom = cells - 1 - c;
        const cy = cellAreaTop + c * (cellH + cellGap);
        const isActive = cellIndexFromBottom < activeCells;
        const isTopActive = isActive && cellIndexFromBottom === topActiveIndex && (tariff.stateKey === 'charging' || tariff.stateKey === 'discharging');

        ctx.fillStyle = isTopActive
          ? (tariff.stateKey === 'charging' ? cellTopCharge : cellTopDischarge)
          : isActive
            ? (tariff.stateKey === 'discharging' ? cellActiveDischarge : cellActiveCharge)
            : cellInactiveFill;
        ctx.strokeStyle = (isTopActive || isActive)
          ? (tariff.stateKey === 'discharging' ? cellActiveStrokeDischarge : cellActiveStrokeCharge)
          : cellInactiveStroke;
        ctx.lineWidth = 1;
        ctx.fillRect(ux + padX, cy, unitW - padX * 2, cellH);
        ctx.strokeRect(ux + padX, cy, unitW - padX * 2, cellH);
      }

      ctx.strokeStyle = tariff.stateKey === 'charging'
        ? busLineCharge
        : busLineDischarge;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(ux + unitW * 0.5, topY);
      ctx.lineTo(ux + unitW * 0.5, busY);
      ctx.stroke();

      if (tariff.stateKey === 'charging' || tariff.stateKey === 'discharging') {
        const travel = topY - busY;
        const dropY = tariff.stateKey === 'charging'
          ? busY + phase * travel
          : topY - phase * travel;
        ctx.fillStyle = tariff.stateKey === 'charging' ? gridTeal : goldBright;
        ctx.fillRect(ux + unitW * 0.5 - 2.5, dropY - 2.5, 5, 5);
      }
    }

    const busLeft = Math.max(10, startX - 570);
    const busRight = Math.min(canvasWidth);
    ctx.strokeStyle = tariff.stateKey === 'charging'
      ? busMainCharge
      : busMainDischarge;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(busLeft, busY);
    ctx.lineTo(busRight, busY);
    ctx.stroke();

    if (tariff.stateKey === 'charging' || tariff.stateKey === 'discharging') {
      for (let p = 0; p < 3; p++) {
        const pPhase = (phase + p / 3) % 1;
        const dirPos = tariff.flowDir >= 0 ? pPhase : (1 - pPhase);
        const pulseX = busLeft + dirPos * (busRight - busLeft);
        ctx.fillStyle = tariff.stateKey === 'charging' ? gridTeal : goldBright;
        ctx.fillRect(pulseX - 8, busY - 2.5, 16, 5);
      }
    } else {
      const capX = (busLeft + busRight) * 0.5 + Math.sin(timeMs * 0.004) * 14;
      ctx.fillStyle = goldBright;
      ctx.fillRect(capX - 6, busY - 2.5, 12, 5);
    }

    const railY = floorY + (isCompact ? 18 : 26);
    const railW = isCompact
      ? Math.max(180, canvasWidth - 40)
      : Math.min(totalW + 28, canvasWidth * 0.78);
    const railX = isCompact
      ? 20
      : Math.max(12, Math.min(canvasWidth - railW - 12, startX + totalW * 0.5 - railW * 0.5));
    ctx.strokeStyle = railStroke;
    ctx.lineWidth = 1;
    ctx.strokeRect(railX, railY, railW, 9);

    const barFillW = railW * socRatio;
    ctx.fillStyle = tariff.stateKey === 'charging'
      ? railFillCharge
      : railFillDefault;
    ctx.fillRect(railX, railY, barFillW, 9);

    for (let t = 1; t < 4; t++) {
      const tx = railX + (railW / 4) * t;
      ctx.beginPath();
      ctx.moveTo(tx, railY - 2.5);
      ctx.lineTo(tx, railY + 11.5);
      ctx.stroke();
    }

    ctx.fillStyle = labelMuted;
    ctx.font = `600 ${isCompact ? '10px' : '10.5px'} ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText(`CARGA: ${Math.round(socRatio * 100)}%`, railX, railY + 21);
    ctx.textAlign = 'right';
    ctx.fillStyle = tariff.stateKey === 'charging' ? gridTeal : goldBright;
    ctx.fillText(tariff.mode.toUpperCase(), railX + railW, railY + 21);
    ctx.textAlign = 'left';
  }

  function drawBessBannerScene(timeMs) {
    renderBessFrame(timeMs);
    if (!isReducedMotion() && isOnBessRoute()) {
      animFrameId = requestAnimationFrame(drawBessBannerScene);
    } else {
      animFrameId = null;
    }
  }

  function formatHourLabel(hourVal) {
    const hrs = Math.floor(hourVal);
    const mins = Math.round((hourVal - hrs) * 60);
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')} hrs`;
  }

  function updateBessTelemetry(hourVal) {
    const parsed = Number(hourVal);
    bessHour = Number.isFinite(parsed) ? Math.max(0, Math.min(23.5, parsed)) : getInitialHour();
    const tariff = getTariffState(bessHour);
    const formattedTime = formatHourLabel(bessHour);

    const sliderEl = document.getElementById('bessHourSlider');
    const aboveTimeEl = document.getElementById('bessSliderTimeVal');
    const periodEl = document.getElementById('bessHudPeriod');
    const rateEl = document.getElementById('bessHudRate');
    const modeEl = document.getElementById('bessHudMode');
    const labelEl = document.getElementById('bessHourLabel');

    if (sliderEl && Number(sliderEl.value) !== bessHour) {
      sliderEl.value = String(bessHour);
    }
    if (aboveTimeEl) aboveTimeEl.textContent = formattedTime;
    if (periodEl) {
      periodEl.textContent = tariff.period;
      periodEl.style.color = tariff.stateKey === 'discharging' ? 'var(--gold-bright)' : 'var(--grid-teal)';
    }
    if (rateEl) rateEl.textContent = `$${tariff.rate.toFixed(4)}`;
    if (modeEl) {
      modeEl.textContent = tariff.mode;
      modeEl.style.color = tariff.stateKey === 'charging' ? 'var(--grid-teal)' : 'var(--gold-bright)';
    }
    if (labelEl) labelEl.textContent = tariff.hint;

    renderBessFrame(performance.now ? performance.now() : 0);
  }

  function updateArbitrageSimulator(pct) {
    const parsed = Number(pct);
    bessUsagePct = Number.isFinite(parsed) ? Math.max(25, Math.min(100, parsed)) : 100;
    const displacedKwh = Math.round(20000 * (bessUsagePct / 100));
    const monthlySavings = Math.round(displacedKwh * 0.6040);
    const annualSavings = monthlySavings * 12;

    const sliderEl = document.getElementById('bessUsageSlider');
    const pctEl = document.getElementById('bessSimPctLabel');
    const kwhEl = document.getElementById('bessSimKwhVal');
    const monthEl = document.getElementById('bessSimMonthVal');
    const yearEl = document.getElementById('bessSimYearVal');
    const barEl = document.getElementById('bessSvgBarFill');

    if (sliderEl && Number(sliderEl.value) !== bessUsagePct) {
      sliderEl.value = String(bessUsagePct);
    }
    if (pctEl) pctEl.textContent = `${bessUsagePct}% de la batería`;
    if (kwhEl) kwhEl.textContent = `${displacedKwh.toLocaleString('es-MX')} kWh`;
    if (monthEl) monthEl.textContent = `$${monthlySavings.toLocaleString('es-MX')} MXN`;
    if (yearEl) yearEl.textContent = `$${annualSavings.toLocaleString('es-MX')} MXN`;
    if (barEl) {
      const targetWidth = Math.round(340 * (bessUsagePct / 100));
      barEl.setAttribute('width', String(targetWidth));
    }
  }

  function mountCanvasInSlot() {
    const canvas = document.getElementById('bessHeroCanvas');
    const desktopSlot = document.getElementById('bessDesktopCanvasMount');
    if (!canvas || !desktopSlot) return;

    if (canvas.parentElement !== desktopSlot) {
      desktopSlot.appendChild(canvas);
    }

    applyMobileHeroLayout();
  }

  registerPage('bess', {
    render() {
      rootStyleCache = null;
      const initialHour = getInitialHour();
      const initialTariff = getTariffState(initialHour);
      const initialTimeStr = formatHourLabel(initialHour);

      return `
        <section class="monumental-hero bess-hero-banner" id="bessHeroBanner">
          <div id="bessDesktopCanvasMount" class="bess-desktop-canvas-mount">
            <canvas class="hero-banner-canvas" id="bessHeroCanvas" aria-label="Baterías grandes enviando energía a una casa y fábrica"></canvas>
          </div>
          <div class="hero-banner-overlay bess-hero-overlay"></div>

          <div class="container hero-content-layer bess-hero-inner">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">Una alcancía de luz para tu negocio</h1>

                <p class="hero-subtitle">
                  Guardamos energía cuando la luz está barata y la usamos cuando está cara, para que tu negocio pague menos y no pare si se va la luz.
                </p>

                <div class="hero-cta-row">
                  <a href="#bess-residencial" data-route="bess-residencial" class="btn-secondary">
                    <span>BESS Residencial</span>
                  </a>
                  <a href="#bess-comercial" data-route="bess-comercial" class="btn-secondary">
                    <span>BESS Comercial</span>
                  </a>
                  <a href="#bess-industrial" data-route="bess-industrial" class="btn-primary">
                    <span>BESS Industrial</span>
                  </a>
                </div>
              </div>

              <div id="bessMobileAnimStage" class="bess-mobile-anim-stage" aria-hidden="true">
                <div id="bessMobileCanvasMount" class="bess-mobile-canvas-inner"></div>
              </div>

              <div class="hero-telemetry-console bess-hero-console">
                <div class="console-top-bar">
                  <span>¿Qué hace la batería a esta hora?</span>
                  <span class="console-time-val">Tijuana · GDMTH</span>
                </div>

                <div class="console-metrics-row">
                  <div class="console-mini-stat">
                    <span>Momento</span>
                    <strong id="bessHudPeriod">${initialTariff.period}</strong>
                  </div>
                  <div class="console-mini-stat">
                    <span>Precio luz</span>
                    <strong id="bessHudRate">$${initialTariff.rate.toFixed(4)}</strong>
                  </div>
                  <div class="console-mini-stat">
                    <span>Batería</span>
                    <strong id="bessHudMode">${initialTariff.mode}</strong>
                  </div>
                </div>

                <div class="bess-season-row">
                  <button type="button" class="filter-tab btn-compact bess-season-btn bess-season-btn-reset active" data-season="verano">Verano (May–Oct)</button>
                  <button type="button" class="filter-tab btn-compact bess-season-btn bess-season-btn-reset" data-season="invierno">Invierno (Nov–Abr)</button>
                </div>

                <div class="console-slider-meta">
                  <label for="bessHourSlider">Hora del día</label>
                  <span id="bessSliderTimeVal" class="console-time-val">${initialTimeStr}</span>
                </div>
                <input type="range" id="bessHourSlider" min="0" max="23.5" step="0.5" value="${initialHour}" aria-label="Cambiar hora del día para ver qué hace la batería">
                <div class="bess-hour-hint" id="bessHourLabel">${initialTariff.hint}</div>
              </div>
            </div>

            <div class="hero-spec-bar">
              <div class="hero-strip-cell">
                <div class="metric-val">$0.6040</div>
                <div class="metric-label">Lo que ganas por cada unidad movida</div>
              </div>
              <div class="hero-strip-cell">
                <div class="metric-val">90%</div>
                <div class="metric-label">Energía útil que regresa</div>
              </div>
              <div class="hero-strip-cell">
                <div class="metric-val">$70–75k</div>
                <div class="metric-label">Ahorro al mes estimado</div>
              </div>
              <div class="hero-strip-cell">
                <div class="metric-val">54 meses</div>
                <div class="metric-label">Tiempo aprox. para pagarse sola</div>
              </div>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container-2">
            <div class="section-header">
              <h2 class="section-title-2">¿Cómo funciona? Como una alcancía de luz</h2>
              <p class="section-desc-2">
                Los paneles solares y las baterías trabajan juntos: unos hacen energía con el sol y las otras la guardan para el mejor momento.
              </p>
            </div>

            <div class="lifecycle-list">
              <div class="lifecycle-row">
                <span class="lifecycle-num">Invierno</span>
                <h3 class="lifecycle-title">Llenamos cuando está barata</h3>
                <p class="lifecycle-text">En horario Base (00:00–17:00 y 22:00–24:00) la luz cuesta menos ($0.6129). Guardamos energía en la batería para tenerla lista.</p>
                <span class="lifecycle-link bess-lifecycle-static">$0.6810 costo real</span>
              </div>

              <div class="lifecycle-row">
                <span class="lifecycle-num">De día</span>
                <h3 class="lifecycle-title">El sol ayuda en el día</h3>
                <p class="lifecycle-text">Los paneles solares dan luz mientras hay sol para que el edificio gaste menos de la calle.</p>
                <a href="#productos" data-route="productos" class="lifecycle-link">Ver paneles</a>
              </div>

              <div class="lifecycle-row">
                <span class="lifecycle-num">14:00–18:00</span>
                <h3 class="lifecycle-title">Gastamos cuando está cara</h3>
                <p class="lifecycle-text">En verano (14:00–18:00) la luz sube a $1.2850, así que usamos la energía guardada en vez de comprarla cara.</p>
                <span class="lifecycle-link bess-lifecycle-static">Ahorras $0.6040</span>
              </div>

              <div class="lifecycle-row">
                <span class="lifecycle-num">Apagones</span>
                <h3 class="lifecycle-title">Sigue prendido si se va la luz</h3>
                <p class="lifecycle-text">Si falla la luz en la calle, la batería entra rapidísimo para que las máquinas no se apaguen.</p>
                <a href="#cotizar" data-route="cotizar" class="lifecycle-link">Pedir ayuda</a>
              </div>
            </div>

            <div class="home-preview-grid">
              <div class="schematic-card">
                <div class="schematic-header">
                  <span>Así viaja la energía en tu nave</span>
                  <span class="schematic-eff">Revisa cada 15 min</span>
                </div>
                <div class="schematic-viewport">
                  <svg viewBox="0 0 640 310" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <line x1="36" y1="268" x2="604" y2="268" stroke="var(--border-strong)" stroke-dasharray="4 4" />

                    <rect x="36" y="34" width="164" height="84" fill="var(--bg-elevated)" stroke="var(--border-strong)" stroke-width="1.4" />
                    <text x="50" y="58" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">LUZ DE LA CALLE</text>
                    <text x="50" y="82" fill="var(--text-main)" font-family="Outfit, sans-serif" font-size="18" font-weight="700">Barata $0.6129</text>
                    <text x="50" y="104" fill="var(--gold-bright)" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600">Cara $1.2850</text>

                    <rect x="36" y="162" width="164" height="84" fill="var(--bg-elevated)" stroke="var(--gold)" stroke-width="1.4" />
                    <text x="50" y="186" fill="var(--gold-bright)" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">PANELES SOLARES</text>
                    <text x="50" y="210" fill="var(--text-main)" font-family="Outfit, sans-serif" font-size="18" font-weight="700">Sol del Día</text>
                    <text x="50" y="232" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="13">Ayuda de día</text>

                    <rect x="236" y="76" width="168" height="124" fill="var(--bg-void)" stroke="var(--gold-bright)" stroke-width="1.7" />
                    <text x="250" y="102" fill="var(--grid-teal)" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">CAJA DE BATERÍAS</text>
                    <text x="250" y="128" fill="var(--gold-bright)" font-family="Outfit, sans-serif" font-size="21" font-weight="700">300 kW</text>
                    <text x="250" y="152" fill="var(--text-main)" font-family="Plus Jakarta Sans, sans-serif" font-size="13">Guarda y protege</text>
                    <text x="250" y="176" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="12">Growatt + Dyness</text>

                    <rect x="440" y="76" width="164" height="124" fill="var(--bg-elevated)" stroke="var(--grid-teal)" stroke-width="1.5" />
                    <text x="454" y="102" fill="var(--grid-teal)" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">TU NAVE O PLANTA</text>
                    <text x="454" y="128" fill="var(--text-main)" font-family="Outfit, sans-serif" font-size="20" font-weight="700">10,000 m²</text>
                    <text x="454" y="152" fill="var(--gold-bright)" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600">Ahorra ~$70–75k/mes</text>
                    <text x="454" y="176" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="12">Pacífico · Otay · Natura</text>

                    <polyline points="200,76 218,76 218,118 236,118" stroke="var(--grid-teal)" stroke-width="1.6" fill="none" />
                    <polyline points="200,204 218,204 218,162 236,162" stroke="var(--gold)" stroke-width="1.6" fill="none" />
                    <line x1="404" y1="138" x2="440" y2="138" stroke="var(--gold-bright)" stroke-width="1.9" />
                    <polygon points="440,138 431,133 431,143" fill="var(--gold-bright)" />

                    <rect x="236" y="226" width="368" height="28" fill="var(--bg-elevated)" stroke="var(--border)" />
                    <rect id="bessSvgBarFill" x="238" y="228" width="340" height="24" fill="var(--gold-dim)" stroke="var(--gold)" stroke-width="1" />
                    <text x="248" y="245" fill="var(--gold-bright)" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700">Energía movida en hora cara: hasta 20,000 kWh/mes</text>
                  </svg>
                </div>
              </div>

              <div class="featured-stack">
                <div class="featured-mini-row">
                  <div>
                    <div class="bess-sim-top">
                      <h3 class="card-title-md">Prueba cuánto ahorras</h3>
                      <span id="bessSimPctLabel" class="bess-sim-pct">100% de la batería</span>
                    </div>
                    <p class="bess-sim-desc">
                      Mueve la barra para ver qué pasa si usas un poquito o toda la batería en la hora cara.
                    </p>
                    <input type="range" id="bessUsageSlider" min="25" max="100" step="25" value="${bessUsagePct}" aria-label="Cuánto usar de la batería en hora cara">
                  </div>
                  <div class="featured-mini-meta bess-sim-readouts bess-sim-readouts-row">
                    <div>
                      <span class="bess-sim-metric-label">Energía usada</span>
                      <strong id="bessSimKwhVal" class="bess-sim-kwh-val">20,000 kWh</strong>
                    </div>
                    <div>
                      <span class="bess-sim-metric-label">Ahorro al mes</span>
                      <strong id="bessSimMonthVal" class="featured-price-tag">$12,080 MXN</strong>
                    </div>
                    <div>
                      <span class="bess-sim-metric-label">Ahorro al año</span>
                      <strong id="bessSimYearVal" class="featured-price-tag">$144,960 MXN</strong>
                    </div>
                  </div>
                </div>

                <div class="featured-mini-row">
                  <div>
                    <h3 class="card-title-md bess-example-title">Ejemplo en una nave de 10,000 m²</h3>
                    <p class="bess-example-desc">
                      Si pagas unos $358,000 al mes de luz, una batería de 300 kW (~$3.885M MXN) puede ayudarte a ahorrar cerca de $70,000 a $75,000 al mes.
                    </p>
                  </div>
                  <div class="featured-mini-meta">
                    <span class="bess-example-tag">Ahorro en luz y picos</span>
                    <button type="button" class="lifecycle-link add-bess-btn bess-quote-link-btn" data-sku="BESS-GDMTH-300">Cotizar 300 kW</button>
                  </div>
                </div>
              </div>
            </div>

            <div class="section-header bess-section-top">
              <h2 class="section-title">Equipos grandes para tu negocio</h2>
              <p class="section-desc">
                Las baterías pequeñas de casa (6 kW) no alcanzan para una nave o fábrica. Estos son los equipos grandes que sí aguantan.
              </p>
            </div>

            <div class="services-grid">
              <div class="service-card">
                <div>
                  <div class="service-diagram-box">
                    <svg viewBox="0 0 280 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="42" y="16" width="196" height="98" fill="var(--bg-elevated)" stroke="var(--gold)" stroke-width="1.4" />
                      <rect x="58" y="30" width="70" height="42" fill="var(--bg-void)" stroke="var(--grid-teal)" stroke-width="1.2" />
                      <text x="68" y="55" fill="var(--grid-teal)" font-family="Outfit, sans-serif" font-size="14" font-weight="700">98.2%</text>
                      <line x1="146" y1="36" x2="220" y2="36" stroke="var(--gold-bright)" stroke-width="1.5" />
                      <line x1="146" y1="52" x2="220" y2="52" stroke="var(--gold-bright)" stroke-width="1.5" />
                      <line x1="146" y1="68" x2="220" y2="68" stroke="var(--gold-bright)" stroke-width="1.5" />
                      <text x="58" y="98" fill="var(--text-muted)" font-family="Plus Jakarta Sans, sans-serif" font-size="11">3F · 50–100 kW · IP66</text>
                    </svg>
                    <span class="service-telemetry-pill">Hasta 300 kW</span>
                  </div>
                  <h3 class="service-title">Growatt WIT Serie HU</h3>
                  <p class="service-text">
                    Es el cerebro que acomoda la energía para que llegue parejita a tu nave.
                  </p>
                </div>
                <ul class="service-checklist">
                  <li><i class="fa-solid fa-circle"></i><span>Aguanta cargas disparejas</span></li>
                  <li><i class="fa-solid fa-circle"></i><span>Prende solo si se va la luz</span></li>
                  <li><i class="fa-solid fa-circle"></i><span>Casi no pierde energía y resiste afuera</span></li>
                </ul>
              </div>

              <div class="service-card">
                <div>
                  <div class="service-diagram-box">
                    <svg viewBox="0 0 280 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="46" y="14" width="84" height="102" fill="var(--bg-elevated)" stroke="var(--gold-bright)" stroke-width="1.4" />
                      <rect x="150" y="14" width="84" height="102" fill="var(--bg-elevated)" stroke="var(--gold)" stroke-width="1.4" />
                      <rect x="56" y="28" width="64" height="18" fill="var(--gold-dim)" stroke="var(--gold)" />
                      <rect x="56" y="54" width="64" height="18" fill="var(--gold-dim)" stroke="var(--gold)" />
                      <rect x="56" y="80" width="64" height="18" fill="var(--gold-dim)" stroke="var(--gold)" />
                      <rect x="160" y="28" width="64" height="18" fill="var(--grid-teal-dim)" stroke="var(--grid-teal)" />
                      <rect x="160" y="54" width="64" height="18" fill="var(--grid-teal-dim)" stroke="var(--grid-teal)" />
                      <rect x="160" y="80" width="64" height="18" fill="var(--grid-teal-dim)" stroke="var(--grid-teal)" />
                    </svg>
                    <span class="service-telemetry-pill">Hasta 2.3 MWh</span>
                  </div>
                  <h3 class="service-title">Dyness DH200F / DH200Y</h3>
                  <p class="service-text">
                    Gabinetes listos para guardar mucha energía en fábricas u oficinas; se pueden juntar varios.
                  </p>
                </div>
                <ul class="service-checklist">
                  <li><i class="fa-solid fa-circle"></i><span>DH200F: se enfría con aire</span></li>
                  <li><i class="fa-solid fa-circle"></i><span>DH200Y: se enfría con líquido</span></li>
                  <li><i class="fa-solid fa-circle"></i><span>Se cuida sola para no calentarse</span></li>
                </ul>
              </div>

              <div class="service-card">
                <div>
                  <div class="service-diagram-box">
                    <svg viewBox="0 0 280 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="24" y="28" width="232" height="74" fill="var(--bg-elevated)" stroke="var(--grid-teal)" stroke-width="1.5" />
                      <line x1="70" y1="28" x2="70" y2="102" stroke="var(--border-strong)" />
                      <line x1="116" y1="28" x2="116" y2="102" stroke="var(--border-strong)" />
                      <line x1="162" y1="28" x2="162" y2="102" stroke="var(--border-strong)" />
                      <line x1="208" y1="28" x2="208" y2="102" stroke="var(--border-strong)" />
                      <text x="38" y="69" fill="var(--gold-bright)" font-family="Outfit, sans-serif" font-size="14" font-weight="700">420 kW / 836 kWh</text>
                    </svg>
                    <span class="service-telemetry-pill">Hasta 16.7 MWh</span>
                  </div>
                  <h3 class="service-title">Dyness DH800Y Contenedor</h3>
                  <p class="service-text">
                    Como un contenedor gigante lleno de batería para parques industriales que gastan muchísimo.
                  </p>
                </div>
                <ul class="service-checklist">
                  <li><i class="fa-solid fa-circle"></i><span>Guarda muchísima energía por caja</span></li>
                  <li><i class="fa-solid fa-circle"></i><span>Crece si tu planta crece</span></li>
                  <li><i class="fa-solid fa-circle"></i><span>Hecho para trabajo pesado</span></li>
                </ul>
              </div>
            </div>

            <div class="plans-panel bess-plans-panel">
              <div class="section-header bess-plans-header">
                <div>
                  <h3 class="panel-title">¿Cómo empezamos?</h3>
                  <p class="section-desc bess-plans-desc">
                    Revisamos tus recibos sin costo y te decimos qué tamaño te conviene.
                  </p>
                </div>
                <button type="button" class="btn-primary add-bess-btn" data-sku="BESS-GDMTH-300">
                  <span>Agregar batería 300 kW</span>
                </button>
              </div>

              <div class="plans-grid">
                <div class="plan-card">
                  <div>
                    <div class="plan-header">
                      <h4 class="card-title-md">Formas de pagarlo</h4>
                      <span class="bess-tag-gold">3 opciones</span>
                    </div>
                    <ul class="service-checklist bess-plan-list">
                      <li><i class="fa-solid fa-circle"></i><span><strong>Comprarlo directo:</strong> Todo el ahorro es tuyo desde el primer día.</span></li>
                      <li><i class="fa-solid fa-circle"></i><span><strong>Pagar por energía:</strong> Sin poner todo el dinero de entrada.</span></li>
                      <li><i class="fa-solid fa-circle"></i><span><strong>Con financiamiento:</strong> 70% de anticipo y se va pagando con lo que ahorras.</span></li>
                    </ul>
                  </div>
                  <a href="#cotizar" data-route="cotizar" class="btn-secondary btn-block">
                    <span>Mandar mis recibos de luz</span>
                  </a>
                </div>

                <div class="plan-card featured-plan">
                  <div>
                    <div class="plan-header">
                      <h4 class="card-title-md">Habla con nosotros</h4>
                      <span class="bess-tag-teal">Tijuana, B.C.</span>
                    </div>
                    <div class="bess-contact-rows bess-contact-rows-compact">
                      <div class="bess-contact-row">
                        <span>Te asesora</span>
                        <strong>Ricardo Lara Ferreiro</strong>
                      </div>
                      <div class="bess-contact-row">
                        <span>Teléfono</span>
                        <a href="tel:+526643623051" class="bess-contact-link">+52 664 362 3051</a>
                      </div>
                      <div class="bess-contact-row">
                        <span>Correo</span>
                        <a href="mailto:rlara@constructorag6.com" class="bess-contact-link">rlara@constructorag6.com</a>
                      </div>
                    </div>
                  </div>
                  <a href="mailto:rlara@constructorag6.com?subject=Revision%20Bateria%20Tijuana" class="btn-primary btn-block">
                    <span>Escribir por correo</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    },
    init() {
      const hourSlider = document.getElementById('bessHourSlider');
      const usageSlider = document.getElementById('bessUsageSlider');
      const banner = document.getElementById('bessHeroBanner');

      bessHour = getInitialHour();

      const handleHourInput = (e) => {
        stopAutoClock();
        const val = e && e.target ? e.target.value : bessHour;
        updateBessTelemetry(val);
      };

      const handleUsageInput = (e) => {
        const val = e && e.target ? e.target.value : bessUsagePct;
        updateArbitrageSimulator(val);
      };

      if (hourSlider) {
        hourSlider.addEventListener('pointerdown', stopAutoClock);
        hourSlider.addEventListener('touchstart', stopAutoClock, { passive: true });
        hourSlider.addEventListener('input', handleHourInput);
        hourSlider.addEventListener('change', handleHourInput);
      }

      if (usageSlider) {
        usageSlider.addEventListener('input', handleUsageInput);
        usageSlider.addEventListener('change', handleUsageInput);
      }

      document.querySelectorAll('.bess-season-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          bessSeason = btn.dataset.season || 'verano';
          document.querySelectorAll('.bess-season-btn').forEach((b) => {
            b.classList.toggle('active', b === btn);
          });
          updateBessTelemetry(bessHour);
        });
      });

      if (banner) {
        banner.addEventListener('mousemove', (e) => {
          const rect = banner.getBoundingClientRect();
          pointerOffsetX = ((e.clientX - rect.left) / rect.width) - 0.5;
          pointerOffsetY = ((e.clientY - rect.top) / rect.height) - 0.5;
          if (isReducedMotion()) renderBessFrame(0);
        });

        banner.addEventListener('mouseleave', () => {
          pointerOffsetX = 0;
          pointerOffsetY = 0;
          if (isReducedMotion()) renderBessFrame(0);
        });
      }

      document.querySelectorAll('.add-bess-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = BESS_SOLUTIONS.find((s) => s.sku === btn.dataset.sku);
          if (item && typeof addToCart === 'function') {
            addToCart(item.sku, item.name, item.price, 1);
          }
        });
      });

      if (!window._bessResizeBound) {
        window._bessResizeBound = true;
        window.addEventListener('resize', () => {
          if (isOnBessRoute()) {
            mountCanvasInSlot();
            resizeBessCanvas();
            renderBessFrame(performance.now ? performance.now() : 0);
          }
        });
      }

      if (animFrameId) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
      }

      mountCanvasInSlot();
      resizeBessCanvas();
      updateBessTelemetry(bessHour);
      updateArbitrageSimulator(bessUsagePct);
      startAutoClock();

      if (isReducedMotion()) {
        renderBessFrame(0);
      } else {
        requestAnimationFrame((nowMs) => {
          mountCanvasInSlot();
          resizeBessCanvas();
          renderBessFrame(nowMs || 0);
          if (!animFrameId && isOnBessRoute()) {
            animFrameId = requestAnimationFrame(drawBessBannerScene);
          }
        });
      }
    }
  });
})();
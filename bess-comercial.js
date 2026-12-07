(function () {
  const COM_ITEM = {
    sku: 'BESS-DH200F',
    name: 'Sistema BESS Comercial Dyness DH200F (100 kW / 215 kWh) + Growatt WIT',
    price: 1680000
  };

  let comTier = 100;
  let activeSeason = 'verano';
  let activeComOpMode = 'charging';
  let comCycleAnimId = null;

  const TIER_ROWS = [
    { uso: 25, kwh: 5000, ahorro: 3020, efecto: 'Cargas críticas y respaldo básico' },
    { uso: 50, kwh: 10000, ahorro: 6040, efecto: 'Gestión parcial de demanda punta' },
    { uso: 75, kwh: 15000, ahorro: 9060, efecto: 'Optimización avanzada de costos' },
    { uso: 100, kwh: 20000, ahorro: 12080, efecto: 'Arbitraje total del periodo punta' }
  ];

  const COM_OP_MODES = {
    charging: {
      label: 'CARGA',
      modeText: 'Carga en horario Base económico',
      desc: 'El banco comercial carga a menor costo tarifario para acumular energía antes de los bloques de mayor precio.'
    },
    discharging: {
      label: 'DESCARGA',
      modeText: 'Descarga en Punta y respaldo comercial',
      desc: 'Suministra energía regulada a punto de venta, cobro, CCTV, comunicación, iluminación esencial y refrigeración o cadena fría seleccionada para frenar el costo de punta.'
    },
    standby: {
      label: 'ESPERA',
      modeText: 'Modo espera y vigilancia de red',
      desc: 'Mantiene el banco listo en espera vigilando calidad de energía y picos de demanda; los circuitos críticos y transferencia se validan según acometida, tablero y arranques.'
    }
  };

  const SEASON_SCHEDULES = {
    verano: {
      label: 'Verano (1 de mayo a octubre)',
      note: 'Punta de 14:00 a 18:00 a $1.2850/kWh. Carga en horario económico y descarga en Punta.',
      hours: Array.from({ length: 24 }, (_, h) => {
        if (h >= 14 && h < 18) return { h, period: 'punta', action: 'discharge', level: 100, price: 1.2850 };
        if (h >= 1 && h < 6) return { h, period: 'base', action: 'charge', level: 48, price: 0.6129 };
        return { h, period: 'intermedio', action: 'standby', level: 66, price: 0.8500 };
      })
    },
    invierno: {
      label: 'Invierno (noviembre a abril)',
      note: 'Sin Punta formal en Baja California; carga en Base y cubre Intermedio (17:00–22:00).',
      hours: Array.from({ length: 24 }, (_, h) => {
        if (h >= 17 && h < 22) return { h, period: 'intermedio', action: 'discharge', level: 78, price: 0.8500 };
        if (h >= 1 && h < 6) return { h, period: 'base', action: 'charge', level: 48, price: 0.6129 };
        return { h, period: 'base', action: 'standby', level: 48, price: 0.6129 };
      })
    }
  };

  const COM_KITS = [
    {
      tag: 'KIT 01 · PARED',
      price: '$72,430.40 MXN',
      title: 'SPE 6000 US + 2 × HOPE 5.0L-B1',
      icon: 'fa-bolt',
      specs: [
        '≈10 kWh nominales · 6 kW',
        '2 baterías modulares 5.12 kWh',
        'Doble MPPT · pared / rack',
        'Caja, POS, internet y CCTV'
      ],
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit comercial Growatt SPE 6000 US con dos baterías HOPE 5.0L-B1'
    },
    {
      tag: 'KIT 02 · PISO',
      price: '$93,525.09 MXN',
      title: 'SPE 6000 US + HOPE 14.3L-A1',
      icon: 'fa-battery-full',
      specs: [
        '14.3 kWh nominales · 6 kW',
        'Gabinete de piso · ruedas',
        'Refrigeración elegida y POS',
        'Cadena fría seleccionada'
      ],
      image: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit comercial Growatt SPE 6000 US con batería HOPE 14.3L-A1 de piso'
    },
    {
      tag: 'KIT 03 · ENTRADA',
      price: 'POR COTIZAR',
      title: '5 kWh · punto de venta y oficina',
      icon: 'fa-plug',
      specs: [
        'Configuración base modular',
        'Caja, POS e iluminación',
        'Ideal para local pequeño',
        'Sujeto a visita y dimensionamiento'
      ],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit 5 kWh para punto de venta y oficina pequeña'
    },
    {
      tag: 'KIT 04 · COMERCIAL',
      price: 'POR COTIZAR',
      title: '20 kWh · comercio mediano',
      icon: 'fa-store',
      specs: [
        'Mayor capacidad de respaldo',
        'Restaurante, farmacia o plaza',
        'Refrigeración y climatización',
        'Escalable a más kWh'
      ],
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit comercial de 20 kWh para comercio mediano'
    },
    {
      tag: 'KIT 05 · ESCALABLE',
      price: 'POR COTIZAR',
      title: '15+ kWh · comercio en crecimiento',
      icon: 'fa-chart-line',
      specs: [
        'Configuración intermedia',
        'Cargas críticas ampliadas',
        'Ampliable por etapas',
        'Diseño a tu medida'
      ],
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit comercial escalable de 15+ kWh'
    },
    {
      tag: 'KIT 06 · POTENCIA',
      price: 'POR COTIZAR',
      title: 'Paralelo 12 kW · cargas simultáneas',
      icon: 'fa-microchip',
      specs: [
        'Dos inversores en paralelo',
        'Mayor potencia instantánea',
        'Arranques de compresores',
        'Comercio con alta demanda'
      ],
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit paralelo 12 kW para cargas simultáneas'
    },
    {
      tag: 'KIT 07 · LLAVE EN MANO',
      price: 'POR COTIZAR',
      title: 'Sistema completo a tu medida',
      icon: 'fa-file-contract',
      specs: [
        'Equipos + instalación',
        'Ingeniería y puesta en marcha',
        'Capacitación y seguimiento',
        'Cotización por proyecto'
      ],
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit llave en mano para proyecto comercial completo'
    }
  ];

  function resolveColorToken(tokenName, fallback) {
    const root = getComputedStyle(document.documentElement);
    const val = root.getPropertyValue(tokenName).trim();
    return val || fallback;
  }

  function drawStoreStructure(ctx, sx, sy, sw, sh, isActiveLoad, accentColor, timeMs) {
    const awningH = sh * 0.28;
    const awningY = sy + sh * 0.14;
    const bodyY = awningY + awningH * 0.65;
    const bodyH = sy + sh - bodyY;
    const wallFill = resolveColorToken('--house-wall-fill', resolveColorToken('--bg-surface', '#121212'));
    const roofFill = resolveColorToken('--house-roof-fill', resolveColorToken('--bg-elevated', '#1c1c1c'));
    const doorFill = resolveColorToken('--house-door-fill', resolveColorToken('--bg-void', '#080808'));
    const doorStroke = resolveColorToken('--house-door-stroke', resolveColorToken('--border-strong', '#444444'));
    const goldBright = resolveColorToken('--gold-bright', resolveColorToken('--gold', '#f5b82e'));
    const gridTeal = resolveColorToken('--grid-teal', resolveColorToken('--gold', '#14b8a6'));
    const bgSurface = resolveColorToken('--bg-surface', resolveColorToken('--bg-void', '#121212'));

    ctx.fillStyle = roofFill;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.5;
    ctx.fillRect(sx, sy, sw, awningY - sy + 2);
    ctx.strokeRect(sx, sy, sw, awningY - sy + 2);

    ctx.fillStyle = wallFill;
    ctx.fillRect(sx, bodyY, sw, bodyH);
    ctx.strokeRect(sx, bodyY, sw, bodyH);

    const overhang = Math.max(5, sw * 0.08);
    ctx.beginPath();
    ctx.moveTo(sx - overhang * 0.4, awningY);
    ctx.lineTo(sx + sw + overhang * 0.4, awningY);
    ctx.lineTo(sx + sw + overhang, awningY + awningH);
    ctx.lineTo(sx - overhang, awningY + awningH);
    ctx.closePath();
    ctx.fillStyle = roofFill;
    ctx.fill();
    ctx.stroke();

    const stripes = 6;
    const stripeW = (sw + overhang * 2) / stripes;
    for (let i = 0; i < stripes; i++) {
      const x0 = sx - overhang + i * stripeW;
      ctx.fillStyle = i % 2 === 0
        ? `color-mix(in srgb, ${accentColor} 38%, transparent)`
        : `color-mix(in srgb, ${bgSurface} 65%, transparent)`;
      ctx.fillRect(x0, awningY + 1, stripeW, awningH - 2);
    }

    const glow = isActiveLoad ? (0.35 + 0.25 * Math.sin(timeMs * 0.005)) : 0.08;
    const winW = sw * 0.36;
    const winH = bodyH * 0.44;
    const winY = bodyY + awningH * 0.45 + bodyH * 0.08;
    const winX = sx + sw * 0.1;

    ctx.fillStyle = isActiveLoad
      ? `color-mix(in srgb, ${goldBright} ${Math.round(glow * 100)}%, transparent)`
      : `color-mix(in srgb, ${gridTeal} 12%, transparent)`;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.1;
    ctx.fillRect(winX, winY, winW, winH);
    ctx.strokeRect(winX, winY, winW, winH);

    const doorW = sw * 0.24;
    const doorH = bodyH * 0.62;
    const doorX = sx + sw * 0.58;
    const doorY = bodyY + bodyH - doorH;
    ctx.fillStyle = doorFill;
    ctx.strokeStyle = doorStroke;
    ctx.fillRect(doorX, doorY, doorW, doorH);
    ctx.strokeRect(doorX, doorY, doorW, doorH);
  }

  function renderComCycleCanvas(timeMs) {
    const canvas = document.getElementById('comCycleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 720;
    const h = canvas.clientHeight || 290;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const stateKey = activeComOpMode;
    const flowDir = stateKey === 'charging' ? 1 : stateKey === 'discharging' ? -1 : 0;
    const phase = (timeMs * 0.00065) % 1;
    const pulseWave = 0.5 + 0.5 * Math.sin(timeMs * 0.005);
    const isCompact = w < 640;

    const bgDeep = resolveColorToken('--canvas-bg-deep', resolveColorToken('--bg-void', '#080808'));
    const bgDischarge = resolveColorToken('--canvas-bg-discharge', resolveColorToken('--bg-elevated', '#1c1c1c'));
    const bgCharge = resolveColorToken('--canvas-bg-charge', resolveColorToken('--bg-surface', '#121212'));
    const bgPeak = resolveColorToken('--canvas-bg-peak', resolveColorToken('--bg-surface', '#121212'));
    const goldBright = resolveColorToken('--gold-bright', resolveColorToken('--gold', '#f5b82e'));
    const gridTeal = resolveColorToken('--grid-teal', resolveColorToken('--gold', '#14b8a6'));
    const gold = resolveColorToken('--gold', resolveColorToken('--gold-bright', '#eab308'));
    const glowEnd = resolveColorToken('--canvas-glow-end', 'transparent');
    const storeAccentDischarge = resolveColorToken('--canvas-home-accent-discharge', goldBright);
    const storeAccentDefault = resolveColorToken('--canvas-home-accent-default', gridTeal);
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

    ctx.clearRect(0, 0, w, h);

    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, bgDeep);
    bgGrad.addColorStop(0.5, stateKey === 'discharging' ? bgDischarge : stateKey === 'charging' ? bgCharge : bgPeak);
    bgGrad.addColorStop(1, bgDeep);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const coreX = w * 0.56;
    const coreY = h * 0.45;
    const glowPct = Math.round((0.2 + pulseWave * 0.12) * 100);
    const glowColor = stateKey === 'discharging'
      ? `color-mix(in srgb, ${goldBright} ${glowPct}%, transparent)`
      : stateKey === 'charging'
        ? `color-mix(in srgb, ${gridTeal} ${glowPct}%, transparent)`
        : `color-mix(in srgb, ${gold} 16%, transparent)`;
    const coreBloom = ctx.createRadialGradient(coreX, coreY, 14, coreX, coreY, Math.max(w, h) * 0.55);
    coreBloom.addColorStop(0, glowColor);
    coreBloom.addColorStop(1, glowEnd);
    ctx.fillStyle = coreBloom;
    ctx.fillRect(0, 0, w, h);

    const floorY = h * 0.72;
    const unitCount = 4;
    const unitW = isCompact ? Math.max(36, Math.min(52, w * 0.09)) : Math.min(84, w * 0.095);
    const unitH = isCompact ? Math.min(115, h * 0.42) : Math.min(165, h * 0.52);
    const gap = isCompact ? 6 : 14;
    const totalW = unitCount * unitW + (unitCount - 1) * gap;

    const storeW = isCompact ? Math.max(54, Math.min(72, w * 0.14)) : Math.min(108, w * 0.125);
    const storeH = isCompact ? Math.min(56, h * 0.21) : Math.min(80, h * 0.25);
    const storeGap = isCompact ? 18 : 38;

    const startX = Math.max(24 + storeW + storeGap, Math.min(w - totalW - 20, coreX - totalW * 0.35));
    const topY = floorY - unitH;

    const chargeProgress = (timeMs * 0.00018) % 1;
    const socRatio = stateKey === 'discharging'
      ? Math.max(0.25, 0.85 - ((timeMs * 0.00004) % 0.55))
      : stateKey === 'charging'
        ? 0.22 + 0.76 * chargeProgress
        : 0.72;

    const busY = Math.max(18, topY - 22);
    const storeX = Math.max(16, startX - storeGap - storeW);
    const storeY = floorY - storeH;
    const storeAccent = stateKey === 'discharging' ? storeAccentDischarge : storeAccentDefault;
    const storeLineY = storeY + storeH * 0.55;

    ctx.strokeStyle = storeAccent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(storeX + storeW, storeLineY);
    ctx.lineTo(startX, storeLineY);
    ctx.stroke();

    if (flowDir !== 0) {
      const storePulsePos = flowDir < 0 ? (1 - phase) : phase;
      const storePulseX = (storeX + storeW) + storePulsePos * (startX - (storeX + storeW));
      ctx.fillStyle = stateKey === 'discharging' ? goldBright : gridTeal;
      ctx.fillRect(storePulseX - 6, storeLineY - 2.5, 12, 5);
    }

    drawStoreStructure(
      ctx,
      storeX,
      storeY,
      storeW,
      storeH,
      stateKey === 'discharging' || stateKey === 'standby',
      storeAccent,
      timeMs
    );

    ctx.fillStyle = labelMuted;
    ctx.font = `600 ${isCompact ? '8.5px' : '10px'} ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText('COMERCIO / LOCAL', storeX, floorY + 13);

    const cells = 6;
    const padX = isCompact ? 4 : 7;
    const headerPad = isCompact ? 20 : 28;
    const cellAreaTop = topY + headerPad;
    const cellAreaH = Math.max(24, unitH - headerPad - 8);
    const cellGap = isCompact ? 3 : 4;
    const cellH = (cellAreaH - cellGap * (cells - 1)) / cells;
    const activeCells = Math.max(1, Math.min(cells, Math.round(cells * socRatio)));
    const topActiveIndex = activeCells - 1;

    for (let i = 0; i < unitCount; i++) {
      const ux = startX + i * (unitW + gap);

      ctx.fillStyle = wallFill;
      ctx.strokeStyle = stateKey === 'discharging'
        ? unitStrokeDischarge
        : stateKey === 'charging'
          ? unitStrokeCharging
          : unitStrokePeak;
      ctx.lineWidth = 1.6;
      ctx.fillRect(ux, topY, unitW, unitH);
      ctx.strokeRect(ux, topY, unitW, unitH);

      ctx.strokeStyle = unitTrimStroke;
      ctx.lineWidth = 1;
      ctx.strokeRect(ux + padX, topY + 6, unitW - padX * 2, isCompact ? 10 : 16);

      for (let c = 0; c < cells; c++) {
        const cellIndexFromBottom = cells - 1 - c;
        const cy = cellAreaTop + c * (cellH + cellGap);
        const isActive = cellIndexFromBottom < activeCells;
        const isTopActive = isActive && cellIndexFromBottom === topActiveIndex && (stateKey === 'charging' || stateKey === 'discharging');

        ctx.fillStyle = isTopActive
          ? (stateKey === 'charging' ? cellTopCharge : cellTopDischarge)
          : isActive
            ? (stateKey === 'discharging' ? cellActiveDischarge : cellActiveCharge)
            : cellInactiveFill;
        ctx.strokeStyle = (isTopActive || isActive)
          ? (stateKey === 'discharging' ? cellActiveStrokeDischarge : cellActiveStrokeCharge)
          : cellInactiveStroke;
        ctx.lineWidth = 1;
        ctx.fillRect(ux + padX, cy, unitW - padX * 2, cellH);
        ctx.strokeRect(ux + padX, cy, unitW - padX * 2, cellH);
      }

      ctx.strokeStyle = stateKey === 'charging' ? busLineCharge : busLineDischarge;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ux + unitW * 0.5, topY);
      ctx.lineTo(ux + unitW * 0.5, busY);
      ctx.stroke();

      if (stateKey === 'charging' || stateKey === 'discharging') {
        const travel = topY - busY;
        const dropY = stateKey === 'charging' ? busY + phase * travel : topY - phase * travel;
        ctx.fillStyle = stateKey === 'charging' ? gridTeal : goldBright;
        ctx.fillRect(ux + unitW * 0.5 - 2.5, dropY - 2.5, 5, 5);
      }
    }

    const busLeft = Math.max(12, storeX + storeW);
    const busRight = Math.min(w - 16, startX + totalW);
    ctx.strokeStyle = stateKey === 'charging' ? busMainCharge : busMainDischarge;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(busLeft, busY);
    ctx.lineTo(busRight, busY);
    ctx.stroke();

    if (stateKey === 'charging' || stateKey === 'discharging') {
      for (let p = 0; p < 3; p++) {
        const pPhase = (phase + p / 3) % 1;
        const dirPos = flowDir >= 0 ? pPhase : (1 - pPhase);
        const pulseX = busLeft + dirPos * (busRight - busLeft);
        ctx.fillStyle = stateKey === 'charging' ? gridTeal : goldBright;
        ctx.fillRect(pulseX - 7, busY - 2.5, 14, 5);
      }
    } else {
      const capX = (busLeft + busRight) * 0.5 + Math.sin(timeMs * 0.004) * 14;
      ctx.fillStyle = goldBright;
      ctx.fillRect(capX - 6, busY - 2.5, 12, 5);
    }

    const railY = floorY + 18;
    const railW = Math.min(totalW + 24, w * 0.72);
    const railX = Math.max(16, Math.min(w - railW - 16, startX + totalW * 0.5 - railW * 0.5));
    ctx.strokeStyle = railStroke;
    ctx.lineWidth = 1;
    ctx.strokeRect(railX, railY, railW, 8);

    const barFillW = railW * socRatio;
    ctx.fillStyle = stateKey === 'charging' ? railFillCharge : railFillDefault;
    ctx.fillRect(railX, railY, barFillW, 8);

    for (let t = 1; t < 4; t++) {
      const tx = railX + (railW / 4) * t;
      ctx.beginPath();
      ctx.moveTo(tx, railY - 2);
      ctx.lineTo(tx, railY + 10);
      ctx.stroke();
    }

    const modeInfo = COM_OP_MODES[stateKey] || COM_OP_MODES.charging;
    ctx.fillStyle = labelMuted;
    ctx.font = `600 10px ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText(`CARGA: ${Math.round(socRatio * 100)}%`, railX, railY + 20);
    ctx.textAlign = 'right';
    ctx.fillStyle = stateKey === 'charging' ? gridTeal : goldBright;
    ctx.fillText(modeInfo.label, railX + railW, railY + 20);
    ctx.textAlign = 'left';
  }

  function loopComCycleCanvas(now) {
    renderComCycleCanvas(now || 0);
    if (window.state && window.state.activeRoute === 'bess-comercial') {
      comCycleAnimId = requestAnimationFrame(loopComCycleCanvas);
    }
  }

  function updateComOpMode(modeKey) {
    activeComOpMode = COM_OP_MODES[modeKey] ? modeKey : 'charging';
    const info = COM_OP_MODES[activeComOpMode];
    const titleEl = document.getElementById('comOpModeTitle');
    const descEl = document.getElementById('comOpModeDesc');
    if (titleEl) titleEl.textContent = info.modeText;
    if (descEl) descEl.textContent = info.desc;
    document.querySelectorAll('.com-op-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.op === activeComOpMode);
    });
  }

  function renderHourlyChart(season) {
    activeSeason = SEASON_SCHEDULES[season] ? season : 'verano';
    const current = SEASON_SCHEDULES[activeSeason];
    const barsEl = document.getElementById('comHourlyBars');
    const noteEl = document.getElementById('comSeasonNote');
    if (noteEl) noteEl.textContent = current.note;
    if (!barsEl) return;

    barsEl.innerHTML = current.hours
      .map((slot) => {
        const hh = String(slot.h).padStart(2, '0');
        const tick = slot.h % 3 === 0 ? hh : '';
        const actionIcon =
          slot.action === 'charge' ? '↓' :
          slot.action === 'discharge' ? '↑' : '';
        const actionLabel =
          slot.action === 'charge' ? 'Carga' :
          slot.action === 'discharge' ? 'Descarga' : 'Standby';
        const priceLabel = slot.price ? ` · $${slot.price.toFixed(4)}/kWh` : '';
        return `
          <div class="reloj-col" title="${hh}:00 · ${slot.period.toUpperCase()}${priceLabel} · ${actionLabel}">
            <div class="reloj-bar-wrap">
              <div class="reloj-bar period-${slot.period}" style="height:${slot.level}%">
                ${actionIcon ? `<span class="reloj-action">${actionIcon}</span>` : ''}
              </div>
            </div>
            <span class="reloj-hour">${tick}</span>
          </div>
        `;
      })
      .join('');
  }

  function renderComProjection(pct) {
    comTier = Number(pct) || 100;
    const active = TIER_ROWS.find((r) => r.uso === comTier) || TIER_ROWS[3];
    const annual = active.ahorro * 12;

    const bigMonthly = document.getElementById('comBigMonthly');
    if (bigMonthly) {
      const next = active.ahorro.toLocaleString('es-MX');
      if (bigMonthly.textContent !== next) {
        bigMonthly.textContent = next;
        bigMonthly.classList.remove('pulse');
        void bigMonthly.offsetWidth;
        bigMonthly.classList.add('pulse');
      }
    }
    const bigAnnual = document.getElementById('comBigAnnual');
    if (bigAnnual) {
      bigAnnual.textContent = `$${annual.toLocaleString('es-MX')} MXN anuales`;
    }
    const bigKwh = document.getElementById('comBigKwh');
    if (bigKwh) {
      bigKwh.textContent = `${active.kwh.toLocaleString('es-MX')} kWh desplazados al mes`;
    }

    const noteEl = document.getElementById('comSelectedReadout');
    if (noteEl) {
      noteEl.innerHTML = `<i class="fa-solid fa-bolt"></i>${active.efecto} · ${active.kwh.toLocaleString('es-MX')} kWh desplazados`;
    }

    const fillEl = document.getElementById('bessComTierMeter');
    if (fillEl) fillEl.style.width = `${active.uso}%`;

    const tag = document.getElementById('comTierTag');
    if (tag) tag.textContent = `${active.uso}%`;

    document.querySelectorAll('#comTierTable tbody tr').forEach((tr) => {
      tr.classList.toggle('highlight-row', Number(tr.dataset.uso) === comTier);
    });
  }

  registerPage('bess-comercial', {
    render() {
      return `
        <section class="monumental-hero bess-sub-hero">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80"
            alt="Edificio comercial y centro de negocios en Tijuana"
            class="bess-sub-hero-img"
          >
          <div class="bess-sub-hero-overlay bess-overlay-light"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">BESS Comercial: energía propia, respaldo real y autonomía escalable</h1>
                <p class="hero-subtitle">
                  En Tijuana y Playas de Tijuana, SOLARK diseña sistemas de respaldo y almacenamiento para comercios, oficinas, restaurantes, farmacias y plazas. Cada proyecto se dimensiona según tus cargas críticas, tu tarifa y tu meta de autonomía — escalable hasta el 100% — con baterías Dyness e inversores Growatt.
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-primary add-sku">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar DH200F 215 kWh</span>
                  </button>
                  <a href="#cotizar" data-route="cotizar" class="btn-secondary">
                    <i class="fa-solid fa-file-invoice-dollar"></i>
                    <span>Mandar recibos CFE</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-teal">
          <div class="container">
            <div class="head">
              <span class="kicker">Operativa diaria · Etapas 01–03</span>
              <h2 class="title">Cómo opera un BESS en tarifa GDMTH</h2>
              <p class="lead">
                En Tijuana, un corte de energía puede detener simultáneamente refrigeración, cobro, comunicación y seguridad; no toda la cocina, maquinaria o climatización entra automáticamente al respaldo y cada proyecto avanza de evaluación a diseño e instalación cotizada por separado.
              </p>
            </div>

            <div class="op-stage">
              <div class="canvas-wrap">
                <canvas id="comCycleCanvas" class="op-canvas"></canvas>
              </div>
              <div class="op-controls" style="justify-content:center;">
                <div>
                  <div class="com-op-group" role="group" aria-label="Estado operativo comercial">
                    <button type="button" class="com-op-btn active" data-op="charging">CARGA</button>
                    <button type="button" class="com-op-btn" data-op="discharging">DESCARGA</button>
                    <button type="button" class="com-op-btn" data-op="standby">ESPERA</button>
                  </div>
                </div>
                <div>
                  <div class="op-status" id="comOpModeTitle">Carga en horario Base económico</div>
                  <p class="bess-note" id="comOpModeDesc" style="margin-top: 0.5rem;">
                    El banco comercial carga a menor costo tarifario para acumular energía antes de los bloques de mayor precio.
                  </p>
                </div>
              </div>
            </div>

            <div class="photo-banner" style="margin-top:1.75rem;">
              <div class="photo-box">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80"
                  alt="Punto de venta y operación comercial activa"
                >
                <div class="photo-label">
                  <strong>Comercio, cafeterías y farmacias</strong>
                  <span>Cobro, POS, comunicación y refrigeración o cadena fría elegida</span>
                </div>
              </div>
              <div class="photo-box">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                  alt="Oficinas corporativas y climatización comercial"
                >
                <div class="photo-label">
                  <strong>Restaurantes, veterinarias y plazas</strong>
                  <span>Arbitraje + Peak Shaving en cargas seleccionadas</span>
                </div>
              </div>
            </div>

            <div class="cycle-track">
              <div class="cycle-step">
                <div class="cycle-marker">
                  <span class="cycle-num">01</span>
                  <i class="fa-solid fa-plug-circle-bolt"></i>
                </div>
                <span class="cycle-phase">Horario base</span>
                <h3>Carga económica</h3>
                <p>El banco se carga de red CFE o desde paneles solares durante horas de baja tarifa, acumulando energía cuando el costo por kWh es menor; la corriente se limita al banco, al inversor y al circuito.</p>
                <div class="cycle-stat">
                  <span>$0.61</span><small>MXN / kWh</small>
                </div>
              </div>

              <div class="cycle-step">
                <div class="cycle-marker">
                  <span class="cycle-num">02</span>
                  <i class="fa-solid fa-shield-halved"></i>
                </div>
                <span class="cycle-phase">Filtrado continuo</span>
                <h3>Energía limpia y respaldo</h3>
                <p>El inversor entrega onda senoidal pura constante para punto de venta, internet, CCTV, iluminación esencial y refrigeración o cadena fría seleccionada; en refrigeración sanitaria o veterinaria no se prueba producto sensible ni se alteran protocolos, y el respaldo no sustituye monitoreo de temperatura ni planes de contingencia.</p>
                <div class="cycle-stat">
                  <span>98.2%</span><small>eficiencia</small>
                </div>
              </div>

              <div class="cycle-step">
                <div class="cycle-marker">
                  <span class="cycle-num">03</span>
                  <i class="fa-solid fa-battery-three-quarters"></i>
                </div>
                <span class="cycle-phase">Horario punta</span>
                <h3>Descarga y Peak Shaving</h3>
                <p>De 14:00 a 18:00 en verano evita comprar energía a $1.2850/kWh y recorta picos de demanda facturable, reduciendo consumo caro y cargos por demanda y distribución.</p>
                <div class="cycle-stat">
                  <span>$1.28</span><small>MXN / kWh evitado</small>
                </div>
              </div>
            </div>

            <div class="sector-chips">
              <div class="sector-chip">
                <strong>01 Comercio</strong>
                Cobro, comunicación, seguridad y refrigeración elegida.
              </div>
              <div class="sector-chip">
                <strong>02 Restaurantes</strong>
                Refrigeración elegida, iluminación, cobro e internet.
              </div>
              <div class="sector-chip">
                <strong>03 Veterinarias</strong>
                Conservación seleccionada, recepción y seguridad.
              </div>
              <div class="sector-chip">
                <strong>04 Cafeterías</strong>
                Refrigeración de leche, cobro e iluminación esencial.
              </div>
              <div class="sector-chip">
                <strong>05 Farmacias</strong>
                Cadena fría seleccionada, punto de venta y comunicación.
              </div>
            </div>

            <div class="flow-013">
              <div class="flow-card">
                <strong>01 Evaluación de cargas críticas</strong>
                <p>Revisión de qué consumos y equipos del negocio son indispensables durante una falla eléctrica, junto con contexto de alerta de red y plan de preparación para 7 días en Tijuana.</p>
              </div>
              <div class="flow-card">
                <strong>02 Diseño para tu inmueble</strong>
                <p>Definición de la configuración acorde a cargas, horas de respaldo, espacio disponible, distancias de cableado y condiciones eléctricas del establecimiento.</p>
              </div>
              <div class="flow-card">
                <strong>03 Instalación cotizada por separado</strong>
                <p>Instalación, paneles solares y materiales de conexión no vienen incluidos en el precio del equipo y se cotizan aparte; autonomía, conexión, compatibilidad, disponibilidad y vigencia se confirman al cotizar.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-light">
          <div class="container">
            <div class="head is-split">
              <div>
                <span class="kicker">Tarifa horaria</span>
                <h2 class="title">Reloj tarifario GDMTH en Tijuana (24h)</h2>
                <p class="lead">
                  La altura de cada barra representa el costo por kWh del bloque. Las horas Punta se disparan y ahí es donde el BESS descarga para evitar el recibo caro.
                </p>
              </div>
              <div class="season-toggle" role="tablist" aria-label="Estación tarifaria">
                <button type="button" class="season-btn active" data-season="verano" role="tab">Verano · May–Oct</button>
                <button type="button" class="season-btn" data-season="invierno" role="tab">Invierno · Nov–Abr</button>
              </div>
            </div>

            <div class="chart-card">
              <p class="chart-note" id="comSeasonNote"></p>
              <div class="chart-legend">
                <span><i class="is-base"></i> Base · $0.6129/kWh</span>
                <span><i class="is-mid"></i> Intermedio · ~$0.85/kWh</span>
                <span><i class="is-punta"></i> Punta · $1.2850/kWh</span>
              </div>
              <div class="chart-wrapper">
                <div class="reloj-track" id="comHourlyBars"></div>
              </div>
              <div class="chart-actions">
                <span><strong>↓</strong> Carga en Base</span>
                <span><strong>↑</strong> Descarga en Punta</span>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-elevated">
          <div class="container">
            <div class="head">
              <span class="kicker kicker-gold">Calculadora interactiva</span>
              <h2 class="title">Proyecta tu ahorro mensual</h2>
              <p class="lead">
                Ajusta el nivel de uso del BESS sobre tu consumo en Punta. El número grande es lo que dejas de pagar cada mes con el diferencial tarifario GDMTH.
              </p>
            </div>

            <div class="calc-dashboard">
              <div class="calc-hero">
                <span class="calc-label">Ahorro proyectado</span>
                <div class="calc-number-row">
                  <span class="calc-currency">$</span>
                  <span class="calc-number" id="comBigMonthly">12,080</span>
                  <span class="calc-per">MXN/mes</span>
                </div>
                <p class="calc-annual" id="comBigAnnual">$144,960 MXN anuales</p>
                <p class="calc-kwh" id="comBigKwh">20,000 kWh desplazados al mes</p>
              </div>

              <div class="calc-control">
                <div class="calc-control-head">
                  <span>Nivel de uso del BESS</span>
                  <span class="calc-tag" id="comTierTag">100%</span>
                </div>
                <div class="tier-buttons" role="group" aria-label="Nivel de uso">
                  <button type="button" class="tier-btn" data-pct="25">25%</button>
                  <button type="button" class="tier-btn" data-pct="50">50%</button>
                  <button type="button" class="tier-btn" data-pct="75">75%</button>
                  <button type="button" class="tier-btn active" data-pct="100">100%</button>
                </div>
                <div class="tier-meter">
                  <div class="tier-meter-fill" id="bessComTierMeter" style="width:100%"></div>
                </div>
                <p class="calc-readout" id="comSelectedReadout">
                  <i class="fa-solid fa-bolt"></i>Arbitraje total del periodo punta · 20,000 kWh desplazados
                </p>
              </div>
            </div>

            <div class="grid-2">
              <div class="info-panel">
                <div class="bess-panel-header">
                  <h2 class="card-title-md">Economía del arbitraje GDMTH</h2>
                  <span class="bess-tag-gold">Tijuana · $0.6040/kWh neto</span>
                </div>
                <table class="bess-table">
                  <thead>
                    <tr>
                      <th>Concepto</th>
                      <th class="num">Valor</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Costo por kWh en Punta (verano)</td>
                      <td class="num">$1.2850 MXN</td>
                    </tr>
                    <tr>
                      <td>Costo por kWh en Base (carga BESS)</td>
                      <td class="num">$0.6129 MXN</td>
                    </tr>
                    <tr>
                      <td>Diferencial bruto</td>
                      <td class="num">$0.6721 / kWh</td>
                    </tr>
                    <tr>
                      <td>Eficiencia de ciclo round-trip</td>
                      <td class="num">90%</td>
                    </tr>
                    <tr>
                      <td>Costo real de carga (Base / 0.9)</td>
                      <td class="num">$0.6810</td>
                    </tr>
                    <tr class="highlight-row">
                      <td>Ahorro neto directo</td>
                      <td class="num">$0.6040 / kWh</td>
                    </tr>
                  </tbody>
                </table>
                <p class="bess-note">
                  En Tijuana, bajo tarifa GDMTH, Punta (14:00–18:00) aplica en verano (mayo a octubre) y en invierno (noviembre a abril) el beneficio se concentra en Base (00:00–17:00 y 22:00–24:00); en tarifas domésticas CFE (1/1A–1F y DAC) no hay descuento nocturno general ni ahorro garantizado por cargar de noche.
                </p>
              </div>

              <div class="info-panel">
                <div class="bess-panel-header">
                  <h2 class="card-title-md">kW vs. kWh · Etapas 6 / 10 / 16 kWh</h2>
                  <span class="bess-tag-teal">Base $0.604 MXN/kWh</span>
                </div>
                <table class="bess-table" id="comTierTable">
                  <thead>
                    <tr>
                      <th>Uso BESS</th>
                      <th class="num">kWh</th>
                      <th class="num">Ahorro</th>
                      <th>Impacto</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr data-uso="25">
                      <td>25%</td>
                      <td class="num">5,000</td>
                      <td class="num">$3,020</td>
                      <td>Cargas críticas y respaldo básico</td>
                    </tr>
                    <tr data-uso="50">
                      <td>50%</td>
                      <td class="num">10,000</td>
                      <td class="num">$6,040</td>
                      <td>Gestión parcial de demanda punta</td>
                    </tr>
                    <tr data-uso="75">
                      <td>75%</td>
                      <td class="num">15,000</td>
                      <td class="num">$9,060</td>
                      <td>Optimización avanzada de costos</td>
                    </tr>
                    <tr data-uso="100" class="highlight-row">
                      <td>100%</td>
                      <td class="num">20,000</td>
                      <td class="num">$12,080</td>
                      <td>Arbitraje total del periodo punta</td>
                    </tr>
                  </tbody>
                </table>
                <p class="bess-note">
                  Los <strong>kW</strong> definen qué puede encenderse a la vez (arranques de refrigeradores, bombas y compresores, corriente de batería, BMS y fase) y los <strong>kWh</strong> definen el tiempo de respaldo; sumar batería agrega energía pero no sube los kW del inversor, y las etapas de 6 / 10 / 16 kWh se cotizan aparte tras validar diseño y compatibilidad.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-light">
          <div class="container">
            <div class="head">
              <span class="kicker">Arquitectura · Red + Solar</span>
              <h2 class="title">Solar + BESS: dos estrategias que se suman</h2>
              <p class="lead">
                No compiten entre sí: el EMS decide cada 15 minutos si conviene autoconsumir, cargar la batería o exportar el excedente bajo el contrato vigente, y el diseño con transferencia adecuada aísla de CFE para alimentar solo los circuitos críticos definidos; no se autoriza inyectar a CFE por cuenta propia ni hacer puentes entre fuentes.
              </p>
            </div>

            <div class="dual-grid">
              <article class="dual-card">
                <span class="dual-label">Estrategia A</span>
                <h3><i class="fa-solid fa-solar-panel"></i>Cogeneración con CFE</h3>
                <p>
                  Los paneles se conectan al medidor de CFE: autoconsumes al instante y el excedente se acredita bajo las reglas del contrato vigente. Reduce el consumo neto mes a mes, aunque no almacena energía.
                </p>
              </article>
              <article class="dual-card is-primary">
                <span class="dual-label">Estrategia B · Recomendada</span>
                <h3><i class="fa-solid fa-car-battery"></i>Solar dedicado a cargar BESS</h3>
                <p>
                  Un arreglo solar carga las baterías durante el día y el BESS descarga en horario Punta sin depender del crédito de excedentes. El EMS decide cada 15 minutos entre sol, red Base o ambos.
                </p>
              </article>
            </div>

            <div class="dual-benefits">
              <div>
                <strong><i class="fa-solid fa-sun"></i>Sol a autoconsumo</strong>
                Cubre carga en tiempo real sin pasar por el medidor.
              </div>
              <div>
                <strong><i class="fa-solid fa-bolt"></i>Sol a batería</strong>
                Guarda energía limpia para descargar en Punta.
              </div>
              <div>
                <strong><i class="fa-solid fa-plug"></i>Excedente a CFE</strong>
                Se inyecta y acredita según el contrato vigente.
              </div>
            </div>
          </div>
        </section>

        <section class="band band-teal">
          <div class="container">
            <div class="head">
              <span class="kicker">Hardware</span>
              <h2 class="title">Growatt WIT · Dyness DH200F</h2>
              <p class="lead">
                Plataforma C&amp;I trifásica, LFP y escalable: del gabinete DH200F de 100 kW / 215 kWh hasta configuraciones multi-MW con DH800Y; más batería suma energía pero no incrementa la potencia en kW del inversor, y la instalación se cotiza por separado.
              </p>
            </div>

            <div class="matrix-3">
              <div class="matrix-cell">
                <span class="kicker">Inversor · Growatt</span>
                <h3>WIT Serie HU</h3>
                <div class="matrix-metric">50–100 kW</div>
                <ul class="matrix-list">
                  <li>Híbrido trifásico 50–100 kW</li>
                  <li>Escalable hasta 300 kW</li>
                  <li>Carga desbalanceada al 100%</li>
                  <li>UPS, arranque en negro</li>
                  <li>98.2% eficiencia · IP66</li>
                </ul>
              </div>

              <div class="matrix-cell">
                <span class="kicker">Batería · Dyness</span>
                <h3>DH200F / DH200Y / DH800Y</h3>
                <div class="matrix-metric">215 kWh</div>
                <ul class="matrix-list">
                  <li>Gabinetes trifásicos LFP · 400 V AC</li>
                  <li>DH200F: 100 kW / 215 kWh</li>
                  <li>Escalable a 2.3 MWh con DH200Y</li>
                  <li>Hasta 4.2 MW / 16.7 MWh con DH800Y</li>
                </ul>
              </div>

              <div class="matrix-cell">
                <span class="kicker">Adquisición</span>
                <h3>Rutas de pago</h3>
                <div class="matrix-metric">Flexible</div>
                <ul class="matrix-list">
                  <li>Compra directa</li>
                  <li>PPA (financiado e instalado, sin inversión inicial)</li>
                  <li>Financiamiento directo con fianza</li>
                  <li>70% de anticipo + mensualidades</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-elevated">
          <div class="container">
            <div class="head">
              <span class="kicker kicker-gold">Kits comerciales · Growatt + HOPE / Dyness</span>
              <h2 class="title">Siete configuraciones. Un dimensionamiento a tu medida.</h2>
              <p class="lead">
                Del punto de venta a la plaza: cada kit parte de una apariencia blanca real de Growatt SPE 6000 US + HOPE o Dyness, y se ajusta a tus cargas críticas, espacio y meta de autonomía — escalable hasta el 100%. Precio, disponibilidad y compatibilidad se confirman al cotizar; paneles, instalación y materiales van por separado.
              </p>
            </div>

            <div class="hw-grid">
              ${COM_KITS.map((kit) => `
                <div class="hw-item">
                  <div class="hw-media">
                    <img src="${kit.image}" alt="${kit.alt}" loading="lazy">
                  </div>
                  <div class="hw-body">
                    <div class="hw-card-head">
                      <i class="fa-solid ${kit.icon}"></i>
                      <span>${kit.tag}</span>
                    </div>
                    <h3>${kit.title}</h3>
                    <div class="kit-price">${kit.price}</div>
                    <ul class="hw-specs">
                      ${kit.specs.map((s) => `<li>${s}</li>`).join('')}
                    </ul>
                  </div>
                </div>
              `).join('')}
            </div>

          </div>
        </section>

        <section class="band band-light">
          <div class="container">
            <div class="head">
              <span class="kicker">Ingeniería que se adapta a tu espacio</span>
              <h2 class="title">Energía bien guardada. Respaldo bien pensado.</h2>
              <p class="lead">
                Una batería almacena energía. El inversor entrega potencia. Elegimos ambas piezas según tus cargas, horas de respaldo y espacio disponible en tu comercio.
              </p>
            </div>

            <div class="cat-grid">
              <article class="cat-card">
                <div class="cat-media">
                  <img
                    src="https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=900&q=80"
                    alt="Batería Dyness DL5.0F montaje en pared o rack para pequeño comercio"
                    loading="lazy"
                  >
                </div>
                <div class="cat-body">
                  <span class="cat-meta">DYNESS DL5.0F · POR COTIZAR</span>
                  <h3>Una base compacta. Espacio para crecer.</h3>
                  <p>
                    Batería de litio-ferrofosfato para cargas seleccionadas en pequeño y mediano comercio. Su ficha contempla pared, rack o suelo, con accesorios y límites de montaje que deben confirmarse.
                  </p>
                  <div class="cat-metrics">
                    <div>
                      <strong>5.12 kWh</strong>
                      <span>ENERGÍA NOMINAL POR MÓDULO</span>
                    </div>
                    <div>
                      <strong>51.2 V DC</strong>
                      <span>TENSIÓN NOMINAL DE BATERÍA</span>
                    </div>
                  </div>
                  <div class="cat-tags">
                    <span>LFP · LiFePO₄</span>
                    <span>CAN / RS485</span>
                    <span>IP20 · uso interior</span>
                  </div>
                  <p class="cat-note">
                    Imagen referencial. No es una instalación de SOLARK; accesorios y montaje sujetos a cotización. Ficha: 4.864 kWh útiles DC por módulo, antes de pérdidas AC. La expansión añade energía, no potencia al inversor. Conjunto Growatt/Dyness sujeto a validación de modelos, firmware y BMS.
                  </p>
                  <a class="cat-link" href="https://www.dyness.com/energy-storage-products" rel="noopener noreferrer" target="_blank">
                    <span>Ver línea Dyness</span>
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </div>
              </article>

              <article class="cat-card">
                <div class="cat-media">
                  <img
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80"
                    alt="Batería Dyness PowerBrick SC en formato de piso para comercio"
                    loading="lazy"
                  >
                </div>
                <div class="cat-body">
                  <span class="cat-meta">DYNESS POWERBRICK SC · POR COTIZAR</span>
                  <h3>Más reserva. Un formato de piso.</h3>
                  <p>
                    Para un proyecto que busca mayor almacenamiento en un solo equipo. La selección de refrigeración, bombas y operación comercial se confirma con mediciones, arranques y cargas simultáneas.
                  </p>
                  <div class="cat-metrics">
                    <div>
                      <strong>16.08 kWh</strong>
                      <span>NOMINAL · 16.076 kWh EN FICHA</span>
                    </div>
                    <div>
                      <strong>51.2 V DC</strong>
                      <span>TENSIÓN NOMINAL DE BATERÍA</span>
                    </div>
                  </div>
                  <div class="cat-tags">
                    <span>LFP · LiFePO₄</span>
                    <span>Pantalla LCD</span>
                    <span>CAN / RS485</span>
                  </div>
                  <p class="cat-note">
                    Imagen referencial. No es una instalación de SOLARK; accesorios y montaje sujetos a cotización. Ficha: 15.272 kWh útiles DC. Ruedas y accesorios según edición y cotización; no se anuncian incluidos. Capacidad, potencia, montaje y disponibilidad se verifican antes de contratar.
                  </p>
                  <a class="cat-link" href="https://www.dyness.com/energy-storage-products" rel="noopener noreferrer" target="_blank">
                    <span>Ver línea Dyness</span>
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </div>
              </article>
            </div>

            <div class="cat-banner">
              Esta línea Dyness se cotiza por separado. Los precios de los kits Growatt/HOPE más arriba corresponden sólo a esos kits; no se trasladan a una batería Dyness. La ficha menciona compatibilidad por marcas, pero no aprueba por sí sola una pareja concreta de inversor, batería y firmware.
            </div>
          </div>
        </section>

        <section class="band band-elevated">
          <div class="container">
            <div class="head">
              <span class="kicker kicker-gold">Siguiente paso</span>
              <h2 class="title">Diagnóstico y dimensionamiento sin costo</h2>
              <p class="lead">
                Revisamos acometida 127 V y/o 220 V (frente a 120/240 V ref. US), fases, familia de breakers, conductor, neutro, puesta a tierra continua, entrada CFE protegida, banco/BMS, selector/bypass manual I–0–II (aislamiento o mantenimiento, no ATS automático por sí solo) y subtablero de cargas críticas, junto con un plan de contingencia para 7 días en Tijuana.
              </p>
            </div>

            <div class="img-cta-grid">
              <button type="button" class="photo-btn add-sku">
                <img
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80"
                  alt="Sistema comercial Dyness DH200F y respaldo solar"
                  class="photo-btn-img"
                >
                <div class="photo-btn-scrim"></div>
                <div class="photo-btn-content">
                  <span class="photo-btn-eyebrow">Referencia · $1,680,000 MXN</span>
                  <span class="photo-btn-title">Agregar DH200F 215 kWh</span>
                  <span class="photo-btn-desc">Gabinete trifásico LFP + Growatt WIT para arbitraje y respaldo; instalación aparte.</span>
                  <span class="photo-btn-cta">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar a la lista</span>
                  </span>
                </div>
              </button>

              <a href="#cotizar" data-route="cotizar" class="photo-btn">
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80"
                  alt="Evaluación de recibos CFE y curva de carga"
                  class="photo-btn-img"
                >
                <div class="photo-btn-scrim"></div>
                <div class="photo-btn-content">
                  <span class="photo-btn-eyebrow">Diagnóstico GDMTH</span>
                  <span class="photo-btn-title">Mandar recibos CFE</span>
                  <span class="photo-btn-desc">Evalúa 12 meses de facturación, cargas críticas y perfil de 15 minutos sin costo.</span>
                  <span class="photo-btn-cta">
                    <i class="fa-solid fa-arrow-right"></i>
                    <span>Ir a cotizar</span>
                  </span>
                </div>
              </a>

              <a href="https://wa.me/526643299742" target="_blank" rel="noopener noreferrer" class="photo-btn">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80"
                  alt="Contacto técnico SolarK y Grupo 6 en Tijuana"
                  class="photo-btn-img"
                >
                <div class="photo-btn-scrim"></div>
                <div class="photo-btn-content">
                  <span class="photo-btn-eyebrow">SolarK · Tijuana y Playas</span>
                  <span class="photo-btn-title">WhatsApp y asesoría</span>
                  <span class="photo-btn-desc">WhatsApp +52 664 329 9742 · Ricardo Lara Ferreiro · +52 664 362 3051</span>
                  <span class="photo-btn-cta">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>Escribir por WhatsApp</span>
                  </span>
                </div>
              </a>
            </div>

            <div class="cta-contacts">
              <a href="tel:+526643623051">+52 664 362 3051 · rlara@constructorag6.com</a>
            </div>
          </div>
        </section>
      `;
    },
    init() {
      document.querySelectorAll('.com-op-btn').forEach((btn) => {
        btn.addEventListener('click', () => updateComOpMode(btn.dataset.op));
      });

      document.querySelectorAll('.tier-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.tier-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderComProjection(btn.dataset.pct);
        });
      });

      document.querySelectorAll('.season-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.season-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderHourlyChart(btn.dataset.season);
        });
      });

      document.querySelectorAll('.add-sku').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (typeof addToCart === 'function') {
            addToCart(COM_ITEM.sku, COM_ITEM.name, COM_ITEM.price, 1);
          }
        });
      });

      updateComOpMode(activeComOpMode);
      renderHourlyChart(activeSeason);
      renderComProjection(comTier);
      if (comCycleAnimId) cancelAnimationFrame(comCycleAnimId);
      comCycleAnimId = requestAnimationFrame(loopComCycleCanvas);
    }
  });
})();
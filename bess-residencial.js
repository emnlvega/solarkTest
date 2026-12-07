(function () {
  const RES_PRODUCTS = [
    {
      sku: 'BESS-SPE6K',
      name: 'Respaldo Residencial Growatt SPE 6000 US + Banco LFP',
      price: 165000
    },
    {
      sku: 'BESS-HYB10',
      name: 'Sistema Residencial Híbrido Solar + Almacenamiento 15 kWh',
      price: 248000
    },
    {
      sku: 'KIT-01-WALL-10',
      name: 'Kit 01 · Growatt SPE 6000 US + 2x HOPE 5.0L-B1',
      price: 72430.40
    },
    {
      sku: 'KIT-02-FLOOR-14',
      name: 'Kit 02 · Growatt SPE 6000 US + HOPE 14.3L-A1',
      price: 93525.09
    }
  ];

  const RES_MODES = {
    respaldo: {
      badge: 'Respaldo continuo',
      note: 'Prioriza continuidad ante cortes o inestabilidad en la red aislada de Baja California, manteniendo refrigeración, iluminación, Wi-Fi y circuitos clave encendidos sin alimentar toda la propiedad sin dimensionar.'
    },
    hibrido: {
      badge: 'Solar + batería',
      note: 'Combina generación solar diurna con almacenamiento LFP para aprovechar energía limpia y mantener respaldo estable cuando falla CFE, aislando de la red durante el corte.'
    }
  };

  const RES_OP_MODES = {
    charging: {
      label: 'CARGA',
      modeText: 'Carga solar y de red en casa',
      desc: 'Las celdas del banco residencial se cargan durante el día o en ventanas programadas según el modelo, con corriente limitada al banco, al inversor y al circuito.'
    },
    discharging: {
      label: 'DESCARGA',
      modeText: 'Respaldo activo en vivienda',
      desc: 'El banco alimenta refrigeración, clima ligero, iluminación y Wi-Fi con onda pura cuando hay corte o pico de consumo, sin asumir que toda la casa entra al respaldo.'
    },
    standby: {
      label: 'ESPERA',
      modeText: 'Modo espera silencioso',
      desc: 'El sistema vigila la red de forma silenciosa y sin emisiones, listo para actuar en milisegundos vía transferencia adecuada cuando se requiera.'
    }
  };

  let resLoadKw = 0.35;
  let resHoursDay = 8;
  let resPvWp = 0;
  let resPeakSunH = 5;
  let resSurgeW = 700;
  let resReservePct = 5;
  let resEffPct = 90;
  let resSelfW = 75;
  let activeResMode = 'respaldo';
  let activeResOpMode = 'charging';
  let resFlowAnimId = null;

  function resolveColorToken(tokenName, fallback) {
    const root = getComputedStyle(document.documentElement);
    const val = root.getPropertyValue(tokenName).trim();
    return val || fallback;
  }

  function computeResHours() {
    const baseUsableKwh = 10.0;
    const reserveFactor = Math.max(0, Math.min(0.9, 1 - resReservePct / 100));
    const netDcKwh = baseUsableKwh * reserveFactor;
    const eff = Math.max(0.5, Math.min(1, resEffPct / 100));
    const loadKw = Math.max(0.05, resLoadKw);
    const acKw = loadKw;
    const dcDrawKw = acKw / eff + resSelfW / 1000;
    const solarBonusKwh = (resPvWp / 1000) * resPeakSunH * 0.65;
    const totalDcKwh = netDcKwh + solarBonusKwh;
    const hours = dcDrawKw > 0 ? totalDcKwh / dcDrawKw : 0;
    return {
      hours,
      netDcKwh,
      dcDrawKw,
      dailyAcKwh: acKw * resHoursDay
    };
  }

  function buildSummaryText() {
    const calc = computeResHours();
    return `SOLARK Residencial (Tijuana / Playas de Tijuana) · Carga prom: ${(resLoadKw * 1000).toFixed(0)} W · Pico arranque: ${resSurgeW} W · Uso: ${resHoursDay} h/día (${calc.dailyAcKwh.toFixed(2)} kWh/día AC) · Solar: ${resPvWp} Wp / ${resPeakSunH} h pico · Supuestos: reserva ${resReservePct}%, ef. ${resEffPct}%, autoconsumo ${resSelfW} W DC · Estimación orientativa: ${calc.hours.toFixed(1)} h (${calc.netDcKwh.toFixed(2)} kWh DC disp., ${calc.dcDrawKw.toFixed(1)} W DC).`;
  }

  function updateResSim(kw) {
    resLoadKw = Math.max(0.05, Math.min(12, Number(kw) || 0.35));
    const calc = computeResHours();
    const pct = ((resLoadKw - 0.05) / (12 - 0.05)) * 100;

    const slider = document.getElementById('resLoadSlider');
    const kwEl = document.getElementById('resKwDisplay');
    const hrEl = document.getElementById('resHoursDisplay');
    const msgEl = document.getElementById('resSimNote');
    const fillEl = document.getElementById('resLoadMeterFill');
    const waLink = document.getElementById('resWaSummaryLink');

    if (slider && Math.abs(Number(slider.value) - resLoadKw) > 0.001) {
      slider.value = String(resLoadKw);
    }
    if (kwEl) kwEl.textContent = `${(resLoadKw * 1000).toFixed(0)} W (${resLoadKw.toFixed(2)} kW)`;
    if (hrEl) {
      const nextText = `${calc.hours.toFixed(1)} h`;
      if (hrEl.textContent !== nextText) {
        hrEl.textContent = nextText;
        hrEl.classList.remove('pulse');
        void hrEl.offsetWidth;
        hrEl.classList.add('pulse');
      }
    }
    if (fillEl) fillEl.style.width = `${Math.max(8, Math.min(100, pct))}%`;
    if (msgEl) {
      msgEl.textContent = `Escenario matemático orientativo (no autonomía confirmada): ${calc.dailyAcKwh.toFixed(2)} kWh/día AC · ${calc.netDcKwh.toFixed(2)} kWh DC tras reserva · ${calc.dcDrawKw.toFixed(1)} W DC · Pico ${resSurgeW} W. Revisar kW (arranque/fases/BMS) y kWh (horas); las opciones 6/10/16 kWh se cotizan aparte.`;
    }
    if (waLink) {
      const txt = encodeURIComponent(buildSummaryText());
      waLink.href = `https://wa.me/526643299742?text=${txt}`;
    }
  }

  function renderResMode(mode) {
    activeResMode = RES_MODES[mode] ? mode : 'respaldo';
    const cfg = RES_MODES[activeResMode];
    const badgeEl = document.getElementById('resModeBadge');
    const noteEl = document.getElementById('resModeNote');
    if (badgeEl) badgeEl.textContent = cfg.badge;
    if (noteEl) noteEl.textContent = cfg.note;
    updateResSim(resLoadKw);
  }

  function updateResOpMode(modeKey) {
    activeResOpMode = RES_OP_MODES[modeKey] ? modeKey : 'charging';
    const info = RES_OP_MODES[activeResOpMode];
    const titleEl = document.getElementById('resOpModeTitle');
    const descEl = document.getElementById('resOpModeDesc');
    if (titleEl) titleEl.textContent = info.modeText;
    if (descEl) descEl.textContent = info.desc;
    document.querySelectorAll('.com-op-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.op === activeResOpMode);
    });
  }


  function renderResidentialKitsGrid() {
    const icons = ['fa-bolt', 'fa-battery-full', 'fa-house-bolt', 'fa-plug', 'fa-layer-group', 'fa-microchip', 'fa-shield-halved'];
    const catalog = window.SOLARK_CATALOG && typeof window.SOLARK_CATALOG.getKits === 'function'
      ? window.SOLARK_CATALOG.getKits()
      : [];

    if (!catalog.length && typeof window.SOLARK_CATALOG?.load === 'function') {
      window.SOLARK_CATALOG.load().then(() => {
        const grid = document.querySelector('.band-elevated .hw-grid');
        if (grid) grid.innerHTML = renderResidentialKitsGrid();
      });
    }

    return catalog.map((kit, idx) => {
      const priceText = kit.priceLabel || (typeof kit.price === 'number' ? `$${Number(kit.price).toLocaleString('es-MX', { minimumFractionDigits: kit.price % 1 === 0 ? 0 : 2 })} MXN` : 'POR COTIZAR');
      const actionHtml = typeof kit.price === 'number'
        ? `<button type="button" class="btn-primary add-res-kit-sku" data-sku="${kit.sku}"><i class="fa-solid fa-cart-plus"></i><span>Agregar kit</span></button>`
        : `<a href="#cotizar" data-route="cotizar" class="cat-link">Solicitar dimensionamiento <i class="fa-solid fa-arrow-right"></i></a>`;
      return `
        <div class="hw-item">
          <div class="hw-media">
            <img src="${kit.image}" alt="${kit.imageAlt || kit.title}" loading="lazy">
          </div>
          <div class="hw-body">
            <div class="hw-card-head">
              <i class="fa-solid ${icons[idx] || 'fa-bolt'}"></i>
              <span>${kit.badge}</span>
            </div>
            <h3>${kit.title}</h3>
            <div class="kit-price">${priceText}</div>
            <ul class="hw-specs">
              ${(kit.specs || []).map((s) => `<li>${s.k}: ${s.v}</li>`).join('')}
            </ul>
            <div class="cat-note">
              ${actionHtml}
            </div>
          </div>
        </div>
      `;
    }).join('');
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

  function renderResCycleCanvas(timeMs) {
    const canvas = document.getElementById('resCycleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 720;
    const h = canvas.clientHeight || 290;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const stateKey = activeResOpMode;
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

    ctx.clearRect(0, 0, w, h);

    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, bgDeep);
    bgGrad.addColorStop(0.5, stateKey === 'discharging' ? bgDischarge : stateKey === 'charging' ? bgCharge : bgPeak);
    bgGrad.addColorStop(1, bgDeep);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const coreX = w * 0.5;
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

    const chargeProgress = (timeMs * 0.00018) % 1;
    const socRatio = stateKey === 'discharging'
      ? Math.max(0.25, 0.85 - ((timeMs * 0.00004) % 0.55))
      : stateKey === 'charging'
        ? 0.22 + 0.76 * chargeProgress
        : 0.72;

    const topBoxW = isCompact ? Math.min(130, w * 0.4) : Math.min(185, w * 0.24);
    const topBoxH = isCompact ? 34 : 40;
    const topBoxGap = isCompact ? 16 : 36;
    const topBoxY = isCompact ? 14 : 18;
    const leftBoxX = w * 0.5 - topBoxGap * 0.5 - topBoxW;
    const rightBoxX = w * 0.5 + topBoxGap * 0.5;

    const unitCount = 4;
    const unitW = isCompact ? Math.max(32, Math.min(46, w * 0.085)) : Math.min(72, w * 0.085);
    const unitH = isCompact ? 58 : 76;
    const gap = isCompact ? 6 : 12;
    const totalW = unitCount * unitW + (unitCount - 1) * gap;
    const startX = w * 0.5 - totalW * 0.5;
    const topY = isCompact ? 74 : 92;
    const floorY = topY + unitH;

    const homeW = isCompact ? 54 : 74;
    const homeH = isCompact ? 38 : 50;
    const homeX = w * 0.5 - homeW * 0.5;
    const homeY = Math.min(h - homeH - 28, floorY + (isCompact ? 34 : 46));

    const busY = topY - 12;
    const leftCenterX = leftBoxX + topBoxW * 0.5;
    const rightCenterX = rightBoxX + topBoxW * 0.5;

    ctx.strokeStyle = gridTeal;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(leftCenterX, topBoxY + topBoxH);
    ctx.lineTo(leftCenterX, busY);
    ctx.moveTo(rightCenterX, topBoxY + topBoxH);
    ctx.lineTo(rightCenterX, busY);
    ctx.moveTo(leftCenterX, busY);
    ctx.lineTo(rightCenterX, busY);
    ctx.stroke();

    if (stateKey === 'charging') {
      const pY = topBoxY + topBoxH + phase * (busY - (topBoxY + topBoxH));
      ctx.fillStyle = gridTeal;
      ctx.fillRect(leftCenterX - 3, pY - 3, 6, 6);
      ctx.fillRect(rightCenterX - 3, pY - 3, 6, 6);
    }

    ctx.fillStyle = wallFill;
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.4;
    ctx.fillRect(leftBoxX, topBoxY, topBoxW, topBoxH);
    ctx.strokeRect(leftBoxX, topBoxY, topBoxW, topBoxH);

    ctx.fillStyle = wallFill;
    ctx.strokeStyle = gridTeal;
    ctx.lineWidth = 1.4;
    ctx.fillRect(rightBoxX, topBoxY, topBoxW, topBoxH);
    ctx.strokeRect(rightBoxX, topBoxY, topBoxW, topBoxH);

    ctx.fillStyle = goldBright;
    ctx.font = `700 ${isCompact ? '9px' : '10.5px'} ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText('SOL / TECHO', leftBoxX + 8, topBoxY + 15);
    ctx.fillStyle = labelMuted;
    ctx.font = `500 ${isCompact ? '8px' : '9.5px'} ${fontBody}`;
    ctx.fillText('Carga diurna', leftBoxX + 8, topBoxY + 28);

    ctx.fillStyle = gridTeal;
    ctx.font = `700 ${isCompact ? '9px' : '10.5px'} ${fontBody}`;
    ctx.fillText('RED / CFE', rightBoxX + 8, topBoxY + 15);
    ctx.fillStyle = labelMuted;
    ctx.font = `500 ${isCompact ? '8px' : '9.5px'} ${fontBody}`;
    ctx.fillText('Respaldo automático', rightBoxX + 8, topBoxY + 28);

    const cells = 6;
    const padX = isCompact ? 4 : 6;
    const headerPad = isCompact ? 12 : 16;
    const cellAreaTop = topY + headerPad;
    const cellAreaH = Math.max(20, unitH - headerPad - 6);
    const cellGap = isCompact ? 2 : 3;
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
      ctx.lineWidth = 1.5;
      ctx.fillRect(ux, topY, unitW, unitH);
      ctx.strokeRect(ux, topY, unitW, unitH);

      ctx.strokeStyle = unitTrimStroke;
      ctx.lineWidth = 1;
      ctx.strokeRect(ux + padX, topY + 4, unitW - padX * 2, isCompact ? 6 : 8);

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
      ctx.lineWidth = 1.4;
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

    ctx.strokeStyle = stateKey === 'charging' ? busMainCharge : busMainDischarge;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(startX, busY);
    ctx.lineTo(startX + totalW, busY);
    ctx.stroke();

    if (stateKey === 'charging' || stateKey === 'discharging') {
      for (let p = 0; p < 3; p++) {
        const pPhase = (phase + p / 3) % 1;
        const dirPos = flowDir >= 0 ? pPhase : (1 - pPhase);
        const pulseX = startX + dirPos * totalW;
        ctx.fillStyle = stateKey === 'charging' ? gridTeal : goldBright;
        ctx.fillRect(pulseX - 6, busY - 2.5, 12, 5);
      }
    } else {
      const capX = startX + totalW * 0.5 + Math.sin(timeMs * 0.004) * 14;
      ctx.fillStyle = goldBright;
      ctx.fillRect(capX - 6, busY - 2.5, 12, 5);
    }

    ctx.fillStyle = labelMuted;
    ctx.font = `700 ${isCompact ? '8px' : '9.5px'} ${fontBody}`;
    ctx.textAlign = 'center';
    ctx.fillText('INVERSOR + BESS', w * 0.5, floorY + 12);

    const homeAccent = stateKey === 'discharging' ? homeAccentDischarge : homeAccentDefault;
    const lineStartY = floorY + 16;
    const lineEndY = homeY - homeH * 0.45;

    ctx.strokeStyle = homeAccent;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, lineStartY);
    ctx.lineTo(w * 0.5, lineEndY);
    ctx.stroke();

    if (flowDir !== 0) {
      const homePulsePos = flowDir < 0 ? phase : (1 - phase);
      const homePulseY = lineStartY + homePulsePos * (lineEndY - lineStartY);
      ctx.fillStyle = stateKey === 'discharging' ? goldBright : gridTeal;
      ctx.fillRect(w * 0.5 - 3, homePulseY - 5, 6, 10);
    }

    drawHomeStructure(
      ctx,
      homeX,
      homeY,
      homeW,
      homeH,
      stateKey === 'discharging' || stateKey === 'standby',
      homeAccent,
      timeMs
    );

    const railY = homeY + homeH + 8;
    const railW = Math.min(totalW + 24, w * 0.68);
    const railX = w * 0.5 - railW * 0.5;
    ctx.strokeStyle = railStroke;
    ctx.lineWidth = 1;
    ctx.strokeRect(railX, railY, railW, 7);

    const barFillW = railW * socRatio;
    ctx.fillStyle = stateKey === 'charging' ? railFillCharge : railFillDefault;
    ctx.fillRect(railX, railY, barFillW, 7);

    for (let t = 1; t < 4; t++) {
      const tx = railX + (railW / 4) * t;
      ctx.beginPath();
      ctx.moveTo(tx, railY - 2);
      ctx.lineTo(tx, railY + 9);
      ctx.stroke();
    }

    const modeInfo = RES_OP_MODES[stateKey] || RES_OP_MODES.charging;
    ctx.fillStyle = labelMuted;
    ctx.font = `600 10px ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText(`CARGA: ${Math.round(socRatio * 100)}%`, railX, railY + 20);
    ctx.textAlign = 'right';
    ctx.fillStyle = stateKey === 'charging' ? gridTeal : goldBright;
    ctx.fillText(modeInfo.label, railX + railW, railY + 20);
    ctx.textAlign = 'left';
  }

  function renderResCanvas(timeMs) {
    const canvas = document.getElementById('resFlowCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 560;
    const h = canvas.clientHeight || 380;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const goldBright = '#b47d00';
    const teal = '#255263';
    const textMain = '#ffffff';
    const textMuted = 'rgba(255, 255, 255, 0.88)';
    const fontBody = resolveColorToken('--font-body', 'sans-serif');

    const padX = Math.max(14, w * 0.05);
    const padY = Math.max(14, h * 0.05);
    const usableW = Math.max(120, w - padX * 2);
    const usableH = Math.max(160, h - padY * 2);

    const topGap = Math.max(12, usableW * 0.04);
    const boxW = Math.min(210, Math.max(64, (usableW - topGap) * 0.44));
    const topRowW = boxW * 2 + topGap;
    const leftX = w * 0.5 - topRowW * 0.5;
    const rightX = leftX + boxW + topGap;

    const gapY = Math.max(18, usableH * 0.085);
    const totalGaps = gapY * 2;
    const availBoxH = Math.max(90, usableH - totalGaps);
    const topH = Math.min(64, availBoxH * 0.28);
    const midH = Math.min(82, availBoxH * 0.38);
    const botH = Math.min(72, availBoxH * 0.34);

    const stackH = topH + midH + botH + totalGaps;
    const topY = padY + Math.max(0, (usableH - stackH) * 0.5);
    const midY = topY + topH + gapY;
    const botY = midY + midH + gapY;

    const midW = Math.min(290, Math.max(boxW, usableW * 0.72));
    const midX = w * 0.5 - midW * 0.5;

    const botW = Math.min(230, Math.max(boxW, usableW * 0.58));
    const botX = w * 0.5 - botW * 0.5;

    const goldGradTop = ctx.createLinearGradient(leftX, topY, leftX + boxW, topY + topH);
    goldGradTop.addColorStop(0, '#c48900');
    goldGradTop.addColorStop(1, '#8c5e00');

    const tealGradTop = ctx.createLinearGradient(rightX, topY, rightX + boxW, topY + topH);
    tealGradTop.addColorStop(0, '#366f85');
    tealGradTop.addColorStop(1, '#1d4352');

    const goldGradMid = ctx.createLinearGradient(midX, midY, midX + midW, midY + midH);
    goldGradMid.addColorStop(0, '#c48900');
    goldGradMid.addColorStop(1, '#8c5e00');

    const tealGradBot = ctx.createLinearGradient(botX, botY, botX + botW, botY + botH);
    tealGradBot.addColorStop(0, '#366f85');
    tealGradBot.addColorStop(1, '#1d4352');

    ctx.clearRect(0, 0, w, h);

    const pulse = (timeMs * 0.0008) % 1;

    ctx.fillStyle = goldGradTop;
    ctx.fillRect(leftX, topY, boxW, topH);

    ctx.fillStyle = tealGradTop;
    ctx.fillRect(rightX, topY, boxW, topH);

    ctx.fillStyle = goldGradMid;
    ctx.fillRect(midX, midY, midW, midH);

    ctx.fillStyle = tealGradBot;
    ctx.fillRect(botX, botY, botW, botH);

    const leftCenterX = leftX + boxW * 0.5;
    const rightCenterX = rightX + boxW * 0.5;
    const midTopY = midY;
    const midBotY = midY + midH;

    ctx.strokeStyle = goldBright;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(leftCenterX, topY + topH);
    ctx.lineTo(leftCenterX, midTopY);
    ctx.stroke();

    ctx.strokeStyle = teal;
    ctx.beginPath();
    ctx.moveTo(rightCenterX, topY + topH);
    ctx.lineTo(rightCenterX, midTopY);
    ctx.moveTo(w * 0.5, midBotY);
    ctx.lineTo(w * 0.5, botY);
    ctx.stroke();

    const leftDotY = (topY + topH) + pulse * (midTopY - (topY + topH));
    ctx.fillStyle = goldBright;
    ctx.fillRect(leftCenterX - 4, leftDotY - 4, 8, 8);

    const rightDotY = (topY + topH) + pulse * (midTopY - (topY + topH));
    ctx.fillStyle = teal;
    ctx.fillRect(rightCenterX - 4, rightDotY - 4, 8, 8);

    const outY = midBotY + pulse * (botY - midBotY);
    ctx.fillStyle = teal;
    ctx.fillRect(w * 0.5 - 4, outY - 4, 8, 8);

    const fontSize = Math.max(9.5, Math.min(11, usableW * 0.022));
    ctx.font = `600 ${fontSize}px ${fontBody}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const topLine1 = topY + topH * 0.36;
    const topLine2 = topY + topH * 0.66;
    ctx.fillStyle = textMain;
    ctx.fillText('SOL / TECHO', leftCenterX, topLine1);
    ctx.fillStyle = textMuted;
    ctx.fillText('Carga diurna', leftCenterX, topLine2);

    ctx.fillStyle = textMain;
    ctx.fillText('RED / CFE', rightCenterX, topLine1);
    ctx.fillStyle = textMuted;
    ctx.fillText('Respaldo automático', rightCenterX, topLine2);

    const midCenterX = midX + midW * 0.5;
    const midLine1 = midY + midH * 0.25;
    const midLine2 = midY + midH * 0.52;
    const midLine3 = midY + midH * 0.79;
    ctx.fillStyle = textMain;
    ctx.fillText('INVERSOR + BESS', midCenterX, midLine1);
    ctx.fillStyle = textMain;
    ctx.fillText('Onda pura < 3% THD', midCenterX, midLine2);
    ctx.fillStyle = textMuted;
    ctx.fillText('6 kW · 5.12–16.08 kWh', midCenterX, midLine3);

    const botCenterX = botX + botW * 0.5;
    const botLine1 = botY + botH * 0.26;
    const botLine2 = botY + botH * 0.53;
    const botLine3 = botY + botH * 0.8;
    ctx.fillStyle = textMain;
    ctx.fillText('HOGAR', botCenterX, botLine1);
    ctx.fillStyle = textMain;
    ctx.fillText('Sin apagones', botCenterX, botLine2);
    ctx.fillStyle = textMuted;
    ctx.fillText('Clima · Luz · Red', botCenterX, botLine3);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
  }

  function loopResCanvases(now) {
    const t = now || 0;
    renderResCanvas(t);
    renderResCycleCanvas(t);
    if (window.state && window.state.activeRoute === 'bess-residencial') {
      resFlowAnimId = requestAnimationFrame(loopResCanvases);
    }
  }

  registerPage('bess-residencial', {
    render() {
      return `
        <section class="monumental-hero bess-sub-hero">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
            alt="Residencia moderna con energía solar y respaldo en área técnica"
            class="bess-sub-hero-img"
          >
          <div class="bess-sub-hero-overlay bess-overlay-light"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">BESS Residencial: tu casa encendida sin cortes ni sobresaltos</h1>
                <p class="hero-subtitle">
                  Los bancos de energía y sistemas de respaldo ya son el presente y el futuro de tu hogar en Tijuana y Playas de Tijuana: escalables hasta el 100% de autonomía y diseñados a la medida de tus cargas críticas con SOLARK.
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-primary add-sku" data-sku="BESS-SPE6K">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar kit residencial</span>
                  </button>
                  <a href="https://wa.me/526643299742" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>Evaluación WhatsApp · +52 664 329 9742</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-elevated">
          <div class="container">
            <div class="head is-split">
              <div>
                <span class="kicker kicker-gold">Presente y futuro en tu vivienda</span>
                <h2 class="title">Espacios reales, diseño a la medida y ciclo del banco</h2>
                <p class="lead">
                  Cada hogar tiene consumos y prioridades distintas: integramos el equipo blanco en garage, cuarto de servicio o patio técnico junto al centro de carga, escalando por etapas según tus necesidades reales.
                </p>
              </div>
            </div>

            <div class="op-stage">
              <div class="canvas-wrap">
                <canvas id="resCycleCanvas" class="op-canvas"></canvas>
              </div>
              <div class="op-controls">
                <div>
                  <div class="com-op-group" role="group" aria-label="Estado operativo del BESS residencial">
                    <button type="button" class="com-op-btn active" data-op="charging">CARGA</button>
                    <button type="button" class="com-op-btn" data-op="discharging">DESCARGA</button>
                    <button type="button" class="com-op-btn" data-op="standby">ESPERA</button>
                  </div>
                </div>
                <div>
                  <div class="op-status" id="resOpModeTitle">Carga solar y de red en casa</div>
                  <p class="bess-note" id="resOpModeDesc" style="margin-top: 0.5rem;">
                    Las celdas del banco residencial se cargan durante el día o en ventanas programadas según el modelo, con corriente limitada al banco, al inversor y al circuito.
                  </p>
                </div>
              </div>
            </div>

            <div class="cycle-track" style="margin-top: 1.75rem;">
              <div class="cycle-step">
                <div class="cycle-marker">
                  <span class="cycle-num">01</span>
                  <i class="fa-solid fa-magnifying-glass-chart"></i>
                  <span class="cycle-phase">Diagnóstico de hogar</span>
                </div>
                <h3>Evaluación de cargas críticas</h3>
                <p>Revisamos refrigerador, iluminación, Wi-Fi, seguridad y arranques en casa antes de definir potencia y capacidad.</p>
                <div class="cycle-stat">
                  <span>01</span>
                  <small>cargas reales y prioridades</small>
                </div>
              </div>

              <div class="cycle-step">
                <div class="cycle-marker">
                  <span class="cycle-num">02</span>
                  <i class="fa-solid fa-compass-drafting"></i>
                  <span class="cycle-phase">Arquitectura limpia</span>
                </div>
                <h3>Diseño a la medida del inmueble</h3>
                <p>Ubicamos el banco en garage, cuarto de servicio o patio técnico con acometida, protecciones y aislamiento adecuados.</p>
                <div class="cycle-stat">
                  <span>100%</span>
                  <small>escalable por etapas</small>
                </div>
              </div>

              <div class="cycle-step">
                <div class="cycle-marker">
                  <span class="cycle-num">03</span>
                  <i class="fa-solid fa-wrench"></i>
                  <span class="cycle-phase">Cotización clara</span>
                </div>
                <h3>Instalación y respaldo continuo</h3>
                <p>Instalación, paneles y materiales de conexión cotizados aparte según distancias, tablero, mejoras y vigencia.</p>
                <div class="cycle-stat">
                  <span>ms</span>
                  <small>transición ordenada en respaldo</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="band section-light-teal">
          <div class="container">
            <div class="head">
              <span class="kicker">Autonomía doméstica · Estimador local</span>
              <h2 class="title">Simulador de respaldo en casa</h2>
              <p class="lead">
                Preset Hogar esencial (350 W carga promedio, 8 h/día, 0 Wp paneles, 5 h solares pico, 700 W arranque, reserva 5%, eficiencia AC 90% y autoconsumo 75 W DC de referencia publicada; 20.5 h orientativas en batería sola sobre 2.8 kWh/día AC, 9.5 kWh DC tras reserva y 463.9 W DC). Estimación educativa, no autonomía confirmada.
              </p>
            </div>

            <div class="sim-grid">
              <div class="sim-console">
                <div>
                  <div class="sim-hero-readout">
                    <div>
                      <span class="sim-sub">Respaldo continuo y solar</span>
                      <div class="sim-hours" id="resHoursDisplay">20.5 h</div>
                    </div>
                    <strong class="calc-big-readout" id="resKwDisplay">350 W (0.35 kW)</strong>
                  </div>

                  <div class="calc-group" style="margin-top: 1.25rem; margin-bottom: 0.75rem;">
                    <div class="calc-label-header">
                      <label for="resLoadSlider">Carga promedio en hogar (preset Hogar esencial: 350 W)</label>
                      <span class="bess-tag-gold">Ref. 10 kWh útiles DC · 5% res · 90% AC</span>
                    </div>
                    <input type="range" id="resLoadSlider" min="0.05" max="12" step="0.05" value="${resLoadKw}">
                  </div>

                  <div class="extra-inputs">
                    <label class="mini-field">
                      <span>Horas uso/día</span>
                      <input type="number" id="resHoursInput" min="1" max="24" step="1" value="${resHoursDay}">
                    </label>
                    <label class="mini-field">
                      <span>Pico arranque (W)</span>
                      <input type="number" id="resSurgeInput" min="0" max="25000" step="50" value="${resSurgeW}">
                    </label>
                    <label class="mini-field">
                      <span>Paneles (Wp) · H solar pico</span>
                      <input type="number" id="resPvInput" min="0" max="25000" step="100" value="${resPvWp}">
                    </label>
                    <label class="mini-field">
                      <span>Reserva % · Ef. % · Autocons. W DC</span>
                      <input type="number" id="resSelfInput" min="0" max="500" step="5" value="${resSelfW}">
                    </label>
                  </div>

                  <div class="meter-track" style="margin-top: 0.85rem;">
                    <div class="meter-fill" id="resLoadMeterFill" style="width: 12%;"></div>
                  </div>
                </div>

                <div>
                  <p class="bess-note" id="resSimNote" style="margin-bottom: 0.6rem;"></p>
                  <p class="sim-mode-note">
                    Prioriza continuidad ante cortes o inestabilidad en la red aislada de Baja California y aprovecha generación solar cuando ingresas Wp en el simulador, aislando de CFE durante el corte.
                  </p>
                  <div class="sim-actions">
                    <button type="button" class="btn-secondary" id="resCopySummaryBtn">
                      <i class="fa-solid fa-copy"></i>
                      <span>Copiar mi resumen de cargas</span>
                    </button>
                    <a id="resWaSummaryLink" href="https://wa.me/526643299742" target="_blank" rel="noopener noreferrer" class="btn-primary">
                      <i class="fa-brands fa-whatsapp"></i>
                      <span>Enviar mi resumen a SOLARK por WhatsApp</span>
                    </a>
                  </div>
                  <div class="copy-feedback" id="resCopyFeedback"></div>
                </div>
              </div>

              <div class="flow-card">
                <div class="schematic-header">
                  <span>Flujo residencial en vivo</span>
                  <span class="schematic-eff">Onda senoidal pura &lt; 3%</span>
                </div>
                <div class="schematic-viewport">
                  <canvas id="resFlowCanvas" class="flow-canvas"></canvas>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-void">
          <div class="container">
            <div class="head">
              <span class="kicker">Continuidad, cargas críticas y paneles</span>
              <h2 class="title">Cargas del hogar, solares y red CFE</h2>
              <p class="lead">
                En el perfil 01 Hogar, las cargas críticas de referencia son refrigerador, iluminación, internet y seguridad: no todo entra automáticamente al respaldo ni pueden respaldarse todos los circuitos sin coincidir potencia, tensión y transferencia aprobada, ni garantizar depender indefinidamente de CFE durante semanas solo con batería sin considerar generación solar, clima, sombras, orientación y temporada.
              </p>
            </div>

            <div class="photo-banner is-single" style="grid-template-columns: 1fr;">
              <div class="photo-box">
                <img
                  src="https://solarkpowerbank.manus.space/assets/imagenes/dyness-powerbrick-sc-garaje-oficial-20261029.webp"
                  alt="Interior residencial iluminado con respaldo junto al centro de carga"
                >
                <div class="photo-label">
                  <strong>Cuando falla CFE o sube la demanda</strong>
                  <span>Aísla de CFE · Circuitos elegidos</span>
                </div>
              </div>
            </div>

            <div class="grid-2">
              <article class="dual-card">
                <span class="dual-label">Estrategia A · Paneles con CFE</span>
                <h3><i class="fa-solid fa-solar-panel"></i>Compensación sin descuento nocturno</h3>
                <p>
                  Quienes ya tienen paneles pueden almacenar energía en banco con inversor híbrido compatible y, con función de respaldo y transferencia adecuada que aísle de CFE en un corte, alimentar solo circuitos críticos definidos (revisando inversor existente, compatibilidad, transferencia, tablero y cargas).
                </p>
                <p class="bess-note">
                  En tarifas domésticas CFE (1/1A–1F y DAC) no hay descuento nocturno general ni ahorro garantizado por cargar de noche; no se autoriza inyección a CFE por cuenta propia.
                </p>
              </article>

              <article class="dual-card is-primary">
                <span class="dual-label">Estrategia B · Recomendada</span>
                <h3><i class="fa-solid fa-battery-three-quarters"></i>Recarga CFE + doble MPPT en isla</h3>
                <p>
                  Admite recarga desde CFE y doble MPPT para opción solar (el PV recomendado de 9 kWp no implica paneles incluidos). En 01 con sol atiende cargas y carga batería; en 02 con falla de CFE aísla y respalda circuitos elegidos; en 03 si el corte se prolonga, con sol y equipo en isla apoya cargas y recarga el banco según clima, sombras, orientación y temporada.
                </p>
              </article>
            </div>

            <div class="matrix-3" style="margin-top: 1.5rem;">
              <div class="matrix-cell">
                <span class="matrix-metric">01</span>
                <h3 class="card-title-md">Cargas críticas del perfil 01 Hogar</h3>
                <p>
                  Refrigerador, iluminación, internet y seguridad como referencia: no todo entra de forma automática ni se respaldan todos los circuitos sin coincidencia técnica.
                </p>
              </div>
              <div class="matrix-cell">
                <span class="matrix-metric">02</span>
                <h3 class="card-title-md">Revisión previa en vivienda</h3>
                <p>
                  Distancias, circuitos y arranques simultáneos; conexión 127/220 V (vs. 120/240 V ref. US), fases, breakers, conductor, neutro, tierra y selector/bypass I–0–II; solar: paneles, estructura, orientación, cableado y sombras.
                </p>
              </div>
              <div class="matrix-cell">
                <span class="matrix-metric">03</span>
                <h3 class="card-title-md">Aislamiento I–0–II y sin puentes</h3>
                <p>
                  El selector/bypass manual sirve para aislamiento o mantenimiento (no es ATS automático por sí solo). Sin puentes entre fuentes ni inyección propia.
                </p>
              </div>
            </div>

            <div class="home-ledger">
              <div class="ledger-col">
                <span class="card-label">Potencia (kW), energía (kWh) y escalamiento</span>
                <h3 class="card-title-md" style="margin-top: 0.35rem;">kW para arranque, kWh para horas · 6 / 10 / 16 kWh</h3>
                <ul class="ledger-rows">
                  <li>
                    <span class="ledger-idx">01</span>
                    <span><strong>kW</strong> es la potencia continua del inversor para cargas simultáneas y picos de arranque (refrigeradores, bombas, compresores o aire acondicionado), limitada también por corriente de batería, BMS y fase.</span>
                  </li>
                  <li>
                    <span class="ledger-idx">02</span>
                    <span><strong>kWh</strong> es el tanque que define las horas de respaldo: sumar batería compatible agrega energía, no sube los kW del inversor. Opciones de <strong>6 / 10 / 16 kWh</strong> por cotizar y validar en diseño y compatibilidad, escalables hasta lograr el 100% de autonomía en casa si cumplen potencia, compatibilidad y dimensionamiento.</span>
                  </li>
                </ul>
              </div>

              <div class="ledger-col">
                <span class="card-label">Arquitectura de conexión y claridad técnica</span>
                <h3 class="card-title-md" style="margin-top: 0.35rem;">Revisión en inmueble y claridad técnica</h3>
                <ul class="ledger-rows">
                  <li>
                    <span class="ledger-idx">03</span>
                    <span>Integración: entrada CFE protegida → inversor + batería/BMS → salida protegida con selector/bypass manual I–0–II → subtablero de cargas críticas, validando acometida 127 V / 220 V (frente a 120/240 V ref. US), fases, familia de breakers, conductor, neutro y puesta a tierra continua.</span>
                  </li>
                  <li>
                    <span class="ledger-idx">04</span>
                    <span>Aclara antes de decidir: 3 kW y 3 kWh no son lo mismo; la autonomía real depende de cargas, picos y pérdidas; no se garantiza autosuficiencia por semanas solo con batería ni carga nocturna más barata en tarifas domésticas; instalación, paneles y todos los circuitos requieren validación y cotización aparte.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-elevated">
          <div class="container">
            <div class="head">
              <span class="kicker kicker-gold">7 Kits residenciales · Blancos reales</span>
              <h2 class="title">Configuraciones residenciales GROWATT + HOPE y Dyness</h2>
              <p class="lead">
                Apariencia blanca real de los equipos confirmados (Growatt SPE 6000 US + HOPE / Dyness) en entornos residenciales, escalables hasta el 100% de autonomía y diseñados a la medida de cada hogar. Fuentes reales: rocksolar.io, growattportable.com, self2solar.com, igrowattinverter.com y passolar.co; homologando y superando referencias de Eco-Worthy, Growatt, Dyness y Victron.
              </p>
            </div>

            <div class="hw-grid">
              ${renderResidentialKitsGrid()}
            </div>
          </div>
        </section>

        <section class="band section-light-void">
          <div class="container">
            <div class="head">
              <span class="kicker">Siguiente paso · Tijuana y Playas de Tijuana</span>
              <h2 class="title-dark">Elige cómo equipar tu hogar</h2>
              <p class="lead">
                Cada sistema se diseña de acuerdo a las necesidades reales y críticas de tu vivienda, con acompañamiento técnico en Tijuana y Playas de Tijuana.
              </p>
            </div>

            <div class="img-cta-grid">
              <button type="button" class="photo-btn add-sku" data-sku="BESS-SPE6K">
                <img
                  src="./imgs/kit_1.jpg"
                  alt="Growatt SPE 6000 US y respaldo residencial"
                  class="photo-btn-img"
                >
                <div class="photo-btn-scrim"></div>
                <div class="photo-btn-content">
                  <span class="photo-btn-eyebrow">Kit base · $165,000 MXN</span>
                  <span class="photo-btn-title">Growatt SPE 6000 US + LFP</span>
                  <span class="photo-btn-desc">Respaldo split-phase silencioso de 6 kW para cargas esenciales del hogar.</span>
                  <span class="photo-btn-cta">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar a la lista</span>
                  </span>
                </div>
              </button>

              <button type="button" class="photo-btn add-sku" data-sku="BESS-HYB10">
                <img
                  src="./imgs/kit_5.jpg"
                  alt="Batería y almacenamiento residencial"
                  class="photo-btn-img"
                >
                <div class="photo-btn-scrim"></div>
                <div class="photo-btn-content">
                  <span class="photo-btn-eyebrow">Híbrido · $248,000 MXN</span>
                  <span class="photo-btn-title">Solar + Almacenamiento 15 kWh</span>
                  <span class="photo-btn-desc">Mayor autonomía residencial con integración solar y banco LFP escalable.</span>
                  <span class="photo-btn-cta">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar a la lista</span>
                  </span>
                </div>
              </button>

              <a href="https://wa.me/526643299742" target="_blank" rel="noopener noreferrer" class="photo-btn">
                <img
                  src="https://d36hbw14aib5lz.cloudfront.net/310519664008793078/aTzwf3a4vrqNVx5S7ji4pf/ambiente-solar_fcf14cc8.webp?Expires=1796678934&Signature=L1gBZG9yjTKRtygPJgb-tfmKm4kRpo7cchf3ytWcC1q5Wt1oFV4MESGfF1tJeTA05udyTxOHFozWRhpqVNtwk~q-Xma-E-WS-Opw6F4wDTSOJ~7WCK-eC-DVDWfDAifOIlbX57RElw-wbW5pQM~a2g-W27Po-iONwVZLjFw8Iq2ny3n1yMg8nGN5GMY6iDnEsxajmwCodPWNnqrNsDwvMx5SkXv5IEgCOxdUwNJb9dX6btYRJfNkIcW1MKAWuIs~ytPV8HY9h6yNE8FkC3uv-Ue6tJZjXRIAoDBJJs0LEQNig4z2~Uaj2SJ-DRagdO42AhQUp-ZMcVnFY1-AnTDeww__&Key-Pair-Id=K321XI5W1LNKUL"
                  alt="Evaluación de energía solar y respaldo en vivienda"
                  class="photo-btn-img"
                >
                <div class="photo-btn-scrim"></div>
                <div class="photo-btn-content">
                  <span class="photo-btn-eyebrow">WhatsApp +52 664 329 9742</span>
                  <span class="photo-btn-title">Pedir diagnóstico hogar</span>
                  <span class="photo-btn-desc">Indica cargas, zona en Tijuana / Playas de Tijuana y horas buscadas; tú confirmas el envío.</span>
                  <span class="photo-btn-cta">
                    <i class="fa-solid fa-arrow-right"></i>
                    <span>Abrir WhatsApp</span>
                  </span>
                </div>
              </a>
            </div>

          </div>
        </section>
      `;
    },
    init() {
      const slider = document.getElementById('resLoadSlider');
      if (slider) {
        slider.addEventListener('input', (e) => updateResSim(e.target.value));
        slider.addEventListener('change', (e) => updateResSim(e.target.value));
      }

      const hoursInput = document.getElementById('resHoursInput');
      if (hoursInput) {
        hoursInput.addEventListener('input', (e) => {
          resHoursDay = Math.max(1, Math.min(24, Number(e.target.value) || 8));
          updateResSim(resLoadKw);
        });
      }

      const surgeInput = document.getElementById('resSurgeInput');
      if (surgeInput) {
        surgeInput.addEventListener('input', (e) => {
          resSurgeW = Math.max(0, Math.min(25000, Number(e.target.value) || 700));
          updateResSim(resLoadKw);
        });
      }

      const pvInput = document.getElementById('resPvInput');
      if (pvInput) {
        pvInput.addEventListener('input', (e) => {
          resPvWp = Math.max(0, Math.min(25000, Number(e.target.value) || 0));
          updateResSim(resLoadKw);
        });
      }

      const selfInput = document.getElementById('resSelfInput');
      if (selfInput) {
        selfInput.addEventListener('input', (e) => {
          resSelfW = Math.max(0, Math.min(500, Number(e.target.value) || 75));
          updateResSim(resLoadKw);
        });
      }

      const copyBtn = document.getElementById('resCopySummaryBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const text = buildSummaryText();
          const fb = document.getElementById('resCopyFeedback');
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
              if (fb) fb.textContent = 'Resumen copiado al portapapeles.';
            }).catch(() => {
              if (fb) fb.textContent = text;
            });
          } else if (fb) {
            fb.textContent = text;
          }
        });
      }

      document.querySelectorAll('.mode-btn').forEach((btn) => {
        if (!btn.dataset.mode) return;
        btn.addEventListener('click', () => {
          document.querySelectorAll('.mode-btn[data-mode]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderResMode(btn.dataset.mode);
        });
      });

      document.querySelectorAll('.com-op-btn').forEach((btn) => {
        btn.addEventListener('click', () => updateResOpMode(btn.dataset.op));
      });

      document.querySelectorAll('.add-sku').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = RES_PRODUCTS.find((p) => p.sku === btn.dataset.sku) || RES_PRODUCTS[0];
          if (typeof addToCart === 'function') {
            addToCart(item.sku, item.name, item.price, 1);
          }
        });
      });

      document.addEventListener('click', (e) => {
        const btn = e.target.closest('.add-res-kit-sku, [data-prod-sku]');
        if (!btn || typeof addToCart !== 'function') return;
        const sku = btn.dataset.sku || btn.dataset.prodSku;
        const kit = window.SOLARK_CATALOG?.getBySku?.(sku);
        if (kit && typeof kit.price === 'number') {
          addToCart(kit.sku, kit.title, kit.price, 1);
        }
      });

      document.querySelectorAll('.add-res-kit-sku').forEach((btn) => {
        btn.addEventListener('click', () => {
          const kit = RES_KITS[Number(btn.dataset.kitIndex)];
          if (kit && kit.rawPrice !== null && kit.sku && kit.name && typeof addToCart === 'function') {
            addToCart(kit.sku, kit.name, kit.rawPrice, 1);
          }
        });
      });

      updateResSim(resLoadKw);
      updateResOpMode(activeResOpMode);
      if (resFlowAnimId) cancelAnimationFrame(resFlowAnimId);
      resFlowAnimId = requestAnimationFrame(loopResCanvases);
    }
  });
})();
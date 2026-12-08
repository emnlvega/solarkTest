(function () {
  const IND_ITEM = {
    sku: 'BESS-GDMTH-300',
    name: 'Sistema BESS Industrial 300 kW (Alianza Grupo 6 x SolarK)',
    price: 3885000
  };

  const IMG_GARAGE = 'https://solarkpowerbank.manus.space/assets/imagenes/dyness-powerbrick-sc-garaje-oficial-20261029.webp';
  const IMG_AMBIENTE = 'https://d36hbw14aib5lz.cloudfront.net/310519664008793078/aTzwf3a4vrqNVx5S7ji4pf/ambiente-solar_fcf14cc8.webp?Expires=1796678934&Signature=L1gBZG9yjTKRtygPJgb-tfmKm4kRpo7cchf3ytWcC1q5Wt1oFV4MESGfF1tJeTA05udyTxOHFozWRhpqVNtwk~q-Xma-E-WS-Opw6F4wDTSOJ~7WCK-eC-DVDWfDAifOIlbX57RElw-wbW5pQM~a2g-W27Po-iONwVZLjFw8Iq2ny3n1yMg8nGN5GMY6iDnEsxajmwCodPWNnqrNsDwvMx5SkXv5IEgCOxdUwNJb9dX6btYRJfNkIcW1MKAWuIs~ytPV8HY9h6yNE8FkC3uv-Ue6tJZjXRIAoDBJJs0LEQNig4z2~Uaj2SJ-DRagdO42AhQUp-ZMcVnFY1-AnTDeww__&Key-Pair-Id=K321XI5W1LNKUL';

  const MEDIA_GALLERY = {
    'wall-10': {
      eyebrow: 'Opcion en muro',
      title: 'Kit 01 · SPE 6000 US + 2x HOPE 5.0L-B1',
      img: './imgs/kit_1.jpg',
      note: 'Aprox. 10 kWh utiles de referencia con dos modulos de montaje en muro. Configuracion base sujeta a validacion de cargas y protecciones en planta.'
    },
    'floor-14': {
      eyebrow: 'Opcion en piso',
      title: 'Kit 02 · SPE 6000 US + HOPE 14.3L-A1',
      img: './imgs/kit_2.jpg',
      note: 'Aprox. 13.3 kWh utiles antes de perdidas AC con base de ruedas. Sujeto a aprobacion tecnica en sitio.'
    },
    'dl5-5kwh': {
      eyebrow: 'Catalogo LFP',
      title: 'Dyness DL5.0F · 5.12 kWh LFP',
      img: './imgs/kit_3.jpg',
      note: 'Modulo de 51.2 V DC y 4.864 kWh utiles por unidad para uso interior. Disponibilidad y configuracion confirmadas al cotizar.'
    },
    'brick-16kwh': {
      eyebrow: 'Catalogo LFP',
      title: 'Dyness PowerBrick SC · 16.08 kWh LFP',
      img: './imgs/kit_4.jpg',
      note: 'Banco de 51.2 V DC y 15.272 kWh utiles con pantalla de estado. Escalamiento modular sujeto a validacion de corriente y protecciones en planta.'
    },
    'plant-bay': {
      eyebrow: 'Area electrica',
      title: 'Integracion limpia en cuarto tecnico o nave',
      img: IMG_GARAGE,
      note: 'Instalacion ordenada junto al tablero y centro de carga en cuarto tecnico o patio protegido. Dimensionada segun demanda real y continuidad critica.'
    }
  };

  let indExecRole = 'ceo';
  let indOpMode = 'charging';
  let indSeason = 'summer';
  let indTierIdx = 1;
  let indMediaKey = 'wall-10';
  let indEstLoadW = 4500;
  let indEstHours = 6;
  let indEstPvWp = 0;
  let indEstPsh = 5;
  let indEstSurgeW = 9000;
  let indEstReservePct = 5;
  let indEstEffPct = 90;
  let indEstIdleW = 75;
  let indAnimId = null;

  const SAVINGS_TIERS = [
    { label: '150 kW', savingsMxn: 37500, annualMxn: 450000, kwhMonth: 90000, note: 'Nave compacta o linea selectiva con respaldo en cargas clave.' },
    { label: '300 kW', savingsMxn: 72500, annualMxn: 870000, kwhMonth: 180000, note: 'Referencia base para nave de 10,000 m2 con recorte de picos y mejor costo por horario.' },
    { label: '600 kW', savingsMxn: 145000, annualMxn: 1740000, kwhMonth: 360000, note: 'Planta de mayor demanda con crecimiento modular de potencia.' },
    { label: '1,000+ kW', savingsMxn: 245000, annualMxn: 2940000, kwhMonth: 600000, note: 'Complejo o parque industrial con arquitectura multi-gabinete o contenedor.' }
  ];

  const SEASON_HOURS = {
    summer: Array.from({ length: 24 }, (_, h) => {
      if (h >= 14 && h <= 18) return { h, period: 'punta', load: 95, action: 'D', title: 'Descarga en horario caro' };
      if (h >= 0 && h <= 5) return { h, period: 'base', load: 78, action: 'C', title: 'Carga en horario economico' };
      return { h, period: 'intermedio', load: 56, action: '-', title: 'Operacion y vigilancia' };
    }),
    winter: Array.from({ length: 24 }, (_, h) => {
      if (h >= 18 && h <= 21) return { h, period: 'punta', load: 84, action: 'D', title: 'Descarga vespertina' };
      if (h >= 1 && h <= 5) return { h, period: 'base', load: 72, action: 'C', title: 'Carga nocturna' };
      return { h, period: 'intermedio', load: 52, action: '-', title: 'Operacion y vigilancia' };
    })
  };

  const OP_MODES = {
    charging: {
      label: 'CARGA',
      modeText: 'Carga en horario economico',
      desc: 'El banco almacena energia en ventanas de 3 a 5 horas desde la red o energia solar disponible, respetando los limites del banco, el inversor y el circuito.'
    },
    discharging: {
      label: 'DESCARGA',
      modeText: 'Respaldo y recorte de picos activo',
      desc: 'Las baterias entregan corriente estable hacia la planta y los circuitos criticos cuando sube la demanda o falla la red, cuidando arranques de equipo.'
    },
    standby: {
      label: 'ESPERA',
      modeText: 'Vigilancia y respuesta rapida',
      desc: 'El sistema supervisa la red de forma continua y entra en milisegundos mediante transferencia automatica cuando ocurre un corte o variacion.'
    }
  };

  const ROLE_COPY = {
    ceo: {
      badge: 'Direccion General · CEO',
      title: 'Menor costo operativo y mayor competitividad',
      text: 'Transforma un gasto electrico variable en costos mas previsibles para la planta, con el respaldo tecnico de la alianza SolarK x Grupo 6 en Tijuana y Baja California.'
    },
    ops: {
      badge: 'Operaciones · Continuidad',
      title: 'Menos paros de linea y mayor estabilidad',
      text: 'Respalda procesos y cargas criticas con carga en ventanas de 3 a 5 horas, energia regulada y entrada en milisegundos mediante transferencia automatica.'
    },
    cfo: {
      badge: 'Finanzas · CFO / Controller',
      title: 'Retorno claro y esquemas a la medida',
      text: 'Proyecta ahorros sobre el historial real de recibos CFE. Puedes evaluar compra directa (CAPEX), esquema financiado/PPA o financiamiento con fianza (70% de anticipo).'
    }
  };

  function resolveColorToken(tokenName, fallback) {
    const root = getComputedStyle(document.documentElement);
    const val = root.getPropertyValue(tokenName).trim();
    return val || fallback;
  }

  function formatMxn(val) {
    return Number(val).toLocaleString('es-MX', {
      minimumFractionDigits: val % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function drawFactoryStructure(ctx, fx, fy, fw, fh, isActiveLoad, accentColor, timeMs) {
    const bayH = fh * 0.68;
    const bayY = fy + fh - bayH;
    const sawtoothTopY = fy;
    const wallFill = resolveColorToken('--house-wall-fill', resolveColorToken('--bg-surface', '#121212'));
    const roofFill = resolveColorToken('--house-roof-fill', resolveColorToken('--bg-elevated', '#1c1c1c'));
    const doorFill = resolveColorToken('--house-door-fill', resolveColorToken('--bg-void', '#080808'));
    const doorStroke = resolveColorToken('--house-door-stroke', resolveColorToken('--border-strong', '#444444'));
    const goldBright = resolveColorToken('--gold-bright', resolveColorToken('--gold', '#f5b82e'));
    const gridTeal = resolveColorToken('--grid-teal', resolveColorToken('--gold', '#14b8a6'));
    const bgSurface = resolveColorToken('--bg-surface', resolveColorToken('--bg-void', '#121212'));

    const stackW = Math.max(6, fw * 0.12);
    const stackH = fh * 0.42;
    const stackX = fx + fw * 0.74;
    const stackY = sawtoothTopY - stackH * 0.55;

    ctx.fillStyle = roofFill;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.4;
    ctx.fillRect(stackX, stackY, stackW, stackH);
    ctx.strokeRect(stackX, stackY, stackW, stackH);

    if (isActiveLoad) {
      const puffAlpha = 0.25 + 0.15 * Math.sin(timeMs * 0.005);
      ctx.fillStyle = `color-mix(in srgb, ${gridTeal} ${Math.round(puffAlpha * 100)}%, transparent)`;
      ctx.beginPath();
      ctx.arc(stackX + stackW * 0.5, stackY - 6, Math.max(4, stackW * 0.55), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = wallFill;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.6;
    ctx.fillRect(fx, bayY, fw, bayH);
    ctx.strokeRect(fx, bayY, fw, bayH);

    const teeth = 2;
    const toothW = fw / teeth;
    ctx.fillStyle = roofFill;
    ctx.beginPath();
    ctx.moveTo(fx, bayY);
    for (let t = 0; t < teeth; t++) {
      const x0 = fx + t * toothW;
      const xMid = x0 + toothW * 0.72;
      const x1 = x0 + toothW;
      ctx.lineTo(xMid, sawtoothTopY);
      ctx.lineTo(x1, bayY);
    }
    ctx.lineTo(fx, bayY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const winW = fw * 0.16;
    const winH = bayH * 0.24;
    const winY = bayY + bayH * 0.18;
    const glow = isActiveLoad ? (0.35 + 0.25 * Math.sin(timeMs * 0.005)) : 0.08;

    [0.1, 0.32, 0.54].forEach((rx) => {
      const wx = fx + fw * rx;
      ctx.fillStyle = isActiveLoad
        ? `color-mix(in srgb, ${goldBright} ${Math.round(glow * 100)}%, transparent)`
        : `color-mix(in srgb, ${bgSurface} 75%, transparent)`;
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1;
      ctx.fillRect(wx, winY, winW, winH);
      ctx.strokeRect(wx, winY, winW, winH);
    });

    const bayDoorW = fw * 0.28;
    const bayDoorH = bayH * 0.42;
    const bayDoorX = fx + fw * 0.12;
    const bayDoorY = bayY + bayH - bayDoorH;
    ctx.fillStyle = doorFill;
    ctx.strokeStyle = doorStroke;
    ctx.fillRect(bayDoorX, bayDoorY, bayDoorW, bayDoorH);
    ctx.strokeRect(bayDoorX, bayDoorY, bayDoorW, bayDoorH);

    const slats = 4;
    for (let s = 1; s < slats; s++) {
      const sy = bayDoorY + (bayDoorH / slats) * s;
      ctx.beginPath();
      ctx.moveTo(bayDoorX, sy);
      ctx.lineTo(bayDoorX + bayDoorW, sy);
      ctx.stroke();
    }
  }

  function renderIndCycleCanvas(timeMs) {
    const canvas = document.getElementById('indCycleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 720;
    const h = canvas.clientHeight || 290;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const stateKey = indOpMode;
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
    const factoryAccentDischarge = resolveColorToken('--canvas-home-accent-discharge', goldBright);
    const factoryAccentDefault = resolveColorToken('--canvas-home-accent-default', gridTeal);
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

    const floorY = h * 0.73;
    const unitCount = 4;
    const unitW = isCompact ? Math.max(36, Math.min(52, w * 0.09)) : Math.min(84, w * 0.095);
    const unitH = isCompact ? Math.min(115, h * 0.42) : Math.min(165, h * 0.52);
    const gap = isCompact ? 6 : 14;
    const totalW = unitCount * unitW + (unitCount - 1) * gap;

    const factoryW = isCompact ? Math.max(58, Math.min(78, w * 0.15)) : Math.min(118, w * 0.135);
    const factoryH = isCompact ? Math.min(60, h * 0.22) : Math.min(86, h * 0.27);
    const factoryGap = isCompact ? 18 : 38;

    const startX = Math.max(24 + factoryW + factoryGap, Math.min(w - totalW - 20, coreX - totalW * 0.35));
    const topY = floorY - unitH;

    const chargeProgress = (timeMs * 0.00018) % 1;
    const socRatio = stateKey === 'discharging'
      ? Math.max(0.25, 0.85 - ((timeMs * 0.00004) % 0.55))
      : stateKey === 'charging'
        ? 0.22 + 0.76 * chargeProgress
        : 0.72;

    const busY = Math.max(18, topY - 22);
    const factoryX = Math.max(16, startX - factoryGap - factoryW);
    const factoryY = floorY - factoryH;
    const factoryAccent = stateKey === 'discharging' ? factoryAccentDischarge : factoryAccentDefault;
    const factoryLineY = factoryY + factoryH * 0.52;

    ctx.strokeStyle = factoryAccent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(factoryX + factoryW, factoryLineY);
    ctx.lineTo(startX, factoryLineY);
    ctx.stroke();

    if (flowDir !== 0) {
      const factoryPulsePos = flowDir < 0 ? (1 - phase) : phase;
      const factoryPulseX = (factoryX + factoryW) + factoryPulsePos * (startX - (factoryX + factoryW));
      ctx.fillStyle = stateKey === 'discharging' ? goldBright : gridTeal;
      ctx.fillRect(factoryPulseX - 6, factoryLineY - 2.5, 12, 5);
    }

    drawFactoryStructure(
      ctx,
      factoryX,
      factoryY,
      factoryW,
      factoryH,
      stateKey === 'discharging' || stateKey === 'standby',
      factoryAccent,
      timeMs
    );

    ctx.fillStyle = labelMuted;
    ctx.font = `600 ${isCompact ? '8.5px' : '10px'} ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText('PLANTA / NAVE', factoryX, floorY + 13);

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

    const busLeft = Math.max(12, factoryX + factoryW);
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

    const modeInfo = OP_MODES[stateKey] || OP_MODES.charging;
    ctx.fillStyle = labelMuted;
    ctx.font = `600 10px ${fontBody}`;
    ctx.textAlign = 'left';
    ctx.fillText(`CARGA: ${Math.round(socRatio * 100)}%`, railX, railY + 20);
    ctx.textAlign = 'right';
    ctx.fillStyle = stateKey === 'charging' ? gridTeal : goldBright;
    ctx.fillText(modeInfo.label, railX + railW, railY + 20);
    ctx.textAlign = 'left';
  }

  function loopIndCycleCanvas(now) {
    renderIndCycleCanvas(now || 0);
    if (!window.state || window.state.activeRoute === 'bess-industrial') {
      indAnimId = requestAnimationFrame(loopIndCycleCanvas);
    }
  }

  function updateOpMode(modeKey) {
    indOpMode = OP_MODES[modeKey] ? modeKey : 'charging';
    const info = OP_MODES[indOpMode];
    const titleEl = document.getElementById('indOpModeTitle');
    const descEl = document.getElementById('indOpModeDesc');
    if (titleEl) titleEl.textContent = info.modeText;
    if (descEl) descEl.textContent = info.desc;
    document.querySelectorAll('.com-op-btn[data-op]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.op === indOpMode);
    });
  }

  function updateExecRole(roleKey) {
    indExecRole = ROLE_COPY[roleKey] ? roleKey : 'ceo';
    const box = document.getElementById('indRoleCard');
    if (box) {
      const data = ROLE_COPY[indExecRole];
      box.innerHTML = `
        <span class="bess-tag-teal">${data.badge}</span>
        <h3 class="card-title-md">${data.title}</h3>
        <p class="bess-note">${data.text}</p>
      `;
    }
    document.querySelectorAll('.com-op-btn[data-role]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.role === indExecRole);
    });
  }

  function renderSeasonClock(seasonKey) {
    indSeason = SEASON_HOURS[seasonKey] ? seasonKey : 'summer';
    const track = document.getElementById('indSeasonTrack');
    if (!track) return;
    const rows = SEASON_HOURS[indSeason];
    track.innerHTML = rows.map((item) => {
      const hLabel = String(item.h).padStart(2, '0');
      const showHour = item.h % 3 === 0 ? `<span class="reloj-hour">${hLabel}h</span>` : '';
      const badge = item.action !== '-' ? `<span class="reloj-action">${item.action}</span>` : '';
      return `
        <div class="reloj-col" title="${hLabel}:00 · ${item.title}">
          <div class="reloj-bar-wrap">
            <div class="reloj-bar period-${item.period}" style="height: ${item.load}%;">
              ${badge}
            </div>
          </div>
          ${showHour}
        </div>
      `;
    }).join('');
    document.querySelectorAll('.season-btn[data-season]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.season === indSeason);
    });
  }

  function updateSavingsTier(idx) {
    const safeIdx = Math.max(0, Math.min(SAVINGS_TIERS.length - 1, Number(idx) || 0));
    indTierIdx = safeIdx;
    const tier = SAVINGS_TIERS[safeIdx];
    const numEl = document.getElementById('indCalcSavings');
    const annEl = document.getElementById('indCalcAnnual');
    const kwhEl = document.getElementById('indCalcKwh');
    const tagEl = document.getElementById('indCalcTag');
    const noteEl = document.getElementById('indCalcNote');
    const fillEl = document.getElementById('indTierMeterFill');

    if (numEl) {
      numEl.textContent = formatMxn(tier.savingsMxn);
      numEl.classList.remove('pulse');
      void numEl.offsetWidth;
      numEl.classList.add('pulse');
    }
    if (annEl) annEl.textContent = `Proyeccion anual referencial: $${formatMxn(tier.annualMxn)} MXN`;
    if (kwhEl) kwhEl.textContent = `Perfil estimado: ${formatMxn(tier.kwhMonth)} kWh/mes en planta`;
    if (tagEl) tagEl.textContent = tier.label;
    if (noteEl) noteEl.innerHTML = `<i class="fa-solid fa-circle-info"></i>${tier.note}`;
    if (fillEl) fillEl.style.width = `${((safeIdx + 1) / SAVINGS_TIERS.length) * 100}%`;

    document.querySelectorAll('.tier-btn[data-tier]').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.tier) === safeIdx);
    });
  }

  function splitMediaNote(note) {
    const parts = note.split('. ');
    const hasMultiple = parts.length > 1;
    return {
      main: hasMultiple ? parts.slice(0, -1).join('. ') + '.' : note,
      note: hasMultiple ? parts[parts.length - 1] : ''
    };
  }

  function updateMediaViewer(mediaKey) {
    indMediaKey = MEDIA_GALLERY[mediaKey] ? mediaKey : 'wall-10';
    const item = MEDIA_GALLERY[indMediaKey];
    const imgEl = document.getElementById('indViewerImg');
    const eyeEl = document.getElementById('indViewerEyebrow');
    const titleEl = document.getElementById('indViewerTitle');
    const detailEl = document.getElementById('indViewerDetail');
    const noteEl = document.getElementById('indViewerNote');

    if (imgEl) {
      imgEl.src = item.img;
      imgEl.alt = item.title;
    }
    if (eyeEl) eyeEl.textContent = item.eyebrow;
    if (titleEl) titleEl.textContent = item.title;

    const split = splitMediaNote(item.note);
    if (detailEl) detailEl.textContent = split.main;
    if (noteEl) {
      if (split.note) {
        noteEl.textContent = split.note;
        noteEl.style.display = '';
      } else {
        noteEl.textContent = '';
        noteEl.style.display = 'none';
      }
    }

    document.querySelectorAll('.viewer-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.viewer === indMediaKey);
    });
  }

  function computeEstimator() {
    const usableBaseKwh = 10;
    const reserveFactor = Math.max(0, Math.min(0.9, indEstReservePct / 100));
    const effFactor = Math.max(0.5, Math.min(1, indEstEffPct / 100));
    const netUsableKwh = +(usableBaseKwh * (1 - reserveFactor)).toFixed(2);
    const dcLoadW = indEstLoadW / effFactor;
    const totalDcW = dcLoadW + indEstIdleW;
    const estHours = totalDcW > 0 ? +((netUsableKwh * 1000) / totalDcW).toFixed(1) : 0;
    const dailyAcKwh = +((indEstLoadW * indEstHours) / 1000).toFixed(1);
    const dailyPvKwh = +(((indEstPvWp / 1000) * indEstPsh) * effFactor).toFixed(1);

    const dcAvailEl = document.getElementById('indEstDcAvail');
    const dcDemandEl = document.getElementById('indEstDcDemand');
    const hoursOutEl = document.getElementById('indEstHoursOut');
    const pvOutEl = document.getElementById('indEstPvOut');
    if (dcAvailEl) dcAvailEl.textContent = `${netUsableKwh} kWh`;
    if (dcDemandEl) dcDemandEl.textContent = `${Math.round(totalDcW)} W`;
    if (hoursOutEl) hoursOutEl.textContent = `${estHours} h`;
    if (pvOutEl) pvOutEl.textContent = `${dailyPvKwh} kWh/d (${dailyAcKwh} kWh uso)`;
  }

  function syncEstimatorInputs() {
    const pairs = [
      ['load', indEstLoadW],
      ['hours', indEstHours],
      ['pv', indEstPvWp],
      ['psh', indEstPsh],
      ['surge', indEstSurgeW],
      ['reserve', indEstReservePct],
      ['eff', indEstEffPct],
      ['idle', indEstIdleW]
    ];
    pairs.forEach(([key, val]) => {
      const rangeEl = document.querySelector(`.est-range[data-est="${key}"]`);
      const numEl = document.querySelector(`.est-num[data-est="${key}"]`);
      if (rangeEl) rangeEl.value = val;
      if (numEl) numEl.value = val;
    });
    computeEstimator();
  }

  function applyEstimatorPreset(presetKey) {
    if (presetKey === 'cedis') {
      indEstLoadW = 4500;
      indEstHours = 6;
      indEstPvWp = 0;
      indEstPsh = 5;
      indEstSurgeW = 9000;
    } else if (presetKey === 'cold') {
      indEstLoadW = 2800;
      indEstHours = 8;
      indEstPvWp = 6000;
      indEstPsh = 5;
      indEstSurgeW = 6500;
    } else {
      indEstLoadW = 1200;
      indEstHours = 10;
      indEstPvWp = 4000;
      indEstPsh = 5;
      indEstSurgeW = 2800;
    }
    syncEstimatorInputs();
  }

  function buildEstimatorSummary() {
    return [
      `Estimacion orientativa Industrial: carga ${indEstLoadW} W, ${indEstHours} h/dia, solar ${indEstPvWp} Wp (${indEstPsh} h sol pico), arranque ${indEstSurgeW} W.`,
      `Parametros: reserva ${indEstReservePct}%, eficiencia ${indEstEffPct}%, autoconsumo ${indEstIdleW} W DC. Sujeto a levantamiento tecnico y revision de facturacion en Tijuana y Baja California.`
    ].join(' ');
  }

  function renderIndustrialKitsGrid() {
    const icons = ['fa-bolt', 'fa-battery-full', 'fa-plug', 'fa-industry', 'fa-layer-group', 'fa-microchip', 'fa-file-contract'];
    const catalog = window.SOLARK_CATALOG && typeof window.SOLARK_CATALOG.getKits === 'function'
      ? window.SOLARK_CATALOG.getKits()
      : [];

    if (!catalog.length && typeof window.SOLARK_CATALOG?.load === 'function') {
      window.SOLARK_CATALOG.load().then(() => {
        const grid = document.querySelector('.band-light .hw-grid');
        if (grid) grid.innerHTML = renderIndustrialKitsGrid();
      });
    }

    return catalog.map((kit, idx) => {
      const priceText = kit.priceLabel || (typeof kit.price === 'number' ? `$${formatMxn(kit.price)} MXN` : 'POR COTIZAR');
      const actionHtml = typeof kit.price === 'number'
        ? `<button type="button" class="btn-primary add-kit-sku" data-sku="${kit.sku}"><i class="fa-solid fa-cart-plus"></i><span>Agregar kit</span></button>`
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
            <ul class="hw-specs hw-specs-light">
              ${(kit.specs || []).map((s) => `<li class="hw-spec-light">${s.k}: ${s.v}</li>`).join('')}
            </ul>
            <div class="cat-note">
              ${actionHtml}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  registerPage('bess-industrial', {
    render() {
      return `
        <section class="monumental-hero bess-sub-hero">
          <img
            src="https://images.pexels.com/photos/8246483/pexels-photo-8246483.jpeg"
            alt="Planta y nave industrial en operacion continua con respaldo energetico"
            class="bess-sub-hero-img"
          >
          <div class="bess-sub-hero-overlay bess-overlay-light"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">Controla el costo y respalda tu planta</h1>
                <p class="hero-subtitle">
                  Un BESS (sistema de almacenamiento de energia con baterias) guarda energia en momentos convenientes para reducir picos de demanda en tu recibo y mantener operando tus cargas criticas cuando falla la red. En SolarK x Grupo 6 dimensionamos tu planta en Tijuana y Baja California y escalamos por etapas hasta cubrir el 100% de tus cargas criticas.
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-primary add-sku">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar BESS 300 kW</span>
                  </button>
                  <a href="#cotizar" data-route="cotizar" class="btn-secondary">
                    <i class="fa-solid fa-file-invoice-dollar"></i>
                    <span>Enviar 12 meses CFE</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-light">
          <div class="container">
            <div class="head">
              <span class="kicker">En simple · Beneficio directo</span>
              <h2 class="title">¿Qué es un BESS y qué gano en casa y en planta?</h2>
              <p class="lead">
                Piensa en un BESS como un banco de baterías de alta seguridad que almacena energía cuando conviene y la entrega cuando la necesitas. Tanto en casa como en una nave o planta, evita paros costosos y da mayor control sobre el gasto eléctrico.
              </p>
            </div>

            <div class="dual-grid" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));">
              <article class="dual-card">
                <span class="dual-label">Beneficio 01 · Continuidad</span>
                <h3><i class="fa-solid fa-shield-halved"></i>La operación no se detiene</h3>
                <p>
                  En casa protege refrigerador, iluminación, Wi-Fi y seguridad; en planta respalda líneas críticas, controles y procesos clave ante cortes o caídas de tensión.
                </p>
              </article>
              <article class="dual-card is-primary">
                <span class="dual-label">Beneficio 02 · Ahorro y solar</span>
                <h3><i class="fa-solid fa-solar-panel"></i>Menor factura y uso solar inteligente</h3>
                <p>
                  En tarifa industrial ayuda a recortar picos de demanda y aprovechar horarios más favorables, con o sin paneles solares. Si integras solar, almacenas excedentes para usarlos cuando convenga.
                </p>
              </article>
              <article class="dual-card">
                <span class="dual-label">Beneficio 03 · Crecimiento gradual</span>
                <h3><i class="fa-solid fa-layer-group"></i>Empieza por lo crítico y escala</h3>
                <p>
                  No necesitas sobredimensionar desde el primer día: defines tus circuitos prioritarios, validas el espacio y amplías potencia o capacidad conforme crece tu operación.
                </p>
              </article>
            </div>

            <p class="bess-note" style="margin-top:1.25rem;">
              <strong>kW vs kWh, en simple:</strong> los <strong>kW</strong> definen qué puede encenderse a la vez y cuánta potencia puede entregarse al mismo tiempo (arranques de motores, bombas, compresores, cargas simultáneas y corriente de batería). Los <strong>kWh</strong> definen cuánta energía acumulada hay y cuánto tiempo dura el respaldo. Agregar baterías suma horas y kWh, no sube por sí solo los kW del inversor.
            </p>
          </div>
        </section>

        <section class="band band-void">
          <div class="container">
            <div class="head is-split">
              <div>
                <span class="kicker">Operacion diaria · Planta y red</span>
                <h2 class="title">Como opera tu BESS en planta</h2>
                <p class="lead">
                  Cada sistema se dimensiona segun las cargas reales y criticas de tu nave, cuarto electrico o patio tecnico. El banco alterna entre carga, descarga y espera de forma automatica.
                </p>
              </div>
            </div>

            <div class="op-stage">
              <div class="canvas-wrap">
                <canvas id="indCycleCanvas" class="op-canvas"></canvas>
              </div>
              <div class="op-controls">
                <div>
                  <div class="com-op-group" role="group" aria-label="Estado operativo del BESS">
                    <button type="button" class="com-op-btn active" data-op="charging">CARGA</button>
                    <button type="button" class="com-op-btn" data-op="discharging">DESCARGA</button>
                    <button type="button" class="com-op-btn" data-op="standby">ESPERA</button>
                  </div>
                </div>
                <div>
                  <div class="op-status" id="indOpModeTitle">Carga en horario economico</div>
                  <p class="bess-note" id="indOpModeDesc" style="margin-top: 0.5rem;">
                    El banco almacena energia en ventanas de 3 a 5 horas desde la red o energia solar disponible, respetando los limites del banco, el inversor y el circuito.
                  </p>
                </div>
              </div>
            </div>

            <div class="cycle-track" style="margin-top: 1.75rem;">
              <div class="cycle-step">
                <div class="cycle-marker">
                  <span class="cycle-num">01</span>
                  <i class="fa-solid fa-bolt"></i>
                  <span class="cycle-phase">Respuesta inmediata</span>
                </div>
                <h3>Respaldo y recorte de picos</h3>
                <p>Apoya picos de demanda, protege equipos sensibles y reduce cargos en GDMTH (Gran Demanda en Media Tension Horaria) desde el primer dia.</p>
                <div class="cycle-stat">
                  <span>ms</span>
                  <small>transferencia automatica y soporte continuo</small>
                </div>
              </div>

              <div class="cycle-step">
                <div class="cycle-marker">
                  <span class="cycle-num">02</span>
                  <i class="fa-solid fa-layer-group"></i>
                  <span class="cycle-phase">A la medida</span>
                </div>
                <h3>Ajustado a turnos y arranques</h3>
                <p>Considera horarios de produccion, picos de arranque de motores, compresores o bombas y espacio disponible en cuarto tecnico o patio.</p>
                <div class="cycle-stat">
                  <span>100%</span>
                  <small>enfoque en cargas criticas reales</small>
                </div>
              </div>

              <div class="cycle-step">
                <div class="cycle-marker">
                  <span class="cycle-num">03</span>
                  <i class="fa-solid fa-arrows-up-to-line"></i>
                  <span class="cycle-phase">Escalable</span>
                </div>
                <h3>Crecimiento modular por etapas</h3>
                <p>Permite ampliar energia y potencia conforme evoluciona la planta o se integra energia solar, manteniendo protecciones claras.</p>
                <div class="cycle-stat">
                  <span>3–5h</span>
                  <small>ventanas de carga de referencia</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-light">
          <div class="container">
            <div class="head is-split">
              <div>
                <span class="kicker">Contexto regional y retorno</span>
                <h2 class="title">Baja California y caso ilustrativo: nave de 10,000 m2</h2>
                <p class="lead">
                  Baja California ha operado como sistema electrico aislado con interconexion hacia Estados Unidos, con su primera linea de enlace al resto del sistema nacional iniciando operacion en 2026. Un BESS propio ayuda a estabilizar la operacion y recortar cargos en GDMTH.
                </p>
              </div>
            </div>

            <div class="photo-banner is-single" style="grid-template-columns: 1fr;">
              <div class="photo-box">
                <img
                  src="${IMG_GARAGE}"
                  alt="Operacion continua de maquinaria y cargas con respaldo energetico"
                >
                <div class="photo-label">
                  <strong>Arbitraje horario + Peak Shaving</strong>
                  <span>≈ $70,000–$75,000 MXN/mes ref.</span>
                </div>
              </div>
            </div>

            <div class="grid-2">
              <div class="card-teal">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Impacto por perfil industrial</h3>
                  <span class="bess-tag-teal">Red BC · GDMTH</span>
                </div>
                <p class="bess-note">
                  Un sistema BESS bien dimensionado respalda la carga industrial definida, incluidas lineas de produccion y circuitos criticos. Para refrigeracion sanitaria o de conservacion critica, el respaldo no sustituye el monitoreo de temperatura ni los protocolos operativos de calidad.
                </p>
                <table class="bess-table">
                  <thead>
                    <tr>
                      <th>Perfil industrial</th>
                      <th>Riesgo compartido</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Propietarios de parques</td>
                      <td>El consumo en horas punta eleva la factura consolidada y afecta la competitividad</td>
                    </tr>
                    <tr>
                      <td>Arrendadores de naves</td>
                      <td>Caidas de tension y paros generan friccion operativa y riesgo contractual</td>
                    </tr>
                    <tr>
                      <td>Maquiladoras</td>
                      <td>Cargos por demanda, factor de potencia y energia en horarios de mayor costo</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="card-gold">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Caso ilustrativo: nave de 10,000 m2</h3>
                  <span class="bess-tag-gold">Modelo parametrico</span>
                </div>
                <table class="bess-table">
                  <thead>
                    <tr>
                      <th>Parametro / Concepto</th>
                      <th class="num">Referencia</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Demanda contratada / operacion</td>
                      <td class="num">900–1,100 kVA / 500–650 kW</td>
                    </tr>
                    <tr>
                      <td>Consumo estimado / Recibo CFE</td>
                      <td class="num">180,000 kWh / ≈ $358,000 MXN</td>
                    </tr>
                    <tr>
                      <td>BESS 300 kW ($700 USD/kW · $18.50)</td>
                      <td class="num">$210,000 USD / ≈ $3,885,000 MXN</td>
                    </tr>
                    <tr>
                      <td>Ahorro estimado (arbitraje + picos + distribucion)</td>
                      <td class="num">≈ $70,000–$75,000 MXN/mes</td>
                    </tr>
                    <tr class="highlight-row">
                      <td>Recuperacion simple estimada</td>
                      <td class="num">≈ 54 meses (≈ 4.5 anos)</td>
                    </tr>
                  </tbody>
                </table>
                <p class="bess-note">
                  Esquemas disponibles: compra directa (CAPEX), PPA (esquema financiado sin inversion inicial) o financiamiento directo con fianza (70% de anticipo). En verano aplica horario punta de 14:00 a 18:00 y en invierno se ajusta al perfil local.
                </p>
              </div>
            </div>

            <div class="matrix-3" style="margin-top: 1.5rem;">
              <div class="matrix-cell">
                <span class="kicker">Potencia · Etapas · Solar</span>
                <div class="matrix-metric">kW vs kWh y escalamiento</div>
                <ul class="matrix-list">
                  <li>Los kW definen potencia continua y picos de arranque de motores, bombas o compresores; la entrega real depende del BMS (sistema de gestion de bateria), fase, temperatura, perdidas y autoconsumo.</li>
                  <li>Al escalar con gabinetes o contenedores (como DH200F 215 kWh, DH200Y 232 kWh o DH800Y 836 kWh, sujetos a cotizacion y validacion), sumar baterias amplia la energia (kWh), no los kW del inversor. Los paneles recomendados no estan incluidos, no se inyecta a la red por cuenta propia y el monitoreo remoto requiere conectividad.</li>
                </ul>
              </div>

              <div class="matrix-cell">
                <span class="kicker">Solar + operacion en isla</span>
                <div class="matrix-metric">Aislamiento y circuitos criticos</div>
                <ul class="matrix-list">
                  <li>El EMS (sistema de gestion de energia) coordina cada 15 minutos el uso de energia, carga de baterias o gestion de excedentes segun el contrato vigente, sin depender de promesas de electricidad gratuita.</li>
                  <li>Ante un corte de red, la transferencia aisla el sistema de la acometida para alimentar unicamente los circuitos criticos definidos; con solar y modo isla habilitado, los paneles apoyan cargas y recargan el banco segun condiciones reales.</li>
                </ul>
              </div>

              <div class="matrix-cell">
                <span class="kicker kicker-gold">Revision en sitio</span>
                <div class="matrix-metric">01 Distancia · 02 Circuitos · 03 Conexion · 04 Solar</div>
                <ul class="matrix-list">
                  <li>Se revisan acometidas 127 V y/o 220 V (frente a 120/240 V ref. US), fases, familia de breakers, conductores, neutro, puesta a tierra y selector o bypass manual I–0–II (red, apagado y banco). El selector sirve para aislamiento o mantenimiento y no sustituye a un ATS (transferencia automatica) por si solo; no se permiten fuentes en paralelo ni puentes indebidos.</li>
                  <li>En la visita se evaluan 01 Distancia, 02 Circuitos (que entra, que arranca junto y que queda fuera), 03 Conexion y 04 Solar (paneles, estructura, orientacion, cableado y sombras) antes de cotizar por separado.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-elevated">
          <div class="container">
            <div class="head is-split">
              <div>
                <span class="kicker kicker-gold">Perfil horario de 24 horas</span>
                <h2 class="title">Ventanas de carga y descarga en planta</h2>
                <p class="lead">
                  Alterna entre verano e invierno para ver como se distribuyen las horas base, intermedias y de punta a lo largo del dia.
                </p>
              </div>
              <div class="season-toggle" role="group" aria-label="Temporada operativa">
                <button type="button" class="season-btn active" data-season="summer">Verano</button>
                <button type="button" class="season-btn" data-season="winter">Invierno</button>
              </div>
            </div>

            <div class="chart-card">
              <p class="chart-note">
                Referencia visual de 24 horas. El ajuste final se realiza con la curva de demanda de 15 minutos, carga maxima y condiciones electricas de cada planta.
              </p>
              <div class="chart-legend">
                <span><i class="is-base"></i>Base / carga</span>
                <span><i class="is-mid"></i>Intermedio</span>
                <span><i class="is-punta"></i>Punta / descarga</span>
              </div>
              <div class="chart-wrapper">
                <div class="reloj-track" id="indSeasonTrack"></div>
              </div>
              <div class="chart-actions">
                <div><strong>C</strong> Carga en ventana economica</div>
                <div><strong>D</strong> Descarga / recorte de picos</div>
                <div><strong>-</strong> Operacion y vigilancia</div>
              </div>
            </div>

            <div class="calc-dashboard" style="margin-top: 2rem;">
              <div class="calc-hero">
                <span class="calc-label">Ahorro mensual estimado · Referencia</span>
                <div class="calc-number-row">
                  <span class="calc-currency">$</span>
                  <span class="calc-number" id="indCalcSavings">72,500</span>
                  <span class="calc-per">MXN / mes</span>
                </div>
                <div class="calc-annual" id="indCalcAnnual">Proyeccion anual referencial: $870,000 MXN</div>
                <div class="calc-kwh" id="indCalcKwh">Perfil estimado: 180,000 kWh/mes en planta</div>
              </div>

              <div class="calc-control">
                <div class="calc-control-head">
                  <span>Escala de potencia industrial</span>
                  <span class="calc-tag" id="indCalcTag">300 kW</span>
                </div>
                <div class="tier-buttons" role="group" aria-label="Escala de potencia">
                  <button type="button" class="tier-btn" data-tier="0">150 kW</button>
                  <button type="button" class="tier-btn active" data-tier="1">300 kW</button>
                  <button type="button" class="tier-btn" data-tier="2">600 kW</button>
                  <button type="button" class="tier-btn" data-tier="3">1,000+ kW</button>
                </div>
                <div class="tier-meter">
                  <div class="tier-meter-fill" id="indTierMeterFill" style="width: 50%;"></div>
                </div>
                <p class="calc-readout" id="indCalcNote">
                  <i class="fa-solid fa-circle-info"></i>Referencia base para nave de 10,000 m2 con recorte de picos y mejor costo por horario.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-teal">
          <div class="container">
            <div class="head">
              <span class="kicker">Arquitectura trifasica C&amp;I</span>
              <h2 class="title">Growatt WIT Serie HU y bancos Dyness</h2>
              <p class="lead">
                Soluciones modulares desde gabinetes integrados hasta sistemas contenerizados con quimica LFP (litio-ferrofosfato), respaldados por gestion inteligente y monitoreo sujeto a conectividad.
              </p>
            </div>

            <div class="hw-grid">
              <div class="hw-item">
                <div class="hw-media">
                  <img
                    src="./imgs/kit_1.jpg"
                    alt="Electronica de potencia y conversion trifasica"
                  >
                </div>
                <div class="hw-body">
                  <span class="bess-tag-teal">PCS Trifasico</span>
                  <h3>Growatt WIT Serie HU</h3>
                  <p class="bess-note">
                    PCS (inversor trifasico): opciones de 50, 63, 75 y 100 kW, conexion en paralelo hasta 300 kW, soporte de desbalance trifasico, respaldo continuo, arranque en negro, hasta 98.2% de eficiencia y proteccion IP66.
                  </p>
                </div>
              </div>

              <div class="hw-item">
                <div class="hw-media">
                  <img
                    src="./imgs/kit_2.jpg"
                    alt="Gabinetes modulares de almacenamiento energetico LFP"
                  >
                </div>
                <div class="hw-body">
                  <span class="bess-tag-teal">Gabinetes All-in-One</span>
                  <h3>Dyness DH200F / DH200Y</h3>
                  <p class="bess-note">
                    DH200F: 100 kW / 215 kWh (enfriamiento por aire). DH200Y: 100 kW / 232 kWh (enfriamiento liquido, escalable hasta 10 gabinetes / 2.3 MWh). Trifasico 400 V AC con baterias LFP.
                  </p>
                </div>
              </div>

              <div class="hw-item">
                <div class="hw-media">
                  <img
                    src="./imgs/kit_5.jpg"
                    alt="Sistemas contenerizados de alta capacidad para parques y plantas"
                  >
                </div>
                <div class="hw-body">
                  <span class="bess-tag-teal">Contenedor</span>
                  <h3>Dyness DH800Y</h3>
                  <p class="bess-note">
                    420 kW / 836 kWh por unidad, escalable hasta 4.2 MW / 16.7 MWh en contenedor de 10, 20 o 40 pies para plantas y parques de alta demanda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-light">
          <div class="container">
            <div class="head">
              <span class="kicker">Kits y configuraciones · Growatt + HOPE / Dyness</span>
              <h2 class="title">Opciones adaptables a las cargas de tu planta</h2>
              <p class="lead">
                Cada configuracion parte de equipos compatibles y se ajusta a tus cargas criticas, espacio disponible y meta de respaldo. Precio, disponibilidad y compatibilidad se confirman al cotizar; paneles, instalacion, obra y materiales se cotizan por separado.
              </p>
            </div>

            <div class="hw-grid">
              ${renderIndustrialKitsGrid()}
            </div>
          </div>
        </section>

        <section class="band band-elevated">
          <div class="container">
            <div class="head">
              <span class="kicker kicker-gold">Estimador educativo · Referencia orientativa</span>
              <h2 class="title">Simula horas orientativas y supuestos de carga</h2>
              <p class="lead">
                Calculo orientativo sobre un modulo base de 10 kWh utiles como referencia educativa (no sustituye el estudio de carga de tu planta, que puede requerir cientos de kWh a MWh). Ajusta variables para explorar escenarios antes de la visita tecnica.
              </p>
            </div>

            <div class="est-grid">
              <div class="card-neutral">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Perfiles y variables de carga</h3>
                  <span class="bess-tag-teal">Supuestos editables</span>
                </div>
                <div class="com-op-group" role="group" aria-label="Perfil de carga">
                  <button type="button" class="com-op-btn preset-btn active" data-preset="cedis">Cargas criticas</button>
                  <button type="button" class="com-op-btn preset-btn" data-preset="cold">Refrigeracion / PV</button>
                  <button type="button" class="com-op-btn preset-btn" data-preset="comms">Control / Red</button>
                </div>

                <div class="slider-row">
                  <div class="slider-top">
                    <label for="indLoadRange">Carga promedio (W)</label>
                    <span>50 W – 12,000 W</span>
                  </div>
                  <div class="slider-inputs">
                    <input id="indLoadRange" type="range" min="50" max="12000" step="50" class="est-range" data-est="load">
                    <input type="number" min="50" max="12000" step="50" class="num-input est-num" data-est="load">
                  </div>
                </div>

                <div class="slider-row">
                  <div class="slider-top">
                    <label for="indHoursRange">Horas de uso por dia (h/dia)</label>
                    <span>1 h – 24 h</span>
                  </div>
                  <div class="slider-inputs">
                    <input id="indHoursRange" type="range" min="1" max="24" step="1" class="est-range" data-est="hours">
                    <input type="number" min="1" max="24" step="1" class="num-input est-num" data-est="hours">
                  </div>
                </div>

                <div class="slider-row">
                  <div class="slider-top">
                    <label for="indPvRange">Paneles conectados (Wp)</label>
                    <span>0 W – 18,000 Wp</span>
                  </div>
                  <div class="slider-inputs">
                    <input id="indPvRange" type="range" min="0" max="18000" step="250" class="est-range" data-est="pv">
                    <input type="number" min="0" max="18000" step="250" class="num-input est-num" data-est="pv">
                  </div>
                </div>

                <div class="slider-row">
                  <div class="slider-top">
                    <label for="indPshRange">Horas solares pico al dia (h)</label>
                    <span>1 h – 8 h</span>
                  </div>
                  <div class="slider-inputs">
                    <input id="indPshRange" type="range" min="1" max="8" step="0.5" class="est-range" data-est="psh">
                    <input type="number" min="1" max="8" step="0.5" class="num-input est-num" data-est="psh">
                  </div>
                </div>

                <div class="slider-row">
                  <div class="slider-top">
                    <label for="indSurgeRange">Pico de arranque estimado (W)</label>
                    <span>0 W – 20,000 W</span>
                  </div>
                  <div class="slider-inputs">
                    <input id="indSurgeRange" type="range" min="0" max="20000" step="100" class="est-range" data-est="surge">
                    <input type="number" min="0" max="20000" step="100" class="num-input est-num" data-est="surge">
                  </div>
                </div>

                <div class="grid-2">
                  <div class="slider-row">
                    <label for="indResNum">Reserva adicional (%)</label>
                    <input id="indResNum" type="number" min="0" max="60" step="1" class="num-input est-num" data-est="reserve">
                  </div>
                  <div class="slider-row">
                    <label for="indEffNum">Eficiencia AC (%)</label>
                    <input id="indEffNum" type="number" min="70" max="98" step="1" class="num-input est-num" data-est="eff">
                  </div>
                </div>

                <div class="slider-row">
                  <label for="indIdleNum">Autoconsumo supuesto (W DC · electronica de potencia)</label>
                  <input id="indIdleNum" type="number" min="0" max="500" step="5" class="num-input est-num" data-est="idle">
                </div>
              </div>

              <div class="card-teal">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Escenario matematico orientativo</h3>
                  <span class="bess-tag-teal">Supuestos editables</span>
                </div>
                <div class="est-metrics">
                  <div class="est-kpi">
                    <span class="bess-note">Autonomia orientativa</span>
                    <strong id="indEstHoursOut">0 h</strong>
                  </div>
                  <div class="est-kpi">
                    <span class="bess-note">DC tras reserva</span>
                    <strong id="indEstDcAvail">9.5 kWh</strong>
                  </div>
                  <div class="est-kpi">
                    <span class="bess-note">Demanda DC supuesta</span>
                    <strong id="indEstDcDemand">5075 W</strong>
                  </div>
                  <div class="est-kpi">
                    <span class="bess-note">Solar / uso diario</span>
                    <strong id="indEstPvOut">0 kWh/d</strong>
                  </div>
                </div>
                <p class="bess-note">
                  Calculo referencial sin medicion en sitio; no considera clima hora a hora, sombras ni recarga simultanea. El dimensionamiento final se valida con tus recibos y visita tecnica.
                </p>
                <div class="hero-cta-row">
                  <button type="button" class="btn-secondary" id="indCopySummaryBtn">
                    <i class="fa-regular fa-copy"></i>
                    <span>Copiar resumen</span>
                  </button>
                  <a href="https://wa.me/526643623051" target="_blank" rel="noopener noreferrer" class="btn-primary" id="indWaSummaryLink">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>Revisar en WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-light">
          <div class="container">
            <div class="grid-2">
              <div class="card-teal">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Enfoque por rol directivo</h3>
                  <span class="bess-tag-teal">Direccion · Planta · Finanzas</span>
                </div>
                <div class="com-op-group" role="group" aria-label="Rol ejecutivo">
                  <button type="button" class="com-op-btn active" data-role="ceo">CEO</button>
                  <button type="button" class="com-op-btn" data-role="ops">Operaciones</button>
                  <button type="button" class="com-op-btn" data-role="cfo">CFO</button>
                </div>
                <div class="role-panel" id="indRoleCard"></div>
              </div>

              <div class="card-neutral">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Ruta de implementacion</h3>
                  <span class="bess-tag-teal">Grupo 6 x SolarK</span>
                </div>
                <ol class="bess-step-list">
                  <li>
                    <span class="bess-step-num">01</span>
                    <span><strong>Diagnostico y medicion:</strong> revisamos 12 meses de recibos CFE, perfil de carga y condiciones electricas reales antes de definir potencia y capacidad.</span>
                  </li>
                  <li>
                    <span class="bess-step-num">02</span>
                    <span><strong>Arquitectura a la medida:</strong> seleccionamos inversores, bancos LFP y protecciones acordes a lo que tu planta necesita hoy, validando compatibilidad, arranques y espacio.</span>
                  </li>
                  <li>
                    <span class="bess-step-num">03</span>
                    <span><strong>Propuesta y escalamiento:</strong> presentamos opciones de inversion y retorno con condiciones claras en cotizacion y poliza. Contacto: Ricardo Lara Ferreiro · +52 664 362 3051 · rlara@constructorag6.com.</span>
                  </li>
                </ol>
              </div>
            </div>

            <div class="dual-grid" style="margin-top: 1.5rem;">
              <div class="dual-card is-primary">
                <span class="dual-label">Hardware + Ingenieria</span>
                <h3><i class="fa-solid fa-industry"></i>Equipo a la medida de la planta</h3>
                <p>Configuramos bancos LFP y conversion trifasica segun las cargas reales de operacion, arranques y espacio disponible en nave o area tecnica.</p>
              </div>
              <div class="dual-card">
                <span class="dual-label">Acompanamiento tecnico</span>
                <h3><i class="fa-solid fa-shield-halved"></i>Levantamiento, puesta en marcha y soporte</h3>
                <p>Validacion en sitio, protecciones, puesta en servicio y seguimiento respaldado por la alianza Grupo 6 x SolarK en Tijuana y Baja California.</p>
              </div>
            </div>

            <div class="dual-benefits">
              <div><strong><i class="fa-solid fa-sliders"></i>Dimensionamiento real</strong>Sin paquetes impuestos; cada etapa responde a cargas medidas y criticidad.</div>
              <div><strong><i class="fa-solid fa-arrows-rotate"></i>Escalamiento continuo</strong>Capacidad ampliable conforme evolucionan los turnos, maquinas o metas de respaldo.</div>
              <div><strong><i class="fa-solid fa-file-contract"></i>Esquemas flexibles</strong>Evaluacion financiera alineada a CAPEX, PPA o financiamiento con fianza.</div>
            </div>

            <div class="sector-chips">
              <div class="sector-chip"><strong>Manufactura</strong>Lineas continuas, prensas, inyeccion y control de calidad.</div>
              <div class="sector-chip"><strong>Logistica y CEDIS</strong>Operacion de patios, maniobras, iluminacion y cargas criticas.</div>
              <div class="sector-chip"><strong>Cadena de frio</strong>Soporte de compresores y respaldo de continuidad operativa.</div>
              <div class="sector-chip"><strong>Parques industriales</strong>Estabilidad de demanda consolidada y respaldo de infraestructura.</div>
              <div class="sector-chip"><strong>Naves en renta</strong>Valor agregado operativo y reduccion de riesgo por paros.</div>
            </div>
          </div>
        </section>

        <section class="band band-void">
          <div class="container">
            <div class="head is-split">
              <div>
                <span class="kicker kicker-gold">Preguntas frecuentes · Guia previa</span>
                <h2 class="title">Lo que conviene saber antes de cotizar</h2>
                <p class="lead">
                  Estos puntos aclaran las dudas mas habituales antes de dimensionar o solicitar una propuesta para tu planta o vivienda.
                </p>
              </div>
            </div>

            <div class="grid-2 faq-mobile-grid">
              <article class="card-teal faq-mobile-card">
                <div class="bess-panel-header">
                  <span class="bess-tag-teal">01 · Autonomia</span>
                  <i class="fa-solid fa-clock"></i>
                </div>
                <h3 class="card-title-md">Cuantas horas de respaldo o cobertura tendre?</h3>
                <p class="bess-note">
                  Depende de la carga promedio, los picos de arranque, la energia util del banco (kWh) y el apoyo solar. El simulador ofrece una referencia inicial; la cifra exacta se determina con el diagnostico y la medicion de carga.
                </p>
              </article>

              <article class="card-gold faq-mobile-card">
                <div class="bess-panel-header">
                  <span class="bess-tag-gold">02 · Energia solar</span>
                  <i class="fa-solid fa-solar-panel"></i>
                </div>
                <h3 class="card-title-md">Necesito paneles solares para empezar?</h3>
                <p class="bess-note">
                  No. El sistema puede operar con la red y sumar paneles despues si el equipo y el diseno lo permiten, o integrarse desde el inicio para apoyar cargas diurnas y recarga.
                </p>
              </article>

              <article class="card-gold faq-mobile-card">
                <div class="bess-panel-header">
                  <span class="bess-tag-gold">03 · Cobertura</span>
                  <i class="fa-solid fa-plug-circle-check"></i>
                </div>
                <h3 class="card-title-md">Entra toda la instalacion al respaldo?</h3>
                <p class="bess-note">
                  No necesariamente. Se definen los circuitos criticos prioritarios segun la potencia y capacidad del sistema; el resto permanece en su acometida o tablero correspondiente.
                </p>
              </article>

              <article class="card-teal faq-mobile-card">
                <div class="bess-panel-header">
                  <span class="bess-tag-teal">04 · Tarifas CFE</span>
                  <i class="fa-solid fa-chart-line"></i>
                </div>
                <h3 class="card-title-md">Como funciona el ahorro por horarios?</h3>
                <p class="bess-note">
                  En tarifas industriales con estructura horaria (como GDMTH), cargar en ventanas mas favorables y descargar en horas punta o picos de demanda ayuda a reducir cargos. En tarifas domesticas no aplica un esquema de arbitraje horario como en media tension.
                </p>
              </article>

              <article class="card-teal faq-mobile-card">
                <div class="bess-panel-header">
                  <span class="bess-tag-teal">05 · Proteccion</span>
                  <i class="fa-solid fa-shield-halved"></i>
                </div>
                <h3 class="card-title-md">Que es un ATS y como se maneja el aislamiento?</h3>
                <p class="bess-note">
                  Un ATS (transferencia automatica) conmuta entre fuentes de forma automatica. Un selector manual I–0–II sirve para aislamiento o mantenimiento y no sustituye por si solo a un ATS automatico; el esquema requerido se define y cotiza segun el proyecto.
                </p>
              </article>

              <article class="card-gold faq-mobile-card">
                <div class="bess-panel-header">
                  <span class="bess-tag-gold">06 · Alcance</span>
                  <i class="fa-solid fa-file-invoice-dollar"></i>
                </div>
                <h3 class="card-title-md">Que incluye el precio de referencia de un kit?</h3>
                <p class="bess-note">
                  El precio de referencia corresponde al equipo indicado; instalacion, paneles, estructura, obra electrica, protecciones adicionales y materiales se cotizan por separado. Disponibilidad y vigencia se confirman al cotizar.
                </p>
              </article>

              <article class="card-gold faq-mobile-card">
                <div class="bess-panel-header">
                  <span class="bess-tag-gold">07 · Crecimiento</span>
                  <i class="fa-solid fa-layer-group"></i>
                </div>
                <h3 class="card-title-md">Puedo empezar por etapas y crecer despues?</h3>
                <p class="bess-note">
                  Si. Se puede iniciar con una etapa enfocada en cargas criticas o recorte inicial de picos y ampliar modulos o capacidad posteriormente, sujeto a compatibilidad tecnica, BMS y espacio.
                </p>
              </article>

              <article class="card-teal faq-mobile-card">
                <div class="bess-panel-header">
                  <span class="bess-tag-teal">08 · Visita tecnica</span>
                  <i class="fa-solid fa-clipboard-check"></i>
                </div>
                <h3 class="card-title-md">Que se revisa en la visita o diagnostico?</h3>
                <p class="bess-note">
                  Acometida (127/220 V o media tension segun el caso), fases, familia de breakers, conductores, neutro, puesta a tierra, subtableros de cargas criticas, picos de arranque y, si aplica, paneles, estructura, orientacion y sombras.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section class="band band-elevated">
          <div class="container">
            <div class="head">
              <span class="kicker">Siguiente paso</span>
              <h2 class="title">Inicia tu proyecto industrial</h2>
              <p class="lead">
                Agrega una referencia BESS 300 kW o solicita un levantamiento tecnico sobre tus recibos CFE, ubicacion en Tijuana o Baja California y perfil de carga; la visita se coordina contigo.
              </p>
            </div>

            <div class="img-cta-grid">
              <button type="button" class="photo-btn add-sku">
                <img
                  src="./imgs/kit_1.jpg"
                  alt="Energia solar y almacenamiento industrial"
                  class="photo-btn-img"
                >
                <div class="photo-btn-scrim"></div>
                <div class="photo-btn-content">
                  <span class="photo-btn-eyebrow">Referencia · ≈ $3,885,000 MXN</span>
                  <span class="photo-btn-title">Agregar BESS 300 kW</span>
                  <span class="photo-btn-desc">Configuracion de referencia de 300 kW para manejo de picos y respaldo industrial.</span>
                  <span class="photo-btn-cta">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar a la lista</span>
                  </span>
                </div>
              </button>

              <a href="#cotizar" data-route="cotizar" class="photo-btn">
                <img
                  src="./imgs/kit_5.jpg"
                  alt="Analisis de consumo y facturacion electrica industrial"
                  class="photo-btn-img"
                >
                <div class="photo-btn-scrim"></div>
                <div class="photo-btn-content">
                  <span class="photo-btn-eyebrow">Diagnostico CFE · 12 meses</span>
                  <span class="photo-btn-title">Enviar recibos CFE</span>
                  <span class="photo-btn-desc">Evalua curva de 15 minutos, demanda facturable y retorno estimado.</span>
                  <span class="photo-btn-cta">
                    <i class="fa-solid fa-arrow-right"></i>
                    <span>Solicitar diagnostico</span>
                  </span>
                </div>
              </a>

              <a href="tel:+526643623051" class="photo-btn">
                <img
                  src="${IMG_AMBIENTE}"
                  alt="Alianza tecnica Grupo 6 y SolarK en Tijuana"
                  class="photo-btn-img"
                >
                <div class="photo-btn-scrim"></div>
                <div class="photo-btn-content">
                  <span class="photo-btn-eyebrow">SolarK x Grupo 6 · Tijuana</span>
                  <span class="photo-btn-title">Hablar con ingenieria</span>
                  <span class="photo-btn-desc">Ricardo Lara Ferreiro · +52 664 362 3051 · rlara@constructorag6.com</span>
                  <span class="photo-btn-cta">
                    <i class="fa-solid fa-phone"></i>
                    <span>Llamar ahora</span>
                  </span>
                </div>
              </a>
            </div>

            <div class="cta-contacts">
              <span><strong>SolarK x Grupo 6</strong> · Tijuana y Baja California</span>
              <a href="mailto:rlara@constructorag6.com">rlara@constructorag6.com</a>
              <a href="tel:+526643623051">+52 664 362 3051</a>
            </div>
          </div>
        </section>
      `;
    },
    init() {
      document.querySelectorAll('.com-op-btn[data-op]').forEach((btn) => {
        btn.addEventListener('click', () => updateOpMode(btn.dataset.op));
      });
      document.querySelectorAll('.com-op-btn[data-role]').forEach((btn) => {
        btn.addEventListener('click', () => updateExecRole(btn.dataset.role));
      });
      document.querySelectorAll('.season-btn[data-season]').forEach((btn) => {
        btn.addEventListener('click', () => renderSeasonClock(btn.dataset.season));
      });
      document.querySelectorAll('.tier-btn[data-tier]').forEach((btn) => {
        btn.addEventListener('click', () => updateSavingsTier(btn.dataset.tier));
      });
      document.querySelectorAll('.viewer-btn').forEach((btn) => {
        btn.addEventListener('click', () => updateMediaViewer(btn.dataset.viewer));
      });
      document.querySelectorAll('.preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          applyEstimatorPreset(btn.dataset.preset);
        });
      });

      const handleEstChange = (el) => {
        const key = el.dataset.est;
        const val = Number(el.value);
        if (!Number.isFinite(val)) return;
        if (key === 'load') indEstLoadW = val;
        if (key === 'hours') indEstHours = val;
        if (key === 'pv') indEstPvWp = val;
        if (key === 'psh') indEstPsh = val;
        if (key === 'surge') indEstSurgeW = val;
        if (key === 'reserve') indEstReservePct = val;
        if (key === 'eff') indEstEffPct = val;
        if (key === 'idle') indEstIdleW = val;
        syncEstimatorInputs();
      };

      document.querySelectorAll('.est-range, .est-num').forEach((el) => {
        el.addEventListener('input', () => handleEstChange(el));
      });

      const copyBtn = document.getElementById('indCopySummaryBtn');
      if (copyBtn && navigator.clipboard) {
        copyBtn.addEventListener('click', () => {
          navigator.clipboard.writeText(buildEstimatorSummary()).catch(() => {});
        });
      }

      const waLink = document.getElementById('indWaSummaryLink');
      if (waLink) {
        waLink.addEventListener('click', (e) => {
          e.preventDefault();
          const text = encodeURIComponent(buildEstimatorSummary());
          window.open(`https://wa.me/526643623051?text=${text}`, '_blank', 'noopener,noreferrer');
        });
      }

      document.querySelectorAll('.add-sku').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (typeof addToCart === 'function') {
            addToCart(IND_ITEM.sku, IND_ITEM.name, IND_ITEM.price, 1);
          }
        });
      });

      document.addEventListener('click', (e) => {
        const btn = e.target.closest('.add-kit-sku');
        if (!btn || typeof addToCart !== 'function') return;
        const kit = window.SOLARK_CATALOG?.getBySku?.(btn.dataset.sku);
        if (kit && typeof kit.price === 'number') {
          addToCart(kit.sku, kit.title, kit.price, 1);
        }
      });

      updateOpMode(indOpMode);
      updateExecRole(indExecRole);
      renderSeasonClock(indSeason);
      updateSavingsTier(indTierIdx);
      updateMediaViewer(indMediaKey);
      syncEstimatorInputs();
      if (indAnimId) cancelAnimationFrame(indAnimId);
      indAnimId = requestAnimationFrame(loopIndCycleCanvas);
    }
  });
})();
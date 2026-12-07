(function () {
  const IND_ITEM = {
    sku: 'BESS-GDMTH-300',
    name: 'Sistema BESS Industrial 300 kW (Alianza Grupo 6 x SolarK)',
    price: 3885000
  };

  const IND_KITS = [
    {
      tag: 'KIT 01 · PARED / RACK',
      price: '$72,430.40 MXN',
      sku: 'KIT-01-WALL-10',
      name: 'SPE 6000 US + 2x HOPE 5.0L-B1',
      rawPrice: 72430.40,
      title: 'SPE 6000 US + 2x HOPE 5.0L-B1',
      icon: 'fa-bolt',
      specs: [
        'Aprox. 10 kWh nominales · 6 kW split-phase',
        '2 baterias modulares 5.12 kWh · blanco real',
        'Opcion pared / rack · 2 kits de montaje',
        'Validar revision, BMS, acometida y accesorios'
      ],
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit industrial 01 Growatt SPE 6000 US con dos baterias HOPE 5.0L-B1'
    },
    {
      tag: 'KIT 02 · PISO',
      price: '$93,525.09 MXN',
      sku: 'KIT-02-FLOOR-14',
      name: 'SPE 6000 US + HOPE 14.3L-A1',
      rawPrice: 93525.09,
      title: 'SPE 6000 US + HOPE 14.3L-A1',
      icon: 'fa-battery-full',
      specs: [
        '14.3 kWh nominales · 13.3 kWh utiles DC ref.',
        'Inversor 6 kW + gabinete de piso · blanco real',
        'Incluye kit de ruedas del anuncio',
        'Edicion exacta y accesorios sujetos a aprobacion'
      ],
      image: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit industrial 02 Growatt SPE 6000 US con bateria HOPE 14.3L-A1 de piso'
    },
    {
      tag: 'KIT 03 · BASE 5 KWH',
      price: 'POR COTIZAR',
      sku: null,
      name: null,
      rawPrice: null,
      title: '5 kWh · cargas criticas base',
      icon: 'fa-plug',
      specs: [
        'Configuracion base modular blanca escalable',
        'Tableros de control, PLC y respaldo puntual',
        'Dimensionado a cargas reales de planta',
        'Instalacion y materiales cotizados aparte'
      ],
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit industrial base de 5 kWh para cargas criticas'
    },
    {
      tag: 'KIT 04 · 20 KWH',
      price: 'POR COTIZAR',
      sku: null,
      name: null,
      rawPrice: null,
      title: '20 kWh · escalado comercial / nave',
      icon: 'fa-industry',
      specs: [
        'Mayor capacidad para naves y procesos',
        'Soporte de ventilacion, compresion y peak shaving',
        'Escalable en etapas hacia mayor autonomia',
        'Sujeto a medicion de carga y sitio'
      ],
      image: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit industrial de 20 kWh para escalado en nave y comercio'
    },
    {
      tag: 'KIT 05 · 15+ KWH',
      price: 'POR COTIZAR',
      sku: null,
      name: null,
      rawPrice: null,
      title: '15+ kWh · configuracion intermedia',
      icon: 'fa-layer-group',
      specs: [
        'Capacidad intermedia escalable por etapas',
        'Adapta respaldo a turnos y perfiles reales',
        'Integracion ordenada en area o cuarto tecnico',
        'Validacion de corriente, BMS y protecciones'
      ],
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit industrial intermedio escalable de 15+ kWh'
    },
    {
      tag: 'KIT 06 · 12 KW PARALELO',
      price: 'POR COTIZAR',
      sku: null,
      name: null,
      rawPrice: null,
      title: 'Paralelo 12 kW · mayor potencia',
      icon: 'fa-microchip',
      specs: [
        'Dos inversores en paralelo o mayor potencia',
        'Soporte para picos de arranque y cargas simultaneas',
        'Escalamiento modular de energia y respaldo',
        'Sujeto a validacion tecnica y acometida'
      ],
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit industrial paralelo de 12 kW para mayor potencia'
    },
    {
      tag: 'KIT 07 · LLAVE EN MANO',
      price: 'POR COTIZAR',
      sku: null,
      name: null,
      rawPrice: null,
      title: 'Llave en mano · a la medida',
      icon: 'fa-file-contract',
      specs: [
        'Sistema completo disenado a la medida',
        'Equipos + instalacion y protecciones a validar',
        'Levantamiento tecnico, puesta en marcha y soporte',
        'Cotizacion integral segun planta y meta'
      ],
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
      alt: 'Kit industrial llave en mano disenado a la medida'
    }
  ];

  const MEDIA_GALLERY = {
    'wall-10': {
      eyebrow: 'Equipo blanco · Opcion pared',
      title: 'Kit 01 · SPE 6000 US + 2x HOPE 5.0L-B1',
      img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
      note: 'Aprox. 10 kWh nominales (9.98/10.24 kWh segun revision; 10.0 kWh utiles DC en ficha 5.12 kWh/unidad) + 2 kits de montaje. Reemplazar con foto blanca real de rocksolar.io, growattportable.com, self2solar.com o igrowattinverter.com; no incluye instalacion, paneles ni accesorios.'
    },
    'floor-14': {
      eyebrow: 'Equipo blanco · Opcion piso',
      title: 'Kit 02 · SPE 6000 US + HOPE 14.3L-A1',
      img: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=1200&q=80',
      note: '14.3 kWh nominales / 13.3 kWh utiles DC antes de perdidas AC + kit de ruedas. Validar con foto blanca real de passolar.co o igrowattinverter.com; sujeto a aprobacion tecnica en planta.'
    },
    'dl5-5kwh': {
      eyebrow: 'Catalogo LFP · Por cotizar',
      title: 'Dyness DL5.0F · 5.12 kWh LFP',
      img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
      note: '51.2 V DC · 4.864 kWh utiles DC por modulo antes de perdidas AC · CAN / RS485 · IP20 uso interior. Validar ficha y acabado blanco en dyness.com y distribuidores.'
    },
    'brick-16kwh': {
      eyebrow: 'Catalogo LFP · Por cotizar',
      title: 'Dyness PowerBrick SC · 16.08 kWh LFP',
      img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
      note: '16.076 kWh en ficha / 15.272 kWh utiles DC · 51.2 V DC · Pantalla LCD · CAN / RS485. Escalamiento modular sujeto a validacion de carga y protecciones en sitio.'
    },
    'plant-bay': {
      eyebrow: 'Cuarto tecnico · Nave industrial',
      title: 'Integracion limpia en area electrica',
      img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
      note: 'Instalacion ordenada junto al tablero y centro de carga en cuarto tecnico o patio protegido. Cada configuracion se dimensiona segun demanda real y continuidad critica.'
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
    { label: '150 kW', savingsMxn: 37500, annualMxn: 450000, kwhMonth: 90000, note: 'Nave compacta o linea selectiva en GDMTH con respaldo puntual.' },
    { label: '300 kW', savingsMxn: 72500, annualMxn: 870000, kwhMonth: 180000, note: 'Referencia base nave 10,000 m2 con arbitraje y peak shaving.' },
    { label: '600 kW', savingsMxn: 145000, annualMxn: 1740000, kwhMonth: 360000, note: 'Planta de mayor demanda con escalamiento modular de potencia.' },
    { label: '1,000+ kW', savingsMxn: 245000, annualMxn: 2940000, kwhMonth: 600000, note: 'Parque o complejo industrial con arquitectura multi-gabinete / contenedor.' }
  ];

  const SEASON_HOURS = {
    summer: Array.from({ length: 24 }, (_, h) => {
      if (h >= 14 && h <= 18) return { h, period: 'punta', load: 95, action: 'D', title: 'Descarga peak shaving' };
      if (h >= 0 && h <= 5) return { h, period: 'base', load: 78, action: 'C', title: 'Carga ventana economica' };
      return { h, period: 'intermedio', load: 56, action: '-', title: 'Operacion / vigilancia' };
    }),
    winter: Array.from({ length: 24 }, (_, h) => {
      if (h >= 18 && h <= 21) return { h, period: 'punta', load: 84, action: 'D', title: 'Descarga perfil vespertino' };
      if (h >= 1 && h <= 5) return { h, period: 'base', load: 72, action: 'C', title: 'Carga base nocturna' };
      return { h, period: 'intermedio', load: 52, action: '-', title: 'Operacion / vigilancia' };
    })
  };

  const OP_MODES = {
    charging: {
      label: 'CARGA',
      modeText: 'Carga en horario economico',
      desc: 'El banco BESS se carga en ventanas de 3 a 5 horas desde la red o energia solar disponible, elevando el estado de carga de las celdas.'
    },
    discharging: {
      label: 'DESCARGA',
      modeText: 'Descarga y respaldo activo',
      desc: 'Las baterias entregan corriente regulada y onda pura hacia la planta y el centro de carga principal ante picos o cortes de red, cuidando cargas seleccionadas y picos de arranque.'
    },
    standby: {
      label: 'ESPERA',
      modeText: 'Modo espera / vigilancia',
      desc: 'El sistema permanece listo en espera vigilando la red local para actuar en milisegundos via transfer switch cuando se requiera.'
    }
  };

  const ROLE_COPY = {
    ceo: {
      badge: 'Direccion General · CEO',
      title: 'Ventaja competitiva de costo regional',
      text: 'Convierte un gasto electrico variable e impredecible en ventaja de costo frente a otras plantas de la region, respaldado por la alianza SolarK x Grupo 6 (G6 Ventures LLC).'
    },
    ops: {
      badge: 'Operaciones · Continuidad',
      title: 'Cero paros por apagon en planta y linea',
      text: 'Respalda carga industrial incluyendo lineas de produccion, carga en ventanas de 3 a 5 horas, entrega corriente regulada y entra en milisegundos via transfer switch.'
    },
    cfo: {
      badge: 'Finanzas · CFO / Controller',
      title: 'ROI medible y esquemas flexibles',
      text: 'Presupuesto de energia predecible y retorno medible contra historial real CFE, con compra directa (CAPEX), PPA sin inversion inicial o financiamiento directo con fianza (70% anticipo).'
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
      `Estimacion de referencia Industrial (supuestos no medidos): carga ${indEstLoadW} W, ${indEstHours} h/dia, solar ${indEstPvWp} Wp (${indEstPsh} h sol), arranque ${indEstSurgeW} W.`,
      `Parametros: reserva ${indEstReservePct}%, eficiencia ${indEstEffPct}%, autoconsumo ${indEstIdleW} W DC. Sujeto a validacion de BMS, corriente, transfer switch y visita en Tijuana.`
    ].join(' ');
  }

  function renderIndustrialKitsGrid() {
    return IND_KITS.map((kit, idx) => {
      const actionHtml = kit.rawPrice !== null
        ? `<button type="button" class="btn-primary add-kit-sku" data-kit-index="${idx}"><i class="fa-solid fa-cart-plus"></i><span>Agregar kit</span></button>`
        : `<a href="#cotizar" data-route="cotizar" class="cat-link">Solicitar dimensionamiento <i class="fa-solid fa-arrow-right"></i></a>`;
      return `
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
            <ul class="hw-specs hw-specs-light">
              ${kit.specs.map((s) => `<li class="hw-spec-light">${s}</li>`).join('')}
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
      const initialMedia = MEDIA_GALLERY['wall-10'];
      const initialMediaSplit = splitMediaNote(initialMedia.note);
      return `
        <section class="monumental-hero bess-sub-hero">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1800&q=80"
            alt="Planta y nave industrial en operacion continua con respaldo energetico"
            class="bess-sub-hero-img"
          >
          <div class="bess-sub-hero-overlay bess-overlay-light"></div>

          <div class="container hero-content-layer">
            <div class="hero-main-row">
              <div>
                <h1 class="hero-title">BESS Industrial: escalar hacia el 100% de autonomia y controlar el costo</h1>
                <p class="hero-subtitle">
                  Los bancos de energia y sistemas de respaldo son el presente y el futuro de la operacion industrial en Tijuana y Baja California: escalables hasta el 100% de autonomia y disenados a la medida de cada planta con SOLARK x Grupo 6.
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

        <section class="band band-void">
          <div class="container">
            <div class="head is-split">
              <div>
                <span class="kicker">Vision industrial · Presente y futuro</span>
                <h2 class="title">Operacion escalable disenada a la medida de tu planta</h2>
                <p class="lead">
                  Cada sistema se dimensiona segun las cargas reales y criticas de tu nave, cuarto de servicio o patio tecnico, escalando por etapas hasta el 100% de autonomia sin depender de paquetes genericos.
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
                    El banco BESS se carga en ventanas de 3 a 5 horas desde la red o energia solar disponible, elevando el estado de carga de las celdas.
                  </p>
                </div>
              </div>
            </div>

            <div class="cycle-track" style="margin-top: 1.75rem;">
              <div class="cycle-step">
                <div class="cycle-marker">
                  <span class="cycle-num">01</span>
                  <i class="fa-solid fa-bolt"></i>
                  <span class="cycle-phase">Presente operativo</span>
                </div>
                <h3>Respaldo inmediato y control de punta</h3>
                <p>Absorbe picos de demanda, protege lineas y motores ante variaciones o cortes y reduce cargos en GDMTH desde el primer dia.</p>
                <div class="cycle-stat">
                  <span>ms</span>
                  <small>transfer switch y soporte continuo</small>
                </div>
              </div>

              <div class="cycle-step">
                <div class="cycle-marker">
                  <span class="cycle-num">02</span>
                  <i class="fa-solid fa-layer-group"></i>
                  <span class="cycle-phase">Crecimiento modular</span>
                </div>
                <h3>Dimensionamiento a la medida real</h3>
                <p>Se adapta a horarios de turno, arranques de compresores o bombas y disponibilidad de espacio en area tecnica o patio industrial.</p>
                <div class="cycle-stat">
                  <span>100%</span>
                  <small>enfoque en cargas criticas reales</small>
                </div>
              </div>

              <div class="cycle-step">
                <div class="cycle-marker">
                  <span class="cycle-num">03</span>
                  <i class="fa-solid fa-arrows-up-to-line"></i>
                  <span class="cycle-phase">Futuro escalable</span>
                </div>
                <h3>Ruta escalable hasta 100% autonomia</h3>
                <p>Expande potencia y capacidad energetica conforme crece la planta o se integra generacion solar, manteniendo arquitectura limpia y confiable.</p>
                <div class="cycle-stat">
                  <span>3–5h</span>
                  <small>ventanas de carga de referencia</small>
                </div>
              </div>
            </div>

            <div class="flow-013">
              <div class="flow-card">
                <strong>1 · Medicion y diagnostico</strong>
                <p>Revision de recibos CFE, perfil de carga y condiciones electricas reales antes de definir potencia y capacidad.</p>
              </div>
              <div class="flow-card">
                <strong>2 · Arquitectura a la medida</strong>
                <p>Seleccion de inversores, bancos LFP blancos y protecciones acorde a lo que tu planta necesita hoy, no a un paquete cerrado.</p>
              </div>
              <div class="flow-card">
                <strong>3 · Escalamiento progresivo</strong>
                <p>Crecimiento modular hacia mayor respaldo y autonomia integral acompasado con la operacion y el presupuesto de la empresa.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-light">
          <div class="container">
            <div class="head is-split">
              <div>
                <span class="kicker">Contexto operativo y financiero</span>
                <h2 class="title">Red aislada en Baja California y caso nave 10,000 m2</h2>
                <p class="lead">
                  Baja California opero como sistema independiente con enlace a Estados Unidos y su primera linea hacia el resto del sistema nacional iniciando operacion en 2026; un BESS propio absorbe variaciones y recorta cargos en GDMTH.
                </p>
              </div>
            </div>

            <div class="photo-banner">
              <div class="photo-box">
                <img
                  src="https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1200&q=80"
                  alt="Instalacion limpia en area tecnica y patio industrial de nave manufacturera"
                >
                <div class="photo-label">
                  <strong>Corredor Pacifico · Otay · Natura</strong>
                  <span>Area tecnica y patio · 8,000–18,400 m2</span>
                </div>
              </div>
              <div class="photo-box">
                <img
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80"
                  alt="Operacion continua de maquinaria y lineas industriales con respaldo"
                >
                <div class="photo-label">
                  <strong>Arbitraje + Peak Shaving</strong>
                  <span>≈ $70k–$75k MXN/mes ref.</span>
                </div>
              </div>
            </div>

            <div class="grid-2">
              <div class="card-teal">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Costo oculto por perfil industrial</h3>
                  <span class="bess-tag-teal">Red BC · GDMTH</span>
                </div>
                <p class="bess-note">
                  Un banco BESS dimensionado para planta respalda carga industrial, incluidas lineas de produccion, carga en ventanas de 3 a 5 horas (con recarga desde red limitada por corrientes del banco, inversor y circuito, sin traslados automaticos de otra tecnologia) y entra en milisegundos via transfer switch; en refrigeracion sanitaria o de conservacion critica no se prueba producto sensible ni se alteran protocolos, y el respaldo no sustituye monitoreo de temperatura ni planes de contingencia.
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
                      <td>Consumo en punta eleva factura consolidada mas rapido que la renta</td>
                    </tr>
                    <tr>
                      <td>Arrendadores de naves</td>
                      <td>Caidas de tension y paros generan riesgo reputacional y contractual</td>
                    </tr>
                    <tr>
                      <td>Maquiladoras</td>
                      <td>Cargos por demanda contratada, factor de potencia y energia de punta</td>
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
                      <td>Arbitraje + Peak Shaving + Distribucion</td>
                      <td class="num">≈ $70,000–$75,000 MXN/mes</td>
                    </tr>
                    <tr class="highlight-row">
                      <td>Payback simple estimado</td>
                      <td class="num">≈ 54 meses (≈ 4.5 anos)</td>
                    </tr>
                  </tbody>
                </table>
                <p class="bess-note">
                  Esquemas: compra directa (CAPEX), PPA (financiado e instalado, sin inversion inicial) o financiamiento directo con fianza (70% anticipo). En verano aplica Punta (14:00–18:00) y en invierno la operacion se ajusta al perfil estacional de la red local.
                </p>
              </div>
            </div>

            <div class="matrix-3" style="margin-top: 1.5rem;">
              <div class="matrix-cell">
                <span class="kicker">Potencia · Etapas · MPPT</span>
                <div class="matrix-metric">kW != kWh · Escalamiento</div>
                <ul class="matrix-list">
                  <li>Los kW definen potencia continua y picos de arranque de motores, bombas o compresores; la entrega real depende de corriente de bateria, BMS, fase, temperatura, perdidas y autoconsumo (~75 W DC ref. SPE US).</li>
                  <li>Al escalar por etapas (01 6 kWh, 02 10 kWh, 03 16 kWh por cotizar y validar), sumar bateria agrega energia (kWh), no kW del inversor; en esquema con doble MPPT (ref. SPE 6000 US), PV recomendado de 9 kWp no implica paneles incluidos, sin inyeccion a CFE por cuenta propia y seguimiento remoto sujeto a conectividad/internet.</li>
                </ul>
              </div>

              <div class="matrix-cell">
                <span class="kicker">Operacion solar + isla</span>
                <div class="matrix-metric">Aislamiento y circuitos criticos</div>
                <ul class="matrix-list">
                  <li>El EMS decide cada 15 minutos entre autoconsumo, carga de bateria o exportacion de excedentes segun el contrato vigente, sin depender de promesas de electricidad gratuita.</li>
                  <li>Durante un corte de CFE, la transferencia debe aislar de la red para alimentar solo circuitos criticos definidos; con sol y equipo preparado para isla, los paneles apoyan cargas y recargan el banco.</li>
                </ul>
              </div>

              <div class="matrix-cell">
                <span class="kicker kicker-gold">Revision en sitio</span>
                <div class="matrix-metric">01 Distancia · 02 Circuitos · 03 Conexion · 04 Solar</div>
                <ul class="matrix-list">
                  <li>Acometida 127 V y/o 220 V (frente a 120/240 V ref. US), fases, fabricante y familia de breakers, conductores, neutro, puesta a tierra continua y selector o bypass manual I–0–II (aislamiento o mantenimiento, no ATS automatico por si solo) con subtablero de cargas criticas, sin fuentes en paralelo ni puentes entre fuentes.</li>
                  <li>La visita verifica 01 Distancia, 02 Circuitos (que entra, que arranca junto y que queda fuera), 03 Conexion y 04 Solar (paneles, estructura, orientacion, cableado y sombras) antes de cotizar por separado.</li>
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
                  Alterna entre verano e invierno para observar como se distribuyen las horas base, intermedias y de punta en el perfil operativo.
                </p>
              </div>
              <div class="season-toggle" role="group" aria-label="Temporada operativa">
                <button type="button" class="season-btn active" data-season="summer">Verano</button>
                <button type="button" class="season-btn" data-season="winter">Invierno</button>
              </div>
            </div>

            <div class="chart-card">
              <p class="chart-note">
                Referencia visual de perfil horario de 24 horas. La estrategia final se ajusta a la medicion de 15 minutos, demanda maxima y condiciones de red de cada planta.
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
                <div><strong>D</strong> Descarga / peak shaving</div>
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
                  <i class="fa-solid fa-circle-info"></i>Referencia base nave 10,000 m2 con arbitraje y peak shaving.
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
                Plataforma escalable desde gabinetes All-in-One hasta contenedores multi-MW con quimica LFP, monitoreo remoto sujeto a conectividad y gestion inteligente de energia.
              </p>
            </div>

            <div class="hw-grid">
              <div class="hw-item">
                <div class="hw-media">
                  <img
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80"
                    alt="Electronica de potencia y conversion trifasica"
                  >
                </div>
                <div class="hw-body">
                  <span class="bess-tag-teal">PCS Trifasico</span>
                  <h3>Growatt WIT Serie HU</h3>
                  <p class="bess-note">
                    50, 63, 75 y 100 kW, paralelo hasta 300 kW, carga desbalanceada trifasica 100%, UPS, arranque en negro, hasta 98.2% eficiencia e IP66.
                  </p>
                </div>
              </div>

              <div class="hw-item">
                <div class="hw-media">
                  <img
                    src="https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=900&q=80"
                    alt="Gabinetes modulares de almacenamiento energetico LFP"
                  >
                </div>
                <div class="hw-body">
                  <span class="bess-tag-teal">Gabinetes All-in-One</span>
                  <h3>Dyness DH200F / DH200Y</h3>
                  <p class="bess-note">
                    DH200F: 100 kW / 215 kWh (aire). DH200Y: 100 kW / 232 kWh (liquido, hasta 10 gabinetes / 2.3 MWh). Trifasica 400 V AC, LFP.
                  </p>
                </div>
              </div>

              <div class="hw-item">
                <div class="hw-media">
                  <img
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80"
                    alt="Sistemas contenerizados de alta capacidad para parques y plantas"
                  >
                </div>
                <div class="hw-body">
                  <span class="bess-tag-teal">Contenedor</span>
                  <h3>Dyness DH800Y</h3>
                  <p class="bess-note">
                    420 kW / 836 kWh por unidad, escalable a 4.2 MW / 16.7 MWh en contenedor de 10, 20 o 40 pies para plantas y parques de alta demanda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-light">
          <div class="container">
            <div class="head">
              <span class="kicker">Kits industriales · Growatt + HOPE / Dyness</span>
              <h2 class="title">Siete configuraciones. Un dimensionamiento a tu medida.</h2>
              <p class="lead">
                Apariencia blanca real confirmada de los equipos base (Growatt SPE 6000 US + HOPE / Dyness) en entornos industriales, escalables hasta el 100% de autonomia y disenados a la medida de cada planta. Fuentes reales: rocksolar.io, growattportable.com, self2solar.com, igrowattinverter.com y passolar.co; homologando y superando referencias de Eco-Worthy, Growatt, Dyness y Victron.
              </p>
            </div>

            <div class="hw-grid">
              ${renderIndustrialKitsGrid()}
            </div>


            <div class="compare-card" style="margin-top: 1.5rem;">
              <div class="bess-panel-header">
                <h3 class="card-title-md">Visor de fichas, kits y ubicaciones</h3>
                <div class="mode-toggle" role="group" aria-label="Seleccionar ficha o kit">
                  <button type="button" class="mode-btn viewer-btn active" data-viewer="wall-10">Kit 01 Pared</button>
                  <button type="button" class="mode-btn viewer-btn" data-viewer="floor-14">Kit 02 Piso</button>
                  <button type="button" class="mode-btn viewer-btn" data-viewer="dl5-5kwh">Dyness DL5.0F</button>
                  <button type="button" class="mode-btn viewer-btn" data-viewer="brick-16kwh">PowerBrick SC</button>
                  <button type="button" class="mode-btn viewer-btn" data-viewer="plant-bay">Area Tecnica</button>
                </div>
              </div>
              <div class="viewer-box">
                <div class="viewer-frame">
                  <img
                    id="indViewerImg"
                    src="${initialMedia.img}"
                    alt="${initialMedia.title}"
                  >
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.75rem; justify-content: center; min-width: 0;">
                  <span class="kicker" id="indViewerEyebrow" style="margin-bottom: 0;">${initialMedia.eyebrow}</span>
                  <h3 class="card-title-md" id="indViewerTitle" style="margin: 0;">${initialMedia.title}</h3>
                  <p class="lead" id="indViewerDetail" style="margin: 0;">${initialMediaSplit.main}</p>
                  <p class="bess-note" id="indViewerNote" style="border-top: 1px solid var(--border); padding-top: 0.7rem; margin: 0; ${initialMediaSplit.note ? '' : 'display: none;'}">${initialMediaSplit.note}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-elevated">
          <div class="container">
            <div class="head">
              <span class="kicker kicker-gold">Estimador educativo · No es autonomia confirmada</span>
              <h2 class="title">Simula horas orientativas y supuestos de modelado</h2>
              <p class="lead">
                Calculo local educativo sobre 10 kWh utiles DC de referencia (no medido en sitio): ajusta carga, horas, campo solar, picos de arranque y supuestos editables antes de medir en planta.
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
                  <label for="indIdleNum">Autoconsumo supuesto (W DC · ref. ~75 W SPE US)</label>
                  <input id="indIdleNum" type="number" min="0" max="500" step="5" class="num-input est-num" data-est="idle">
                </div>
              </div>

              <div class="card-teal">
                <div class="bess-panel-header">
                  <h3 class="card-title-md">Bateria sola · Escenario matematico</h3>
                  <span class="bess-tag-teal">Supuestos 100%</span>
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
                  Bateria inicial y capacidad conservada supuestas al 100%; no se garantiza entrega de toda la potencia nominal ni se modelan clima horario, sombras o recarga simultanea.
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
                  <h3 class="card-title-md">Aprobacion ejecutiva por rol</h3>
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
                    <span><strong>Analisis de facturacion:</strong> 12 meses de historial CFE y curva de carga de 15 minutos.</span>
                  </li>
                  <li>
                    <span class="bess-step-num">02</span>
                    <span><strong>Dimensionamiento:</strong> Dyness DH200/DH800Y y PCS Growatt WIT para Peak Shaving real, validando compatibilidad, firmware, BMS, arranques y simultaneidad en sitio.</span>
                  </li>
                  <li>
                    <span class="bess-step-num">03</span>
                    <span><strong>Propuesta economica:</strong> ROI y recuperacion sobre ahorro real con condiciones de garantia en cotizacion y poliza. Ricardo Lara Ferreiro · +52 664 362 3051 · rlara@constructorag6.com.</span>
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
              <div><strong><i class="fa-solid fa-sliders"></i>Dimensionamiento real</strong>Sin paquetes genericos impuestos; cada etapa responde a cargas medidas y criticidad.</div>
              <div><strong><i class="fa-solid fa-arrows-rotate"></i>Escalamiento continuo</strong>Capacidad ampliable conforme evolucionan los turnos, maquinas o metas de autonomia.</div>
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

        <section class="band band-elevated">
          <div class="container">
            <div class="head">
              <span class="kicker">Siguiente paso</span>
              <h2 class="title">Inicia tu proyecto industrial</h2>
              <p class="lead">
                Agrega una referencia BESS 300 kW o solicita un levantamiento tecnico sobre tu facturacion CFE, zona de Tijuana y perfil de carga; la visita y su fecha se confirman contigo.
              </p>
            </div>

            <div class="img-cta-grid">
              <button type="button" class="photo-btn add-sku">
                <img
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80"
                  alt="Energia solar y almacenamiento industrial"
                  class="photo-btn-img"
                >
                <div class="photo-btn-scrim"></div>
                <div class="photo-btn-content">
                  <span class="photo-btn-eyebrow">Referencia · ≈ $3,885,000 MXN</span>
                  <span class="photo-btn-title">Agregar BESS 300 kW</span>
                  <span class="photo-btn-desc">Configuracion base de 300 kW para arbitraje horario y peak shaving.</span>
                  <span class="photo-btn-cta">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Agregar a la lista</span>
                  </span>
                </div>
              </button>

              <a href="#cotizar" data-route="cotizar" class="photo-btn">
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80"
                  alt="Analisis de consumo y facturacion electrica industrial"
                  class="photo-btn-img"
                >
                <div class="photo-btn-scrim"></div>
                <div class="photo-btn-content">
                  <span class="photo-btn-eyebrow">Diagnostico CFE · 12 meses</span>
                  <span class="photo-btn-title">Enviar recibos CFE</span>
                  <span class="photo-btn-desc">Evalua curva de 15 minutos, demanda facturable y retorno real.</span>
                  <span class="photo-btn-cta">
                    <i class="fa-solid fa-arrow-right"></i>
                    <span>Solicitar diagnostico</span>
                  </span>
                </div>
              </a>

              <a href="tel:+526643623051" class="photo-btn">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80"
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

      document.querySelectorAll('.add-kit-sku').forEach((btn) => {
        btn.addEventListener('click', () => {
          const kit = IND_KITS[Number(btn.dataset.kitIndex)];
          if (kit && kit.rawPrice !== null && kit.sku && kit.name && typeof addToCart === 'function') {
            addToCart(kit.sku, kit.name, kit.rawPrice, 1);
          }
        });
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